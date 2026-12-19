const { chromium }=require('playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const file=path.join(root,new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404).end();return;}
 const types={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html'};
 res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 const hostile='<html><body><h1>Hosted article</h1><pre><code>int x = 1;</code></pre><script>window.parent.compromised=true</script><img src="https://invalid.example/test" onerror="window.parent.compromised=true"><a href="javascript:alert(1)" onclick="window.parent.compromised=true">bad</a><a href="https://example.com/reference">ref</a></body></html>';
 try{
  for(const [mode,width] of [['desktop',1440],['phone',390],['tablet',1100]]){
   const page=await browser.newPage({viewport:{width,height:900}});
   if(mode==='tablet')await page.addInitScript(html=>{
      window.tabletOffline={session:async()=>'guest',retry:async()=>{}};
      window.tabletReader=async()=>{};
      window.Capacitor={Plugins:{Tablet:{fetchReadLesson:async({slug})=>{window.readSlug=slug;return {html};}}}};
   },hostile);
   else await page.route('https://learn.societyofmind.co/c++/read/lessons/01-debugging-and-sanitizers.html',route=>route.fulfill({status:200,contentType:'text/html',headers:{'access-control-allow-origin':'*'},body:hostile}));
   await page.goto('http://127.0.0.1:'+server.address().port+'/#/day/1');
   assert.equal(await page.locator('.sec-videos').count(),0);
   const rows=page.locator('.sec-topics li[data-k]');assert.equal(await rows.count(),3);
   const last=rows.nth(2);assert.equal(await last.locator('input').count(),1);
   await last.getByRole('button',{name:'Read GDB and ASan'}).click();
   const frame=page.locator('.p-body iframe');
   await frame.waitFor();assert.equal(await frame.getAttribute('sandbox'),'');
   const content=await frame.getAttribute('srcdoc');assert.match(content,/Hosted article/);assert.match(content,/int x = 1/);
   assert.doesNotMatch(content,/<script|<img|onclick|javascript:|onerror/);
   assert.equal(await page.evaluate(()=>window.compromised),undefined);
   if(mode==='tablet')assert.equal(await page.evaluate(()=>window.readSlug),'01-debugging-and-sanitizers');
   assert.equal(await last.locator('input').isChecked(),false);
   await page.locator('.p-foot button').nth(1).click();
   assert.equal(await last.locator('input').isChecked(),true);
   await page.locator('.p-tools [aria-label="Close viewer"]').click();
   await page.reload();
   assert.equal(await rows.nth(2).locator('input').isChecked(),true);
   await page.close();
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
