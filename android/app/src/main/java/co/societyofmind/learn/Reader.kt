package co.societyofmind.learn

import android.content.Context
import android.graphics.*
import android.graphics.pdf.PdfRenderer
import android.view.*
import android.widget.FrameLayout
import android.widget.OverScroller
import androidx.ink.authoring.*
import androidx.ink.brush.Brush
import androidx.ink.brush.StockBrushes
import androidx.ink.rendering.android.canvas.CanvasStrokeRenderer
import androidx.ink.strokes.Stroke
import androidx.input.motionprediction.MotionEventPredictor
import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.*

internal class Reader(context: Context, pdf: PdfRenderer, key: String, start: Int,
                      report: (Int, Int) -> Unit, private val changed: () -> Unit) : FrameLayout(context) {
    val paper = Paper(context, pdf, key, start, report)
    private val live = InProgressStrokesView(context)
    private val painter = CanvasStrokeRenderer.create()
    private val predictor by lazy { MotionEventPredictor.newInstance(live) }
    private data class Origin(val page: Int, val frame: RectF)
    private data class Mark(val origin: Origin, val stroke: Stroke)
    private data class Edit(val mark: Mark, val index: Int, val added: Boolean)
    private val pending = mutableMapOf<InProgressStrokeId,Origin>()
    private val marks = mutableListOf<Mark>()
    private val history = ArrayDeque<Edit>()
    private val future = ArrayDeque<Edit>()
    private var pen = -1
    private var activeStroke: InProgressStrokeId? = null
    private var erasing = false
    private var lastPen = -1000L
    private var tool = "pen"
    private var color = Color.rgb(33,75,203)
    private var thickness = 1.8f
    var frozen = false
    val busy get() = pending.isNotEmpty() || pen >= 0
    val dirty get() = history.isNotEmpty()
    private val scroller = OverScroller(context)
    private var lastX = 0
    private var lastY = 0
    private val gestures = GestureDetector(context, object : GestureDetector.SimpleOnGestureListener() {
        override fun onDown(e: MotionEvent) = true
        override fun onScroll(e: MotionEvent?, current: MotionEvent, x: Float, y: Float): Boolean {
            paper.pan(x,y)
            return true
        }
        override fun onDoubleTap(e: MotionEvent): Boolean {
            paper.scaleBy(if (doubled) 0.1f else 2f, e.x, e.y)
            doubled = !doubled
            return true
        }
        private var doubled = false
        override fun onFling(e: MotionEvent?, current: MotionEvent, vx: Float, vy: Float): Boolean {
            lastX = 0
            lastY = 0
            scroller.fling(0,0,-vx.toInt(),-vy.toInt(),-100000,100000,-100000,100000)
            postInvalidateOnAnimation()
            return true
        }
    })
    private val pinch = ScaleGestureDetector(context, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
        override fun onScale(d: ScaleGestureDetector): Boolean {
            paper.scaleBy(d.scaleFactor,d.focusX,d.focusY)
            return true
        }
    }).apply { isQuickScaleEnabled = false }

    override fun computeScroll() {
        if (scroller.computeScrollOffset()) {
            paper.pan((scroller.currX-lastX).toFloat(), (scroller.currY-lastY).toFloat())
            lastX = scroller.currX
            lastY = scroller.currY
            postInvalidateOnAnimation()
        }
    }

    init {
        addView(paper)
        addView(live)
        live.addFinishedStrokesListener(object : InProgressStrokesFinishedListener {
            override fun onStrokesFinished(strokes: Map<InProgressStrokeId, Stroke>) {
                for ((id,stroke) in strokes) {
                    val origin = pending.remove(id) ?: continue
                    edit(Edit(Mark(origin,stroke),marks.size,true))
                }
                live.removeFinishedStrokes(strokes.keys)
            }
        })
        // The in-progress surface and committed strokes use the same viewport.
        val transform = Matrix()
        paper.ink = { canvas, page, bounds ->
            for ((origin, stroke) in marks) if (origin.page == page) {
                transform.setRectToRect(origin.frame,bounds,Matrix.ScaleToFit.FILL)
                canvas.save()
                canvas.concat(transform)
                painter.draw(canvas, stroke, transform)
                canvas.restore()
            }
        }
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        live.eagerInit()
    }

    override fun onDetachedFromWindow() {
        activeStroke?.let { live.cancelStroke(it); pending.remove(it) }
        activeStroke = null
        pen = -1
        scroller.forceFinished(true)
        super.onDetachedFromWindow()
    }

    fun configure(mode: String, rgb: String, size: Float) {
        tool = mode
        color = Color.parseColor(rgb)
        thickness = size.coerceIn(.5f,6f)
    }

    private fun applyEdit(edit: Edit, forward: Boolean) {
        if (edit.added == forward) marks.add(edit.index,edit.mark) else marks.removeAt(edit.index)
        paper.invalidate()
        changed()
    }

    private fun edit(action: Edit) {
        history.addLast(action)
        future.clear()
        applyEdit(action,true)
    }

    fun undo() {
        val edit = history.removeLastOrNull() ?: return
        future.addLast(edit)
        applyEdit(edit,false)
    }
    fun redo() {
        val edit = future.removeLastOrNull() ?: return
        history.addLast(edit)
        applyEdit(edit,true)
    }

    // Keep the pressure-rendered originals visible after saving, but freeze the committed edits.
    private var savedCount = 0
    fun saved() {
        savedCount = marks.size
        history.clear()
        future.clear()
        changed()
    }

    private fun erase(x: Float,y: Float) {
        val (page,bounds) = paper.pageAt(x,y) ?: return
        for (i in marks.lastIndex downTo savedCount) {
            val (origin,stroke) = marks[i]
            if (page != origin.page) continue
            val ratio = origin.frame.width()/bounds.width()
            val px = origin.frame.left+(x-bounds.left)*ratio
            val py = origin.frame.top+(y-bounds.top)*ratio
            val radius = 10*resources.displayMetrics.density*ratio + stroke.brush.size/2
            for (j in 0 until stroke.inputs.size) {
                val p = stroke.inputs[j]
                if (hypot(p.x-px,p.y-py) < radius) {
                    edit(Edit(marks[i], i, false))
                    return
                }
            }
        }
    }

    override fun dispatchHoverEvent(e: MotionEvent): Boolean {
        if (e.getToolType(0) == MotionEvent.TOOL_TYPE_STYLUS) lastPen = e.eventTime
        return super.dispatchHoverEvent(e)
    }

    override fun dispatchTouchEvent(e: MotionEvent): Boolean {
        if (frozen) return true
        val index = e.actionIndex
        val action = e.actionMasked
        if (action == MotionEvent.ACTION_DOWN || action == MotionEvent.ACTION_POINTER_DOWN) {
            scroller.forceFinished(true)
            val type = e.getToolType(index)
            if (pen < 0 && (type == MotionEvent.TOOL_TYPE_STYLUS || type == MotionEvent.TOOL_TYPE_ERASER)) {
                val x = e.getX(index)
                val y = e.getY(index)
                val (page,bounds) = paper.pageAt(x,y) ?: return true
                pen = e.getPointerId(index)
                lastPen = e.eventTime
                erasing = type == MotionEvent.TOOL_TYPE_ERASER || tool == "erase" ||
                    e.buttonState and MotionEvent.BUTTON_STYLUS_PRIMARY != 0
                requestUnbufferedDispatch(e)
                if (erasing) erase(x,y) else {
                    val marker = tool == "highlight"
                    val brush = Brush.createWithColorIntArgb(
                        if (marker) StockBrushes.highlighter() else StockBrushes.pressurePen(),
                        if (marker) 0x66ffca00 else color,
                        max(1f, bounds.width() * (if (marker) 14f else thickness)/612f), .1f)
                    if (e.pointerCount == 1) predictor.record(e)
                    val id = live.startStroke(e, pen, brush)
                    pending[id] = Origin(page,RectF(bounds))
                    activeStroke = id
                }
                return true
            }
        }
        if (pen >= 0) {
            lastPen = e.eventTime
            val i = e.findPointerIndex(pen)
            if (action == MotionEvent.ACTION_CANCEL || i == -1 ||
                (action == MotionEvent.ACTION_POINTER_UP && i == index && e.flags and MotionEvent.FLAG_CANCELED != 0)) {
                if (!erasing) {
                    activeStroke?.let { id ->
                        live.cancelStroke(id, e)
                        pending.remove(id)
                    }
                }
                pen = -1
                activeStroke = null
            } else if (action == MotionEvent.ACTION_MOVE) {
                if (erasing) erase(e.getX(i),e.getY(i)) else {
                    val prediction = if (e.pointerCount == 1) {
                        predictor.record(e)
                        predictor.predict()
                    } else null
                    try { activeStroke?.let { live.addToStroke(e,pen,it,prediction) } }
                    finally { prediction?.recycle() }
                }
            } else if ((action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_POINTER_UP) && i == index) {
                if (!erasing) {
                    if (e.pointerCount == 1) predictor.record(e)
                    activeStroke?.let { live.finishStroke(e,pen,it) }
                }
                pen = -1
                activeStroke = null
            }
            return true
        }
        // Fingers navigate. Suppress palm motion while the tip is hovering or just lifted.
        if (e.eventTime-lastPen > 180 && pending.isEmpty()) {
            pinch.onTouchEvent(e)
            gestures.onTouchEvent(e)
        }
        return true
    }


    // Normalized page coordinates let PDF.js apply CropBox and rotation on export.
    fun export(): JSONArray {
        val output = JSONArray()
        for ((origin,stroke) in marks.drop(savedCount)) {
            val frame = origin.frame
            val points = JSONArray()
            for (i in 0 until stroke.inputs.size) {
                val p = stroke.inputs[i]
                points.put(((p.x-frame.left)/frame.width()).coerceIn(0f,1f).toDouble())
                points.put(((p.y-frame.top)/frame.height()).coerceIn(0f,1f).toDouble())
            }
            val rgb = stroke.brush.colorIntArgb
            output.put(JSONObject().put("page",origin.page+1).put("points",points)
                .put("width", (stroke.brush.size/frame.width()).toDouble())
                .put("color", JSONArray(listOf(Color.red(rgb),Color.green(rgb),Color.blue(rgb))))
                .put("opacity",Color.alpha(rgb)/255.0))
        }
        return output
    }
}
