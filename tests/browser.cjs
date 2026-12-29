const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/magic-sum-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#witness .generated"));
  const board=id=>p.locator("#"+id+" rect").evaluateAll(els=>
   els.map(el=>el.getAttribute("data-value")).join(""));
  const original=await board("graph");
  assert.equal(original,"800050000");assert.equal(await board("witness"),"816357492");
  assert.equal(await read("applied-receipt"),"blanks 7 · completions 2 · duplicates none");
  const xy=await p.locator('#witness rect[data-cell="8"]').evaluate(el=>
   ["x","y","width","height"].map(k=>el.getAttribute(k)));
  assert.deepEqual(xy,["130","130","52","52"]);
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),["8","2","15"]);
  await p.locator("#cell-1").selectOption("1");
  assert.equal(await board("draft-graph"),"810050000");
  assert.equal(await read("draft-receipt"),"blanks 6 · completions 1 · duplicates none");
  assert.equal(await board("graph"),original);await click("apply");
  assert.equal(await read("history"),"1");assert.equal(await board("witness"),"816357492");
  await click("undo");assert.equal(await board("graph"),original);
  await click("preset-1");await click("apply");
  assert.equal(await read("applied-receipt"),"blanks 9 · completions 8 · duplicates none");
  assert.equal(await board("witness"),"276951438");
  await p.locator("#cell-0").focus();await p.keyboard.press("ArrowDown");
  assert.equal(await value("cell-0"),"1");
  assert.equal(await board("draft-graph"),"100000000");
  await click("preset-2");await click("apply");
  assert.equal(await read("applied-receipt"),"blanks 6 · completions 0 · duplicates 5");
  assert.equal(await board("witness"),"000000000");
  await click("preset-3");await click("apply");
  assert.equal(await read("applied-receipt"),"blanks 8 · completions 0 · duplicates none");
  await click("preset-4");await click("apply");
  assert.equal(await read("applied-receipt"),"blanks 0 · completions 1 · duplicates none");
  assert.equal(await p.locator("#witness .generated").count(),0);
  await click("preset-5");await click("apply");assert.equal(await board("witness"),"000000000");
  await click("reset");assert.equal(await read("history"),"0");assert.equal(await board("graph"),original);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
