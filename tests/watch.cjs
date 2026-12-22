const assert=require('node:assert/strict')
const fs=require('node:fs')
const {JSDOM}=require('jsdom')
const {FitEncoder,FitBaseType:T}=require('fit-file-parser')
const enc=new FitEncoder()
const u32=(number,value)=>({number,value,size:4,baseType:T.Uint32})
const u16=(number,value)=>({number,value,size:2,baseType:T.Uint16})
const en=(number,value)=>({number,value,size:1,baseType:T.Enum})
enc.writeMessage(0,[en(0,4),u16(1,1)])
enc.writeMessage(18,[u32(2,FitEncoder.toFitTimestamp(new Date('2026-06-02T08:00:00Z'))),en(5,1),u32(8,1800000),u32(9,410000),u16(11,300)])
const bytes=enc.close()
global.window={}
require('../web/fit.js')
async function test(){
 const [fit]=await window.readFit(bytes.buffer)
 assert.equal(fit.source,'garmin · FIT')
 assert.equal(fit.total,300)
 assert.equal(fit.km,4.1)
 assert.equal(fit.min,30)
 const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously'}).window
 const d=w.document,modal=d.querySelector('dialog'),requests=[]
 modal.showModal=()=>modal.open=true
 modal.close=()=>modal.open=false
 w.scrollTo=()=>{};w.lucide={createIcons(){}}
 w.confirm=()=>true
 w.webkit={messageHandlers:{health:{postMessage:v=>requests.push(v)}}}
 const date=new Date().toLocaleDateString('sv-SE')
 w.localStorage.formaCheckDate=date
 w.localStorage.forma=JSON.stringify({setupPending:false,weights:{},sessions:[],runs:[],goal:2767,flexKcal:true,person:{age:29,kg:80,cm:180,sex:1,act:2,target:0}})
 w.eval(fs.readFileSync('app.js','utf8'))
 const state=()=>JSON.parse(w.localStorage.forma)
 assert.equal(requests.length,0)
 w.watchBox();w.toggleWatch()
 assert.deepEqual(requests,['connect'])
 const start=Date.now()-1000
 const rows=[{start,min:20,sport:1,kcal:200,source:'Polar Flow'},{start:start-5000,min:20,sport:1,kcal:204,source:'Strava'}]
 w.receiveHealth(rows,{steps:14233,active:900,sleep:413,km:9.54},false)
 assert.equal(state().runs.length,1)
 assert.equal(state().burn.length,1)
 assert.equal(state().dailyGoals[date],2685)
 assert.match(d.querySelector('#watchQueue').textContent,/Sprawdź duplikat/)
 assert.match(d.querySelector('.watchGrid').textContent,/6 h 53 min/)
 w.receiveHealth(rows,{active:940},false)
 assert.equal(state().burn.length,1)
 assert.equal(state().dailyGoals[date],2725)
 w.toggleWatch();w.refreshWatch(true)
 w.receiveHealth([{...rows[0],start:start-7200000}],{},false)
 assert.equal(state().burn.length,1)
 assert.equal(requests.length,1)
 w.close()
 console.log('FIT, HealthKit bridge simulation, overlapping sources, daily energy and opt-out OK')
}
test().catch(error=>{console.error(error);process.exit(1)})
