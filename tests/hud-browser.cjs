// Optional real-browser regression; requires Playwright and Chromium on the build host.
// Uses intercepted local fixture URLs only; does not connect to a Foundry server.
const {chromium}=require("playwright");
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
(async()=>{
 const root=path.resolve(__dirname,"..");
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||"/usr/bin/chromium",args:["--no-sandbox"]});
 try{
 const page=await browser.newPage();
 await page.route("http://fate.test/**",async route=>{
  const rel=new URL(route.request().url()).pathname;
  if(rel==="/")return route.fulfill({contentType:"text/html",body:'<!doctype html><li id="row"><span id="name">User Name</span><button id="token"><span id="number">3</span></button><button id="inactive">0</button></li>'});
  const file=path.join(root,rel);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({contentType:"text/javascript",body:fs.readFileSync(file)});
 });
 await page.goto("http://fate.test/");
 await page.evaluate(async()=>{
  const {bindTokenActions}=await import("/scripts/ui/hud.mjs");
  window.events=[];window.actions=[];
  const row=document.querySelector("#row");
  row.addEventListener("contextmenu",e=>{window.events.push("contextmenu");e.preventDefault();});
  row.addEventListener("click",()=>window.events.push("click"));
  for(const n of ["pointerdown","pointerup","mousedown","mouseup","auxclick"])row.addEventListener(n,()=>window.events.push(n));
  bindTokenActions(document.querySelector("#token"),{action:"use",edit:true,invoke:(...args)=>window.actions.push(args)});
  bindTokenActions(document.querySelector("#inactive"),{action:null,edit:false,invoke:(...args)=>window.actions.push(args)});
 });
 await page.locator("#number").click({button:"right",modifiers:["Control"]});
 await page.locator("#number").click({modifiers:["Control"]});
 await page.locator("#number").click({button:"right"});
 await page.locator("#inactive").click({button:"right"});
 assert.deepEqual(await page.evaluate(()=>window.events),[]);
 assert.deepEqual(await page.evaluate(()=>window.actions),[["remove"],["add"],["use",true]]);
 await page.locator("#name").click({button:"right"});
 assert.ok((await page.evaluate(()=>window.events)).includes("contextmenu"));
 console.log("Chromium DOM click/contextmenu propagation: PASS (nested number, Ctrl right/left, plain right, inactive icon, native user row)");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
