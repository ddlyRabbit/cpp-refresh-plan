package co.societyofmind.learn

import android.content.Context
import android.graphics.*
import android.graphics.pdf.PdfRenderer
import android.graphics.pdf.RenderParams
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.util.LruCache
import android.view.View
import java.util.concurrent.Executors
import kotlin.math.*

/** One renderer thread. Stale work is skipped before allocation on every pan or pinch. */
internal class Paper(context: Context, private val pdf: PdfRenderer, val key: String, start: Int,
                     private val report: (Int, Int) -> Unit) : View(context) {
    private val prefs = context.getSharedPreferences("positions", Context.MODE_PRIVATE)
    private val worker = Executors.newSingleThreadExecutor()
    private val main = Handler(Looper.getMainLooper())
    private val paint = Paint(Paint.FILTER_BITMAP_FLAG)
    private val count = pdf.pageCount
    private val sizes = mutableMapOf<Int, Point>()
    private val failed = mutableSetOf<Int>()
    private val sizing = mutableSetOf<Int>()
    private val gap = 10 * resources.displayMetrics.density
    private val tileSize = 768
    private data class Tile(val page: Int, val pixels: Int, val x: Int, val y: Int)
    private val tiles = object : LruCache<Tile, Bitmap>(
        min(64L * 1024 * 1024, Runtime.getRuntime().maxMemory()/6).toInt()) {
        override fun sizeOf(key: Tile, value: Bitmap) = value.byteCount
    }
    private val pending = mutableSetOf<Tile>()
    @Volatile private var wanted: Set<Tile> = emptySet()
    @Volatile private var closed = false
    var ink: ((Canvas, Int, RectF) -> Unit)? = null
    private var index = (if (start > 0) start - 1 else prefs.getInt("$key.page", 0)).coerceIn(0, count-1)
    private var zoom = prefs.getFloat("$key.zoom", 1f).coerceIn(1f, 6f)
    private var left = prefs.getFloat("$key.left", 0f)
    private var offset = if (start > 0) 0f else prefs.getFloat("$key.offset", 0f)
    private val span get() = max(width * zoom, 1f)
    private fun ratio(page: Int) = sizes[page]?.let { it.y.toFloat() / it.x } ?: 1.414f
    private var lastReport = -1
    private val persistSoon = Runnable { if (!closed) persist() }

    fun persist() {
        prefs.edit().putInt("$key.page", index).putFloat("$key.offset", offset)
            .putFloat("$key.zoom", zoom).putFloat("$key.left", left).apply()
    }

    fun close() {
        if (closed) return
        main.removeCallbacks(persistSoon)
        persist()
        closed = true
        wanted = emptySet()
        worker.execute { pdf.close() }
        worker.shutdown()
        tiles.evictAll()
    }

    fun jump(number: Int) {
        index = (number-1).coerceIn(0, count-1)
        offset = 0f
        left = 0f
        pan(0f, 0f)
    }

    fun scaleBy(factor: Float, x: Float, y: Float) {
        val old = span
        zoom = (zoom * factor).coerceIn(1f, 6f)
        pan(x * (span / old - 1f), y * (span / old - 1f))
    }

    fun pan(dx: Float, dy: Float) {
        left = (left + dx/span).coerceIn(0f, 1f - 1f/zoom)
        offset += dy/span
        while (index > 0 && offset < 0f) {
            index--
            offset += ratio(index) + gap/span
        }
        while (index < count-1 && offset >= ratio(index) + gap/span) {
            offset -= ratio(index) + gap/span
            index++
        }
        offset = offset.coerceIn(0f, if (index == count-1) max(0f, ratio(index)-height/span) else ratio(index)+gap/span)
        invalidate()
        main.removeCallbacks(persistSoon)
        if (!closed) main.postDelayed(persistSoon, 500)
    }

    private fun visible(block: (Int, RectF) -> Unit) {
        var top = -offset * span
        var page = index
        while (page < count && top < height) {
            val bottom = top + ratio(page)*span
            if (bottom > 0) block(page, RectF(-left*span, top, (1-left)*span, bottom))
            top = bottom + gap
            page++
        }
    }

    fun pageAt(x: Float, y: Float): Pair<Int, RectF>? {
        var result: Pair<Int, RectF>? = null
        visible { page, bounds -> if (page in sizes && bounds.contains(x,y)) result = page to bounds }
        return result
    }

    private fun measurePage(page: Int) {
        if (page in sizes || page in failed || !sizing.add(page)) return
        worker.execute {
            if (closed) return@execute
            val size = runCatching { pdf.openPage(page).use { Point(it.width, it.height) } }.getOrNull()
            main.post {
                sizing.remove(page)
                if (size != null && size.x > 0 && size.y > 0) sizes[page] = size else failed.add(page)
                pan(0f,0f)
            }
        }
    }

    private fun request(tile: Tile, size: Point) {
        if (!pending.add(tile)) return
        worker.execute {
            val bitmap = if (!closed && tile in wanted) runCatching {
                pdf.openPage(tile.page).use { page ->
                    val scale = tile.pixels.toFloat()/size.x
                    val matrix = Matrix().apply {
                        setScale(scale, scale)
                        postTranslate(-tile.x.toFloat(), -tile.y.toFloat())
                    }
                    val w = min(tileSize, tile.pixels - tile.x)
                    val h = min(tileSize, ceil(size.y*scale).toInt() - tile.y)
                    Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).apply {
                        eraseColor(Color.WHITE)
                        // Ink and Highlight are drawn as editable overlays; do not also
                        // bake them into cached tiles. Keep other supported annotation
                        // types visible on the newer Android renderer.
                        if (Build.VERSION.SDK_INT >= 35) {
                            val flags = RenderParams.FLAG_RENDER_TEXT_ANNOTATIONS or
                                RenderParams.FLAG_RENDER_STAMP_ANNOTATIONS or
                                RenderParams.FLAG_RENDER_FREETEXT_ANNOTATIONS
                            val params = RenderParams.Builder(PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                                .setRenderFlags(flags).build()
                            page.render(this, null, matrix, params)
                        } else {
                            page.render(this, null, matrix, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                        }
                    }
                }
            }.onFailure { main.post { failed.add(tile.page) } }.getOrNull() else null
            main.post {
                pending.remove(tile)
                if (!closed && bitmap != null) tiles.put(tile, bitmap)
                if (!closed) postInvalidateOnAnimation()
            }
        }
    }

    override fun onDraw(canvas: Canvas) {
        if (closed || width == 0) return
        canvas.drawColor(0xffcdd2df.toInt())
        val requests = linkedSetOf<Tile>()
        val pageNumber = (pageAt(width/2f, height/4f)?.first ?: index) + 1
        val percent = (zoom*100).roundToInt()
        if (lastReport != pageNumber*1000+percent) {
            lastReport = pageNumber*1000+percent
            report(pageNumber, percent)
        }
        visible { page, bounds ->
            paint.color = Color.WHITE
            canvas.drawRect(bounds, paint)
            val size = sizes[page]
            if (page in failed) {
                paint.color = Color.DKGRAY
                paint.textSize = 17 * resources.displayMetrics.density
                canvas.drawText("Unable to render page " + (page+1), 32f, max(64f,bounds.top+64f), paint)
            } else if (size == null) measurePage(page)
            else {
                canvas.save()
                canvas.clipRect(bounds)
                // A low-resolution page stays visible while sharper tiles are rendered.
                fun level(pixels: Int) {
                    val factor = span/pixels
                    val x0 = floor(-bounds.left/factor/tileSize).toInt().coerceAtLeast(0)*tileSize
                    val y0 = floor(-bounds.top/factor/tileSize).toInt().coerceAtLeast(0)*tileSize
                    val x1 = min(pixels, ceil((width-bounds.left)/factor).toInt())
                    val y1 = min(ceil(size.y*(pixels.toFloat()/size.x)).toInt(), ceil((height-bounds.top)/factor).toInt())
                    for (y in y0 until y1 step tileSize) for (x in x0 until x1 step tileSize) {
                        val tile = Tile(page,pixels,x,y)
                        val bitmap = tiles.get(tile)
                        if (bitmap == null) requests.add(tile)
                        else {
                            val l = bounds.left+x*factor
                            val t = bounds.top+y*factor
                            canvas.drawBitmap(bitmap,null, RectF(l,t,l+bitmap.width*factor,t+bitmap.height*factor),paint)
                        }
                    }
                }
                level(480)
                level(ceil(span/256f).toInt()*256)
                ink?.invoke(canvas,page,bounds)
                canvas.restore()
            }
        }
        wanted = requests
        requests.forEach { request(it, sizes.getValue(it.page)) }
    }
}
