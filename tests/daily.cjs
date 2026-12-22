const {JSDOM}=require('jsdom'),assert=require('assert'),fs=require('fs')
let w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,modal=d.querySelector('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
let now='2026-06-02T10:00:00'
w.Date=class extends Date{constructor(...a){super(...(a.length?a:[now]))}}
w.localStorage.forma=JSON.stringify({setupPending:false,weights:{},sessions:[],runs:[]})
w.eval(fs.readFileSync('app.js','utf8'))
const show=()=>w.dispatchEvent(new w.Event('pageshow'))
assert(modal.open&&modal.textContent.includes('Klatka piersiowa'))
let form=d.querySelector('#morningWeight')
form.elements.kg.value='78.5';form.requestSubmit()
assert(!modal.open);assert.equal(JSON.parse(w.localStorage.forma).weights['2026-06-02'],78.5)
show();assert(!modal.open)
now='2026-06-03T10:00:00';show();assert(modal.open&&modal.textContent.includes('Opcjonalny bieg'))
d.querySelector('#morningWeight button[type=button]').click()
show();assert(!modal.open);assert.equal(Object.keys(JSON.parse(w.localStorage.forma).weights).length,1)
now='2026-06-07T10:00:00';show();assert(modal.open&&modal.textContent.includes('regeneracji'))
now='2026-06-08T10:00:00';show();assert(modal.textContent.includes('Poniedziałek'))
modal.close();w.go(4);assert(d.querySelector('main').textContent.includes('78,5 kg'))
console.log('Day transitions, gym, run, rest, skip, weight and stats OK')
w.close()
