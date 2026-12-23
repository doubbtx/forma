const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/web/#cardio',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,get=q=>d.querySelector(q),state=()=>JSON.parse(w.localStorage.forma)
const modal=get("dialog")
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}};w.confirm=()=>true
w.eval(fs.readFileSync('app.js','utf8'))
const old=state().plan
assert.equal(d.querySelectorAll('.cardioDay').length,3)
for(const level of [0,1,2])for(const day of [0,1,2]){
 const steps=w.cardioSteps({day,level})
 assert.equal(steps.reduce((n,x)=>n+x[1],0),60*(level===2?26:20))
 assert(steps.every(x=>x[0]&&x[1]>0&&x[2]))
}
get('#activateCardio').click()
assert(!state().cardioActive)
w.startCardio()
assert.equal(get('#cardioClock').textContent,'4:00')
w.go(1)
assert(!state().cardioActive.until)
w.go(5);w.toggleCardio();w.cancelCardio()
assert(!state().cardioLog)
w.startCardio()
let now=w.Date.now();w.Date.now=()=>now
for(let i=0;i<26;i++){now+=240000;w.tickCardio()}
assert.equal(Object.values(state().cardioLog)[0].min,20)
assert.equal(w.progressData().active,1)
assert.equal(w.progressData().gym.length,0)
assert(w.weekly().includes('20 min'))
w.switchCardio(false)
assert.deepEqual(state().plan,old)
w.go(5)
w.activityPicker()
get('#gymChoice').value=5
w.chooseToday('gym',5)
assert(get('.stepCard').textContent.includes('Nogi'))
w.updateStep('start',w.document.querySelector('main').dataset.workDate,0)
assert.equal(state().warmup.d,5)
w.updateStep('cancel',state().warmup.date,0)
w.chooseToday('rest')
assert(get('main').textContent.includes('Odpoczynek'))
w.record(3)
get('#done').elements.s0.value=6
get('#done').requestSubmit()
assert.equal(state().sessions[0][2].items[0].s,6)
w.editSession(0)
get('#done').elements.s0.value=4
get('#done').requestSubmit()
assert.equal(state().sessions.length,1)
assert.equal(state().sessions[0][2].items[0].s,4)
w.chooseToday()
assert.deepEqual(state().plan,old)
w.close()
console.log('Cardio preview, schedules, pause, completion and plan restoration OK')
