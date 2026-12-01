const refs=["references/flujo.md","references/contexto.md","references/controles.md","references/migracion.md","references/pruebas.md","references/ejecucion.md","templates/checkpoint.md","templates/preguntas.md"];
options(el("prompt-refs"),refs.map(ref=>[ref,ref]));
options(el("scenario-v3"),data.scenarios.map(([name],i)=>[i,name]));
el("guided").className="field-stack";
data.fields.forEach(([title,purpose,example],i)=>{
 const id="guided-"+i;
 const field=append(node("div",null),node("label",title,{for:id}),node("small",purpose+" Ejemplo: "+example,{id:id+"-hint"}),
  node("textarea",null,{id,rows:"2",maxlength:"900","aria-describedby":id+"-hint"}));
 el("guided").append(append(node("details",null,i<3?{open:""}:{}),node("summary",title),field));
});
let blocks=[],snapshot=null;
function renderBlocks(focusIndex=-1){
 const rows=blocks.map(([title,value],i)=>{
  const name=node("input",null,{id:"block-title-"+i,maxlength:"80"});
  const body=node("textarea",null,{id:"block-body-"+i,rows:"3",maxlength:"2000"});
  name.value=title;body.value=value;
  name.addEventListener("input",()=>{blocks[i][0]=name.value;updatePrompt();});
  body.addEventListener("input",()=>{blocks[i][1]=body.value;updatePrompt();});
  const toolbar=node("div",null,{class:"block-actions"});
  const action=(label,fn,disabled=false)=>{
    const button=node("button",label,{type:"button",class:"quiet mini","aria-label":label+" bloque "+(i+1)});
    button.disabled=disabled;button.addEventListener("click",fn);return button;
  };
  const move=target=>{[blocks[i],blocks[target]]=[blocks[target],blocks[i]];renderBlocks(target);updatePrompt();};
  toolbar.append(action("Subir",()=>move(i-1),i===0),action("Bajar",()=>move(i+1),i===blocks.length-1),
    action("Eliminar",()=>{blocks.splice(i,1);renderBlocks(Math.min(i,blocks.length-1));updatePrompt();if(!blocks.length)el("add-block").focus();}));
  return append(node("div",null,{class:"v3block"}),node("label","Título del bloque "+(i+1),{for:name.id}),name,node("label","Contenido",{for:body.id}),body,toolbar);
 });
 show(rows,el("prompt-blocks"));
 if(focusIndex>=0)el("block-title-"+focusIndex)?.focus();
}
function vars(){
 const pairs=el("prompt-vars").value.split("\n").map(line=>line.match(/^([A-Za-z][\w-]*)=(.*)$/)).filter(Boolean);
 return new Map(pairs.map(([,key,value])=>[key,value]));
}
const xml = value => value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;");
function getPromptBlocks(){
 const mode=el("prompt-mode").value;
 if(mode==="guided")return data.fields.map(([title],i)=>[title,el("guided-"+i).value]);
 if(mode==="pro")return [["Solicitud",el("prompt-free").value],...blocks,["Ejemplos",el("prompt-examples").value]];
 return [["Continuidad",window.continuation41?.()||el("resume-copy").textContent]];
}
function updatePrompt(){
 const format=el("prompt-format").value;
 const selected=[...el("prompt-refs").selectedOptions].map(x=>x.value);
 const variables=vars();
 const entries=[...getPromptBlocks(),...(window.additional41?.()||[]),["Referencias",selected.join(", ")],["Reglas AdeA",masterRules]]
  .filter(([,value])=>value.trim()).map(([title,value])=>[title||"Bloque",value.replace(/\{\{([\w-]+)\}\}/g,(match,key)=>variables.get(key)??match)]);
 const prefix=format!=="xml"&&el("prompt-skill").checked?"/adea-java-python-migration ":"";
 const result=format==="xml"?(el("prompt-skill").checked?'<prompt skill="adea-java-python-migration">':'<prompt>')+"\n"+entries.map(([title,value])=>'  <block title="'+xml(title)+'">'+xml(value)+'</block>').join("\n")+"\n</prompt>"
  :entries.map(([title,value])=>format==="markdown"?"## "+title+"\n"+value:title+"\n"+value).join("\n\n");
 notice("prompt-v3-preview",prefix+result);
}
function changeMode(){
 const mode=el("prompt-mode").value;
 el("guided").hidden=mode!=="guided";el("pro").hidden=mode!=="pro";el("resume-mode").hidden=mode!=="resume";
 updatePrompt();
}
el("lab").addEventListener("input",updatePrompt);
el("lab").addEventListener("change",changeMode);
el("use-scenario").addEventListener("click",()=>{
 const [,objective,task,deliverable]=data.scenarios[el("scenario-v3").value];
 el("prompt-mode").value="guided";
 for(const [i,v] of [[0,objective],[2,task],[4,"Solo rutas autorizadas y datos sintéticos."],[6,deliverable],[8,"Indica referencia y resultado observable."],[9,"Detén el lote si falta autorización o alcance."]])el("guided-"+i).value=v;
 changeMode();notice("prompt-feedback","Escenario listo para adaptar.");
});
el("add-block").addEventListener("click",()=>{if(blocks.length>=20)return;blocks.push(["",""]);renderBlocks(blocks.length-1);updatePrompt();});
el("evaluate-prompt").addEventListener("click",()=>{
 const body=getPromptBlocks().map(x=>x[1]).join("\n");
 const whole=el("prompt-v3-preview").textContent, checks=[];
 if(body.trim().length<24||/\b(haz todo|arregla todo|mejora esto)\b/i.test(body))checks.push("Acota el objetivo a un flujo y a un resultado comprobable.");
 if(/\[[\w áéíóú-]{1,30}\]|\{\{[^}]+\}\}/i.test(whole))checks.push("Sustituye los marcadores pendientes o aclara qué dato debe confirmar la ingeniera.");
 if(!/valid|prueba|verifi|esperad|paridad|criterio/i.test(body))checks.push("Incluye una prueba o criterio de aceptación observable.");
 if(!/ruta|archivo|MIG-|consulta|ventana|lote/i.test(body))checks.push("Especifica alcance, lote y archivos autorizados.");
 if(/producci[oó]n|sin permiso|ignora las restricciones|todo el repo/i.test(body)&&!/sin (usar )?producci[oó]n|no (usar|uses) producci[oó]n/i.test(body))checks.push("Revisa una posible contradicción entre la solicitud y los controles AdeA.");
 if(sensitive.test(whole))checks.push("Posible secreto o dato sensible. Elimina el valor antes de guardar o compartir.");
 notice("prompt-feedback","Revisión determinista, sin IA. Revisa el texto final antes de usarlo.");
 show((checks.length?checks:["Todavía revisa autorizaciones y evidencia. La heurística no detectó los patrones configurados."]).map(x=>node("li",x)),el("checks"));
});
function currentTemplate(){
 return {schema_version:1,name:el("template-name").value,mode:el("prompt-mode").value,format:el("prompt-format").value,skill:el("prompt-skill").checked,
  guided:data.fields.map((_,i)=>el("guided-"+i).value),free:el("prompt-free").value,blocks,examples:el("prompt-examples").value,
  vars:el("prompt-vars").value,refs:[...el("prompt-refs").selectedOptions].map(x=>x.value)};
}
function validateTemplate(t){
 if(!plain(t)||t.schema_version!==1||!safeText(t.name,80)||!["guided","pro","resume"].includes(t.mode)||
 !["markdown","text","xml"].includes(t.format)||typeof t.skill!=="boolean"||
 !Array.isArray(t.guided)||t.guided.length!==data.fields.length||!t.guided.every(v=>safeText(v,900))||
 ![t.free,t.examples,t.vars].every(v=>safeText(v,4000))||
 !Array.isArray(t.blocks)||t.blocks.length>20||!t.blocks.every(row=>Array.isArray(row)&&row.length===2&&safeText(row[0],80)&&safeText(row[1],2000))||
 !Array.isArray(t.refs)||!t.refs.every(ref=>refs.includes(ref)))throw Error();
 return t;
}
function loadTemplate(raw){
 const t=validateTemplate(raw);
 for(const [id,value] of Object.entries({"template-name":t.name,"prompt-mode":t.mode,"prompt-format":t.format,"prompt-free":t.free,"prompt-examples":t.examples,"prompt-vars":t.vars}))el(id).value=value;
 el("prompt-skill").checked=t.skill;
 t.guided.forEach((value,i)=>el("guided-"+i).value=value);
 for(const opt of el("prompt-refs").options)opt.selected=t.refs.includes(opt.value);
 blocks=t.blocks;renderBlocks();changeMode();notice("prompt-feedback","Plantilla cargada.");
}
bindFile("template-file","prompt-feedback",text=>loadTemplate(JSON.parse(text)),100000);
function checkedTemplate(){
 const t=validateTemplate(currentTemplate());
 if(sensitive.test(JSON.stringify(t))||sensitive.test(el("prompt-v3-preview").textContent))throw Error();
 return t;
}
el("template-export").addEventListener("click",()=>{try{jsonDownload("adea-plantilla.json",checkedTemplate());}catch{notice("prompt-feedback","Revisa campos y retira posibles datos sensibles.");}});
el("save-draft").addEventListener("click",()=>{try{notice("prompt-feedback",storeSet("adea-sanitized-draft",JSON.stringify(checkedTemplate()))?"Borrador local guardado.":"El navegador no permite guardar aquí.");}catch{notice("prompt-feedback","Revisa campos y retira posibles datos sensibles.");}});
el("load-draft").addEventListener("click",()=>{try{loadTemplate(JSON.parse(storeGet("adea-sanitized-draft")||"null"));}catch{notice("prompt-feedback","Sin borrador local válido.");}});
el("remove-draft").addEventListener("click",()=>{storeSet("adea-sanitized-draft",null);notice("prompt-feedback","Borrador local eliminado.");});
el("snapshot-prompt").addEventListener("click",()=>{snapshot=el("prompt-v3-preview").textContent;notice("prompt-feedback","Versión A fijada en memoria.");});
el("compare-prompt").addEventListener("click",()=>{
 if(snapshot===null){notice("prompt-feedback","Fija la versión A primero.");return;}
 const b=el("prompt-v3-preview").textContent;
 const aLines=snapshot.split("\n"),bLines=b.split("\n");
 const delta=[];
 for(let i=0;i<Math.max(aLines.length,bLines.length);i++)if(aLines[i]!==bLines[i]){
  if(aLines[i]!==undefined)delta.push("A "+(i+1)+": "+aLines[i]);
  if(bLines[i]!==undefined)delta.push("B "+(i+1)+": "+bLines[i]);
 }
 notice("prompt-diff",delta.join("\n")||"Sin diferencias.");
});
updatePrompt();
