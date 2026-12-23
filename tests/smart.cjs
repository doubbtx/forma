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

const run={date:today,kcal:400,sport:1}
w=load({...base,burn:[run]})
w.burnSettings()
const prefs=w.document.querySelector('#energyPrefs')
assert.equal(prefs.elements.share.value,'75')
prefs.elements.factor.value='1.35'
prefs.requestSubmit()
assert.equal(w.dailyEnergy().credit,300)
assert.equal(w.dailyEnergy().goal,2710)
assert.equal(state().burnBase[today].share,75)
assert.deepEqual([...w.macroTargets(2710)],[2710,160,72,356])
assert.deepEqual([...w.macroTargets(2410)],[2410,160,72,281])
assert(w.macroTargets(1400,200).every(n=>n>0))
w.close()
w=load({...base,flexKcal:true,burn:[run]})
assert.equal(w.dailyEnergy().credit,400)
w.close()
for(const [gain,expected] of [[0,100],[.15,0],[.5,-100]]){
 const initial={...base,goal:2700,person:{...base.person,target:2},weights:{},completeMeals:{}}
 for(let i=1;i<=14;i++){
  const d=new Date();d.setDate(d.getDate()-i)
  const key=d.toLocaleDateString('sv-SE')
  initial.weights[key]=i<=7?80+gain:80
  initial.completeMeals[key]=2700
 }
 w=load(initial)
 assert.equal(w.smartReport().change,expected)
 w.acceptSmart()
 assert.equal(w.dailyEnergy().goal,2700+expected)
 w.close()
}
console.log('Dynamic settings, legacy share, weight macros and mass trend OK')
