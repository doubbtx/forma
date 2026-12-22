const {JSDOM}=require('jsdom'),assert=require('assert'),fs=require('fs')
let w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously',pretendToBeVisual:true}).window
const d=w.document,modal=d.querySelector('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
let now='2026-06-02T10:00:00'
w.Date=class extends Date{constructor(...a){super(...(a.length?a:[now]))}}
w.confirm=()=>true
w.localStorage.formaCheckDate='2026-06-02'
w.localStorage.forma=JSON.stringify({setupPending:false,weights:{'2026-06-02':79.5,'2026-05-04':81,'2026-05-05':80,'2025-11-18':90},sessions:[['2026-06-01',6],['2026-06-01',5],['2026-05-03',3]],runs:[['2026-05-15',12],['2026-06-01',18]]})
w.eval(fs.readFileSync('app.js','utf8'))
w.go(4)
const q=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)]
assert.deepEqual(all('.summaryTiles b').map(b=>b.textContent),['2','2','11','30 min'])
assert.equal(all('.weighPoint').length,3)
assert.equal(q('#reading').textContent,'79,5 kg')
q('#previousWeight').click()
assert.equal(q('#reading').textContent,'80,0 kg')
assert(q('.weightFacts').textContent.includes('-1,5 kg'))
assert(parseFloat(all('.weighPoint')[1].style.left)<4)
all('.sessions .histogram button').at(-1).click()
assert(modal.textContent.includes('6 serii'));modal.close()
w.selectSpan(7);assert.equal(all('.weighPoint').length,1)
w.selectSpan(0);assert.equal(all('.weighPoint').length,4)
w.weightEditor('2026-05-05')
q('#weightEntry').elements.kg.value=79.8;q('#weightEntry').requestSubmit()
assert.equal(q('#reading').textContent,'79,8 kg')
let sel=q('#statLog select');sel.value='runs';sel.dispatchEvent(new w.Event('change'))
assert.equal(all('.logItem').length,2)
q('.logItem button').click()
assert.equal(all('.logItem').length,1)
assert.equal(q('.sports.runs .sportTotal').textContent,'12 min')
w.selectSpan(7);sel=q('#statLog select');sel.value='weight';sel.dispatchEvent(new w.Event('change'))
all('.logItem button').at(-1).click()
assert(q('.blankPlot'))
console.log('PASS day counts, date spacing, delta, bounds, details, editing, filters, empty plots')
w.close()
