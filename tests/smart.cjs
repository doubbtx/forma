const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const today=new Date().toLocaleDateString('sv-SE')
const base={person:{kg:80,cm:180,age:29,sex:1,act:2,target:0},goal:2500,setupPending:false,weights:{},food:{},dailyGoals:{},flexKcal:true}
function load(initial,fragment=''){
 const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/forma/web/'+fragment,runScripts:'dangerously'}).window
 const modal=w.document.querySelector('dialog')
 modal.showModal=()=>modal.open=true
 modal.close=()=>modal.open=false
 w.scrollTo=()=>{};w.lucide={createIcons(){}}
 w.localStorage.formaCheckDate=today
 w.localStorage.forma=JSON.stringify(initial)
 w.eval(fs.readFileSync('app.js','utf8'))
 return w
}
let w=load(base)
const state=()=>JSON.parse(w.localStorage.forma)
assert(!w.smartReport().change)
for(let i=1;i<=14;i++){
 const date=new Date();date.setDate(date.getDate()-i)
 base.food[date.toLocaleDateString('pl-PL')]=[['test',2700]]
 base.weights[date.toLocaleDateString('sv-SE')]=80
}
w.close()
base.flexKcal=false;base.weights[today]=80
w=load(base)
assert.equal(state().weights[today],80)
w.smartBox()
assert(!w.smartReport().change)
const form=w.document.querySelector('#completeDays')
form.querySelectorAll('input').forEach(x=>x.checked=true)
form.requestSubmit()
assert.equal(w.smartReport().change,100)
w.acceptSmart()
assert.equal(w.dailyEnergy().goal,2600)
w.acceptSmart()
assert.equal(w.dailyEnergy().goal,2600)
w.undoSmart()
assert.equal(w.dailyEnergy().goal,2500)
w.toggleBurn(true)
w.acceptSmart()
assert.equal(w.dailyEnergy().goal,2242)
w.undoSmart()
assert.equal(w.dailyEnergy().goal,2142)
w.close()
console.log('Smart targets, cooldown and undo OK')
