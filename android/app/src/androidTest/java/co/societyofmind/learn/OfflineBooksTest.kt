package co.societyofmind.learn

import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import android.content.Context
import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File

@RunWith(AndroidJUnit4::class)
class OfflineBooksTest {
    @Test fun immutableLocalGenerationsAndConflictSafeQueue() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        val shelf = OfflineBooks(context)
        val owner = System.currentTimeMillis().toString()
        val token = "A".repeat(43) // synthetic credential; this test never starts the network worker
        val source = File.createTempFile("offline-test", ".pdf", context.cacheDir)
        source.writeText("%PDF-1.4 synthetic local generation")
        try {
            shelf.setSession(owner,token)
            var entry = shelf.store(owner,"emc",source,"sample.pdf",12,"cache",null)
            assertEquals("clean",entry.state)
            assertArrayEquals(source.readBytes(),shelf.part(owner,"emc",entry.generation,0))
            val first = entry
            source.appendText(" pen stroke")
            entry = shelf.store(owner,"emc",source,"sample.pdf",12,"annotate",entry.generation)
            assertEquals("pending",entry.state)
            assertTrue(runCatching{shelf.store(owner,"emc",source,"sample.pdf",12,"annotate",first.generation)}.isFailure)
            val snapshot=shelf.begin(entry)!!
            source.appendText(" another stroke")
            val later=shelf.store(owner,"emc",source,"sample.pdf",12,"annotate",entry.generation)
            // An already-open upload snapshot must not mutate when a newer PDF is saved.
            assertFalse(snapshot.input.bufferedReader().use{it.readText()}.contains("another stroke"))
            shelf.finish(entry,13,null)
            val rebased=shelf.info(owner,"emc")!!
            assertEquals(later.generation,rebased.generation)
            assertEquals(13L,rebased.base)
            assertEquals("pending",rebased.state)
            shelf.begin(rebased)!!.input.close()
            shelf.finish(rebased,null,"conflict")
            assertEquals("conflict",shelf.info(owner,"emc")!!.state)
            assertArrayEquals(source.readBytes(),shelf.part(owner,"emc",rebased.generation,0))
            val replaced=shelf.queue(owner,"emc",rebased.generation,14)
            assertEquals("pending",replaced.state)
            assertEquals(14L,replaced.base)
            // Session switch denies any direct read of the previous account.
            shelf.setSession("guest",null)
            assertTrue(runCatching{shelf.info(owner,"emc")}.isFailure)
            shelf.setSession(owner,token)
            shelf.useCloud(owner,"emc",replaced.generation)
            assertNull(shelf.info(owner,"emc"))
        } finally { shelf.setSession("guest",null);source.delete() }
    }

    private fun snapshot(checks:String,notes:String="{}",start:String="",off:String="[]",books:String="{}")=
        JSONObject().put("progress",JSONObject().put("checks",JSONObject(checks)).put("notes",JSONObject(notes))
            .put("start",start).put("off",org.json.JSONArray(off))).put("books",JSONObject(books))

    @Test fun progressMergeMatchesSharedThreeWaySemantics() {
        val base=snapshot("""{"done":1,"toggle":1}""","""{"old":"text","same":"base"}""","2026-01-01","""["2026-01-02"]""","""{"emc":{"name":"old"}}""")
        val local=snapshot("""{"done":1,"own":1,"toggle":0}""","""{"same":"local"}""","2026-01-01","[]","""{"emc":{"name":"old"}}""")
        val remote=snapshot("""{"done":1,"toggle":1,"other":1}""","""{"old":"edited","same":"remote","new":"note"}""","2026-01-03","""["2026-01-02","2026-01-04"]""","""{"emc":{"name":"new"}}""")
        val expected=snapshot("""{"done":1,"own":1,"toggle":0,"other":1}""","""{"same":"local","new":"note"}""","2026-01-03","""["2026-01-04"]""","""{"emc":{"name":"new"}}""")
        assertTrue(ProgressMerge.equal(expected,ProgressMerge.merge(base,local,remote)))
    }

    @Test fun legacyDepthAggregateCannotResurrectAnExplicitUntick() {
        val base=snapshot("""{"d1-depth-0":1,"d1-depth-emc:item:1":1,"d1-depth-emc:item:2":1}""")
        val local=snapshot("""{"d1-depth-0":0,"d1-depth-emc:item:1":0,"d1-depth-emc:item:2":1}""")
        val remote=snapshot("""{"d1-depth-0":1,"other":1}""")
        val expected=snapshot("""{"d1-depth-0":0,"d1-depth-emc:item:1":0,"d1-depth-emc:item:2":1,"other":1}""")
        assertTrue(ProgressMerge.equal(expected,ProgressMerge.merge(base,local,remote)))
    }

    @Test fun olderClientCannotDeleteModernExplicitChecks() {
        val base=snapshot("""{"course-schema-v2":1,"concept-6-2":0,"dv2-2-depth-tour:chapter:2":0,"dv2-2-depth-0":0,"dv2-1-problems-leetcode-1":1,"oldDone":1}""","""{"note":"old"}""")
        val local=base
        val remote=snapshot("""{"d2-videos-1":1,"other":1}""","{}")
        val expected=snapshot("""{"course-schema-v2":1,"concept-6-2":0,"dv2-2-depth-tour:chapter:2":0,"dv2-2-depth-0":0,"dv2-1-problems-leetcode-1":1,"d2-videos-1":1,"other":1}""","{}")
        assertTrue(ProgressMerge.equal(expected,ProgressMerge.merge(base,local,remote)))
    }

    @Test fun modernDepthUnassignedSiblingStaysAbsent() {
        val base=snapshot("""{"course-schema-v2":1,"dv2-2-depth-tour:chapter:2":1}""")
        val local=snapshot("""{"course-schema-v2":1,"dv2-2-depth-tour:chapter:2":0}""")
        val remote=snapshot("""{"course-schema-v2":1,"dv2-2-depth-tour:chapter:2":1,"dv2-2-depth-tour:chapter:5":1}""")
        val expected=snapshot("""{"course-schema-v2":1,"dv2-2-depth-tour:chapter:2":0,"dv2-2-depth-tour:chapter:5":1,"dv2-2-depth-0":0}""")
        assertTrue(ProgressMerge.equal(expected,ProgressMerge.merge(base,local,remote)))
    }

    @Test fun progressSnapshotDoesNotClearNewerEdits() {
        val context=ApplicationProvider.getApplicationContext<Context>()
        val shelf=OfflineBooks(context)
        val owner=(System.currentTimeMillis()+1).toString()
        try {
            shelf.setSession(owner,"B".repeat(43))
            val base=snapshot("{}")
            val old=shelf.stageProgress(owner,20,snapshot("""{"x":1}"""),base)
            val newer=shelf.stageProgress(owner,20,snapshot("""{"x":1,"y":1}"""),base)
            val committed=snapshot("""{"x":1,"remote":1}""")
            shelf.finishProgress(old,21,null,committed)
            val record=shelf.progress(owner)!!
            assertEquals(newer.generation,record.generation)
            assertEquals(21L,record.base)
            assertEquals("pending",record.state)
            assertTrue(ProgressMerge.equal(committed,record.basePayload))
            assertTrue(ProgressMerge.equal(snapshot("""{"x":1,"y":1,"remote":1}"""),record.payload))
            // Still-stale WebView unticks x; the background-merged remote item survives.
            val latest=shelf.stageProgress(owner,20,snapshot("""{"x":0,"y":1}"""),base)
            assertTrue(ProgressMerge.equal(snapshot("""{"x":0,"y":1,"remote":1}"""),latest.payload))
            assertEquals(21L,latest.base)
            shelf.finishProgress(latest,22,null,latest.payload)
            assertEquals("clean",shelf.progress(owner)!!.state)
            assertEquals(22L,shelf.progressInfo(owner).getLong("base"))
            assertTrue(shelf.progressInfo(owner).getLong("lastSync")>0)
            shelf.setSession("guest",null)
            assertTrue(runCatching{shelf.progressInfo(owner)}.isFailure)
        } finally { shelf.setSession("guest",null) }
    }
    @Test fun inkJournalSurvivesNewGenerationAndReopen() {
        val context=ApplicationProvider.getApplicationContext<Context>()
        val shelf=OfflineBooks(context)
        val owner=(System.currentTimeMillis()+7).toString()
        val source=File.createTempFile("ink-test",".pdf",context.cacheDir)
        source.writeText("%PDF original")
        try {
            shelf.setSession(owner,"B".repeat(43))
            val first=shelf.store(owner,"emc",source,"sample.pdf",1,"cache",null)
            shelf.journalOpen(owner,"emc",first.generation)
            val delta=JSONObject().put("marks",org.json.JSONArray()).put("deleted",org.json.JSONArray()).put("version",1)
            shelf.journalStage(owner,"emc",delta)
            source.appendText(" edit")
            val second=shelf.store(owner,"emc",source,"sample.pdf",1,"annotate",first.generation)
            val reopened=OfflineBooks(context)
            assertEquals(delta.toString(),reopened.journalOpen(owner,"emc",second.generation).getJSONObject("delta").toString())
            assertEquals("%PDF original",String(reopened.journalPart(owner,"emc",0)))
            assertTrue(runCatching{reopened.store(owner,"emc",source,"sample.pdf",2,"cache",second.generation)}.isFailure)
            assertTrue(runCatching{reopened.useCloud(owner,"emc",second.generation)}.isFailure)
            reopened.journalClear(owner,"emc")
            assertFalse(reopened.journalPending(owner,"emc"))
        }finally{source.delete();shelf.setSession("guest",null)}
    }
}
