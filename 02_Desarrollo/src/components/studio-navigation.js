// Present only the three introductory blocks; all fields retain their V3 indices.
const extra = detail("Añadir bloques avanzados");
const extras = extra.querySelector(".detail");
const fields = [...el("guided").children];
for (const [index,label] of [[0,"Qué quiero hacer"],[1,"Qué contexto necesita Claude"],[6,"Qué resultado espero"]]) {
 const field=fields[index].querySelector("div");
 field.querySelector("label").textContent=label;
 const hint=field.querySelector("small");
 const [purpose,example]=hint.textContent.split(" Ejemplo: ");
 hint.textContent=purpose;
 field.append(detail("Ver ejemplo",node("p",example)));
 el("guided").append(field);
 fields[index].remove();
}
fields.forEach((field,index)=>{if(![0,1,6].includes(index)){field.open=false;extras.append(field);}});
el("guided").append(extra);
function highlight(){
 const preview=el("prompt-v3-preview"), value=preview.textContent;
 const chunks=value.split(/(## [^\n]+|\{\{[\w-]+\}\}|<\/?prompt>|<block title="[^"]*">)/g);
 preview.replaceChildren(...chunks.map((s,i)=>i%2?node("mark",s):document.createTextNode(s)));
}
const observer=new MutationObserver(()=>{observer.disconnect();highlight();observer.observe(el("prompt-v3-preview"),{childList:true});});
observer.observe(el("prompt-v3-preview"),{childList:true});highlight();
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>copyText(b.dataset.copy,"start-status"));
function action(label,callback){
 const b=node("button",label,{type:"button"});b.onclick=callback;return b;
}
function openTerm(name){
 const dialog=el("dictionary");
 if(!dialog.open){el("dict-query").value="";drawTerms();dialog.showModal();}
 const term=data.glossary.find(t=>t[0]===name);
 if(!term){el("definition").replaceChildren();el("dict-query").focus();return;}
 show([node("h3",term[0]),node("p",term[2]),para("Ejemplo AdeA ·",term[3]),para("Relacionado ·",term[4]),link("Ver referencia",term[5])],el("definition"));
 el("definition").scrollIntoView({block:"nearest"});
}
function drawTerms(){
 const list=data.glossary.filter(t=>matches(t.slice(0,3).join(" "),el("dict-query").value));
 show(list.length?list.map(t=>action(t[0],()=>openTerm(t[0]))):[node("p","Sin coincidencias.")],el("terms"));
}
el("gloss-short").onclick=()=>openTerm();
el("dict-query").oninput=drawTerms;el("gloss-open").onclick=()=>openTerm();
document.addEventListener("click",e=>{
 if(e.target.closest('a[href="#glosario"]')){e.preventDefault();openTerm();}
 if(e.target.closest(".close"))e.target.closest("dialog").close();
});
const categories=["Iniciar","Diagnosticar problemas","Continuar","Continuar","Consultar","Configurar permisos","Trabajar con agentes","Gestionar contexto","Gestionar contexto","Gestionar contexto","Gestionar contexto","Consultar","Configurar permisos","Configurar permisos","Diagnosticar problemas","Usar skills","Diagnosticar problemas","Consultar","Consultar","Consultar"];
function commands(){
 const query=el("command-search").value;const box=el("command-list");box.replaceChildren();let count=0;
 for(const group of new Set(categories)){
  const rows=[];
  data.commands.forEach(([cmd,kind,what,when,change,result],i)=>{
   if(categories[i]!==group||!matches([cmd,group,what,when].join(" "),query))return;
   const code=node("code",cmd,{id:"cmd-code-"+i});
   const item=detail(cmd,node("p",what),para("Cuándo usarlo ·",when),para(kind+" ·",change),node("p",result),code,action("Copiar comando",()=>copyText(code.id,"command-count")));
   item.id="comando-"+i;rows.push(item);count++;
  });
  if(rows.length)box.append(node("h3",group,{class:"command-group"}),...rows);
 }
 notice("command-count",count+" comandos"); 
}
el("command-search").oninput=commands;commands();
data.lessons.forEach(([title,minutes,explanation,example,exercise,question,answer,source],i)=>{
 const item=detail(title+" · "+minutes+" min",node("p",explanation),para("En AdeA ·",example),para("Práctica opcional ·",exercise),detail(question,node("p",answer)),link("Ampliar en la fuente oficial",source));
 item.id="leccion-"+i;el("lesson-list").append(item);
});
const folders=data.tree.map(x=>x[0]);
const mapLabels=["Contexto","Referencias","Agentes","Scripts","Plantillas","Evaluación"];
const svgNS="http://www.w3.org/2000/svg";
function svgNode(name,attrs){const n=document.createElementNS(svgNS,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;}
function resourceMap(){
 const s=svgNode("svg",{viewBox:"0 0 460 325",class:"map-svg","aria-label":"Relaciones de Claude Code y la skill AdeA"});
 const points=[[87,163],[230,163],[373,163],[87,255],[230,255],[373,255]];
 s.append(svgNode("path",{d:"M230 48V74M230 109V130H87V145M230 130H373V145M230 130V145M230 109H24V216H373V236M87 216V236M230 216V236"}));
 function item(x,y,title,hash){
  const a=svgNode("a",{href:hash,"aria-label":title});a.append(svgNode("rect",{x:x-60,y:y-17,width:120,height:34,rx:4}));
  const t=svgNode("text",{x,y:y+5,"text-anchor":"middle"});t.textContent=title;a.append(t);s.append(a);
 }
 item(230,31,"Claude Code","#leccion-0");item(230,92,"Skill AdeA","#recurso-0-0");
 points.forEach(([x,y],i)=>item(x,y,mapLabels[i],"#grupo-"+i));el("map").append(s);
}
resourceMap();
function resource(folder=0,index=0){
 const [group,items]=data.tree[folder];const [file,purpose,use,example,depend,limit,related]=items[index];
 const picker=node("select",null,{id:"resource-choice"});
 options(picker,items.map(([p],i)=>[i,p.split("/").pop()]));picker.value=index;picker.onchange=()=>location.hash="recurso-"+folder+"-"+picker.value;
 const doc=node("p",null);doc.append(link("Abrir "+file,file));
 const refs=related.match(/(?:[\w.-]+\/)*[\w.-]+\.(?:md|json|csv|py)\b/g)||[];
 for(const ref of refs)doc.append(" · ",link(ref,ref));
 show([node("label","Recurso · "+group,{for:picker.id}),picker,node("h3",purpose),para("Cuándo ·",use),para("Ejemplo ·",example),para("Dependencias ·",depend),para("Restricciones ·",limit),doc],el("resource"));
 document.querySelectorAll(".map-svg a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#grupo-"+folder));
}
const controls=[...document.querySelectorAll("#controles>details")];
controls.forEach((c,i)=>c.id="control-"+i);
const index=[];
function entry(group,label,target,keywords=""){index.push({group,label,target,keywords});}
for(const [id,label] of [["prompts","Prompt Studio"],["flujo","Roadmap de migración"],["skills","Skills y agentes"],["terminal","Comandos de referencia"],["academia","Aprender"],["controles","Controles internos"],["reglas","Reglas de uso"],["simulador","Ensayar un lote sintético"]])entry("Herramientas",label,id);
for(const q of ["¿Cómo continúo mi trabajo?","¿Cuándo inicio una sesión nueva?","¿Cómo cierro un lote?"])entry("Preguntas frecuentes",q,"continuidad","reanudar checkpoint");
data.glossary.forEach(([name,english,definition])=>entry("Conceptos",name,()=>openTerm(name),english+" "+definition));
data.commands.forEach(([cmd,,what],i)=>entry("Comandos",cmd,"comando-"+i,what));
data.tree.forEach(([group,items],i)=>items.forEach(([f,p],j)=>entry(group==="agents"?"Agentes":"Skill y recursos",f,"recurso-"+i+"-"+j,p)));
gates.forEach((b,i)=>entry("Gates","G"+i+" · "+b.querySelector("span").textContent,"gate-"+i));
controls.forEach((c,i)=>entry("Controles internos",c.querySelector("summary").textContent,"control-"+i,c.innerText+" "+c.textContent));
data.scenarios.forEach(([s],i)=>entry("Escenarios",s,"escenario-"+i));
data.lessons.forEach(([s],i)=>entry("Microlecciones",s,"leccion-"+i));
function navigate(target){
 if(typeof target==="function"){target();return;}
 if(location.hash==="#"+target)route();else location.hash=target;
}
function results(){
 const q=el("query").value.trim();
 const hits=q?index.filter(x=>matches(x.label+" "+x.keywords,q)):index.filter(x=>x.group==="Herramientas");
 const box=el("results");box.replaceChildren();
 if(!hits.length)box.append(node("p","Sin coincidencias. Prueba con un gate, comando o término."));
 for(const group of new Set(hits.map(x=>x.group))){
  box.append(node("h3",group));
  for(const x of hits.filter(h=>h.group===group))box.append(action(x.label,()=>{el("palette").close();navigate(x.target);}));
 }
}
function search(){if(document.querySelector("dialog[open]"))return;el("query").value="";results();el("palette").showModal();el("query").focus();}
document.querySelectorAll(".find").forEach(b=>b.onclick=search);el("query").oninput=results;
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search();}});
el("palette").onkeydown=e=>{
 const items=[...el("results").querySelectorAll("button")],i=items.indexOf(document.activeElement);
 if(["ArrowDown","ArrowUp"].includes(e.key)&&items.length){e.preventDefault();items[(i+(e.key==="ArrowDown"?1:-1)+items.length)%items.length].focus();}
 if(e.key==="Enter"&&document.activeElement===el("query")){e.preventDefault();items[0]?.click();}
};
const paths=[...document.querySelectorAll("main>section")];
function route(){
 let hash=location.hash.slice(1)||"explorar", page=hash, focus=null;
 const [type,n,j]=hash.split("-");
 if(type==="gate"&&gates[+n]){page="flujo";showGate(n);focus=gates[+n];}
 if(type==="comando"&&data.commands[+n]){page="terminal";el("command-search").value="";commands();focus=el(hash);focus.open=true;}
 if(type==="leccion"&&el(hash)){page="academia";focus=el(hash);focus.open=true;}
 if(type==="control"&&controls[+n]){page="controles";focus=controls[+n];focus.open=true;}
 if(type==="escenario"&&data.scenarios[+n]){page="prompts";el("scenario-v3").value=n;el("scenario-v3").closest("details").open=true;focus=el("use-scenario");}
 if(["grupo","recurso"].includes(type)&&data.tree[+n]?.[1][+(j||0)]){page="skills";resource(+n,+(j||0));}
 if(page==="skills"&&type==="skills")resource();
 if(["estado","arranque"].includes(page))page="continuidad";
 if(["workspace","inicio","principal","glosario"].includes(page))page="explorar";
 if(!paths.some(s=>s.id===page))page="explorar";
 paths.forEach(s=>s.hidden=s.id!==page);el("related").hidden=page==="explorar";
 const area=({explorar:"explorar",academia:"academia",agentes:"agentes",msa:"msa",arquitectura:"msa",motor:"msa",horizontes:"msa",controles:"msa",reglas:"msa",flujo:"msa"})[page]||"studio";
 document.querySelectorAll(".primary-nav a").forEach(a=>{if(a.hash==="#"+area)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 document.body.dataset.view=page;
 window.scrollTo(0,0);
 if(focus){const target=focus.matches("details")?focus.querySelector("summary"):focus;target.focus({preventScroll:true});target.scrollIntoView({block:"nearest"});}
 else if(location.hash){el("principal").focus({preventScroll:true});}
 if(hash==="glosario")openTerm();
}
for(const [sectionId,refs] of [["flujo",[["simulador","Ensayar un lote"],["controles","Controles internos"]]],["controles",[["reglas","Reglas de uso"]]],["academia",[["continuidad","Retomar una sesión"],["simulador","Practicar con el simulador"]]]]){
 const bar=node("div",null,{class:"subnav"});refs.forEach(([id,title])=>bar.append(link(title,"#"+id)));el(sectionId).append(bar);
}
for(const [id,terms] of [["skills",["Skill","Subagente"]],["flujo",["Gate","Checkpoint"]],["academia",["MCP","Token"]]]){
 const band=node("div",null,{class:"terms"});for(const term of terms)band.append(action(term,()=>openTerm(term)));el(id).append(band);
}
window.addEventListener("hashchange",route);route();
