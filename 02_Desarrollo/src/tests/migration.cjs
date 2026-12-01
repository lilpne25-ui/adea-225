const {chromium}=require(process.env.ADEA_PLAYWRIGHT||"playwright");
const A=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto"),path=require("node:path");
const url=require("node:url").pathToFileURL(path.resolve("AdeA_OS_Foundation_0.1.html")).href;
const pkg="src/assets/adea-java-python-migration-v3.1.zip",out="output/foundation/";
(async()=>{for(const channel of ["chrome","msedge"]){
 const b=await chromium.launch({channel});try{
 const c=await b.newContext({offline:true,permissions:["clipboard-read","clipboard-write"],viewport:{width:1440,height:900}});
 const p=await c.newPage(),loc=id=>p.locator("#"+id),errors=[],requests=[];p.setDefaultTimeout(5000);
 p.on("pageerror",e=>errors.push(e.message));p.on("request",r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 const capture=async name=>{if(channel==="chrome")await p.screenshot({path:out+name+".png"});};
 const preview=()=>loc("prompt-v3-preview").textContent();
 await p.goto(url+"#configurar");await capture("instalar");const dl=p.waitForEvent("download");await loc("get-package").click();
 const downloaded=fs.readFileSync(await (await dl).path());A(downloaded.equals(fs.readFileSync(pkg)));A.equal(crypto.createHash("sha256").update(downloaded).digest("hex"),await loc("pkg-hash").textContent());
 await p.locator(".stages [data-step='3']").click();A.match(await loc("install-prompt").innerText(),/solicita ZIP y Repositorio/);
 await p.locator(".stages [data-step='2']").click();await loc("zip41").fill("C:/Ejemplo/skill.zip");await loc("repo41").fill("C:/Ejemplo/Lote");await p.locator(".stages [data-step='3']").click();
 await p.locator("[data-vcopy=install-prompt]").click();A.match(await p.evaluate(()=>navigator.clipboard.readText()),/C:\/Ejemplo\/Lote/);
 await p.goto(url+"#prompts");await loc("guided-0").fill("Quiero migrar una ventana de Java a Python");await p.getByRole("button",{name:"+ Clase Java",exact:true}).click();await loc("hint41-0").fill("Demo.java");A.match(await preview(),/Demo.java/);
 await loc("unknown41").check();A.match(await preview(),/pregúntame/);
 await p.getByText("Delegación y presupuesto",{exact:true}).click();A(await loc("delegate-0").isDisabled());
 const mode=m=>p.locator(".segment").getByRole("button",{name:m,exact:true}).click();
 await mode("NORMAL");await loc("delegate-0").check();await loc("delegate-1").click();A.equal(await loc("delegate-1").isChecked(),false);A.match(await preview(),/No delegues/);
 await loc("task-0").fill("Caracteriza el contrato sintético");await loc("scope-0").fill("fixtures/Demo.java");await loc("budget41").fill("Un lote aprobado");await loc("confirmed41").check();A.match(await preview(),/Usa ese subagente/);
 await mode("EXCEPCIONAL");await loc("delegate-1").check();await loc("delegate-2").click();A.equal(await loc("delegate-2").isChecked(),false);
 await p.locator(".segment").scrollIntoViewIfNeeded();await capture("modos");await loc("delegate-1").scrollIntoViewIfNeeded();await capture("agentes-seleccion");await mode("ECO");A.equal(await loc("delegate-0").isChecked(),false);
 await p.getByText("Delegación y presupuesto",{exact:true}).click();await p.locator("summary").filter({hasText:/^Referencias autorizadas$/}).click();await loc("refs41").scrollIntoViewIfNeeded();await capture("referencias");
 await p.getByRole("button",{name:"Añadir ruta personalizada"}).click();await loc("custom-path-0").fill("fixtures/demo");A.match(await preview(),/Pendiente de aprobación/);
 await loc("prompt-mode").selectOption("pro");await loc("prompt-free").fill("Depurar <Demo> & revisar");await loc("prompt-format").selectOption("xml");
 A(await p.evaluate(()=>!new DOMParser().parseFromString(document.querySelector("#prompt-v3-preview").textContent,"application/xml").querySelector("parsererror")));
 await loc("prompt-free").scrollIntoViewIfNeeded();await capture("profesional");await loc("evaluate-prompt").click();A(await loc("checks li").count());await loc("checks").scrollIntoViewIfNeeded();await capture("evaluacion");
 await loc("prompt-mode").selectOption("resume");await loc("resume-type").selectOption("blocked");await loc("recovery-1").fill("Falta contrato ficticio");A.match(await preview(),/Falta contrato ficticio/);await loc("resume41").scrollIntoViewIfNeeded();await capture("continuidad");
 await loc("resume-type").selectOption("new");await loc("recovery-1").fill("Proyecto sintético");A.match(await preview(),/Proyecto sintético/);await loc("resume-type").selectOption("existing");await loc("recovery-0").fill("Lote sintético B");A.match(await preview(),/Lote sintético B/);
 A.deepEqual(errors,[]);A.deepEqual(requests,[]);console.log(channel,"V4.1 ZIP, asistente, clasificación, modos, agentes, rutas, XML, rúbrica y continuidad OK");
 }finally{await b.close();}
}})().catch(e=>{console.error(e);process.exitCode=1});

