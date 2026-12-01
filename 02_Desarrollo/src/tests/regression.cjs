const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const {pathToFileURL}=require("node:url");
const {chromium}=require(process.env.ADEA_PLAYWRIGHT||"playwright");
const url=pathToFileURL(path.resolve("AdeA_OS_Foundation_0.1.html")).href;
const out="output/foundation";
fs.mkdirSync(out,{recursive:true});
(async()=>{
for(const channel of ["chrome","msedge"]){
 const browser=await chromium.launch({channel});
 try{
 for(const width of [390,768,1024,1440,1920]){
  const context=await browser.newContext({viewport:{width,height:860},offline:true,colorScheme:"light",reducedMotion:"reduce",permissions:["clipboard-read","clipboard-write"]});
  const p=await context.newPage();p.setDefaultTimeout(4500);
  const errors=[],requests=[];
  p.on("pageerror",e=>errors.push(e.message));p.on("request",r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
  const loc=s=>p.locator(s);
  const snap=async name=>{if(channel==="chrome"&&(width===1440||name==="movil"&&width===390))await p.screenshot({path:out+"/"+name+".png"});};
  const go=async hash=>{await p.goto(url+"#"+hash);await p.waitForFunction(id=>document.getElementById(id)&&!document.getElementById(id).hidden,hash);};
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+p.url()+" "+width);
  await go("explorar");await p.evaluate(()=>document.fonts.ready);assert.deepEqual(errors,[]);
  await fit();await snap(width===390?"movil":"inicio");
  await loc("#appearance").selectOption("dark");await p.reload();assert.equal(await loc("#appearance").inputValue(),"dark");await snap("oscuro");
  await loc("#appearance").selectOption("auto");await p.emulateMedia({colorScheme:"dark"});assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),"rgb(16, 18, 23)");
  await p.emulateMedia({colorScheme:"light"});await p.keyboard.press("Control+k");await loc("#query").fill("gate");await snap("busqueda");await p.keyboard.press("ArrowDown");await p.keyboard.press("Enter");await p.keyboard.press("Escape");
  await go("prompts");await loc("#guided-0").fill("Comparar una consulta de MIG-001");await loc("#guided-1").fill("Solo datos sintéticos");await loc("#guided-6").fill("Tres pruebas de paridad");await p.evaluate(()=>window.scrollTo(0,0));await snap("editor");await fit();
  await loc("#prompt-mode").selectOption("pro");await loc("#prompt-free").fill("Verifica {{lote}} <A>");await loc("#prompt-vars").fill("lote=MIG-001");await loc("#add-block").click();await loc("#block-title-0").fill("Alcance");await loc("#add-block").click();await loc("#block-title-1").fill("Prueba");await p.getByRole("button",{name:"Subir bloque 2"}).click();assert.equal(await loc("#block-title-0").inputValue(),"Prueba");
  await loc("#prompt-format").selectOption("xml");assert.match(await loc("#prompt-v3-preview").innerText(),/MIG-001 &lt;A&gt;/);await loc("[data-vcopy=prompt-v3-preview]").click();assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/MIG-001/);
  await loc("#evaluate-prompt").click();assert(await loc("#checks li").count());await loc("#prompt-format").selectOption("text");
  if(width===1440){
   await loc("#use-scenario").evaluate(b=>b.closest("details").open=true);await loc("#scenario-v3").selectOption("3");await loc("#use-scenario").click();
   assert.equal(await loc("#prompt-mode").inputValue(),"guided");
   await loc("#template-name").evaluate(e=>e.closest("details").open=true);await loc("#template-name").fill("Prueba sintética");
   await loc("#save-draft").click();const saved=await loc("#guided-0").inputValue();await loc("#guided-0").fill("Cambio");
   await loc("#load-draft").click();assert.equal(await loc("#guided-0").inputValue(),saved);
   await loc("#snapshot-prompt").click();await loc("#guided-0").fill("Revisar paridad sintética");await loc("#compare-prompt").click();assert.match(await loc("#prompt-diff").innerText(),/paridad sintética/);
   const dl=p.waitForEvent("download");await loc("#template-export").click();const exported=await (await dl).path();
   await loc("#template-file").setInputFiles(exported);await p.waitForFunction(()=>document.querySelector("#prompt-feedback").textContent.includes("cargada"));
   await loc("#remove-draft").click();await loc("#prompt-mode").selectOption("resume");assert.match(await loc("#prompt-v3-preview").innerText(),/migration\/state.json/);
   for(const [id,body] of Object.entries(require("./history.json")))assert.equal(await loc("#history-"+id).textContent(),body);
   await p.keyboard.press("Control+k");await loc("#query").fill("G3");await loc("#results button").filter({hasText:"G3 ·"}).click();await loc("#gate-3").waitFor({state:"visible"});
  }
  await go("flujo");await loc('[data-gate="4"]').click();assert(await loc("#gate-4").isVisible());await snap("roadmap");await fit();
  await go("skills");await loc('a[href="#grupo-2"]').click();await loc("#resource-choice").selectOption("2");await p.waitForFunction(()=>document.querySelector("#resource").textContent.includes("Devuelve diff"));await snap("agentes");await fit();
  await go("terminal");await loc("#command-search").fill("continue");await loc("#command-list summary").first().click();await snap("comandos");await fit();
  await go("academia");await loc("#leccion-2 summary").first().click();await snap("academia");await loc("#gloss-open").click();await loc("#dict-query").fill("Checkpoint");await loc("#terms button").first().click();assert.match(await loc("#definition").innerText(),/Checkpoint/);await snap("glosario");await p.keyboard.press("Escape");await fit();
  await go("continuidad");assert.match(await loc("#resume-copy").innerText(),/migration\/state.json/);await go("simulador");await loc('[data-demo="fail"]').click();assert.match(await loc("#sim-outcome").innerText(),/FAIL/);
  await go("controles");assert.match(await loc("#controles").textContent(),/10 días hábiles/);
  if(width===1440)await p.pdf({path:out+"/"+channel+"-controles.pdf",format:"A4"});
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log(channel,browser.version(),width,"OK");await context.close();
 }
 }finally{await browser.close();}
}
})().catch(e=>{console.error(e);process.exitCode=1;});
