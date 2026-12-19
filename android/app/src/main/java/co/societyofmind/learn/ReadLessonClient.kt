package co.societyofmind.learn

import java.io.IOException
import java.nio.ByteBuffer
import java.util.concurrent.Semaphore
import java.util.concurrent.TimeUnit
import okhttp3.Authenticator
import okhttp3.Call
import okhttp3.Callback
import okhttp3.CookieJar
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response

/** Anonymous, network-only retrieval of the approved public reading edition. */
internal object ReadLessonClient {
    private const val BASE = "https://learn.societyofmind.co/c++/read/lessons/"
    internal const val MAX_BYTES = 512 * 1024
    private val approved = setOf(
        "01-debugging-and-sanitizers", "02-class-invariants", "05-container-selection",
        "06-perfect-forwarding", "07-bounded-storage", "10-grid-traversal",
        "12-condition-variables", "12-cooperative-cancellation", "12-thread-sanitizer",
        "14-memory-resources-and-rtos", "14-portable-binary-layout", "14-runtime-timing",
        "16-nonlinear-estimation-intuition", "19-middleware-concepts", "21-benchmarking"
    )
    private val slots = Semaphore(4)
    private val client by lazy { newClient() }

    // Dedicated from WebView/account clients. No cookie or authentication challenge handling.
    internal fun newClient(): OkHttpClient = OkHttpClient.Builder()
        .cookieJar(CookieJar.NO_COOKIES)
        .authenticator(Authenticator.NONE)
        .proxyAuthenticator(Authenticator.NONE)
        .followRedirects(false)
        .followSslRedirects(false)
        .retryOnConnectionFailure(false)
        .cache(null)
        .connectTimeout(5, TimeUnit.SECONDS)
        .readTimeout(5, TimeUnit.SECONDS)
        .callTimeout(12, TimeUnit.SECONDS)
        .build()

    internal fun request(slug: String?): Request? {
        if (slug !in approved) return null
        return Request.Builder()
            .url(BASE + slug + ".html")
            .header("Accept", "text/html")
            .get()
            .build()
    }

    internal fun read(response: Response): String = response.use {
        if (it.code != 200) throw IOException("Reading unavailable")
        val body = it.body ?: throw IOException("Missing lesson")
        val type = body.contentType()
        if (type?.type != "text" || type.subtype != "html" ||
            type.charset(Charsets.UTF_8) != Charsets.UTF_8
        ) throw IOException("Unexpected lesson format")
        val source = body.source()
        // request() only buffers up to one segment beyond this cap and also covers
        // unknown lengths and decompressed HTTP bodies.
        if (body.contentLength() > MAX_BYTES || source.request(MAX_BYTES.toLong() + 1)) {
            throw IOException("Lesson is too large")
        }
        val bytes = source.readByteArray()
        if (bytes.isEmpty()) throw IOException("Missing lesson")
        Charsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString().removePrefix("\uFEFF")
    }

    /** Returns false for unapproved slugs, before starting any network work. */
    fun fetch(slug: String?, result: (String?) -> Unit): Boolean {
        val request = request(slug) ?: return false
        if (!slots.tryAcquire()) {
            result(null)
            return true
        }
        try {
            client.newCall(request).enqueue(object : Callback {
                override fun onFailure(call: Call, e: IOException) {
                    slots.release()
                    result(null)
                }

                override fun onResponse(call: Call, response: Response) {
                    val html = try { read(response) } catch (_: IOException) { null }
                    finally { slots.release() }
                    result(html)
                }
            })
        } catch (_: RuntimeException) {
            slots.release()
            result(null)
        }
        return true
    }
}
