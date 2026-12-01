const foundation=JSON.parse(el("foundation-data").textContent);
const defaultAgents=[
 ["Análisis","Flujo Java sanitizado, rutas autorizadas y pregunta funcional.","Contrato, dependencias, riesgos y dudas con referencias.","El responsable confirma el contrato."],
 ["Calidad","Diff, contrato y evidencias de pruebas de paridad.","Hallazgos independientes y gates pendientes.","QA decide aceptación y UAT."],
 ["Desarrollo","Ticket, baseline, contrato y rutas de escritura aprobadas.","Diff local, pruebas autorizadas y límites observados.","La persona revisa el cambio y conserva las aprobaciones."]
];
const catalog=manifest.agents.map((a,i)=>({name:a.name,family:defaultAgents[i][0],status:"Definido",purpose:a.description,
 rows:[["Entrada",defaultAgents[i][1]],["Entregable",defaultAgents[i][2]],["Control humano",defaultAgents[i][3]],["Modelo y herramientas",a.model+" · "+a.tools],["Límites",a.rules]],topic:4}));
for(const [name,family,problem,duty,input,output,owner,limits] of foundation.future)catalog.push({name,family,status:"Propuesto",purpose:problem+". "+duty+".",rows:[["Entrada esperada",input],["Entregable esperado",output],["Control humano",owner],["Dependencias y límites",limits]],topic:4});
function etch(parent){
 const svg=svgNode("svg",{class:"agent-stamp",viewBox:"0 0 112 80","aria-hidden":"true"});
 for(let layer=0;layer<6;layer++){
 const y=17+layer*6;svg.append(svgNode("path",{d:"M8 "+y+"l45 -14 46 15-45 16Z",fill:layer===0?"currentColor":"none",stroke:"currentColor","stroke-width":1,opacity:layer===0?.92:.7}));
 }parent.append(svg);
}
let activeAgent=0;
options(el("family"),["Todas",...new Set(catalog.map(a=>a.family))].map(x=>[x,x]));
function agentInfo(id){
 activeAgent=id;const a=catalog[id];const info=el("agent-detail");info.replaceChildren();etch(info);
 info.append(node("div",a.family+"　/　"+a.status,{class:"agent-meta"}),node("h3",a.name),node("p",a.purpose));
 const ribbon=node("div",null,{class:"agent-flow "+(a.status==="Propuesto"?"proposed":"")});for(const label of ["Contexto",a.family,"Evidencia"])ribbon.append(node("span",label));info.append(ribbon);
 const dl=node("dl",null,{class:"record"});for(const [k,v] of a.rows)dl.append(pair(k,v));info.append(dl);
 if(a.status==="Definido")info.append(node("p","Definición incluida en Migration Factory 3.1. Reconocimiento y comportamiento autenticado pendientes."));
 info.append(link("Ver relación en la arquitectura　→","#capa-"+(a.status==="Propuesto"?8:4)));
 for(const b of el("agent-choices").children)b.setAttribute("aria-pressed",Number(b.dataset.id)===id);
 moveOnce(info,[{transform:"translateX(8px)",opacity:.75},{transform:"none",opacity:1}],195);
}
function filterAgents(target){
 const ids=catalog.map((a,i)=>[a,i]).filter(([a])=>el("family").value==="Todas"||a.family===el("family").value);
 el("agent-choices").replaceChildren(...ids.map(([a,i])=>{const b=action(a.name,()=>agentInfo(i));b.dataset.id=i;return b;}));agentInfo(target??ids[0][1]);
}
el("family").onchange=()=>filterAgents();filterAgents();
function lines(id,rows,cls,prefix){
 const root=el(id);rows.forEach(([title,desc],i)=>{const r=node("article",null,{class:cls});r.append(node("span",prefix+String(i+1).padStart(2,"0"),{class:"method-number"}),append(node("div",null),node("h3",title),node("p",desc)));root.append(r);});
}
lines("cycle-list",foundation.cycle,"method-row","");lines("horizon-list",foundation.roadmap,"horizon-row","H / ");
for(const [term,desc] of foundation.tech)el("tech-list").append(detail(term,node("p",desc)));
const layers=[...foundation.layers,["Agent Engine y Knowledge","Propuestas de orquestación y recuperación de conocimiento. Requieren evaluación y autorización antes de un piloto."]];
const matrix=[[100,32],[285,32],[100,100],[285,100],[285,166],[100,166],[100,232],[285,232],[190,300]];
const edges=[[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[4,5],[5,6],[6,7],[7,0],[4,8]];
const graph=svgNode("svg",{viewBox:"0 0 390 338","aria-label":"Relaciones conceptuales de MSA. Selecciona un nodo."});
edges.forEach(([a,b])=>{
 const [x,y]=matrix[a],[u,v]=matrix[b];
 const d=a===7&&b===0?"M285 232H379V15H100V32":("M"+x+" "+y+" V"+((y+v)/2)+" H"+u+" V"+v);
 graph.append(svgNode("path",{d,"data-from":a,"data-to":b,class:b===8?"future":""}));
});
layers.forEach(([name],i)=>{
 const [x,y]=matrix[i],a=svgNode("a",{href:"#capa-"+i,"aria-label":name});a.append(svgNode("rect",{x:x-83,y:y-17,width:166,height:34,rx:3}));
 const t=svgNode("text",{x,y:y+5,"text-anchor":"middle"});t.textContent=name;a.append(t);graph.append(a);
});el("architecture-map").append(graph);
function showLayer(i){
 const box=el("arch-detail");show([node("p",i===8?"Propuesta futura":"Relación conceptual",{class:"folio"}),node("h3",layers[i][0]),node("p",layers[i][1]),link(i===8?"Consultar Agent Engine":"Explorar Agent Studio",i===8?"#motor":"#agentes")],box);
 if(i===4||i===8)box.append(node("p","Selección del catálogo · "+catalog[activeAgent].name,{class:"minor41"}));
 graph.querySelectorAll("path").forEach(e=>e.classList.toggle("lit",[e.dataset.from,e.dataset.to].includes(String(i))));
 graph.querySelectorAll("a").forEach((a,n)=>a.classList.toggle("active",n===i));moveOnce(box,[{transform:"translateY(6px)"},{transform:"none"}],180);
}showLayer(0);
for(const [i,a] of catalog.entries())entry("Catálogo · "+a.status,a.name,"ficha-"+i,a.family);
for(const [t,h] of [["MSA-AdeA","msa"],["Arquitectura MSA","arquitectura"],["Agent Engine · propuesta","motor"],["Roadmap preliminar y AdeA Knowledge","horizontes"],["Agent Studio","agentes"]])entry("Plataforma",t,h);
const groups=[[0,"Trabajar con Claude"],[4,"Organizar la sesión"],[9,"Aplicar al lote"]];
for(const [i,title] of groups)el("leccion-"+i).before(node("h3",title,{class:"academy-title"}));
let step=-1;
function presentation(i){step=i;document.body.classList.add("presenting");el("tour-bar").hidden=false;
 const [id,title]=foundation.tour[i];notice("tour-title",(i+1)+" / 8　"+title);el("back-tour").disabled=i===0;
 el("next-tour").textContent=i===7?"Finalizar":"→";el("next-tour").setAttribute("aria-label",i===7?"Finalizar presentación":"Paso siguiente");
 navigate(id);
}
function stopTour(){step=-1;document.body.classList.remove("presenting");el("tour-bar").hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});el("launch-tour").focus();}
function advance(){if(step===7)stopTour();else presentation(step+1);}
el("launch-tour").onclick=el("home-tour").onclick=()=>presentation(0);
el("next-tour").onclick=advance;el("back-tour").onclick=()=>presentation(Math.max(0,step-1));el("exit-tour").onclick=stopTour;
el("full-tour").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{notice("tour-title",foundation.tour[step][1]+" · Presentación en ventana");}};
document.addEventListener("keydown",e=>{if(step<0||e.altKey||e.ctrlKey||e.metaKey||document.querySelector("dialog[open]")||e.target.closest("input,select,textarea,[contenteditable=true]"))return;
 if(e.key==="Escape"){stopTour();return;}if(e.key==="ArrowRight"){e.preventDefault();advance();}if(e.key==="ArrowLeft"){e.preventDefault();presentation(Math.max(0,step-1));}});
function osRoute(){
 const hash=location.hash.slice(1),m=/^(capa|ficha)-(\d+)$/.exec(hash);
 if(m){const i=Number(m[2]),arch=m[1]==="capa";if((arch?layers:catalog)[i]){
 const page=arch?"arquitectura":"agentes";paths.forEach(s=>s.hidden=s.id!==page);document.body.dataset.view=page;el("related").hidden=false;
 if(arch)showLayer(i);else{el("family").value="Todas";filterAgents(i);}
 document.querySelectorAll(".primary-nav a").forEach(a=>{if(a.hash==="#"+(arch?"msa":"agentes"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 }}
 const page=document.body.dataset.view, sec=el(page);notice("where",page==="explorar"?"Inicio":sec?.querySelector("h2")?.textContent||"Studio");
 if(step>=0&&page!==foundation.tour[step][0])stopTour();
 if(sec&&page!=="explorar")moveOnce(sec,[{transform:page==="agentes"?"translateX(10px)":"translateY(6px)",opacity:.8},{transform:"none",opacity:1}],210);
}window.addEventListener("hashchange",osRoute);osRoute();
const blockList=el("prompt-blocks");
new MutationObserver(changes=>{if(changes.some(c=>c.addedNodes.length)&&blockList.lastElementChild)moveOnce(blockList.lastElementChild,[{transform:"translateY(-7px)",opacity:.7},{transform:"none",opacity:1}],150);}).observe(blockList,{childList:true});


const readings=JSON.parse(el("reference-data").textContent);
document.addEventListener("click",event=>{
 const anchor=event.target.closest("a[href]");if(!anchor)return;
 const file=anchor.getAttribute("href");
 if(!Object.hasOwn(readings,file))return;
 event.preventDefault();notice("reference-title",file);notice("reference-body",readings[file]);el("reference-sheet").showModal();
});
