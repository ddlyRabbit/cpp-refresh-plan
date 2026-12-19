const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path'),base=path.resolve(__dirname,'..');
const ctx=vm.createContext({window:{},state:{checks:{}}});
vm.runInContext(fs.readFileSync(path.join(base,'data.js'),'utf8'),ctx);
ctx.PLAN=ctx.window.PLAN;
const app=fs.readFileSync(path.join(base,'app.js'),'utf8');
const helper=app.slice(app.indexOf('  function depthRefs('),app.indexOf('  function secLabel('));
vm.runInContext(helper,ctx);
const d=ctx.PLAN.days.find(d=>d.num===2);
assert.equal(d.refs.length,2);
const [a,b]=d.refs.map(r=>ctx.depthId(d,r));
const legacy=ctx.legacyDepthId(d);
ctx.state.checks=ctx.normalizeDepthChecks({[legacy]:1,'d1-topics-0':1});
assert.equal(ctx.state.checks[a],1);
assert.equal(ctx.state.checks[b],1);
ctx.setDepthCheck(d,d.refs[0],false);
assert.equal(ctx.state.checks[a],0);
assert.equal(ctx.state.checks[b],1);
assert.equal(ctx.state.checks[legacy],0);
ctx.state.checks=ctx.normalizeDepthChecks({...ctx.state.checks,[legacy]:1});
assert.equal(ctx.state.checks[a],0);
assert.equal(ctx.state.checks[b],1);
assert.equal(ctx.state.checks[legacy],0);
ctx.setDepthCheck(d,d.refs[0],true);
assert.equal(ctx.state.checks[legacy],1);
assert.equal(ctx.state.checks['d1-topics-0'],1);
for (const day of ctx.PLAN.days) {
 const ids=day.refs.map((r,i)=>ctx.sid(day,'depth',i));
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(ctx.sid(day,'topics',0),'d'+day.n+'-topics-'+(day.slots?.topics?.[0] ?? 0));
 for (const [sec, slots] of Object.entries(day.slots || {})) {
  assert.equal(slots.length, Array.isArray(day[sec]) ? day[sec].length : 1);
  slots.forEach((slot,i)=>assert.equal(ctx.sid(day,sec,i),'d'+day.n+'-'+sec+'-'+slot));
 }
 if (!day.refs.length) assert.equal(ctx.sid(day,'depth',0),ctx.legacyDepthId(day));
}
const changed={...d,slots:{topics:['updated-topic',1],build:['updated-build'],videos:['ignored']}};
assert.equal(ctx.sid(changed,'topics',0),'d'+d.n+'-topics-updated-topic');
assert.equal(ctx.sid(changed,'topics',1),'d'+d.n+'-topics-1');
assert.equal(ctx.sid(changed,'build',0),'d'+d.n+'-build-updated-build');
assert.equal(ctx.sid(changed,'videos',0),ctx.sid(d,'videos',0));
assert.match(app,/openRef\(ref\.b,ref\.k \+ ":" \+ ref\.x,function/);
assert.match(app,/if \(window\.tabletReader\)[\s\S]*?openRef\(ref\.b,key\)/);
console.log('PASS: stable chapter IDs, existing aggregate migration, independent checks, explicit unchecks and legacy compatibility.');
