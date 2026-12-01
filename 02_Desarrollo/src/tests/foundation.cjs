const fs=require("node:fs"),A=require("node:assert/strict"),path=require("node:path");
const {chromium}=require(process.env.ADEA_PLAYWRIGHT||"playwright");
const url=require("node:url").pathToFileURL(path.resolve("AdeA_OS_Foundation_0.1.html")).href;
const out="output/foundation",samples=[];
(async()=>{for(const channel of ["chrome","msedge"]){
 const browser=await chromium.launch({channel});
 try{for(const width of [390,768,1024,1440,1920]){
 const c=await browser.newContext({offline:true,viewport:{width,height:880},reducedMotion:"reduce",colorScheme:"light"});
 const p=await c.newPage();p.setDefaultTimeout(5000);
 const errs=[],net=[];p.on("pageerror",e=>errs.push(e.message));p.on("request",r=>{if(/^https?:/.test(r.url()))net.push(r.url())});
 const snap=async label=>{if(channel==="chrome"&&width===1440)await p.screenshot({path:out+"/"+label+".png"});};
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);
 for(const view of ["explorar","studio","agentes","academia","msa","arquitectura","motor","horizontes","configurar","prompts"]){
 await p.goto(url+"#"+view);await p.waitForFunction(id=>!document.getElementById(id).hidden,view);
 A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow: "+channel+" "+width+" "+view);
 await snap("os-"+view);
 }
 await p.goto(url+"#agentes");await p.locator("#family").selectOption("Calidad");await p.getByRole("button",{name:"SOC 2 Evidence Assistant"}).click();A.match(await p.locator("#agent-detail").innerText(),/Propuesto/);
 await p.locator("#agent-detail a").click();await p.waitForFunction(()=>document.body.dataset.view==="arquitectura");A.match(await p.locator("#arch-detail").innerText(),/SOC 2/);
 await p.locator('#architecture-map a[href="#capa-6"]').focus();await p.keyboard.press("Enter");await p.waitForFunction(()=>document.querySelector("#arch-detail h3").textContent==="Evidencias");
 A(await p.locator("#architecture-map path.lit").count()>0);
 await p.locator("#launch-tour").click();for(let i=0;i<8;i++){
 await p.waitForFunction(n=>document.querySelector("#tour-title").textContent.startsWith((n+1)+" /"),i);
 if(i===5)await snap("presentacion");await p.keyboard.press("ArrowRight");
 }A(await p.locator("#tour-bar").isHidden());
 await p.keyboard.press("Control+k");await p.locator("#query").fill("Database Analyst");await p.keyboard.press("Enter");
 await p.waitForFunction(()=>document.querySelector("#agent-detail h3").textContent==="Database Analyst Agent");
 if(width===1440){
 await p.goto(url+"#continuidad");await p.locator('a[href="templates/estado.json"]').first().click();A(await p.locator("#reference-sheet").isVisible());A.match(await p.locator("#reference-body").textContent(),/schema_version/);await p.keyboard.press("Escape");
 await p.locator("#launch-tour").click();await p.locator("#full-tour").click();A(await p.evaluate(()=>!!document.fullscreenElement));await p.locator("#exit-tour").click();await p.waitForFunction(()=>!document.fullscreenElement);
 for(const reducedMotion of ["no-preference","reduce"]){
 await p.emulateMedia({reducedMotion});await p.goto(url+"#explorar");
 const observation=await p.evaluate(async()=>{
 const blades=document.querySelectorAll(".blade");const active=[...blades].filter(x=>getComputedStyle(x).animationName!=="none").length;
 const times=[];let last=performance.now();await new Promise(resolve=>{function frame(now){times.push(now-last);last=now;if(times.length>=35)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});
 return {animatedLayers:active,rafSamples:times.length,medianMs:times.slice(1).sort((a,b)=>a-b)[16]};
 });samples.push({channel,reducedMotion,...observation});A.equal(observation.animatedLayers,reducedMotion==="reduce"?0:5);
 }}
 A.deepEqual(errs,[]);A.deepEqual(net,[]);console.log(channel,width,"Foundation OK");await c.close();
 }}finally{await browser.close();}
}fs.writeFileSync(out+"/motion-observations.json",JSON.stringify(samples,null,2));})().catch(e=>{console.error(e);process.exitCode=1;});
