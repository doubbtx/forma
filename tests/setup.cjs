const {JSDOM}=require('jsdom'),assert=require('assert'),fs=require('fs')
function env(state){
const {window:w}=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.invalid/',runScripts:'dangerously'})
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false}
w.scrollTo=()=>{};w.lucide={createIcons(){}}
if(state)w.localStorage.forma=state
w.eval(fs.readFileSync('app.js','utf8'))
return w}
let w=env(),d=w.document
let f=()=>d.querySelector('#welcomeForm')
function set(k,v){let x=f().elements[k];x.value=v;x.dispatchEvent(new w.Event('change'))}
function next(){assert(f().checkValidity());f().requestSubmit()}
assert(f());set('gear','2');next()
let day=(new Date().getDay()+6)%7
for(let [i,x] of [...f().elements.week].entries())x.checked=i===day
f().elements.running[day].checked=true;next();assert(d.querySelector('#setupError').textContent);f().elements.running[day].checked=false
next()
set('act',2);assert(d.querySelector('.activityHint').textContent.includes('1,55'));set('act',0)
set('age',29);set('kg',80);set('cm',180);set('sex','1');set('exclude','ryby, mleko')
next();d.querySelector('#backStep').click();assert.equal(f().elements.kg.value,'80');next();next()
let state=()=>JSON.parse(w.localStorage.forma)
assert.equal(state().goal,2142)
assert.deepEqual(state().avoid,['ryby','mleko']);assert.equal(state().plan[0].d,day)
assert(!d.body.textContent.includes('Rozgrzewka zrobiona'))
function click(t){let x=[...d.querySelectorAll('button')].find(x=>x.textContent.includes(t));assert(x,t);x.click()}
click('Zacznij trening')
assert(state().warmup.preparing)
w=env(w.localStorage.forma);d=w.document;assert(!f());click('Rozgrzewka zrobiona');click('Seria 1 zrobiona')
assert.equal(state().sessions[0][1],1)
console.log("wizard, saved plan, energy, refresh, set OK")
let saved=w.localStorage.forma
w=env(saved);d=w.document
assert(!f());assert.deepEqual(state(),JSON.parse(saved))
click("Ustawienia");next();next();next();next();assert.deepEqual(state().plan,JSON.parse(saved).plan);assert.deepEqual(state().sessions,JSON.parse(saved).sessions)
w=env('{}');d=w.document;assert(f());set('mode','split');next();next();set('method','manual');set('manual',2400);next();next();assert.equal(state().goal,2400);assert.equal(state().plan.length,16)
w=env();d=w.document;click('Pomiń i użyj');w=env(w.localStorage.forma);d=w.document;assert(!f())
console.log('Existing data, manual goal, template and skip OK')
process.exit(0)

{
 const win=env(),doc=win.document
 doc.querySelector('#leaveSetup').click()
 win.calculator()
 const form=doc.querySelector('#calc')
 for(const [key,value] of Object.entries({age:29,sex:1,cm:180,kg:80,target:2,act:2}))form.elements[key].value=value
 form.elements.act.dispatchEvent(new win.Event('change'))
 assert(doc.querySelector('.activityHint').textContent.includes('Umiarkowana'))
 form.requestSubmit()
 assert(doc.querySelector('#estimate').textContent.includes('2767 kcal'))
 assert(doc.querySelector('#estimate').textContent.includes('2961 kcal'))
}
