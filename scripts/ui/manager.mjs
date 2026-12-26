import {ID, ROLES, ACTIONS, typeDefaults,balance} from "../core/economy.mjs";
import {read,users,legacy,authority,uid,configure,approve,reject,notifyError} from "../adapter.mjs";
import {execute} from "./hud.mjs";
import {el,button,image,input,label,select} from "./dom.mjs";
const {ApplicationV2}=foundry.applications.api;
export class FateManager extends ApplicationV2 {
 static DEFAULT_OPTIONS={id:"zft-fate-manager",classes:["zft-fate-manager"],window:{title:"ZFT Fate",icon:"fa-solid fa-coins",resizable:true},position:{width:690,height:650}};
 page="balances";
 selected=null;
 async _renderHTML(){
  const root=el("div","zft-fate-content");
  if(game.user.role!==4){root.append(el("p","","GM access required."));return root;}
  if(legacy()){root.append(el("p","","Disable Shared Dice before using ZFT Fate."));return root;}
  if(!authority()){root.append(el("p","","Only the active GM may manage Fate. Use one GM browser session."));return root;}
  const s=read();
  const nav=el("nav","zft-fate-tabs");
  for(const [key,name] of [["balances","Balances"],["types","Resource Types"],["requests","Requests"],["history","History"]]){
   const b=button(name,()=>{this.page=key;this.render({force:true});},key===this.page?"selected":"");b.setAttribute("aria-pressed",String(key===this.page));nav.append(b);
  }
  nav.append(button("Refresh",()=>this.render({force:true})));root.append(nav);
  if(this.page==="types")this.types(root,s);
  else if(this.page==="requests")this.requests(root);
  else if(this.page==="history")this.history(root,s);
  else this.balances(root,s);
  return root;
 }
 _replaceHTML(result,content){content.replaceChildren(result);}
 balances(root,s){
  const types=Object.values(s.types).filter(t=>t.enabled);
  root.append(el("p","","Manage balances for all accounts, including offline players. Disabled resources remain stored."));
  for(const u of users()){
   const row=el("section","zft-fate-panel");row.append(el("h3","",u.name+(u.active?"":" (offline)")));
   for(const t of types){
    const line=el("div","zft-fate-line");
    line.append(image(t),el("span","zft-fate-flex",t.name+": "+balance(s,u.id,t.id)+(t.maxPerUser?" / "+t.maxPerUser:" (unlimited)")));
    for(const [a,title] of [["add","Add"],["remove","Remove"]])line.append(button(title,async()=>{await execute(a,u.id,t.id,true);this.render({force:true});}));
    row.append(line);
   }
   root.append(row);
  }
 }
 types(root,s){
  const types=Object.values(s.types);
  const opts=types.map(t=>[t.id,t.name]);opts.push(["new","+ New resource"]);
  const chooser=select(opts,this.selected||types[0]?.id||"new");
  chooser.addEventListener("change",()=>{this.selected=chooser.value;this.render({force:true});});root.append(label("Resource",chooser));
  const t=s.types[chooser.value]??typeDefaults("resource-"+uid());
  const form=el("section","zft-fate-panel");
  const n=input(t.name),img=input(t.img),max=input(t.maxPerUser,"number"),sort=input(t.sortPriority,"number"),enabled=input(t.enabled,"checkbox"),gift=input(t.allowGift,"checkbox");
  max.min="0";max.step="1";sort.step="1";
  form.append(label("Name",n),label("Image path",img));
  const preview=image(t);img.addEventListener("change",()=>{preview.src=img.value;});
  form.append(preview,button("Browse images",()=>{
   try{const Picker=foundry.applications.apps.FilePicker;new Picker({type:"image",current:img.value,callback:path=>{img.value=path;preview.src=path;}}).render({force:true});}
   catch(e){notifyError(e);}
  }),label("Maximum per user (0 = unlimited)",max),label("Display priority",sort),label("Enabled",enabled),label("Allow gifting",gift));
  const permissions={},messages={};
  form.append(el("h3","","Edit permissions"));
  for(const r of ROLES){permissions[r]=select([[0,"None"],[1,"Self only"],[2,"All users"]],String(t.editPermissions[r]));form.append(label(r,permissions[r]));}
  form.append(el("h3","","Chat templates"),el("p","","Blank suppresses chat. Tokens: [$sourceUser], [$targetUser], [$amount], [$dieName]."));
  for(const a of ACTIONS){messages[a]=input(t.messages[a]);form.append(label(a,messages[a]));}
  form.append(button("Save resource",async()=>{
   try{
    if(!max.value.trim()||!sort.value.trim())throw Error("Enter a maximum and display priority.");
    const updated={...t,name:n.value,img:img.value,maxPerUser:Number(max.value),sortPriority:Number(sort.value),enabled:enabled.checked,allowGift:gift.checked,editPermissions:Object.fromEntries(ROLES.map(r=>[r,Number(permissions[r].value)])),messages:Object.fromEntries(ACTIONS.map(a=>[a,messages[a].value]))};
    await configure(updated,s.revision);this.selected=t.id;ui.notifications.info("Fate resource saved.");this.render({force:true});
   }catch(e){notifyError(e);}
  },"zft-fate-primary"));
  root.append(form);
 }
 requests(root){
  root.append(el("p","","Review pending player actions. Approval validates current balances, resource settings and permissions. A stale request must be dismissed and resubmitted."));
  let count=0;
  for(const u of users()){
   const r=u.getFlag(ID,"request");if(!r)continue;count++;
   const row=el("section","zft-fate-panel");
   const t=read().types[r.typeId];
   row.append(el("p","",u.name+" requests "+String(r.action)+" "+String(r.amount)+" "+(t?.name??"unknown resource")+" for "+(game.users.get(r.targetId)?.name??"unknown account")));
   row.append(button("Approve",async()=>{try{await approve(u.id,r.id);this.render({force:true});}catch(e){notifyError(e);}},"zft-fate-primary"),button("Dismiss",async()=>{try{await reject(u.id,r.id);this.render({force:true});}catch(e){notifyError(e);}}));
   root.append(row);
  }
  if(!count)root.append(el("p","","No pending requests."));
 }
 history(root,s){
  const items=Object.values(s.receipts).sort((a,b)=>b.revision-a.revision);
  root.append(el("p","",items.length+" committed transactions. Showing latest 100; earlier records remain stored."));
  for(const r of items.slice(0,100)){
   const row=el("section","zft-fate-panel");
   row.append(el("strong","",(game.users.get(r.actorId)?.name??r.actorId)+" · "+r.action+" "+r.amount+" "+r.resourceName),el("p","",(game.users.get(r.targetId)?.name??r.targetId)+": "+r.before+" → "+r.after),el("small","",new Date(r.time).toLocaleString()+" · "+r.id));root.append(row);
  }
 }
}
