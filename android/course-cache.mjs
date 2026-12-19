import {validateHostedCourseCatalog} from "/course-catalog.mjs";

let pending;
function database(){
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open("som-hosted-courses-v1",1);
    r.onupgradeneeded=()=>r.result.createObjectStore("catalog");
    r.onerror=()=>reject(r.error);
    r.onsuccess=()=>resolve(r.result);
  });
}
async function slot(value){
  const db=await database();
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction("catalog",value===undefined?"readonly":"readwrite");
      const store=tx.objectStore("catalog");
      const request=value===undefined?store.get("last-good"):store.put(value,"last-good");
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error||new Error("Course cache unavailable"));
      tx.onerror=()=>reject(tx.error||new Error("Course cache unavailable"));
    });
  }finally{db.close();}
}
export async function bundledCatalog(){
  const r=await fetch("/course-catalog-bundled.json");
  if(!r.ok)throw new Error("Bundled course catalog unavailable");
  return validateHostedCourseCatalog(await r.json());
}
export async function cachedCatalog(){
  try{
    const raw=await slot();
    if(raw!==undefined)return validateHostedCourseCatalog(raw);
  }catch(_){/* An invalid or unavailable cache must not replace the app baseline. */}
  return bundledCatalog();
}
export function refreshCatalog(){
  if(pending)return pending;
  pending=(async()=>{
    if(navigator.onLine===false)throw new Error("Offline");
    const {json}=await window.Capacitor.Plugins.Tablet.fetchCourseCatalog();
    const raw=JSON.parse(json);
    const validated=validateHostedCourseCatalog(raw);
    // Cache the entire original snapshot atomically, and validate again on restore.
    // Publish only after durable commit so newly shown courses are available offline.
    await slot(raw);
    return validated;
  })().finally(()=>{pending=null;});
  return pending;
}

