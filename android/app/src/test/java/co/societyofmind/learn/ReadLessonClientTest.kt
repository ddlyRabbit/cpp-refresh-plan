package co.societyofmind.learn

import java.io.IOException
import okhttp3.Authenticator
import okhttp3.CookieJar
import okhttp3.MediaType
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.Protocol
import okhttp3.Response
import okhttp3.ResponseBody
import okhttp3.ResponseBody.Companion.toResponseBody
import okio.Buffer
import org.junit.Assert.*
import org.junit.Test

class ReadLessonClientTest {
    private val slug = "01-debugging-and-sanitizers"
    private val html = "<!doctype html><article><h1>Sample reading</h1><p>Café</p></article>"

    @Test fun acceptsOnlyAnApprovedSlugAndUsesAnAnonymousCanonicalGet() {
        for (candidate in listOf(null, "", "../read", "01-debugging-and-sanitizers.html",
            "01-debugging-and-sanitizers?session=x", "01-debugging-and-sanitizers#hello",
            "https://other.test/", "01%2Fdebugging-and-sanitizers", "99-unlisted"
        )) assertNull(ReadLessonClient.request(candidate))
        val request = ReadLessonClient.request(slug)!!
        assertEquals("GET", request.method)
        assertEquals("https://learn.societyofmind.co/c++/read/lessons/$slug.html", request.url.toString())
        assertEquals("text/html", request.header("Accept"))
        for (header in listOf("Authorization", "Cookie", "Proxy-Authorization", "Referer")) {
            assertNull(request.header(header))
        }
        val client = ReadLessonClient.newClient()
        assertSame(CookieJar.NO_COOKIES, client.cookieJar)
        assertSame(Authenticator.NONE, client.authenticator)
        assertSame(Authenticator.NONE, client.proxyAuthenticator)
        assertNull(client.cache)
        assertFalse(client.followRedirects)
        assertFalse(client.followSslRedirects)
        assertFalse(client.retryOnConnectionFailure)
        assertEquals(12000, client.callTimeoutMillis)
    }

    @Test fun readsBenignUtf8HtmlAsDataWithoutNetwork() {
        val client = ReadLessonClient.newClient().newBuilder().addInterceptor { chain ->
            assertEquals(ReadLessonClient.request(slug)!!.url, chain.request().url)
            response(200, html.toResponseBody("text/html; charset=utf-8".toMediaType()))
        }.build()
        assertEquals(html, ReadLessonClient.read(client.newCall(ReadLessonClient.request(slug)!!).execute()))
    }

    @Test fun rejectsRedirectErrorsWrongMimeInvalidEncodingAndOversizeBodies() {
        val mime = "text/html".toMediaType()
        for (status in listOf(204, 206, 301, 302, 307, 308, 401, 404, 500)) {
            assertThrows(IOException::class.java) {
                ReadLessonClient.read(response(status, html.toResponseBody(mime)))
            }
        }
        for (type in listOf("application/pdf", "text/plain", "text/html; charset=iso-8859-1")) {
            assertThrows(IOException::class.java) {
                ReadLessonClient.read(response(200, html.toResponseBody(type.toMediaType())))
            }
        }
        assertThrows(IOException::class.java) {
            ReadLessonClient.read(response(200, byteArrayOf(0xFF.toByte()).toResponseBody(mime)))
        }
        val bytes = ByteArray(ReadLessonClient.MAX_BYTES + 1) { 32 }
        assertThrows(IOException::class.java) {
            ReadLessonClient.read(response(200, bytes.toResponseBody(mime)))
        }
        val streaming = object : ResponseBody() {
            override fun contentLength() = -1L
            override fun contentType(): MediaType = mime
            override fun source() = Buffer().write(bytes)
        }
        assertThrows(IOException::class.java) { ReadLessonClient.read(response(200, streaming)) }
    }

    private fun response(status: Int, body: ResponseBody): Response = Response.Builder()
        .request(ReadLessonClient.request(slug)!!)
        .protocol(Protocol.HTTP_1_1)
        .code(status)
        .message("Fixture")
        .header("Location", "https://other.test/")
        .body(body)
        .build()
}
