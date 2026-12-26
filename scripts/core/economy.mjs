export const ID = "zft-fate";
export const VERSION = "14.0.0-dev.2";
export const ROLES = ["PLAYER","TRUSTED","ASSISTANT","GAMEMASTER"];
export const ACTIONS = ["add","remove","use","gift"];
export const FALLBACK = "icons/svg/d20.svg";
export const actions = {
 add:"[$sourceUser] gave [$targetUser] [$amount] [$dieName].",
 remove:"[$sourceUser] removed [$amount] [$dieName] from [$targetUser].",
 use:"[$sourceUser] used [$amount] [$dieName].",
 gift:"[$sourceUser] gifted [$amount] [$dieName] to [$targetUser]."
};
const okId = x => typeof x === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(x) && !["__proto__","constructor","prototype"].includes(x);
const own = (obj,key) => Object.hasOwn(obj,key);
const integer = (x,min=0) => Number.isSafeInteger(x) && x>=min;
const fail = msg => { throw new Error(msg); };
export function typeDefaults(id,name="New resource",img=FALLBACK,maxPerUser=0,allowGift=false) {
 return {id,name,img,maxPerUser,allowGift,enabled:true,sortPriority:0,editPermissions:{PLAYER:0,TRUSTED:0,ASSISTANT:0,GAMEMASTER:2},messages:{...actions}};
}
export function freshState() {
 const coin=typeDefaults("fate-coin","Fate Coins","modules/zantors-image-assets/images/icons/shared_dice/fatecoin_icon.webp",10,true);
 const die=typeDefaults("fate-die","Fate Dice","modules/zantors-image-assets/images/icons/shared_dice/fate_die.webp",2,false);
 return {schema:1,revision:0,types:{[coin.id]:coin,[die.id]:die},balances:{},receipts:{}};
}
export function validateType(t) {
 if (!t || !okId(t.id) || typeof t.name!=="string" || !t.name.trim() || t.name.length>100) fail("Invalid resource name or ID.");
 if(typeof t.img!=="string" || !t.img || t.img.length>1024 || /[<>\x00-\x1f]/.test(t.img) || /^(?:javascript|data|vbscript|file):/i.test(t.img.trim()) || t.img.startsWith("//")) fail("Invalid image path.");
 if(typeof t.enabled!=="boolean" || typeof t.allowGift!=="boolean" || !integer(t.maxPerUser) || !Number.isSafeInteger(t.sortPriority)) fail("Invalid resource settings.");
 for(const r of ROLES) if(![0,1,2].includes(t.editPermissions?.[r])) fail("Invalid role policy.");
 for(const a of ACTIONS) if(typeof t.messages?.[a]!=="string" || t.messages[a].length>1000) fail("Invalid chat template.");
 return {id:t.id,name:t.name.trim(),img:t.img.trim(),enabled:t.enabled,allowGift:t.allowGift,maxPerUser:t.maxPerUser,sortPriority:t.sortPriority,editPermissions:Object.fromEntries(ROLES.map(r=>[r,t.editPermissions[r]])),messages:Object.fromEntries(ACTIONS.map(a=>[a,t.messages[a]]))};
}
export function stateCheck(s) {
 if(!s || s.schema!==1 || !integer(s.revision) || !s.types || !s.balances || !s.receipts) fail("Economy state invalid or unsupported; no writes allowed.");
 for(const [id,t] of Object.entries(s.types)) {if(id!==t.id) fail("Mismatched resource ID."); validateType(t);}
 for(const [u,b] of Object.entries(s.balances)) {
  if(!okId(u)||!b||typeof b!=="object") fail("Invalid balance owner.");
  for(const [id,q] of Object.entries(b)) if(!own(s.types,id)||!integer(q)||(s.types[id].maxPerUser>0&&q>s.types[id].maxPerUser)) fail("Invalid stored balance.");
 }
 return s;
}
export function balance(s,u,t){return own(s.balances,u)&&own(s.balances[u],t)?s.balances[u][t]:0;}
export function canEdit(t,actor,target){const n=t.editPermissions[ROLES[actor.role-1]];return n===2||(n===1&&actor.id===target);}
function writable(s){if(Object.keys(s.receipts).length>=5000) fail("Development ledger full; stop and export for reconciliation. No records discarded.");}
function assign(s,u,t,q){if(!own(s.balances,u))s.balances[u]={};s.balances[u][t]=q;}
export function transition(s,request,actor,users,time=Date.now()) {
 stateCheck(s);
 const {id,action,typeId,targetId,amount,revision}=request;
 if(!okId(id)||!okId(typeId)||!okId(targetId)||!ACTIONS.includes(action)||!integer(amount,1)||!integer(revision)||!actor||!okId(actor.id)||!users.some(u=>u.id===actor.id&&u.role===actor.role)||!users.some(u=>u.id===targetId))fail("Invalid action, user or quantity.");
 const sig=JSON.stringify([actor.id,action,typeId,targetId,amount,revision]);
 if(own(s.receipts,id)){const receipt=s.receipts[id];if(receipt.signature!==sig)fail("Transaction ID already used for another action.");return {state:s,receipt,duplicate:true};}
 if(revision!==s.revision)fail("Balances or settings changed. Review and retry.");
 writable(s);
 const t=own(s.types,typeId)?s.types[typeId]:null;
 if(!t?.enabled)fail("Resource is disabled or missing.");
 const before=balance(s,targetId,typeId), sourceBefore=balance(s,actor.id,typeId);
 let after=before;
 if(action==="add"||action==="remove"){
  if(!canEdit(t,actor,targetId))fail("Resource edit not permitted.");
  after=before+(action==="add"?amount:-amount);
 }else if(action==="use"){
  if(targetId!==actor.id)fail("Only spend your own resources.");
  after=before-amount;
 }else {
  if(!t.allowGift||actor.id===targetId||sourceBefore<amount)fail("Gift not permitted or insufficient balance.");
  after=before+amount;
 }
 if(!integer(after)||(t.maxPerUser&&after>t.maxPerUser))fail("Insufficient resources or maximum exceeded.");
 const next=structuredClone(s);
 assign(next,targetId,typeId,after);
 if(action==="gift")assign(next,actor.id,typeId,sourceBefore-amount);
 const receipt={id,signature:sig,action,typeId,targetId,actorId:actor.id,amount,before,after,time,revision:++next.revision,template:t.messages[action],resourceName:t.name};
 if(action==="gift"){receipt.sourceBefore=sourceBefore;receipt.sourceAfter=sourceBefore-amount;}
 next.receipts[id]=receipt;
 return {state:next,receipt,duplicate:false};
}
export function saveType(s,t,revision) {
 stateCheck(s);if(s.revision!==revision)fail("Settings changed. Refresh before saving.");
 const clean=validateType(t);
 if(clean.maxPerUser&&Object.keys(s.balances).some(u=>balance(s,u,clean.id)>clean.maxPerUser))fail("New maximum below an existing balance. Adjust balances first.");
 const n=structuredClone(s);n.types[clean.id]=clean;n.revision++;return n;
}
export function renderMessage(template,vars){
 const escape=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 return escape(template).replace(/\[\$(sourceUser|targetUser|amount|dieName)\]/g,(_,key)=>escape(vars[key]??""));
}
