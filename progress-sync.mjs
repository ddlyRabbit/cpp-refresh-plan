// Three-way merge of reversible study progress. Absence is a change (uncheck, delete note).
// Shared between browser and Android foreground clients.
const clone=value=>JSON.parse(JSON.stringify(value));
const object=value=>value&&typeof value==="object"&&!Array.isArray(value)?value:{};
const stable=value=>JSON.stringify(value,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?
    Object.fromEntries(Object.keys(v).sort().map(x=>[x,v[x]])):v);
const equal=(a,b)=>stable(a)===stable(b);
export const equalProgress=equal;
const choose=(base,local,remote)=>equal(base,local)?remote:local;
function modernCheck(k){return /^concept-\d+-\d+$|^dv2-\d+-/.test(k);}
function mapMerge(base,local,remote,checks=false){
  base=object(base);local=object(local);remote=object(remote);
  const out={};
  for(const key of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){
    if(["__proto__","constructor","prototype"].includes(key))continue;
    const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
    const marker="course-schema-v2";
    if(checks&&key===marker){if(base[key]||local[key]||remote[key])out[key]=1;continue;}
    const legacy=checks&&modernCheck(key);
    const l=legacy&&!local[marker]&&!own(local,key)?base[key]:local[key];
    const r=legacy&&!remote[marker]&&!own(remote,key)?base[key]:remote[key];
    const value=choose(base[key],l,r);
    if(value!==undefined)out[key]=clone(value);
  }
  return out;
}
function setMerge(base,local,remote){
  const b=new Set(Array.isArray(base)?base:[]),l=new Set(Array.isArray(local)?local:[]),r=new Set(Array.isArray(remote)?remote:[]);
  return [...new Set([...b,...l,...r])].filter(x=>typeof x==="string"&&choose(b.has(x),l.has(x),r.has(x))).sort();
}
export function mergeOfflineProgress(base,local,remote){
  base=object(base);local=object(local);remote=object(remote);
  const b=object(base.progress),l=object(local.progress),r=object(remote.progress);
  return {progress:{checks:mapMerge(b.checks,l.checks,r.checks,true),notes:mapMerge(b.notes,l.notes,r.notes),
    start:choose(b.start||"",l.start||"",r.start||""),off:setMerge(b.off,l.off,r.off)},
    books:mapMerge(base.books,local.books,remote.books)};
}
