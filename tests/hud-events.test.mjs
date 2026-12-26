import {test} from "node:test";
import assert from "node:assert/strict";
import {bindTokenActions} from "../scripts/ui/hud.mjs";
function setup(action="use",edit=true){
 const control=new EventTarget(),calls=[];
 bindTokenActions(control,{action,edit,invoke:(...args)=>calls.push(args)});
 function fire(type,props={}){
  const e=new Event(type,{bubbles:true,cancelable:true});Object.assign(e,props);
  control.dispatchEvent(e);return e;
 }
 return {calls,fire};
}
test("Ctrl right-click cancels native menu and removes once",()=>{
 const {calls,fire}=setup();const e=fire("contextmenu",{ctrlKey:true});
 assert.equal(e.defaultPrevented,true);assert.equal(e.cancelBubble,true);assert.deepEqual(calls,[["remove"]]);
});
test("Cmd right-click also removes once",()=>{
 const {calls,fire}=setup();fire("contextmenu",{metaKey:true});assert.deepEqual(calls,[["remove"]]);
});
test("plain right-click retains quantity dialog for use/gift",()=>{
 for(const a of ["use","gift"]){const {calls,fire}=setup(a,false);const e=fire("contextmenu");assert.ok(e.defaultPrevented&&e.cancelBubble);assert.deepEqual(calls,[[a,true]]);}
});
test("inactive/read-only icon blocks menu without transaction",()=>{
 const {calls,fire}=setup(null,false);const e=fire("contextmenu",{ctrlKey:true});assert.ok(e.defaultPrevented&&e.cancelBubble);assert.deepEqual(calls,[]);
});
test("modifier-left and plain click preserve existing actions",()=>{
 const {calls,fire}=setup("gift",true);
 assert.equal(fire("click",{ctrlKey:true}).cancelBubble,true);
 assert.equal(fire("click").cancelBubble,true);
 assert.deepEqual(calls,[["add"],["gift"]]);
});
test("pointer sequence and auxclick do not trigger additional mutations",()=>{
 const {calls,fire}=setup();
 for(const type of ["pointerdown","pointerup","mousedown","mouseup","dblclick","auxclick"])assert.equal(fire(type).cancelBubble,true);
 assert.deepEqual(calls,[]);
});
test("keyboard edit preserved",()=>{
 const {calls,fire}=setup();
 assert.equal(fire("keydown",{key:"-"}).defaultPrevented,true);
 assert.deepEqual(calls,[["remove",true]]);
});
