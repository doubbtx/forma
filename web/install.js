const formaAddress=new URL('./',location.href).href
function installMenu(){
 const installed=window.navigator.standalone||matchMedia('(display-mode: standalone)').matches
 popup('FORMA na telefonie',`
 <div class="brandIcon"><img src="./forma-180.png" alt=""><div><h3>FORMA</h3><small>Trening i odżywianie</small></div></div>
 ${installed?'<p>Aplikacja jest już otwarta w trybie samodzielnym.</p>':`<h3>Dodaj na iPhonie</h3><ol class="installSteps"><li>Otwórz tę stronę w Safari.</li><li>Stuknij <b>Udostępnij</b> (kwadrat ze strzałką w górę). W razie potrzeby otwórz menu •••.</li><li>Wybierz <b>Do ekranu początkowego</b>. Jeśli pojawi się opcja otwierania jako aplikacji, włącz ją.</li><li>Stuknij <b>Dodaj</b>.</li></ol>`}
 <h3>Wyślij znajomym</h3>
 <p>Udostępnisz tylko link. Wpisy są przechowywane lokalnie i mogą się różnić w Safari i aplikacji z ekranu początkowego.</p>
 <input id=shareLink readonly aria-label="Adres FORMY" style="width:100%" value="${formaAddress}" onclick="this.select()">
 <div class="row actions" style="margin-top:12px"><button onclick="copyForma()">Kopiuj link</button>${navigator.share?'<button class=on onclick="sendForma()">Udostępnij</button>':''}</div><p id=shareStatus role=status></p>`)
 modal.scrollTop=0
}
async function copyForma(){
 try{await navigator.clipboard.writeText(formaAddress);shareStatus.textContent='Link skopiowany.'}
 catch{shareLink.select();shareStatus.textContent='Skopiuj zaznaczony adres.'}
}
async function sendForma(){
 try{await navigator.share({title:'FORMA',text:'FORMA – trening i odżywianie',url:formaAddress})}
 catch(e){if(e.name!=='AbortError')await copyForma()}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
