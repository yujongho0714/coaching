/* 오프라인 캐시: 앱 파일은 새 버전 우선, 분석 엔진(MediaPipe·three.js)은 한 번 받으면 저장해서 씀 */
const VER = '202612210055';
const APP = 'coach-app-' + VER, LIB = 'coach-lib-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './firebase-config.js', './addons/ai.js', './addons/cloud.js', './addons/pwa.js', './addons/camera.js', './addons/report.js', './addons/report-view.js', './addons/drills.js', './addons/spin.js', './addons/biomech.js', './addons/ui2.js', './addons/ui2.css', './addons/anat.js', './addons/anat/meta.json', './addons/anat/femur.webp', './addons/anat/foot.webp', './addons/anat/forearm.webp', './addons/anat/hand.webp', './addons/anat/humerus.webp', './addons/anat/pelvisB.webp', './addons/anat/pelvisF.webp', './addons/anat/pelvisS.webp', './addons/anat/ribB.webp', './addons/anat/ribF.webp', './addons/anat/ribS.webp', './addons/anat/shin.webp', './addons/anat/skullB.webp', './addons/anat/skullF.webp', './addons/anat/skullS.webp', './addons/anat/m/meta_m.json', './addons/anat/m/calfB.webp', './addons/anat/m/delt.webp', './addons/anat/m/farm.webp', './addons/anat/m/glute.webp', './addons/anat/m/shinF.webp', './addons/anat/m/thighB.webp', './addons/anat/m/thighF.webp', './addons/anat/m/torsoB.webp', './addons/anat/m/torsoF.webp', './addons/anat/m/torsoS.webp', './addons/anat/m/uarmB.webp', './addons/anat/m/uarmF.webp',  './addons/vault.js', './report.html', './icons/icon-192.png', './icons/icon-512.png'];
const LIB_HOSTS = ['cdn.jsdelivr.net', 'storage.googleapis.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('coach-app-') && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (LIB_HOSTS.includes(u.hostname) && /mediapipe|three/.test(u.pathname)) {
    e.respondWith(caches.open(LIB).then(async c => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res;
    }));
    return;
  }
  if (u.origin === location.origin) {
    e.respondWith(fetch(r).then(res => { if (res.ok) caches.open(APP).then(c => c.put(r, res.clone())); return res; })
      .catch(() => caches.match(r).then(h => h || caches.match('./index.html'))));
  }
});
