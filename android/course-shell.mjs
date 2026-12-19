import {cachedCatalog,refreshCatalog} from "/course-cache.mjs";

const request=new URL(location.href).searchParams.get("course")||"cpp";
const full=/^[a-z][a-z0-9-]{0,39}$/;
async function boot(){
  let local=null;
  try{local=await cachedCatalog();}catch(_){}
  const find=s=>s?.courses.find(c=>c.id===request&&c.status==="available");
  const selected=find(local);
  let timer;
  let remote=null;
  try {
    const wait=selected||request==="cpp"?1100:4500;
    remote=await Promise.race([refreshCatalog().catch(()=>null),new Promise(resolve=>{timer=setTimeout(resolve,wait,null);})]);
  }finally{clearTimeout(timer);}
  const course=find(remote||local);
  if(!full.test(request)||(!course&&request!=="cpp")){
    const h=document.createElement("h1");h.textContent="Course unavailable";
    const p=document.createElement("p");p.textContent="Visit Courses online to download available course content.";
    const back=document.createElement("a");back.href="/";back.textContent="Back to Courses";
    document.querySelector("main").replaceChildren(h,p,back);
    return;
  }
  if(course){
    window.PLAN=course.plan;
    window.hostedCourse=Object.freeze({id:course.id,title:course.title,path:course.path});
    document.title=course.title+" · Learn";
  }
  // C++ retains its original bundled PLAN if storage and catalog fail at once.
  await import("/c++/app.js");
}
boot().catch(error=>{
  const fallback=document.createElement("p");
  fallback.textContent="Course could not open. Return to Courses and try again.";
  const a=document.createElement("a");a.href="/";a.textContent="Courses";
  document.querySelector("main").replaceChildren(fallback,a);
  console.warn("Local course bootstrap failed",error?.message);
});

