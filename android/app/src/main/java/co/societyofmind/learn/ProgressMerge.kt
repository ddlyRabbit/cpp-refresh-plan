package co.societyofmind.learn

import org.json.JSONArray
import org.json.JSONObject

/** Mirrors offline-progress.mjs: missing keys are edits, local wins on the same field. */
internal object ProgressMerge {
    private val blocked = setOf("__proto__", "constructor", "prototype")
    private fun obj(v:Any?) = v as? JSONObject ?: JSONObject()
    private fun keys(v:JSONObject) = v.keys().asSequence().toSet()
    internal fun equal(a:Any?,b:Any?):Boolean = when {
        a==null || b==null -> a==null && b==null
        a===JSONObject.NULL || b===JSONObject.NULL -> a===JSONObject.NULL && b===JSONObject.NULL
        a is JSONObject && b is JSONObject -> keys(a)==keys(b) && keys(a).all{equal(a.opt(it),b.opt(it))}
        a is JSONArray && b is JSONArray -> a.length()==b.length() && (0 until a.length()).all{equal(a.opt(it),b.opt(it))}
        a is Number && b is Number -> a.toDouble()==b.toDouble()
        else -> a==b
    }
    private fun choose(b:Any?,l:Any?,r:Any?) = if(equal(b,l))r else l
    private val modernCheck=Regex("^(concept-[0-9]+-[0-9]+|dv2-[0-9]+-.*)$")
    private fun map(b:Any?,l:Any?,r:Any?,checks:Boolean=false):JSONObject {
        val base=obj(b);val local=obj(l);val remote=obj(r)
        return JSONObject().apply {
            (keys(base)+keys(local)+keys(remote)).filterNot{it in blocked}.forEach{k->
                if(checks&&k=="course-schema-v2"){
                    if(truth(base.opt(k))||truth(local.opt(k))||truth(remote.opt(k)))put(k,1)
                }else{
                    val modern=checks&&modernCheck.matches(k)
                    val left=if(modern&&!truth(local.opt("course-schema-v2"))&&!local.has(k))base.opt(k) else local.opt(k)
                    val right=if(modern&&!truth(remote.opt("course-schema-v2"))&&!remote.has(k))base.opt(k) else remote.opt(k)
                    choose(base.opt(k),left,right)?.let{put(k,it)}
                }
            }
        }
    }
    private fun strings(v:Any?):Set<String> = (v as? JSONArray)?.let{a->
        (0 until a.length()).mapNotNull{a.opt(it) as? String}.toSet()
    } ?: emptySet()
    private fun truth(v:Any?)=when(v){null,JSONObject.NULL,false->false; is Number->v.toDouble()!=0.0;is String->v.isNotEmpty();else->true}
    private fun depthChecks(b:Any?,l:Any?,r:Any?):JSONObject {
        val pattern=Regex("^(d.+-depth-)[^:]+:[^:]+:.+$")
        val groups=(keys(obj(b))+keys(obj(l))+keys(obj(r))).mapNotNull{k->
            pattern.matchEntire(k)?.let{it.groupValues[1]+"0" to k}
        }.groupBy({it.first},{it.second})
        fun expand(v:Any?):JSONObject {
            val out=JSONObject(obj(v).toString())
            for((aggregate,chapters) in groups){
                if(!truth(out.opt(aggregate)) && chapters.none{out.has(it)})continue
                for(k in chapters)if(!out.has(k)&&(!aggregate.startsWith("dv2-")||truth(out.opt(aggregate))))out.put(k,if(truth(out.opt(aggregate)))1 else 0)
                out.put(aggregate,if(chapters.all{truth(out.opt(it))})1 else 0)
            }
            return out
        }
        val merged=map(expand(b),expand(l),expand(r),true)
        for((aggregate,chapters) in groups)if(chapters.any{merged.has(it)})
            merged.put(aggregate,if(chapters.all{truth(merged.opt(it))})1 else 0)
        return merged
    }
    fun merge(base:JSONObject,local:JSONObject,remote:JSONObject):JSONObject {
        val b=obj(base.opt("progress"));val l=obj(local.opt("progress"));val r=obj(remote.opt("progress"))
        val bs=strings(b.opt("off"));val ls=strings(l.opt("off"));val rs=strings(r.opt("off"))
        return JSONObject().put("progress",JSONObject()
            .put("checks",depthChecks(b.opt("checks"),l.opt("checks"),r.opt("checks")))
            .put("notes",map(b.opt("notes"),l.opt("notes"),r.opt("notes")))
            .put("start",choose(b.optString("start",""),l.optString("start",""),r.optString("start","")))
            .put("off",JSONArray((bs+ls+rs).filter{choose(it in bs,it in ls,it in rs)==true}.sorted())))
            .put("books",map(base.opt("books"),local.opt("books"),remote.opt("books")))
    }
}
