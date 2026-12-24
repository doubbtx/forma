const CACHE='forma-shell-v25'
const base=new URL(self.registration.scope).pathname
const core=['/','/app.js','/install.js','/icons.js','/zxing.js','/layout.css','/nutrition.css','/cardio.png','/font.ttf','/manifest.webmanifest','/forma-180.png','/forma-192.png','/forma-512.png'].map(path=>base+path.slice(1))
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(core.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('forma-shell-')&&k!==CACHE).map(k=>caches.delete(k))))])))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin)return
 const photo=u.pathname.startsWith(base)&&/^[0-9]+-[01]\.jpg$/.test(u.pathname.slice(base.length))
 if(!photo&&!core.includes(u.pathname))return
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE),saved=await cache.match(u.pathname)
 if(photo&&saved)return saved
 try{
 const res=await fetch(req,{cache:photo?'default':'no-cache'})
 if(res.ok&&!res.redirected){try{await cache.put(u.pathname,res.clone())}catch{}}
 return res
 }catch{return saved||Response.error()}
 })())
})
