// Public, read-only GitHub release discovery. Never downloads or installs automatically.
// Only signed preview artifacts from the dedicated Android integration branch are eligible.
export const repo = "ddlyRabbit/knowledge_fountain";
export const branch = "codex/android-app";
export const workflow = "android-preview.yml";
const api = "https://api.github.com/repos/"+repo;
const validId = value => Number.isSafeInteger(value)&&value>0;
export function selectPreview(runs,artifactsByRun,currentVersion,{stableOnly=false}={}){
  if(!Number.isSafeInteger(currentVersion)||currentVersion<1) return null;
  const sorted=(Array.isArray(runs)?runs:[]).filter(r=>validId(r.id)&&validId(r.run_number)&&
    r.head_branch===branch&&r.event==="push"&&r.status==="completed"&&r.run_number>currentVersion&&
    (!stableOnly||r.conclusion==="success")).sort((a,b)=>b.run_number-a.run_number);
  for(const run of sorted){
    const artifact=(artifactsByRun[String(run.id)]||[]).find(a=>a.name==="android-preview-apk"&&
      validId(a.id)&&a.expired===false&&a.size_in_bytes>0);
    if(artifact)return {
      versionCode:run.run_number,versionName:"0.1."+run.run_number,tested:run.conclusion==="success",
      artifactId:artifact.id,runId:run.id,
      url:`https://github.com/${repo}/actions/runs/${run.id}/artifacts/${artifact.id}`,
      runUrl:`https://github.com/${repo}/actions/runs/${run.id}`
    };
  }
  return null;
}
async function readJson(path,fetchImpl){
  const result=await fetchImpl(api+path,{headers:{Accept:"application/vnd.github+json"},cache:"no-store",
    signal:typeof AbortSignal.timeout==="function"?AbortSignal.timeout(12000):undefined,credentials:"omit"});
  if(!result.ok)throw new Error("GitHub update check unavailable ("+result.status+")");
  return result.json();
}
export async function checkPreview(currentVersion,options={},fetchImpl=fetch){
  const response=await readJson("/actions/workflows/"+workflow+"/runs?branch="+encodeURIComponent(branch)+"&event=push&status=completed&per_page=10",fetchImpl);
  const runs=(response.workflow_runs||[]).filter(r=>r.run_number>currentVersion);
  const candidates=runs.filter(r=>r.head_branch===branch&&r.event==="push"&&r.status==="completed"&&validId(r.id)&&
    (!options.stableOnly||r.conclusion==="success")).sort((a,b)=>b.run_number-a.run_number).slice(0,5);
  const artifacts={};
  for(const run of candidates){
    artifacts[run.id]=(await readJson("/actions/runs/"+run.id+"/artifacts?per_page=20",fetchImpl)).artifacts||[];
    const result=selectPreview([run],artifacts,currentVersion,options);
    if(result)return result;
  }
  return null;
}
