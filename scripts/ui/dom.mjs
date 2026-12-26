import {FALLBACK} from "../core/economy.mjs";
export function el(tag,cls="",text=""){
 const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
}
export function button(text,action,cls=""){
 const b=el("button",cls,text);b.type="button";b.addEventListener("click",action);return b;
}
export function image(t){
 const i=el("img","zft-fate-image");i.alt="";i.src=t.img;i.addEventListener("error",()=>{if(i.getAttribute("src")!==FALLBACK)i.src=FALLBACK;});return i;
}
export function input(value,type="text"){
 const i=el("input");i.type=type;if(type==="checkbox")i.checked=value;else i.value=value;return i;
}
export function label(text,node){
 const l=el("label","zft-fate-field");l.append(el("span","",text),node);return l;
}
export function select(options,value){
 const s=el("select");for(const [v,name] of options){const o=el("option","",name);o.value=v;s.append(o);}s.value=value;return s;
}
