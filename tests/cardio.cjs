const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/web/#cardio',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,get=q=>d.querySelector(q),state=()=>JSON.parse(w.localStorage.forma)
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
w.close()
console.log('Cardio preview, schedules, pause, completion and plan restoration OK')
