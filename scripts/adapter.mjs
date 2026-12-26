import {ID, freshState,stateCheck,transition,saveType,balance,renderMessage} from "./core/economy.mjs";
export const read=()=>structuredClone(stateCheck(game.settings.get(ID,"economy")));
export const users=()=>Array.from(game.users);
export const user=id=>game.users.get(id);
export const legacy=()=>Boolean(game.modules.get("shareddice")?.active);
export const authority=()=>!legacy()&&game.user?.role===4&&game.users.activeGM?.id===game.user.id;
export const uid=()=>foundry.utils.randomID(24);
export const getBalance=(u,t)=>balance(read(),u,t);
const guard=()=>{if(!authority())throw Error("Only the active GM may change Fate. Disable Shared Dice and use one GM session.");};
let queue=Promise.resolve();
const serial=fn=>{const p=queue.then(fn);queue=p.catch(()=>{});return p;};
export const makeRequest=(action,targetId,typeId,amount)=>({id:uid(),action,targetId,typeId,amount,revision:read().revision});
export function notifyError(e){console.warn("[ZFT] Fate:",e?.message??e);ui.notifications.error(e?.message??String(e));}
const pendingChat=new Map();
function chat(r){
 if(!r.template.trim())return;
 const key=JSON.stringify([r.actorId,r.targetId,r.typeId,r.action,r.template,r.resourceName]);
 const item=pendingChat.get(key)??{amount:0,receipt:r};clearTimeout(item.timer);item.amount+=r.amount;
 item.timer=setTimeout(async()=>{pendingChat.delete(key);try{
  const content=renderMessage(r.template,{sourceUser:user(r.actorId)?.name??r.actorId,targetUser:user(r.targetId)?.name??r.targetId,amount:item.amount,dieName:r.resourceName});
  await ChatMessage.create({content});
 }catch(e){console.warn("[ZFT] Fate committed; chat failed",r.id,e.message);ui.notifications.warn("Fate transaction committed; chat notification failed.");}},1000*game.settings.get(ID,"msgGroupDelaySec"));
 pendingChat.set(key,item);
}
async function commit(request,actor){
 guard();
 const result=transition(read(),request,actor,users());
 if(result.duplicate)return result.receipt;
 await game.settings.set(ID,"economy",result.state);
 if(!read().receipts[result.receipt.id])throw Error("Commit not confirmed; inspect history before retrying.");
 if(["log","info","debug"].includes(game.settings.get(ID,"logLevel")))console.info("[ZFT] Fate committed",result.receipt.id,result.receipt.revision);
 chat(result.receipt);
 return result.receipt;
}
export function submit(request){
 if(legacy())return Promise.reject(Error("Disable Shared Dice first."));
 if(game.user.role===4)return serial(()=>commit(request,game.user));
 return serial(async()=>{
  if(!game.users.activeGM)throw Error("No active GM.");
  const s=read();transition(s,request,game.user,users()); // preflight only
  if(game.user.getFlag(ID,"request"))throw Error("You already have a pending Fate request. Cancel it or wait for GM review.");
  await game.user.setFlag(ID,"request",{...request});
  ui.notifications.info("Fate request sent for GM approval.");
  return {pending:true,id:request.id};
 });
}
export const cancelOwn=()=>game.user.unsetFlag(ID,"request");
export function approve(userId,requestId){
 return serial(async()=>{
  guard();const actor=user(userId),r=actor?.getFlag(ID,"request");
  if(!r||r.id!==requestId)throw Error("Request changed or was cancelled.");
  const receipt=await commit(r,actor);
  try{if(actor.getFlag(ID,"request")?.id===requestId)await actor.unsetFlag(ID,"request");}
  catch(e){ui.notifications.warn("Committed; pending request cleanup failed. Reapprove only the same ID or dismiss.");}
  return receipt;
 });
}
export function reject(userId,requestId){
 return serial(async()=>{guard();const actor=user(userId);if(actor?.getFlag(ID,"request")?.id!==requestId)throw Error("Request changed.");await actor.unsetFlag(ID,"request");});
}
export const configure=(type,revision)=>serial(async()=>{guard();return game.settings.set(ID,"economy",saveType(read(),type,revision));});
export function registerSettings(changed,Manager){
 game.settings.register(ID,"economy",{scope:"world",config:false,type:Object,default:freshState(),onChange:changed});
 game.settings.register(ID,"overflowThreshold",{name:"ZFTFATE.Overflow",scope:"client",config:true,type:Number,range:{min:0,max:10,step:1},default:3,onChange:changed});
 game.settings.register(ID,"enableActionDialogs",{name:"ZFTFATE.Confirm",scope:"client",config:true,type:Boolean,default:false});
 game.settings.register(ID,"logLevel",{name:"ZFTFATE.Logging",scope:"client",config:true,type:String,choices:{none:"None",warn:"Warning",log:"Log",info:"Info",debug:"Debug"},default:"none"});
 game.settings.register(ID,"msgGroupDelaySec",{name:"ZFTFATE.Grouping",scope:"world",config:true,type:Number,range:{min:0.25,max:5,step:0.25},default:0.5});
 game.settings.registerMenu(ID,"manager",{name:"ZFTFATE.Manager",label:"ZFTFATE.Open",hint:"ZFTFATE.Hint",icon:"fa-solid fa-coins",type:Manager,restricted:true});
}
