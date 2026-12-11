// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-72c1cf8ca94c
const VERSION = "atlas-72c1cf8ca94c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BQoRcnB5.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-EYfRA8zg.js","assets/aussehen-Bm-HFPL9.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-Cmign5G0.js","assets/bilddatei-CFWLbAsx.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/chat-rJ_r5yLq.js","assets/codes-DrZDHIoX.js","assets/dauer-B2njCoAh.js","assets/effekte-9OT-wZ1z.js","assets/effekte-RQs9kxD_.css","assets/freunde-CzG7yvtb.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-0ZHPJT4V.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-RsF7iD6x.js","assets/heute-UzIR0J0c.css","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-qKU79o9a.js","assets/heute-karten-ZDWSJBZT.js","assets/hinweis-CCDNliSB.js","assets/index-C7RpEWwh.js","assets/index-DipJ_we3.css","assets/karteikarten-BJTaFURw.js","assets/leer-CS7bjFrQ.js","assets/leer-DWtRxUsB.css","assets/lernen-8MAnZdTD.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CgCFR_2C.js","assets/lernzettel-s6DhhXMQ.js","assets/mehr-Dh0Eb98q.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BvDRURUR.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-PlJlLmYj.js","assets/minime-DTbqe3wN.js","assets/mitschrift-buchdialog-COFPqEcJ.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-Dd-ct2NR.js","assets/mitschrift-mappe-0BroaqCa.js","assets/mitschrift-spur-D_tF19QJ.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-B64c-zVO.js","assets/pdf-Dh2eByny.js","assets/planen-BmwF3-Ch.js","assets/planen-CxzKYI0P.css","assets/push-BMQ77yEQ.js","assets/rangliste-aZPQLhUx.js","assets/reiter-BcIGc2zJ.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BMHXNtLb.js","assets/schach-BQyO5rf4.css","assets/suche-Dqk6tWoq.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BTcQBxIw.js","assets/taeglich-EYQqJeyB.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CeCuRSHA.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-tzGoqFfs.js","assets/umzug-C22Bnd4N.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-D85g4xvn.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('atlas-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
// Stilles Update: Atlas sagt Bescheid, wenn der neue Stand übernommen werden darf (nur auf dem Anmeldebildschirm).
self.addEventListener('message', (e) => { if (e.data === 'aktivieren') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  if (anfrage.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then((c) => c.match('./', { ignoreVary: true })).then((r) => r || fetch(anfrage)));
    return;
  }
  e.respondWith(caches.match(anfrage, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(anfrage)));
});
// Benachrichtigungen (seit 06.12.2026, je Gerät einschaltbar): Der Hinweis nennt nur, von wem etwas kommt, nie den Inhalt.
const ZIELE = ['chat', 'freunde', 'arena', 'rangliste', 'schach'];
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const text = typeof d.text === 'string' && d.text ? d.text.slice(0, 160) : 'Neuigkeiten in Atlas';
  const ziel = ZIELE.includes(d.ziel) ? d.ziel : '';
  e.waitUntil(self.registration.showNotification('Atlas', { body: text, tag: text, icon: './icon-192.png', badge: './icon-192.png', lang: 'de', data: { ziel } })
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then((fenster) => { for (const f of fenster) f.postMessage({ atlas: 'push', ziel }); }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ziel = (e.notification.data && e.notification.data.ziel) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenster) => {
    const f = fenster.find((x) => x.focused) || fenster[0];
    if (f) { f.postMessage({ atlas: 'oeffne', ziel }); return f.focus(); }
    return self.clients.openWindow(ZIELE.includes(ziel) ? './#gemeinsam' : './');
  }));
});
