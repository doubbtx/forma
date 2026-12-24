const data=`Wyciskanie sztangi na ławce|Sztanga|1|Oprzyj stopy o podłoże i ściągnij łopatki. Opuść sztangę do środka klatki, trzymając nadgarstki nad łokciami. Wyciśnij w górę bez odbijania. Użyj asekuracji.
Pompki klasyczne|Bez sprzętu|0|Ustaw dłonie nieco szerzej niż barki. Napnij brzuch i pośladki. Opuść całe ciało w jednej linii, prowadząc łokcie ukośnie w tył. Odepchnij się od podłoża.
Wyciskanie hantli na skosie|Hantle|1|Ustaw ławkę pod kątem około 30°. Oprzyj plecy, opuść hantle po bokach górnej części klatki i wyciśnij nad barki.
Rozpiętki z hantlami|Hantle|1|Leżąc na ławce, trzymaj hantle nad klatką. Z lekko ugiętymi łokciami otwórz ramiona do linii tułowia. Wróć po tym samym łuku.
Krzyżowanie linek wyciągu|Wyciąg|1|Złap górne uchwyty i zrób krok w przód. Lekko pochyl tułów. Zbliż dłonie przed sobą, utrzymując lekko ugięte łokcie. Powoli rozłóż ramiona.
Dipy na poręczach|Poręcze|2|Podeprzyj się na poręczach, opuść barki i pochyl się lekko. Ugnij łokcie do komfortowej głębokości, następnie wypchnij ciało w górę.
Wyciskanie hantli na ławce|Hantle|0|Połóż się stabilnie, stopy oprzyj na ziemi. Opuść hantle do boków klatki, zachowując pionowe przedramiona. Wyciśnij je nad barki.
Rozpiętki na maszynie|Maszyna|0|Ustaw siedzisko tak, by ramiona znalazły się na wysokości klatki. Oprzyj plecy, zbliż ramiona przed sobą i powoli wróć.
Pompki z rękami na ławce|Ławka|0|Oprzyj dłonie na stabilnej ławce. Utrzymaj ciało w linii i zbliż klatkę do krawędzi. Wyprostuj ręce.
Podciąganie nachwytem|Drążek|2|Chwyć drążek nieco szerzej niż barki. Opuść łopatki i przyciągnij łokcie do boków. Unieś brodę nad drążek bez bujania i powoli się opuść.
Wiosłowanie jednorącz|Hantle|0|Oprzyj kolano i dłoń na ławce. Trzymaj proste plecy. Przyciągnij hantel do biodra bez skręcania tułowia i powoli opuść. Zmień stronę.
Ściąganie drążka do klatki|Wyciąg|0|Zablokuj uda pod poduszkami. Chwyć drążek szeroko i ściągnij go do górnej części klatki, kierując łokcie w dół. Powoli oddaj ciężar.
Przysiad ze sztangą|Sztanga|1|Ułóż sztangę na mięśniach górnej części pleców. Napnij brzuch. Ugnij biodra i kolana, prowadząc kolana w kierunku palców. Wstań, dociskając całe stopy.
Wykroki z hantlami|Hantle|1|Trzymaj hantle wzdłuż ciała. Zrób krok do przodu, zbliż tylne kolano do podłoża i odepchnij się przednią stopą. Zmień nogę.
Wypychanie na suwnicy|Maszyna|0|Oprzyj biodra o siedzisko. Uginaj kolana w kierunku palców, tylko dopóki miednica pozostaje stabilna. Wypchnij platformę bez przeprostu kolan.
Wyciskanie hantli siedząc|Hantle|1|Oprzyj plecy i ustaw hantle na wysokości uszu. Wyciśnij ciężar nad głowę bez wyginania lędźwi. Opuść powoli.
Unoszenie hantli bokiem|Hantle|0|Lekko ugnij łokcie. Unieś ręce na boki do wysokości barków bez kołysania ciałem. Powoli opuść.
Unoszenie hantli w przód|Hantle|0|Trzymaj hantle przed udami. Unieś jedną rękę do poziomu barku, opuść i powtórz drugą ręką. Nie odchylaj pleców.
Uginanie ramion z hantlami|Hantle|0|Trzymaj łokcie blisko boków. Zginaj ręce, obracając dłonie ku barkom. Powoli opuść ciężar bez bujania.
Uginanie młotkowe|Hantle|0|Skieruj dłonie do siebie. Ugnij łokcie bez przesuwania ramion i opuść hantle w kontrolowany sposób.
Pompki tyłem|Ławka|1|Oprzyj dłonie na krawędzi stabilnej ławki. Prowadź biodra blisko niej, lekko ugnij łokcie i wyprostuj ręce. Przerwij w razie dyskomfortu barków.
Spięcia brzucha|Bez sprzętu|0|Połóż się na plecach i zegnij kolana. Z wydechem unieś łopatki, zbliżając żebra do miednicy. Powoli opuść bez ciągnięcia za szyję.
Deska|Bez sprzętu|0|Oprzyj przedramiona pod barkami i palce stóp na podłodze. Napnij brzuch i pośladki, utrzymuj prostą linię ciała i oddychaj równomiernie.
Odwrotne spięcia brzucha|Bez sprzętu|1|Połóż się na plecach, unieś ugięte nogi. Podwiń miednicę, delikatnie odrywając biodra od podłoża. Powoli wróć bez zamachu.`.split('\n').map(x=>x.split('|'))
const groups=['Wszystkie','Klatka piersiowa','Plecy','Nogi','Barki','Ramiona','Brzuch'],days=['Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota','Niedziela'],icon=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),group=i=>i>=60?[5,5,5,1,1,1,1,2,2,3,3,3,4,4,4,6,6][i-60]:i>=27?[3,2,3,3,3,2,5,5,2,3,4,6,4,3,4,5,1,1,2,2,2,3,3,3,4,2,5,5,5,6,6,6,6][i-27]:i>=24?(i===26?2:3):i<9?1:2+Math.floor((i-9)/3),db={likes:[],plan:[],food:{},goal:2000,...JSON.parse(localStorage.forma||"{}")},save=()=>localStorage.forma=JSON.stringify(db),unit=i=>i===22?'sek.':'powt.',esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;'),options=d=>days.map((x,j)=>`<option value="${j}" ${j===d?'selected':''}>${x}</option>`).join('')
let newerTab=false,page=5,g=1,q='',day=(new Date().getDay()+6)%7,timer
function msg(t){toast.innerText=t;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2400)}
function go(n){foodView=0;mealSlot=undefined;if(n!==5)pauseCardio();cardioPreview=false;selectedPart='';page=n;q='';g=n===3?0:1;render();scrollTo(0,0)}
function render(){
tabs.innerHTML=[[5,'Dzisiaj','sun'],[0,'Atlas','dumbbell'],[1,'Mój plan','calendar-days'],[6,'Dodaj','plus'],[2,'Odżywianie','apple'],[4,'Postępy','chart-no-axes-combined']].map(([id,title,symbol])=>`<button aria-label="${title}" class="${id===6?'quickPlus':id===0?(page===0?'atlasTab active':'atlasTab'):page===id?'active':''}" onclick="${id===6?'quickAdd()':'go('+id+')'}">${icon(symbol)}${title}</button>`).join('')
fav.innerHTML=icon('heart');fav.classList.toggle('liked',page===3)
if(db.flexKcal&&db.dailyGoals[today()]!==dailyEnergy().goal){snapshotEnergy();save()}
if(page===5){if(app.dataset)app.dataset.workDate=today();dayScreen();homePanels();tickBreak()}else if(page===4)stats();else if(page===1)plan();else if(page===2)food();else{
app.innerHTML=`<div class="top line"><div><h1>${page?'Ulubione':'Atlas'} <span>ćwiczeń${page?'':' '}</span></h1><p>Wybierz partię mięśniową i dodaj ćwiczenia do swojego planu.</p></div><label>${icon('search')}<input type=search placeholder="Szukaj ćwiczenia..." oninput="q=this.value;selectedPart='';g=0;list()"></label></div><div class="row filters" id=filters></div><div id=results></div><footer>Zdjęcia ćwiczeń · <a href="https://github.com/yuhonas/free-exercise-db">Free Exercise DB</a></footer>`.replace('Ulubione <span>ćwiczeń','Ulubione <span>ćwiczenia');list()}
icons()}
function muscleArt(j){
const fill=k=>k===j?'#c2f957':'#868b93'
const half=`<path fill="#626870" d="M32 6L23 10 13 13 8 25 4 41 10 43 18 29 21 41 32 48Z"/>
<path fill="${fill(4)}" d="M20 12Q10 10 9 23Q15 23 19 19Z"/>
<path fill="${fill(5)}" d="M9 24Q13 24 17 21L15 30 9 35 6 34Z M6 35L10 36 6 46 2 45Z"/>
${j===2?'<path fill="#c2f957" d="M31 4L20 12 30 24Z M19 15L30 26 30 42 23 35 18 22Z"/>':`<path fill="${fill(1)}" d="M31 14Q23 11 20 14L18 21Q22 26 31 23Z"/>
<path fill="${fill(6)}" d="M31 25L25 26 25 30 31 30Z M31 31H25V35H31Z M31 36H26L28 42H31Z"/>
<path fill="#636970" d="M19 24L24 27 25 40 22 37Z"/>`}
<path fill="${fill(3)}" d="M21 39L31 46 29 63 24 67 19 53Z M23 68L29 66 27 84 23 87 20 74Z"/>`
return `<svg class=anatomy aria-hidden=true viewBox="${j===3?'4 35 56 56':'0 0 64 46'}" fill="none" stroke="#181b1e" stroke-width=".8" stroke-linejoin="round"><path fill="#898f97" d="M27 0H37L36 6 45 11 32 13 19 11 28 6Z"/>${half}<g transform="translate(64 0) scale(-1 1)">${half}</g></svg>`}
const parts=[{},{
'Góra klatki':[2,63,64],'Klatka na płasko':[0,1,3,6,7,43,44],'Dół klatki':[4,5,8,65,66]
},{'Najszersze grzbietu':[9,10,11,45,47],'Góra i środek pleców':[28,32,35,46,52],'Prostowniki grzbietu':[26,67,68]},
{'Przód ud':[12,13,14,24,29,40,48,49],'Tył ud':[27,30,69],'Pośladki':[13,25,27,36,48,49,50],'Łydki':[31,70,71]},
{'Przód barków':[15,17,37,41,51],'Bok barków':[16,72,73],'Tył barków':[32,39,74]},
{'Biceps':[18,19,34,53],'Triceps':[20,33,42,54,55],'Przedramiona':[60,61,62]},
{'Prosty brzucha':[21,23,38,56],'Skośne brzucha':[57,75,76],'Stabilizacja tułowia':[22,58,59]}]
let selectedPart=''
const tagsFor=i=>parts.flatMap(p=>Object.keys(p).filter(k=>p[k].includes(i)))
function partBar(){
if(!g)return ''
let labels=['',...Object.keys(parts[g])]
return `<div class=parts aria-label="Wybór mięśni">${labels.map((n,k)=>`<button aria-pressed="${selectedPart===n}" onclick="selectedPart=Object.keys(parts[g])[${k-1}]||'';list()">${n||'Cała partia'}</button>`).join('')}</div>`}
function list(){
filters.innerHTML=groups.map((x,j)=>`<button class="${g===j?'on':''}" aria-label="${x}" aria-pressed="${g===j}" onclick="selectedPart='';g=${j};list()">${j?muscleArt(j):icon('layout-grid')}<span>${j===1?'Klatka':x}</span></button>`).join('')
let arr=data.map((_,i)=>i).filter(i=>(!page||db.likes.includes(i))&&(!g||(selectedPart?parts[g][selectedPart].includes(i):Object.values(parts[g]).some(ids=>ids.includes(i))))&&norm([...data[i].slice(0,2),...tagsFor(i),groups[group(i)]].join(' ')).includes(norm(q.trim())))
results.innerHTML=`${partBar()}<h2>${selectedPart||(g?groups[g]:'Wszystkie ćwiczenia')} <span class=count>${arr.length}</span></h2><div class=grid>${arr.map(i=>{let [n,e,l]=data[i];return `<article onclick="detail(${i})"><div class=photo><img alt="${n}" src="${i}-0.jpg"></div><div class=badge><b aria-hidden=true class="level level${l}"><i></i><i></i><i></i></b>${['Łatwe','Średnie','Trudne'][l]}</div><button aria-label="Ulubione: ${n}" class="round heart ${db.likes.includes(i)?'liked':''}" onclick="event.stopPropagation();like(${i})">${icon('heart')}</button><div class=pad><button class=title>${n}</button><div class=line><div class="row meta">${icon('dumbbell')}${e}</div><button aria-label="Dodaj do planu: ${n}" class=on onclick="event.stopPropagation();detail(${i})">${icon('plus')}</button></div></div></article>`}).join('')||'<p>Brak ćwiczeń. Zmień filtr lub dodaj ćwiczenie serduszkiem.</p>'}</div>`;icons()}
function like(i){db.likes=db.likes.includes(i)?db.likes.filter(x=>x!==i):[...db.likes,i];save();list()}
function detail(i,k=-1){
let a=db.plan[k]||{d:day,s:3,r:i===22?30:10}
modal.innerHTML=`<button class="round close" aria-label="Zamknij" onclick="modal.close()">${icon('x')}</button><h2>${data[i][0]}</h2><div class=steps><img src="${i}-0.jpg" alt="Start"><img src="${i}-1.jpg" alt="Ruch"></div><p>${data[i][3]}</p>${coach(i)}<h3>${k<0?'Dodaj do planu':'Edytuj ćwiczenie'}</h3><form id=editor class=fields><label>Dzień<select name=d>${options(a.d)}</select></label><label>Serie<input name=s type=number min=1 max=100 required value=${a.s}></label><label>${unit(i)}<input name=r type=number min=1 max=3600 required value=${a.r}></label><button class=on>Zapisz w planie</button></form>`
editor.onsubmit=e=>{e.preventDefault();let f=e.target.elements;day=+f.d.value;db.plan[k<0?db.plan.length:k]={i,d:day,s:+f.s.value,r:+f.r.value};save();modal.close();if(page===1)render();msg('Zapisano • '+days[day])};icons();modal.showModal();modal.scrollTop=0}
function basePlan(){app.innerHTML=`<div class="line top"><h1>Mój <span>plan</span></h1><div class="row actions"><button onclick="wizard()">${icon('sparkles')} Generuj plan</button><button class=on onclick="go(0)">${icon('plus')} Dodaj ćwiczenie</button></div></div><div class="row filters">${days.map((d,j)=>`<button onclick="day=${j};render()" class="${day===j?'on':''}">${d} (${db.plan.filter(a=>a.d===j).length})</button>`).join('')}</div>`+(db.plan.map(({i,d,s,r},k)=>d!==day?'':`<div class="box line exercise"><img alt="" src="${i}-0.jpg"><h3>${data[i][0]}<br><small>${s} × ${r} ${unit(i)}</small></h3><button onclick="detail(${i},${k})" aria-label="Edytuj ćwiczenie">${icon("pencil")}<span>Edytuj</span></button><button aria-label="Usuń" onclick="db.plan.splice(${k},1);save();render()">${icon('trash-2')}</button><details class=how><summary>Jak wykonać ćwiczenie?</summary><div class=steps><img alt="Początek ruchu" src="${i}-0.jpg"><img alt="Druga faza ruchu" src="${i}-1.jpg"></div><p>${data[i][3]}</p>${coach(i)}</details></div>`).join('')||'<p>Brak ćwiczeń siłowych na ten dzień.</p>')}
data.push(['Przysiad bez obciążenia','Bez sprzętu',0,'Rozstaw stopy na szerokość barków. Cofnij biodra, ugnij kolana w kierunku palców i wstań, dociskając całe stopy.'],['Most biodrowy','Bez sprzętu',0,'Leżąc na plecach, ugnij kolana. Napnij pośladki i unieś biodra do linii barki–kolana. Powoli opuść.'],['Superman','Bez sprzętu',0,'Połóż się na brzuchu, wzrok skieruj w dół. Unieś lekko ręce i nogi bez mocnego wyginania pleców. Powoli opuść.'])
db.sessions??=[]
db.weights??={}
const today=()=>new Date().toLocaleDateString('sv-SE'),round=Math.round,field=(n,t,v='',min=0,max=9999,step=1)=>`<label>${t}<input required type=number name="${n}" value="${v}" min="${min}" max="${max}" step="${step}"></label>`,
selectBox=(n,t,arr,v=0)=>`<label>${t}<select name="${n}">${arr.map((x,i)=>`<option value="${i}" ${i==v?'selected':''}>${x}</option>`).join('')}</select></label>`,
popup=(title,body)=>{modal.innerHTML=`<button class="round close" aria-label="Zamknij" onclick="modal.close()">×</button><h2>${title}</h2>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0},
aims=['Sylwetka i mięśnie','Siła','Wytrzymałość','Ogólna sprawność'],rest=['90–120 s','2–3 min','45–75 s','60–90 s']
let draft,prefs
function plan(){
if(db.cardioMode){app.innerHTML='<div class="top line"><h1>Mój <span>plan</span></h1></div>'+cardioIntro();return}
basePlan();weekHeader()
app.querySelector('.top .actions').insertAdjacentHTML('beforeend','<button onclick="previewCardio()">Cardio w rytmie</button>')
if(day===weekday())app.querySelector('.top').insertAdjacentHTML('afterend','<button class="on launchToday" onclick="go(5)">Dzisiaj · '+(workoutFor()?'Otwórz trening':'Przejdź do treningu')+'</button>')
if(!db.personal&&db.runDays?.includes(day))app.querySelector('.filters').insertAdjacentHTML('afterend','<p>Opcjonalny spokojny bieg · 15–25 min. Możesz go zapisać w zakładce Dzisiaj.</p>')
if(db.tip&&!db.personal)app.querySelector('.filters').insertAdjacentHTML('afterend',`<p>${db.tip}</p>`)
if(db.plan.some(x=>x.d===day))app.insertAdjacentHTML('beforeend','<button class=on onclick="record()">Zapisz wykonany trening</button>')
}
function wizard(){
let p=prefs||db.prefs||{days:[0,2,4]}
popup('Generator planu',`<form class=fields id=setup>
${selectBox('aim','Co chcesz poprawić?',aims,p.aim)}
${selectBox('level','Doświadczenie',['Początek','Trenuję regularnie'],p.level)}
${selectBox('gear','Dostępny sprzęt',['Siłownia','Tylko hantle','Bez sprzętu'],p.gear)}
${selectBox('length','Czas na trening',['Ok. 25 min','Ok. 45 min'],p.length??1)}
<div class=wide>Wybierz 1–4 dni w tygodniu</div><div class="wide checks">${days.map((x,i)=>`<label><input type=checkbox name=week value="${i}" ${p.days.includes(i)?'checked':''}>${x}</label>`).join('')}</div>
<small class=wide id=warning>Przy 2–3 treningach zostaw dzień odpoczynku pomiędzy nimi.</small><button class=on>Pokaż propozycję</button></form>`)
setup.onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),ds=f.getAll('week').map(Number)
if(!ds.length||ds.length>4){document.getElementById('warning').innerText='Zaznacz od 1 do 4 dni.';return}
prefs={...Object.fromEntries(f),days:ds};previewPlan()}
}
function build(p){
let a=+p.aim,l=+p.level,g=+p.gear,long=+p.length,ds=p.days
let upper=[[l?0:6,10,15,11,18,16],[1,10,15,19,16,17],[1,26,22,23]][g],lower=[[l?12:14,25,13,22,23],[13,25,24,22,23],[24,25,21,22,23]][g]
if(ds.length===3&&ds[0]===0&&ds[2]===6)ds=ds[1]===5?[5,6,0]:[6,0,ds[1]]
let split=ds.length===4||ds.some((d,i)=>ds.includes((d+1)%7))
return ds.flatMap((d,j)=>{
let u=upper.slice(),b=lower.slice()
if(j%2&&g===0&&!split){u[0]=1;u[1]=11;b[0]=13;b[2]=14}
let pool=split?(j%2?b:u):[b[0],u[0],u[1],b[1],g===2?23:u[2],22]
if(a===0&&!split)pool.unshift(...pool.splice(1,2))
if(a===2)pool.splice(3,0,22)
if(a===3)pool.splice(2,0,23)

if(!split&&g===2&&j%2)pool=[25,1,26,24,22,21]
return [...new Set(pool)].slice(0,long?6:4).map((i,k)=>({i,d,s:(!long||!l)?2:a===1&&k<2?4:3,r:i===22?(l?40:20):[l?12:8,[0,6,10,11,12,14,15].includes(i)?6:8,l?16:12,10][a]}))
})}
function previewPlan(){
draft=build(prefs)
popup('Twój tydzień',`<strong>${aims[prefs.aim]} · przerwy ${rest[prefs.aim]}</strong><p>Zacznij od 5 minut rozgrzewki. Dobierz obciążenie z zapasem 2–3 powtórzeń. Jeśli technika się pogarsza, skróć serię.</p>${prefs.days.map(d=>`<h3>${days[d]}</h3><p>${draft.filter(x=>x.d===d).map(x=>data[x.i][0]+' · '+x.s+' × '+x.r+' '+unit(x.i)).join('<br>')}</p>`).join('')}<div class="row actions"><button onclick="wizard()">Zmień wybór</button><button class=on onclick="acceptPlan(false)">Dodaj do własnego planu</button>${(db.personal?db.otherPlan:db.plan).length?'<button onclick="acceptPlan(true)">Zastąp cały tydzień</button>':''}</div>`)}
function acceptPlan(replace){
if(replace&&!confirm('Usunąć dotychczasowy plan i zastąpić go nowym?'))return
if(db.personal)swapPlan()
db.plan=replace?draft:db.plan.concat(draft);db.prefs=prefs;db.tip=aims[prefs.aim]+' · Sugerowane przerwy '+rest[prefs.aim];day=prefs.days[0];save();modal.close();render()}
function dayChoice(){
 return db.dayChoice?.date===today()?db.dayChoice:null
}
function cardioNow(){
 const c=dayChoice()
 if(c?.kind==='logged'&&!db.sessions.some(([d,,w])=>d===today()&&w?.manual))return db.cardioMode
 return c?c.kind==='cardio':db.cardioMode
}
function gymDays(){
 return days.flatMap((name,d)=>{
  const items=db.plan.filter(x=>x.d===d)
  const focus=[...new Set(items.map(x=>group(x.i)===5?tagsFor(x.i)[0]:groups[group(x.i)]))]
  return items.length?[{d,label:name+' · '+focus.join(' + ')}]:[]
 })
}
function activityPicker(){
 pauseCardio()
 if(page===5)render()
 const choices=gymDays(),active=workoutFor(),manual=db.sessions.findIndex(([d,,w])=>d===today()&&w?.manual)
 const selected=dayChoice()?.d??weekday()
 popup('Zmień aktywność',`<div class=fitStack>
 <small>Zmiana na dziś nie przesuwa tygodniowego planu i nie usuwa zapisanych wyników.</small>
 ${choices.length?`<label class=fitStack>Siłownia · wybierz zestaw<select id=gymChoice onchange="document.getElementById('gymFocus').textContent=this.selectedOptions[0].dataset.focus">${choices.map(({d,label})=>`<option value="${d}" data-focus="${label}" ${d===selected?'selected':''}>${days[d]}</option>`).join('')}</select><span id=gymFocus>${(choices.find(x=>x.d===selected)||choices[0]).label}</span></label>
 <button class=on onclick="record(+document.getElementById('gymChoice').value)">Zapisz wykonany trening</button>
 <small>Możesz zmienić datę, ćwiczenia i serie przed zapisaniem.</small>`:''}
 ${manual>=0?`<button onclick="editSession(${manual})">Popraw dzisiejszy wpis</button>`:''}
 ${active?'<button onclick="chooseToday(\'gym\')">Otwórz rozpoczętą siłownię</button>':choices.length?'<button onclick="chooseToday(\'gym\',+document.getElementById(\'gymChoice\').value)">Ćwicz teraz seriami</button>':'<button onclick="modal.close();go(0)">Dodaj ćwiczenia do planu siłowego</button>'}
 <div class=fitRow><button onclick="chooseToday('cardio')">Cardio w rytmie</button><button onclick="chooseToday('rest')">Odpoczynek</button></div>
 <button onclick="burnEditor({sport:1,min:20})">Zapisz bieg lub inną aktywność</button>
 <button onclick="chooseToday()">Przywróć plan na dziś</button></div>`)
}
function chooseToday(kind,d){
 if(kind)db.dayChoice={date:today(),kind,d}
 else delete db.dayChoice
 save();if(modal.open)modal.close();go(5)
}
function dayScreen(){
 const choice=dayChoice()
 if(cardioNow())cardioToday()
 else if(choice?.kind==='logged'&&db.sessions.some(([d,,w])=>d===today()&&w?.manual))app.innerHTML='<div class="top line"><h1>Dzi<span>siaj</span></h1></div>'
 else if(choice?.kind==='rest')app.innerHTML='<div class="top line"><h1>Dzi<span>siaj</span></h1></div><section class=box><h2>Odpoczynek</h2><p>Jutro wracasz do zwykłego harmonogramu.</p></section>'
 else todayPage()
 const top=app.querySelector('.top')
 if(!top)return
 const manual=db.sessions.map(([date,n,w],id)=>date===today()&&w?.manual?`<div class=fitRow><b>Siłownia ✓ · ${n} serii</b><button onclick="editSession(${id})">Popraw wpis</button></div>`:'').join('')
 const actions=top.querySelector('.actions')||top
 actions.insertAdjacentHTML('beforeend','<button onclick="activityPicker()">Zmień aktywność</button>')
 if(manual)top.insertAdjacentHTML('afterend','<section class="box fitStack">'+manual+'</section>')
}
function editSession(id){
 const [date,n,w]=db.sessions[id]
 if(w?.manual)return record(w.d,id,date)
 popup('Popraw trening',`<form id=sessionEdit class=fitStack>
 <label class=fitStack>Data treningu<input type=date required name=dt value="${date}" max="${today()}"></label>
 ${w?.guided?'<small>Zachowasz wszystkie zapisane serie. Powiązane kalorie popraw osobno w Energii z treningów.</small>':field('sets','Liczba serii',n,1,1000)}
 <button class=on>Zapisz zmiany</button></form>`)
 document.getElementById('sessionEdit').onsubmit=e=>{
  e.preventDefault()
  const f=e.target.elements,dt=f.dt.value
  if(dt!==date&&db.sessions.some(([d])=>d===dt)&&!workoutFor(dt)&&!confirm('Ten dzień ma już trening. Zapisać jako osobny?'))return
  if(w?.guided){
   if(dt!==date&&workoutFor(dt))return alert('Ten dzień ma już trening z seriami. Wybierz inną datę.')
   w.date=dt;w.until=0
  }else db.sessions[id][1]=+f.sets.value
  db.sessions[id][0]=dt
  save();modal.close();render()
 }
}
function removeCardio(date){
 if(!confirm('Usunąć zapis cardio z '+dayKey(date)+'?'))return
 delete db.cardioLog[date];save();render()
}

function record(source=day,index=-1,date=today()){
let xs=index<0?db.plan.filter(x=>x.d===source):db.sessions[index][2].items
popup('Zapisz trening',`<p>Plan na dzień „${days[source]}”. Zaznacz wykonane ćwiczenia i popraw liczbę serii.</p><form id=done>
 <label class=doneDate>Data treningu<input type=date name=date required max="${today()}" value="${date}"></label>
 <div class=doneList>
 ${xs.map((x,j)=>`<div class=doneRow>
 <label><input type=checkbox name=c${j} ${x.done===false?"":"checked"}><span>${data[x.i][0]}</span></label>
 <label>Serie<input type=number min=1 max=100 inputmode=numeric required name=s${j} ${x.done===false?"disabled":""} value=${x.s} aria-label="Serie · ${data[x.i][0]}"></label>
 </div>`).join('')}
 </div><button class=on>Zapisz w postępach</button></form>`)
done.onchange=e=>{
 if(e.target.type==='checkbox')e.target.closest('.doneRow').querySelector('[type=number]').disabled=!e.target.checked
}
done.onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target),dt=f.get('date')
 const items=xs.map(({i,s},j)=>({i,s:f.has('c'+j)?+f.get('s'+j):+s,done:f.has('c'+j)}))
 const sets=items.reduce((sum,x)=>sum+(x.done?x.s:0),0)
 if(!sets)return alert('Wybierz wykonane ćwiczenia.')
 if(db.sessions.some(([d],j)=>d===dt&&j!==index)&&!confirm('Ten dzień ma już wpis siłowy. Zapisać jako osobny trening?'))return
 db.sessions[index<0?db.sessions.length:index]=[dt,sets,{manual:true,d:source,items}]
 if(dt===today()&&!workoutFor()&&index<0)db.dayChoice={date:dt,kind:'logged'}
 save();modal.close();go(4)
}}
let spanDays=30,historyKind='all',historyLimit=10,selectedWeight='',progressRows=[]
const dayNum=d=>Date.parse(d+'T00:00:00Z')/86400000
const shortDay=d=>d.slice(8)+'.'+d.slice(5,7)
const kgText=n=>n.toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})+' kg'
const sessionSum=xs=>xs.reduce((sum,x)=>sum+x.value,0)
function progressData(){
 const end=today()
 let all=[...Object.entries(db.weights).map(([date,value])=>({date,value:+value,kind:'weight'})),...['sessions','runs'].flatMap(kind=>db[kind].map(([date,value],id)=>({date,value:+value,kind,id})))].filter(x=>x.date<=end).sort((a,b)=>a.date.localeCompare(b.date))
 const start=spanDays?shiftDate(end,1-spanDays):[end,...cardioLog().map(([d])=>d),...db.burn.map(x=>x.date),all[0]?.date||end].sort()[0]
 const rows=all.filter(x=>x.date>=start)
 const weights=rows.filter(x=>x.kind==='weight'),gym=rows.filter(x=>x.kind==='sessions'),runs=rows.filter(x=>x.kind==='runs')
 return {start,end,rows,weights,gym,sessions:gym,runs,active:new Set([...cardioLog().map(([date])=>({date})).filter(x=>x.date>=start&&x.date<=end),...gym,...runs,...db.burn.filter(x=>x.date>=start&&x.date<=end)].map(x=>x.date)).size}
}
function selectSpan(n){spanDays=n;selectedWeight='';historyLimit=10;render()}
function weightPlot({weights,start,end}){
 if(!weights.length)return `<div class="blankPlot">${icon('scale')}<h3>Brak pomiarów w tym okresie</h3><small>Dodaj wagę lub wybierz dłuższy okres.</small></div>`
 const values=weights.map(w=>w.value),low=Math.min(...values),high=Math.max(...values)
 const step=Math.max(.5,Math.ceil((high-low)*5)/10)
 const middle=round((low+high)*5)/10,top=middle+step*2
 const duration=dayNum(end)-dayNum(start)
 const points=weights.map(({date,value})=>[duration?(dayNum(date)-dayNum(start))/duration*100:50,(top-value)*25/step])
 let idx=weights.findIndex(x=>x.date===selectedWeight)
 if(idx<0)idx=weights.length-1
 let path=points.map(([x,y])=>x+','+y).join(' ')
 let labels=[...new Set([0,1,2,3,4].map(i=>shiftDate(start,round(duration*i/4))))]
 return `<div class=weightRead><strong id=reading aria-live=polite>${kgText(values[idx])}</strong><small id=readDate>${dayKey(weights[idx].date)}</small></div>
 <div class=timeline>
 ${[0,1,2,3,4].map(i=>`<div class=scaleLine style="top:${i*25}%"><span>${(top-step*i).toFixed(1).replace('.',',')}</span></div>`).join('')}
 <svg aria-hidden=true viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id=limeArea x2="0" y2="1"><stop stop-color="#c2f957" stop-opacity=".28"/><stop offset="1" stop-color="#c2f957" stop-opacity=".01"/></linearGradient></defs>
 <polygon points="${points[0][0]},100 ${path} ${points.at(-1)[0]},100" fill="url(#limeArea)"/>
 <polyline points="${path}" fill="none" stroke="#c2f957" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>
 ${points.map(([x,y],j)=>`<i class="weighPoint ${idx===j?'chosen':''}" style="left:${x}%;top:${y}%"></i>`).join('')}
 <div id=weightTouch></div>
 <div class=axis>${labels.map(d=>`<span>${shortDay(d)}</span>`).join('')}</div></div>
 <div class=plotControls><button aria-label="Poprzedni pomiar" id=previousWeight>‹</button><small>${weights.length===1?'Dodaj kolejny pomiar, aby zobaczyć trend.':'Dotknij wykresu, aby wybrać pomiar.'}</small><button aria-label="Następny pomiar" id=nextWeight>›</button></div>`
}
function linkWeightChart({weights,start,end}){
 if(!weights.length)return
 const track=document.getElementById('weightTouch')
 if(!track)return
 const dots=track.parentElement.querySelectorAll('.weighPoint')
 const prev=document.getElementById('previousWeight'),next=document.getElementById('nextWeight')
 let i=weights.findIndex(x=>x.date===selectedWeight)
 function choose(index){
 i=index;selectedWeight=weights[i].date
 dots.forEach((dot,j)=>dot.classList.toggle('chosen',j===i))
 document.getElementById('reading').textContent=kgText(weights[i].value)
 document.getElementById('readDate').textContent=dayKey(selectedWeight)
 prev.disabled=i===0;next.disabled=i===weights.length-1
 }
 choose(i<0?weights.length-1:i)
 prev.onclick=()=>choose(i-1);next.onclick=()=>choose(i+1)
 function point(e){
 const rect=track.getBoundingClientRect()
 const t=dayNum(start)+(e.clientX-rect.left)/rect.width*(dayNum(end)-dayNum(start))
 choose(weights.reduce((best,w,j)=>Math.abs(dayNum(w.date)-t)<Math.abs(dayNum(weights[best].date)-t)?j:best,0))
 }
 track.onpointerdown=e=>{track.setPointerCapture?.(e.pointerId);point(e)}
 track.onpointermove=e=>{if(e.buttons===1)point(e)}
}
function sportChart(data,kind){
 const gym=kind==='sessions',rows=data[kind],total=sessionSum(rows)
 const len=dayNum(data.end)-dayNum(data.start)+1
 const width=Math.ceil(len/7)
 const bins=Array.from({length:Math.ceil(len/width)},(_,i)=>{
 const start=shiftDate(data.start,i*width),end=shiftDate(start,Math.min(width,len-i*width)-1)
 return {start,end,value:sessionSum(rows.filter(r=>r.date>=start&&r.date<=end))}
 })
 const peak=Math.max(1,...bins.map(b=>b.value))
 const avg=rows.length?(total/rows.length).toLocaleString('pl-PL',{maximumFractionDigits:1}):'—'
 const unit=gym?'serii':'min'
 return `<section class="box sports ${kind}"><div class=line><h3>${icon(gym?'dumbbell':'footprints')}${gym?'Trening siłowy':'Bieganie'}</h3><small>${gym?'Treningi':'Biegi'} · ${rows.length}</small></div>
 <div class=sportTotal>${total} <small>${unit}</small></div>
 <div class=histogram>${bins.map(b=>`<button title="${dayKey(b.start)} – ${dayKey(b.end)}" aria-label="${b.start} – ${b.end}, ${b.value} ${unit}" onclick="intervalReport('${kind}','${b.start}','${b.end}')"><i style="height:${b.value?Math.max(4,b.value*100/peak):0}%"><b>${b.value||'–'}</b></i><span>${shortDay(b.start)}</span></button>`).join('')}</div>
 <small>${width===1?'Wynik dzienny':'Daty rozpoczęcia przedziałów do '+width+' dni'}</small>
 <div class=average>${gym?'Średnia liczba serii na trening':'Średni czas biegu'} <b>${avg}${!gym&&rows.length?' min':''}</b></div></section>`
}
function intervalReport(kind,start,end){
 let rows=progressData()[kind].filter(x=>x.date>=start&&x.date<=end)
 popup(kind==='runs'?'Bieganie':'Trening siłowy',`<p>${dayKey(start)}${start!==end?' – '+dayKey(end):''}</p>${rows.map(x=>`<div class=entry>${kind==='runs'?dayKey(x.date)+' · '+x.value+' min':sessionInfo(x.id)}</div>`).join('')||'<p>Brak wpisów w tym okresie.</p>'}`)
}
function weightEditor(date=today()){
 popup('Masa ciała',`<form class=fields id=weightEntry><label>Data<input required name=dt type=date value="${date}" max="${today()}"></label>${field('kg','Waga (kg)',db.weights[date]??'',1,500,.1)}<small class=wide id=measureNote></small><button class=on>Zapisz wagę</button></form>`)
 const f=document.getElementById('weightEntry'),{dt,kg}=f.elements
 kg.inputMode='decimal'
 dt.onchange=()=>{kg.value=db.weights[dt.value]??'';document.getElementById('measureNote').textContent=kg.value?'Zapis zastąpi pomiar z tego dnia.':'Pomiar pojawi się na wykresie.'}
 dt.onchange()
 f.onsubmit=e=>{e.preventDefault();db.weights[dt.value]=+kg.value;selectedWeight=dt.value
 if(dt.value<progressData().start)spanDays=0
 save();modal.close();render();msg('Zapisano pomiar')}
}
function removeProgress(i){
 const item=progressRows[i]
 if(!item||!confirm('Usunąć wpis z dnia '+dayKey(item.date)+'?'))return
 if(item.kind==='weight'){
 delete db.weights[item.date]
 }
 else if(item.kind==='runs'&&db.runs[item.id][2]&&db.burn.some(x=>x.id===db.runs[item.id][2]))dropBurn(db.burn.findIndex(x=>x.id===db.runs[item.id][2]))
 else db[item.kind].splice(item.id,1)
 save();render()
}
function progressHistory(){
 const filtered=progressRows.map((x,i)=>({...x,i})).filter(x=>historyKind==='all'||x.kind===historyKind)
 return `<div class="line actions"><h3>Historia wpisów</h3><select aria-label="Rodzaj wpisu" onchange="filterEntries(this.value)">${[['all','Wszystkie'],['weight','Waga'],['sessions','Siłownia'],['runs','Bieganie']].map(([k,t])=>`<option value="${k}" ${k===historyKind?'selected':''}>${t}</option>`).join('')}</select></div>
 ${filtered.slice(0,historyLimit).map(({date,value,kind,id,i})=>`<div class="logItem ${kind}"><div class=logIcon>${icon(kind==='weight'?'scale':kind==='sessions'?'dumbbell':'footprints')}</div><div class=logText>${kind==='sessions'?sessionInfo(id):`<b>${kind==='weight'?kgText(value):value+' min biegu'}</b><small>${dayKey(date)}</small>`}</div>${kind==='sessions'?`<button aria-label="Edytuj trening" onclick="editSession(${id})">${icon('pencil')}</button>`:kind==='weight'?`<button aria-label="Edytuj wagę" onclick="weightEditor('${date}')">${icon('pencil')}</button>`:''}<button aria-label="Usuń wpis" onclick="removeProgress(${i})">${icon('trash-2')}</button></div>`).join('')||'<p>Brak wpisów w wybranym okresie.</p>'}
 ${filtered.length>historyLimit?'<button onclick="moreEntries()">Pokaż więcej</button>':''}`
}
function moreEntries(){historyLimit+=10;refreshEntries()}
function filterEntries(kind){historyKind=kind;historyLimit=10;refreshEntries()}
function refreshEntries(){document.getElementById('statLog').innerHTML=progressHistory();icons()}
function stats(){
 const report=progressData(),{weights:w,active,gym,runs}=report
 progressRows=report.rows.slice().reverse()
 const delta=w.length>1?round((w.at(-1).value-w[0].value)*10)/10:null
 const deltaText=delta===null?'—':(delta>0?'+':'')+kgText(delta)
 const avg=w.length?kgText(sessionSum(w)/w.length):'—'
 app.innerHTML=`<div class=progressPage><div class="line top"><div><h1>Moje <span>postępy</span></h1><p>${dayKey(report.start)} – ${dayKey(report.end)}</p></div><div class=rangeTabs>${[7,30,90,0].map(n=>`<button aria-pressed="${n===spanDays}" onclick="selectSpan(${n})">${n?n+' dni':'Całość'}</button>`).join('')}</div></div>
 <div class=summaryTiles>${[['calendar-check','Aktywne dni',active],['dumbbell','Treningi siłowe',gym.length],['layers','Wykonane serie',sessionSum(gym)],['footprints','Bieganie',sessionSum(runs)+' min']].map(([i,t,v])=>`<div class=box>${icon(i)}<small>${t}</small><b>${v}</b></div>`).join('')}</div>
 ${cardioHistory(report.start,report.end)}<section class="box scaleBox"><div class="line actions"><h2>Masa ciała</h2><button class=on onclick="weightEditor()">${icon('plus')} Dodaj wagę</button></div>
 <div class=weightLayout><div>${weightPlot(report)}</div>
 <div class=weightFacts>${[['Ostatni pomiar',w.length?kgText(w.at(-1).value):'—'],['Zmiana od pierwszego',deltaText],['Średnia waga',avg],['Liczba pomiarów',w.length]].map(([t,v])=>`<div><small>${t}</small><b>${v}</b></div>`).join('')}</div></div></section>
 <div class=fitGrid><section class="box fitStack" id=strengthPanel>${strength()}</section><section class="box fitStack">${weekly()}</section></div><div class=sportGrid>${sportChart(report,'sessions')}${sportChart(report,'runs')}</div>
 ${burnHistory(report.start,report.end)}<section class=box id=statLog>${progressHistory()}</section></div>`
 linkWeightChart(report)
}
const products=[
['Pierś kurczaka',120,23,3,0],['Ryż suchy',350,7,1,78],['Oliwa',884,0,100,0],['Brokuły',34,3,.4,7],['Makaron suchy',355,12,2,72],['Soczewica gotowana',116,9,.4,20],['Passata',30,1.5,.2,5],['Łosoś',208,20,13,0],['Ziemniaki',77,2,.1,17],['Ogórek',15,.7,.1,3],['Tofu',130,14,7,3],['Jajko bez skorupki',143,13,10,1],['Chleb żytni',240,7,2,48],['Pomidor',18,1,.2,4],['Twaróg półtłusty',133,19,5,4],['Tuńczyk w wodzie odsączony',116,26,1,0],['Skyr naturalny',64,11,.2,4],['Płatki owsiane',370,13,7,60],['Banan',89,1,.3,23],['Jabłko',52,.3,.2,14],['Masło orzechowe',600,25,50,15],['Mleko 2%',50,3.4,2,5],['Awokado',160,2,15,9],['Ciecierzyca gotowana',164,9,3,27],['Kasza gryczana sucha',343,13,3,72],['Papryka',31,1,.3,6],['Pierś indyka',114,24,1,0],['Ser gouda',356,25,27,2],['Marchew',41,1,.2,10],['Jogurt naturalny',60,4,2,6]]
const recipes=[
['Kurczak z ryżem',[[0,150],[1,70],[2,10],[3,150]],'Ugotuj ryż i brokuły. Kurczaka pokrój i usmaż na oliwie do pełnego ścięcia.'],
['Makaron z soczewicą',[[4,80],[5,130],[6,200],[2,5]],'Ugotuj makaron. Podgrzej soczewicę z passatą i oliwą, wymieszaj.'],
['Łosoś z ziemniakami',[[7,150],[8,250],[9,150],[2,10]],'Upiecz łososia do pełnego ścięcia. Ugotuj ziemniaki, podaj z ogórkiem i oliwą.'],
['Tofu z kaszą',[[10,160],[24,70],[25,120],[2,5]],'Ugotuj kaszę. Podsmaż paprykę i tofu na oliwie, połącz.'],
['Jajka w pomidorach',[[11,100],[6,180],[12,60],[2,5]],'Podgrzej passatę na oliwie. Wbij jajka i duś do ścięcia. Podaj z pieczywem.'],
['Sałatka z tuńczykiem',[[15,100],[23,100],[9,100],[13,100],[29,40]],'Pokrój warzywa. Wymieszaj z odsączonym tuńczykiem, ciecierzycą i jogurtem.'],
['Gulasz z ciecierzycy',[[23,170],[6,180],[25,100],[1,50]],'Ugotuj ryż. Paprykę duś z passatą i ciecierzycą przez 12 minut. Podaj razem.']]
let log,remaining,offset=0,veggie=!!db.veggie,choices=[]
const macros=x=>`B ${x[2]??'–'} g · T ${x[3]??'–'} g · W ${x[4]??'–'} g`,
nutrients=items=>[1,2,3,4].map(j=>items.reduce((s,[i,g])=>s+products[i][j]*g/100,0)).map((v,i)=>i?round(v*10)/10:round(v))
const mealNames=['Śniadanie','Obiad','Kolacja','Przekąski']
const mealIcons=['sunrise','utensils','moon','apple']
let mealSlot,slotDay,foodView=0
function slotForHour(h){return h<11?0:h<13?3:h<17?1:h<18?3:h<22?2:3}
function currentSlot(){
 return slotDay===today()&&mealSlot!=null?mealSlot:slotForHour(new Date().getHours())
}
function mealPicker(slot=currentSlot()){
 return `<label class="mealPicker">Posiłek<select name=slot>${mealNames.map((name,i)=>`<option value="${i}" ${slot===i?'selected':''}>${name}</option>`).join('')}</select></label>`
}
function openFood(slot){
 if(db.setupPending)return
 if(modal.open)modal.close()
 if(page!==2)go(2)
 mealSlot=slot??slotForHour(new Date().getHours());slotDay=today()
 showFood(1)
}
function showFood(n){
 foodView=n
 if(n!==1)mealSlot=undefined
 if(n===1)document.querySelector('#readyFood select[name=slot]').value=currentSlot()
 app.querySelectorAll('[data-pane]').forEach(x=>x.hidden=+x.dataset.pane!==n)
 app.querySelectorAll('[data-nav]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.nav===n)))
 scrollTo(0,0)
}
function foodHead(sum){
 const target=macroTargets(dailyEnergy().goal)
 return `<div class="top line foodTop"><h1>Moje <span>odżywianie</span></h1><div class="row actions"><button onclick="scanBox(true)">${icon('scan-line')} Skanuj</button><button class=on onclick="openFood()">+ Posiłek</button></div></div>
 <div class=foodNav>${['Dziennik','Dodaj','Kuchnia','Bilans','Historia'].map((name,i)=>`<button data-nav="${i}" onclick="${i===1?'openFood()':'showFood('+i+')'}" aria-pressed="${foodView===i}">${name}</button>`).join('')}</div>
 <div data-pane=0 class=miniMacros>
 <div class=fitRow><b>${round(sum[0])} / ${target[0]} kcal</b><strong>${round(Math.abs(remaining))} ${remaining<0?'ponad cel':'zostało'}</strong></div>
 <progress max="${target[0]}" value="${sum[0]}"></progress>
 <div class=miniBars>${[1,2,3].map(i=>`<div><small>${['','Białko','Tłuszcze','Węgle'][i]}</small><b>${round(sum[i])} / ${target[i]} g</b><progress style="accent-color:${colors[i]}" max="${target[i]}" value="${sum[i]}"></progress></div>`).join('')}</div></div>`
}
function moveEntry(index,k){
 const row=log[index]
 if(!row||k<0||k>3||dayKey(today())!==app.querySelector('.journal')?.dataset.date)return
 log[index]=stamp(row,k)
 save();render();msg('Przeniesiono · '+mealNames[k])
}
function moveMenu(i){
 popup('Przenieś do',`<div class=fitStack><b>${esc(log[i][0])}</b>${mealNames.map((name,k)=>`<button ${log[i][5]?.slot===k?'disabled':''} onclick="modal.close();moveEntry(${i},${k})">${name}</button>`).join('')}</div>`)
}
function bindJournal(){
 const journal=app.querySelector('.journal')
 journal.onpointerdown=e=>{
  const handle=e.target.closest('[data-move]')
  if(!handle||e.button!==0||!e.isPrimary)return
  const i=+handle.dataset.move,x=e.clientX,y=e.clientY
  let ghost,target,frame,px=x,py=y
  function aim(){
   const dest=document.elementFromPoint(px,py)?.closest('[data-drop]')
   if(target!==dest){target?.classList.remove('landing');target=dest;target?.classList.add('landing')}
  }
  function follow(){
   const speed=py<110?-10:py>innerHeight-115?10:0
   if(speed){window.scrollBy(0,speed);aim()}
   frame=requestAnimationFrame(follow)
  }
  handle.setPointerCapture(e.pointerId)
  handle.onpointermove=m=>{
   px=m.clientX;py=m.clientY
   if(!ghost&&Math.hypot(px-x,py-y)<6)return
   if(!ghost){
    ghost=document.createElement('div')
    ghost.className='dragMeal';ghost.textContent=log[i][0]
    document.body.append(ghost);follow()
   }
   ghost.style.top=Math.max(0,py-55)+'px'
   ghost.style.left=Math.max(4,Math.min(innerWidth-ghost.offsetWidth-4,px-90))+'px'
   aim()
  }
  function finish(ev){
   handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=handle.onpointermove=null
   cancelAnimationFrame(frame);ghost?.remove();target?.classList.remove('landing')
   if(ev.type!=='pointerup')return
   if(!ghost)moveMenu(i)
   else if(target&&target!==handle.closest('[data-drop]'))moveEntry(i,+target.dataset.drop)
  }
  handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=finish
 }
}
function stamp(row,slot=currentSlot()){
 const copy=row.slice(0,5)
 copy[5]={...row[5],slot}
 return copy
}
function mealGroups(){
 return [...mealNames,'Bez kategorii'].map((name,k)=>{
  const rows=log.map((x,i)=>({x,i})).filter(({x})=>(x[5]?.slot??4)===k)
  if(k===4&&!rows.length)return ''
  return `<section class=mealGroup ${k<4?'data-drop='+k:''}><div class=fitRow>${icon(mealIcons[k]||'clock')}<b>${name}</b><small>${totals(rows.map(v=>v.x))[0]} kcal</small>
  ${k<4?`<button aria-label="Dodaj · ${name}" onclick="openFood(${k})">+</button>`:''}</div>
  ${rows.map(({x,i})=>`<div class=moveRow><button class=grip data-move="${i}" aria-label="Przenieś wpis ${i+1}" onclick="if(!event.detail)moveMenu(${i})">${icon('grip-vertical')}</button><button class=foodEntry onclick="editFood('${today()}',${i})"><span>${esc(x[0])}<small>${macros(x)}</small></span><b>${x[1]} kcal ${icon('pencil')}</b></button></div>${mealDetails(x)}`).join('')}</section>`
 }).join('')
}
function editFood(date,index){
 const rows=db.food[dayKey(date)],row=rows[index],m=row[5]||{}
 const grams=m.grams||0,base=grams||m.amount||1
 popup('Edytuj posiłek',`<form id=editFood class=fitStack><label class=fitStack>Nazwa<input name=title required maxlength=300></label>
 ${mealPicker(m.slot)}<label class=fitStack>${grams?'Ilość ('+m.unit+')':'Liczba porcji'}<input type=number name=qty min=0.01 step=any required inputmode=decimal value="${base}"></label>
 <div class=fitPair>${['Kalorie','Białko (g)','Tłuszcze (g)','Węglowodany (g)'].map((t,j)=>field('v'+j,t,row[j+1]??0,0,100000,.01)).join('')}</div>
 <small>Zmiana ilości przelicza wartości. Możesz je też poprawić ręcznie.</small>
 <button class=on>Zapisz zmiany</button><button type=button id=deleteFood>Usuń wpis</button></form>`)
 const f=document.getElementById('editFood'),el=f.elements
 el.title.value=m.baseName||row[0]
 el.qty.oninput=()=>{for(let j=0;j<4;j++)el['v'+j].value=round((row[j+1]||0)*+el.qty.value/base*(j?10:1))/(j?10:1)}
 if(grams&&products[m.product]&&foodUnit(m.product)===m.unit){
  el.qty.closest('label').style.display='none'
  const control=unitEditor(m.product,grams,v=>{el.qty.value=v;el.qty.oninput()})
  control.querySelector('.unitQty').min=.001
  el.qty.closest('label').after(control)
 }
 function finish(){
  if(db.completeMeals)delete db.completeMeals[date]
  save();modal.close();render()
  if(date!==today())dayReport(date)
 }
 f.onsubmit=e=>{
  e.preventDefault()
  const value=+el.qty.value,meta={...m,baseName:el.title.value.trim(),slot:+el.slot.value}
  if(!meta.baseName)return
  if(grams){
   meta.grams=value
   if(m.product!=null&&date===today())(db.lastGrams??={})[m.product]=value
  }
  else meta.amount=value
  if(meta.items)meta.portions=m.portions*base/value
  const name=meta.baseName+(grams?(products[m.product]&&unitList(m.product).length?' · '+displayAmount(m.product,value):' '+value+' '+m.unit):value===1?'':' × '+value.toLocaleString('pl-PL'))
  rows[index]=[name,...[0,1,2,3].map(j=>+el['v'+j].value),meta]
  finish()
 }
 f.querySelector('#deleteFood').onclick=()=>{if(confirm('Usunąć ten wpis?')){rows.splice(index,1);finish()}}
}
function foodDates(){
 const order=k=>k.split('.').reverse().map(v=>v.padStart(2,'0')).join('')
 return Object.keys(db.food).filter(k=>db.food[k].length).sort((a,b)=>order(b).localeCompare(order(a)))
}
function frequentFoods(){
 const counts=new Map()
 for(const date of foodDates())for(const x of db.food[date].slice().reverse()){
  const key=JSON.stringify(x.slice(0,5))
  const entry=counts.get(key)||{x,count:0}
  entry.count++;counts.set(key,entry)
 }
 return [...counts.values()].sort((a,b)=>b.count-a.count).slice(0,5)
}
function repeatFood(j){add(frequentFoods()[j].x)}
function quickShelf(){
 const frequent=frequentFoods()
 return `<button class=fridgeOpen onclick="fridge()">${icon("refrigerator")} Co mam w lodówce?</button><button class=bookOpen onclick="cookbook()">${icon("book-open")} Książka przepisów</button><div class=fitRow><button onclick="bundleBox()">${icon('layers')} Zestawy · ${db.bundles?.length||0}</button><button onclick="dinnerBox()">${icon('moon')} Dobierz kolację</button></div>
 ${frequent.length?`<details class=frequent><summary>Często wybierane · dodaj jednym kliknięciem</summary>${frequent.map(({x,count},j)=>`<button class=foodEntry onclick="repeatFood(${j})"><span>${esc(x[0])}<small>${x[1]} kcal · użyto ${count} razy</small></span><b>+</b></button>`).join('')}</details>`:''}`
}
function bundleBox(){
 const sets=db.bundles||[],sources=foodDates()
 popup('Moje zestawy',`<div class=fitStack>${mealPicker()}
 ${sets.map(({name,rows},i)=>`<details><summary>${esc(name)} · ${totals(rows)[0]} kcal</summary><p>${rows.map(x=>esc(x[0])).join(' · ')}</p><div class=fitRow><button class=on onclick="useBundle(${i})">Dodaj cały zestaw</button><button onclick="if(confirm('Usunąć zestaw?')){db.bundles.splice(${i},1);save();render();bundleBox()}">Usuń</button></div></details>`).join('')}
 <h3>Nowy zestaw</h3>${sources.length?`<small>Wybierz zapisane pozycje z jednego dnia.</small><form class=fitStack id=bundleEdit><input name=title required maxlength=65 placeholder="Np. Śniadanie do pracy"><select name=source aria-label="Dzień">${sources.map((d,i)=>`<option value="${i}" ${d===dayKey(today())?'selected':''}>${esc(d)}</option>`).join('')}</select><div></div><button class=on>Zapisz zestaw</button></form>`:'<p>Najpierw dodaj składniki do dziennika.</p>'}</div>`)
 if(!sources.length)return
 const f=document.getElementById('bundleEdit'),source=f.elements.source,rows=()=>db.food[sources[source.value]]
 source.onchange=()=>f.querySelector('div').innerHTML=rows().map((x,i)=>`<label class=fitCheck><input type=checkbox value=${i}><span>${esc(x[0])} · ${x[1]} kcal</span></label>`).join('')
 source.onchange()
 f.onsubmit=e=>{
  e.preventDefault()
  const chosen=[...f.querySelectorAll('input:checked')].map(c=>rows()[c.value]),name=f.elements.title.value.trim()
  if(!chosen.length||!name)return alert('Podaj nazwę i wybierz składniki.')
  ;(db.bundles??=[]).push({name,rows:chosen})
  save();render();bundleBox()
 }
}
function useBundle(i){
 foodView=0;mealSlot=undefined
 const slot=+modal.querySelector('[name=slot]').value
 snapshotEnergy();(db.food[dayKey(today())]??=[]).push(...db.bundles[i].rows.map(x=>stamp(x,slot)))
 save();modal.close();render();msg('Dodano zestaw · '+mealNames[slot])
}
const evening=[
 ['Skyr z bananem i płatkami',[[16,180],[18,100],[17,40],[20,12]],'Pokrój banana i wymieszaj ze skyrem, płatkami i masłem orzechowym.'],
 ['Twaróg z warzywami',[[14,150],[29,40],[13,100],[9,100],[12,70]],'Rozgnieć twaróg z jogurtem. Dodaj warzywa i podaj z chlebem.'],
 ['Grzanki z jajkiem i awokado',[[12,80],[11,100],[22,50],[13,100]],'Ugotuj jajka. Ułóż na grzankach z awokado i pomidorem.'],
 ['Sałatka z tofu i ciecierzycą',[[10,120],[23,100],[13,120],[9,80],[2,5]],'Zrumień tofu na oliwie i wymieszaj z warzywami i ciecierzycą.'],
 ['Kurczak na żytnim pieczywie',[[0,140],[12,90],[29,30],[9,60],[13,70]],'Upiecz kurczaka do pełnego ścięcia. Pokrój i podaj na chlebie z jogurtem i warzywami.']
]
function dinnerBox(){
 const goal=macroTargets(dailyEnergy().goal),used=totals(db.food[dayKey(today())]||[])
 const left=goal.map((v,i)=>Math.max(0,round(v-used[i])))
 const ideas=evening.filter(eligibleMeal).map(([name,items,recipe])=>{
  let best
  for(let f=.5;f<=1.75;f+=.125){
   const qty=items.map(([i,g])=>[i,recipeAmount(i,g*f)]),v=nutrients(qty)
   const score=v.reduce((s,n,i)=>s+(i?1:2)*Math.abs(n-left[i])/Math.max(left[i],goal[i]*.05),0)+(v[0]>left[0]?10:0)
   if(!best||best.score>score)best={score,meal:[name,qty,recipe],v}
  }
  return best
 }).sort((a,b)=>a.score-b.score).slice(0,3)
 popup('Kolacja na dziś',`<div class=fitStack><small>Pozostało · ${left[0]} kcal · ${macros(['',...left])}</small>
 ${ideas.map(({meal,v},i)=>`<button class=foodEntry data-evening=${i}><span>${meal[0]}<small>${macros(['',...v])}${v[0]>left[0]?' · ponad cel':''}</small></span><b>${v[0]} kcal</b></button>`).join('')||'Brak dań przy obecnych wykluczeniach.'}
 <small>Porcje są orientacyjne. Dotknij dania, aby dopasować składniki.</small></div>`)
 modal.querySelectorAll('[data-evening]').forEach(b=>b.onclick=()=>{editLunch(ideas[+b.dataset.evening].meal,-1,2)})
}
function quickAdd(){
 if(db.cardioActive?.until){pauseCardio();render()}
 popup('Szybkie dodawanie',`<div class="fitPair quickGrid">${[['utensils','Posiłek','openFood()'],['scan-line','Skanuj kod','scanBox(true)'],['layers','Zestaw','bundleBox()'],['moon','Kolacja','dinnerBox()'],['dumbbell','Trening','activityPicker()'],['flame','Spalone kcal','burnEditor()'],['scale','Waga','weightEditor()'],['shopping-cart','Zakupy','shopping()']].map(([i,n,fn])=>`<button onclick="${fn}">${icon(i)}${n}</button>`).join('')}</div>`)
 icons()
}
function customize(){
 popup('Mój ekran',`<form id=customHome class=fitStack><label class=fitStack>Jak się do Ciebie zwracać?<input name=nickname placeholder="Twoje imię" maxlength=26></label>
 ${[['balance','Bilans kalorii i makro'],['weight','Waga i regeneracja'],['burn','Energia z treningów'],['motion','Animacja na powitanie']].map(([k,t])=>`<label class=fitCheck><input name="${k}" type=checkbox ${db.home?.[k]===false?'':'checked'}>${t}</label>`).join('')}
 <label class=fitStack>Na górze ekranu<select name=first><option value=training>Trening</option><option value=nutrition ${db.home?.first==='nutrition'?'selected':''}>Bilans i waga</option></select></label><button class=on>Zapisz układ</button></form>`)
 const f=document.getElementById('customHome')
 f.elements.nickname.value=db.home?.nickname||''
 f.onsubmit=e=>{
  e.preventDefault()
  db.home={nickname:f.elements.nickname.value.trim(),first:f.elements.first.value}
  for(const c of f.querySelectorAll('[type=checkbox]'))db.home[c.name]=c.checked
  save();modal.close();render()
 }
}
function homePanels(){
 const home=db.home||{},top=app.querySelector('.top')
 if(!top)return
 const tools=top.querySelector('.actions')||top
 tools.insertAdjacentHTML('beforeend','<button aria-label="Personalizuj ekran" onclick="customize()">'+icon('settings-2')+' Mój ekran</button>')
 const title=top.querySelector('h1')
 if(home.nickname&&title)title.insertAdjacentHTML('beforebegin','<small class=hello>Hej, '+esc(home.nickname)+'!</small>')
 if(cardioNow()&&db.cardioActive?.until)return
 const panels=document.createElement('div')
 panels.innerHTML=dashboard()
 const grid=panels.firstElementChild
 if(home.weight===false)grid.lastElementChild.remove()
 if(home.balance===false)grid.firstElementChild?.remove()
 if(grid.children.length){
  if(home.first==='nutrition'&&!document.getElementById('setKg')&&!document.getElementById('cardioPlayer'))top.after(grid)
  else app.append(grid)
 }
 if(home.burn!==false)app.insertAdjacentHTML('beforeend',burnPanel())
}
function cardioArt(i){
 return i<0?'':`<div class=cardioArt role=img aria-label="${cardioMoves[i][0]}" style="background-position:${i%5*25}% ${i<5?0:100}%"></div>`
}
function foodPhoto(button,url){
 if(typeof url!=='string'||!/^https:\/\/images\.openfoodfacts\.org\/images\/products\//.test(url))return
 const image=document.createElement('img')
 image.alt='';image.referrerPolicy='no-referrer'
 image.onerror=()=>image.remove()
 image.src=url
 button.prepend(image)
}

function add(row,i,slot=currentSlot()){
 foodView=0;mealSlot=undefined
 row=stamp(row,slot)
 if(i!=null&&row[5].grams){row[5].product=i;(db.lastGrams??={})[i]=row[5].grams}
if(i!=null)db.recentFoods=[i,...(db.recentFoods||[]).filter(j=>j!==i)].slice(0,6)
snapshotEnergy();(db.food[new Date().toLocaleDateString('pl-PL')]??=[]).push(row);save();render();if(page===2)scrollTo(0,0);msg('Dodano · '+mealNames[slot])}
const activityLevels=[
 ['Siedząca',1.2,'Większość dnia siedzisz, mało chodzisz i rzadko ćwiczysz.'],
 ['Lekka',1.375,'Pracujesz głównie na siedząco i regularnie spacerujesz lub robisz 1–3 lekkie treningi w tygodniu.'],
 ['Umiarkowana',1.55,'Przykładowy tydzień to 3 treningi siłowe, codzienne spacery i czasem spokojny bieg. Podobny poziom może dać praca w ruchu i mniej treningów.'],
 ['Duża',1.725,'Dużo ruszasz się w pracy i regularnie trenujesz lub intensywnie ćwiczysz przez większość dni tygodnia.']
]
function activityHint(i){
 const [name,factor,hint]=activityLevels[i]
 return `<strong>${name} · ×${factor.toLocaleString('pl-PL')}</strong><div>${hint}</div>`
}
function activityGuide(i=0){
 return `<div class="energyGuide wide"><div aria-live="polite" class=activityHint>${activityHint(i)}</div>
 <details><summary>Jak wybrać poziom i skąd te kalorie?</summary>
 <p>Weź pod uwagę typowy tydzień, w tym pracę, spacery, czas i intensywność ćwiczeń. Uwzględnij tylko biegi, które zwykle robisz. Przykłady są orientacyjne.</p>
 <p>Wybrany mnożnik obejmuje cały ruch. FORMA nie odczytuje kroków ani nie dolicza osobno treningów z planu.</p>
 <p>Wzór Mifflina–St Jeora szacuje wydatek w spoczynku w kcal na dobę.</p>
 <div>10 × waga (kg) + 6,25 × wzrost (cm) − 5 × wiek (lata). Dla kobiet odejmujemy 161, dla mężczyzn dodajemy 5.</div>
 <p>Wynik mnożymy przez współczynnik aktywności, aby oszacować kalorie na utrzymanie wagi. Przy redukcji odejmujemy 10%, a na masie dodajemy 7%.</p></details></div>`
}
function bindActivity(form){
 const select=form.elements.act
 select.onchange=()=>form.querySelector('.activityHint').innerHTML=activityHint(select.value)
}
function energyEstimate(p){
 const base=10*p.kg+6.25*p.cm-5*p.age+(+p.sex?5:-161)
 const [name,factor]=activityLevels[p.act]
 const maintenance=round(base*factor)
 const goal=round(maintenance*[1,.9,1.07][p.target])
 return {base,name,factor,maintenance,goal}
}
function energySteps(p){
 const {base,name,factor,maintenance}=energyEstimate(p)
 return `<div class="energyGuide energySteps"><div>W spoczynku <b>${base.toLocaleString('pl-PL')} kcal</b></div><div>${name} aktywność <b>×${factor.toLocaleString('pl-PL')}</b></div><div>Utrzymanie <b>${maintenance} kcal</b></div><div>Cel <b>${['Utrzymanie','Redukcja −10%','Masa +7%'][p.target]}</b></div></div>`
}
function calculator(){
let p=db.person||{}
popup('Zapotrzebowanie',`<p>Szacunek dla zdrowych dorosłych według wzoru Mifflina–St Jeora. Nie stosuj w ciąży ani podczas karmienia.</p><form class=fields id=calc>
${selectBox('sex','Płeć do wzoru',['Kobieta','Mężczyzna'],p.sex)}
${field('age','Wiek',p.age,18,100)}
${field('kg','Waga (kg)',weightAt(today())||p.kg,35,300,.1)}
${field('cm','Wzrost (cm)',p.cm,130,230)}
${selectBox('act','Aktywność',activityLevels.map(x=>x[0]),p.act??1)}
${selectBox('target','Cel',['Utrzymanie','Redukcja −10%','Masa +7%'],p.target)}
${activityGuide(p.act??1)}<button class=on>Oblicz</button></form><div id=estimate></div>`)
bindActivity(calc)
calc.oninput=()=>estimate.innerHTML=''
calc.onsubmit=e=>{e.preventDefault();let p=Object.fromEntries(new FormData(e.target)),{goal}=energyEstimate(p)
if(goal<1400||(+p.target===1&&p.kg/(p.cm/100)**2<18.5)){estimate.innerText='Dla tych danych skonsultuj cel z dietetykiem.';return}
estimate.innerHTML=`${energySteps(p)}<h3>Twój cel · ${goal} kcal</h3><p>Zapiszemy dzisiejszą wagę i stały cel. Tryb dynamiczny włączysz w sekcji Energia z treningów.</p><button id=applyGoal class=on>Zastosuj stały cel</button>`
applyGoal.onclick=()=>{resetSmart();db.flexKcal=false;db.goal=goal;db.person=p;db.weights[today()]=+p.kg;snapshotEnergy();save();modal.close();render()}}}
// Dane na jedną porcję z polskich tabel, kolejno kcal, białko, tłuszcz i węglowodany.
const foodChains=[
 {name:'McDonald’s',aliases:'mak maka maku mcdonalds mcd mc maczek',date:'09.12.2026',url:'https://cdn.mcdonalds.pl/uploads/20261208162018/352978-tabela-wo-8-11-2023-mop.pdf',items:[
  ["Hamburger", 258, 13, 9.5, 29],
  ["Cheeseburger", 306, 16, 13, 30],
  ["Big Mac", 544, 27, 29, 42],
  ["McRoyal", 547, 33, 29, 38],
  ["WieśMac", 607, 31, 38, 35],
  ["McChicken", 433, 21, 17, 48],
  ["Jalapeño Burger", 303, 14, 14, 28],
  ["Chikker", 407, 14, 18, 45],
  ["Red Chikker", 342, 14, 9.3, 49],
  ["McDouble", 408, 24, 21, 30],
  ["McRoyal Podwójny", 798, 54, 47, 38],
  ["WieśMac Podwójny", 967, 55, 67, 36],
  ["McWrap Chrupiący Klasyczny", 572, 25, 23, 64],
  ["McWrap Chrupiący Bekon DeLuxe", 648, 25, 33, 59],
  ["Sałatka", 39, 1.9, 0.4, 5.4],
  ["Sałatka Kurczak Premium", 329, 24, 17, 19],
  ["Oliwa z Oliwek", 150, 0, 17, 0],
  ["Sos 1000 Wysp", 82, 0.4, 8, 2.7],
  ["Sos Vinegret", 187, 0.1, 20, 1.1],
  ["Sos Jogurtowo-Koperkowy", 26, 0.5, 0.6, 4.4],
  ["4 McNuggets", 175, 11, 8.3, 14],
  ["5 McNuggets", 220, 14, 11, 16],
  ["6 McNuggets", 262, 16, 12, 21],
  ["9 McNuggets", 393, 25, 19, 31],
  ["10 McNuggets", 440, 27, 22, 32],
  ["15 McNuggets", 661, 41, 33, 48],
  ["20 McNuggets", 873, 55, 42, 68],
  ["Chrupiące marcheweczki", 35, 0.6, 0.2, 6.7],
  ["Soczyste jabłuszka", 44, 0.2, 0.1, 9.7],
  ["McTost Pieczarki i Ser", 285, 11, 14, 28],
  ["McTost Bekon i Ser", 272, 13, 12, 28],
  ["McTost Ser", 189, 7.4, 5.5, 27],
  ["McMuffin Avocado", 283, 12, 14, 27],
  ["McMuffin Jajko", 266, 14, 12, 25],
  ["McMuffin Jajko i Bekon", 301, 16, 14, 25],
  ["McMuffin Wieprzowy z Jajkiem", 410, 23, 24, 26],
  ["McMuffin Farmerski", 376, 17, 22, 26],
  ["McMuffin Twarożek i Rzodkiewka", 275, 8.9, 14, 26],
  ["Pszenna Kajzerka Kurczak Premium", 444, 22, 16, 53],
  ["Wieloziarnista Kajzerka Kurczak Premium", 462, 22, 20, 50],
  ["Pszenna Podwójna Kajzerka Wieprzowa DeLuxe", 623, 30, 38, 41],
  ["Wieloziarnista Podwójna Kajzerka Wieprzowa DeLuxe", 641, 31, 42, 37],
  ["Pszenna Kajzerka Jajko i Pieczarki", 436, 17, 23, 41],
  ["Wieloziarnista Kajzerka Jajko i Pieczarki", 454, 17, 27, 37],
  ["Śniadaniowy McWrap z Jajecznicą i Bekonem", 356, 18, 14, 38],
  ["Śniadaniowy McWrap z Jajecznicą i Pieczarkami", 369, 16, 16, 38],
  ["Śniadaniowy McWrap z Jajecznicą i Wieprzowiną", 464, 24, 24, 38],
  ["Frytki Małe", 229, 2.9, 11, 29],
  ["Frytki Średnie", 327, 4.1, 15, 41],
  ["Frytki Duże", 430, 5.4, 20, 54],
  ["Ketchup", 14, 0.2, 0, 3.1],
  ["Sos Słodko-Kwaśny", 51, 0.1, 0.4, 12],
  ["Sos Barbeque", 44, 0.3, 0.4, 10],
  ["Sos Czosnkowy", 168, 0.3, 18, 0.9],
  ["Sos Śmietanowy", 108, 0.5, 11, 2.3],
  ["Sos Sriracha Mayo", 66, 0.2, 5, 4.5],
  ["Grzanki w saszetce", 58, 1.5, 1.1, 10],
  ["McShaker Fries o smaku pizzy z serem", 335, 4.7, 16, 40],
  ["Burger Drwala", 923, 39, 53, 71],
  ["Burger Drwala Serowy", 974, 42, 56, 75],
  ["Burger Drwala z Kurczakiem", 883, 33, 45, 87],
  ["Burger Drwala z Żurawiną", 957, 39, 54, 79],
  ["Burger Drwala na Ostro", 940, 40, 54, 72],
  ["Frytki Zakręcone", 371, 3.6, 20, 41],
  ["Chrupiące Serki Brie 3 szt.", 273, 13, 20, 11],
  ["Dip Żurawinowy", 52, 0, 0.2, 12],
  ["McCrispy Strips 1 szt.", 126, 9, 5.8, 9.2],
  ["McCrispy Strips 2 szt.", 251, 17, 12, 18],
  ["McCrispy Strips 3 szt.", 377, 26, 18, 28],
  ["McCrispy Strips 4 szt.", 503, 35, 23, 37],
  ["McCrispy Strips 5 szt.", 628, 43, 29, 46],
  ["McCrispy Strips 6 szt.", 754, 52, 35, 58],
  ["McCrispy Strips 8 szt.", 1005, 69, 47, 74],
  ["McCrispy Strips 12 szt.", 1508, 104, 70, 111],
  ["McCrispy Strips 16 szt.", 2010, 138, 94, 148],
  ["Snack Wrap", 294, 12, 11, 36],
  ["McCrispy Bacon Supreme", 609, 32, 26, 58],
  ["Spicy McCrispy", 560, 29, 24, 55],
  ["McCrispy", 550, 27, 23, 56],
  ["McVeggie DeLuxe", 500, 21, 22, 51],
  ["McWrap Veggie DeLuxe", 593, 22, 29, 57]
 ]},
 {name:'KFC',aliases:'kfc',date:'23.11.2026',url:'https://amrestcdn.azureedge.net/kfc-web-ordering/KFC/TOU/KFC_wartosci_odzywcze_23_11_2026.pdf',items:[
  ["Hot Wings/ pikantne skrzydełka", 114, 7.0, 7.4, 5.0],
  ["Hot & Spicy Bites/Chrupiące Bites", 291, 17, 18, 14],
  ["Zinger Burger", 445, 25, 22, 36],
  ["Zinger Max", 590, 41, 29, 41],
  ["Zinger Ser&Bekon / Cheese&Bacon", 524, 30, 26, 40],
  ["Grander Burger", 756, 37, 38, 61],
  ["Grander Max", 1075, 60, 56, 81],
  ["Longer", 309, 15, 8, 43],
  ["CheeseBurger", 309, 17, 9, 40],
  ["iTwist", 350, 11, 18, 38],
  ["Twister", 579, 23, 30, 57],
  ["Mega pocket", 715, 30, 37, 62],
  ["Qurrito Grande", 1078, 46, 64, 80],
  ["Qurrito", 692, 35, 38, 53],
  ["Grander Kentucky Gold Burger", 842, 36, 45, 78],
  ["Kentucky Gold Wrapper", 1197, 42, 77, 91],
  ["Halloumi Vege Burger", 708, 31, 39, 55],
  ["Twister Halloumi Vege", 697, 28, 44, 44],
  ["Qurrito Śniadaniowe/Breakfast Qurrito", 548, 30, 35, 25],
  ["Bajgiel śniadaniowy", 638, 29, 26, 70],
  ["Ryż i Strips Sweet Chilli Standard", 697, 19, 16, 120],
  ["Ryż i Strips Sweet Chilli Grande", 884, 24, 20, 152],
  ["Ryż i Strips Orientalny Teriyaki Standard", 476, 14, 15, 73],
  ["Ryż i Strips Orientalny Teriyaki Grande", 604, 17, 19, 92],
  ["Bites Sweet Chilli Standard", 561, 27, 34, 37],
  ["Bites Sweet Chilli Grande", 946, 46, 58, 62],
  ["Bites Orientalny Teriyaki Standard", 567, 28, 34, 39],
  ["Bites Orientalny Teriyaki Grande", 967, 47, 58, 67],
  ["Cezar Poke/ Caesar Poke", 696, 31, 53, 24],
  ["Frytki / French fries", 202, 3, 8, 30],
  ["Duże Frytki / French fries large", 290, 4, 12, 43],
  ["Kubełek Frytek/ French fries bucket", 605, 9, 26, 89],
  ["Krążki cebulowe/ Onion rings (6 sztuk)", 192, 3, 9, 25],
  ["Krążki cebulowe/ Onion rings (3 sztuki)", 96, 2, 5, 13],
  ["Coleslaw/ Coleslaw salad", 147, 2, 10, 15],
  ["Sos Sweet Chili/Sweet chili sauce", 43, 0, 0, 11],
  ["Sos BBQ/ BBQ sauce", 26, 0, 0, 6],
  ["Sos Majonezowy/ Mayo sauce", 109, 0, 11, 2],
  ["Ketchup", 15, 0, 0, 3],
  ["Sos Mango Bango/ Mango Bango sauce", 34, 0, 0, 8],
  ["Sos Wasabi Mayo/ Wasabi Mayo Sauce", 92, 0, 9, 2],
  ["Sos Extra Spicy ( Carolina sauce)", 23, 0, 0, 5],
  ["Cheezy Patty", 314, 6, 21, 25],
  ["Kentucky Gold Fries", 473, 6, 26, 50],
  ["Sos czekoladowy/Chocolate sauce", 97, 1.1, 3.3, 15],
  ["Sos truskawkowy / Strawberry sauce", 49, 0.2, 0.0, 12],
  ["Churros bez sosu/ churros without sauce", 132, 2.6, 5, 18],
  ["Sos żurawinowy/ Cranberry sauce", 48, 0.0, 0, 11],
  ["Creamies Krówka/ fudge", 282, 5.4, 11, 41],
  ["Creamies Czekolada / chocolate", 276, 5.6, 11, 39],
  ["Kawa Espresso Doppio 100ml", 2, 0, 0, 0.3],
  ["Kawa Espresso 50 ml", 1, 0, 0, 0.1],
  ["Kawa z mlekiem/Coffe with milk 200 ml", 28, 2, 1, 3.0],
  ["Kawa z mlekiem/Coffe with milk 400 ml", 56, 5, 1, 6.0],
  ["Kawa Latte/Coffe Latte 200 ml", 66, 5, 2, 7.4],
  ["Kawa Latte/Coffe Latte 400 ml", 132, 10, 4, 15],
  ["Kawa Mokka/Mocha Coffee 200 ml", 184, 6, 5, 30],
  ["Kawa Mokka/Mocha Coffee 400 ml", 368, 11, 9, 60],
  ["Iced Latte Klasyczna/Classic Iced Latte", 111, 7, 5, 11],
  ["Bubble Tea Mango 180 ml", 63, 0, 0, 17],
  ["Bubble tea Mango 300 ml", 97, 1, 0, 25],
  ["Bubble tea Mango 500 ml", 189, 1, 0, 50],
  ["Bubble Tea Pink Grapefruit 180 ml", 63, 0, 0, 17],
  ["Bubble Tea Pink Grapefruit 300 ml", 97, 1, 0, 25],
  ["Bubble Tea Pink Grapefruit 500 ml", 189, 1, 0, 50],
  ["Popcorn Chicken M", 282, 15, 16, 18.5],
  ["Popcorn Chicken L", 563, 31, 33, 36.9],
  ["Popcorn Chicken Loaded Gold", 739, 20, 42, 72.0],
  ["Popcorn Chicken Loaded BBQ", 629, 20, 29, 71.9],
  ["Doritos 100 g paczka", 480, 7, 22, 61.0],
  ["Doritos i sos serowy nacho", 290, 4, 14, 34.8],
  ["Sos Spicy Carolina dip", 46, 1, 0.3, 10.0],
  ["Masala Naan Burger ( zinger)", 663, 30, 28, 73.6],
  ["Masala Naan Burger ( strips)", 618, 27, 27, 67.9],
  ["Masala Naan Halloumi Burger", 743, 33, 38, 68.3],
  ["Curry Naan Burger ( zinger)", 669, 33, 31, 65.8],
  ["Curry Naan Burger ( strips)", 681, 27, 34, 67.1],
  ["Curry Naan Halloumi Burger", 697, 30, 33, 70.3],
  ["Kentucky Gold Naan Burger", 728, 32, 33, 61.4],
  ["Kentucky Gold Naan Halloumi Burger", 760, 29, 46, 57.0],
  ["Masala Bowl", 576, 29, 29, 52.2],
  ["Masala Halloumi Bowl", 764, 28, 38, 81.4],
  ["Masala Lunchbox", 469, 22, 12, 72.1],
  ["Masala Lunchbox Grande", 591, 26, 15, 92.3],
  ["Curry Lunchbox", 590, 20, 30, 65.8],
  ["Curry Lunchbox Grande", 797, 39, 44, 66.4],
  ["Mango Lassi 180 ml", 318, 6, 7, 57.4],
  ["Mango Lassi 300 ml", 496, 9, 10, 91.3],
  ["Mango Lassi 500 ml", 780, 14, 16, 142.7],
  ["Doom Burger ( Zinger)", 611, 33, 24, 49.8],
  ["Doom Burger ( Strips)", 542, 27, 26, 49.5],
  ["Double Doom", 862, 51, 45, 64.0],
  ["Doom Loaded Fries", 348, 5, 15, 49.7],
  ["Doom Dust", 17, 0, 0, 3.8],
  ["Smoky Green Mayo Dip", 95, 0, 8, 6.1],
  ["Doom Cola BBQ Dip", 55, 0, 0, 13.2],
  ["Strips 2 sztuki", 213, 16, 14, 7.3],
  ["Strips 5 sztuk", 533, 39, 35, 18.3],
  ["Strips 15 sztuk", 1598, 117, 105, 54.9],
  ["Hot Wings 7 sztuk", 717, 45, 47, 31.4],
  ["Hot Wings 15 sztuk", 1536, 96, 101, 67.2]
 ]}
]
foodChains.push({"name": "Burger King", "aliases": "burger king bk", "source": "USDA · USA · szacunek", "date": "2018", "url": "https://fdc.nal.usda.gov/download-datasets/", "items": [["Hamburger · 99 g", 258.0, 14.7, 10.4, 26.5],
  ["Cheeseburger · 133 g", 380.0, 19.4, 19.7, 31.5],
  ["Premium Fish Sandwich · 220 g", 572.0, 22.6, 27.4, 58.7],
  ["Original Chicken Sandwich · 199 g", 569.0, 24.2, 29.2, 52.2],
  ["Double Cheeseburger · 162 g", 457.0, 27.3, 26.1, 28.2],
  ["Whopper · 291 g", 678.0, 31.3, 37.4, 54.0],
  ["Whopper z serem · 316 g", 790.0, 35.4, 48.4, 52.8],
  ["Double Whopper · 374 g", 942.0, 52.1, 58.6, 51.4],
  ["Double Whopper z serem · 399 g", 1061.0, 57.7, 68.1, 53.9]]},
{"name": "Subway", "aliases": "subway sub", "source": "USDA · USA · szacunek", "date": "2018", "url": "https://fdc.nal.usda.gov/download-datasets/", "items": [["Subway Club · 15 cm · 207 g", 302.0, 22.1, 5.0, 42.1],
  ["Steak & Cheese · 15 cm · 201 g", 368.0, 24.7, 10.7, 43.2],
  ["B.L.T. · 15 cm · 148 g", 303.0, 14.9, 9.5, 39.5],
  ["Pieczony kurczak · 15 cm · 198 g", 311.0, 21.5, 6.2, 42.3],
  ["Cold Cut · 15 cm · 196 g", 419.0, 20.6, 19.7, 40.0],
  ["Tuńczyk · 15 cm · 237 g", 524.0, 29.2, 28.5, 37.8],
  ["Chicken Teriyaki · 15 cm · 228 g", 353.0, 24.9, 5.4, 51.4],
  ["Meatball Marinara · 15 cm · 209 g", 458.0, 20.4, 17.7, 54.4],
  ["Indyk · 15 cm · 184 g", 270.0, 16.8, 4.3, 41.3],
  ["Black Forest Ham · 15 cm · 184 g", 278.0, 16.8, 4.7, 42.2],
  ["Roast Beef · 15 cm · 190 g", 294.0, 23.1, 5.2, 38.6]]},
{"name": "Pizza Hut", "aliases": "pizza hut pizzahut", "source": "Pizza Hut Polska · 100 g", "grams": true, "date": "11.2026", "url": "https://amrestcdn.azureedge.net/ph-web-ordering/Pizza_Hut_PL/2026/blackfriday/ZDJ%C4%98CIA%20PRODUKTOWE/WWW/PH%20ALERGENY_WARTOSCI%20OD%C5%BBYWCZE%20CORE%202026_03.111.pdf", "items": [["Pizza Pepperoni · SF średnia", 304.0, 14.0, 11.0, 36.5],
  ["Pizza Margherita · SF średnia", 277.0, 15.0, 9.0, 33.1],
  ["Pizza Hawajska · SF średnia", 266.0, 13.0, 7.0, 35.4],
  ["Pizza Supreme! · SF średnia", 264.0, 14.0, 10.0, 27.9],
  ["Pizza Super Supreme · SF średnia", 263.0, 14.0, 10.0, 28.4],
  ["Pizza Hot Pepperoni · SF średnia", 289.0, 14.0, 10.0, 34.2],
  ["Pizza Mięsna · SF średnia", 293.0, 16.0, 12.0, 29.7],
  ["Pizza Europejska · SF średnia", 265.0, 13.0, 8.0, 34.1],
  ["Pizza Farmerska · SF średnia", 252.0, 13.0, 8.0, 32.1],
  ["Pizza Teksas · SF średnia", 272.0, 15.0, 8.0, 34.7],
  ["Pizza Carbonara · SF średnia", 274.0, 12.0, 11.0, 30.0],
  ["Pizza Capricciosa · SF średnia", 248.0, 12.0, 7.0, 32.3],
  ["Pizza Classica · SF średnia", 292.0, 17.0, 13.0, 28.1],
  ["Pizza Prosciutto e rucola · SF średnia", 269.0, 13.0, 8.0, 36.6],
  ["Pizza Vege Mania · SF średnia", 225.0, 11.0, 6.0, 31.4],
  ["Pizza Kurczak! · SF średnia", 275.0, 15.0, 8.0, 35.4],
  ["Pizza Kebab · SF średnia", 312.0, 14.0, 15.0, 30.6],
  ["Pizza Sweet pepperoni · SF średnia", 350.0, 12.0, 16.0, 31.2],
  ["Pizza Ostry kurczak · SF średnia", 291.0, 13.0, 14.0, 26.6],
  ["Pizza Serowa · SF średnia", 352.0, 14.0, 17.0, 35.1],
  ["Pizza Z pieczarkami · SF średnia", 282.0, 16.0, 8.0, 34.1],
  ["Pizza Z szynka · SF średnia", 300.0, 13.0, 10.0, 38.3],
  ["Pizza Z kurczakiem · SF średnia", 305.0, 15.0, 10.0, 37.3],
  ["Pizza Z boczkiem · SF średnia", 335.0, 12.0, 13.0, 42.0],
  ["Pizza Vege Classica · SF średnia", 270.0, 9.0, 7.0, 42.6],
  ["Pizza Chicken Meet Bacon · SF średnia", 239.0, 11.0, 9.0, 29.3]]},
{"name": "Żabka", "aliases": "zabka zabki zabce", "source": "Open Food Facts · 100 g", "grams": true, "url": "https://world.openfoodfacts.org/", "date": "ODbL", "items": [["kurczaker", 214.0, 14.0, 7.9, 21.0],
  ["Wołowiner", 234.0, 14.0, 8.9, 24.0],
  ["meksykaner", 242.0, 12.0, 9.7, 26.0],
  ["Bajgiel z salami", 329.0, 9.7, 21.0, 24.0],
  ["Mieszanka warzyw z serem białym typu środziemnomorskiego", 112.0, 4.0, 9.1, 2.6],
  ["Bao Burger", 184.0, 10.0, 4.4, 25.0],
  ["Kanapka Cezar", 258.0, 13.0, 13.0, 24.0],
  ["Szynka & jajko", 132.4, 3.3, 4.9, 12.0],
  ["Pizza Quattro Formaggi", 258.0, 13.0, 9.6, 29.0],
  ["falafel rollo", 264.0, 5.8, 15.0, 23.0],
  ["Kurczak, Makaron Orzo", 162.0, 7.9, 12.0, 5.2],
  ["Pyzy Z Mięsem", 174.0, 3.3, 8.6, 21.0],
  ["Panini z serem cheddar", 369.0, 12.0, 23.0, 28.0],
  ["Wegger", 287.0, 8.6, 13.0, 31.0],
  ["Pizza Margherita", 246.0, 11.7, 8.1, 30.7],
  ["Burger Po Zbóju", 276.9, 12.0, 15.1, 25.9],
  ["Ciastka Kruche", 481.0, 10.2, 30.0, 42.0]], "photos": {"kurczaker": "https://images.openfoodfacts.org/images/products/205/000/055/4995/front_pl.14.200.jpg", "meksykaner": "https://images.openfoodfacts.org/images/products/205/000/064/5372/front_pl.4.200.jpg", "Bajgiel z salami": "https://images.openfoodfacts.org/images/products/590/311/118/4339/front_en.21.200.jpg", "Mieszanka warzyw z serem białym typu środziemnomorskiego": "https://images.openfoodfacts.org/images/products/590/544/005/2389/front_pl.8.200.jpg", "Bao Burger": "https://images.openfoodfacts.org/images/products/590/830/891/1019/front_pl.3.200.jpg", "Kanapka Cezar": "https://images.openfoodfacts.org/images/products/858/602/010/0064/front_pl.5.200.jpg", "Szynka & jajko": "https://images.openfoodfacts.org/images/products/00228978/front_pl.4.200.jpg", "Pizza Quattro Formaggi": "https://images.openfoodfacts.org/images/products/400/208/434/5813/front_pl.3.200.jpg", "falafel rollo": "https://images.openfoodfacts.org/images/products/590/373/886/6274/front_pl.4.200.jpg", "Pizza Margherita": "https://images.openfoodfacts.org/images/products/400/208/492/4391/front_tr.4.200.jpg", "Burger Po Zbóju": "https://images.openfoodfacts.org/images/products/590/096/210/0808/front_pl.3.200.jpg"}})
const restaurantFoods=foodChains.flatMap(chain=>chain.items.map(row=>({chain,row})))
const foodWords=s=>norm(s).replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
function menuMatches(q){
 const words=foodWords(q).split(' ').filter(x=>x&&x!=='z')
 return restaurantFoods.filter(({chain,row})=>{
  const label=foodWords(row[0]+' '+chain.aliases)
  return words.every(x=>label.includes(x)||label.replaceAll(' ','').includes(x))
 }).sort((a,b)=>foodMatch(b.row[0],q)-foodMatch(a.row[0],q))
}
function restaurantPortion({chain,row}){
 const gram=chain.grams,baseName=chain.name+' · '+row[0]
popup('Twoja porcja',`<div class=fitStack><small>${chain.name} · ${chain.source||'Polska'}</small><h3>${esc(row[0])}</h3>
 <small>${gram?'100 g':'1 porcja'} · ${row[1]} kcal · ${macros(row)}</small>
 <form id=menuServing class=fitStack>${mealPicker()}<label class=fitStack>${gram?'Ilość (g)':'Liczba porcji'}<input type=number name=count min=0.01 max="${gram?5000:50}" step=any required inputmode=decimal value="${gram?100:1}"></label>
 <div class=fitRow>${(gram?[50,100,150,200]:[.25,.5,1,2]).map((x,i)=>`<button type=button data-count="${x}">${gram?x+' g':['¼','½','1','2'][i]}</button>`).join('')}</div>
 <div class=fitPanel aria-live=polite></div><button class=on>Dodaj do dziennika</button></form>
 <small>Dodatki i napój wpisz osobno. Receptura może się zmienić. <a target=_blank rel=noopener href="${chain.url}">${chain.source||'Tabela producenta'} · ${chain.date}</a></small></div>`)
 const form=document.getElementById('menuServing'),count=form.elements.count
 function update(){
  const n=+count.value/(gram?100:1),valid=count.validity.valid
  const entry=[baseName+(gram?' '+count.value+' g':' × '+n.toLocaleString('pl-PL')),...row.slice(1).map((v,i)=>i?round(v*n*10)/10:round(v*n))]
  form.querySelectorAll('[data-count]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.count===+count.value))
  form.querySelector('.fitPanel').innerHTML=valid?'<strong>'+entry[1]+' kcal</strong><small>'+macros(entry)+'</small>':'Sprawdź liczbę porcji.'
  form.querySelector('.on').disabled=!valid
  return valid?entry:null
 }
 form.oninput=update
 form.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{count.value=b.dataset.count;update()})
 form.onsubmit=e=>{
  e.preventDefault()
  const entry=update()
  if(!entry||!modal.open)return
  db.recentMeals=[row[0],...(db.recentMeals||[]).filter(n=>n!==row[0])].slice(0,4)
  entry[5]=gram?{baseName,grams:+count.value,unit:'g'}:{baseName,amount:+count.value}
  modal.close();add(entry,null,+form.elements.slot.value)
 }
 update()
}
function readyFoodBox(){
 return `<section class="box fitStack" id=readyFood>
 ${mealPicker()}
 <form id=foodSearch><input type=search aria-label="Nazwa dania lub produktu" placeholder="Np. chleb, skyr, Drwal…" maxlength=90 required><button class=on>Szukaj</button></form>
 <details id=brands><summary>Restauracje i sklepy · 6 marek</summary><div class=fitRow>${['Drwal','McDonald’s','KFC','Burger King','Pizza Hut','Subway','Żabka'].map(n=>`<button type=button>${n}</button>`).join('')}</div>
 </details><div id=personalFoods></div><div id=localMenu></div><div id=onlineMenu aria-live=polite></div>
 <small>Po wpisaniu 3 znaków i krótkiej pauzie wyszukujemy też w <a href="https://world.openfoodfacts.org/" target=_blank rel=noopener>Open Food Facts</a> (ODbL). Najpierw szukamy w Polsce. Liczą się nazwa, kompletność danych i liczba skanów. Porównaj z etykietą.</small></section>`
}
function onlineFood(p){
 const name=String(p.product_name_pl||p.product_name||'').trim(),code=gtin(String(p.code||''))
 const row=[name,...['energy-kcal','proteins','fat','carbohydrates'].map(k=>p.nutriments?.[k+'_100g'])]
 if(!name||!code||row.slice(1).some((v,i)=>v==null||v===''||!Number.isFinite(+v)||+v<0||+v>(i?100:1000)))return null
 const brand=String(p.brands||'').replace(/\bxx:/g,'').trim().slice(0,60)
 const pack=packageInfo(p)
 const values=row.slice(1).map(v=>round(+v*100)/100)
 const [kcal,protein,fat,carb]=values
 const suspect=protein+fat+carb>104||Math.abs(kcal-4*(protein+carb)-9*fat)>Math.max(40,kcal*.3)
 const errors=(p.data_quality_errors_tags||[]).some(tag=>/energy|nutrition|nutriment/.test(tag))
 const title=name.slice(0,130)
 const display=title+(brand&&!foodWords(title).includes(foodWords(brand))?' · '+brand:'')
 return {code,image:p.image_front_small_url||p.image_small_url,row:[display,...values],pack,name:title,brand,pl:!!(p.countries_tags||p.countries||[]).includes('en:poland'),
  scans:Math.max(0,Number(p.unique_scans_n)||0),complete:Math.min(1,Number(p.completeness)||0),warning:suspect||errors}
}
function foodMatch(name,q){
 const title=foodWords(name),term=foodWords(q)
 if(!term)return 0
 if(title===term)return 60
 if(title.startsWith(term+' '))return 48
 if(title.startsWith(term))return 43
 if((' '+title+' ').includes(' '+term+' '))return 38
 if(title.includes(term)||title.replaceAll(' ','').includes(term.replaceAll(' ','')))return 32
 const tokens=term.split(' ')
 return 25*tokens.filter(x=>title.includes(x)).length/tokens.length
}
function rankedFoods(items,q){
 const groups=new Map(),seen=new Set()
 const scored=items.map(x=>{
  const match=Math.max(foodMatch(x.name,q),foodMatch(x.row[0],q),foodMatch(x.brand,q))
  const popularity=Math.min(12,Math.log2(x.scans+1)*2)
  const score=match+popularity+8*x.complete+(x.pl?8:0)+(x.pack.size?4:0)+(x.brand?3:0)-(x.warning?40:0)
  return {...x,score}
 }).sort((a,b)=>b.score-a.score)
 for(const x of scored){
  if(seen.has(x.code))continue
  seen.add(x.code)
  // Group packaging variants without losing the barcode or its own nutrition values.
  const brand=foodWords(x.brand)
  let name=foodWords(x.name.replace(/\b\d+(?:[.,]\d+)?\s*(?:kg|g|ml|cl|l)\b/gi,' '))
  if(brand)name=(' '+name+' ').replace(' '+brand+' ',' ').trim()
  const key=[name,brand,x.pack.unit].join('|')
  if(groups.has(key))groups.get(key).variants.push(x)
  else groups.set(key,{...x,variants:[]})
 }
 return [...groups.values()]
}
const offCache=new Map()
function bindFoodSearch(){
 const form=document.getElementById('foodSearch'),input=form.querySelector('input')
 const personal=document.getElementById('personalFoods')
 const local=document.getElementById('localMenu'),online=document.getElementById('onlineMenu')
 let request,pending
 function productButton(item,select,withCode=false){
  const {row,chain,pack,pl,scans,warning}=item,b=document.createElement('button')
  b.type='button';b.className='menuResult'
  if(item.i!=null){
   b.dataset.product=item.i
   b.innerHTML=`<span>${esc(row[0])}<small>${item.label} · 100 ${foodUnit(item.i)}</small></span><strong>${row[1]} kcal</strong>`
   b.onclick=()=>localPortion(item.i)
   return b
  }
  const basis=chain?chain.name+(chain.grams?' · 100 g':' · 1 porcja'):'100 '+pack.unit+(pack.size?' · opak. '+pack.size+' '+pack.unit:'')+(pl?' · PL':'')
  const note=chain?chain.source||'Tabela producenta':warning?'Sprawdź dane na etykiecie':scans?'Unikalne skany · '+scans.toLocaleString('pl-PL'):''
  b.innerHTML=`<span>${esc(row[0])}<small>${basis}</small>${note?'<small class="'+(warning?'checkFood':chain?'menuSource':'')+'">'+note+'</small>':''}${withCode?'<small>Kod '+item.code+'</small>':''}</span><strong>${row[1]} kcal</strong>`
  foodPhoto(b,item.image||chain?.photos?.[row[0]])
  b.onclick=()=>select(item)
  return b
 }
 function results(container,items,select,limit=5){
  container.replaceChildren()
  function append(offset){
   for(const item of items.slice(offset,offset+limit)){
    const others=item.variants||[]
    container.append(productButton(item,select,others.length>0))
    if(others.length){
     const details=document.createElement('details')
     details.innerHTML='<summary>Inne warianty i kody ('+others.length+')</summary>'
     for(const other of others)details.append(productButton(other,select,true))
     container.append(details)
    }
   }
   if(items.length>offset+limit){
    const more=document.createElement('button')
    more.textContent='Pokaż więcej ('+(items.length-offset-limit)+')'
    more.onclick=()=>{more.remove();append(offset+limit)}
    container.append(more)
   }
  }
  append(0)
 }
 function showLocal(){
  clearTimeout(pending);request?.abort();request=null;online.replaceChildren()
  const q=input.value.trim()
  const names=db.recentMeals||[]
  const saved=localFoods(q)
  const menu=q?menuMatches(q):restaurantFoods
  const recent=names.map(name=>menu.find(x=>x.row[0]===name)).filter(Boolean)
  const items=foodWords(q)?menu.filter(x=>!recent.includes(x)):[]
  const priority=[...saved.filter(x=>x.tier<2),...recent,...saved.filter(x=>x.tier===2)]
  results(personal,priority,restaurantPortion,6)
  results(local,items,restaurantPortion)
  document.getElementById('brands').hidden=!!q
  if(foodWords(q).length>=3){
   const key=q.toLowerCase()
   if(offCache.has(key))showOnline(offCache.get(key))
   else{
    online.textContent='Szukam produktów…'
    pending=setTimeout(()=>{if(form.isConnected)search()},600)
   }
  }else if(!items.length&&!priority.length&&q)online.textContent='Wpisz co najmniej 3 znaki lub kliknij Szukaj.'

 }
 function showOnline(items){
  const knownCodes=new Set(localFoods(input.value).map(x=>db.savedFoods[x.i-startSaved]?.code).filter(Boolean))
  items=items.flatMap(item=>{
   const [first,...variants]=[item,...(item.variants||[])].filter(x=>!knownCodes.has(x.code))
   return first?[{...first,variants}]:[]
  })
  results(online,items,({code,row,pack})=>{
   const known=db.savedFoods.find(x=>x.code===code)
   scanBox();barcodeForm.elements.code.value=code
   scanNote.innerText=known?'Zapisana etykieta':'Open Food Facts'
   portionPrompt(code,known?.row||row,known?.pack||pack)
   if(!(known?.pack||pack).size&&document.getElementById('portionForm')){
    const mode=portionForm.elements.mode
    mode.value='direct';mode.onchange()
   }
  })
  online.insertAdjacentHTML('afterbegin','<small>Open Food Facts · '+(items.length?'produkty z pełnym makro':'brak pełnych wyników. Spróbuj innej nazwy lub zeskanuj kod.')+'</small>')

 }
 document.querySelector('#readyFood select[name=slot]').onchange=e=>{slotDay=today();mealSlot=+e.target.value}
 input.oninput=showLocal
 document.querySelectorAll('#readyFood .fitRow button').forEach(b=>b.onclick=()=>{input.value=b.textContent;document.getElementById('brands').open=false;showLocal()})
 form.onsubmit=e=>{e.preventDefault();clearTimeout(pending);return search()}
 async function search(){
  const q=input.value.trim().toLowerCase()
  if(foodWords(q).length<2){online.textContent='Wpisz co najmniej dwa znaki.';return}
  if(offCache.has(q))return showOnline(offCache.get(q))
  if(request&&!request.signal.aborted)return
  const controller=request=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),12000)
  online.textContent='Szukam w Open Food Facts…'
  try{
   const fields='code,product_name,product_name_pl,brands,nutriments,quantity,product_quantity,product_quantity_unit,countries,unique_scans_n,completeness,data_quality_errors_tags,image_front_small_url,image_small_url'
   const phrase=q.replace(/[^\p{L}\p{N} ]/gu,' ').trim()
   async function load(address,key){
    const response=await fetch(address,{signal:controller.signal})
    if(!response.ok)throw Error()
    const rows=(await response.json())[key]
    return rows.map(onlineFood).filter(Boolean)
   }
   const query=text=>load('https://search.openfoodfacts.org/search?q='+encodeURIComponent(text)+'&page_size=40&fields='+fields,'hits')
   let rows
   try{
    rows=await query(phrase+' AND countries:"en:poland"')
    if(!rows.length&&!controller.signal.aborted)rows=await query(phrase)
   }catch{
    if(controller.signal.aborted)throw Error()
    rows=await load('https://world.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=30&fields='+fields+',countries_tags','products')
   }
   const items=rankedFoods(rows,q)
   if(controller!==request||!form.isConnected)return
   if(offCache.size>=25)offCache.delete(offCache.keys().next().value)
   offCache.set(q,items);showOnline(items)
  }catch{
   if(controller===request&&form.isConnected)online.textContent='Baza online nie odpowiada. Spróbuj za chwilę lub użyj skanera. Menu restauracji działa też offline.'
  }finally{clearTimeout(timeout);if(controller===request)request=null}
 }
 form.refreshProducts=showLocal
 showLocal()
}

function food(){
let date=new Date().toLocaleDateString('pl-PL');log=db.food[date]??=[]
let sums=[1,2,3,4].map(j=>round(log.reduce((s,x)=>s+(x[j]||0),0)*10)/10)
remaining=dailyEnergy().goal-sums[0]
const pane=n=>'data-pane='+n+(foodView===n?'':' hidden')
app.innerHTML=foodHead(sums)+`
<section ${pane(0)} class="box journal" data-date="${date}"><div class=line><h3>Dziennik posiłków</h3><span class=count>${log.length}</span></div>
${log.length?'<small>Przeciągnij wpis za uchwyt lub dotknij go, żeby przenieść.</small>':''}
${mealGroups()}</section>
<section ${pane(1)} class=foodAdd>
${readyFoodBox()}
<div class="box manualEntry"><details><summary>Wpisz własny posiłek</summary><form class=fields id=manual><input class=wide name=title placeholder="Nazwa posiłku" required>${field('cal','Kalorie', '',1)}${field('protein','Białko (g)',0,0,1000,.1)}${field('fat','Tłuszcze (g)',0,0,1000,.1)}${field('carb','Węglowodany (g)',0,0,1000,.1)}<button>Dodaj posiłek</button></form></details></div></section>
<section ${pane(2)}><section class="box fitStack mealShortcuts">${quickShelf()}</section>${foodTools()}
<details class="box dinnerMore"><summary>Propozycje obiadów i wykluczenia</summary><div class="line actions dinner"><h2>Obiad na dziś</h2><button class=on onclick="cookbook()">Książka przepisów</button><button onclick="dislikes()">Wykluczenia (${db.avoid.length})</button><div class="row actions"><select aria-label="Dieta" onchange="veggie=!!+this.value;db.veggie=veggie;save();suggest()"><option value=0>Wszystkie</option><option value=1 ${veggie?'selected':''}>Wegetariańskie</option></select><button id=moreIdeas onclick="suggest(true)">Inne propozycje</button></div></div><p id=hint></p><div id=ideas class=grid></div></details></section>
<section ${pane(3)} class="box summaryBox">${rings(sums,dailyEnergy().goal,log,date)}
<button onclick="calculator()">Oblicz cel</button>${burnPanel()}<details><summary>Ustaw własny cel kcal</summary><form onsubmit="event.preventDefault();resetSmart();db.flexKcal=false;db.goal=+this.goal.value;snapshotEnergy();save();render()"><input name=goal type=number min=1 required value="${db.goal}"><button>Zapisz</button></form></details></section>
<section ${pane(4)} class="box history" id=historyBox>${historyChart()}</section>`
app.querySelector('.miniMacros').hidden=foodView!==0
bindJournal()
bindFoodSearch()
manual.onsubmit=e=>{e.preventDefault();let [n,...v]=new FormData(e.target).values();add([n,...v.map(Number)])};suggest()}
const productAliases={kurczak:0,'filet z kurczaka':0,ryz:1,brokul:3,makaron:4,soczewica:5,ziemniak:8,ogorki:9,jajko:11,jajka:11,jaja:11,chleb:47,pomidory:13,twarog:14,skyr:16,banany:18,jablka:19,mleko:21,ciecierzyca:23,indyk:26,ser:27,'ser zolty':27,gouda:27,marchewka:28,jogurt:29,cheddar:32,szynka:42,tortilla:45,tortille:45,bulka:46,bulki:46,kuskus:49,olej:51,pieczarka:56,fasola:58,kukurydza:59}
function localFoods(query){
 const q=foodWords(query),recent=[...(db.recentFoods||[])]
 if(recent.length<6){
  const names=new Map(products.map(([name],i)=>[name,i]))
  for(const x of Object.values(db.food).flat().reverse()){
   const id=x[5]?.product??names.get(x[0].replace(/ [0-9.,]+ (g|ml)$/,''))
   if(id!==undefined&&!recent.includes(id))recent.push(id)
   if(recent.length>=6)break
  }
 }
 const tokens=q.split(' ').filter(Boolean)
 return products.flatMap((row,i)=>{
  const title=foodWords(row[0]),star=db.starFoods.indexOf(i),last=recent.indexOf(i)
  const alias=productAliases[q]===i
  if(!alias&&!tokens.every(t=>title.includes(t)||title.replaceAll(' ','').includes(t)))return []
  const tier=star>=0?0:last>=0?1:2
  return [{row,i,tier,order:tier===0?star:tier===1?last:0,score:alias?55:foodMatch(row[0],q),
   label:['★ Ulubione','Ostatnio używane',i>=startSaved?'Zapisany produkt':'Baza FORMY'][tier]}]
 }).sort((a,b)=>a.tier-b.tier||b.score-a.score||a.order-b.order||a.row[0].localeCompare(b.row[0],'pl'))
}
function localPortion(i){
 const [name,kcal]=products[i],saved=db.savedFoods[i-startSaved]
 const size=saved?.pack?.size
 const initial=db.lastGrams?.[i]||size||unitList(i)[0]?.weight||100
 popup('Twoja porcja',`<form id=lookup class=fitStack><h3>${esc(name)}</h3>
 <small>${kcal} kcal / 100 ${foodUnit(i)} · ${saved?'Zapisana etykieta':'Wartości orientacyjne'}</small>
 <button type=button id=starProduct></button>${mealPicker()}
 ${size?`<small>Opakowanie · ${size} ${foodUnit(i)}</small><div class="wide sizes">${[.25,.5,.75,1].map((x,j)=>`<button type=button data-fraction="${x}">${['¼','½','¾','100%'][j]}</button>`).join('')}</div>`:''}
 <input type=hidden name=grams><div id=lookupUnits></div>
 <div id=amount class=fitPanel aria-live=polite></div><button class=on>Dodaj do dziennika</button></form>`)
 const f=document.getElementById('lookup'),star=f.querySelector('#starProduct')
 function starLabel(){
  const active=db.starFoods.includes(i)
  star.textContent=active?'★ Usuń z ulubionych':'☆ Dodaj do ulubionych'
  star.setAttribute('aria-pressed',String(active))
 }
 star.onclick=()=>{
  db.starFoods=db.starFoods.includes(i)?db.starFoods.filter(x=>x!==i):[i,...db.starFoods]
  save();starLabel();document.getElementById('foodSearch')?.refreshProducts()
 }
 function preview(g){
  f.elements.grams.value=g
  const valid=g>0&&g<=100000
  f.querySelector('.on').disabled=!valid
  const row=['',...nutrients([[i,g]])]
  f.querySelector('#amount').innerHTML=valid?`<strong>${row[1]} kcal</strong><small>${macros(row)}</small>`:'Sprawdź wielkość porcji.'
 }
 starLabel()
 function portion(g){
  f.querySelector('#lookupUnits').replaceChildren(unitEditor(i,g,preview))
  preview(g)
 }
 f.querySelectorAll('[data-fraction]').forEach(b=>b.onclick=()=>portion(round(size*b.dataset.fraction*100)/100))
 portion(initial)
 f.onsubmit=e=>{
  e.preventDefault()
  const g=+f.elements.grams.value
  if(!modal.open||!(g>0&&g<=100000))return
  modal.close()
  add([name+' · '+displayAmount(i,g),...nutrients([[i,g]]),{baseName:name,grams:g,unit:foodUnit(i)}],i,+f.elements.slot.value)
 }
}
recipes.push(
['Wrap z indykiem i awokado',[[45,70],[26,140],[22,60],[9,60],[29,40],[2,5]],'Usmaż indyka na oliwie do pełnego ścięcia. Posmaruj tortillę jogurtem, dodaj mięso, ogórek i awokado. Zwiń.'],
['Wrap z jajkiem i szpinakiem',[[45,65],[11,110],[57,60],[13,90],[27,25],[33,5]],'Podduś szpinak na maśle, dodaj jajka i smaż do ścięcia. Przełóż na tortillę, dodaj pomidor i ser, zwiń.'],
['Wrap z tofu i hummusem domowym',[[45,65],[10,120],[23,70],[25,70],[55,3],[2,5]],'Zblenduj ciecierzycę z czosnkiem, oliwą i odrobiną wody. Posmaruj tortillę, dodaj zrumienione tofu oraz paprykę.'],
['Quesadilla z kurczakiem',[[45,90],[0,120],[32,35],[59,40],[25,60],[6,40]],'Usmaż kurczaka z papryką do pełnego ścięcia. Rozłóż na tortilli z passatą, kukurydzą i cheddarem. Złóż i podpiecz z obu stron.'],
['Burrito z wołowiną',[[45,70],[40,100],[48,80],[58,60],[13,70],[29,30]],'Dokładnie usmaż mięso. Dodaj fasolę i ugotowany ryż. Przełóż na tortillę, dodaj pomidora oraz jogurt i zwiń.'],
['Kurczak w sosie orzechowym',[[0,150],[1,60],[20,20],[3,140],[55,4]],'Ugotuj ryż i brokuły. Podduś kurczaka z czosnkiem do pełnego ścięcia. Rozprowadź masło orzechowe w gorącej wodzie i wymieszaj z mięsem.'],
['Makaron z indykiem i szpinakiem',[[4,80],[26,130],[57,80],[34,30],[55,4],[2,5]],'Ugotuj makaron. Na oliwie dokładnie usmaż indyka, dodaj czosnek i szpinak. Wlej śmietankę, podgrzej i połącz z makaronem.'],
['Burger wołowy z sosem jogurtowym',[[46,80],[40,140],[32,20],[9,40],[13,60],[29,30],[53,10]],'Uformuj kotlet i dokładnie usmaż w środku. Roztop na nim ser. Złóż burgera z warzywami i sosem z jogurtu oraz ketchupu.'],
['Schab z pieczarkami i kaszą',[[41,150],[24,70],[56,140],[54,50],[2,8]],'Ugotuj kaszę. Pokrój schab w paski i dokładnie usmaż z cebulą. Dodaj pieczarki, duś do miękkości.'],
['Pieczone ziemniaki z twarożkiem',[[8,320],[14,150],[29,50],[9,100],[55,3],[2,6]],'Pokrój ziemniaki, skrop oliwą i piecz w 200°C do miękkości. Rozgnieć twaróg z jogurtem, ogórkiem i czosnkiem.'],
['Ryż smażony z jajkiem',[[48,180],[11,110],[28,70],[59,50],[54,40],[51,8]],'Podsmaż cebulę, marchew i kukurydzę. Dodaj ugotowany ryż i jajka. Mieszaj, aż jajka się zetną i ryż będzie gorący.'],
['Pizza na tortilli',[[45,70],[6,60],[35,80],[42,60],[56,60]],'Posmaruj tortillę passatą. Ułóż szynkę, cienko pokrojone pieczarki i mozzarellę. Piecz w 200°C do roztopienia sera.'],
['Kuskus z ciecierzycą',[[49,65],[23,130],[13,100],[9,80],[2,8]],'Przygotuj kuskus według instrukcji. Dodaj ciecierzycę, pokrojone warzywa i oliwę.'],
['Indyk z ziemniakami i mizerią',[[26,160],[8,280],[9,150],[29,60],[51,8]],'Ugotuj ziemniaki. Dokładnie usmaż indyka na oleju. Pokrój ogórka w plastry i wymieszaj z jogurtem.'],
['Penne z mozzarellą i pomidorami',[[4,80],[35,70],[6,150],[55,5],[2,5]],'Ugotuj penne. Podgrzej passatę z oliwą i czosnkiem. Dodaj makaron i porwaną mozzarellę.'])
const eligibleMeal=r=>allowed(r)&&(!veggie||!r[1].some(([i])=>[0,7,15,26,30,40,41,42,43,44,110,111,112,113].includes(i)))
recipes.push(
 ['Wrap gyros z sosem czosnkowym',[[45,70],[0,150],[9,80],[13,80],[54,20],[29,60],[55,4],[51,5]],'Pokrój kurczaka w paski, dopraw oregano i słodką papryką. Usmaż do pełnego ścięcia. Wymieszaj jogurt z czosnkiem. Posmaruj tortillę sosem, dodaj mięso i pokrojone warzywa, zwiń.'],
 ['Chrupiący wrap z kurczakiem w płatkach',[[45,65],[0,140],[17,25],[29,50],[53,15],[9,70],[51,5]],'Obtocz paski kurczaka w połowie jogurtu i pokruszonych płatkach. Skrop olejem, piecz w 200°C do 74°C w środku. Zawiń z ogórkiem i sosem z reszty jogurtu i ketchupu.'],
 ['Makaron z kurczakiem w sosie cheddar',[[4,80],[0,130],[32,35],[21,100],[3,130],[51,5]],'Ugotuj makaron, na ostatnie kilka minut dorzuć różyczki brokułu. Usmaż kawałki kurczaka do pełnego ścięcia. Dolej mleko, zmniejsz ogień i rozpuść starty cheddar. Wymieszaj z makaronem i brokułem.'],
 ['Domowy kebab na frytkach',[[8,300],[44,160],[2,8],[9,80],[13,100],[29,65],[55,4]],'Ziemniaki pokrój w słupki, wymieszaj z połową oliwy i piecz w 210°C do zrumienienia. Mięso bez kości dopraw kuminem, pokrój i usmaż na reszcie oliwy do 74°C w środku. Dodaj warzywa i jogurt z czosnkiem.'],
 ['Miska cheeseburgerowa',[[40,130],[8,250],[32,25],[9,90],[13,90],[54,30],[53,20],[29,35]],'Upiecz kostki ziemniaków na papierze w 210°C do miękkości. Dokładnie wysmaż wołowinę z cebulą, posyp serem. Podaj z ziemniakami, ogórkiem, pomidorem i sosem z ketchupu i jogurtu.'],
 ['Tacos z wołowiną i kukurydzą',[[45,80],[40,120],[59,60],[13,100],[22,40],[54,30]],'Wysmaż mięso z cebulą i kuminem, dodaj odsączoną kukurydzę. Podgrzej małe tortille, nałóż farsz, pomidora i rozgniecione awokado. Złóż na pół.'],
 ['Zapiekanka makaronowa z szynką',[[4,80],[42,100],[56,120],[35,60],[6,140],[54,40]],'Ugotuj makaron o dwie minuty krócej niż na opakowaniu. Podduś cebulę i pieczarki z passatą, dodaj szynkę i makaron. Posyp mozzarellą i zapiekaj w 190°C około 15 minut.'],
 ['Kurczak miodowo-czosnkowy z ryżem',[[0,160],[1,70],[66,12],[55,5],[51,6],[28,90],[3,100]],'Ugotuj ryż i warzywa. Na oleju dokładnie usmaż kurczaka. Dodaj czosnek, miód i dwie łyżki wody. Mieszaj chwilę na małym ogniu, aż sos oblepi mięso.'],
 ['Klopsiki wołowe w passacie',[[40,140],[17,15],[6,180],[54,40],[55,4],[4,70]],'Wyrób mięso z drobnymi płatkami i łyżką wody. Małe kulki duś pod przykryciem w passacie z cebulą i czosnkiem do 71°C w środku. Podaj z ugotowanym makaronem.'],
 ['Papryka faszerowana indykiem',[[25,240],[26,140],[48,120],[6,90],[35,40],[2,5]],'Przekrój paprykę i usuń gniazda nasienne. Na oliwie dokładnie usmaż drobno pokrojonego indyka. Połącz z ugotowanym ryżem i passatą. Napełnij połówki, posyp mozzarellą i piecz w 190°C do miękkości.'],
 ['Schab po myśliwsku z ziemniakami',[[41,150],[8,260],[56,120],[54,50],[34,30],[51,5]],'Ugotuj ziemniaki. Cienkie plastry schabu obsmaż z obu stron. Dodaj cebulę, pieczarki i trochę wody. Duś do miękkości i pełnego ugotowania mięsa. Zabiel śmietanką.'],
 ['Indyk z kuskusem i pomarańczą',[[26,150],[49,65],[62,120],[57,60],[2,6],[64,12]],'Zalej kuskus wrzątkiem według instrukcji. Dokładnie usmaż paski indyka na oliwie, dodaj szpinak. Wymieszaj z kaszą, kawałkami obranej pomarańczy i migdałami.'],
 ['Krem brokułowy z grzankami',[[3,260],[8,120],[54,35],[55,4],[37,120],[12,60],[2,5]],'Zeszklij cebulę i czosnek na oliwie. Dodaj ziemniaki i tyle wody, by je przykryć. Po 10 minutach dodaj brokuł. Gotuj do miękkości, zmiksuj z serkiem i podaj z opieczonym chlebem.'],
 ['Curry z soczewicy i szpinaku',[[5,170],[6,150],[57,80],[54,50],[1,55],[29,50],[51,5]],'Ugotuj ryż. Na oleju podsmaż cebulę z curry. Dodaj ugotowaną soczewicę i passatę, duś 8 minut. Dodaj szpinak, zdejmij z ognia i podaj z jogurtem.'],
 ['Quesadilla z fasolą i cheddarem',[[45,70],[58,120],[32,40],[59,45],[25,70],[6,35]],'Rozgnieć ugotowaną fasolę z passatą. Rozsmaruj na połowie tortilli, dodaj paprykę, kukurydzę i cheddar. Złóż i zrumień z obu stron na suchej patelni.'],
 ['Makaron z pesto szpinakowo-orzechowym',[[4,80],[57,65],[65,18],[2,8],[55,3],[37,100]],'Ugotuj makaron i zachowaj kilka łyżek wody. Zmiksuj umyty szpinak, orzechy, oliwę, czosnek i serek. Połącz z makaronem, rozrzedzając sos wodą z gotowania.'],
 ['Tofu w sosie orzechowym z brokułem',[[10,160],[3,150],[1,55],[20,20],[55,4],[51,5]],'Ugotuj ryż i brokuł. Osusz tofu, pokrój i zrumień na oleju. Rozprowadź masło orzechowe w gorącej wodzie z czosnkiem. Podgrzej z tofu i brokułem, podaj z ryżem.'],
 ['Placki ziemniaczane z serkiem wiejskim',[[8,280],[11,55],[50,20],[54,30],[51,10],[37,150],[9,80]],'Zetrzyj ziemniaki i cebulę, odciśnij wodę. Dodaj jajko i mąkę. Smaż cienkie placki z obu stron, aż środek się zetnie. Podaj z serkiem i ogórkiem.'],
 ['Pierogi leniwe z truskawkami',[[14,170],[11,50],[50,50],[60,140],[29,40]],'Rozgnieć twaróg z jajkiem, wmieszaj mąkę. Uformuj wałki i pokrój ukośnie. Gotuj partiami w lekko wrzącej wodzie około 3 minuty od wypłynięcia, aż środek będzie ugotowany. Podaj z truskawkami i jogurtem.'],
 ['Ryż zapiekany z jabłkiem i twarogiem',[[48,180],[19,170],[14,120],[21,60],[65,12],[66,8]],'Wymieszaj ugotowany ryż z mlekiem i twarogiem. Przełóż do naczynia, przykryj startym jabłkiem i cynamonem. Piecz w 180°C około 20 minut. Dodaj orzechy i miód.']
)
evening.push(
 ['Zapiekanki z pieczarkami',[[46,85],[56,150],[27,40],[54,30],[53,15]],'Podduś pieczarki i cebulę z łyżką wody, odparuj. Ułóż na połówkach bułki, posyp serem. Zapiecz w 200°C do roztopienia sera. Podaj z ketchupem.'],
 ['Roladki z tortilli z szynką',[[45,65],[42,75],[14,70],[29,20],[9,70],[57,25]],'Rozetrzyj twaróg z jogurtem. Posmaruj tortillę, ułóż szynkę, szpinak i paski ogórka. Zwiń ciasno i pokrój na roladki.'],
 ['Sałatka z kurczakiem i grzankami',[[0,140],[57,60],[13,120],[12,50],[29,55],[55,3],[2,5]],'Dokładnie usmaż kurczaka na oliwie. Opiecz chleb i pokrój w kostkę. Połącz z umytym szpinakiem i pomidorem. Polej jogurtem z czosnkiem.'],
 ['Omlet z mozzarellą i pomidorem',[[11,110],[35,50],[13,100],[57,40],[2,4]],'Podduś szpinak i pomidora na oliwie. Wlej roztrzepane jajka, dodaj mozzarellę i smaż pod przykryciem do ścięcia jajek.'],
 ['Pasta z czerwonej fasoli na grzankach',[[58,130],[12,75],[55,3],[2,6],[25,100]],'Zblenduj ugotowaną fasolę z oliwą, czosnkiem i odrobiną wody. Posmaruj grzanki i dodaj paski papryki.'],
 ['Kuskus z serkiem i warzywami',[[49,50],[37,150],[9,80],[25,90],[59,40]],'Przygotuj kuskus według instrukcji. Przestudź i wymieszaj z serkiem, odsączoną kukurydzą i pokrojonymi warzywami.'],
 ['Tosty z indykiem i serem',[[47,80],[26,100],[27,40],[13,70],[51,4.5]],'Cienkie plastry indyka dokładnie usmaż na oleju. Włóż między kromki z serem i pomidorem, zapiecz w opiekaczu.'],
 ['Makaron na słodko z malinami',[[4,65],[14,100],[29,50],[63,110],[66,8]],'Ugotuj makaron. Rozgnieć twaróg z jogurtem i miodem. Wymieszaj z makaronem i dodaj maliny.']
)
const breakfasts=[
 ['Nocna owsianka z borówkami',[[17,50],[16,150],[21,80],[61,90],[64,12]],'Wymieszaj płatki ze skyrem i mlekiem. Przykryj i wstaw na noc do lodówki. Rano dodaj borówki i migdały.'],
 ['Placuszki bananowe ze skyrem',[[18,110],[11,55],[17,45],[16,100],[51,4]],'Zmiksuj banana, jajko i płatki. Smaż małe placuszki na oleju z obu stron do ścięcia środka. Podaj ze skyrem.'],
 ['Jajecznica ze szpinakiem i szynką',[[11,110],[42,50],[57,60],[33,5],[12,70]],'Podgrzej szynkę i szpinak na maśle. Dodaj jajka i mieszaj do ścięcia. Podaj z chlebem.'],
 ['Tosty francuskie z truskawkami',[[47,80],[11,55],[21,50],[33,5],[60,130],[16,80]],'Namocz chleb w jajku roztrzepanym z mlekiem. Smaż na maśle z obu stron do pełnego ścięcia jajka. Podaj ze skyrem i truskawkami.'],
 ['Bułka z pastą jajeczną',[[46,75],[11,100],[29,30],[9,70],[52,8]],'Ugotuj jajka na twardo, obierz i posiekaj. Wymieszaj z jogurtem i majonezem. Nałóż na bułkę i przykryj ogórkiem.'],
 ['Owsianka jabłkowa z orzechami',[[17,55],[21,180],[19,130],[65,15]],'Gotuj płatki w mleku z połową startego jabłka do zgęstnienia. Dodaj cynamon, resztę jabłka i orzechy.'],
 ['Śniadaniowa tortilla z jajkiem i fasolą',[[45,65],[11,100],[58,70],[13,70],[2,4]],'Podgrzej ugotowaną fasolę na oliwie. Dodaj jajka i mieszaj do ścięcia. Zawiń w ciepłą tortillę z pokrojonym pomidorem.']
]
const snacks=[
 ['Koktajl truskawkowy na kefirze',[[38,200],[60,130],[18,60]],'Zmiksuj umyte truskawki, banana i kefir. Podawaj schłodzone.'],
 ['Jabłko z kremem orzechowym',[[19,150],[20,15],[16,80]],'Wymieszaj skyr z masłem orzechowym. Pokrój jabłko w łódeczki i maczaj w kremie.'],
 ['Deser malinowy z czekoladą',[[16,150],[63,80],[68,12]],'Rozgnieć połowę malin. Układaj na przemian skyr i mus. Dodaj całe maliny i startą czekoladę.'],
 ['Warzywa z pastą z ciecierzycy',[[23,80],[2,5],[55,2],[28,80],[9,90]],'Zmiksuj ugotowaną ciecierzycę z oliwą, czosnkiem i łyżką wody. Podaj z marchewką i ogórkiem w słupkach.'],
 ['Serek wiejski z borówkami i migdałami',[[37,150],[61,70],[64,10]],'Dodaj umyte borówki do serka. Posiekaj migdały i posyp nimi wierzch.']
]
function cookbook(){
 const levels=[100,200,300,400,500,600,700,800,900,1000]
 const options=prefix=>levels.map(n=>`<option value="${n}">${prefix} ${n} kcal</option>`).join('')
 popup('Książka przepisów',`<div class=fitStack id=recipeBook>
 <input type=search aria-label="Szukaj przepisu" id=mealSearch placeholder="Danie lub składniki, np. ryż kurczak">
 <div class=recipeRange>
 <select aria-label="Minimum kcal na porcję" id=calFrom><option value="0">Od 0 kcal</option>${options('Od')}</select>
 <select aria-label="Maksimum kcal na porcję" id=calTo><option value="">Bez limitu</option>${options('Do')}</select></div>
 <div class=recipeActions><button type=button id=highProtein aria-pressed=false>Od 30 g białka</button><button type=button id=resetRecipes>Wyczyść filtry</button></div>
 <small id=recipeCount aria-live=polite></small></div><div id=mealList></div>`)
 const book=document.getElementById('recipeBook'),list=document.getElementById('mealList')
 const search=book.querySelector('input'),low=book.querySelector('#calFrom'),high=book.querySelector('#calTo'),protein=book.querySelector('#highProtein')
 const entries=[...breakfasts,...recipes,...evening,...snacks].filter(eligibleMeal).map(r=>({
  r,values:nutrients(r[1]),words:norm([r[0],...r[1].map(([j])=>products[j][0])].join(' '))
 })).sort((a,b)=>a.r[0].localeCompare(b.r[0],'pl'))
 function refresh(){
  const q=norm(search.value.trim()).split(/[,\s]+/)
  const min=+low.value,max=high.value?+high.value:Infinity
  const hits=entries.filter(({words,values:[kcal,p]})=>kcal>=min&&kcal<=max&&
   (protein.getAttribute('aria-pressed')!=='true'||p>=30)&&q.every(x=>words.includes(x)))
  if(min||high.value)hits.sort((a,b)=>a.values[0]-b.values[0])
  book.querySelector('#recipeCount').textContent='Wyniki · '+hits.length+' · Wartości na porcję'
  list.innerHTML=hits.map(({r,values:[kcal,p]},i)=>`<button data-dish="${i}"><span>${esc(r[0])}<small>${p} g białka</small></span><strong>${kcal} kcal</strong></button>`).join('')||'<p>Brak pasujących dań. Zmień zakres, składniki lub wykluczenia.</p>'
  list.onclick=e=>{
   const button=e.target.closest('[data-dish]')
   if(button)editLunch(hits[+button.dataset.dish].r)
  }
 }
 book.oninput=e=>{
  if(high.value&&+low.value>+high.value){
   if(e.target===low)high.value=''
   else low.value='0'
  }
  refresh()
 }
 protein.onclick=()=>{protein.setAttribute('aria-pressed',String(protein.getAttribute('aria-pressed')!=='true'));refresh()}
 book.querySelector('#resetRecipes').onclick=()=>{
  search.value='';low.value='0';high.value='';protein.setAttribute('aria-pressed','false');refresh()
 }
 refresh()
}
function lunchRow(name,items,portions){
let active=items.filter(([,g])=>g>0)
return [name,...nutrients(active.map(([i,g])=>[i,g/portions])),{items:active,portions}]}
function mealDetails(x){
if(!x[5]?.items)return ''
let {items,portions}=x[5]
return `<details class=mealDetails><summary>Skład porcji</summary><small>${items.map(([i,g])=>esc(products[i][0])+' · '+displayAmount(i,g/portions)).join('<br>')}</small></details>`}
function foodUnit(i){return [21,38,39,103,107].includes(+i)?'ml':db.savedFoods[i-startSaved]?.pack?.unit||'g'}
// Gramatura pozostaje wspólną podstawą makro, zapasów i zakupów.
db.unitWeights??={}
function pieceFor(name){
 const n=norm(name)
 if(/kanapk|salatk|pizza|burger|zapiekank|z szynk|z serem|tosty z|sos |smarow|tart[y a]|mielon|gotowe danie/.test(n))return
 if(/^pieczywo chrupkie/.test(n))return ['kromka',10,'kromki','kromek']
 if(/\b(chleb|pieczywo|bread)\b/.test(n))return ['kromka',/tostow/.test(n)?25:/zytni/.test(n)?35:40,'kromki','kromek']
 if(/szynk|poledwica drobiowa|mortadel|salami|boczek.*plastr|wedlina/.test(n))return ['plaster',/salami/.test(n)?8:15,'plastry','plastrów']
 if(/gouda|cheddar|edam|ser zolty|ser.*plastr/.test(n))return ['plaster',20,'plastry','plastrów']
 if(/czosnek/.test(n))return ['ząbek',4,'ząbki','ząbków']
 if(/czekolada mleczna/.test(n))return ['kostka',6,'kostki','kostek']
 const units=[[/^pita pszenna/,75],[/^wafle ryzowe/,10],[/^kiwi$/,90],[/^gruszka$/,150],[/^cukinia$/,300],[/^batat$/,250],[/^ogorek kiszony$/,60],[/^rzodkiewka$/,15],[/^jaj(k|a)/,55],[/^bulka|kajzerka/,75],[/^tortill|^wrap pszenny/,70],[/^banan$/,110],[/^jablko$/,150],[/^awokado$/,140],[/^pomarancza$/,160],[/^pomidor$/,140],[/^ogorek$/,180],[/^marchew$/,80],[/^cebula$/,100],[/^papryka$/,160],[/^ziemniaki$/,100],[/^pieczarki$/,20],[/^kielbasa slaska$/,100]]
 const match=units.find(([re])=>re.test(n))
 if(match)return ['sztuka',match[1],'sztuki','sztuk']
}
function unitList(i){
 const name=products[i][0],unit=foodUnit(i),piece=unit==='g'&&pieceFor(name)
 const spoon=spoonWeight(name,unit)
 const options=piece?[piece]:[]
 if(spoon)options.push(['łyżeczka',spoon,'łyżeczki','łyżeczek'],['łyżka',round(spoon*30)/10,'łyżki','łyżek'])
 return options.map(([label,weight,few,many])=>({label,weight:db.unitWeights[i+'-'+label]||weight,few,many}))
}
function recipeAmount(i,g){
 if(![11,12,27,32,42,45,46,47,55,87,88,90,112,113].includes(i))return Math.max(1,round(g))
 const weight=unitList(i)[0].weight
 return +((Math.max(1,round(g/weight))*weight).toFixed(2))
}
function unitCount(n,u){
 const v=+n.toFixed(2),plural=Number.isInteger(v)&&v%10>=2&&v%10<=4&&!(v%100>=12&&v%100<=14)
 return v.toLocaleString('pl-PL')+' '+(v===1?u.label:plural||!Number.isInteger(v)?u.few:u.many)
}
function displayAmount(i,g){
 const u=unitList(i)[0],base=g.toLocaleString('pl-PL',{maximumFractionDigits:2})+' '+foodUnit(i)
 return u&&g>0&&g/u.weight>=.01&&g/u.weight<=(u.label.startsWith('łyż')?6:30)?'ok. '+unitCount(g/u.weight,u)+' ('+base+')':base
}
function unitEditor(i,g,onValue){
 const options=unitList(i),base=foodUnit(i)
 const box=document.createElement('div')
 box.className='unitEditor'
 const chosen=options.findIndex(u=>!u.label.startsWith('łyż')||g===null||g/u.weight<=3)
 box.innerHTML=`<div class=unitLine><input class=unitQty type=number min=0 step=any inputmode=decimal required>
 <select aria-label="Jednostka">${options.map((u,j)=>`<option value="${j}">${u.label}</option>`).join('')}<option value="-1">${base}</option></select></div>
 <details><summary></summary><label>Waga jednej miary (${base})<input class=unitFactor type=number min=0.01 max=10000 step=any inputmode=decimal></label></details>`
 const qty=box.querySelector('.unitQty'),mode=box.querySelector('select'),factor=box.querySelector('.unitFactor'),detail=box.querySelector('details')
 qty.setAttribute('aria-label','Ilość · '+products[i][0])
 mode.value=chosen
 mode.disabled=!options.length
 function hint(){
  const u=options[+mode.value]
  detail.hidden=!u
  if(u)box.querySelector('summary').textContent=(g===null?'':('≈ '+g.toLocaleString('pl-PL')+' '+base+' · '))+'1 '+u.label+' ≈ '+u.weight.toLocaleString('pl-PL')+' '+base+' · Zmień'
 }
 function sync(){
  const u=options[+mode.value]
  factor.disabled=!u
  factor.value=u?.weight||''
  qty.value=g===null?'':+(g/(u?.weight||1)).toFixed(2)
  hint()
 }
 function change(){
  g=round(+qty.value*(options[+mode.value]?.weight||1)*100)/100
  hint();onValue(g)
 }
 mode.oninput=sync
 qty.oninput=change
 factor.oninput=()=>{
  const u=options[+mode.value]
  if(!u||!factor.value||!factor.validity.valid)return
  db.unitWeights[i+'-'+u.label]=u.weight=+factor.value
  for(const {item,count} of pieceDefaults)if(item[0]===+i)item[1]=+(count*u.weight).toFixed(2)
  save();change()
 }
 factor.onblur=()=>{factor.value=options[+mode.value]?.weight||''}
 sync()
 return box
}
function editLunch([name,items,recipe,count=1],index=-1,slot=currentSlot()){
let draft=items.map(([i,g])=>[i,g])
popup(esc(name)||'Nowy przepis',`<p>${esc(recipe)}</p><small>Wpisz ilości dla całego dania. Miary są orientacyjne. Dotknij przelicznika, żeby go zmienić. Mięso zważ przed obróbką. Wpisz 0, by pominąć składnik.</small>
<form id=lunchEdit>${mealPicker(slot)}<label>Nazwa<input id=recipeTitle maxlength=90 required></label><div id=lunchItems></div><div class="row"><select aria-label="Dodatkowy składnik" name=extra>${products.map(([n],i)=>`<option value="${i}">${esc(n)}</option>`).join('')}</select><button type=button id=extraBtn>+ Składnik</button></div>
<label>Liczba równych porcji<input name=servings type=number min=1 max=100 value="${count}" required></label>
<div class=cue id=lunchTotal aria-live=polite></div><button class=on type=submit>Zapisz jedną porcję</button><div class=fitRow><button type=button id=saveMeal>${index<0?'Zapisz przepis':'Aktualizuj przepis'}</button><button type=button id=shopMeal>+ Lista zakupów</button></div></form>`)
modal.scrollTop=0
let f=lunchEdit
const title=f.querySelector('#recipeTitle')
title.value=name
f.querySelector('#saveMeal').onclick=()=>{
 const row=recalc()
 if(!row)return msg('Podaj nazwę, ilości i liczbę porcji')
 db.myMeals[index<0?db.myMeals.length:index]=[row[0],row[5].items,recipe,row[5].portions]
 save();render();myKitchen()
}
f.querySelector('#shopMeal').onclick=()=>{
 const row=recalc()
 if(!row)return msg('Podaj nazwę, ilości i liczbę porcji')
 planDish(row[0],row[5].items)
}
function paint(){
lunchItems.replaceChildren(...draft.map(([i,g],j)=>{
 const row=document.createElement('div')
 row.className='unitIngredient'
 row.innerHTML='<b>'+esc(products[i][0])+'</b>'
 row.append(unitEditor(i,g,v=>{draft[j][1]=v;recalc()}))
 return row
}))}
function recalc(){
let count=+f.elements.servings.value
let ok=title.value.trim()&&f.checkValidity()&&draft.some(([,g])=>g>0)&&draft.every(([,g])=>g<=50000)
f.querySelector('[type=submit]').disabled=!ok
if(!ok){lunchTotal.innerText='Uzupełnij składniki i liczbę porcji.';return}
let row=lunchRow(title.value.trim(),draft,count)
lunchTotal.innerHTML=`<strong>Porcja · ${row[1]} kcal</strong><br>${macros(row)}<br><small>Całość · ${nutrients(draft)[0]} kcal</small>`
return row}
f.oninput=recalc
extraBtn.onclick=()=>{let i=+f.elements.extra.value,j=draft.findIndex(([id])=>id===i)
if(j<0){j=draft.push([i,0])-1;paint()}
let input=lunchItems.querySelectorAll('.unitQty')[j];input.focus();input.select()}
f.onsubmit=e=>{e.preventDefault();let x=recalc();if(x&&modal.open){modal.close();add(x,null,+f.elements.slot.value)}}
paint();recalc()}
function suggest(next=false){
choices=matchMeals()
if(!choices.length){hint.innerText="Brak pasujących dań. Zmień wykluczenia lub dietę.";ideas.innerHTML="";moreIdeas.hidden=true;return}
let fit=choices.filter(x=>x.row[1]<=remaining)
const balance=macroTargets(dailyEnergy().goal).map((v,i)=>Math.max(0,round(v-totals(log)[i])))
hint.innerText=fit.length?'Propozycje według pozostałych kalorii i makro · '+balance[0]+' kcal · '+macros(['',...balance])+'. Dopasowanie orientacyjne.':'Brak pasującej porcji. Poniżej inspiracje przekraczające dzisiejszy cel.'
if(fit.length)choices=fit
offset=next?(offset+Math.min(3,choices.length-1))%choices.length:0;choices.push(...choices.splice(0,offset));moreIdeas.hidden=choices.length<=3
ideas.innerHTML=choices.slice(0,3).map(({row,qty,r},i)=>`<div class=box><h3>${row[0]}</h3><p><strong>${row[1]} kcal</strong> · ${macros(row)}</p><p>${qty.map(([j,g])=>products[j][0]+' '+displayAmount(j,g)).join(' · ')}</p><p>${r}</p><button class=on onclick="editLunch([choices[${i}].name,choices[${i}].qty,choices[${i}].r],-1,1)">+ Dodaj obiad</button></div>`).join('')}
data.push(...`Martwy ciąg rumuński|Sztanga|1|Trzymaj gryf blisko ud, lekko ugnij kolana. Cofaj biodra przy neutralnych plecach do rozciągnięcia tyłu ud. Wyprostuj biodra bez odchylania tułowia.
Wiosłowanie na wyciągu|Wyciąg|0|Usiądź stabilnie. Prowadź łokcie wzdłuż tułowia, przyciągając uchwyt do brzucha. Powoli wyprostuj ramiona bez kołysania.
Prostowanie nóg|Maszyna|0|Ustaw oś maszyny na wysokości kolan, wałek nad kostkami. Wyprostuj nogi bez zamachu i wróć powoli.
Uginanie nóg siedząc|Maszyna|0|Dopasuj siedzisko i zablokuj uda. Przyciągaj pięty pod siedzisko bez odrywania bioder, następnie wolno wyprostuj nogi.
Wspięcia na palce|Maszyna|0|Oprzyj przód stóp na platformie. Unieś pięty, zatrzymaj na moment i powoli opuść do wygodnego rozciągnięcia.
Face pull|Wyciąg|1|Ustaw linę na wysokości twarzy. Przyciągnij końce liny ku skroniom, łokcie prowadź szeroko. Powoli wyprostuj ramiona.
Prostowanie ramion na wyciągu|Wyciąg|0|Trzymaj łokcie przy bokach. Wyprostuj przedramiona w dół bez pochylania tułowia. Wróć powoli.
Uginanie ramion ze sztangą|Sztanga|0|Chwyć gryf podchwytem. Przy nieruchomych łokciach unieś gryf w stronę barków i powoli opuść.
Wiosłowanie sztangą|Sztanga|1|Cofnij biodra i pochyl się z prostymi plecami. Przyciągnij gryf do brzucha, a następnie opuść go bez zmiany pozycji tułowia.
Hip thrust ze sztangą|Sztanga|1|Oprzyj łopatki na stabilnej ławce, gryf z osłoną ułóż na biodrach. Unieś biodra do poziomu tułowia bez przeprostu lędźwi i opuść.
Wyciskanie żołnierskie|Sztanga|1|Napnij brzuch i pośladki. Wyciśnij gryf sprzed barków nad głowę, cofając lekko brodę. Opuść bez wyginania pleców.
Unoszenie nóg w zwisie|Drążek|2|Ze stabilnego zwisu unieś nogi przed siebie, podwijając miednicę. Powoli opuść bez bujania. W razie potrzeby zegnij kolana.
Odwrotne rozpiętki|Hantle|1|Pochyl tułów, utrzymując neutralne plecy. Rozłóż lekko ugięte ramiona na boki bez szarpania. Opuść powoli.
Przysiad goblet|Odważnik|0|Trzymaj odważnik przy klatce. Ugnij biodra i kolana, dociskając całe stopy do ziemi. Wstań, prowadząc kolana zgodnie z kierunkiem stóp.
Wyciskanie na barki|Maszyna|0|Ustaw uchwyty na wysokości barków. Oprzyj plecy, wypchnij uchwyty w górę i kontroluj powrót.`.split('\n').map(x=>x.split('|')))
data.push(['Prostowanie ramion nad głową','Wyciąg','1','Stań tyłem do wyciągu z liną i oprzyj stopy w wykroku. Pochyl tułów, napnij brzuch. Trzymając łokcie przy głowie, prostuj ramiona i powoli wracaj bez wyginania pleców.'])
data.push(...`Wyciskanie na maszynie|Maszyna|0|Ustaw uchwyty na wysokości środka klatki. Oprzyj stopy, wyciśnij uchwyty i wróć bez uderzania ciężarów.
Wyciskanie linek stojąc|Wyciąg|1|Stań w wykroku między wyciągami, uchwyty przy klatce. Wypchnij dłonie przed siebie i powoli wróć.
Podciąganie podchwytem|Drążek|2|Chwyć drążek dłońmi do siebie na szerokość barków. Podciągnij się bez zamachu i spokojnie opuść.
Wiosłowanie z podparciem klatki|Maszyna|1|Oprzyj mostek na poduszce maszyny T-bar. Przyciągnij uchwyty do tułowia i powoli wyprostuj ramiona.
Ściąganie drążka prostymi rękami|Wyciąg|1|Stań przodem do wyciągu, pochyl się lekko. Poprowadź drążek łukiem do ud. Wróć, kontrolując ciężar.
Przysiad bułgarski z hantlami|Hantle|1|Oprzyj tylną stopę na stabilnej ławce. Ugnij przednią nogę i opuść biodra. Wstań i po serii zmień nogę.
Wejścia na podest|Hantle|1|Postaw całą stopę na stabilnym podeście. Wejdź na niego i powoli zejdź. Powtórz na drugą stronę.
Prostowanie biodra na wyciągu|Wyciąg|0|Przypnij pasek do kostki i chwyć podporę. Cofnij lekko ugiętą nogę, wróć powoli. Zmień stronę.
Wyciskanie Arnolda|Hantle|1|Usiądź, trzymaj hantle przed barkami dłońmi do siebie. Podczas wyciskania obróć dłonie do przodu. Odwróć ruch przy opuszczaniu.
Szrugsy z hantlami|Hantle|0|Stań z hantlami po bokach. Unieś barki w kierunku uszu, przytrzymaj i wolno opuść.
Uginanie na modlitewniku|Sztanga|1|Oprzyj ramiona o poduszkę. Ugnij łokcie i podnieś gryf. Opuszczaj do wygodnego wyprostu.
Wyciskanie wąskim chwytem|Sztanga|1|Połóż się na ławce. Chwyć gryf na szerokość barków, opuść do dolnej części klatki i wyciśnij. Korzystaj z asekuracji.
Prostowanie ręki w opadzie|Hantle|0|Oprzyj dłoń i kolano na ławce. Ustaw ramię wzdłuż tułowia, wyprostuj łokieć i wróć. Zmień stronę.
Spięcia brzucha na wyciągu|Wyciąg|1|Uklęknij przed górnym wyciągiem. Trzymaj linę przy głowie, z wydechem zwiń tułów i powoli się wyprostuj.
Skręty tułowia w siadzie|Bez sprzętu|1|Usiądź z ugiętymi kolanami, pięty oprzyj o ziemię. Odchyl tułów lekko i skręcaj klatkę na przemian w obie strony.
Rolowanie z kółkiem|Kółko|2|Z klęku ustaw kółko pod barkami. Wyjedź powoli w przód tylko do momentu, w którym utrzymujesz kontrolę nad tułowiem, następnie wróć.
Naprzemienne przyciąganie kolan|Bez sprzętu|0|Przyjmij podpór na dłoniach. Na zmianę przyciągaj kolana do klatki, zaczynając w wolnym tempie.`.split('\n').map(x=>x.split('|')))
const coaching=`Klatka piersiowa|Oprzyj łopatki na ławce. Wyciskając, spróbuj zbliżyć do siebie dłonie na gryfie bez przesuwania ich.
Klatka i triceps|Prowadź mostek między dłonie. Biodra i barki powinny podnosić się jednocześnie.
Górna część klatki|Utrzymuj niewielki skos ławki. Kieruj ramiona ku sobie bez unoszenia barków do uszu.
Klatka piersiowa|Wyobraź sobie obejmowanie dużej piłki. Utrzymuj stały kąt w łokciach i zatrzymaj ruch przed dyskomfortem w barku.
Klatka piersiowa|Prowadź łokcie ku sobie i przez sekundę utrzymaj napięcie bez kołysania ciałem.
Klatka i triceps|Przy niewielkim pochyleniu trzymaj barki z dala od uszu. Nie pogłębiaj ruchu kosztem bólu z przodu barku.
Klatka piersiowa|Oprzyj łopatki, utrzymaj dłonie nad łokciami i zbliż ramiona nad klatką bez zderzania hantli.
Klatka piersiowa|Zbliżaj ramiona bez odrywania pleców od oparcia. Zatrzymaj ruch na sekundę w środku.
Klatka i triceps|Napnij pośladki i zbliż mostek do ławki. Jeśli biodra opadają, podnieś podporę.
Najszersze grzbietu|Kieruj łokcie w dół ku żebrom. Unikaj wysuwania brody, żeby sięgnąć drążka.
Najszerszy grzbietu|Prowadź łokieć do tylnej kieszeni. Utrzymuj oba barki na tej samej wysokości bez skręcania tułowia.
Najszersze grzbietu|Zacznij od opuszczenia łopatek. Kieruj łokcie do boków bez odchylania tułowia przy każdym ruchu.
Przód ud i pośladki|Utrzymuj nacisk na piętę oraz nasady dużego i małego palca. Kolana prowadź zgodnie z kierunkiem stóp.
Uda i pośladki|Przenieś ciężar na całą przednią stopę. Unieś się siłą nogi z przodu, ogranicz odbicie tylną.
Przód ud i pośladki|Utrzymuj pięty na platformie. Zatrzymaj opuszczanie, zanim miednica oderwie się od oparcia.
Barki|Prowadź łokcie lekko przed tułowiem. Utrzymuj żebra nad miednicą przez całe powtórzenie.
Boczna część barków|Prowadź ruch łokciami lekko przed linią barków. Zmniejsz ciężar, jeśli unosisz barki do uszu.
Przednia część barków|Zatrzymaj hantle na wysokości barków. Nie rozpędzaj ich ruchem bioder.
Biceps|Trzymaj łokcie blisko tułowia. Odwróć dłoń ku górze i kontroluj ostatnie centymetry opuszczania.
Mięsień ramienny i przedramię|Trzymaj kciuki w górze i proste nadgarstki. Łokcie pozostają przy bokach.
Triceps|Prowadź łokcie do tyłu i trzymaj biodra blisko ławki. Ogranicz głębokość przy napięciu z przodu barku.
Mięsień prosty brzucha|Z wydechem zbliż dolne żebra do miednicy. Pozostaw odstęp między brodą i mostkiem.
Mięśnie stabilizujące tułów|Ściśnij pośladki i delikatnie podwiń miednicę. Oddychaj, zakończ serię, gdy lędźwie zaczynają opadać.
Mięsień prosty brzucha|Unieś kość ogonową, podwijając miednicę. Nie rozpędzaj nóg, aby oderwać biodra.
Przód ud i pośladki|Zachowaj nacisk całej stopy i kontroluj kierunek kolan podczas wstawania.
Pośladki|Napnij pośladki na górze i zatrzymaj ruch, gdy biodra znajdą się w linii z barkami i kolanami.
Prostowniki grzbietu i pośladki|Sięgaj dłońmi w przód i stopami w tył. Wystarczy niewielkie uniesienie, szyja pozostaje w linii pleców.
Tył ud i pośladki|Prowadź gryf przy nogach. Zatrzymaj cofanie bioder, gdy czujesz rozciągnięcie tyłu ud i nadal kontrolujesz plecy.
Środek pleców|Na końcu przyciągnięcia lekko zbliż łopatki. Nie dodawaj rozpędu odchyleniem tułowia.
Przód ud|Zatrzymaj wyprost na sekundę i napnij uda. Biodra powinny pozostać na siedzisku.
Tył ud|Dociskaj uda do siedziska i prowadź pięty pod siebie. Powoli oddawaj ciężar.
Łydki|Unieś pięty pionowo, dociśnij podstawę dużego palca. Zrób pauzę na dole bez sprężynowania.
Tylne barki i górna część pleców|Rozdzielaj końce liny, prowadząc dłonie do skroni. Zachowaj długą szyję.
Triceps|Przypnij łokcie do boków i wyprostuj je bez ruchu barków. Zatrzymaj na moment w dole.
Biceps|Utrzymaj nadgarstki prosto. Zmniejsz ciężar, jeśli musisz wysuwać biodra do przodu.
Środek pleców|Zachowaj stały kąt pochylenia i prowadź łokcie w tył. Nie prostuj tułowia, żeby dociągnąć gryf.
Pośladki|Na górze ustaw piszczele prawie pionowo, lekko podwiń miednicę i napnij pośladki.
Barki i triceps|Napnij pośladki, prowadź sztangę blisko twarzy. Wykończ nad środkiem stopy bez wypychania żeber.
Brzuch i zginacze bioder|Na końcu ruchu podwiń miednicę ku żebrom. Jeśli się kołyszesz, zegnij kolana.
Tylna część barków|Prowadź łokcie na boki z niewielkim ugięciem. Nie ściągaj łopatek na siłę.
Przód ud i pośladki|Trzymaj ciężar przy mostku, kolana prowadź nad palcami. Nie odrywaj pięt od ziemi.
Barki|Ustaw siedzisko tak, by dłonie znajdowały się nad łokciami. Utrzymuj plecy przy oparciu.
Triceps|Ustabilizuj ramiona przy głowie. Pozwól łokciom zgiąć się do wygodnego rozciągnięcia tricepsa.
Klatka piersiowa|Prowadź łokcie lekko poniżej barków. Wypychaj uchwyty bez wysuwania barków do przodu.
Klatka piersiowa|Zbliżaj ramiona przed mostkiem. Utrzymuj tułów nieruchomo, nawet gdy linki ciągną cię w tył.
Najszersze grzbietu i biceps|Zbliż łokcie do żeber. Kontroluj opuszczanie aż do wygodnego wyprostu ramion.
Środek pleców|Utrzymuj mostek na poduszce, cofnij łokcie i na sekundę przytrzymaj łopatki blisko siebie.
Najszersze grzbietu|Kieruj ramiona w stronę bioder przy stałym kącie łokci. Nie pochylaj się mocniej podczas ściągania.
Udo i pośladek przedniej nogi|Obciąż przednią stopę. Pilnuj, by kolano podążało za palcami, a miednica pozostawała równo.
Udo i pośladek nogi na podeście|Postaw stopę płasko i wstań bez odbicia nogą z podłogi. Przy zejściu wyhamuj ruch.
Pośladek|Utrzymaj oba biodra skierowane w przód. Zatrzymaj cofanie nogi, zanim zaczniesz wyginać lędźwie.
Barki|Obracaj ramiona płynnie w wygodnym zakresie. Przytrzymaj żebra nad miednicą.
Górna część mięśnia czworobocznego|Unoś barki pionowo bez krążenia. Łokcie pozostaw proste.
Biceps|Utrzymaj tylną część ramion na poduszce. Wyhamuj opuszczanie przed końcem zakresu.
Triceps i klatka|Trzymaj nadgarstki nad łokciami. Łokcie prowadź blisko tułowia, ale nie dociskaj ich na siłę.
Triceps|Zablokuj pozycję ramienia przy tułowiu. Zatrzymaj wyprost na sekundę bez zamachu.
Mięsień prosty brzucha|Zbliż mostek do miednicy, utrzymując biodra nad kolanami. Ręce tylko przytrzymują linę.
Mięśnie skośne brzucha|Obracaj mostek razem z dłońmi. Zachowaj krótki zakres i spokojne tempo.
Mięśnie stabilizujące tułów|Napnij pośladki i trzymaj żebra nisko. Skróć ruch, gdy tylko zaczynasz tracić kontrolę nad lędźwiami.
Brzuch i zginacze bioder|Odepchnij podłogę dłońmi. Utrzymaj biodra na stałej wysokości, zanim przyspieszysz.`.split('\n').map(x=>x.split('|'))
for(const item of `Uginanie nadgarstków podchwytem|Hantle|0|Usiądź i oprzyj przedramiona na udach, dłonie skieruj w górę. Opuść hantle poza kolana, zegnij nadgarstki i powoli wróć.|Zginacze przedramion|Trzymaj przedramiona na udach i poruszaj tylko nadgarstkami w wygodnym zakresie.
Prostowanie nadgarstków nachwytem|Hantle|0|Oprzyj przedramiona na udach, grzbiety dłoni skieruj w górę. Unieś lekkie hantle ruchem nadgarstków, następnie powoli je opuść.|Prostowniki przedramion|Nie unoś łokci. Zacznij od bardzo małego ciężaru i kontroluj opuszczanie.
Uginanie ze sztangą nachwytem|Sztanga|1|Trzymaj sztangę nachwytem na szerokość barków. Ugnij łokcie przy bokach, po czym powoli wyprostuj ręce.|Mięsień ramienno-promieniowy|Zachowaj prostą linię dłoni i przedramienia. Nie odginaj nadgarstków ani nie kołysz tułowiem.
Rozpiętki na skosie dodatnim|Hantle|1|Ustaw ławkę na około 30°. Otwórz ramiona z lekko zgiętymi łokciami i zbliż hantle nad górną częścią klatki.|Góra klatki|Nie opuszczaj ramion głęboko poniżej tułowia. Zachowaj stały kąt w łokciach.
Rozpiętki z dolnych wyciągów|Wyciąg|1|Chwyć dolne uchwyty i stań w wykroku. Zbliż dłonie po łuku przed górną częścią klatki, po czym opuść je pod kontrolą.|Góra klatki|Zbliżaj ramiona bez wzruszania barkami. Zatrzymaj ruch przed twarzą.
Wyciskanie sztangi na skosie ujemnym|Sztanga|2|Zablokuj nogi na ławce ze skosem ujemnym. Z asekuracją opuść sztangę do dolnej części klatki i wyciśnij ją pionowo.|Dół klatki|Utrzymuj łopatki na oparciu i nadgarstki nad łokciami. Nie odbijaj sztangi od klatki.
Wyciskanie hantli na skosie ujemnym|Hantle|1|Zabezpiecz nogi na ławce i poproś o podanie hantli. Opuść je przy dolnej części klatki, następnie wyciśnij w górę.|Dół klatki|Utrzymuj równy tor obu hantli, kończ serię przed utratą stabilności.
Wyprosty tułowia na ławce|Ławka|1|Ustaw podporę pod biodrami i zabezpiecz stopy. Pochyl tułów w biodrach i wróć do linii nóg.|Prostowniki grzbietu i pośladki|Napnij brzuch, utrzymuj neutralne plecy. Nie odchylaj się powyżej linii ciała.
Martwy ciąg klasyczny|Sztanga|2|Ustaw gryf nad środkiem stóp. Cofnij biodra, ugnij kolana i chwyć gryf poza nogami. Napnij tułów, wstań i odłóż sztangę blisko nóg.|Pośladki, uda i prostowniki grzbietu|Utrzymaj napięcie tułowia jeszcze przed oderwaniem gryfu. Na górze stań prosto bez przeprostu.
Uginanie nogi stojąc|Maszyna|0|Dopasuj oś maszyny do kolana. Zegnij nogę, zbliżając piętę do pośladka, następnie wolno opuść. Zmień stronę.|Tył uda|Trzymaj miednicę nieruchomo i nie unoś uda przy zginaniu kolana.
Wspięcia na palce siedząc|Maszyna|0|Ustaw przód stóp na platformie, a poduszki na udach. Unieś pięty i opuść je powoli do wygodnego rozciągnięcia.|Mięsień płaszczkowaty łydki|Przytrzymaj ruch u góry i unikaj odbijania na dole.
Wspięcie na jednej nodze z hantlem|Hantle|1|Przytrzymaj się podpory. Na jednej nodze unieś piętę, powoli opuść i powtórz na drugą stronę.|Łydka|Dociskaj przód stopy równomiernie. Nie pozwól kostce uciekać na bok.
Unoszenie hantli bokiem siedząc|Hantle|0|Usiądź prosto, hantle trzymaj po bokach. Unieś ramiona do linii barków i powoli opuść.|Bok barków|Prowadź łokcie lekko przed tułowiem. Nie unoś barków do uszu.
Unoszenie ramion bokiem z gumą|Guma|0|Stań na środku gumy i złap jej końce. Unieś lekko zgięte ramiona na boki, następnie wróć pod kontrolą.|Bok barków|Zacznij z lekkim oporem. Utrzymaj spokojny tułów także na końcu ruchu.
Odwrotne rozpiętki na wyciągu|Wyciąg|1|Chwyć przeciwległe linki na wysokości barków. Rozprowadź ramiona na boki i powoli wróć do przodu.|Tył barków|Utrzymuj niewielkie zgięcie łokci i prowadź je szeroko bez odchylania tułowia.
Skłony boczne z hantlem|Hantle|1|Trzymaj jeden hantel przy udzie. Przechyl tułów lekko w stronę ciężaru, wróć do pionu i zmień stronę po serii.|Skośne brzucha|Stabilizuj biodra. Poczuj pracę po przeciwnej stronie niż ciężar podczas powrotu do pionu.
Skośne spięcia brzucha|Bez sprzętu|0|Połóż się na plecach i oprzyj kostkę na przeciwnym kolanie. Z wydechem unieś przeciwny bark w stronę kolana. Wróć i zmień stronę.|Skośne brzucha|Kieruj żebra do biodra po przekątnej. Nie ciągnij głowy ręką.`.split('\n')){
let [name,equipment,level,description,muscle,tip]=item.split('|')
data.push([name,equipment,level,description]);coaching.push([muscle,tip])}
function coach(i){let [muscle,cue]=coaching[i];return `<aside class=cue><strong>${muscle}</strong><p>${cue}</p></aside>`}
const routine=[[[0,3,5],[2,3,8],[7,2,12],[33,2,10],[42,2,12]],[[11,3,8],[28,3,8],[10,2,10],[34,2,10],[19,2,12]],[[12,3,5],[27,3,8],[30,2,12],[31,2,12],[22,3,30],[23,2,12]]]
const pairs=['Klatka + triceps','Plecy + biceps','Nogi + core']
const cues=['Wyciskanie angażuje klatkę, tricepsy i przednią część barków. Zacznij od sztangi z asekuracją, potem przejdź do hantli i rozpiętek. Na koniec zostaw triceps.','Podczas przyciągania i wiosłowania bicepsy pomagają zginać łokcie. Najpierw wykonaj ćwiczenia na plecy, potem uginania ramion.','Zacznij od przysiadów i martwego ciągu rumuńskiego. Deska i odwrotne spięcia są na końcu, żeby nie męczyć mięśni stabilizujących przed seriami z ciężarem.']
const defaultPlan=()=>routine.flatMap((xs,j)=>xs.map(([i,s,r])=>({d:j*2+1,i,s,r})))
db.runs??=[]
const untouched=!db.person&&!db.prefs&&!db.likes.length&&!db.sessions.length&&!db.runs.length&&!db.warmup&&!db.savedFoods?.length&&!Object.keys(db.weights).length&&!Object.values(db.food).some(x=>x.length)&&db.goal===2000&&!Object.keys(db.dailyGoals||{}).length&&!db.otherPlan?.length&&!db.previousFullBody?.length&&(!db.avoid||JSON.stringify(db.avoid)==='["ryby"]')
if(db.setupPending===undefined&&untouched&&((!db.splitV1&&!db.plan.length)||(db.personal&&JSON.stringify(db.plan)===JSON.stringify(defaultPlan()))))db.setupPending=true
if(!db.splitV1){
if(db.personal===undefined)db.otherPlan=db.plan
else db.previousFullBody=db.personal?db.plan:db.otherPlan
db.plan=defaultPlan();db.personal=true;db.splitV1=true;save()
}
function switchRoutine(){
let old=db.plan;db.plan=db.previousFullBody;db.previousFullBody=old;db.fullBody=!db.fullBody;save();render()
}
function swapPlan(){[db.plan,db.otherPlan]=[db.otherPlan,db.plan];db.personal=!db.personal;save();render()}
function weekHeader(){
let run=[0,2,4].includes(day),mins=[20,0,15,0,15][day]
let box=`<section class="box schedule"><div class=line><h3>${db.personal?(db.fullBody?'Poprzedni plan':'Siła + sylwetka'):'Plan własny'}</h3><div class="row actions"><button onclick="swapPlan()">${db.personal?'Plan własny':'Siła + sylwetka'}</button>`
if(db.personal&&db.previousFullBody?.length)box+='<button onclick="switchRoutine()">'+(db.fullBody?'Podział na partie':'Poprzedni plan')+'</button>'
box+='</div></div>'
if(db.personal){
app.querySelector('.filters').style.display='none'
box+=`<div class=week>${days.map((x,j)=>`<button class="${day===j?'on ':''}${db.plan.some(t=>t.d===j)?'gym':''}" aria-label="${x} · ${db.plan.some(t=>t.d===j)?'Siłownia':j===6?'Odpoczynek':'Opcjonalny bieg'}" aria-pressed="${day===j}" onclick="day=${j};render()">${x.slice(0,3)}${icon(db.plan.some(t=>t.d===j)?'dumbbell':j===6?'moon':'footprints')}<small>${db.plan.some(t=>t.d===j)?(!db.fullBody&&j%2?pairs[(j-1)/2]:'Siłownia'):j===6?'Wolne':'Bieg • opcja'}</small></button>`).join('')}</div><h3>${days[day]} · ${run?'Lekki bieg lub odpoczynek':day===6?'Regeneracja':(db.fullBody?['Trening A','Trening B','Trening C']:pairs)[(day-1)/2]}</h3>`
if(!db.fullBody&&day%2)box+='<p>'+cues[(day-1)/2]+'</p>'
if(run)box+=`<p>${mins}–${mins+10} min w tempie pozwalającym rozmawiać. Przy zmęczeniu wybierz spacer lub odpuść. Nie nadrabiaj opuszczonych biegów. ${day===4?'Przed sobotnim treningiem nóg szczególnie warto odpuścić, jeśli czujesz zmęczenie.':''}</p><button class=on onclick="burnEditor({sport:1,min:20})">Dodaj bieg</button>`
else box+=day===6?'<p>Odpocznij lub wybierz się na spokojny spacer.</p>':'<p>5–10 min rozgrzewki i lekkie serie wprowadzające. Na początek wystarczą 2 serie robocze. Zostaw 2 powtórzenia w zapasie. Odpoczywaj 2–3 min po ciężkich seriach, 60–90 s po pozostałych. W ćwiczeniach jednostronnych licz powtórzenia na stronę.</p><p>Gdy dwukrotnie wykonasz wszystkie serie z dobrą techniką i zapasem, zwiększ ciężar o najmniejszy dostępny krok.</p>'
}
app.querySelector('.top').insertAdjacentHTML('afterend',box+'</section>')}
products.push(['Boczek wędzony',330,15,30,0],['Makaron ugotowany',158,6,1,31],['Cheddar',403,25,33,1],['Masło',740,1,82,1],['Śmietanka 30%',292,2,30,3],['Mozzarella',250,18,19,2],['Parmezan',431,38,29,4],['Serek wiejski',97,11,5,2],['Kefir',51,3,2,5],['Mleko 3,2%',61,3,3.2,5],['Wołowina mielona 10%',176,20,10,0],['Schab',143,21,6,0],['Szynka drobiowa',105,18,3,2],['Kiełbasa śląska',280,16,24,1],['Udko kurczaka bez skóry',125,19,5,0],['Tortilla pszenna',315,8,8,52],['Bułka kajzerka',290,9,4,55],['Chleb pszenny',265,9,3,49],['Ryż ugotowany',130,3,.3,28],['Kuskus suchy',376,13,1,77],['Mąka pszenna',364,10,1,76],['Olej rzepakowy',884,0,100,0],['Majonez',680,1,75,1],['Ketchup',110,1,0,26],['Cebula',40,1,0,9],['Czosnek',149,6,.5,33],['Pieczarki',22,3,.3,3],['Szpinak',23,3,.4,4],['Fasola czerwona gotowana',127,9,.5,23],['Kukurydza konserwowa',86,3,1,16],['Truskawki',32,.7,.3,8],['Borówki',57,.7,.3,14],['Pomarańcza',47,1,0,12],['Maliny',52,1,.7,12],['Migdały',579,21,50,22],['Orzechy włoskie',654,15,65,14],['Miód',304,0,0,82],['Cukier',400,0,0,100],['Czekolada mleczna',535,8,30,59],['Odżywka białkowa WPC',390,78,6,6])
recipes.push(['Wrap z kurczakiem',[[45,70],[0,130],[13,80],[29,40],[35,40]],'Usmaż kurczaka na nieprzywierającej patelni do pełnego ścięcia. Zawiń z pomidorem, jogurtem i mozzarellą.'],['Chili z ryżem',[[40,130],[58,100],[6,140],[1,55]],'Dokładnie usmaż mięso, duś z fasolą i passatą. Podaj z ugotowanym ryżem.'])
db.avoid??=['ryby']
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l')
function allowed([name,items]){
let words=norm(name+' '+items.map(([i])=>products[i][0]).join(' '))
return !db.avoid.some(x=>/^ryb(a|y)?$/.test(norm(x))?items.some(([i])=>[7,15].includes(i)):words.includes(norm(x)))}
function dislikes(){popup('Czego nie lubisz?',`<p>Wpisz fragmenty nazw składników po przecinku, np. ryby, pieczarki, boczek. Filtr dotyczy propozycji dań. Nie wykrywa alergenów ani składników ukrytych w gotowych produktach.</p><form id=avoidForm><input name=items aria-label="Wykluczenia"><button class=on>Zapisz</button><button type=button onclick="avoidForm.elements.items.value=''">Wyczyść</button></form>`)
avoidForm.elements.items.value=db.avoid.join(', ');avoidForm.onsubmit=e=>{e.preventDefault();db.avoid=avoidForm.elements.items.value.split(',').map(x=>x.trim()).filter(Boolean);save();modal.close();render()}}
db.savedFoods??=[]
// Wartości orientacyjne na 100 g lub 100 ml. Kolejność składników jest częścią zapisu dziennika.
products.push(
 // 70–79
 ['Sałata lodowa',14,1,.1,2],['Rukola',25,2.6,.7,2],['Cukinia',17,1.2,.3,2.1],['Kalafior',25,1.9,.3,3],['Ogórek kiszony',12,.5,.2,1.5],
 ['Kapusta kiszona',19,1,.1,3],['Burak gotowany',44,1.7,.2,8],['Batat',86,1.6,.1,17],['Fasolka szparagowa',31,1.8,.2,4.3],['Groszek zielony',81,5.4,.4,12],
 // 80–89
 ['Por',31,1.6,.3,5],['Szczypiorek',30,3.3,.7,2],['Pomidory suszone w oleju, odsączone',213,5,14,15],['Oliwki zielone',145,1,15,1],['Pomidory krojone w puszce',24,1.2,.2,4],
 ['Kapusta pekińska',16,1.2,.2,2],['Rzodkiewka',16,.7,.1,2],['Pieczywo chrupkie żytnie',350,10,2,68],['Pita pszenna',275,9,1.2,55],['Bagietka',270,9,1.5,54],
 // 90–99
 ['Wafle ryżowe',385,8,3,80],['Gnocchi ziemniaczane',160,4,.8,33],['Makaron ryżowy suchy',360,6,.6,82],['Kasza bulgur sucha',342,12,1.3,64],['Kasza jaglana sucha',378,11,4.2,69],
 ['Granola',450,10,17,60],['Kasza manna sucha',350,11,1,73],['Ser feta',265,14,21,4],['Ser halloumi',320,22,25,2],['Ser camembert',300,20,24,1],
 // 100–109
 ['Jogurt grecki 10%',130,4,10,6],['Serek śmietankowy',240,6,22,4],['Ricotta',174,11,13,3],['Mleczko kokosowe 18%',185,2,18,4],['Hummus',240,8,16,14],
 ['Pesto bazyliowe',470,5,46,9],['Musztarda',100,5,5,9],['Sos sojowy',53,8,.6,4.9],['Dżem truskawkowy',160,.4,.2,39],['Kakao naturalne',310,23,11,14],
 // 110–119
 ['Mięso mielone z indyka',150,20,7,0],['Polędwiczka wieprzowa',120,22,3.5,0],['Salami',400,22,34,2],['Szynka wieprzowa gotowana',115,19,4,1],['Gruszka',57,.4,.1,12],
 ['Kiwi',61,1.1,.5,12],['Mango',60,.8,.4,13],['Ananas',50,.5,.1,12],['Wiórki kokosowe',660,7,65,7],['Nasiona chia',480,17,31,8]
)
Object.assign(productAliases,{
 salata:70,ogorki:9,'ogorki kiszone':74,'ogorek kiszony':74,buraki:76,bataty:77,fasolka:78,groszek:79,
 'suszone pomidory':82,oliwki:83,'pomidory w puszce':84,rzodkiewki:86,'pieczywo chrupkie':87,pita:88,
 wafle:90,'makaron ryzowy':92,bulgur:93,jaglana:94,'kasza manna':96,feta:97,halloumi:98,camembert:99,
 'jogurt grecki':100,'serek smietankowy':101,'mleko kokosowe':103,'mleczko kokosowe':103,pesto:105,dzem:108,
 kakao:109,'indyk mielony':110,'poledwiczki wieprzowe':111,'szynka wieprzowa':113,gruszki:114,chia:119
})
recipes.push(
 ['Pita z kurczakiem i fetą',[[88,75],[0,140],[97,35],[70,45],[13,90],[100,35],[55,4],[2,5]],'Usmaż paski kurczaka na oliwie do 74°C w środku. Wymieszaj jogurt z czosnkiem. Podgrzej pitę, natnij i wypełnij mięsem, warzywami, fetą i sosem.'],
 ['Gnocchi z pesto i mozzarellą',[[91,220],[105,20],[35,60],[71,30],[82,25]],'Ugotuj gnocchi według instrukcji. Rozprowadź pesto łyżką wody z gotowania. Połącz z kluseczkami, posiekanymi suszonymi pomidorami i mozzarellą. Na koniec dodaj rukolę.'],
 ['Kurczak w curry z mango',[[0,150],[116,100],[103,75],[1,65],[54,40],[51,5]],'Ugotuj ryż. Na oleju zeszklij cebulę z curry. Dodaj kurczaka w kostkę, obsmaż i zalej mleczkiem kokosowym. Duś do 74°C w środku mięsa. Dodaj mango, podgrzej i podaj z ryżem.'],
 ['Bulgur z halloumi i cukinią',[[93,65],[98,80],[72,180],[13,100],[2,5]],'Ugotuj bulgur. Cukinię pokrój w półplasterki i zrumień na oliwie. Halloumi usmaż na suchej patelni z obu stron. Podaj na kaszy z cukinią i pomidorem.'],
 ['Pulpety z indyka w pomidorach',[[110,160],[17,15],[84,200],[55,4],[54,40],[4,65],[2,5]],'Wymieszaj mięso z drobnymi płatkami i odrobiną wody. Uformuj kulki. Zeszklij cebulę z czosnkiem na oliwie, dodaj pomidory i pulpety. Duś pod przykryciem do 74°C w środku. Podaj z ugotowanym makaronem.'],
 ['Polędwiczki z fasolką i ziemniakami',[[111,160],[78,160],[8,250],[106,15],[34,30],[51,5]],'Ugotuj ziemniaki i fasolkę do miękkości. Pokrój polędwiczkę na medaliony i dokładnie usmaż na oleju. Wlej śmietankę, dodaj musztardę i chwilę podgrzej. Polej mięso sosem.'],
 ['Ryż z ananasem i kurczakiem',[[48,180],[0,140],[117,100],[79,70],[107,12],[51,6]],'Ugotuj groszek. Dokładnie usmaż pokrojonego kurczaka na oleju. Dodaj groszek, ananasa i ugotowany ryż. Dopraw sosem sojowym i smaż, aż całość będzie gorąca.'],
 ['Makaron ryżowy z tofu i kapustą pekińską',[[92,70],[10,150],[85,120],[28,80],[107,15],[20,15],[51,5]],'Przygotuj makaron według instrukcji. Zrumień tofu na oleju, dodaj paski marchwi i kapusty. Wymieszaj masło orzechowe z sosem sojowym i ciepłą wodą. Połącz z makaronem i warzywami.'],
 ['Batat z fasolą i awokado',[[77,280],[58,130],[22,65],[29,40],[81,8]],'Przekrój batata wzdłuż i piecz w 200°C około 35–45 minut do miękkości. Rozgnieć lekko środek. Nałóż podgrzaną fasolę, awokado i jogurt. Posyp szczypiorkiem.'],
 ['Krem z kalafiora i pora',[[73,250],[80,80],[8,120],[2,6],[102,70],[89,60]],'Podduś umytego pora na oliwie, dodaj ziemniaki i kalafior. Zalej wodą do poziomu warzyw i gotuj do miękkości. Zmiksuj z ricottą, dopraw pieprzem i podaj z grzankami z bagietki.'],
 ['Łazanki z kapustą kiszoną i pieczarkami',[[4,80],[75,170],[56,150],[54,50],[51,10]],'Ugotuj makaron. Na oleju zrumień cebulę z pieczarkami. Dodaj posiekaną kapustę i trochę wody. Duś pod przykryciem do miękkości. Połącz z makaronem i dopraw pieprzem.'],
 ['Burger z indyka z ogórkiem kiszonym',[[110,150],[46,75],[74,60],[70,35],[106,10],[29,30],[51,5]],'Uformuj kotlet z mięsa i usmaż na oleju do 74°C w środku. Posmaruj podpieczoną bułkę jogurtem z musztardą. Dodaj sałatę, mięso i plasterki ogórka.'],
 ['Makaron z ricottą i suszonymi pomidorami',[[4,80],[102,100],[82,35],[57,90],[55,4]],'Ugotuj makaron. Podduś posiekane pomidory, czosnek i szpinak z odrobiną wody z gotowania. Dodaj makaron, zdejmij z ognia i wymieszaj z ricottą.'],
 ['Pizza na picie z salami',[[88,75],[6,50],[112,32],[35,60],[83,25]],'Posmaruj pitę passatą. Nałóż mozzarellę, salami i pokrojone oliwki. Piecz około 8 minut w 210°C, aż ser się roztopi.'],
 ['Bulgur z burakiem i fetą',[[93,60],[76,160],[97,60],[71,35],[65,15],[2,5]],'Ugotuj kaszę. Pokrój ugotowanego buraka w kostkę. Połącz z kaszą, rukolą, pokruszoną fetą i oliwą. Posyp orzechami.'],
 ['Cukinia faszerowana wołowiną',[[72,300],[40,130],[84,130],[48,90],[27,20],[54,40]],'Przekrój cukinię i wydrąż środek. Miąższ podsmaż z cebulą i mięsem do pełnego wysmażenia. Dodaj pomidory i ugotowany ryż. Napełnij połówki, posyp serem i piecz w 190°C do miękkości.']
)
breakfasts.push(
 ['Jaglanka z gruszką i cynamonem',[[94,55],[21,180],[114,150],[65,12],[66,8]],'Przepłucz kaszę gorącą wodą. Gotuj na mleku z dodatkiem wody do miękkości. Pod koniec dodaj gruszkę i cynamon. Podaj z miodem i orzechami.'],
 ['Kasza manna z kakao i bananem',[[96,45],[21,250],[109,8],[18,110],[20,12]],'Wymieszaj kaszę z kakao. Wsypuj powoli do gotującego się mleka i mieszaj do zgęstnienia. Podaj z bananem i masłem orzechowym.'],
 ['Grzanki z ricottą i dżemem',[[12,70],[102,80],[108,30],[64,10]],'Opiecz chleb, rozsmaruj na nim ricottę i dżem. Posyp posiekanymi migdałami.'],
 ['Jajka z szynką i szczypiorkiem',[[11,110],[113,45],[81,8],[12,70],[33,5],[86,60]],'Podsmaż pokrojoną szynkę na maśle. Dodaj roztrzepane jajka i mieszaj do ścięcia. Posyp szczypiorkiem, podaj z chlebem i rzodkiewką.'],
 ['Skyr z granolą i kiwi',[[16,200],[95,45],[115,90],[119,8]],'Wymieszaj skyr z chia i odrobiną wody, odstaw do lodówki na 20 minut. Dodaj obrane kiwi i granolę.']
)
evening.push(
 ['Wrap z hummusem i halloumi',[[45,70],[104,40],[98,60],[70,40],[9,70],[25,70]],'Zrumień plastry halloumi na patelni. Posmaruj tortillę hummusem, dodaj sałatę i warzywa pokrojone w paski. Nałóż ciepły ser i zwiń.'],
 ['Sałatka grecka',[[13,170],[9,120],[25,90],[97,70],[83,30],[54,25],[2,8]],'Pokrój warzywa i cebulę, dodaj oliwki i fetę. Skrop oliwą i posyp oregano.'],
 ['Bagietka z camembertem i gruszką',[[89,90],[99,60],[114,75],[71,20],[65,10]],'Na rozkrojonej bagietce ułóż plastry sera i gruszki. Zapiecz w 190°C przez około 7 minut. Dodaj rukolę i orzechy.'],
 ['Chrupkie kanapki z rzodkiewką',[[87,40],[101,60],[86,70],[81,6],[11,55]],'Ugotuj jajko na twardo i pokrój. Posmaruj pieczywo serkiem, dodaj jajko, rzodkiewkę i szczypiorek.'],
 ['Sałatka jarzynowa z jogurtem',[[8,120],[28,70],[79,70],[74,60],[11,55],[29,60],[106,8]],'Ugotuj ziemniaki, marchew i groszek, ostudź. Pokrój warzywa, ogórka i jajko ugotowane na twardo. Wymieszaj z jogurtem i musztardą.'],
 ['Szakszuka z fetą',[[84,220],[11,110],[97,40],[25,70],[54,40],[2,5]],'Na oliwie podsmaż cebulę i paprykę, dodaj pomidory i duś 8 minut. Zrób wgłębienia, wbij jajka i przykryj. Gotuj do ścięcia, posyp fetą.']
)
snacks.push(
 ['Pudding chia z mango',[[119,20],[21,130],[116,100],[118,8]],'Wymieszaj chia z mlekiem, po 10 minutach zamieszaj ponownie. Schładzaj pod przykryciem co najmniej 2 godziny. Nałóż mus z mango i wiórki.'],
 ['Wafle ryżowe z bananem',[[90,20],[20,18],[18,70]],'Posmaruj wafle masłem orzechowym i ułóż na nich plasterki banana.'],
 ['Kokosowy skyr z ananasem',[[16,150],[117,110],[118,10]],'Odsącz kawałki ananasa lub pokrój świeży owoc. Wymieszaj ze skyrem i posyp wiórkami.'],
 ['Krem kakaowy z jogurtem',[[100,80],[16,100],[109,8],[66,10]],'Rozetrzyj kakao z miodem i łyżką ciepłej wody. Dodaj jogurt i skyr, wymieszaj do uzyskania gładkiego kremu.']
)
const startSaved=products.length
// Produkty ze skanera są zapisane bezpośrednio za katalogiem. Przesuń tylko ich odwołania.
const previousStart=db.catalogSize??70
if(previousStart<startSaved){
 const shift=i=>i>=previousStart?Number(i)+startSaved-previousStart:i
 for(const key of ['starFoods','recentFoods'])if(db[key])db[key]=db[key].map(shift)
 for(const key of ['lastGrams','unitWeights','pantry','basket','purchased']){
  if(db[key])db[key]=Object.fromEntries(Object.entries(db[key]).map(([id,v])=>[id.replace(/^\d+/,shift),v]))
 }
 function moveItems(items){for(const item of items||[])item[0]=shift(item[0])}
 for(const [,items] of [...(db.myMeals||[]),...(db.shoppingMeals||[])])moveItems(items)
 for(const rows of [...Object.values(db.food),...(db.bundles||[]).map(b=>b.rows)]){
  for(const row of rows){
   const meta=row[5]
   if(meta?.product!=null)meta.product=shift(meta.product)
   moveItems(meta?.items)
  }
 }
 db.catalogSize=startSaved
 save()
}

products.push(...db.savedFoods.map(x=>x.row))
function scanBox(auto=false){
stopCamera()
popup('Skanuj produkt',`<div id=livePanel hidden><div class=viewfinder><video id=lens muted playsinline autoplay></video></div></div>
<div class=scanActions><button id=startCam class=on onclick="liveScan()">Skanuj na żywo</button><button onclick="stopCamera();document.getElementById('photoLib').click()">Wybierz z galerii</button></div><p id=liveText role=status>Umieść cały kod EAN lub QR z numerem GTIN w kadrze.</p><p>Obraz jest odczytywany lokalnie. Tylko numer trafia do <a href="https://world.openfoodfacts.org/">Open Food Facts</a> (ODbL).</p>
<input hidden id=photoLib type=file accept="image/*" onchange="readPhoto(this.files[0]);this.value=''">
<form id=barcodeForm><input name=code placeholder="Numer pod kodem" inputmode=numeric required><button class=on>Szukaj</button></form>
<button onclick="stopCamera();labelForm('')">Dodaj produkt z etykiety</button><p id=scanNote role=status></p><div id=labelArea></div>`)
barcodeForm.onsubmit=e=>{e.preventDefault();searchCode(barcodeForm.elements.code.value)};if(auto)liveScan()}
function gtin(raw){
let s=raw.trim().replace(/[ -]/g,''),m=s.match(/(?:\/01\/|\(01\))([0-9]{14})(?:\D|$)/)
if(m)s=m[1]
if(![8,12,13,14].includes(s.length)||!/^[0-9]+$/.test(s)||[...s].reverse().reduce((n,v,i)=>n+v*(i%2?3:1),0)%10)return ''
return s.length===14&&s.startsWith('0')?s.slice(1):s}
function decodePixels(buf,w,h){
let hints=new Map([[ZXing.DecodeHintType.TRY_HARDER,true]])
let bitmap=new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.RGBLuminanceSource(buf,w,h)))
try{return new ZXing.MultiFormatReader().decode(bitmap,hints).getText()}catch{return new ZXing.MultiFormatReader().decode(new ZXing.BinaryBitmap(new ZXing.GlobalHistogramBinarizer(new ZXing.RGBLuminanceSource(buf,w,h))),hints).getText()}}
async function readPhoto(file){
if(!file)return
let note=scanNote;note.innerText='Odczytuję kod…'
try{
let img,code=''
try{img=await createImageBitmap(file)}catch{
img=new Image();let url=URL.createObjectURL(file)
try{img.src=url;await img.decode()}finally{URL.revokeObjectURL(url)}
}
if('BarcodeDetector' in window)try{code=gtin((await new BarcodeDetector().detect(img))[0].rawValue)}catch{}
for(let rot of [0,1]){
if(code)break
let c=document.createElement('canvas'),scale=Math.min(1,1800/Math.max(img.width,img.height)),w=c.width=round((rot?img.height:img.width)*scale),h=c.height=round((rot?img.width:img.height)*scale),ctx=c.getContext('2d')
if(rot){ctx.translate(w,0);ctx.rotate(Math.PI/2)}
ctx.drawImage(img,0,0,rot?h:w,rot?w:h)
let rgba=ctx.getImageData(0,0,w,h).data,gray=new Uint8ClampedArray(w*h)
for(let i=0;i<gray.length;i++)gray[i]=(rgba[4*i]+2*rgba[4*i+1]+rgba[4*i+2])/4
try{code=gtin(decodePixels(gray,w,h))}catch{}}
img.close?.()
if(!code)throw Error()
if(note.isConnected){barcodeForm.elements.code.value=code;searchCode(code)}
}catch{note.innerText='Nie odczytano numeru produktu. Spróbuj ponownie lub wpisz cyfry pod kodem.'}}
async function searchCode(raw){
stopCamera()
let code=gtin(raw),note=scanNote,area=labelArea
area.innerHTML=''
if(!code){note.innerText='Sprawdź numer i cyfrę kontrolną kodu.';return}
let known=db.savedFoods.find(x=>x.code===code)
if(known?.pack?.size){note.innerText='Zapisana etykieta';portionPrompt(code,known.row,known.pack);return}
note.innerText='Szukam produktu…'
let row=known?.row||[],pack=known?.pack
try{
let res=await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_pl,nutriments,quantity,product_quantity,product_quantity_unit',{signal:AbortSignal.timeout(10000)})
let {product:p}=await res.json()
if(!p)throw Error()
let n=p.nutriments||{}
pack=known?.pack?.unit&&known.pack.unit!==packageInfo(p).unit?known.pack:packageInfo(p)
row=known?.row||[p.product_name_pl||p.product_name||'',...['energy-kcal','proteins','fat','carbohydrates'].map(k=>{let v=n[k+'_100g'];return v!=null&&v!==''&&isFinite(+v)?round(v*100)/100:''})]
note.innerText='Open Food Facts · porównaj z etykietą i uzupełnij braki.'
}catch{note.innerText='Brak danych lub połączenia. Wpisz wartości z opakowania, aby zapamiętać kod.'}
if(note.isConnected&&gtin(barcodeForm.elements.code.value)===code)portionPrompt(code,row,pack)}
function labelForm(code,row=[],pack={size:0,unit:'g'}){
stopCamera()
labelArea.innerHTML=`<h3>Wartości na 100 g lub ml</h3><p>Sprawdź, czy podano dane dla suchego produktu. Wartości gotowego dania obejmują dodatki.</p><form class=fields id=nutrition><input class=wide name=productName required placeholder="Nazwa produktu" maxlength=150>${['kcal','Białko (g)','Tłuszcze (g)','Węglowodany (g)'].map((t,i)=>field('v'+i,t,row[i+1]??'',0,i?100:1000,.01)).join('')}${selectBox('basis','Jednostka',['g','ml'],pack.unit==='ml'?1:0)}<label>Opakowanie<input type=number step=any min=0.01 max=100000 name=sizeOfPack value="${pack.size||''}" placeholder="Opcjonalnie"></label><button class=on>Wybierz porcję</button><button name=only type=submit>Tylko zapisz produkt</button></form>`
labelArea.scrollIntoView({block:'start'});let f=nutrition;f.elements.productName.value=row[0]||''

f.onsubmit=e=>{e.preventDefault();let x=f.elements,packInfo={unit:+x.basis.value?'ml':'g',size:+x.sizeOfPack.value},r=[x.productName.value,...[0,1,2,3].map(i=>+x['v'+i].value)]
let k=code?db.savedFoods.findIndex(t=>t.code===code):-1
if(k<0)k=db.savedFoods.length
db.savedFoods[k]={code,row:r,pack:packInfo};let idx=startSaved+k;products[idx]=r;save()
if(e.submitter===x.only){modal.close();render();localPortion(idx);msg('Zapisano produkt')}else{scanNote.innerText='Zapisana etykieta';portionPrompt(code,r,packInfo)}}}
let stream=null,camGeneration=0
function stopCamera(){
camGeneration++
if(stream)stream.getTracks().forEach(t=>t.stop())
stream=null
if(typeof lens!=='undefined'){lens.srcObject=null;livePanel.hidden=true;startCam.innerText="Skanuj na żywo";startCam.onclick=liveScan;liveText.innerText=''}
}
modal.onclose=()=>{if(!modal.open)stopCamera()}
window.addEventListener('pagehide',stopCamera)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCamera()})
function rotateLuma(src,w,h){
const dst=new Uint8ClampedArray(src.length)
for(let y=0;y<h;y++)for(let x=0;x<w;x++)dst[x*h+h-1-y]=src[y*w+x]
return dst}
function scanFrame(gray,w,h){
let code=''
try{code=gtin(decodePixels(gray,w,h))}catch{}
if(code)return code
try{return gtin(decodePixels(rotateLuma(gray,w,h),h,w))}catch{return ''}}
async function liveScan(){
if(window.webkit?.messageHandlers?.scanner){
  window.webkit.messageHandlers.scanner.postMessage("start")
  return
}
stopCamera()
let id=camGeneration,v=lens,info=liveText
const valid=()=>id===camGeneration&&modal.open&&v.isConnected
startCam.innerText="Zatrzymaj skan";startCam.onclick=stopCamera;info.textContent='Proszę o dostęp do aparatu…'
try{
let feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false})
if(!valid()){feed.getTracks().forEach(t=>t.stop());return}
stream=feed;livePanel.hidden=false;v.srcObject=feed;await v.play()
if(!valid())return
info.innerText='Pokaż cały kod pionowo lub poziomo i przytrzymaj telefon nieruchomo.'
let detector=null,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),frame=0
try{detector=new BarcodeDetector()}catch{}
async function read(){
if(!valid())return
let code=''
try{
if(detector&&++frame%4!==0){
try{code=(await detector.detect(v)).map(x=>gtin(x.rawValue)).find(Boolean)}catch{detector=null}
}else if(v.videoWidth){
let scale=Math.min(1,1000/v.videoWidth,900/v.videoHeight)
let w=canvas.width=round(v.videoWidth*scale),h=canvas.height=round(v.videoHeight*scale)
ctx.drawImage(v,0,0,w,h)
let pixels=ctx.getImageData(0,0,w,h).data,gray=new Uint8ClampedArray(w*h)
for(let i=0;i<gray.length;i++)gray[i]=(pixels[4*i]+2*pixels[4*i+1]+pixels[4*i+2])/4
code=scanFrame(gray,w,h)
}
}catch{}
if(!valid())return
if(code){barcodeForm.elements.code.value=code;searchCode(code);return}
setTimeout(read,detector?150:330)}
read()
}catch{if(valid()){stopCamera();info.innerText='Nie udało się uruchomić aparatu. Sprawdź uprawnienia w Safari lub Chrome, wybierz zdjęcie albo wpisz kod.'}}}
function packageInfo(p){
let q=norm(String(p.quantity||'')).replace(',','.')
let u=norm(String(p.product_quantity_unit||''))
let qty=Number(p.product_quantity)
let m=q.match(/^(?:\s*(\d+)\s*[x×]\s*)?\s*(\d+(?:\.\d+)?)\s*(kg|ml|cl|g|l)\b/)
if(m){u=m[3];qty=Number(m[1]||1)*Number(m[2])}
if(!['g','kg','ml','cl','l'].includes(u))return {unit:'g',size:0}
let size=qty*({g:1,kg:1000,ml:1,cl:10,l:1000}[u])
return {unit:['ml','cl','l'].includes(u)?'ml':'g',size:size>0&&size<=100000?round(size*100)/100:0}}
function spoonWeight(name,unit){
let n=norm(name)
if(/baton|wafle|piernik|pieczywo|pralin|paczki|cukierki|musli|granola|bulecz|pizza|pierogi|kurczak|orzeszki|ciast|herbatnik|wafel|chips|kanapk[i a]|makaron|czekolada |pieczywo|chleb|bulka|cukierk|napoj|lody|croissant|biszkopt|b-ready|biscuit|bar |crisp|cookie/.test(n))return 0
let rule=[
[/nasiona chia|wiorki kokosowe/,4],
[/maslo (z )?orzech|krem orzech|peanut butter|nutella|tahini|pasta (z )?orzech/,5.3],
[/miod|honey|syrop/,7],
[/dzem|konfitur|powidl|jam\b/,6.5],
[/oliwa|olej |olive oil/,4.5],
[/jogurt|yogurt|skyr|smietana|smietanka|serek (wiejski|kremowy)|majonez|mayonnaise|hummus|pesto|musztarda|mustard|ketchup|przecier|koncentrat pomidor|sos |passata/,5],
[/cukier puder|kakao|cocoa|maka |flour/,2.7],
[/cukier|sugar/,4],
[/platki owsiane|owsianka|oats/,1.8],
[/maslo |butter\b/,4.7]
].find(([pattern])=>pattern.test(n))
return rule?(unit==='ml'?5:rule[1]):0}
function portionPrompt(code,row,pack={size:0,unit:'g'}){
if(!row[0]||row.length!==5||row.slice(1).some((x,i)=>x===''||!Number.isFinite(x)||x<0||x>(i?100:1000)))return labelForm(code,row,pack)
let source=scanNote.innerText,unit=pack.unit,spoon=spoonWeight(row[0],unit),piece=unit==='g'&&pieceFor(row[0])
const knownIndex=db.savedFoods.findIndex(t=>code?t.code===code:t.row===row)
if(piece&&knownIndex>=0)piece[1]=db.unitWeights[(startSaved+knownIndex)+'-'+piece[0]]||piece[1]
popup('Twoja porcja',`<h3>${esc(row[0])}</h3><p>${row[1]} kcal / 100 ${unit} · ${macros(row)}</p><small>${source.startsWith('Open')?'Open Food Facts · porównaj z etykietą.':'Zapisana etykieta'}</small>
<form id=portionForm class=fields><div class=wide>${mealPicker()}</div>
<label class=wide>Całe opakowanie (${unit})<input name=pack type=number min=0.01 max=100000 step=any inputmode=decimal value="${pack.size||''}" placeholder="Podaj ilość z opakowania"></label>
<div class="wide sizes">${[.25,.5,.75,1].map((x,i)=>`<button type=button data-size="${x}">${['¼','½','¾','100%'][i]}</button>`).join('')}</div>
<label>Miara<select name=mode><option value=pack>Opakowanie</option><option value=direct>${unit==='g'?'Gramy':'Mililitry'}</option>${piece?'<option value=piece>'+piece[0]+'</option>':''}${spoon?'<option value=small>Łyżeczka</option><option value=large>Łyżka stołowa</option>':''}</select></label>
<label>Ilość<input type=number name=qty inputmode=decimal min=0.001 step=any max=100000 value=1 required></label>
${piece?'<div class=wide id=pieceSize hidden>Waga jednej miary (g)<input name=pieceG type=number min=0.01 step=any required disabled inputmode=decimal value="'+piece[1]+'"></div>':''}<small class=wide id=sizeHint></small><div class="wide cue" id=totalPreview></div><button class=on>Dodaj do dziennika</button></form>
<div class="row actions"><button id=changeLabel>Popraw etykietę</button><button onclick="scanBox(true)">Skanuj ponownie</button></div>`)
modal.scrollTop=0
let f=portionForm,{qty,mode,pack:full}=f.elements,buttons=f.querySelectorAll('[data-size]')
const factor=()=>({pack:+full.value,direct:1,piece:+f.elements.pieceG?.value,small:spoon,large:3*spoon})[mode.value]
function update(){
let isPack=mode.value==='pack',isSpoon=['small','large'].includes(mode.value)
if(piece){
 f.querySelector('#pieceSize').hidden=mode.value!=='piece'
 f.elements.pieceG.disabled=mode.value!=='piece'
}
full.required=isPack
buttons.forEach(b=>b.setAttribute('aria-pressed',String(isPack&&+b.dataset.size===+qty.value)))
let g=round(+qty.value*factor()*100)/100
sizeHint.textContent=mode.value==='piece'?'Waga orientacyjna. Sprawdź gramaturę na opakowaniu.':isSpoon?'Płaska miara · ok. '+round(factor()*10)/10+' '+unit+' na sztukę. Dla dokładności użyj wagi lub miarki.':isPack?'¼ to 25% opakowania.':'Wpisz spożytą ilość w '+unit+'.'
let valid=g>0&&g<=100000&&qty.validity.valid&&full.validity.valid
f.querySelector('[type=submit],button.on').disabled=!valid
if(!valid){totalPreview.innerText=isPack&&!full.value?'Podaj wielkość opakowania lub zmień miarę.':'Sprawdź wielkość porcji.';return}
let x=[row[0]+' '+g+' '+unit,...row.slice(1).map((v,i)=>i?round(v*g/10)/10:round(v*g/100))]
totalPreview.innerHTML=`<strong>${isSpoon?'≈ ':''}${g.toLocaleString('pl-PL')} ${unit} · ${x[1]} kcal</strong><br><small>${macros(x)}</small>`
return x}
buttons.forEach(b=>b.onclick=()=>{mode.value='pack';qty.value=b.dataset.size;update()})
mode.onchange=()=>{qty.value=mode.value==='direct'?(+full.value||100):1;update()}
f.oninput=update;update()
changeLabel.onclick=()=>{scanBox();barcodeForm.elements.code.value=code;labelForm(code,row,{unit,size:+full.value})}
f.onsubmit=e=>{e.preventDefault();let x=update();if(!modal.open||!x)return
let rec=db.savedFoods.find(t=>code?t.code===code:t.row===row)
if(!rec){rec={code,row};db.savedFoods.push(rec);products.push(row)}
rec.pack={unit,size:+full.value};x[5]={baseName:row[0],grams:round(+qty.value*factor()*100)/100,unit}
const product=startSaved+db.savedFoods.indexOf(rec)
if(mode.value==='piece'){
 db.unitWeights[product+'-'+piece[0]]=factor()
 x[0]=row[0]+' · '+displayAmount(product,x[5].grams)
}
modal.close();add(x,product,+f.elements.slot.value)}}
db.dailyGoals??={}
const colors=['#c2f957','#74c9ff','#ffbf69','#c09aff'],titles=['Kalorie','Białko','Tłuszcze','Węglowodany']
let metric=0,period=7,endDate=today()
const dayKey=iso=>new Date(iso+'T12:00:00').toLocaleDateString('pl-PL')
function shiftDate(iso,num){let d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+num);return d.toLocaleDateString('sv-SE')}
const totals=rows=>[1,2,3,4].map(i=>round(rows.reduce((n,x)=>n+(x[i]||0),0)*10)/10)
function rings(sum,goal,rows,date,iso=today()){
let kg=weightAt(iso),targets=macroTargets(goal,kg)
return `<div class=line><h3>Bilans dnia</h3><small>${date}</small></div><div class=energy><div class=dial style="--pct:${Math.min(100,100*sum[0]/goal)}%;--color:${colors[0]}"><b>${round(100*sum[0]/goal)}%</b></div><div><h2>${sum[0]} <small>/ ${goal} kcal</small></h2><strong>${goal>=sum[0]?'Pozostało':'Ponad cel'} · ${Math.abs(goal-sum[0])} kcal</strong></div></div><div class=macros>${sum.slice(1).map((x,i)=>`<div><div class=dial style="--pct:${Math.min(100,x*100/targets[i+1])}%;--color:${colors[i+1]}"><b>${round(x*100/targets[i+1])}%</b></div><div>${titles[i+1]}</div><small>${x} / ${targets[i+1]} g</small></div>`).join('')}</div><p><small>${macroNote(goal,kg)}${rows.some(x=>x.length<5)?' Sumy pomijają brakujące makro.':''}</small></p>`}
function refreshHistory(){historyBox.innerHTML=historyChart()}
function historyChart(){
let entries=Array.from({length:period},(_,i)=>{
let iso=shiftDate(endDate,i-period+1),rows=db.food[dayKey(iso)]||[]
return {iso,value:totals(rows)[metric],has:rows.some(r=>r[metric+1]!=null)}
})
let filled=entries.filter(d=>d.has),avg=filled.length?round(filled.reduce((n,d)=>n+d.value,0)/filled.length*10)/10:null
let max=Math.max(1,...filled.map(x=>x.value)),u=metric?'g':'kcal'
return `<div class=line><h3>Historia</h3><div class=row>${[7,30].map(n=>`<button class="${period===n?'on':''}" onclick="period=${n};refreshHistory()">${n} dni</button>`).join('')}</div></div>
<div class=metrics>${titles.map((t,i)=>`<button style="--color:${colors[i]}" class="${metric===i?'current':''}" onclick="metric=${i};refreshHistory()">${t}</button>`).join('')}</div>
<div class=line><div><small>Średnio w dniach z wpisami</small><h2>${avg??'—'} ${u}</h2></div><small>${filled.length} z ${period} dni</small></div>
<div class="bars p${period}" style="--color:${colors[metric]}">${entries.map((d,i)=>`<button onclick="dayReport('${d.iso}')" aria-label="${dayKey(d.iso)} · ${d.has?d.value+' '+u:'brak danych'}" title="${dayKey(d.iso)} · ${d.has?d.value+' '+u:'brak danych'}"><span style="height:${d.has?Math.max(2,100*d.value/max):0}%;background:${d.has?'var(--color)':'transparent'}"><small>${d.has?d.value:'–'}</small></span><em>${d.iso.slice(-2)}</em></button>`).join('')}</div>
<div class="line pager"><button aria-label="Wcześniej" onclick="endDate=shiftDate(endDate,-period);refreshHistory()">‹</button><small>${dayKey(entries[0].iso)} – ${dayKey(endDate)}</small><button aria-label="Później" ${endDate>=today()?'disabled':''} onclick="endDate=[today(),shiftDate(endDate,period)].sort()[0];refreshHistory()">›</button></div>
<div class="line actions"><small>Wybierz dzień, aby zobaczyć posiłki.</small><input type=date aria-label="Dzień w historii" max="${today()}" value="${endDate}" onchange="if(this.value&&this.validity.valid){endDate=this.value;refreshHistory();dayReport(endDate)}"></div>`}
function dayReport(iso){
let date=dayKey(iso),rows=db.food[date]||[],goal=iso===today()?dailyEnergy().goal:db.dailyGoals[iso]||db.goal
popup('Dziennik · '+date,burnHistory(iso,iso)+(rows.length?rings(totals(rows),goal,rows,date,iso)+(!db.dailyGoals[iso]?'<small>Porównanie z aktualnym celem.</small>':'')+rows.map((x,i)=>`<div class=entry><small>${mealNames[x[5]?.slot]||'Bez kategorii'}</small><br>${esc(x[0])} · ${x[1]} kcal<br><small>${macros(x)}</small>${mealDetails(x)}<button onclick="editFood('${iso}',${i})">Edytuj</button></div>`).join(''):'<p>Brak zapisanych posiłków w tym dniu.</p>'))}
const weekday=()=> (new Date().getDay()+6)%7
const guidedRow=date=>db.sessions.findIndex(x=>x[0]===date&&x[2]?.guided)
function workoutFor(date=today()){
 const idx=guidedRow(date)
 return idx>=0?db.sessions[idx][2]:db.warmup?.date===date?db.warmup:null
}
function snapshot(date,d){
 return {guided:true,date,d,items:db.plan.filter(x=>x.d===d).map(({i,s,r})=>({i,s:+s,r:+r})),marks:[]}
}
function stepsOf(w){
 return w.items.flatMap(({s},j)=>Array.from({length:s},(_,k)=>({j,k:k+1})))
}
function counted(w){return w.marks.filter(x=>x===1).length}
function syncWorkout(w){
 const idx=guidedRow(w.date),n=counted(w)
 if(n){
   db.sessions[idx<0?db.sessions.length:idx]=[w.date,n,w]
   delete db.warmup
 }else{
   if(idx>=0)db.sessions.splice(idx,1)
   db.warmup=w
 }
 save()
}
function exerciseSummary(w){
 let offset=0
 return w.items.map(({i,s,r})=>{
 const chunk=w.marks.slice(offset,offset+s),done=chunk.filter(x=>x===1).length
 const actual=chunk.flatMap((done,k)=>done&&w.results?.[offset+k]?[resultText({...w.results[offset+k],i})]:[])
 const same=actual.length>1&&actual.every(x=>x===actual[0])
 const result=same&&actual.length===done&&actual[0]===r+' '+unit(i)?'':
  same?actual.length+' × ('+actual[0]+')':actual.join(' · ')
 offset+=s
 return `<div class="dailyItem ${done===s?'checked':''}"><img alt="" src="${i}-0.jpg"><div>${data[i][0]}<br><small>${s} × ${r} ${unit(i)}${chunk.includes(0)?' · pominięto '+chunk.filter(x=>x===0).length:''}</small>${result?'<br><small>'+result+'</small>':''}</div><b>${done}/${s}</b></div>`
 }).join('')
}
function sessionInfo(index){
 const [date,n,w]=db.sessions[index]
 if(w?.manual)return `<details class=report><summary>${dayKey(date)} · ${n} serii</summary>${w.items.filter(x=>x.done).map(x=>'<p>'+data[x.i][0]+' · '+x.s+' serii</p>').join('')}</details>`
 if(!w?.guided)return dayKey(date)+' · '+n+' serii'
 let ended=w.marks.length===stepsOf(w).length
 return `<details class=report><summary>${dayKey(date)} · ${n} serii</summary><p>${ended?(n===w.marks.length?'Trening ukończony':'Zakończono z pominięciami'):'Trening częściowy'} · Rozgrzewka ✓</p>${exerciseSummary(w)}${date===today()?'<button onclick="chooseToday(&quot;gym&quot;)">Otwórz dzisiejszy trening</button>':''}</details>`
}
function updateStep(action,date,position){
 if(date!==today()){render();return}
 let w=workoutFor(date)
 if(action==='start'){
   if(w)return
   w=snapshot(date,dayChoice()?.d??weekday())
   if(!w.items.length)return
   w.preparing=true
   if(db.sessions.some(x=>x[0]===date)&&!confirm('Masz już wpis z dzisiaj. Rozpocząć osobny trening?'))return
 }else{
   if(!w||w.marks.length!==position)return
   if(w.preparing){
     if(action==='cancel'){delete db.warmup;save();render();return}
     if(action!=='warm')return
     w.preparing=false
   }else if(action==='undo'){
     if(!position){w.preparing=true;syncWorkout(w);render();return}
     w.marks.pop();w.results?.pop();w.until=0
   }else{
     if(!['skip','done'].includes(action)||position>=stepsOf(w).length)return
     let value=null
     w.until=0
     if(action==='done'){
       const kg=document.getElementById('setKg'),reps=document.getElementById('setReps')
       if(!kg?.reportValidity()||!reps?.reportValidity())return
       value={kg:+kg.value,reps:+reps.value}
       if(position+1<stepsOf(w).length&&(db.restSeconds??90))w.until=Date.now()+1000*(db.restSeconds??90)
     }
     ;(w.results??=[])[position]=value
     w.marks.push(action==='done'?1:0)
   }
 }
 syncWorkout(w);render()
}
function todayPage(){
 let date=today(),d=weekday(),active=workoutFor(date),w=active||snapshot(date,dayChoice()?.d??d),steps=stepsOf(w)
 let pos=w.marks.length,current=steps[pos],n=counted(w)
 const button=(act,txt,cls='')=>`<button class="${cls}" onclick="updateStep('${act}','${date}',${pos})">${txt}</button>`
 const planLink='<button onclick="day=weekday();go(1)">Mój plan</button>'
 const heading=`<div class="line top"><div><h1>Dzi<span>siaj</span></h1><p>${days[d]} · ${new Date().toLocaleDateString('pl-PL',{day:'numeric',month:'long',year:'numeric'})}</p></div><div class="row actions"><button onclick="configure()">${icon('sliders-horizontal')} Ustawienia</button>${planLink}</div></div>`
 let run=''
 if(!dayChoice()&&(db.personal?[0,2,4].includes(d):db.runDays?.includes(d))){
   const mins=db.runs.filter(([dt])=>dt===date).reduce((a,x)=>a+x[1],0)
   run=`<section class="box todayRun"><h2>${mins?'Bieg zapisany · '+mins+' min':'Opcjonalny bieg'}</h2>${mins?'<button onclick="go(4)">Zobacz postępy</button>':`<p>${d===0?'20–30':'15–25'} minut w tempie pozwalającym rozmawiać. Jeśli czujesz zmęczenie, odpocznij.</p><button class=on onclick="burnEditor({sport:1,min:20})">Dodaj bieg</button>`}</section>`
 }
 if(!steps.length){
   const next=Array.from({length:7},(_,i)=>(d+i+1)%7).find(j=>db.plan.some(t=>t.d===j))
   app.innerHTML=heading+(run||'<section class=box><h2>Dzień odpoczynku</h2><p>Na dziś nie masz zaplanowanego treningu siłowego.</p></section>')+`<section class=box><h3>${next===undefined?'Zaplanuj trening':'Następny trening · '+days[next]}</h3><p>${db.plan.filter(x=>x.d===next).map(x=>data[x.i][0]).join(' · ')||'Wybierz ćwiczenia w atlasie lub wygeneruj plan.'}</p><button onclick="day=${next??d};go(1)">Otwórz plan</button></section>`
   return
 }
 let card=''
 if(!active){
   const muscles=[...new Set(w.items.map(x=>groups[group(x.i)]))]
   card=`<small>PLAN NA DZIŚ</small><h2>${muscles.join(' · ')}</h2><p>Ćwiczenia · ${w.items.length} &nbsp; Serie · ${steps.length}</p><p>Zaczniesz od rozgrzewki, potem przejdziesz do pierwszego ćwiczenia.</p>${button('start','Zacznij trening','on primary')}`
 }else if(w.preparing){
   card=`<small>PRZED PIERWSZĄ SERIĄ</small><h2>Rozgrzewka · 5–10 min</h2><p>Zacznij od lekkiego ruchu, potem rozruszaj stawy, które dziś będą pracować. Przed ciężkimi seriami wykonaj lżejsze serie wprowadzające.</p><p>Na początek · <strong>${data[w.items[0].i][0]}</strong></p>${button('warm','Rozgrzewka zrobiona ✓','on primary')}${button('cancel','Wróć do planu dnia')}`
 }else if(current){
   const {i,s,r}=w.items[current.j],next=steps[pos+1]
   card=`<small>ĆWICZENIE ${current.j+1} Z ${w.items.length} · ROZGRZEWKA ✓</small><h2>${data[i][0]}</h2><div class="steps"><img alt="Początek" src="${i}-0.jpg"><img alt="Ruch" src="${i}-1.jpg"></div><div class="line prescription"><h3>Seria ${current.k} z ${s}</h3><strong>${r} ${unit(i)}</strong></div>${setPanel(w,current)}${button('done','Seria '+current.k+' zrobiona ✓','on primary')}<div class="line dailyActions">${button('undo',pos?'Cofnij krok':'Cofnij rozgrzewkę')}${button('skip','Pomiń serię')}</div><p>${next?'Dalej · '+(next.j===current.j?'seria '+next.k:data[w.items[next.j].i][0]):'Ostatnia seria treningu'}</p><details class=how><summary>Jak wykonać ćwiczenie?</summary><p>${data[i][3]}</p>${coach(i)}</details>`
 }else{
   card=`<h2>${n===steps.length?'Trening ukończony!':'Koniec treningu'}</h2><p>Wykonane serie · ${n} z ${steps.length}. ${n?'Zapisano w postępach.':'Bez wykonanych serii nie dodano treningu do postępów.'}</p>${endSummary(w)}<button class="on primary" onclick="go(4)">Zobacz postępy</button><button onclick="burnEditor()">Dodaj spalone kcal</button>${button('undo','Cofnij ostatni krok')}`
 }
 app.innerHTML=heading+`<div class="split guided"><section class="box stepCard"><div class=line><b>Wykonane serie</b><strong>${n} / ${steps.length}</strong></div><progress max="${steps.length}" value="${n}"></progress>${card}</section><section class="box"><details class=orderList ${active||window.innerWidth>850?'open':''}><summary>Kolejność ćwiczeń · ${w.items.length}</summary><p>${active?'Każda zaliczona seria zapisuje się na tym urządzeniu.':'Możesz też zapisać cały trening ręcznie w zakładce Mój plan.'}</p>${exerciseSummary(w)}</details></section></div>`+run
}
function dailySummary(date,d){
 if(cardioNow())return cardioBrief()
 const w=workoutFor(date)||snapshot(date,d)
 const run=db.personal?[0,2,4].includes(d):db.runDays?.includes(d)
 const running=db.runs.filter(([dt])=>dt===date).reduce((sum,x)=>sum+x[1],0)
 let text=''
 if(w.items.length){
  const focus=[...new Set(w.items.map(({i})=>groups[group(i)]))].join(' · ')
  text=`<h3>${focus}</h3><p>Ćwiczenia · ${w.items.length} &nbsp; Serie · ${stepsOf(w).length}</p><details><summary>Lista ćwiczeń</summary>${exerciseSummary(w)}</details>`
 }
 if(running)text+=`<p>Zapisany bieg · ${running} min</p>`
 else if(run)text+=`<h3>Opcjonalny bieg · ${d===0?'20–30':'15–25'} min</h3><p>Wybierz spokojne tempo lub odpocznij, jeśli brakuje Ci sił.</p>`
 return text||'<h3>Dzień regeneracji</h3><p>Nie masz dziś zaplanowanych ćwiczeń. Możesz odpocząć lub wybrać się na spacer.</p>'
}
function checkDay(){
 if(newerTab)return
 if(db.setupPending||cardioPreview||document.hidden)return
 const date=today()
 if(modal.open){
   const existing=document.getElementById('dailyCheck')
   if(!existing||existing.dataset.date===date)return
   modal.close()
 }
 if(page===5&&app.dataset?.workDate!==date){pauseCardio();render()}
 if(page===2&&app.querySelector('.journal')?.dataset.date!==dayKey(date)){
  if(dayKey(endDate)===app.querySelector('.journal')?.dataset.date)endDate=date
  foodView=0;mealSlot=undefined;render()
 }
 if(localStorage.formaCheckDate===date)return
 const known=db.weights[date]!=null
 const label=new Date().toLocaleDateString('pl-PL',{day:'numeric',month:'long'})
 popup('Dzień dobry!',`<div id=dailyCheck data-date="${date}">
 <strong>${days[weekday()]} · ${label}</strong>
 <section class="cue dailyBrief">${dailySummary(date,weekday())}</section>
 ${known?`<p>Dzisiejsza waga · <b>${db.weights[date]} kg</b>. Możesz ją zmienić w zakładce Postępy.</p><button class=on onclick="modal.close()">Dalej</button>`:`
 <form id=morningWeight>
 <label>Aktualna waga (kg)<input name=kg type=number min=1 max=500 step=0.1 inputmode=decimal placeholder="np. 78,5" required aria-describedby=weightNote></label>
 <small id=weightNote>Pomiar jest opcjonalny. Możesz go uzupełnić później w zakładce <b>Postępy → Masa ciała</b>.</small>
 <button class=on type=submit>Zapisz wagę</button>
 <button type=button onclick="modal.close()">Pomiń na dziś</button></form>`}
 </div>`)
 modal.scrollTop=0
 if(db.home?.motion!==false)document.getElementById('dailyCheck').classList.add('riseToday')
 localStorage.formaCheckDate=date
 if(!known)document.getElementById('morningWeight').onsubmit=e=>{
   e.preventDefault()
   if(today()!==date){checkDay();return}
   db.weights[date]=+e.target.elements.kg.value
   save();modal.close()
   if(page===4||page===5||db.flexKcal)render()
   msg('Waga zapisana w Postępach')
 }
}
function nextMidnight(){
 const now=new Date(),next=new Date(now)
 next.setHours(24,0,1,0)
 setTimeout(()=>{checkDay();nextMidnight()},next-now)
}
document.addEventListener('visibilitychange',checkDay)
window.addEventListener('pageshow',checkDay)
window.addEventListener('focus',checkDay)
modal.addEventListener('close',checkDay)
nextMidnight()
const scanRequested=new URLSearchParams(location.search).get('skan')==='1'
function enterApp(){
 page=scanRequested?2:5
 render()
 if(scanRequested)scanBox();else checkDay()
}
function energyGoal(p){return energyEstimate(p).goal}
function configure(){
 const fresh=!!db.setupPending, training=db.personal?{}:db.prefs||{}
 const p={aim:'0',level:'0',gear:'0',length:'1',days:[1,3,5],...training,
  ...db.person,runs:db.personal&&!fresh?[0,2,4]:db.runDays||[],avoid:fresh?'':db.avoid.join(', '),
  diet:veggie?'1':'0',method:fresh?'auto':'keep',mode:fresh?'auto':'keep',manual:db.goal}
 let step=0
 const stages=['Twój trening','Twój tydzień','Odżywianie','Twój plan']
 const option=(n,title,values)=>selectBox(n,title,values,p[n])
 const title=()=>`<div class="welcomeTop"><strong>FORMA · KROK ${step+1} Z 4</strong><progress max=4 value=${step+1}></progress></div><h2>${stages[step]}</h2>`
 const tickDays=(n,arr)=>`<div class="wide dayChoices">${days.map((x,i)=>`<label><input type=checkbox name="${n}" value="${i}" ${arr.includes(i)?'checked':''}><span>${x.slice(0,3)}</span></label>`).join('')}</div>`
 const planRows=()=>p.mode==='keep'?db.plan:p.mode==='split'?defaultPlan():build(p)
 const goal=()=>p.method==='auto'?energyGoal(p):p.method==='manual'?+p.manual:db.goal
 function screen(){
 let body=''
 if(step===0){
 body=`<p class=wide>${fresh?'Witaj! Dobierzemy ćwiczenia, plan tygodnia i cel kalorii. Odpowiedzi zostaną na tym urządzeniu.':'Zmień wybrane ustawienia. Historia treningów i posiłków pozostanie zapisana.'}</p>
 <label class=wide>Plan<select name=mode>${fresh?'':'<option value=keep>Zachowaj obecny plan</option>'}<option value=auto>Dobierz plan do moich odpowiedzi</option><option value=split>Siła i sylwetka · wt., czw., sob.</option></select></label>
 <div class="wide fields" id=autoTraining>${option('aim','Cel treningu',aims)}${option('level','Doświadczenie',['Początek','Trenuję regularnie'])}${option('gear','Sprzęt',['Siłownia','Tylko hantle','Bez sprzętu'])}${option('length','Czas treningu',['Ok. 25 min','Ok. 45 min'])}</div>
 <p class=wide id=splitInfo>Gotowy plan na siłownię dla osób znających podstawy. Klatka i triceps, plecy i biceps, nogi i core. Opcjonalne biegi w poniedziałek, środę i piątek.</p>`
 }else if(step===1){
 body=p.mode==='auto'?`<p class=wide>Wybierz od 1 do 4 dni na ćwiczenia siłowe. W miarę możliwości zostaw dzień odpoczynku między treningami.</p>${tickDays('week',p.days)}<h3 class=wide>Bieganie · opcjonalnie</h3><small class=wide>Zaznacz inne dni na spokojne biegi lub pozostaw puste.</small>${tickDays('running',p.runs)}`:
 `<div class=wide>${agenda()}</div>`
 }else if(step===2){
 body=`<label class=wide>Cel kalorii<select name=method><option value=auto>Oblicz na podstawie moich danych</option><option value=manual>Wpiszę własny cel</option><option value=keep>${fresh?'Ustawię później · tymczasowo 2000 kcal':'Zachowaj obecny cel'}</option></select></label>
 <div id=automatic class="wide fields"><small class=wide>Szacunek dla zdrowych dorosłych. W ciąży lub podczas karmienia wybierz własny cel ustalony ze specjalistą.</small>
 ${option('sex','Płeć do wzoru',['Kobieta','Mężczyzna'])}${field('age','Wiek',p.age,18,100)}${field('kg','Waga (kg)',p.kg,35,300,.1)}${field('cm','Wzrost (cm)',p.cm,130,230)}${option('act','Aktywność',activityLevels.map(x=>x[0]))}${option('target','Cel',['Utrzymanie','Redukcja −10%','Masa +7%'])}${activityGuide(p.act)}</div>
 <div class=wide id=manualGoal>${field('manual','Dzienny cel kcal',p.manual,1)}</div>
 <div class=wide>${option('diet','Pomysły na obiady',['Wszystkie','Wegetariańskie'])}</div>
 <label class=wide>Co pomijać w przepisach? (opcjonalnie)<input name=exclude type=text placeholder="np. ryby, cebula"></label>`
 }else{
 let c=p.method==='keep'?dailyEnergy().goal:goal()
 body=`<div class=wide>${agenda()}<div class=cue><strong>${c} kcal dziennie</strong>${p.method==='auto'?energySteps(p):''}<p>${macroText(c,p.method==='auto'?+p.kg:weightAt(today()))}</p></div>
 <p>${p.diet==='1'?'Obiady wegetariańskie':'Wszystkie obiady'} · ${p.avoid.trim()?'Pomiń: '+esc(p.avoid):'Bez wykluczeń'}</p>
 <small>${p.method==='auto'?'Zapiszemy stały cel i dzisiejszy pomiar wagi. Tryb dynamiczny włączysz w Energii z treningów. ':''}${!fresh&&p.mode!=='keep'?'Nowy plan zastąpi wybrany harmonogram. Rozpoczęty trening zachowa swoją kolejność. ':''}Ustawienia zmienisz w zakładce Dzisiaj.</small></div>`
 }
 modal.innerHTML=`<div class=onboarding>${title()}<form id=welcomeForm class=fields>${body}
 <strong role=alert id=setupError class=wide></strong><div class="wide welcomeBtns">${step?'<button type=button id=backStep>Wstecz</button>':''}<button class=on type=submit>${step===3?'Zapisz i przejdź dalej':'Dalej'}</button></div></form><button class=leave id=leaveSetup>${fresh?'Pomiń i użyj gotowego planu':'Anuluj zmiany'}</button></div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 let f=document.getElementById('welcomeForm'),el=f.elements
 function show(id,visible){let block=document.getElementById(id);block.hidden=!visible;block.querySelectorAll('input,select').forEach(x=>x.disabled=!visible)}
 if(step===0){
 el.mode.value=p.mode
 el.mode.onchange=()=>{show('autoTraining',el.mode.value==='auto');show('splitInfo',el.mode.value==='split')}
 el.mode.onchange()
 }
 if(step===2){
 bindActivity(f)
 el.exclude.value=p.avoid;el.method.value=p.method
 el.method.onchange=()=>{show('automatic',el.method.value==='auto');show('manualGoal',el.method.value==='manual')}
 el.method.onchange()
 }
 function read(){
 const values=new FormData(f)
 Object.assign(p,Object.fromEntries(values))
 if(step===1&&p.mode==='auto'){p.days=values.getAll('week').map(Number);p.runs=values.getAll('running').map(Number)}
 if(step===2)p.avoid=el.exclude.value
 }
 function leave(){modal.oncancel=null;modal.close();if(fresh){localStorage.formaCheckDate=today();db.setupPending=false;db.avoid=[];save();enterApp()}}
 modal.oncancel=e=>{e.preventDefault();if(!fresh)leave()}
 document.getElementById('leaveSetup').onclick=leave
 if(step)document.getElementById('backStep').onclick=()=>{read();step--;screen()}
 const warn=t=>document.getElementById('setupError').textContent=t
 f.onsubmit=e=>{
 e.preventDefault();read()
 if(step===1&&p.mode==='auto'){
 if(!p.days.length||p.days.length>4)return warn('Zaznacz od 1 do 4 dni treningu siłowego.')
 if(p.runs.some(d=>p.days.includes(d)))return warn('Wybierz bieganie w inne dni niż trening siłowy.')
 }
 if(step===2&&p.method==='auto'&&(goal()<1400||(+p.target===1&&p.kg/(p.cm/100)**2<18.5)))return warn('Ten wynik wymaga konsultacji z dietetykiem. Możesz ustawić cel później.')
 if(step<3){step++;screen();return}
 if(p.mode==='auto'){
 let next=planRows()
 if(db.personal)db.otherPlan=db.plan
 db.personal=false;db.plan=next;db.runDays=p.runs
 const {aim,gear,level,length,days:week}=p
 db.prefs=prefs={aim,gear,level,length,days:week}
 db.tip=aims[aim]+' · Sugerowane przerwy '+rest[aim]
 }else if(p.mode==='split'){
 if(!db.personal)db.otherPlan=db.plan
 db.personal=true;db.fullBody=false;db.plan=defaultPlan()
 }
 if(p.method==='auto'){
 const {age,sex,cm,kg,act,target}=p
 db.person={age,sex,cm,kg,act,target};db.weights[today()]=+kg
 }
 if(p.method!=="keep"){resetSmart();db.flexKcal=false;db.goal=goal()}
 snapshotEnergy()
 db.avoid=p.avoid.split(',').map(x=>x.trim()).filter(Boolean)
 db.veggie=veggie=p.diet==='1'
 if(fresh)localStorage.formaCheckDate=today()
 db.setupPending=false;save();modal.oncancel=null;modal.close()
 day=weekday()
 if(fresh)enterApp();else render()
 }
 }
 function agenda(){
 const rows=planRows(),runDays=p.mode==='split'||(p.mode==='keep'&&db.personal)?[0,2,4]:p.runs
 return days.map((x,d)=>{
 let xs=rows.filter(t=>t.d===d)
 if(!xs.length)return runDays.includes(d)?`<p>${x} · opcjonalny bieg</p>`:''
 return `<details class=entry><summary>${x} · ${xs.length} ćw.</summary><p>${xs.map(t=>data[t.i][0]+' · '+t.s+' × '+t.r+' '+unit(t.i)).join('<br>')}</p></details>`
 }).join('')||'<p>Plan jest pusty. Ćwiczenia dodasz w atlasie.</p>'
 }
 screen()
}
db.burn??=[]
// Discard obsolete pairing and daily sensor caches, preserving recorded workouts and weights.
if(!db.manualEnergyV1){
 for(const key of ['watchDays','watchLast','watchAuto','watchSources','hiddenWatch','shortcutId','shortcutWeight'])delete db[key]
 for(const day of Object.values(db.burnBase||{}))delete day.watch
 db.manualEnergyV1=true
 save()
}
if(location.hash.startsWith('#forma1='))history.replaceState(null,'',location.pathname+location.search)
const sports=['Siłownia','Bieganie','Rower','Spacer','Pływanie','Inny trening']
const effort=[[3,3.5,6],[6.5,8.5,11],[4,6.8,10],[2.5,3.8,5],[4.8,6,9.8],[3,5,8]]
function weightAt(date){
 const last=Object.keys(db.weights).filter(d=>d<=date).sort().pop()
 return +(db.weights[last]||db.person?.kg||'')||''
}
function burnSum(rows){return rows.reduce((a,x)=>a+x.kcal,0)}
function burns(date){return db.burn.filter(x=>x.date===date)}
function creditedGoal({base,share=100,target,offset=0},extra){
 const credit=round(extra*share/100)
 return {credit,goal:round((base+credit)*[1,.9,1.07][target])+offset}
}
function dynamicEstimate(p,kg,extra,{factor=1.2,share=100}={},offset=0){
 const base=round(energyEstimate({...p,kg}).base*factor)
 const {credit,goal}=creditedGoal({base,share,target:p.target,offset},extra)
 if(!Number.isFinite(goal)||goal<1400||p.age<18||(+p.target===1&&kg/(p.cm/100)**2<18.5))return {goal:db.goal,extra}
 return {goal,base,extra,credit,share,offset}
}
function dailyEnergy(date=today()){
 const p=db.person,kg=weightAt(date),extra=burnSum(burns(date))
 if(!p||!db.flexKcal||!kg)return {goal:db.goal,extra}
 return dynamicEstimate(p,kg,extra,db.energyPrefs,db.smartOffset||0)
}
function toggleBurn(on){
 if(on!==!!db.flexKcal)resetSmart()
 db.flexKcal=on;snapshotEnergy()
 save();render()
}
function burnPanel(){
 const {base,extra,goal,credit,share}=dailyEnergy()
 const rows=burns(today())
 return `<section class="box burnBox"><div class="line actions"><h3>Energia z treningów</h3><button class=on onclick="burnEditor()">+ Dodaj kcal</button></div>
 <div class=burnNumbers><div><small>Spalone dziś</small><b>${extra} kcal</b></div><div><small>Cel żywieniowy</small><b>${goal} kcal</b></div></div>
 ${rows.length?`<div class=burnToday>${rows.map(x=>`<button onclick="burnEditor({index:${db.burn.indexOf(x)}})"><span>${sports[x.sport]}${x.min?' · '+x.min+' min':''}</span><b>${x.kcal} kcal ✎</b></button>`).join('')}</div>`:''}
 <small>${base?'Baza '+base+' + treningi '+credit+' kcal ('+share+'%) · '+['utrzymanie','redukcja −10%','masa (początkowo +7%)'][db.person.target]+(db.smartOffset?' · korekta '+db.smartOffset+' kcal':''):db.flexKcal?'Tryb dynamiczny wstrzymany. Sprawdź profil i ustawienia.':'Stały cel. Treningi nie zwiększają limitu.'}</small>
 <button onclick="burnSettings()">${base?'Cel dynamiczny':'Ustaw cel dynamiczny'}</button>${smartCard()}</section>`
}
function burnSettings(){
 const p=db.person
 if(!p)return popup('Cel kalorii','<p>Do celu dynamicznego potrzebujesz profilu z wagą, wzrostem i wiekiem.</p><button class=on onclick="calculator()">Oblicz cel z profilu</button>')
 const kg=weightAt(today()),extra=burnSum(burns(today()))
 const settings=db.energyPrefs||{factor:1.2,share:db.flexKcal?100:75}
 popup('Cel kalorii',`<form id=energyPrefs class=fitStack>
 <small>${kg} kg · ${['Utrzymanie','Redukcja −10%','Masa +7%'][p.target]} · wzór Mifflina–St Jeora</small>
 <label>Ruch poza treningami<select name=factor>
 ${[[1.2,'Głównie siedzę'],[1.35,'Sporo chodzę lub stoję'],[1.5,'Pracuję fizycznie']].map(([n,t])=>`<option value="${n}" ${settings.factor===n?'selected':''}>${t} · ×${n.toLocaleString('pl-PL')}</option>`).join('')}</select></label>
 <small>Wybierz typowy dzień bez siłowni i biegania. Ruch z pracy uwzględnij tylko tutaj.</small>
 <label>Ile aktywnych kcal doliczać?<select name=share>${[0,25,50,75,100].map(n=>`<option value="${n}" ${settings.share===n?'selected':''}>${n}%</option>`).join('')}</select></label>
 <small>To ustawienie szacunkowe. Przy 75% z 400 kcal doliczymy 300 przed korektą na masę lub redukcję. Wpisuj wyłącznie aktywne kcal z treningu.</small>
 <div id=energyPreview class=fitPanel aria-live=polite></div>
 <button class=on>${db.flexKcal?'Zapisz cel dynamiczny':'Włącz cel dynamiczny'}</button>
 <button type=button onclick="modal.close();toggleBurn(false)">Stały · ${db.goal} kcal</button></form>
 <p>Zmiana trybu lub parametrów zeruje dotychczasową korektę. W trybie stałym aktywność może być już wliczona w cel.</p>${smartCard()}`)
 const f=document.getElementById('energyPrefs')
 function preview(){
  const factor=+f.elements.factor.value,share=+f.elements.share.value
  const changed=factor!==settings.factor||share!==settings.share
  const result=dynamicEstimate(p,kg,extra,{factor,share},changed?0:db.smartOffset||0)
  f.querySelector('button').disabled=!result.base
  f.querySelector('#energyPreview').innerHTML=result.base?
   `<small>Baza ${result.base} + trening ${result.credit} z ${extra} kcal</small><strong>Dzisiaj · ${result.goal} kcal</strong><span>${macroText(result.goal,kg)}</span><small>${macroNote(result.goal,kg)}${result.offset?' Korekta '+result.offset+' kcal.':''}</small>`:
   'Nie można zastosować tego celu. Sprawdź profil i skonsultuj cel z dietetykiem.'
  return {factor,share,changed}
 }
 f.oninput=preview;preview()
 f.onsubmit=e=>{
  e.preventDefault()
  const {factor,share,changed}=preview()
  if(f.querySelector('button').disabled)return
  if(changed){resetSmart();db.energyChanged=today()}
  db.energyPrefs={factor,share}
  modal.close();toggleBurn(true)
 }
}
function burnHistory(start,end){
 const rows=db.burn.map((x,i)=>({...x,i})).filter(x=>x.date>=start&&x.date<=end).sort((a,b)=>b.date.localeCompare(a.date))
 const duration=rows.reduce((s,x)=>s+(x.min||0),0)
 return `<section class="box burnBox"><div class="line actions"><h3>Energia z treningów · ${burnSum(rows)} kcal</h3><button onclick="burnEditor({date:'${start===end?start:today()}'})">+ Dodaj kcal</button></div>
 <small>${duration?'Zapisany czas · '+duration+' min. ':''}Serie zapisujesz oddzielnie w planie.</small>
 <div class=burnList>${rows.map(x=>`<div class=line><div><b>${sports[x.sport]} · ${x.kcal} kcal</b><br><small>${dayKey(x.date)}${x.min?' · '+x.min+' min':''}${x.source==='Szacunek'?' · szacunek':''}</small></div><button onclick="burnEditor({index:${x.i}})">Edytuj</button></div>`).join('')}</div></section>`
}
function dropBurn(i){
 const [x]=db.burn.splice(i,1)
 db.runs=db.runs.filter(r=>r[2]!==x.id)
 recalcBurn(x.date)
}
function removeBurn(i){
 if(!confirm(db.runs.some(r=>r[2]===db.burn[i].id)?'Usunąć kalorie i powiązany bieg?':'Usunąć ten wpis kalorii?'))return
 dropBurn(i);save();if(modal.open)modal.close();render()
}
function burnEditor(seed={}){
 const previous=db.burn[seed.index],date=previous?.date||seed.date||today()
 const sport=previous?.sport??seed.sport??0
 const mins=previous?.min||seed.min||''
 const choices=(name,title,options,selected)=>`<fieldset class=burnChoices><legend>${title}</legend><div>
 ${options.map((text,i)=>`<label><input type=radio name="${name}" value="${i}" ${i===+selected?'checked':''}><span>${text}</span></label>`).join('')}
 </div></fieldset>`
 popup(previous?'Edytuj trening':'Energia z treningu',`<form id=burnForm>
 <div class=burnTabs><button type=button data-mode=kcal>Wpisz kcal</button><button type=button data-mode=time>Oblicz z czasu</button></div>
 ${choices('sport','Aktywność',sports,sport)}
 <div class=burnPair><label>Data<input name=dt type=date max="${today()}" value="${date}" required></label>
 <label><span id=minuteLabel></span><input name=min type=number min=1 max=1440 inputmode=numeric value="${mins}" placeholder="min"></label></div>
 <div id=directBurn><label>Aktywne kcal z treningu<input type=number min=1 max=20000 inputmode=numeric name=active placeholder="np. 250" value="${previous?.kcal||''}"></label>
 <div class=quickValues>${[100,200,300,500].map(v=>`<button type=button data-kcal="${v}">${v} kcal</button>`).join('')}</div></div>
 <div id=timedBurn><div class=quickValues>${[15,30,45,60].map(v=>`<button type=button data-min="${v}">${v} min</button>`).join('')}</div>
 <div class=burnPair>${choices('level','Intensywność',['Lekka','Średnia','Duża'],previous?.level??1)}
 ${field('kg','Waga (kg)',previous?.kg||weightAt(date),1,500,.1)}</div>
 <small>Szacunek uwzględnia wagę, czas i intensywność. Odliczamy energię spoczynkową.</small></div>
 <button class=on type=submit aria-live=polite>Zapisz</button>
 ${previous?`<button type=button onclick="removeBurn(${seed.index})">Usuń wpis</button>`:''}</form>`)
 modal.scrollTop=0
 const f=document.getElementById('burnForm'),e=f.elements,saveButton=f.querySelector('[type=submit]')
 let timed=previous?previous.source==='Szacunek':!!mins
 function preview(){
 const kcal=timed?round((effort[e.sport.value][e.level.value]-1)*3.5*e.kg.value*e.min.value/200):+e.active.value
 saveButton.textContent=kcal>0?'Zapisz · '+(timed?'ok. ':'')+kcal+' kcal':'Zapisz trening'
 return kcal
 }
 function mode(){
 f.querySelector('#directBurn').hidden=timed
 f.querySelector('#timedBurn').hidden=!timed
 e.active.disabled=timed;e.active.required=!timed
 e.kg.disabled=!timed
 f.querySelector('#timedBurn fieldset').disabled=!timed
 e.min.required=timed
 f.querySelector('#minuteLabel').textContent=timed?'Czas (min)':'Czas (opcjonalnie)'
 f.querySelectorAll('[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',String((btn.dataset.mode==='time')===timed)))
 preview()
 }
 f.querySelectorAll('[data-mode]').forEach(btn=>btn.onclick=()=>{timed=btn.dataset.mode==='time';mode()})
 f.querySelectorAll('.quickValues button').forEach(btn=>btn.onclick=()=>{
 const input=btn.dataset.min?e.min:e.active
 input.value=btn.dataset.min||btn.dataset.kcal;preview()
 })
 e.dt.onchange=()=>{e.kg.value=weightAt(e.dt.value);preview()}
 f.oninput=preview;mode()
 f.onsubmit=event=>{
 event.preventDefault()
 const kcal=preview(),date=e.dt.value,sport=+e.sport.value,min=+e.min.value
 if(!(kcal>=1&&kcal<=20000))return alert('Sprawdź dane treningu.')
 if(burns(date).some(x=>x!==previous&&x.sport===sport&&x.kcal===kcal&&x.min===min)&&!confirm('Taki wpis już istnieje. Dodać kolejny?'))return
 if(previous&&db.runs.some(r=>r[2]===previous.id)&&(!min||sport!==1)&&!confirm('Zmiana usunie czas biegu z postępów. Kontynuować?'))return
 const id=previous?.id||'burn-'+Date.now()
 const row={...previous,id,date,sport,min,kcal,source:timed?'Szacunek':'Ręcznie',kg:timed?+e.kg.value:undefined,level:timed?+e.level.value:undefined}
 if(previous){dropBurn(seed.index);db.burn.splice(seed.index,0,row)}
 else db.burn.push(row)
 if(sport===1&&min)db.runs.push([date,min,id])
 recalcBurn(date);snapshotEnergy();save();modal.close();render();msg('Zapisano · '+kcal+' kcal')
 }
}
function recalcBurn(date){
 const saved=db.burnBase?.[date]
 if(saved){
  const {goal}=creditedGoal(saved,burnSum(burns(date)))
  db.dailyGoals[date]=goal>=1400?goal:saved.fixed||db.goal
 }
}
function snapshotEnergy(){
 const {goal,base,share}=dailyEnergy()
 db.dailyGoals[today()]=goal
 db.burnBase??={}
 if(base)db.burnBase[today()]={base,share,fixed:db.goal,target:db.person.target,offset:db.smartOffset||0}
 else delete db.burnBase[today()]
}
function foodKcal(date){return round(totals(db.food[dayKey(date)]||[])[0])}
function smartReport(){
 const end=shiftDate(today(),-1)
 const days=Array.from({length:28},(_,i)=>shiftDate(end,i-27))
 const mean=a=>a.reduce((s,n)=>s+n,0)/a.length
 const logged=days.filter(d=>foodKcal(d)>0)
 const complete=days.filter(d=>db.completeMeals?.[d]===foodKcal(d)&&foodKcal(d)>0)
 const weigh=ds=>ds.filter(d=>db.weights[d]>=35&&db.weights[d]<=300)
 const info={logged,complete,weightDays:weigh(days).length}
 const p=db.person
 if(!p||p.age<18||!p.cm)return {...info,reason:'Oblicz cel z profilu, aby określić utrzymanie, redukcję lub masę.'}
 const kg=weightAt(today())
 if(!kg||kg/(p.cm/100)**2<18.5)return {...info,reason:'Przed zmianą kalorii skonsultuj cel z dietetykiem.'}
 for(const length of [28,21,14]){
 const span=days.slice(-length),used=span.filter(d=>complete.includes(d))
 if(db.smart?.date&&span[0]<db.smart.date&&shiftDate(db.smart.date,14)<=today())continue
 if(db.flexKcal&&db.energyChanged&&span[0]<db.energyChanged)continue
 const first=weigh(span.slice(0,7)),last=weigh(span.slice(-7))
 if(used.length<Math.ceil(length*.8)||first.length<3||last.length<3)continue
 const avg=mean(used.map(foodKcal))
 const diff=mean(last.map(d=>+db.weights[d]))-mean(first.map(d=>+db.weights[d]))
 const gap=mean(last.map(d=>span.indexOf(d)))-mean(first.map(d=>span.indexOf(d)))
 const weekly=diff*7/gap
 const maintenance=round(avg-7700*diff/gap)
 const reference=energyEstimate({...p,kg})
 const target=round(maintenance*[1,.9,1.07][p.target])
 const stats={...info,length,count:used.length,avg:round(avg),weekly,maintenance,target}
 if(avg<1400||target<1400||Math.abs(weekly)>kg*.01||maintenance<reference.base||maintenance>reference.base*2.5)
 return {...stats,reason:'Wyniki są nietypowe. Sprawdź kompletność posiłków i pomiary. Przed zmianą celu porozmawiaj z dietetykiem.'}
 const lastChange=db.smart?.date
 if(lastChange&&shiftDate(lastChange,14)>today())return {...stats,reason:'Kolejna ocena od '+dayKey(shiftDate(lastChange,14))+'. Daj sobie czas na obserwację efektów.'}
 const current=db.flexKcal?round(mean(used.map(d=>db.dailyGoals[d]||db.goal))):db.goal
 // In dynamic mode each historical goal already contains that day's training.
 if(db.flexKcal&&!dailyEnergy().base)return {...stats,reason:'Sprawdź profil i ustawienia celu dynamicznego.'}
 const training=used.reduce((n,d)=>n+burnSum(burns(d)),0)
 stats.training=round(training/used.length)
 let change=Math.abs(target-current)<75?0:Math.sign(target-current)*100
 if(+p.target===2){
  // Use measured rate of gain rather than assuming a fixed energy cost of muscle.
  const slow=kg*.001,fast=kg*.0025
  stats.band=[slow,fast]
  change=weekly<slow?100:weekly>fast?-100:0
  if(change&&Math.abs(avg-current)>150)return {...stats,reason:'Średnie spożycie różni się od celu o ponad 150 kcal. Sprawdź wpisy i regularność jedzenia przed zmianą celu.'}
 }
 if(current+change<1400||dailyEnergy().goal+change<1400)return {...stats,reason:'Sprawdź swój cel z dietetykiem.'}
 return {...stats,current,change}
 }
 if(db.flexKcal&&db.energyChanged&&shiftDate(db.energyChanged,14)>today())return {...info,reason:'Po zmianie parametrów zbieramy dane przez co najmniej 14 dni. Pierwsza ocena od '+dayKey(shiftDate(db.energyChanged,14))+'.'}
 return {...info,reason:'Potrzeba co najmniej 12 pełnych dni z ostatnich 14 oraz po 3 pomiary wagi w pierwszym i ostatnim tygodniu. Dzisiaj jeszcze się nie liczy.'}
}
function smartLabel(r){
 if(r.reason)return 'Zobacz analizę'
 return r.change?(r.change>0?'+':'')+r.change+' kcal dziennie':'Bez zmian'
}
function smartCard(){
 const r=smartReport()
 return `<div class=smartCard><div><b>Inteligentny cel</b><small>${r.length?r.count+' pełnych dni z '+r.length:r.complete.length+' pełnych dni w ostatnich 28 dniach'}</small></div><button onclick="smartBox()">${smartLabel(r)}</button></div>`
}
function smartBox(){
 const r=smartReport()
 popup('Inteligentny cel',`<div class=smartHelp>
 <div class=energyGuide><strong>${r.reason?'Analiza dziennika':smartLabel(r)}</strong>
 ${r.reason?`<p>${r.reason}</p>`:`<p>${db.flexKcal?'Średni cel dynamiczny':'Obecny cel'} · ${r.current} kcal. Proponowany cel · ${r.current+r.change} kcal.</p>`}
 ${r.length?`<p>Ostatnie ${r.length} dni · ${r.count} pełnych dni · średnio ${r.avg} kcal. Trend wagi · ${r.weekly.toFixed(2).replace('.',',')} kg/tydz.</p>`:''}
 ${r.band?`<p>Orientacyjne tempo na masie · ${r.band.map(x=>round(x*1000)).join('–')} g/tydz. ${r.reason?'':r.change===0?'Waga rośnie w tym zakresie.':r.change>0?'Waga rośnie wolniej od założenia.':'Waga rośnie szybciej od założenia.'}</p>`:''}
 ${r.training!==undefined?`<p>Zapisane aktywne kcal · średnio ${r.training} dziennie w pełnych dniach. ${db.flexKcal?'Wykorzystujemy zapisane cele z treningami, bez ponownego doliczania spalania.':''}</p>`:''}
 ${!r.reason?`<p>Szacowane utrzymanie · ${r.maintenance} kcal. Cel · ${['utrzymanie','redukcja −10%','masa (początkowo +7%)'][db.person.target]}.</p>`:''}</div>
 ${r.change?`<p>Zmiana o ${r.change} kcal obejmie dzisiejszy i kolejne dni. ${db.flexKcal?'Cel nadal będzie uwzględniał aktywność.':''}</p><button class=on onclick="acceptSmart()">Zastosuj korektę</button> <button onclick="modal.close()">Zostaw obecny cel</button>`:''}
 ${!db.person?'<button class=on onclick="calculator()">Oblicz cel z profilu</button>':''}
 ${db.smart?`<p>Ostatnia korekta · ${dayKey(db.smart.date)} · ${db.smart.change} kcal</p><button onclick="undoSmart()">Cofnij ostatnią korektę</button>`:''}
 ${db.person&&!db.flexKcal?'<p>Masz stały cel. Aby uwzględniać też energię z treningów, włącz cel dynamiczny. Zmiana trybu resetuje korektę.</p><button onclick="burnSettings()">Ustawienia celu</button>':''}
 <h3>Kompletne dni</h3><small>Zaznacz tylko dni, w których zapisano wszystko, łącznie z przekąskami i napojami. Pomiary wagi dodasz w Postępach.</small>
 <form id=completeDays><div class=smartDays>${r.logged.slice().reverse().map(d=>`<label><input type=checkbox value="${d}" ${r.complete.includes(d)?'checked':''}>${dayKey(d)} · ${foodKcal(d)} kcal</label>`).join('')||'<p>Brak wcześniejszych wpisów z posiłkami.</p>'}</div>
 ${r.logged.length?'<button class=on>Zapisz dni i przelicz</button>':''}</form>
 <details><summary>Jak powstaje propozycja?</summary><p>Wybieramy najdłuższe dostępne okno 28, 21 lub 14 dni z co najmniej 80% pełnych dni. Porównujemy średnie wagi z pierwszych i ostatnich 7 dni, uwzględniając daty pomiarów. Od średniej spożytych kcal odejmujemy szacunkową zmianę zapasów energii (7700 kcal na kg zmiany wagi podzielone przez odstęp w dniach).</p>
 <p>To przybliżenie dla zdrowych dorosłych. Woda i budowanie mięśni mogą zniekształcić wynik. Na masie porównujemy trend z zakresem 0,1–0,25% masy ciała na tydzień. Przy redukcji lub utrzymaniu różnica mniejsza niż 75 kcal nie zmienia celu. Proponujemy maksymalnie jeden krok o 100 kcal co 14 dni. Zmiany wymagają potwierdzenia. Nie stosuj w ciąży ani podczas karmienia.</p></details></div>`)
 modal.scrollTop=0
 document.getElementById('completeDays').onsubmit=e=>{
 e.preventDefault();db.completeMeals??={}
 for(const input of e.target.querySelectorAll('input')){
 if(input.checked)db.completeMeals[input.value]=foodKcal(input.value)
 else delete db.completeMeals[input.value]
 }
 save();render();smartBox()
 }
}
function acceptSmart(){
 const {change}=smartReport()
 if(!change)return smartBox()
 db.smart={date:today(),change}
 if(db.flexKcal)db.smartOffset=(db.smartOffset||0)+change
 else db.goal+=change
 snapshotEnergy();save();modal.close();render();msg('Zaktualizowano cel')
}
function undoSmart(){
 if(!db.smart)return
 if(db.flexKcal)db.smartOffset-=db.smart.change
 else db.goal-=db.smart.change
 delete db.smart;snapshotEnergy();save();modal.close();render()
}
function resetSmart(){delete db.smart;delete db.smartOffset}

window.addEventListener('storage',event=>{
 if(event.key!=='forma'||!event.newValue||event.newValue===JSON.stringify(db))return
 newerTab=true
 if(!document.hidden&&!modal.open)location.reload()
})
window.addEventListener('pageshow',()=>{if(newerTab)location.reload()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&newerTab)location.reload()},true)

// Wyniki mają te same indeksy co marks. Stare sesje nie mają pomiarów.
function lifts(w){
 if(!w?.guided)return []
 return stepsOf(w).flatMap(({j,k},p)=>w.marks[p]===1&&w.results?.[p]?[{...w.results[p],i:w.items[j].i,k,date:w.date}]:[])
}
function liftHistory(i){
 return db.sessions.flatMap(x=>lifts(x[2])).filter(x=>x.i===i).sort((a,b)=>a.date.localeCompare(b.date))
}
function resultText(x){
 return (x.kg?x.kg+' kg × ':'')+x.reps+' '+unit(x.i)
}
function setPanel(w,{j,k}){
 const {i,r,s}=w.items[j],past=liftHistory(i).filter(x=>x.date<w.date)
 const last=past.filter(x=>x.date===past.at(-1).date),prev=last.find(x=>x.k===k)||last.at(-1)
 const prior=lifts(w).filter(x=>x.i===i).at(-1)
 const ready=last.length>=s&&prev?.kg&&last.every(x=>x.reps>=r&&x.kg===prev.kg)&&i!==22
 return `<div class=fitPanel>
 ${prev?'<small>Ostatnio · '+shortDay(prev.date)+' · seria '+prev.k+'</small><strong>'+resultText(prev)+'</strong>':''}
 ${ready?'<small>Cel osiągnięty we wszystkich seriach. Jeśli technika jest stabilna i masz zapas, rozważ ok. '+(round(prev.kg*1.025*10)/10)+' kg (+2,5%).</small>':''}
 <div class=fitPair><label>Ciężar (kg)<input id=setKg type=number min=0 step=any max=1500 inputmode=decimal placeholder="0" value="${prior?.kg??prev?.kg??''}"></label>
 <label>${i===22?'Sekundy':'Powtórzenia'}<input id=setReps type=number min=1 max=9999 required inputmode=numeric value="${r}"></label></div>
 <small>Wpisz łączny ciężar zewnętrzny. Bez obciążenia zostaw puste.</small>
 <div class=fitRow><b id=restClock aria-live=off></b><select aria-label="Długość przerwy" onchange="setBreak(+this.value)">${[0,30,60,90,120,180].map(n=>`<option value="${n}" ${n===(db.restSeconds??90)?'selected':''}>${n?'Przerwa · '+n+' s':'Bez przerwy'}</option>`).join('')}</select><button id=restSkip onclick="stopBreak()" hidden>Pomiń</button></div></div>`
}
function setBreak(n){
 db.restSeconds=n
 const w=workoutFor()
 if(w?.until>Date.now())w.until=Date.now()+1000*n
 save();tickBreak()
}
function stopBreak(){workoutFor().until=0;save();tickBreak()}
let restTimeout
function tickBreak(){
 clearTimeout(restTimeout)
 const clock=document.getElementById('restClock')
 if(!clock)return
 const until=workoutFor()?.until,seconds=Math.ceil((until-Date.now())/1000)
 if(seconds>0)restTimeout=setTimeout(tickBreak,500)
 clock.textContent=seconds>0?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):until?'Koniec przerwy':''
 document.getElementById('restSkip').hidden=!(seconds>0)
}

function endSummary(w){
 const rows=lifts(w)
 if(!rows.length)return ''
 const volume=rows.reduce((n,x)=>n+(x.i===22?0:x.reps*x.kg),0)
 const records=[...new Set(rows.map(x=>x.i))].filter(i=>{
  const old=liftHistory(i).filter(x=>x.date<w.date)
  const metric=x=>x.kg||0
  return old.length&&Math.max(...rows.filter(x=>x.i===i).map(metric))>Math.max(...old.map(metric))
 })
 return `<div class=fitPanel><b>${new Set(rows.map(x=>x.i)).size} ćw. · ${rows.reduce((n,x)=>n+(x.i===22?0:x.reps),0)} powt.</b><span>Objętość z obciążeniem · ${+volume.toFixed(2)} kg</span>${records.map(i=>'<strong>Rekord ciężaru · '+data[i][0]+'</strong>').join('')}</div>`
}
let strengthId=-1,weekOffset=0
function strength(){
 const ids=[...new Set(db.sessions.flatMap(x=>lifts(x[2])).map(x=>x.i))]
 if(!ids.length)return '<h3>Siła i rekordy</h3><p>Zalicz serię w zakładce Dzisiaj, aby rozpocząć wykres.</p>'
 if(!ids.includes(strengthId))strengthId=ids[0]
 const all=liftHistory(strengthId),weighted=all.some(x=>x.kg>0)
 const metric=x=>weighted?x.kg:x.reps,label=weighted?'kg':unit(strengthId)
 const grouped=new Map()
 for(const x of all){
  if(!grouped.has(x.date))grouped.set(x.date,[])
  grouped.get(x.date).push(x)
 }
 const dates=[...grouped.keys()],byDay=[...grouped.values()]
 const record=Math.max(...all.map(metric))
 const start=progressData().start
 const values=byDay.filter(xs=>xs[0].date>=start).map(xs=>[xs[0].date,Math.max(...xs.map(metric))])
 const max=Math.max(1,...values.map(x=>x[1]))
 return `<div class=fitRow><h3>Siła i rekordy</h3><strong>Rekord · ${record} ${label}</strong></div>
 <select aria-label="Wykres ćwiczenia" onchange="strengthId=+this.value;this.parentElement.innerHTML=strength()">${ids.map(i=>`<option value=${i} ${i===strengthId?'selected':''}>${data[i][0]}</option>`).join('')}</select>
 <small>Najlepszy wynik dnia · ${weighted?'największy ciężar':'najdłuższa seria'} · rekord z całej historii</small>
 ${values.length?`<div class=liftChart dir=rtl>${values.reverse().map(([d,v])=>`<div title="${dayKey(d)}"><b>${v}</b><i style="height:${Math.max(2,100*v/max)}px"></i><small>${shortDay(d)}</small></div>`).join('')}</div>`:'<p>Brak serii w tym okresie.</p>'}
 <details><summary>Historia serii · ${dates.length} ${dates.length===1?"dzień":"dni"}</summary>${byDay.reverse().map(xs=>'<p>'+dayKey(xs[0].date)+'<br>'+xs.map(resultText).join(' · ')+'</p>').join('')}</details>`
}
function weekly(){
 const start=shiftDate(today(),-weekday()+weekOffset*7),end=shiftDate(start,6)
 const within=([d])=>d>=start&&d<=end
 const sessions=db.sessions.filter(within),runs=db.runs.filter(within)
 const meals=Array.from({length:7},(_,i)=>db.food[dayKey(shiftDate(start,i))]).filter(x=>x?.length)
 const sum=xs=>xs.reduce((a,x)=>a+x[1],0)
 const metrics=[['Treningi siłowe',sessions.length],['Serie',sum(sessions)],['Bieganie',sum(runs)+' min'],['Aktywne kcal',burnSum(db.burn.filter(x=>within([x.date])))]]
 const cardio=cardioLog().filter(within)
 if(cardio.length||db.cardioMode)metrics.push(['Cardio w rytmie',cardio.length],['Czas cardio',cardio.reduce((n,[,x])=>n+x.min,0)+' min'])
 const avg=totals(meals.flat()).map(n=>round(n/(meals.length||1)))
 return `<h3>Raport tygodniowy</h3><div class=fitRow><button aria-label="Poprzedni tydzień" onclick="weekOffset--;this.closest('section').innerHTML=weekly()">←</button><b>${shortDay(start)} – ${dayKey(end)}</b><button aria-label="Następny tydzień" ${weekOffset?'':'disabled'} onclick="weekOffset++;this.closest('section').innerHTML=weekly()">→</button></div>
 <div class=fitPair>${metrics.map(([k,v])=>'<div class=fitPanel><small>'+k+'</small><strong>'+v+'</strong></div>').join('')}</div>
 <small>${meals.length?'Średnio z dni z wpisami ('+meals.length+'/7) · '+avg[0]+' kcal · '+macros(['',...avg]):'Brak wpisów żywieniowych w tym tygodniu.'}</small>`
}
function dashboard(){
 const rows=db.food[dayKey(today())]||[],sum=totals(rows),goal=dailyEnergy().goal
 const weights=Object.keys(db.weights).filter(d=>d<=today()).sort(),last=weights.at(-1)
 const diff=db.weights[last]-db.weights[weights.at(-2)]
 const muscles={}
 for(const [date,,w] of db.sessions){
  if(!w?.items||date>today())continue
  let offset=0
  for(const {i,s,done} of w.items){
   const completed=w.manual?done:w.guided&&w.marks.slice(offset,offset+Number(s)).includes(1)
   offset+=Number(s)
   if(!completed)continue
   const key=group(i)===5?(tagsFor(i)[0]||'Ramiona'):groups[group(i)]
   muscles[key]=Math.min(muscles[key]??Infinity,dayNum(today())-dayNum(date))
  }
 }
 return `<div class="fitGrid homeFit"><section class="box fitStack"><div class=fitRow><h3>Bilans dnia</h3><strong>${round(Math.abs(goal-sum[0]))} kcal ${sum[0]>goal?'ponad cel':'do celu'}</strong></div>
 ${macroTargets(goal).map((v,i)=>`<div class=fitMeter><small>${titles[i]}</small><progress style="accent-color:${colors[i]}" max="${v}" value="${sum[i]}"></progress><b>${round(sum[i])} / ${v}${i?' g':''}</b></div>`).join('')}
 <div class=fitRow><button class=on onclick="openFood()">+ Posiłek</button><button onclick="scanBox(true)">${icon('scan-line')} Skanuj</button></div></section>
 <section class="box fitStack"><div class=fitRow><h3>Masa ciała</h3><button onclick="weightEditor()">+ Pomiar</button></div>
 <strong>${last?kgText(+db.weights[last])+' · '+shortDay(last):'Brak pomiaru'}</strong><small>${weights.length>1?(diff>0?'+':'')+kgText(diff)+' od '+shortDay(weights.at(-2)):'Dwa pomiary pokażą zmianę wagi.'}</small>
 <details open><summary>Regeneracja partii</summary><small>Ostatnia seria na daną partię. Kolor wyróżnia dziś i wczoraj. Oceń gotowość po samopoczuciu.</small>
 <div class=fitRow>${Object.entries(muscles).map(([m,n])=>'<span class='+(n<2?'recentMuscle':'olderMuscle')+'>'+m+' · '+(n===0?'dziś':n===1?'wczoraj':n+' dni temu')+'</span>').join('')||'<small>Brak serii z planu.</small>'}</div></details></section></div>`
}
function macroPlan(goal,kg){
 const protein=round(2*kg),fat=round(.9*kg),left=goal-4*protein-9*fat
 // Leave room for carbohydrate even with very low manual targets.
 if(kg>=35&&kg<=300&&left>=goal*.2)return {grams:[goal,protein,fat,round(left/4)],weighted:true}
 return {grams:[goal,...[.25/4,.3/9,.45/4].map(f=>Math.max(1,round(goal*f)))],weighted:false}
}
function macroTargets(goal,kg=weightAt(today())){return macroPlan(goal,kg).grams}
function macroText(goal,kg){
 const [,b,t,w]=macroTargets(goal,kg)
 return 'Białko '+b+' g · tłuszcze '+t+' g · węglowodany '+w+' g'
}
function macroNote(goal,kg){
 return macroPlan(goal,kg).weighted?'Białko 2 g/kg · tłuszcze 0,9 g/kg · pozostałe kcal na węglowodany.':'Brak odpowiedniego pomiaru lub zbyt mały budżet na ten podział. Orientacyjnie 25% białka, 30% tłuszczu i 45% węglowodanów.'
}

db.starFoods??=[]
db.myMeals??=[]
db.basket??={}
db.water??={}
function foodTools(){
 const ml=db.water[today()]||0
 return `<div class="fitGrid foodTools"><section class="box fitStack"><h3>Moja kuchnia</h3><div class=fitRow>
 <button onclick="myKitchen()">Moje przepisy · ${db.myMeals.length}</button>
 <button onclick="copyMenu()">Kopiuj posiłki</button>
 <button onclick="shopping()">Zakupy · ${Object.values(db.basket).filter(x=>!x.done).length}</button></div></section>
 <section class="box fitStack"><div class=fitRow><h3>Woda</h3><strong>${ml} ml</strong></div>
 <div class=fitRow>${[-250,250,500].map(v=>`<button ${!ml&&v<0?'disabled':''} onclick="db.water[today()]=Math.max(0,(db.water[today()]||0)+(${v}));save();render()">${v>0?'+':''}${v} ml</button>`).join('')}</div></section></div>`
}
function copyMenu(){
 const dates=foodDates().filter(k=>k!==dayKey(today()))
 if(!dates.length)return popup('Kopiuj posiłki','<p>Brak posiłków z poprzednich dni.</p>')
 popup('Kopiuj posiłki',`<form id=copyForm class=fitStack><select aria-label="Dzień">${dates.map((d,i)=>'<option value='+i+'>'+esc(d)+'</option>').join('')}</select><div id=copyRows></div><button class=on>Dodaj zaznaczone na dziś</button></form>`)
 const form=document.getElementById('copyForm'),select=form.querySelector('select'),rows=()=>db.food[dates[select.value]]
 select.onchange=()=>form.querySelector('div').innerHTML=rows().map((x,i)=>`<label class=fitCheck><input type=checkbox value=${i}><span>${esc(x[0])} · ${x[1]} kcal</span></label>`).join('')
 select.onchange()
 form.onsubmit=e=>{
  e.preventDefault()
  const chosen=[...form.querySelectorAll('input:checked')].map(c=>rows()[c.value])
  if(!chosen.length)return msg('Zaznacz posiłek')
  snapshotEnergy();(db.food[dayKey(today())]??=[]).push(...chosen);save();modal.close();render();msg('Dodano posiłki')
 }
}
function myKitchen(){
 popup('Moje przepisy',`<div class=fitStack><button class=on onclick="editLunch(['',[],'Dodaj produkty i ustaw gramaturę.'])">+ Nowy przepis</button>
 ${db.myMeals.map(([n,items,,count],i)=>`<div class=fitRow><button onclick="editLunch(db.myMeals[${i}],${i})">${esc(n)} · ${round(nutrients(items)[0]/count)} kcal/porcję</button><button onclick="if(confirm('Usunąć przepis?')){db.myMeals.splice(${i},1);save();render();myKitchen()}">Usuń</button></div>`).join('')}</div>`)
}
const pieceDefaults=[]
// Stałe porcje w katalogu, bez modyfikacji dań zapisanych przez użytkownika.
for(const book of [breakfasts,recipes,evening,snacks])for(const [,items] of book){
 for(const item of items)if([11,12,27,32,42,45,46,47,55,87,88,90,112,113].includes(item[0])){
  const weight=pieceFor(products[item[0]][0])[1]
  const count=Math.max(1,round(item[1]/weight))
  item[1]=+(count*unitList(item[0])[0].weight).toFixed(2)
  pieceDefaults.push({item,count})
 }
}
db.pantry??={}
// Starsze wpisy określały zapasy w gramach. Zachowaj wybór produktów.
const pantryChanged=Object.values(db.pantry).some(x=>x!==true)
if(pantryChanged)for(const i in db.pantry){
 if(db.pantry[i]>0)db.pantry[i]=true
 else delete db.pantry[i]
}
db.purchased??={}
if(!db.shoppingMeals){
 const previous=Object.entries(db.basket)
 db.shoppingMeals=previous.length?[['Poprzednia lista',previous.map(([i,x])=>[+i,x.g])]]:[]
 for(const [i,x] of previous)if(x.done)db.purchased[i]=x.g
}
function requiredItems(meals){
 const sums={}
 for(const [,items] of meals)for(const [i,g] of items)sums[i]=(sums[i]||0)+g
 return sums
}
function available(i){
 return db.pantry[i]?Infinity:(db.purchased[i]||0)
}
function updateBasket(){
 db.basket={}
 for(const [i,need] of Object.entries(requiredItems(db.shoppingMeals))){
  const g=+Math.max(0,need-available(i)).toFixed(2)
  if(g)db.basket[i]={g,done:false}
  else if(db.purchased[i])db.basket[i]={g:db.purchased[i],done:true}
 }
 save()
}
if(pantryChanged)updateBasket()
function planDish(name,items){
 db.shoppingMeals.push([name,items.map(([i,g])=>[i,g])])
 updateBasket();render();shopping()
}
function shopQuantity(i,g){
 const u=unitList(i)[0]
 if(!u||!['kromka','plaster','sztuka','ząbek'].includes(u.label))return g
 return +(Math.ceil(+(g/u.weight).toFixed(8))*u.weight).toFixed(2)
}
function stockText(i,g,buy=true){
 const u=unitList(i)[0]
 const amount=buy&&shopQuantity(i,g)>g
  ?unitCount(Math.ceil(g/u.weight),u)+' (brakuje '+g.toLocaleString('pl-PL')+' g)':displayAmount(i,g)
 return esc(products[i][0])+' · '+amount
}
function fridge(){
 popup('Co mam w lodówce?',`<div class=fitStack id=fridge>
 <small>Wybierz produkty lub wpisz kilka nazw po przecinku. Na zakupy trafi tylko to, czego nie zaznaczysz.</small>
 <form id=stockSearch><input type=search aria-label="Wpisz produkty" autocomplete=off placeholder="np. jajka, chleb, ser" enterkeyhint="done"><button class=on>Dodaj</button></form>
 <small id=stockNote role=status hidden></small>
 <div id=stockChosen></div>
 <div id=stockRows></div>
 <button class=on id=stockIdeas>Pokaż pasujące dania</button>
 <button id=stockShop onclick="shopping()"></button></div>`)
 const box=document.getElementById('fridge'),form=box.querySelector('form'),search=form.querySelector('input')
 const rows=box.querySelector('#stockRows'),chosen=box.querySelector('#stockChosen'),note=box.querySelector('#stockNote')
 const aliases=productAliases
 const popular=[11,47,42,27,0,1,4,13,9,21,45,16,2,54,55,8,35,57,70,72,97,104]
 const categories=[
  ['Warzywa i strączki',[3,5,6,8,9,13,22,23,25,28,54,55,56,57,58,59,...Array.from({length:17},(_,j)=>70+j)]],
  ['Owoce',[18,19,60,61,62,63,114,115,116,117]],
  ['Nabiał i jajka',[11,14,16,21,27,29,32,33,34,35,36,37,38,39,97,98,99,100,101,102]],
  ['Mięso i ryby',[0,7,15,26,30,40,41,42,43,44,110,111,112,113]],
  ['Pieczywo i tortille',[12,45,46,47,87,88,89,90]],
  ['Ryż, kasze i makarony',[1,4,17,24,31,48,49,50,91,92,93,94,95,96]],
  ['Sosy i dodatki',[2,10,20,51,52,53,64,65,66,67,68,69,103,104,105,106,107,108,109,118,119]],
  ['Zapisane produkty',db.savedFoods.map((_,j)=>startSaved+j)]
 ]
 const category=document.createElement('select')
 category.setAttribute('aria-label','Kategoria produktów')
 category.innerHTML='<option value="">Wszystkie produkty</option>'+categories.map(([name,ids],i)=>ids.length?`<option value="${i}">${name}</option>`:'').join('')
 rows.before(category)
 category.onchange=()=>{paint();rows.scrollTop=0}
 const shortNames={0:'Kurczak',1:'Ryż suchy',4:'Makaron suchy',11:'Jajka',26:'Indyk',45:'Tortilla'}
 const items=products.map(([name],i)=>({i,name:shortNames[i]||name,key:norm(name)})).sort((a,b)=>a.name.localeCompare(b.name,'pl'))
 function matches(q){
  const first=Object.hasOwn(aliases,q)?aliases[q]:items.find(x=>x.key===q)?.i
  return items.filter(x=>x.i===first||x.key.includes(q)).sort((a,b)=>Number(b.i===first)-Number(a.i===first))
 }
 function tokens(){return search.value.split(/[,;\n]+/).map(x=>norm(x.trim())).filter(Boolean)}
 function paint(){
  const q=tokens().at(-1)||''
  const selected=items.filter(x=>db.pantry[x.i])
  chosen.innerHTML=selected.length?`<small>Mam w domu · ${selected.length}</small><div class=stockTags>${selected.map(x=>`<button data-remove-stock="${x.i}">${esc(x.name)} ×</button>`).join('')}</div>`:''
  const group=(title,list)=>!list.length?'':`<small>${title}</small><div class=stockTags>${list.map(({i,name})=>`<label data-stock="${i}"><input type=checkbox ${db.pantry[i]?'checked':''}><span>${esc(name)}</span></label>`).join('')}</div>`
  const list=q?matches(q):[]
  const subset=category.value===''?null:categories[+category.value][1]
  category.hidden=!!q
  rows.innerHTML=q?(list.length?group('Wybierz produkt',list):'<small>Brak dopasowania. Spróbuj krótszej nazwy.</small>'):
    subset?(group('Wybierz produkt',items.filter(x=>subset.includes(x.i)&&!db.pantry[x.i]))||'<small>Wszystkie produkty z tej kategorii masz już w domu.</small>'):
    group('Popularne',popular.filter(i=>!db.pantry[i]).map(i=>items.find(x=>x.i===i)))+group('Pozostałe produkty',items.filter(x=>!db.pantry[x.i]&&!popular.includes(x.i)))
  box.querySelector('#stockShop').textContent='Lista zakupów · '+Object.values(db.basket).filter(x=>!x.done).length
 }
 function commit(){
  updateBasket();render();paint()
 }
 function toggle(i,on){
  if(on)db.pantry[i]=true
  else delete db.pantry[i]
  note.hidden=true
  if(on){
   const parts=search.value.split(/[,;\n]+/)
   parts.pop()
   search.value=parts.join(', ').trim()
  }
  commit()
 }
 rows.onchange=e=>toggle(e.target.closest('[data-stock]').dataset.stock,e.target.checked)
 chosen.onclick=e=>{const b=e.target.closest('button');if(b)toggle(b.dataset.removeStock,false)}
 search.oninput=()=>{note.hidden=true;paint();rows.scrollTop=0}
 function addNames(){
  const unresolved=[]
  for(const name of search.value.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean)){
   const q=norm(name),list=matches(q)
   if(list.length===1||list[0]?.key===q||Object.hasOwn(aliases,q))db.pantry[list[0].i]=true
   else unresolved.push(name)
  }
  search.value=unresolved.join(', ')
  note.hidden=!unresolved.length
  note.textContent='Wybierz z listy lub popraw nazwę · '+search.value
  commit()
  return !unresolved.length
 }
 form.onsubmit=e=>{e.preventDefault();if(search.value.trim())addNames();else search.focus()}
 box.querySelector('#stockIdeas').onclick=()=>{if(!search.value.trim()||addNames())fridgeIdeas()}
 paint()
}
function fridgeIdeas(slot=-1){
 const reserved=requiredItems(db.shoppingMeals)
 const groups=[breakfasts,recipes,evening,snacks,db.myMeals]
 const dishes=groups.flatMap((rows,k)=>rows.flatMap((r,index)=>{
  if(!eligibleMeal(r))return []
  const needs=Object.entries(requiredItems([r]))
  const missing=[],have=[]
  for(const [i,g] of needs){
   const stock=Math.max(0,available(i)-(reserved[i]||0))
   const name=esc(products[i][0])
   if(+(g-stock).toFixed(2)>0)missing.push(stock>0?name+' (dokup resztę)':name)
   else have.push(name)
  }
  return [{r,k,index,missing,have}]
 })).sort((a,b)=>b.have.length-a.have.length||a.missing.length-b.missing.length)
 popup('Pomysły z lodówki',`<div class=fitStack id=fridgeIdeas>
 <div class=fitPair><button onclick="fridge()">Edytuj zapasy</button><button onclick="shopping()">Zakupy · ${Object.values(db.basket).filter(x=>!x.done).length}</button></div>
 <small>Na górze znajdziesz dania, do których masz najwięcej składników.</small>
 <select aria-label="Rodzaj dania"><option value="-1">Wszystkie posiłki</option>${[...mealNames,'Moje przepisy'].map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select>
 <input type=search placeholder="Szukaj dania…" aria-label="Szukaj dania">
 <div class=fitStack id=dishMatches></div></div>`)
 const box=document.getElementById('fridgeIdeas'),select=box.querySelector('select'),search=box.querySelector('input'),list=box.querySelector('#dishMatches')
 select.value=slot
 function refresh(){
  const q=norm(search.value.trim())
  list.innerHTML=dishes.map(({r:[name,items,,portions=1],k,missing,have},j)=>{
   if((+select.value!==-1&&+select.value!==k)||!norm(name).includes(q))return ''
   return `<section class="fitStack dishMatch">
   <small>${mealNames[k]||'Moje przepisy'} · ${round(nutrients(items)[0]/portions)} kcal na porcję${portions>1?' · Porcje · '+portions:''}</small>
   <h3>${esc(name)}</h3>
   <div class=stockStatus>
   ${have.length?`<p class=stockHave><b>✓ ${missing.length?'Masz':'Masz wszystko'} · ${have.length}/${have.length+missing.length}</b>${have.join(', ')}</p>`:''}
   ${missing.length?`<p class=stockMissing><b>− Brakuje · ${missing.length}</b>${missing.join(', ')}</p>`:''}
   </div>
   <div class=fitPair><button data-view="${j}">Przepis</button><button class=on data-plan="${j}">${missing.length?'Dodaj do zakupów':'Zaplanuj danie'}</button></div></section>`
  }).join('')||'<p>Brak pasujących dań. Zmień filtr lub wykluczenia.</p>'
 }
 list.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const {r,k,index}=dishes[b.dataset.view??b.dataset.plan]
  if(b.hasAttribute('data-plan'))planDish(r[0],r[1])
  else editLunch(r,k===4?index:-1,k===4?currentSlot():k)
 }
 box.oninput=refresh;refresh()
}
function shopping(){
 const rows=Object.entries(db.basket).sort((a,b)=>Number(a[1].done)-Number(b[1].done))
 popup('Lista zakupów',`<div class=fitStack id=shopView>
 <small>Sumuję składniki ze wszystkich dań i odejmuję zapasy oraz zakupy. Sztuki zaokrąglam w górę. Zaznacz kupiony produkt tylko tutaj do czasu zakończenia listy.</small>
 <div class=fitPair><button onclick="fridge()">Lodówka</button><button onclick="fridgeIdeas()">Dodaj danie</button></div>
 <div>${rows.map(([i,x])=>`<label class=fitCheck><input type=checkbox data-buy="${i}" ${x.done?'checked':''}><span>${stockText(i,x.g,!x.done)}</span></label>`).join('')||`<p>${db.shoppingMeals.length?'Masz wszystkie składniki.':'Wybierz danie, a lista utworzy się automatycznie.'}</p>`}</div>
 ${db.shoppingMeals.length?`<h3>Zaplanowane dania</h3>
 ${db.shoppingMeals.map(([name],j)=>`<div class=plannedDish><span>${esc(name)}</span><button data-remove="${j}">Usuń</button></div>`).join('')}
 <small>Gdy coś się skończy, odznacz to w lodówce. Zakończenie listy zachowa wybór produktów w lodówce.</small>
 <button id=finishShop>Zakończ listę</button>`:''}</div>`)
 const box=document.getElementById('shopView')
 box.onchange=e=>{
  const i=e.target.dataset.buy
  if(e.target.checked)db.purchased[i]=(db.purchased[i]||0)+shopQuantity(i,db.basket[i].g)
  else delete db.purchased[i]
  updateBasket();render()
  const bought=db.purchased[i]||0
  e.target.nextElementSibling.innerHTML=stockText(i,db.basket[i].g,!bought)
 }
 box.onclick=e=>{
  const j=e.target.dataset.remove
  if(j!==undefined)db.shoppingMeals.splice(+j,1)
  else if(e.target.id==='finishShop'&&confirm('Wyczyścić listę zakupów i zaplanowane dania?'))db.shoppingMeals=[]
  else return
  if(!db.shoppingMeals.length)db.purchased={}
  updateBasket();render();shopping()
 }
}
function matchMeals(){
 const targets=macroTargets(dailyEnergy().goal),used=totals(log)
 const left=targets.map((v,i)=>Math.max(0,v-used[i]))
 const cap=Math.max(0,Math.min(remaining,Math.max(650,remaining/3)))
 return recipes.filter(eligibleMeal).map(([name,items,r])=>{
  const factor=Math.min(1.75,Math.max(.75,cap/nutrients(items)[0]))
  return [1,.9,.75,.6].map(scale=>{
   const qty=items.map(([i,g])=>[i,recipeAmount(i,g*Math.max(.5,factor*scale))])
   const vals=nutrients(qty)
   const score=vals.reduce((s,v,i)=>{
    const ideal=left[i]*cap/Math.max(1,remaining)
    return s+(i?1:3)*Math.abs(v-ideal)/Math.max(1,ideal,targets[i]*.05)+5*Math.max(0,v-left[i])/targets[i]
   },0)
   return {name,row:[name,...vals],qty,r,score}
  }).sort((a,b)=>a.score-b.score)[0]
 }).sort((a,b)=>a.score-b.score)
}


// Cardio w rytmie — oddzielny harmonogram, bez zmian w planie siłowym.
const cardioMoves=[
 ['Marsz w miejscu','Maszeruj sprężyście, pracuj ramionami i stawiaj stopy miękko.','Zwolnij i unoś stopy tylko trochę.'],
 ['Krok dostawny','Zrób krok w bok, dostaw drugą stopę. Zmień stronę i dołącz ruch ramion.','Skróć krok, trzymaj dłonie na biodrach.'],
 ['Przysiad','Cofnij biodra, ugnij kolana w kierunku palców i wstań na wydechu. Pięty zostają na ziemi.','Zrób płytki przysiad lub usiądź na stabilnym krześle i wstań.'],
 ['Pajacyk bez skoku','Odstawiaj na zmianę stopę w bok i unoś ramiona. Jedna stopa zawsze zostaje na podłodze.','Unoś ręce tylko do wysokości klatki.'],
 ['Boks w miejscu','Stań miękko na nogach. Wyprowadzaj na zmianę proste ciosy przed siebie bez blokowania łokci.','Zatrzymaj stopy i skróć ruch rąk.'],
 ['Kolano do dłoni','Unieś kolano w kierunku przeciwnej dłoni. Zmień stronę, utrzymując tułów prosto.','Dotykaj dłonią uda, bez wysokiego unoszenia kolana.'],
 ['Pompka przy ścianie','Dłonie na ścianie na wysokości klatki. Utrzymaj ciało w linii, zegnij łokcie ukośnie w tył i odepchnij się.','Podejdź bliżej ściany.'],
 ['Pięty do pośladków','Przenoś ciężar z nogi na nogę i uginaj na zmianę kolana, kierując piętę w tył.','Unoś pięty niżej lub maszeruj.'],
 ['Krok w tył','Cofnij jedną stopę, dotknij podłogi palcami i wróć. Zmieniaj nogi, utrzymuj stabilne biodra.','Dotykaj podłogi tuż za piętą.'],
 ['Wspięcia na palce','Powoli unieś pięty, zatrzymaj na moment i spokojnie opuść. Możesz oprzeć dłoń o ścianę.','Unieś pięty tylko o centymetr.']
]
const cardioDays=[
 ['Poniedziałek','Całe ciało',[0,2,1,6,3,5]],
 ['Środa','Rytm i kondycja',[1,4,7,3,5,0]],
 ['Piątek','Nogi i ramiona',[0,8,2,4,9,6]]
]
const cardioLevels=[[30,2],[40,2],[40,3]]
const cardioMin=l=>8+6*cardioLevels[l][1]
const cardioLog=()=>Object.entries(db.cardioLog||{}).sort(([a],[b])=>b.localeCompare(a))
const cardioDay=()=>Math.floor(weekday()/2)%3
const cardioLevel=()=>db.cardioLevel??0
let cardioPreview=false,cardioTimer,cardioSelection
function cardioIntro(){
 const level=cardioLevel()
 return `<section class="box cardioHero fitStack">
 <small>3 DNI W TYGODNIU · BEZ SPRZĘTU</small><h2>Cardio w rytmie</h2>
 <p>Trening w domu bez skoków. Potrzebujesz miejsca na krok w każdą stronę i wolnej ściany. Zacznij w tempie, w którym możesz rozmawiać.</p>
 <div class=fitRow><strong>20–26 min</strong><span>6 ćwiczeń na trening</span></div>
 ${db.cardioMode?'<button onclick="go(5)" class=on>Otwórz dzisiejszy trening</button><button onclick="switchCardio(false)">Wróć do planu siłowego</button>':'<button class=on id=activateCardio onclick="switchCardio(true)">Wybieram ten plan</button><small>Plan siłowy pozostanie zapisany. Cel kalorii i historia pozostaną bez zmian.</small>'}
 </section>
 <section class="box fitStack"><h3>Twój tydzień</h3>
 ${cardioDays.map(([day,name,ids],j)=>`<details class=cardioDay ${j===cardioDay()?'open':''}><summary>${day} · ${name}</summary>
 ${ids.map((i,k)=>`<div class=moveLine>${cardioArt(i)}<div><b>${cardioMoves[i][0]}</b><p>${cardioMoves[i][1]}</p><small>Łatwiej · ${cardioMoves[i][2]}</small></div></div>`).join('')}</details>`).join('')}
 <p>Wtorek i czwartek · opcjonalny spacer 15–30 min. Weekend · spacer lub odpoczynek. Po przesunięciu treningu zostaw dzień przerwy między sesjami.</p></section>
 <section class="box fitStack"><h3>Stopniuj wysiłek</h3>
 <p>Każdy trening zaczyna się 4 minutami rozgrzewki i kończy 4 minutami spokojnego marszu. W przerwach maszeruj powoli lub odpocznij.</p>
 ${db.cardioMode?cardioSelect(level):'<b>Start · 2 rundy po 30 s pracy i 30 s przerwy</b>'}
 <small>Po 2 tygodniach, jeśli trening jest komfortowy, wybierz 40 s ruchu i 20 s przerwy. Po kolejnych 2 możesz dodać trzecią rundę. Zostań na łatwiejszym poziomie tak długo, jak potrzebujesz.</small>
 <p>Ruch wspiera redukcję masy ciała. Zadbaj też o regularne posiłki i sen. Przerwij trening przy bólu, zawrotach głowy lub nietypowej duszności.</p></section>`
}
function cardioSelect(level){
 return `<label class=fitStack>Poziom<select aria-label="Poziom cardio" onchange="db.cardioLevel=+this.value;save();render()">${cardioLevels.map(([sec,n],i)=>`<option value=${i} ${level===i?'selected':''}>${n} rundy · ${sec}/${60-sec} s · ${cardioMin(i)} min</option>`).join('')}</select></label>`
}
function previewCardio(){
 cardioPreview=true
 app.innerHTML='<div class="top line"><h1>Plan <span>cardio</span></h1><button onclick="leaveCardioPreview()">Wróć do FORMY</button></div>'+cardioIntro()
 icons()
 scrollTo(0,0)
}
function leaveCardioPreview(){
 cardioPreview=false
 if(db.setupPending){app.innerHTML='';configure()}else go(1)
}
function switchCardio(on){
 pauseCardio()
 if(db.setupPending){db.setupPending=false;db.avoid=[]}
 cardioPreview=false
 delete db.dayChoice;db.cardioMode=on
 localStorage.formaCheckDate=today()
 save();go(on?5:1)
}
function cardioBrief(){
 if(db.cardioLog?.[today()])return '<h3>Cardio ukończone ✓</h3>'
 if(db.cardioActive?.date===today())return '<h3>Cardio w rytmie · trening w toku</h3>'
 if(dayChoice()?.kind!=='cardio'&&![0,2,4].includes(weekday()))return '<h3>Dzień regeneracji</h3><p>Odpoczynek lub spokojny spacer 15–30 min.</p>'
 return `<h3>${cardioDays[cardioDay()][1]}</h3><p>Cardio w rytmie · ${cardioMin(cardioLevel())} min</p>`
}
function cardioSteps({day,level}){
 const [work,rounds]=cardioLevels[level]
 const steps=[['Rozgrzewka',240,'Zacznij powolnym marszem. Rozruszaj barki, dodaj krok dostawny i stopniowo przyspiesz.']]
 for(let r=1;r<=rounds;r++)for(const i of cardioDays[day][2]){
  const [name,cue,easy]=cardioMoves[i]
  steps.push([name,work,cue,easy,r],['Przerwa',60-work,'Zwolnij, złap oddech lub maszeruj w miejscu.',null,r])
 }
 steps.push(['Wyciszenie',240,'Przejdź do spokojnego marszu. Stopniowo zwalniaj, rozluźnij ramiona i oddychaj swobodnie.'])
 return steps
}
function cardioToday(){
 const session=db.cardioActive,done=db.cardioLog?.[today()]
 const header='<div class="line top"><h1>Cardio <span>w rytmie</span></h1><button onclick="go(1)">Mój plan</button></div>'
 if(done){
  app.innerHTML=header+`<section class="box fitStack"><h2>Trening ukończony ✓</h2><strong>${cardioDays[done.day][1]} · ${done.min} min</strong><p>Zapisano w Postępach. Kalorie możesz dodać osobno z zegarka.</p><button onclick="go(4)">Zobacz postępy</button></section>`
  return
 }
 if(!session||session.date!==today()){
  const planned=dayChoice()?.kind==='cardio'||[0,2,4].includes(weekday())
  app.innerHTML=header+`<section class="box fitStack cardioHero">${cardioBrief()}
  <small>Bez skoków · bez sprzętu · zachowaj tempo rozmowy</small>

  ${planned?'':'<details open><summary>Chcę dziś przenieść trening</summary><p>Wybierz sesję, jeśli masz za sobą dzień odpoczynku. Zaplanowany dzień możesz wtedy pominąć.</p>'}
  <label class=fitStack>Trening<select id=cardioChoice onchange="cardioSelection=+this.value">${cardioDays.map(([,name],j)=>`<option value=${j} ${(cardioSelection??cardioDay())===j?'selected':''}>${name}</option>`).join('')}</select></label>
  ${cardioSelect(cardioLevel())}
  <button class=on onclick="startCardio()">Zacznij trening</button>${planned?'':'</details>'}
  </section>`+(!db.person?'<section class="box fitStack"><h3>Twoje odżywianie</h3><p>Cel kalorii jest przykładowy. Uzupełnij profil, aby go dopasować.</p><button onclick="calculator()">Oblicz cel z profilu</button></section>':'')
  return
 }
 const steps=cardioSteps(session),[name,,cue,easy,r]=steps[session.pos]
 app.innerHTML=header+`<section class="box fitStack cardioHero" id=cardioPlayer>
 <small>${cardioDays[session.day][1]} · ${r?'Runda '+r+' z '+cardioLevels[session.level][1]:cardioMin(session.level)+' min'}</small>
 <progress max="${steps.length}" value="${session.pos}"></progress><h2 aria-live=polite>${name}</h2>${cardioArt(cardioMoves.findIndex(x=>x[0]===name))}<b id=cardioClock></b>
 <p>${cue}</p>${easy?'<small>Łatwiej · '+easy+'</small>':''}
 <div class=fitRow><button class=on onclick="toggleCardio()">${session.until?'Pauza':'Wznów'}</button><button onclick="cancelCardio()">Przerwij</button></div>
 <small>${steps[session.pos+1]?'Dalej · '+steps[session.pos+1][0]:'Ostatni etap'} · Pozostaw ekran otwarty. Zmiana karty zatrzymuje czas.</small></section>`
 if(session.until)keepCardioScreen()
 tickCardio()
}
let cardioLock,lockPending=false
async function keepCardioScreen(){
 if(!navigator.wakeLock||cardioLock||lockPending||document.hidden)return
 lockPending=true
 try{
  const lock=await navigator.wakeLock.request('screen')
  if(!db.cardioActive?.until){await lock.release();return}
  cardioLock=lock
  lock.addEventListener('release',()=>{if(cardioLock===lock)cardioLock=null})
 }catch{/* Ekran może się zablokować w trybie oszczędzania baterii. */}
 finally{lockPending=false}
}
function releaseCardioScreen(){
 cardioLock?.release().catch(()=>{})
 cardioLock=null
}
function startCardio(){
 const day=+document.getElementById('cardioChoice').value
 db.cardioActive={date:today(),day,level:cardioLevel(),pos:0,until:Date.now()+240000}
 save();render();scrollTo(0,0)
}
function pauseCardio(){
 releaseCardioScreen()
 clearTimeout(cardioTimer)
 const s=db.cardioActive
 if(s?.until){s.left=Math.max(0,s.until-Date.now());delete s.until;save()}
}
function toggleCardio(){
 const s=db.cardioActive
 if(s.until)pauseCardio()
 else{s.until=Date.now()+s.left;save()}
 render()
}
function cancelCardio(){
 if(!confirm('Przerwać trening bez zaliczenia?'))return
 pauseCardio();delete db.cardioActive;save();render()
}
function tickCardio(){
 clearTimeout(cardioTimer)
 const s=db.cardioActive,clock=document.getElementById('cardioClock')
 if(!s||!clock)return
 if(s.date!==today()){render();return}
 const left=s.until?s.until-Date.now():s.left
 if(s.until&&left<=0){
  const next=cardioSteps(s)[++s.pos]
  if(next)s.until=Date.now()+next[1]*1000
  else{
   releaseCardioScreen()
   db.cardioLog??={}
   db.cardioLog[s.date]={day:s.day,min:cardioMin(s.level)}
   delete db.cardioActive
  }
  save();render();return
 }
 const sec=Math.ceil(left/1000)
 clock.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 if(s.until)cardioTimer=setTimeout(tickCardio,Math.min(left,500))
}
document.addEventListener('visibilitychange',()=>{
 if(!newerTab&&document.hidden&&db.cardioActive?.until){pauseCardio();if(page===5)render()}
})
window.addEventListener('pagehide',()=>{if(!newerTab)pauseCardio()})
function cardioHistory(start,end){
 const rows=cardioLog().filter(([date])=>date>=start&&date<=end)
 if(!rows.length)return ''
 return `<section class="box fitStack"><h3>Cardio w rytmie · ${rows.reduce((n,[,x])=>n+x.min,0)} min</h3>${rows.map(([d,x])=>`<div class=fitRow><b>${dayKey(d)}</b><span>${cardioDays[x.day][1]} · ${x.min} min</span><button onclick="removeCardio('${d}')">Usuń</button></div>`).join('')}</section>`
}

pauseCardio()
if(location.hash==='#cardio'){
 history.replaceState(null,'',location.pathname+location.search)
 if(db.cardioMode)enterApp()
 else previewCardio()
}else if(db.setupPending)configure();else enterApp()

function codeFromCamera(value){
 if(!document.getElementById('liveText')||!modal.open)return
 let id=gtin(value)
 if(!id){liveText.textContent=value?'To nie jest kod produktu. Spróbuj ponownie.':'Skaner niedostępny. Sprawdź dostęp do aparatu, użyj galerii lub wpisz kod.';return}
 barcodeForm.elements.code.value=id
 searchCode(id)
}
