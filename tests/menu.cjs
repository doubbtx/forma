const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/web/',runScripts:'dangerously',pretendToBeVisual:true}).window
const get=q=>w.document.querySelector(q),modal=get('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
w.eval(fs.readFileSync('app.js','utf8'))
get('#leaveSetup').click()
w.go(2)
assert.equal(w.menuMatches('drwala z maka').length,5)
assert.equal(w.menuMatches('bigmac')[0].row[1],544)
assert.equal(w.menuMatches('kfc zinger')[0].row[1],445)
for(const {row} of w.menuMatches('')){
 assert.equal(row.length,5)
 assert(row.slice(1).every(v=>Number.isFinite(v)&&v>=0))
}
get('#foodSearch input').value='drwal'
get('#foodSearch input').oninput()
get('#localMenu button').click()
get('[data-count="0.5"]').click()
assert.equal(get('#menuServing [aria-pressed=true]').dataset.count,'0.5')
get('#menuServing').requestSubmit()
assert.deepEqual(Object.values(JSON.parse(w.localStorage.forma).food).flat()[0].slice(1),[462,19.5,26.5,35.5])
const sample={code:'3017620422003',product_name:'Test',quantity:'200 g',nutriments:{'energy-kcal_100g':165,proteins_100g:10,fat_100g:5,carbohydrates_100g:20}}
assert.equal(w.onlineFood(sample).pack.size,200)
assert.equal(w.onlineFood({...sample,nutriments:{}}),null)
async function test(){
 const f=get('#foodSearch')
 f.querySelector('input').value='pierogi'
 w.fetch=async()=>{throw Error()}
 await f.onsubmit({preventDefault(){}})
 assert(get('#onlineMenu').textContent.includes('nie odpowiada'))
 assert(get('#localMenu button'))
 w.fetch=async url=>({ok:url.includes('search.openfoodfacts.org'),json:async()=>({hits:[sample]})})
 get('#onlineMenu').scrollIntoView=()=>{}
 await f.onsubmit({preventDefault(){}})
 get('#onlineMenu button').click()
 get('#portionForm').requestSubmit()
 assert.equal(Object.values(JSON.parse(w.localStorage.forma).food).flat()[1][1],330)
 console.log('Menu, fractions, online search fallback, package size and offline handling OK')
}
test().finally(()=>w.close())
