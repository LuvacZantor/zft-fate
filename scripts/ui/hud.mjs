import {ID,balance,canEdit} from "../core/economy.mjs";
import {read,legacy,makeRequest,submit,notifyError,cancelOwn} from "../adapter.mjs";
import {el,button,image} from "./dom.mjs";
const expanded=new Set();
let lastRoot;
export async function execute(action,targetId,typeId,forceDialog=false){
 try{
  let amount=1;
  if(forceDialog||game.settings.get(ID,"enableActionDialogs")){
   amount=await foundry.applications.api.DialogV2.prompt({
    window:{title:"Fate: "+action},content:'<label>Quantity <input name="amount" type="number" min="1" step="1" value="1" required></label>',
    ok:{label:"Confirm",callback:(_event,b)=>Number(b.form.elements.amount.value)},rejectClose:false
   });
   if(amount===null||amount===undefined)return;
  }
  await submit(makeRequest(action,targetId,typeId,amount));
 }catch(e){notifyError(e);}
}
// Keep the native player row's delegated mouse handlers out of Fate controls.
export function bindTokenActions(control,{action,edit,invoke}){
 for(const type of ["pointerdown","pointerup","mousedown","mouseup","dblclick","auxclick"]){
  control.addEventListener(type,event=>{event.stopPropagation();if(type==="auxclick")event.preventDefault();});
 }
 control.addEventListener("click",event=>{
  event.stopPropagation();
  if((event.ctrlKey||event.metaKey)&&edit)invoke("add");
  else if(action)invoke(action);
 });
 control.addEventListener("contextmenu",event=>{
  // Always isolate, including zero-balance and read-only icons.
  event.preventDefault();
  event.stopPropagation();
  if(edit&&(event.ctrlKey||event.metaKey))invoke("remove");
  else if(action)invoke(action,true);
 });
 control.addEventListener("keydown",event=>{
  if(edit&&(event.key==="+"||event.key==="-")){
   event.preventDefault();event.stopPropagation();invoke(event.key==="+"?"add":"remove",true);
  }
 });
}
function available(t,target,s){
 const me=game.user;
 return target.id===me.id?(balance(s,me.id,t.id)>0?"use":null):(t.allowGift&&balance(s,me.id,t.id)>0&&(!t.maxPerUser||balance(s,target.id,t.id)<t.maxPerUser)?"gift":null);
}
export function renderHUD(root=lastRoot){
 if(!root?.querySelectorAll)return;
 lastRoot=root;
 root.querySelectorAll(".zft-fate-hud,.zft-fate-controls").forEach(x=>x.remove());
 if(legacy())return;
 let s;try{s=read();}catch(e){console.warn("[ZFT] Fate HUD unavailable",e.message);return;}
 const types=Object.values(s.types).filter(t=>t.enabled).sort((a,b)=>b.sortPriority-a.sortPriority);
 const limit=game.settings.get(ID,"overflowThreshold");
 for(const row of root.querySelectorAll("li[data-user-id]")){
  const target=game.users.get(row.dataset.userId);if(!target)continue;
  const wrap=el("div","zft-fate-hud");
  for(const [k,t] of types.entries()){
   if(k>=limit&&!expanded.has(target.id))continue;
   const act=available(t,target,s),edit=canEdit(t,game.user,target.id);
   const quantity=balance(s,target.id,t.id);
   const b=el("button","zft-fate-token");b.type="button";
   bindTokenActions(b,{action:act,edit,invoke:(action,forceDialog)=>execute(action,target.id,t.id,forceDialog)});
   b.append(image(t),el("span","zft-fate-count",String(quantity)));
   b.title=t.name+": "+quantity+(act?" | Click: "+act:"")+(edit?" | Ctrl/Cmd click: add; Ctrl/Cmd right-click: remove":"");
   b.setAttribute("aria-label",b.title);
   if(!act&&!edit)b.setAttribute("aria-disabled","true");
   wrap.append(b);
  }
  if(types.length>limit){
   const more=button(expanded.has(target.id)?"−":"+"+(types.length-limit),()=>{if(expanded.has(target.id))expanded.delete(target.id);else expanded.add(target.id);renderHUD(root);},"zft-fate-more");
   more.title="Show or hide additional Fate resources";wrap.append(more);
  }
  row.append(wrap);
 }
 const own=game.user.getFlag(ID,"request");
 if(own){
  const controls=el("div","zft-fate-controls");controls.append(el("span","","Fate request pending"),button("Cancel",()=>cancelOwn().catch(notifyError)));root.append(controls);
 }
}
export function refreshHUD(){if(lastRoot?.isConnected)renderHUD(lastRoot);else if(ui.players?.element instanceof HTMLElement)renderHUD(ui.players.element);}
