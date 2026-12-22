const CACHE='seasons-2-534dc16d';
const FILES=['./','./apple-touch-icon.png','./cover.jpg','./crash0.mp3','./crash1.mp3','./crash2.mp3','./fonts/barlow-condensed-latin-600-italic.woff2','./fonts/barlow-condensed-latin-600-normal.woff2','./fonts/barlow-condensed-latin-700-italic.woff2','./fonts/kanit-latin-600-italic.woff2','./fonts/kanit-latin-900-italic.woff2','./fonts/lilita-one-latin-400-normal.woff2','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./index.html','./jubel.mp3','./lkw.mp3','./manifest.webmanifest','./modelle.js','./motor0.mp3','./motor1.mp3','./motor2.mp3','./musik2.mp3','./still.mp3','./three.min.js','./vorbei.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('seasons-2-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* Seite zuerst aus dem Netz, damit Updates ankommen; alles andere sofort aus dem Speicher */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 if(q.mode==='navigate')e.respondWith(fetch(q).catch(()=>caches.match('./index.html')));else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
