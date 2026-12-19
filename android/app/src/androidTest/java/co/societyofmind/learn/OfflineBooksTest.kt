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

    @Test fun progressSnapshotDoesNotClearNewerEdits() {
        val context=ApplicationProvider.getApplicationContext<Context>()
        val shelf=OfflineBooks(context)
        val owner=(System.currentTimeMillis()+1).toString()
        try {
            shelf.setSession(owner,"B".repeat(43))
            val old=shelf.stageProgress(owner,20,JSONObject().put("progress",JSONObject().put("x",1)))
            val newer=shelf.stageProgress(owner,20,JSONObject().put("progress",JSONObject().put("x",2)))
            shelf.finishProgress(old,21,null)
            val record=shelf.progress(owner)!!
            assertEquals(newer.generation,record.generation)
            assertEquals(21L,record.base)
            assertEquals("pending",record.state)
            shelf.acknowledgeProgress(owner,old.payload,21)
            assertEquals("pending",shelf.progress(owner)!!.state)
            shelf.acknowledgeProgress(owner,newer.payload,22)
            assertEquals("clean",shelf.progress(owner)!!.state)
        } finally { shelf.setSession("guest",null) }
    }
}
