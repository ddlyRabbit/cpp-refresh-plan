package co.societyofmind.learn

import android.content.ContentValues
import android.graphics.pdf.PdfRenderer
import android.os.ParcelFileDescriptor
import android.provider.MediaStore
import android.util.Base64
import android.view.ViewGroup
import android.widget.FrameLayout
import com.getcapacitor.JSObject
import java.io.File
import kotlin.math.roundToInt
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "Tablet")
class Tablet : Plugin() {
    @PluginMethod
    fun login(call: PluginCall) {
        activity.runOnUiThread {
            try {
                (activity as MainActivity).signIn()
                call.resolve()
            } catch (e: Exception) { call.reject("Open a browser to sign in.", e) }
        }
    }

    private var reader: Reader? = null
    private val incoming get() = File(context.cacheDir, "incoming.tmp")

    // Chunked transfers keep large books out of a single WebView bridge message.
    @PluginMethod
    fun chunk(call: PluginCall) {
        try {
            val offset = call.getInt("offset") ?: error("Missing offset")
            val bytes = Base64.decode(call.getString("data"),Base64.DEFAULT)
            if (offset == 0) incoming.delete()
            require(offset.toLong() == incoming.length())
            incoming.appendBytes(bytes)
            call.resolve()
        } catch (e: Exception) { call.reject("Could not stage file",e) }
    }

    @PluginMethod
    fun download(call: PluginCall) {
        val resolver = context.contentResolver
        val json = call.getBoolean("json",false) == true
        val values = ContentValues().apply {
            val supplied = call.getString("name")?.replace(Regex("[^\\p{L}\\p{N}._ -]"), "_")?.take(160)
            put(MediaStore.MediaColumns.DISPLAY_NAME, if (json) "cpp-refresh-progress.json" else (supplied?.takeIf { it.endsWith(".pdf", true) } ?: "Annotated book.pdf"))
            put(MediaStore.MediaColumns.MIME_TYPE, if (json) "application/json" else "application/pdf")
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        try {
            val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI,values) ?: error("Downloads unavailable")
            try {
                resolver.openOutputStream(uri)!!.use { output -> incoming.inputStream().use { it.copyTo(output) } }
                values.clear()
                values.put(MediaStore.MediaColumns.IS_PENDING,0)
                resolver.update(uri,values,null,null)
                call.resolve()
            } catch (e: Exception) {
                resolver.delete(uri,null,null)
                throw e
            }
        } catch (e: Exception) { call.reject("Download failed",e) }
        finally { incoming.delete() }
    }

    @PluginMethod
    fun open(call: PluginCall) {
        val pdf = try {
            val fd = ParcelFileDescriptor.open(incoming,ParcelFileDescriptor.MODE_READ_ONLY)
            try { PdfRenderer(fd) } catch (e: Exception) { fd.close(); throw e }
        } catch (e: Exception) { call.reject("Android could not read this PDF",e); return }
        finally { incoming.delete() }
        activity.runOnUiThread {
            var view: Reader? = null
            try {
                check(reader == null && pdf.pageCount > 0)
                val created = Reader(activity,pdf,call.getString("key")!!,call.getInt("page") ?: 0,
                    { page, percent -> notifyListeners("position",JSObject().put("page",page).put("percent",percent)) },
                    { notifyListeners("edits", JSObject().put("dirty",reader?.dirty == true)) })
                view = created
                place(created,call)
                val parent = activity.findViewById<FrameLayout>(android.R.id.content)
                parent.addView(created,created.layoutParams)
                reader = created
                call.resolve(JSObject().put("count",pdf.pageCount))
            } catch (e: Exception) {
                if (view != null) {
                    (view.parent as? ViewGroup)?.removeView(view)
                    view.paper.close()
                    if (reader === view) reader = null
                } else pdf.close()
                call.reject("Cannot display PDF",e)
            }
        }
    }

    private fun place(view: Reader, call: PluginCall) {
        val web = bridge.webView
        val scale = web.width / (call.getFloat("viewport") ?: 1f)
        fun px(name: String) = ((call.getFloat(name) ?: 0f)*scale).roundToInt()
        val params = FrameLayout.LayoutParams(px("width").coerceAtLeast(1),px("height").coerceAtLeast(1))
        params.leftMargin = px("x")
        params.topMargin = px("y")
        view.layoutParams = params
    }

    @PluginMethod
    fun control(call: PluginCall) {
        activity.runOnUiThread {
            val view = reader
            if (view == null) { call.reject("Reader closed"); return@runOnUiThread }
            try {
                val action = call.getString("action")
                if (view.busy && action != "resize") error("Finish the stroke first")
                if (view.frozen && action !in setOf("resume", "resize")) error("PDF save is in progress")
                when (action) {
                    "resize" -> place(view,call)
                    "jump" -> view.paper.jump(call.getInt("page")!!)
                    "fit" -> view.paper.scaleBy(.1f,0f,0f)
                    "pen" -> view.configure(call.getString("tool")!!,call.getString("color")!!,call.getFloat("size")!!)
                    "undo" -> view.undo()
                    "redo" -> view.redo()
                    "export" -> {
                        view.frozen = true
                        bridge.execute {
                            try { call.resolve(JSObject().put("marks",view.export())) }
                            catch (e: Exception) { call.reject("Export failed",e) }
                        }
                        return@runOnUiThread
                    }
                    "resume" -> {
                        if (call.getBoolean("saved",false) == true) view.saved()
                        view.frozen = false
                    }
                    "close" -> dismiss()
                }
                call.resolve()
            } catch (e: Exception) { call.reject(e.message,e) }
        }
    }

    private fun dismiss() {
        reader?.let {
            (it.parent as? ViewGroup)?.removeView(it)
            it.paper.close()
        }
        reader = null
    }
    override fun handleOnPause() { reader?.paper?.persist() }
    override fun handleOnDestroy() { dismiss(); incoming.delete() }
}
