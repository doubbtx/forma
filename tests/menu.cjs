const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/web/',runScripts:'dangerously',pretendToBeVisual:true}).window
const get=q=>w.document.querySelector(q),modal=get('dialog')
modal.showModal=()=>modal.open=true
modal.close=()=>modal.open=false
w.scrollTo=()=>{};w.lucide={createIcons(){}}
w.eval(fs.readFileSync('app.js','utf8'))
get('#leaveSetup').click()
w.go(2)
assert.equal(get('#productSource'),null)
assert.equal(w.localFoods('jajka')[0].i,11)
assert.equal(w.menuMatches('drwala z maka').length,5)
assert.equal(w.menuMatches('bigmac')[0].row[1],544)
assert.equal(w.menuMatches('kfc zinger')[0].row[1],445)
for(const name of ["Burger King","Subway","Pizza Hut","Żabka"])assert(w.menuMatches(name).length>0,name)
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
assert.deepEqual(Object.values(JSON.parse(w.localStorage.forma).food).flat()[0].slice(1,5),[462,19.5,26.5,35.5])
const sample={code:'3017620422003',product_name:'Test',quantity:'200 g',nutriments:{'energy-kcal_100g':165,proteins_100g:10,fat_100g:5,carbohydrates_100g:20}}
assert.equal(w.onlineFood(sample).pack.size,200)
assert.equal(w.onlineFood({...sample,nutriments:{}}),null)
const popular=w.onlineFood({...sample,product_name:'Skyr 200 g',brands:'Milbona',unique_scans_n:200})
const other=w.onlineFood({...sample,code:'4006381333931',product_name:'SKYR 400g',brands:'milbona',quantity:'400 g'})
const warning=w.onlineFood({...sample,code:'5900197031755',product_name:'Skyr',brands:'Milbona',data_quality_errors_tags:['en:nutrition-error'],unique_scans_n:9999})
const strawberry=w.onlineFood({...sample,code:'5900168531567',product_name:'Skyr truskawka',brands:'Milbona'})
const ranked=w.rankedFoods([other,warning,strawberry,popular,popular],'skyr')
assert.equal(ranked.length,2)
assert.equal(ranked[0].code,popular.code)
assert.equal(ranked[0].variants.length,2)
assert.equal(ranked[0].variants[0].pack.size,400)
assert.equal(ranked[0].variants[1].warning,true)
assert.equal(w.rankedFoods([popular,strawberry],'skyr truskawka')[0].code,strawberry.code)
async function test(){
 const f=get('#foodSearch')
 f.querySelector('input').value='kfc zinger'
 f.querySelector('input').oninput()
 w.fetch=async()=>{throw Error()}
 await f.onsubmit({preventDefault(){}})
 assert(get('#onlineMenu').textContent.includes('nie odpowiada'))
 assert(get('#localMenu button').textContent.includes('Zinger'))
 w.fetch=async url=>({ok:url.includes('search.openfoodfacts.org'),json:async()=>({hits:[sample]})})
 get('#onlineMenu').scrollIntoView=()=>{}
 await f.onsubmit({preventDefault(){}})
 const input=f.querySelector('input')
 let resolveOld,calls=0
 w.fetch=async()=>{calls++;return new Promise(resolve=>{resolveOld=resolve})}
 input.value='stare';input.oninput()
 const obsolete=f.onsubmit({preventDefault(){}})
 w.fetch=async()=>{calls++;return {ok:true,json:async()=>({hits:[{...sample,product_name:'Nowszy'}]})}}
 for(const q of ['no','now','nowszy']){input.value=q;input.oninput()}
 await new Promise(resolve=>setTimeout(resolve,750))
 assert.equal(calls,2)
 resolveOld({ok:true,json:async()=>({hits:[sample]})})
 await obsolete
 assert(get('#onlineMenu').textContent.includes('Nowszy'))
 get('#onlineMenu button').click()
 get('#portionForm').requestSubmit()
 assert.equal(Object.values(JSON.parse(w.localStorage.forma).food).flat()[1][1],330)
 const search=get('#foodSearch input')
 search.value='Nowszy';search.oninput()
 assert.equal(w.document.querySelectorAll('#personalFoods .menuResult').length,1)
 assert.equal(w.document.querySelectorAll('#onlineMenu .menuResult').length,0)
 get('#personalFoods button').click()
 get('[data-fraction="0.5"]').click()
 assert.equal(+get('#lookup [name=grams]').value,100)
 console.log('Menu, fractions, online search fallback, package size and offline handling OK')
}
test().finally(()=>w.close())
