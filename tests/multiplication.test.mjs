import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createHandler } from '../netlify/lib/multiplication.mjs';
function setup(){
 let board=null,version=0;const clone=v=>structuredClone(v);
 const store={get:async()=>clone(board),getWithMetadata:async()=>board?{data:clone(board),etag:String(version)}:null,setJSON:async(k,v,opts)=>{if(opts.onlyIfNew&&board||opts.onlyIfMatch&&opts.onlyIfMatch!==String(version))return{modified:false};board=clone(v);version++;return{modified:true};}};
 const handler=createHandler(()=>store);
 const call=async(body,headers={})=>{const response=await handler(new Request('https://zuforce.pl/.netlify/functions/multiplication',{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json',...headers}:{},body:body?JSON.stringify(body):undefined}));return {status:response.status,...await response.json()};};
 return {call};
}
test('name required, unique names, authentication and origin',async()=>{const {call}=setup();const token=randomUUID();assert.equal((await call({action:'join',token,name:''})).status,400);assert.equal((await call({action:'join',token,name:'Zosia'})).status,200);assert.equal((await call({action:'join',token:randomUUID(),name:'zosia'})).status,409);assert.equal((await call({action:'start',token:randomUUID(),mode:'10',requestId:randomUUID()})).status,401);assert.equal((await call({action:'join',token,name:'Zosia'},{Origin:'https://other.test'})).status,403);const publicData=await call();assert(!JSON.stringify(publicData).includes(token));assert(!JSON.stringify(publicData).includes('tokenHash'));});
test('wrong answers score zero, concurrent retries award exactly 10, round persists',async()=>{const {call}=setup(),token=randomUUID();await call({action:'join',token,name:'Ada'});let s=await call({action:'start',token,mode:'10',requestId:randomUUID()});const q=s.round.question;let body={action:'answer',token,roundId:s.round.id,index:0,answer:q[0]*q[1]};const wrong=await call({...body,answer:0});assert.equal(wrong.correct,false);assert.equal(wrong.player.points,0);const answers=await Promise.all(Array.from({length:8},()=>call(body)));assert(answers.every(a=>a.status===200));s=await call({action:'join',token});assert.equal(s.player.points,10);assert.equal(s.round.index,1);assert.equal((await call({...body,points:90000})).player.points,10);
 for(let i=1;i<10;i++){const [a,b]=s.round.question;s=await call({...body,index:i,answer:a*b});}assert.equal(s.round.complete,true);assert.equal(s.player.points,100);assert.equal(s.round.points,100);
 const id=randomUUID();s=await call({action:'start',token,mode:'5',requestId:id});const again=await call({action:'start',token,mode:'5',requestId:id});assert.deepEqual(again.round,s.round);assert.equal(s.player.points,100);
});
test('all ranges, two-player concurrency and ties, deletion',async()=>{const {call}=setup();const tokens=[randomUUID(),randomUUID()];await Promise.all(tokens.map((token,i)=>call({action:'join',token,name:'Uczen'+i})));assert.equal((await call()).leaderboard.length,2);
 for(const mode of ['5','10',...Array.from({length:9},(_,i)=>'x'+(i+2))]){const states=await Promise.all(tokens.map(token=>call({action:'start',token,mode,requestId:randomUUID()})));for(const [i,s]of states.entries()){assert.equal(s.status,200);const [a,b]=s.round.question;if(mode.startsWith('x'))assert.equal(a,Number(mode.slice(1)));else assert(a<=Number(mode)&&b<=Number(mode));}
 await Promise.all(states.map((s,i)=>call({action:'answer',token:tokens[i],roundId:s.round.id,index:0,answer:s.round.question[0]*s.round.question[1]})));}
 const rows=(await call()).leaderboard;assert.equal(rows[0].points,110);assert.equal(rows[1].points,110);assert.equal(rows[0].rank,1);assert.equal(rows[1].rank,1);
 await call({action:'leave',token:tokens[0]});assert.equal((await call()).leaderboard.length,1);assert.equal((await call({action:'start',token:tokens[0],mode:'10',requestId:randomUUID()})).status,401);
});
test('storage errors never claim points saved',async()=>{const handler=createHandler(()=>({get:()=>{throw new Error('offline');}}));const response=await handler(new Request('https://zuforce.pl/api'));assert.equal(response.status,503);});
