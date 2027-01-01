/* Keeps a copy of the app on the device, so it opens without internet. */
const NAME='planner-8e1da3e5d6',OWN='plfile',V=29980466,FILES=['./','index.html','manifest.webmanifest','figtree.woff2','gabarito.woff2','icon-180.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
/* a version added from a file stays until the website has a newer one */
addEventListener('activate',e=>e.waitUntil((async()=>{for(const x of await caches.keys())if(x.startsWith('planner-')&&x!==NAME)await caches.delete(x);
 if(await caches.has(OWN)){const m=await(await caches.open(OWN)).match('./');if(!m||+m.headers.get('x-v')<=V)await caches.delete(OWN)}await clients.claim()})()));
async function page(){if(await caches.has(OWN)){const o=await caches.open(OWN),m=await o.match('./');if(m){if(await o.match('./__ok'))return m;
  /* not proven yet: three tries to open, then back to the website's copy */
  const t=await o.match('./__try'),n=t?+(await t.text()):0;if(n<3){await o.put('./__try',new Response(String(n+1)));return m}await caches.delete(OWN)}}
 return(await caches.open(NAME)).match('./')}
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((e.request.mode==='navigate'?page():caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true}))).then(r=>r||fetch(e.request),()=>fetch(e.request)))});
