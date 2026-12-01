"use strict";
const el = id => document.getElementById(id);
const data = JSON.parse(el("workspace-data").textContent);
const masterRules = "Respeta los gates, las autorizaciones y el mínimo privilegio. Usa únicamente datos sintéticos y archivos autorizados y sanitizados. Mantén fuera secretos y datos reales. No uses producción, no habilites hooks ni conexiones externas y no atribuyas aprobaciones a la IA. Modo ECO por defecto.";
const sensitive = /(?:password|passwd|contraseña|token|secreto|api[_-]?key)\s*[:=]\s*\S{4,}|\b(?:sk-ant-|gh[pousr]_)[A-Za-z0-9_-]{8,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:https?:\/\/[^\s/]+:[^\s/]+@)|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\\\\[^\s\\]+\\/i;
const safeText = (value, max=500) => typeof value==="string" && value.length<=max && !sensitive.test(value) && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value);
const identifier = value => typeof value==="string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(value) && !sensitive.test(value);
const plain = value => !!value && typeof value==="object" && !Array.isArray(value);
const list = (value,max=12) => Array.isArray(value) && value.length<=max && value.every(item=>safeText(item,160));
function node(tag,text,attrs={}){
  const element=document.createElement(tag);
  if(text!==null)element.textContent=text;
  Object.entries(attrs).forEach(([name,value])=>element.setAttribute(name,value));
  return element;
}
function append(parent,...children){parent.append(...children);return parent;}
function show(items,parent){
  parent.replaceChildren(...items);
}
function options(select,entries){show(entries.map(([value,title])=>node("option",title,{value})),select);}
function pair(term,value){return append(node("div",null),node("dt",term),node("dd",value));}
function para(label,value){return node("p",label+" "+value);}
function detail(title,...children){return append(node("details",null),node("summary",title),append(node("div",null,{class:"detail"}),...children));}
function link(title,href){return node("a",title,{href});}
function notice(id,text){el(id).textContent=text;}
function normalize(text){return text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
function matches(text,query){return normalize(text).includes(normalize(query.trim()));}
function storeGet(key){try{return localStorage.getItem(key);}catch{return null;}}
function storeSet(key,value){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);return true;}catch{return false;}}
function theme(value){
  if(!["auto","light","dark"].includes(value))value="auto";
  if(value==="auto")document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme=value;
  el("appearance").value=value;
}
theme(storeGet("adea-appearance")||"auto");
let appearanceTransition;
el("appearance").addEventListener("change",e=>{
 const value=e.target.value;storeSet("adea-appearance",value);
 if(!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){theme(value);return;}
 appearanceTransition?.skipTransition();
 appearanceTransition=document.startViewTransition(()=>theme(value));
});
async function readFile(input,max=2_000_000){
  const file=input.files?.[0];
  if(!file || file.size>max)throw Error("Archivo vacío o por encima del límite.");
  return (await file.text()).replace(/^\uFEFF/,"");
}
function bindFile(id,status,fn,max){
  el(id).addEventListener("change",async event=>{
    const input=event.currentTarget;
    if(!input.files.length)return;
    try{await fn(await readFile(input,max));}catch{notice(status,"Archivo rechazado. Revisa el esquema, tamaño y contenido sanitizado.");}
    finally{input.value="";}
  });
}
function download(name,value,type){
  const url=URL.createObjectURL(new Blob([value],{type}));
  const anchor=node("a",null,{href:url,download:name});
  document.body.append(anchor);anchor.click();anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function jsonDownload(name,value){download(name,JSON.stringify(value,null,2)+"\n","application/json");}
async function copyText(id,feedback="prompt-feedback"){
  const target=el(id);
  try{await navigator.clipboard.writeText(target.textContent);notice(feedback,"Copiado al portapapeles.");}
  catch{const range=document.createRange();range.selectNodeContents(target);getSelection().removeAllRanges();getSelection().addRange(range);notice(feedback,"Texto seleccionado. Usa Ctrl+C para copiarlo.");}
}
document.addEventListener("click",event=>{
 const copy=event.target.closest("[data-vcopy]");
 if(copy)copyText(copy.dataset.vcopy,copy.dataset.feedback||"prompt-feedback");
 const term=event.target.closest("[data-term]");
 if(term)openTerm(term.dataset.term);
});
