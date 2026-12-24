const assert=require('node:assert/strict'),fs=require('fs'),{JSDOM}=require('jsdom')
const app=fs.readFileSync('app.js','utf8')
function start(data){
 const w=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously'}).window
 w.localStorage.forma=JSON.stringify(data)
 w.localStorage.formaCheckDate=new Date().toLocaleDateString('sv-SE')
 w.lucide={createIcons(){}}
 w.scrollTo=()=>{}
 w.document.querySelector('dialog').showModal=()=>{}
 w.eval(app+';window.catalog={products,startSaved,all:[...breakfasts,...recipes,...evening,...snacks],eligibleMeal,nutrients}')
 return w
}
const entry=['Produkt testowy',100,10,4,6,{product:70,items:[[70,100]]}]
let db={setupPending:false,splitV1:true,plan:[],weights:{},sessions:[],savedFoods:[{code:'123',row:entry.slice(0,5),pack:{size:100,unit:'ml'}}],starFoods:[70],recentFoods:[70],lastGrams:{70:120},unitWeights:{'70-plaster':15},pantry:{70:true,1:true},food:{'1.01.2026':[entry]},myMeals:[['Test',[[70,50]],'',1]],shoppingMeals:[['Test',[[70,50]]]],bundles:[{rows:[entry]}],veggie:true}
for(let pass=0;pass<2;pass++){
 const w=start(db)
 const {products,startSaved,all,eligibleMeal,nutrients}=w.catalog
 assert.equal(startSaved,120)
 assert.equal(products[120][0],'Produkt testowy')
 assert.equal(w.foodUnit(120),'ml')
 assert.equal(all.length,100)
 assert.equal(new Set(all.map(r=>r[0])).size,100)
 const used=new Set()
 for(const r of all){
  const [,items,steps]=r
  assert(steps.length>20)
  for(const [i,g] of items){assert(i<120&&g>0);used.add(i)}
  assert(nutrients(items).every(v=>Number.isFinite(v)&&v>=0))
  if(items.some(([i])=>[110,111,112,113].includes(i)))assert(!eligibleMeal(r))
 }
 for(let i=70;i<120;i++)assert(used.has(i),products[i][0])
 db=JSON.parse(w.localStorage.forma)
 assert.deepEqual(db.pantry,{1:true,120:true})
 assert.deepEqual(db.starFoods,[120])
 assert.deepEqual(db.recentFoods,[120])
 assert.equal(db.myMeals[0][1][0][0],120)
 assert.equal(db.shoppingMeals[0][1][0][0],120)
 assert.equal(db.bundles[0].rows[0][5].product,120)
 assert.equal(db.food['1.01.2026'][0][5].items[0][0],120)
 assert.equal(db.unitWeights['120-plaster'],15)
 assert.equal(db.lastGrams[120],120)
 w.close()
}
console.log('120 ingredients, 100 recipes and saved product references OK')
