package co.societyofmind.learn

import android.os.SystemClock
import androidx.test.core.app.ActivityScenario
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.util.concurrent.ArrayBlockingQueue
import java.util.concurrent.TimeUnit

@RunWith(AndroidJUnit4::class)
class HostedCatalogTest {
    @Test fun sameInstallationDiscoversLessonAndCourseThenKeepsBothOffline() {
        val context=InstrumentationRegistry.getInstrumentation().targetContext
        val base=context.assets.open("public/course-catalog-bundled.json").bufferedReader().use { it.readText() }
        fun fixture(title:String,second:Boolean):String {
            val snapshot=JSONObject(base)
            val courses=snapshot.getJSONArray("courses")
            val cpp=(0 until courses.length()).map(courses::getJSONObject).first { it.getString("id")=="cpp" }
            val concepts=cpp.getJSONObject("plan").getJSONArray("days").getJSONObject(0).getJSONArray("concepts")
            concepts.getJSONObject(0).put("title",title)
            if(second){
                val extra=JSONObject(cpp.toString()).put("id","fixture-course")
                    .put("path","/fixture-course/").put("title","Fixture Compatible Course")
                    .put("progressKey","fixture-course-progress-v1")
                extra.getJSONObject("plan").put("title","Fixture Compatible Course")
                    .getJSONArray("days").getJSONObject(0).getJSONArray("concepts").getJSONObject(0).put("title","Fixture lesson")
                val days=extra.getJSONObject("plan").getJSONArray("days")
                for(i in 0 until days.length()){
                    val items=days.getJSONObject(i).getJSONArray("concepts")
                    for(j in 0 until items.length()){
                        val c=items.getJSONObject(j)
                        if(!c.isNull("slug"))c.put("read", c.getString("read").replace("/c++/","/fixture-course/"))
                    }
                }
                courses.put(extra)
            }
            return snapshot.toString()
        }
        val root="https://learn.societyofmind.co/"
        val version=context.packageManager.getPackageInfo(context.packageName,0).longVersionCode
        try {
            CourseCatalogFixture.setForTest(context,null)
            ActivityScenario.launch(MainActivity::class.java).use { scenario ->
                fun js(source:String):String {
                    val result=ArrayBlockingQueue<String>(1)
                    scenario.onActivity { it.bridge.webView.evaluateJavascript(source){ v->result.offer(v) } }
                    return result.poll(4,TimeUnit.SECONDS)?:"timeout"
                }
                fun waitFor(expression:String){
                    repeat(100){if(js("Boolean($expression)")=="true")return;SystemClock.sleep(150)}
                    fail("Missing $expression at "+js("location.href")+" body="+js("document.body?.innerText.slice(0,250)"))
                }
                fun load(path:String,online:Boolean=true){
                    scenario.onActivity { a->
                        a.bridge.webView.setNetworkAvailable(online)
                        a.bridge.webView.loadUrl(root+path)
                    }
                }
                load("c++/index.html#/day/1",false)
                waitFor("window.PLAN && document.querySelector('.day .checklist')")
                CourseCatalogFixture.setForTest(context,fixture("Fixture edition A",false))
                load("index.html")
                waitFor("document.querySelector('.course[data-key=\"cpp-refresh-progress-v1\"]')")
                js("document.querySelector('.course[data-key=\"cpp-refresh-progress-v1\"]').click()")
                waitFor("window.PLAN?.days[0].concepts[0].title==='Fixture edition A'")
                js("location.hash='#/day/1'")
                waitFor("document.querySelector('.checklist input')")
                js("(()=>{const c=document.querySelector('.checklist input');if(!c.checked)c.click();})()")
                val firstId=js("window.PLAN.days[0].concepts[0].id")
                waitFor("JSON.parse(localStorage.getItem('cpp-refresh-progress-v1:guest')).checks[$firstId]===1")
                CourseCatalogFixture.setForTest(context,fixture("Fixture edition B",true))
                load("index.html")
                waitFor("document.querySelector('.course[href*=fixture-course]')")
                js("document.querySelector('.course[href*=fixture-course]').click()")
                waitFor("window.hostedCourse?.id==='fixture-course' && document.querySelector('.plan-action')")
                js("location.hash='#/day/1'")
                waitFor("document.querySelector('.checklist input') && window.PLAN.days[0].concepts[0].title==='Fixture lesson'")
                waitFor("!document.querySelector('.checklist input').checked")
                CourseCatalogFixture.setForTest(context,"{\"schemaVersion\":1,\"courses\":[]}")
                load("index.html")
                waitFor("document.querySelector('.course[href*=fixture-course]')")
                // Reload each course from a warm cache with runtime fetch disabled.
                CourseCatalogFixture.setForTest(context,null)
                load("c++/index.html?course=fixture-course#/day/1",false)
                waitFor("window.hostedCourse?.id==='fixture-course' && document.querySelector('.day .checklist')")
                load("c++/index.html#/day/1",false)
                waitFor("window.PLAN?.days[0].concepts[0].title==='Fixture edition B' && document.querySelector('.checklist input')?.checked")
                assertEquals(version,context.packageManager.getPackageInfo(context.packageName,0).longVersionCode)
            }
        } finally { CourseCatalogFixture.setForTest(context,null) }
    }
}

