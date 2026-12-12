// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-26c90173b5db
const VERSION = "atlas-26c90173b5db";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-C-d8sWD5.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-BESCab6V.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-CimqBflQ.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-B9AeFOuc.js","assets/bewegung-seite-DQRQBrpe.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D9MG6lAX.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-28_OLTQp.js","assets/dauer-B2njCoAh.js","assets/effekte-BYNcQyB-.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-VXE7Gw9J.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-X0pt-rJK.js","assets/gemeinsam-C9z3RZ4n.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-D-Ez-uFW.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-Dnvj0shQ.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-C2XGRyQD.js","assets/index-lQ8BF4hd.css","assets/karteikarten-D6wUIRGb.js","assets/leer-C6l7xYaX.css","assets/leer-DtfYjgVR.js","assets/lernen-5YCsFuLD.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CS3xCCdd.js","assets/lernzettel-CkU4hYA9.js","assets/mehr-C-vtcwql.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-sTpC37hz.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CgLPNe3K.js","assets/mindmaps-DDvmISrV.js","assets/minime-jBL-_QhS.js","assets/mitschrift-buchdialog-opWxdZuV.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DGm1w0mX.js","assets/mitschrift-mappe-DqTN-_bG.js","assets/mitschrift-spur-DJoyiOCm.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BZ3BxHMC.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-D4rZOifP.js","assets/push-BxmkJ2Pw.js","assets/rangliste-D9NFMqDT.js","assets/reiter-BRYW-xxb.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DFurXqBM.js","assets/statistik-Ca-9W4cN.js","assets/suche-BC6rnM1k.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BEt-_kz9.js","assets/taeglich-C5O0dHD9.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-D2GRBWRJ.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DjWNXDJA.js","assets/umzug-Dz-pCr8o.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-DPnEYyBx.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
