const {JSDOM}=require('jsdom'),assert=require('assert'),fs=require('fs')
let w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,modal=d.querySelector('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
let now='2026-06-02T10:00:00'
w.Date=class extends Date{constructor(...a){super(...(a.length?a:[now]))}}
w.confirm=()=>true
w.localStorage.forma=JSON.stringify({setupPending:false,weights:{},sessions:[],runs:[],goal:2767,person:{age:29,kg:80,cm:180,sex:1,act:2,target:0}})
w.eval(fs.readFileSync('app.js','utf8'))
modal.close()
const state=()=>JSON.parse(w.localStorage.forma)
w.go(2)
w.burnEditor({min:60,sport:0})
d.querySelector('#burnForm').requestSubmit()
assert.equal(state().burn[0].kcal,210)
assert.equal(w.dailyEnergy().goal,2767)
w.toggleBurn(true)
assert.equal(w.dailyEnergy().goal,2352)
const tcx='<TrainingCenterDatabase xmlns="urn:tcx"><Activities><Activity Sport="Running"><Id>2026-06-02T09:00:00</Id>'+('<Lap><TotalTimeSeconds>900</TotalTimeSeconds><DistanceMeters>2000</DistanceMeters><Calories>150</Calories></Lap>').repeat(2)+'</Activity></Activities></TrainingCenterDatabase>'
const rows=w.parseTCX(tcx)
assert.equal(rows[0].total,300);assert.equal(rows[0].km,4)
w.garminBox();w.showImports(rows)
d.querySelector('#burnForm').requestSubmit()
assert.equal(state().runs[0][1],30)
assert.equal(state().dailyGoals['2026-06-02'],2610)
w.garminBox();w.showImports(rows);assert(d.querySelector('#importResult button').disabled)
modal.close();w.go(4);w.removeBurn(1)
assert.equal(state().runs.length,0)
assert.equal(w.dailyEnergy().goal,2352)
w.toggleBurn(false);assert.equal(w.dailyEnergy().goal,2767)
console.log('MET, fixed and dynamic targets, TCX, duplicate and removal OK')
w.close()
