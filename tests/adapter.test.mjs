import {test} from "node:test";
import assert from "node:assert/strict";
import {freshState} from "../scripts/core/economy.mjs";
import {submit,makeRequest,approve,getBalance,configure,authority} from "../scripts/adapter.mjs";
let state, writes, active, seq=0;
function person(id,role){return {id,name:id,role,active:true,flag:null,getFlag(){return this.flag},async setFlag(_m,_k,r){this.flag=structuredClone(r)},async unsetFlag(){this.flag=null}};}
const gm=person("gm",4),p=person("p",1),q=person("q",1);
const people=[gm,p,q];people.get=id=>people.find(x=>x.id===id);people.activeGM=gm;
globalThis.game={user:gm,users:people,modules:{get:()=>({active})},settings:{get:(_m,k)=>k==="economy"?state:k==="logLevel"?"none":0.25,async set(_m,_k,v){state=structuredClone(v);writes++;return v}}};
globalThis.foundry={utils:{randomID:()=> "id"+(++seq)}};
globalThis.ui={notifications:{info(){},warn(){},error(){}}};
globalThis.ChatMessage={async create(){}};
function reset(){state=freshState();for(const t of Object.values(state.types))for(const a of Object.keys(t.messages))t.messages[a]="";writes=0;active=false;game.user=gm;people.activeGM=gm;p.flag=null;q.flag=null;}
test("GM one-write award, no legacy dependency",async()=>{reset();await submit(makeRequest("add","p","fate-coin",2));assert.equal(writes,1);assert.equal(getBalance("p","fate-coin"),2);});
test("player request makes no economy write; GM approval commits",async()=>{reset();await submit(makeRequest("add","p","fate-coin",2));game.user=p;const r=makeRequest("gift","q","fate-coin",1);await submit(r);assert.equal(writes,1);assert.equal(getBalance("p","fate-coin"),2);game.user=gm;await approve("p",r.id);assert.equal(writes,2);assert.equal(getBalance("p","fate-coin"),1);assert.equal(getBalance("q","fate-coin"),1);assert.equal(p.flag,null);});
test("player can't invoke approve or configure",async()=>{reset();game.user=p;await assert.rejects(approve("p","x"),/active GM/);await assert.rejects(configure(state.types["fate-coin"],0),/active GM/);assert.equal(writes,0);});
test("legacy active blocks all mutations",async()=>{reset();active=true;assert.equal(authority(),false);await assert.rejects(submit(makeRequest("add","p","fate-coin",1)),/Shared Dice/);await assert.rejects(configure(state.types["fate-coin"],0));assert.equal(writes,0);});
test("missing GM fails closed for player",async()=>{reset();people.activeGM=null;game.user=p;await assert.rejects(submit(makeRequest("use","p","fate-coin",1)),/No active GM/);assert.equal(writes,0);});
test("concurrent same-revision awards serialized and stale rejected",async()=>{reset();const a=makeRequest("add","p","fate-coin",1),b=makeRequest("add","p","fate-coin",1);const result=await Promise.allSettled([submit(a),submit(b)]);assert.deepEqual(result.map(x=>x.status),["fulfilled","rejected"]);assert.equal(writes,1);});
