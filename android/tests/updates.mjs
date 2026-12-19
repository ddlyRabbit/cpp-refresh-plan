import assert from "node:assert/strict";
import {selectPreview,checkPreview} from "../updates.mjs";
const make=(id,n,conclusion,extra={})=>({id,run_number:n,head_branch:"codex/android-app",event:"push",status:"completed",conclusion,...extra});
const runs=[make(1,6,"success"),make(2,7,"failure"),make(3,8,"success",{head_branch:"main"}),
  make(4,9,"success"),make(5,10,"success",{status:"in_progress"})];
const artifacts={1:[{id:101,name:"android-preview-apk",expired:false,size_in_bytes:100}],2:[{id:102,name:"android-preview-apk",expired:false,size_in_bytes:100}],
  3:[{id:103,name:"android-preview-apk",expired:false,size_in_bytes:100}],4:[{id:104,name:"android-preview-unsigned",expired:false,size_in_bytes:100}]};
assert.equal(selectPreview(runs,artifacts,5).versionCode,8);
assert.equal(selectPreview(runs,artifacts,5,{stableOnly:true}).versionCode,8);
assert.equal(selectPreview(runs,artifacts,8),null);
assert.equal(selectPreview(runs,artifacts,5).url,"https://github.com/ddlyRabbit/knowledge_fountain/actions/runs/3/artifacts/103");
assert.equal(selectPreview([make(4,9,"success")],{4:[{id:99,name:"android-preview-apk",expired:true,size_in_bytes:100}]},5),null);
const fake=async(url)=>({ok:true,json:async()=>url.includes("/workflows/")?{workflow_runs:runs.filter(r=>r.head_branch===new URL(url).searchParams.get("branch"))}:{artifacts:artifacts[url.match(/runs\/(\d+)\/artifacts/)[1]]||[]}});
assert.equal((await checkPreview(5,{stableOnly:true},fake)).versionCode,8);
assert.equal(selectPreview([make(9,99,"success",{head_branch:"feature"}),make(10,100,"success",{event:"pull_request"}),make(11,101,"success",{event:"workflow_dispatch"})],{9:artifacts[1],10:artifacts[1],11:artifacts[1]},5),null);
assert.equal(selectPreview([runs[1]],artifacts,5).tested,false);
assert.equal(selectPreview([runs[1]],artifacts,5,{stableOnly:true}),null);
assert.equal((await checkPreview(5,{stableOnly:true},fake)).runId,3);
assert.equal(await checkPreview(8,{stableOnly:true},fake),null);
console.log("PASS: update check selects only newer signed Android preview artifacts, distinguishes untested builds.");
