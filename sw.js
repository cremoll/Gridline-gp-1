/* Gridline GP offline cache. Bump VERSION whenever any file changes. */
const VERSION='gridline-gp-v1';
const FILES=[
  './',
  'fonts/fonts.css',
  'fonts/saira-condensed-latin-600-normal.woff2',
  'fonts/saira-condensed-latin-700-normal.woff2',
  'fonts/saira-condensed-latin-800-normal.woff2',
  'fonts/saira-latin-400-normal.woff2',
  'fonts/saira-latin-500-normal.woff2',
  'fonts/saira-latin-600-normal.woff2',
  'fonts/saira-latin-700-normal.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'index.html',
  'manifest.webmanifest',
  'vendor/three/examples/objects/Sky.js',
  'vendor/three/examples/postprocessing/EffectComposer.js',
  'vendor/three/examples/postprocessing/RenderPass.js',
  'vendor/three/examples/postprocessing/ShaderPass.js',
  'vendor/three/examples/postprocessing/UnrealBloomPass.js',
  'vendor/three/examples/shaders/CopyShader.js',
  'vendor/three/examples/shaders/FXAAShader.js',
  'vendor/three/examples/shaders/LuminosityHighPassShader.js',
  'vendor/three/three.min.js',
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('./index.html'))))});
