const {JSDOM}=require('jsdom'),assert=require('assert'),fs=require('fs')
let w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,modal=d.querySelector('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
let now='2026-06-02T10:00:00'
w.Date=class extends Date{constructor(...a){super(...(a.length?a:[now]))}}
const date='2026-06-02'
w.localStorage.formaCheckDate=date
w.localStorage.forma=JSON.stringify({
 splitV1:true,setupPending:false,plan:[{i:0,d:1,s:2,r:6}],weights:{},runs:[],
 sessions:[['2026-05-26',2,{guided:true,date:'2026-05-26',marks:[1,1],items:[{i:0,s:2,r:6}],results:[{kg:50,reps:6},{kg:50,reps:6}]}]],
 food:{'1.06.2026':[['Jogurt',120,5,5,15],['Chleb',80,3,1,16]]}
})
w.eval(fs.readFileSync('app.js','utf8'))
const get=q=>d.querySelector(q),read=()=>JSON.parse(w.localStorage.forma)
w.updateStep('start',date,0)
w.updateStep('warm',date,0)
assert.equal(get('#setKg').value,'50')
assert(get('.fitPanel').textContent.includes('2,5%'))
get('#setKg').value='52.5'
get('#setReps').value='0'
w.updateStep('done',date,0)
assert.equal(read().sessions.length,1)
get('#setReps').value='5'
w.updateStep('done',date,0)
assert(get('#restClock').textContent.includes(':'))
w.stopBreak()
w.updateStep('skip',date,1)
assert(get('.stepCard').textContent.includes('Rekord'))
w.updateStep('undo',date,2)
w.updateStep('done',date,1)
assert.equal(read().sessions[1][2].results.length,2)
w.go(4)
assert.equal(get('.liftChart b').textContent,'52.5')
assert(w.weekly().includes('Raport tygodniowy'))
w.go(2)
get('#personalFoods button').click()
get('#starProduct').click()
modal.close()
assert.equal(read().starFoods.length,1)
w.copyMenu()
get('#copyRows input').click()
get('#copyForm').requestSubmit()
assert.equal(read().food['2.06.2026'].length,1)
w.editLunch(['Test',[[0,300]],''])
get('#lunchEdit [name=servings]').value=2
get('#saveMeal').click()
assert.equal(read().myMeals[0][3],2)
for(let i=0;i<2;i++){
 w.editLunch(read().myMeals[0],0)
 get('#shopMeal').click()
}
assert.equal(read().basket[0].g,600)
w.editLunch(read().myMeals[0],0)
get('#lunchEdit').requestSubmit()
assert.equal(read().food['2.06.2026'][1][1],180)
assert(w.matchMeals().every(x=>Number.isFinite(x.score)))
w.close()
console.log('Previous lifts, timer, records, weekly report, food, recipes and shopping OK')
