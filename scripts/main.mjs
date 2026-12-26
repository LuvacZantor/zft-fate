import {ID,VERSION, balance} from "./core/economy.mjs";
import {registerSettings,read,submit,makeRequest,legacy} from "./adapter.mjs";
import {FateManager} from "./ui/manager.mjs";
import {renderHUD,refreshHUD} from "./ui/hud.mjs";
let manager;
function openManager(){if(game.user.role!==4)return;manager??=new FateManager();return manager.render({force:true});}
Hooks.once("init",()=>registerSettings(refreshHUD,FateManager));
Hooks.on("renderPlayers",(_app,html)=>renderHUD(html));
Hooks.on("updateUser",(u,changes)=>{refreshHUD();if(game.user.role===4&&changes.flags?.[ID]?.request)ui.notifications.info("Fate request from "+u.name+". Review in Fate Manager.");});
Hooks.once("ready",()=>{
 const api=Object.freeze({
  getBalance:(userId,typeId)=>balance(read(),userId,typeId),
  getTypes:()=>Object.values(read().types),
  request:(action,targetId,typeId,amount=1)=>submit(makeRequest(action,targetId,typeId,amount)),
  openManager,
  inspect:()=>({version:VERSION,core:game.version,system:game.system.id,systemVersion:game.system.version,legacyActive:legacy(),revision:read().revision,resources:Object.keys(read().types),receiptCount:Object.keys(read().receipts).length})
 });
 game.modules.get(ID).api=api;
 if(legacy())ui.notifications.warn("ZFT Fate paused: disable Shared Dice to use it.");
 refreshHUD();console.info("[ZFT] Fate "+VERSION+" ready; Shared Dice active:",legacy());
});
