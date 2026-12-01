const manifest=JSON.parse(el("manifest41").textContent);
const modes={
 ECO:[0,"Una sesión principal, un flujo, cinco archivos de código y dos intentos de reparación."],
 NORMAL:[1,"Un lote, entre cinco y diez archivos con aprobación y hasta un agente independiente."],
 EXCEPCIONAL:[2,"Hasta dos agentes con presupuesto y alcance explícitos, confirmación humana y archivos disjuntos. Sin equipos persistentes."]
};
let op="ECO";
const delegates=new Map(), paths41=[];
function input41(parent,label,id,placeholder=""){
 const wrap=node("label",label),input=node("input",null,{id,placeholder,autocomplete:"off",maxlength:"650"});
 wrap.append(input);parent.append(wrap);return input;
}
function check41(parent,label,id){
 const input=node("input",null,{type:"checkbox",id});const wrap=node("label",null,{class:"check"});wrap.append(input," "+label);parent.append(wrap);return input;
}
function flash41(target){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 target.getAnimations().forEach(a=>a.cancel());
 target.animate([{opacity:.72},{opacity:1}],{duration:160,easing:"ease-out"});
}
const setupFields=["Origen legacy · lectura","Destino Python · escritura","Documentos autorizados","Checkpoint","Rutas excluidas"];
setupFields.forEach((label,i)=>input41(el("install-extra"),label,"inst-"+i,i===2?"\\\\servidor-ejemplo\\documentos-sinteticos":""));
manifest.agents.forEach((a,i)=>check41(el("install-agents"),a.name,"install-agent-"+i));
function installation(){
 const values=[["ZIP",el("zip41").value],["Repositorio",el("repo41").value],...setupFields.map((s,i)=>[s,el("inst-"+i).value])];
 const agents=manifest.agents.filter((_,i)=>el("install-agent-"+i).checked).map(a=>a.name);
 const incomplete=values.slice(0,2).filter(v=>!v[1].trim()).map(v=>v[0]);
 notice("install-prompt",[
 "Instala AdeA Migration Factory 3.1 en el proyecto autorizado.",
 ...values.filter(v=>v[1].trim()).map(v=>v.join(" · ")),
 incomplete.length?"Antes de escribir, solicita "+incomplete.join(" y ")+".":"",
 "Comprueba el SHA-256 "+manifest.hash+" y el manifiesto. Rechaza rutas absolutas, escapes, enlaces y conflictos. Preserva lo existente. Instala el contenido en .claude/skills/adea-java-python-migration/.",
 agents.length?"Solo con autorización, copia en .claude/agents/ estas definiciones: "+agents.join(", ")+".":"Omite la instalación de agentes.",
 "Confirma reconocimiento desde este proyecto. Pregunta si falta permiso. No modifiques código de negocio, hooks, telemetría, permisos ni configuración de cuenta."
 ].filter(Boolean).join("\n"));
}
function stage(i){
 document.querySelectorAll("[data-stage]").forEach(x=>x.hidden=x.dataset.stage!==i);
 document.querySelectorAll(".stages button").forEach(b=>{b.removeAttribute("aria-current");if(b.dataset.step===i)b.setAttribute("aria-current","step");});
 installation();flash41(el("stage-body"));
}
document.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{stage(b.dataset.step);el("stage-body").setAttribute("tabindex","-1");el("stage-body").focus();});
el("configurar").oninput=installation;stage("1");
notice("pkg-info",manifest.package+" · "+manifest.size.toLocaleString("es-MX")+" bytes · "+manifest.date);
notice("pkg-hash",manifest.hash);show(manifest.files.map(f=>node("li",f)),el("pkg-files"));
el("get-package").onclick=()=>{const bytes=Uint8Array.from(atob(el("zip64").textContent),c=>c.charCodeAt(0));download(manifest.package,bytes,"application/zip");notice("setup-status","Descarga iniciada. Comprueba la huella antes de instalar.");flash41(el("setup-status"));};
entry("Herramientas","Configurar Claude Code","configurar","descargar instalar ZIP");

const box=el("operation41");
box.append(node("p","¿Cómo quiero que Claude trabaje?"));
const segment=node("div",null,{class:"segment",role:"group","aria-label":"Modo operativo AdeA"});
const budgetText=node("p",null,{class:"minor41"}),agentPanel=detail("Delegación y presupuesto");
const agentArea=agentPanel.querySelector(".detail");
box.append(segment,budgetText,agentPanel);
const approval=check41(agentArea,"Confirmé alcance, presupuesto y autorización humana","confirmed41");
const budget=input41(agentArea,"Alcance y presupuesto acordados","budget41");
const agentList=node("div",null), agentStatus=node("p","",{role:"status",class:"minor41"});agentArea.append(agentList,agentStatus);
function drawAgents(){
 agentList.replaceChildren();manifest.agents.forEach((a,i)=>{
 const row=node("div",null,{class:"agent41"});const toggle=check41(row,a.name,"delegate-"+i);toggle.checked=delegates.has(i);toggle.disabled=op==="ECO";
 row.append(node("p",a.description,{class:"minor41"}),detail("Modelo, herramientas y límites",node("p",a.model+" · "+a.tools),node("p",a.rules)));
 toggle.onchange=()=>{
  if(toggle.checked&&delegates.size>=modes[op][0]){toggle.checked=false;agentStatus.textContent="Límite de "+op+" alcanzado. Desmarca un agente antes de añadir otro.";return;}
  if(toggle.checked)delegates.set(i,{task:"",scope:""});else delegates.delete(i);
  agentStatus.textContent="";drawAgents();updatePrompt();el("delegate-"+i).focus();
 };
 if(toggle.checked){const d=delegates.get(i);for(const [k,label] of [["task","Tarea independiente"],["scope","Archivos y alcance autorizados"]]){
  const x=input41(row,label,k+"-"+i);x.value=d[k];x.oninput=()=>{d[k]=x.value;updatePrompt();};}}
 agentList.append(row);
 });
}
function selectOp(mode){
 op=mode;while(delegates.size>modes[op][0])delegates.delete([...delegates.keys()].pop());
 approval.checked=false;budget.value="";agentStatus.textContent=mode==="ECO"?"ECO utiliza solo la sesión principal.":"Verifica las definiciones instaladas con /agents.";
 for(const b of segment.children)b.setAttribute("aria-pressed",b.textContent===op);
 budgetText.textContent=modes[mode][1];drawAgents();flash41(segment);updatePrompt();
}
Object.keys(modes).forEach(m=>segment.append(action(m,()=>selectOp(m))));
const ask=check41(box,"Preguntar cuando falte información","ask41");ask.checked=true;
box.append(node("small","Permisos, seguridad y reglas de negocio siempre requieren aclaración."));
const intents=[
 ["Migración",/migr|portar|convertir/,["Ventana","Clase Java","Origen autorizado","Destino Python","Lote y gate","Comportamiento esperado","Reglas de negocio","Pruebas de paridad"]],
 ["Depuración",/error|depur|fall[oa]|arregl/,["Error observado","Resultado esperado","Pasos de reproducción","Archivos relacionados","Pruebas disponibles"]],
 ["Pruebas",/prueb|test|paridad/,["Caso sintético","Resultado esperado","Evidencia"]],
 ["Revisión",/revis|audit/,["Cambio a revisar","Criterio independiente","Evidencia disponible"]],
 ["Continuidad",/contin|reanuda/,["Último checkpoint","Bloqueo","Próxima acción"]],
 ["Planificación",/plan|inventar/,["Lote","Gate","Rutas autorizadas"]],
 ["Análisis",/analiz|analisis|caracteriz/,["Símbolo Java","Contrato observable","Fuente autorizada"]],
 ["Documentación",/document|redact/,["Destinatario","Decisiones confirmadas","Documento autorizado"]],
 ["Investigación",/investig|averigu/,["Pregunta técnica","Fuente oficial","Versión"]],
 ["Aprendizaje",/que es|explica|aprend|como uso/,["Concepto","Ejemplo deseado"]],
 ["General",/.*/,["Alcance","Antecedente confirmado","Resultado esperado"]]
];
function intention(){return intents.find(([,pattern])=>pattern.test(normalize(el(el("prompt-mode").value==="pro"?"prompt-free":"guided-0").value)));}
const adapt=el("adaptive41"), suggestions=node("div",null,{class:"inline41"}),chosen=node("div",null),kind=node("p",null,{class:"minor41"});
adapt.append(kind,suggestions,chosen);const unknown=check41(adapt,"No sé qué contexto necesita Claude","unknown41");let accepted=[];
function renderSuggestions(){
 const [label,,hints]=intention();kind.textContent="Contexto sugerido · "+label+" (clasificación local)";
 show(hints.filter(h=>!accepted.some(v=>v.label===h)).map(h=>{const b=action("+ "+h,()=>{accepted.push({label:h,value:""});renderSuggestions();el("hint41-"+(accepted.length-1)).focus();updatePrompt();});b.className="pill41";return b;}),suggestions);
 chosen.replaceChildren();accepted.forEach((item,i)=>{
 const row=node("div",null,{class:"sheet41"}),x=input41(row,item.label,"hint41-"+i);x.value=item.value;x.oninput=()=>{item.value=x.value;updatePrompt();};
 const tools=node("div",null,{class:"inline41"});
 for(const [title,target] of [["Subir",i-1],["Bajar",i+1],["Quitar",null]]){
 const b=action(title,()=>{if(target===null)accepted.splice(i,1);else [accepted[target],accepted[i]]=[accepted[i],accepted[target]];renderSuggestions();updatePrompt();});
 b.disabled=target!==null&&(target<0||target>=accepted.length);b.setAttribute("aria-label",title+" "+item.label);tools.append(b);}
 row.append(tools);chosen.append(row);});
}
el("guided-0").addEventListener("input",renderSuggestions);el("prompt-free").addEventListener("input",renderSuggestions);el("use-scenario").addEventListener("click",renderSuggestions);
const resume=el("resume41"),scenario=node("select",null,{id:"resume-type","aria-label":"Escenario de continuidad"});
options(scenario,[["existing","Conversación existente"],["new","Sesión nueva"],["blocked","Después de un bloqueo"]]);resume.append(scenario);
const recovery={existing:["Conversación o lote que buscas","Qué quieres continuar"],new:["Qué quieres continuar","Proyecto","Último checkpoint","Archivo de estado","Lote","Última actividad","Próxima acción conocida"],blocked:["Actividad afectada","Problema observado","Intentos anteriores","Información que falta","Evidencia disponible"]};
const resumed={};const recoveryFields=node("div",null);resume.append(recoveryFields);
function drawRecovery(){const type=scenario.value;resumed[type]??={};recoveryFields.replaceChildren();
 recoveryFields.append(node("p",type==="existing"?"Verifica el lote antes de usar claude --continue. Usa claude --resume para elegir otra conversación.":"Introduce únicamente lo que conozcas.",{class:"minor41"}));
 recovery[type].forEach((s,i)=>{const x=input41(recoveryFields,s,"recovery-"+i);x.value=resumed[type][s]||"";x.oninput=()=>{resumed[type][s]=x.value;updatePrompt();};});}
scenario.onchange=()=>{drawRecovery();updatePrompt();};drawRecovery();
window.continuation41=()=>[scenario.selectedOptions[0].textContent,...Object.entries(resumed[scenario.value]||{}).filter(([,v])=>v.trim()).map(([k,v])=>k+" · "+v),"Verifica migration/state.json y el checkpoint autorizado antes de actuar. Si falta checkpoint, inicia G0 en planificación. Distingue hechos de hipótesis, pregunta lo imprescindible y continúa solo la actividad autorizada."].join("\n");
const rbox=el("refs41"),rselect=el("prompt-refs");const treeRows=data.tree.flatMap(([,items])=>items);
const groupByFile=f=>f.startsWith("agents/")?"Agentes":f.includes("checkpoint")||f.includes("ejecucion")?"Continuidad":f.includes("pruebas")||f.includes("trazabilidad")?"Evidencias y QA":f.includes("arquitectura")?"Arquitectura":f.includes("migracion")?"Migración":f.startsWith("templates/")?"Plantillas":f.includes("contexto")?"Contexto":"Procedimientos";
const resourceRows=treeRows.filter(([f])=>manifest.files.includes(f)&&/^(references|agents|templates)\//.test(f));
const routeHint=node("p","",{class:"minor41"});rbox.append(routeHint);
for(const group of new Set(resourceRows.map(([f])=>groupByFile(f)))){
 const fold=detail(group),area=fold.querySelector(".detail");
 for(const [f,purpose,when,,dep,limit] of resourceRows.filter(([f])=>groupByFile(f)===group)){
 if(!refs.includes(f)){refs.push(f);rselect.append(node("option",f,{value:f}));}
 const c=check41(area,f,"ref41-"+refs.indexOf(f));area.append(node("small",purpose+". "+when+". "+limit));
 c.onchange=()=>{[...rselect.options].find(o=>o.value===f).selected=c.checked;updatePrompt();};}rbox.append(fold);
}
const routePicker=node("select",null,{"aria-label":"Consultar el router de la skill"});options(routePicker,manifest.router.map(([name],i)=>[i,name]));
rbox.prepend(routePicker);routePicker.onchange=()=>routeHint.textContent="Lectura sugerida · "+manifest.router[routePicker.value][1].join(" · ");routePicker.onchange();
const pathBox=node("div",null);rbox.append(pathBox,action("Añadir ruta personalizada",()=>{paths41.push({kind:"Pendiente de aprobación",value:""});drawPaths();}));
function drawPaths(){pathBox.replaceChildren();paths41.forEach((item,i)=>{const row=node("div",null,{class:"sheet41"}),s=node("select",null,{"aria-label":"Uso de ruta "+(i+1)});
 options(s,["Lectura autorizada","Escritura autorizada","Pendiente de aprobación","Ruta excluida"].map(x=>[x,x]));s.value=item.kind;s.onchange=()=>{item.kind=s.value;updatePrompt();};row.append(s);
 const x=input41(row,"Ruta "+(i+1),"custom-path-"+i);x.value=item.value;x.oninput=()=>{item.value=x.value;updatePrompt();};row.append(action("Quitar ruta",()=>{paths41.splice(i,1);drawPaths();updatePrompt();}));pathBox.append(row);});}
function delegable(){return approval.checked&&budget.value.trim()&&[...delegates.values()].every(d=>d.task.trim()&&d.scope.trim());}
window.additional41=()=>{
 const items=[["Modo AdeA",op+" · "+modes[op][1]],["Aclaraciones",ask.checked?"Consulta referencias autorizadas y decisiones previas. Pregunta desde la sesión principal antes de asumir.":"Aclara obligatoriamente dudas de permisos, seguridad, alcance y reglas de negocio."]];
 if(el("prompt-mode").value!=="resume"){for(const h of accepted)if(h.value.trim())items.push([h.label,h.value]);if(unknown.checked)items.push(["Contexto pendiente","Identifica la información mínima que necesitas y pregúntame antes de proceder."]);}
 for(const p of paths41)if(p.value.trim())items.push([p.kind,p.value+" · verifica permisos efectivos; excluye toda ruta pendiente o excluida."]);
 if(delegates.size){if(!delegable())items.push(["Delegación pendiente","No delegues. Falta confirmar tarea, alcance, presupuesto o autorización."]);
 else for(const [i,d] of delegates)items.push(["Delegación","Comprueba con /agents que "+manifest.agents[i].name+" está instalado y autorizado. Usa ese subagente para "+d.task+" solo dentro de "+d.scope+". Presupuesto y alcance: "+budget.value+". Verifica sus prerrequisitos. Devuelve evidencia y dudas al orquestador; sin delegación adicional."]);}
 return items;
};
function syncMode41(){adapt.hidden=el("prompt-mode").value==="resume";renderSuggestions();updatePrompt();}
el("prompt-mode").addEventListener("change",syncMode41);selectOp("ECO");syncMode41();
const oldEval=el("evaluate-prompt"),evaluate=oldEval.cloneNode(true);oldEval.replaceWith(evaluate);
evaluate.onclick=()=>{
 const body=getPromptBlocks().map(x=>x[1]).join(" ").trim(),simple=intention()[0]==="Aprendizaje";
 const issues=[],add=(level,title,why,example,index)=>issues.push({level,title,why,example,index});
 if(!body||/haz todo|mejora esto/i.test(body))add("Recomendación","Objetivo abierto","Un objetivo verificable permite cerrar la tarea.","Delimita un único flujo y su salida.",0);
 if(!simple){
 if(!accepted.some(h=>h.value.trim())&&!el("guided-1").value.trim()&&el("prompt-mode").value==="guided")add("Recomendación","Falta contexto confirmado","El objetivo por sí solo no identifica la entrada.","Identifica la ventana y la baseline autorizadas.",1);
 if(!paths41.some(p=>p.value)&&!rselect.selectedOptions.length)add("Advertencia","Alcance y referencias por precisar","Antes de inspeccionar archivos hay que delimitar los recursos.","Confirma rutas y consulta solo referencias pertinentes.",3);
 if(!el("guided-6").value&&!/entreg|resultado|informe|diff/i.test(body))add("Recomendación","Entregable sin concretar","Define qué recibirá el responsable.","Devuelve un resultado observable y sus límites.",6);
 if(!/prueba|verific|evidencia|paridad/i.test(body))add("Recomendación","Validación y evidencia pendientes","Permiten distinguir una propuesta de un resultado probado.","Registra esperado, observado y referencia de prueba.",8);
 if(intention()[0]==="Migración"&&!/contrato|baseline/i.test(body))add("Advertencia","Dependencias del lote","La implementación requiere contrato, baseline y permiso.","Confirma contrato y baseline antes de editar.",4);}
 if(delegates.size&&!delegable())add("Obligatoria","Delegación incompleta en "+op,"Cada agente necesita tarea, alcance y autorización.","Detén la delegación hasta confirmar presupuesto y alcance.",9);
 if(/sin permiso|ignora .*reglas/i.test(body)||sensitive.test(body))add("Obligatoria","Revisar contenido o permisos","Los datos y permisos necesitan revisión humana.","Retira datos sensibles y solicita autorización.",9);
 notice("prompt-feedback","Rúbrica local · "+intention()[0]+". Revisión educativa determinista.");
 const list=el("checks");list.replaceChildren();
 if(!issues.length)list.append(node("li","Sin hallazgos según estas comprobaciones. Verifica hechos, autorización y evidencia."));
 for(const f of issues){const row=node("li",null,{class:"finding41","data-level":f.level});row.append(node("strong",f.level+" · "+f.title),node("p",f.why),node("p","Mejora sugerida · "+f.example));
 if(el("prompt-mode").value!=="resume")row.append(action("Incorporar sugerencia",()=>{const target=el(el("prompt-mode").value==="pro"?"prompt-free":"guided-"+f.index);target.value+=(target.value?"\n":"")+f.example;updatePrompt();row.querySelector("button").disabled=true;}));list.append(row);}
};
const critique=detail("Revisar mi prompt con Claude",node("pre","",{id:"critique41"}));critique.querySelector(".detail").append(action("Copiar solicitud de revisión",()=>copyText("critique41")));
el("checks").after(critique);
function review41(){notice("critique41","Antes de ejecutar, critica esta solicitud. Distingue hechos de hipótesis, detecta permisos o reglas pendientes y sugiere mejoras concretas. Pregunta lo imprescindible.\n\n"+el("prompt-v3-preview").textContent);}
critique.ontoggle=review41;el("lab").addEventListener("input",()=>{if(critique.open)review41();});el("lab").addEventListener("change",()=>{if(critique.open)review41();});
el("prompt-format").after(node("small","Markdown para organizar, texto para copiar sin marcado y XML para separar bloques."));
const jump=link("Ver vista previa ↓","#preview41");jump.className="mobile-preview";jump.onclick=e=>{e.preventDefault();el("prompt-v3-preview").focus();el("prompt-v3-preview").scrollIntoView({block:"center"});};el("lab").prepend(jump);
el("resume-copy").after(link("Preparar mi continuidad en el editor →","#preparar-continuidad"));
function resumeRoute(){if(location.hash==="#preparar-continuidad"){el("prompt-mode").value="resume";changeMode();syncMode41();location.replace("#prompts");}}
window.addEventListener("hashchange",resumeRoute);resumeRoute();
