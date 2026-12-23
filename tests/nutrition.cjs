const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/web/',runScripts:'dangerously',pretendToBeVisual:true}).window
const get=q=>w.document.querySelector(q),modal=get('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
w.eval(fs.readFileSync('app.js','utf8'))
get('#leaveSetup').click()
w.go(2)
const row=['Jogurt 180 g',120,12,4,9,{baseName:'Jogurt',grams:180,unit:'g'}]
w.add(row,0,0)
assert.equal(get('.mealGroup .foodEntry span').firstChild.textContent,row[0])
w.findProduct('')
assert.equal(+get('#lookup [name=grams]').value,180)
get('.mealGroup .foodEntry').click()
const form=get('#editFood')
form.elements.qty.value=90
form.elements.qty.oninput()
form.elements.slot.value=2
form.querySelector('button.on').click()
const entry=w.frequentFoods()[0].x
assert.deepEqual(Array.from(entry.slice(0,5)),['Jogurt 90 g',60,6,2,4.5])
assert.equal(entry[5].slot,2)
w.repeatFood(0)
assert.equal(w.frequentFoods()[0].count,2)
w.bundleBox()
get('#bundleEdit [name=title]').value='Mój zestaw'
get('#bundleEdit [type=checkbox]').click()
get('#bundleEdit button').click()
get('dialog details button.on').click()
assert.equal(w.frequentFoods()[0].count,3)
w.dinnerBox()
get('[data-evening]').click()
get('#lunchEdit [type=submit]').click()
assert.equal(w.frequentFoods()[1].x[5].slot,2)
w.close()
console.log('Dziennik, edycja gramatury, zestawy i kolacje OK')
