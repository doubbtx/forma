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
const groups=['Wszystkie','Klatka piersiowa','Plecy','Nogi','Barki','Ramiona','Brzuch'],days=['Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota','Niedziela'],icon=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),group=i=>i>=60?[5,5,5,1,1,1,1,2,2,3,3,3,4,4,4,6,6][i-60]:i>=27?[3,2,3,3,3,2,5,5,2,3,4,6,4,3,4,5,1,1,2,2,2,3,3,3,4,2,5,5,5,6,6,6,6][i-27]:i>=24?(i===26?2:3):i<9?1:2+Math.floor((i-9)/3),db=JSON.parse(localStorage.forma||'{"likes":[],"plan":[],"food":{},"goal":2000}'),save=()=>localStorage.forma=JSON.stringify(db),unit=i=>i===22?'sek.':'powt.',esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;'),options=d=>days.map((x,j)=>`<option value="${j}" ${j===d?'selected':''}>${x}</option>`).join('')
let page=0,g=1,q='',day=(new Date().getDay()+6)%7,timer
function msg(t){toast.innerText=t;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2400)}
function go(n){selectedPart='';page=n;q='';g=n===3?0:1;render();scrollTo(0,0)}
function render(){
tabs.innerHTML=['Atlas ćwiczeń','Mój plan','Odżywianie','Postępy'].map((x,i)=>`<button class="${page===(i===3?4:i)?'active':''}" onclick="go(${i===3?4:i})">${icon(['dumbbell','calendar-days','apple','chart-no-axes-combined'][i])}${x}</button>`).join('')
fav.innerHTML=icon('heart');fav.classList.toggle('liked',page===3)
if(page===4)stats();else if(page===1)plan();else if(page===2)food();else{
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
editor.onsubmit=e=>{e.preventDefault();let f=e.target.elements;day=+f.d.value;db.plan[k<0?db.plan.length:k]={i,d:day,s:+f.s.value,r:+f.r.value};save();modal.close();if(page===1)render();msg('Zapisano • '+days[day])};icons();modal.showModal()}
function basePlan(){app.innerHTML=`<div class="line top"><h1>Mój <span>plan</span></h1><div class="row actions"><button onclick="wizard()">${icon('sparkles')} Generuj plan</button><button class=on onclick="go(0)">${icon('plus')} Dodaj ćwiczenie</button></div></div><div class="row filters">${days.map((d,j)=>`<button onclick="day=${j};render()" class="${day===j?'on':''}">${d} (${db.plan.filter(a=>a.d===j).length})</button>`).join('')}</div>`+(db.plan.map(({i,d,s,r},k)=>d!==day?'':`<div class="box line exercise"><img alt="" src="${i}-0.jpg"><h3>${data[i][0]}<br><small>${s} × ${r} ${unit(i)}</small></h3><button onclick="detail(${i},${k})" aria-label="Edytuj ćwiczenie">${icon("pencil")}<span>Edytuj</span></button><button aria-label="Usuń" onclick="db.plan.splice(${k},1);save();render()">${icon('trash-2')}</button><details class=how><summary>Jak wykonać ćwiczenie?</summary><div class=steps><img alt="Początek ruchu" src="${i}-0.jpg"><img alt="Druga faza ruchu" src="${i}-1.jpg"></div><p>${data[i][3]}</p>${coach(i)}</details></div>`).join('')||'<p>Brak ćwiczeń siłowych na ten dzień.</p>')}
data.push(['Przysiad bez obciążenia','Bez sprzętu',0,'Rozstaw stopy na szerokość barków. Cofnij biodra, ugnij kolana w kierunku palców i wstań, dociskając całe stopy.'],['Most biodrowy','Bez sprzętu',0,'Leżąc na plecach, ugnij kolana. Napnij pośladki i unieś biodra do linii barki–kolana. Powoli opuść.'],['Superman','Bez sprzętu',0,'Połóż się na brzuchu, wzrok skieruj w dół. Unieś lekko ręce i nogi bez mocnego wyginania pleców. Powoli opuść.'])
db.sessions??=[]
db.weights??={}
const today=()=>new Date().toLocaleDateString('sv-SE'),round=Math.round,field=(n,t,v='',min=0,max=9999,step=1)=>`<label>${t}<input required type=number name="${n}" value="${v}" min="${min}" max="${max}" step="${step}"></label>`,
selectBox=(n,t,arr,v=0)=>`<label>${t}<select name="${n}">${arr.map((x,i)=>`<option value="${i}" ${i==v?'selected':''}>${x}</option>`).join('')}</select></label>`,
popup=(title,body)=>{modal.innerHTML=`<button class="round close" aria-label="Zamknij" onclick="modal.close()">×</button><h2>${title}</h2>${body}`;if(!modal.open)modal.showModal()},
aims=['Sylwetka i mięśnie','Siła','Wytrzymałość','Ogólna sprawność'],rest=['90–120 s','2–3 min','45–75 s','60–90 s']
let draft,prefs
function plan(){
basePlan();weekHeader()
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
function record(){
let xs=db.plan.filter(x=>x.d===day)
popup('Zakończ trening',`<p>Plan na dzień „${days[day]}”. Zaznacz wykonane ćwiczenia i popraw liczbę serii.</p><form id=done><input type=date name=date required max="${today()}" value="${today()}">${xs.map((x,j)=>`<div class="line checks" style="width:100%"><label><input type=checkbox name=c${j} checked>${data[x.i][0]}</label><div><input aria-label="Serie" type=number min=1 max=100 required name=s${j} value=${x.s}> serii</div></div>`).join('')}<button class=on>Zapisz w postępach</button></form>`)
done.onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),sets=xs.reduce((s,x,j)=>s+(f.has('c'+j)?+f.get('s'+j):0),0);if(!sets)return alert('Wybierz wykonane ćwiczenia.');db.sessions.push([f.get('date'),sets]);save();modal.close();go(4)}}
function plot(rows,u){
if(!rows.length)return '<p>Brak pomiarów</p>'
let vs=rows.map(x=>+x[1]),min=Math.min(...vs),max=Math.max(...vs),pts=vs.map((v,i)=>[10+i*480/(vs.length-1||1),112-(v-min)*94/(max-min||1)])
return `<p>${rows[0][0]} — ${rows.at(-1)[0]} · zakres ${min}–${max} ${u}</p><svg class=plot viewBox="0 0 500 130" preserveAspectRatio="none"><polyline points="${pts.join(' ')}" fill="none" stroke="#c2f957" stroke-width="3"/>${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="#c2f957"><title>${rows[i].join(' · ')}</title></circle>`).join('')}</svg>`}
function stats(){
let w=Object.entries(db.weights).sort(),s=db.sessions.map(([d,v],i)=>[d,v,i]).sort()
app.innerHTML=`<h1 class=top>Moje <span>postępy</span></h1><div class=split><div class=box><h2>Masa ciała</h2><form onsubmit="event.preventDefault();db.weights[this.dt.value]=+this.kg.value;save();render()"><input type=date name=dt required max="${today()}" value="${today()}"><input aria-label="Waga w kg" type=number name=kg placeholder="kg" min=1 max=500 step=0.1 required><button class=on>Zapisz wagę na ten dzień</button></form>${plot(w,'kg')}${w.reverse().map(([d,v])=>`<div class="line entry">${d} · ${v} kg<button onclick="delete db.weights['${d}'];save();render()">Usuń</button></div>`).join('')}</div><div class=box><h2>Treningi · ${s.length}</h2><p>Serie na trening. Zapisuj wykonane sesje w zakładce Mój plan.</p>${plot(s,'serii')}${s.reverse().map(([d,v,i])=>`<div class="line entry">${d} · ${v} serii<button onclick="db.sessions.splice(${i},1);save();render()">Usuń</button></div>`).join('')}</div></div>`}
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
let log,remaining,offset=0,veggie=false,choices=[]
const macros=x=>`B ${x[2]??'–'} g · T ${x[3]??'–'} g · W ${x[4]??'–'} g`,
nutrients=items=>[1,2,3,4].map(j=>items.reduce((s,[i,g])=>s+products[i][j]*g/100,0)).map((v,i)=>i?round(v*10)/10:round(v))
function add(row){db.dailyGoals[today()]=db.goal;(db.food[new Date().toLocaleDateString('pl-PL')]??=[]).push(row);save();render();msg('Dodano do dziennika')}
function calculator(){
let p=db.person||{}
popup('Zapotrzebowanie',`<p>Szacunek dla zdrowych dorosłych według wzoru Mifflina–St Jeora. Nie stosuj w ciąży ani podczas karmienia.</p><form class=fields id=calc>
${selectBox('sex','Płeć do wzoru',['Kobieta','Mężczyzna'],p.sex)}
${field('age','Wiek',p.age,18,100)}
${field('kg','Waga (kg)',p.kg,35,300,.1)}
${field('cm','Wzrost (cm)',p.cm,130,230)}
${selectBox('act','Aktywność',['Siedząca','Lekka','Umiarkowana','Duża'],p.act??1)}
${selectBox('target','Cel',['Utrzymanie','Redukcja −10%','Masa +7%'],p.target)}
<button class=on>Oblicz</button></form><div id=estimate></div>`)
calc.oninput=()=>estimate.innerHTML=''
calc.onsubmit=e=>{e.preventDefault();let p=Object.fromEntries(new FormData(e.target)),base=10*p.kg+6.25*p.cm-5*p.age+(+p.sex?5:-161),maintenance=round(base*[1.2,1.375,1.55,1.725][p.act]),goal=round(maintenance*[1,.9,1.07][p.target])
if(goal<1400||(+p.target===1&&p.kg/(p.cm/100)**2<18.5)){estimate.innerText='Dla tych danych skonsultuj cel z dietetykiem.';return}
estimate.innerHTML=`<p>Utrzymanie · ${maintenance} kcal</p><h3>Twój cel · ${goal} kcal</h3><p>To punkt wyjścia. Obserwuj samopoczucie i trend wagi.</p><button id=applyGoal class=on>Zastosuj cel</button>`
applyGoal.onclick=()=>{db.goal=goal;db.dailyGoals[today()]=db.goal;db.person=p;save();modal.close();render()}}}
function food(){
let date=new Date().toLocaleDateString('pl-PL');log=db.food[date]??=[]
let sums=[1,2,3,4].map(j=>round(log.reduce((s,x)=>s+(x[j]||0),0)*10)/10)
remaining=db.goal-sums[0]
app.innerHTML=`<div class="top line"><h1>Moje <span>odżywianie</span></h1><div class="row actions"><button onclick="calculator()">Oblicz cel</button><button class=on onclick="scanBox(true)">${icon('scan-line')} Skanuj kod</button></div></div>
<div class="dash"><section class="box summaryBox">${rings(sums,db.goal,log,date)}
<details><summary>Ustaw własny cel kcal</summary><form onsubmit="event.preventDefault();db.goal=+this.goal.value;db.dailyGoals[today()]=db.goal;save();render()"><input name=goal type=number min=1 required value="${db.goal}"><button>Zapisz</button></form></details></section><section class="box history" id=historyBox>${historyChart()}</section></div>
<div class="split diary"><div class="box journal"><div class=line><h3>Dziennik posiłków</h3><span class=count>${log.length}</span></div>${log.map((x,i)=>`<div class="line entry"><div>${esc(x[0])} · ${x[1]} kcal<br><small>${macros(x)}</small>${mealDetails(x)}</div><button onclick="log.splice(${i},1);save();render()">Usuń</button></div>`).join('')||'<div class=emptyLog>'+icon('utensils')+'<h3>Brak wpisów na dziś</h3><p>Wybierz produkt z bazy lub dodaj własny posiłek.</p><button onclick="scanBox(true)">Skanuj kod</button></div>'}</div>
<div class=box><h3>Baza produktów</h3><p>Wartości orientacyjne. Waż składniki przed obróbką, chyba że podano inaczej.</p>
<form class=fields id=lookup><input class=wide type=search aria-label="Wyszukaj produkt" placeholder="Szukaj produktu…" oninput="findProduct(this.value)"><select class=wide id=prod aria-label="Produkt" required onchange="measure()"></select>${field('grams','<span id=gramUnit>Porcja (g)</span>',100,1,5000)}<div id=amount></div><button class=on>+ Dodaj produkt</button></form>
<details><summary>Wpisz własny posiłek</summary><form class=fields id=manual><input class=wide name=title placeholder="Nazwa posiłku" required>${field('cal','Kalorie', '',1)}${field('protein','Białko (g)',0,0,1000,.1)}${field('fat','Tłuszcze (g)',0,0,1000,.1)}${field('carb','Węglowodany (g)',0,0,1000,.1)}<button>Dodaj posiłek</button></form></details></div></div>
<div class="line actions dinner"><h2>Obiad na dziś</h2><button class=on onclick="cookbook()">Wszystkie obiady</button><button onclick="dislikes()">Wykluczenia (${db.avoid.length})</button><div class="row actions"><select aria-label="Dieta" onchange="veggie=!!+this.value;suggest()"><option value=0>Wszystkie</option><option value=1 ${veggie?'selected':''}>Wegetariańskie</option></select><button id=moreIdeas onclick="suggest(true)">Inne propozycje</button></div></div><p id=hint></p><div id=ideas class=grid></div><footer>Plan i dziennik są zapisane lokalnie w tej przeglądarce.</footer>`
findProduct('');lookup.elements.grams.oninput=measure
lookup.onsubmit=e=>{e.preventDefault();let i=+prod.value,g=+lookup.elements.grams.value;add([products[i][0]+' '+g+' '+(db.savedFoods[i-startSaved]?.pack?.unit||'g'),...nutrients([[i,g]])])}
manual.onsubmit=e=>{e.preventDefault();let [n,...v]=new FormData(e.target).values();add([n,...v.map(Number)])};suggest()}
function findProduct(q){prod.innerHTML=products.map(([n],i)=>n.toLowerCase().includes(q.trim().toLowerCase())?`<option value="${i}">${esc(n)}</option>`:'').join('');measure()}
function measure(){if(typeof gramUnit!=='undefined')gramUnit.innerText='Porcja ('+(db.savedFoods[+prod.value-startSaved]?.pack?.unit||'g')+')';let g=+lookup.elements.grams.value;if(!prod.value||!g){amount.innerText='Wybierz produkt i gramaturę';return}let x=['',...nutrients([[+prod.value,g]])];amount.innerHTML=`<strong>${x[1]} kcal</strong><br><small>${macros(x)}</small>`}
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
const eligibleMeal=r=>allowed(r)&&(!veggie||!r[1].some(([i])=>[0,7,15,26,30,40,41,42,43,44].includes(i)))
function cookbook(){
popup('Wszystkie obiady',`<p>Uwzględniam wykluczenia i wybór diety. Możesz dopasować ilości do swojego celu.</p><input type=search aria-label="Szukaj obiadu" id=mealSearch placeholder="Np. wrap, indyk, ryż"><div id=mealList></div>`)
modal.scrollTop=0
mealSearch.oninput=()=>{let q=norm(mealSearch.value.trim())
mealList.innerHTML=recipes.map((r,i)=>!eligibleMeal(r)||!norm([r[0],...r[1].map(([j])=>products[j][0])].join(' ')).includes(q)?'':`<button onclick="editLunch(recipes[${i}])"><span>${r[0]}</span><strong>${nutrients(r[1])[0]} kcal</strong></button>`).join('')||'<p>Brak pasujących obiadów.</p>'}
mealSearch.oninput()}
function lunchRow(name,items,portions){
let active=items.filter(([,g])=>g>0)
return [name,...nutrients(active.map(([i,g])=>[i,g/portions])),{items:active,portions}]}
function mealDetails(x){
if(!x[5]?.items)return ''
let {items,portions}=x[5]
return `<details class=mealDetails><summary>Skład porcji</summary><small>${items.map(([i,g])=>esc(products[i][0])+' · '+(g/portions).toLocaleString('pl-PL',{maximumFractionDigits:2})+' '+foodUnit(i)).join('<br>')}</small></details>`}
function foodUnit(i){return db.savedFoods[i-startSaved]?.pack?.unit||'g'}
function editLunch([name,items,recipe]){
let draft=items.map(([i,g])=>[i,g])
popup(name,`<p>${recipe}</p><small>Wpisz ilości dla całego dania. Mięso zważ przed obróbką. Wpisz 0, by pominąć składnik.</small>
<form id=lunchEdit><div id=lunchItems></div><div class="row"><select aria-label="Dodatkowy składnik" name=extra>${products.map(([n],i)=>`<option value="${i}">${esc(n)}</option>`).join('')}</select><button type=button id=extraBtn>+ Składnik</button></div>
<label>Liczba równych porcji<input name=servings type=number min=1 max=100 value=1 required></label>
<div class=cue id=lunchTotal aria-live=polite></div><button class=on type=submit>Zapisz jedną porcję</button></form>`)
modal.scrollTop=0
let f=lunchEdit
function paint(){
lunchItems.innerHTML=draft.map(([i,g],j)=>`<label>${esc(products[i][0])}<input type=number min=0 max=50000 step=any required inputmode=decimal data-idx="${j}" value="${g}"><span>${foodUnit(i)}</span></label>`).join('')}
function recalc(){
let count=+f.elements.servings.value
let ok=f.checkValidity()&&draft.some(([,g])=>g>0)
f.querySelector('[type=submit]').disabled=!ok
if(!ok){lunchTotal.innerText='Uzupełnij składniki i liczbę porcji.';return}
let row=lunchRow(name,draft,count)
lunchTotal.innerHTML=`<strong>Porcja · ${row[1]} kcal</strong><br>${macros(row)}<br><small>Całość · ${nutrients(draft)[0]} kcal</small>`
return row}
f.oninput=e=>{let j=e.target.dataset.idx;if(j!==undefined)draft[j][1]=+e.target.value;recalc()}
extraBtn.onclick=()=>{let i=+f.elements.extra.value,j=draft.findIndex(([id])=>id===i)
if(j<0){j=draft.push([i,0])-1;paint()}
let input=lunchItems.querySelectorAll('input')[j];input.focus();input.select()}
f.onsubmit=e=>{e.preventDefault();let x=recalc();if(x&&modal.open){modal.close();add(x)}}
paint();recalc()}
function suggest(next=false){
let target=Math.min(remaining,650)
choices=recipes.filter(eligibleMeal).map(([n,items,r])=>{
let factor=Math.min(1.5,Math.max(.75,Math.floor(target/nutrients(items)[0]*4)/4))
let qty=items.map(([i,g])=>[i,round(g*factor)])
return {name:n,row:[n+' × '+factor,...nutrients(qty)],qty,r}
}).sort((a,b)=>Math.abs(a.row[1]-target)-Math.abs(b.row[1]-target))
if(!choices.length){hint.innerText="Brak pasujących dań. Zmień wykluczenia lub dietę.";ideas.innerHTML="";moreIdeas.hidden=true;return}
let fit=choices.filter(x=>x.row[1]<=remaining)
hint.innerText=fit.length?'Porcje w granicach pozostałych '+remaining+' kcal. B – białko, T – tłuszcze, W – węglowodany.':'Brak pasującej porcji. Poniżej inspiracje przekraczające dzisiejszy cel.'
if(fit.length)choices=fit
offset=next?(offset+Math.min(3,choices.length-1))%choices.length:0;choices.push(...choices.splice(0,offset));moreIdeas.hidden=choices.length<=3
ideas.innerHTML=choices.slice(0,3).map(({row,qty,r},i)=>`<div class=box><h3>${row[0]}</h3><p><strong>${row[1]} kcal</strong> · ${macros(row)}</p><p>${qty.map(([j,g])=>products[j][0]+' '+g+' g').join(' · ')}</p><p>${r}</p><button class=on onclick="editLunch([choices[${i}].name,choices[${i}].qty,choices[${i}].r])">+ Dodaj obiad</button></div>`).join('')}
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
if(run)box+=`<p>${mins}–${mins+10} min w tempie pozwalającym rozmawiać. Przy zmęczeniu wybierz spacer lub odpuść. Nie nadrabiaj opuszczonych biegów. ${day===4?'Przed sobotnim treningiem nóg szczególnie warto odpuścić, jeśli czujesz zmęczenie.':''}</p><form onsubmit="event.preventDefault();db.runs.push([this.dt.value,+this.minutes.value]);save();go(4)"><input type=date name=dt max="${today()}" value="${today()}" required><input type=number min=1 max=1440 name=minutes placeholder="Minuty" required><button>Zapisz wykonany bieg</button></form>`
else box+=day===6?'<p>Odpocznij lub wybierz się na spokojny spacer.</p>':'<p>5–10 min rozgrzewki i lekkie serie wprowadzające. Na początek wystarczą 2 serie robocze. Zostaw 2 powtórzenia w zapasie. Odpoczywaj 2–3 min po ciężkich seriach, 60–90 s po pozostałych. W ćwiczeniach jednostronnych licz powtórzenia na stronę.</p><p>Gdy dwukrotnie wykonasz wszystkie serie z dobrą techniką i zapasem, zwiększ ciężar o najmniejszy dostępny krok.</p>'
}
app.querySelector('.top').insertAdjacentHTML('afterend',box+'</section>')}
const oldStats=stats
stats=function(){oldStats();app.insertAdjacentHTML('beforeend',`<div class=box><h3>Bieganie · ${db.runs.reduce((n,r)=>n+r[1],0)} min</h3>${db.runs.map(([d,m],i)=>`<div class="line entry">${d} · ${m} min<button onclick="db.runs.splice(${i},1);save();render()">Usuń</button></div>`).join('')}</div>`)}
products.push(['Boczek wędzony',330,15,30,0],['Makaron ugotowany',158,6,1,31],['Cheddar',403,25,33,1],['Masło',740,1,82,1],['Śmietanka 30%',292,2,30,3],['Mozzarella',250,18,19,2],['Parmezan',431,38,29,4],['Serek wiejski',97,11,5,2],['Kefir',51,3,2,5],['Mleko 3,2%',61,3,3.2,5],['Wołowina mielona 10%',176,20,10,0],['Schab',143,21,6,0],['Szynka drobiowa',105,18,3,2],['Kiełbasa śląska',280,16,24,1],['Udko kurczaka bez skóry',125,19,5,0],['Tortilla pszenna',315,8,8,52],['Bułka kajzerka',290,9,4,55],['Chleb pszenny',265,9,3,49],['Ryż ugotowany',130,3,.3,28],['Kuskus suchy',376,13,1,77],['Mąka pszenna',364,10,1,76],['Olej rzepakowy',884,0,100,0],['Majonez',680,1,75,1],['Ketchup',110,1,0,26],['Cebula',40,1,0,9],['Czosnek',149,6,.5,33],['Pieczarki',22,3,.3,3],['Szpinak',23,3,.4,4],['Fasola czerwona gotowana',127,9,.5,23],['Kukurydza konserwowa',86,3,1,16],['Truskawki',32,.7,.3,8],['Borówki',57,.7,.3,14],['Pomarańcza',47,1,0,12],['Maliny',52,1,.7,12],['Migdały',579,21,50,22],['Orzechy włoskie',654,15,65,14],['Miód',304,0,0,82],['Cukier',400,0,0,100],['Czekolada mleczna',535,8,30,59],['Odżywka białkowa WPC',390,78,6,6])
recipes.push(['Wrap z kurczakiem',[[45,70],[0,130],[13,80],[29,40],[35,40]],'Usmaż kurczaka na nieprzywierającej patelni do pełnego ścięcia. Zawiń z pomidorem, jogurtem i mozzarellą.'],['Chili z ryżem',[[40,130],[58,100],[6,140],[1,55]],'Dokładnie usmaż mięso, duś z fasolą i passatą. Podaj z ugotowanym ryżem.'])
db.avoid??=['ryby']
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l')
function allowed([name,items]){
let words=norm(name+' '+items.map(([i])=>products[i][0]).join(' '))
return !db.avoid.some(x=>/^ryb(a|y)?$/.test(norm(x))?items.some(([i])=>[7,15].includes(i)):words.includes(norm(x)))}
function dislikes(){popup('Czego nie lubisz?',`<p>Wpisz fragmenty nazw składników po przecinku, np. ryby, pieczarki, boczek. Filtr dotyczy propozycji obiadów. Nie wykrywa alergenów ani składników ukrytych w gotowych produktach.</p><form id=avoidForm><input name=items aria-label="Wykluczenia"><button class=on>Zapisz</button><button type=button onclick="avoidForm.elements.items.value=''">Wyczyść</button></form>`)
avoidForm.elements.items.value=db.avoid.join(', ');avoidForm.onsubmit=e=>{e.preventDefault();db.avoid=avoidForm.elements.items.value.split(',').map(x=>x.trim()).filter(Boolean);save();modal.close();render()}}
db.savedFoods??=[]
const startSaved=products.length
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
if(e.submitter===x.only){modal.close();render();prod.value=idx;measure();msg('Zapisano produkt')}else{scanNote.innerText='Zapisana etykieta';portionPrompt(code,r,packInfo)}}}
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
if(window.webkit?.messageHandlers?.scanner){window.webkit.messageHandlers.scanner.postMessage("start");return}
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
let source=scanNote.innerText,unit=pack.unit,spoon=spoonWeight(row[0],unit)
popup('Twoja porcja',`<h3>${esc(row[0])}</h3><p>${row[1]} kcal / 100 ${unit} · ${macros(row)}</p><small>${source.startsWith('Open')?'Open Food Facts · porównaj z etykietą.':'Zapisana etykieta'}</small>
<form id=portionForm class=fields>
<label class=wide>Całe opakowanie (${unit})<input name=pack type=number min=0.01 max=100000 step=any inputmode=decimal value="${pack.size||''}" placeholder="Podaj ilość z opakowania"></label>
<div class="wide sizes">${[.25,.5,.75,1].map((x,i)=>`<button type=button data-size="${x}">${['¼','½','¾','100%'][i]}</button>`).join('')}</div>
<label>Miara<select name=mode><option value=pack>Opakowanie</option><option value=direct>${unit==='g'?'Gramy':'Mililitry'}</option>${spoon?'<option value=small>Łyżeczka</option><option value=large>Łyżka stołowa</option>':''}</select></label>
<label>Ilość<input type=number name=qty inputmode=decimal min=0.001 step=any max=100000 value=1 required></label>
<small class=wide id=sizeHint></small><div class="wide cue" id=totalPreview></div><button class=on>Dodaj do dziennika</button></form>
<div class="row actions"><button id=changeLabel>Popraw etykietę</button><button onclick="scanBox(true)">Skanuj ponownie</button></div>`)
modal.scrollTop=0
let f=portionForm,{qty,mode,pack:full}=f.elements,buttons=f.querySelectorAll('[data-size]')
const factor=()=>({pack:+full.value,direct:1,small:spoon,large:3*spoon})[mode.value]
function update(){
let isPack=mode.value==='pack',isSpoon=['small','large'].includes(mode.value)
full.required=isPack
buttons.forEach(b=>b.setAttribute('aria-pressed',String(isPack&&+b.dataset.size===+qty.value)))
let g=round(+qty.value*factor()*100)/100
sizeHint.textContent=isSpoon?'Płaska miara · ok. '+round(factor()*10)/10+' '+unit+' na sztukę. Dla dokładności użyj wagi lub miarki.':isPack?'¼ to 25% opakowania.':'Wpisz spożytą ilość w '+unit+'.'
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
rec.pack={unit,size:+full.value};modal.close();add(x)}}
db.dailyGoals??={}
const colors=['#c2f957','#74c9ff','#ffbf69','#c09aff'],titles=['Kalorie','Białko','Tłuszcze','Węglowodany']
let metric=0,period=7,endDate=today()
const dayKey=iso=>new Date(iso+'T12:00:00').toLocaleDateString('pl-PL')
function shiftDate(iso,num){let d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+num);return d.toLocaleDateString('sv-SE')}
const totals=rows=>[1,2,3,4].map(i=>round(rows.reduce((n,x)=>n+(x[i]||0),0)*10)/10)
function rings(sum,goal,rows,date){
let targets=[goal,...[.25/4,.3/9,.45/4].map(f=>Math.max(1,round(goal*f)))]
return `<div class=line><h3>Bilans dnia</h3><small>${date}</small></div><div class=energy><div class=dial style="--pct:${Math.min(100,100*sum[0]/goal)}%;--color:${colors[0]}"><b>${round(100*sum[0]/goal)}%</b></div><div><h2>${sum[0]} <small>/ ${goal} kcal</small></h2><strong>${goal>=sum[0]?'Pozostało':'Ponad cel'} · ${Math.abs(goal-sum[0])} kcal</strong></div></div><div class=macros>${sum.slice(1).map((x,i)=>`<div><div class=dial style="--pct:${Math.min(100,x*100/targets[i+1])}%;--color:${colors[i+1]}"><b>${round(x*100/targets[i+1])}%</b></div><div>${titles[i+1]}</div><small>${x} / ${targets[i+1]} g</small></div>`).join('')}</div><p><small>Cele orientacyjne · 25% białka, 30% tłuszczu, 45% węglowodanów.${rows.some(x=>x.length<5)?' Sumy pomijają brakujące makro.':''}</small></p>`}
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
let date=dayKey(iso),rows=db.food[date]||[],goal=db.dailyGoals[iso]||db.goal
popup('Dziennik · '+date,rows.length?rings(totals(rows),goal,rows,date)+(!db.dailyGoals[iso]?'<small>Porównanie z aktualnym celem.</small>':'')+rows.map(x=>`<div class=entry>${esc(x[0])} · ${x[1]} kcal<br><small>${macros(x)}</small>${mealDetails(x)}</div>`).join(''):'<p>Brak zapisanych posiłków w tym dniu.</p>')}
if(new URLSearchParams(location.search).get('skan')==='1'){page=2;render();scanBox()}else render()
function codeFromCamera(value){
 if(!document.getElementById('liveText')||!modal.open)return
 let id=gtin(value)
 if(!id){liveText.textContent=value?'To nie jest kod produktu. Spróbuj ponownie.':'Skaner niedostępny. Sprawdź dostęp do aparatu, użyj galerii lub wpisz kod.';return}
 barcodeForm.elements.code.value=id
 searchCode(id)
}
