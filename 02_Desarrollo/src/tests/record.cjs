const fs=require("node:fs"),path=require("node:path");
const {chromium}=require(process.env.ADEA_PLAYWRIGHT||"playwright");
const url=require("node:url").pathToFileURL(path.resolve("AdeA_OS_Foundation_0.1.html")).href;
(async()=>{let b=await chromium.launch({channel:"chrome"});
try{for(const label of ["entrada-navegacion","catalogo-arquitectura","modos-paneles"]){
 const dir="output/foundation/motion";fs.mkdirSync(dir,{recursive:true});
 const c=await b.newContext({viewport:{width:1280,height:760},recordVideo:{dir,size:{width:1280,height:760}},offline:true,colorScheme:"light",reducedMotion:"no-preference"});
 let p=await c.newPage();const wait=ms=>p.waitForTimeout(ms);
 const click=async selector=>{await p.locator(selector).click();await wait(750);};
 if(label==="entrada-navegacion"){
 await p.goto(url);await wait(1400);await click('.primary-nav a[href="#studio"]');await click('.primary-nav a[href="#academia"]');await click('.primary-nav a[href="#explorar"]');await wait(500);
 }else if(label==="catalogo-arquitectura"){
 await p.goto(url+"#agentes");await wait(700);await click('#agent-choices button[data-id="1"]');await click("#agent-detail a");await click('#architecture-map a[href="#capa-6"]');await click('#architecture-map a[href="#capa-8"]');
 }else{
 await p.goto(url+"#prompts");await wait(700);await p.locator(".segment").getByRole("button",{name:"NORMAL",exact:true}).click();await wait(650);await p.getByText("Delegación y presupuesto",{exact:true}).click();await wait(650);await click("#delegate-0");await p.keyboard.press("Control+k");await wait(650);await p.locator("#query").fill("Checkpoint");await wait(650);await p.keyboard.press("Escape");await wait(400);
 }
 const video=p.video();await c.close();const local=await video.path(),target=path.join(dir,label+".webm");fs.copyFileSync(local,target);if(path.resolve(local)!==path.resolve(target))fs.unlinkSync(local);console.log(target);
}}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
