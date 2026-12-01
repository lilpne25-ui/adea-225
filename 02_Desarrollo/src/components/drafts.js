// Templates may carry editing choices. Human authorizations must be reconfirmed on load.
const coreTemplate41=currentTemplate, coreLoad41=loadTemplate, coreValidate41=validateTemplate;
currentTemplate=function(){
 return {...coreTemplate41(),studio41:{op,ask:ask.checked,unknown:unknown.checked,hints:accepted.map(h=>({...h})),
 paths:paths41.map(p=>({...p})),delegates:[...delegates],scenario:scenario.value,recovery:resumed}};
};
validateTemplate=function(t){
 coreValidate41(t);
 if(!Object.hasOwn(t,"studio41"))return t;
 const s=t.studio41;
 if(!plain(s)||!Object.hasOwn(modes,s.op)||typeof s.ask!=="boolean"||typeof s.unknown!=="boolean"||
 !Array.isArray(s.hints)||s.hints.length>50||!s.hints.every(h=>plain(h)&&safeText(h.label,100)&&safeText(h.value,650))||
 !Array.isArray(s.paths)||s.paths.length>64||!s.paths.every(p=>plain(p)&&["Lectura autorizada","Escritura autorizada","Pendiente de aprobación","Ruta excluida"].includes(p.kind)&&safeText(p.value,650))||
 !Array.isArray(s.delegates)||s.delegates.length>modes[s.op][0]||!s.delegates.every(pair=>Array.isArray(pair)&&pair.length===2&&Number.isInteger(pair[0])&&manifest.agents[pair[0]]&&plain(pair[1])&&safeText(pair[1].task,650)&&safeText(pair[1].scope,650))||
 !Object.hasOwn(recovery,s.scenario)||!plain(s.recovery)||!Object.entries(s.recovery).every(([k,v])=>Object.hasOwn(recovery,k)&&plain(v)&&Object.entries(v).every(([name,value])=>recovery[k].includes(name)&&safeText(value,650))))throw Error("Plantilla incompatible");
 return t;
};
loadTemplate=function(t){
 validateTemplate(t);coreLoad41(t);const s=t.studio41;
 delegates.clear();selectOp(s?.op||"ECO");for(const pair of s?.delegates||[])delegates.set(...pair);drawAgents();
 ask.checked=s?.ask??true;unknown.checked=s?.unknown??false;accepted=s?.hints||[];paths41.splice(0,paths41.length,...(s?.paths||[]));drawPaths();
 for(const k of Object.keys(resumed))delete resumed[k];Object.assign(resumed,s?.recovery||{});scenario.value=s?.scenario||"existing";drawRecovery();
 for(const c of rbox.querySelectorAll("input[id^=ref41-]"))c.checked=[...rselect.selectedOptions].some(o=>o.value===refs[Number(c.id.split("-")[1])]);
 syncMode41();notice("prompt-feedback","Plantilla cargada. Confirma cualquier delegación en esta sesión.");
};
new MutationObserver(()=>{if(critique.open)review41();}).observe(el("prompt-v3-preview"),{childList:true});
el("continuidad").querySelector("a[href='#preparar-continuidad']").className="setup-link";

const firstGuided=el("guided-0").closest("div");
firstGuided.after(adapt);
el("prompt-mode").addEventListener("change",()=>{if(el("prompt-mode").value==="pro")el("prompt-free").after(adapt);else firstGuided.after(adapt);});
const jumpBack=action("Volver a la edición ↑",()=>{el("prompt-mode").focus();el("lab").scrollIntoView({block:"start"});});jumpBack.className="mobile-preview";el("prompt-v3-preview").after(jumpBack);
