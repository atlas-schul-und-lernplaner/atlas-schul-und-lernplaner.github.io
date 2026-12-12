// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-6e7e21be8b67
const VERSION = "atlas-6e7e21be8b67";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-xSjjZ_6m.js","assets/ausschnitt-BH-cYwih.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-CscmRmNQ.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-Ca7jPjOx.js","assets/bewegung-seite-CKN-jK9S.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DS9hNYSP.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CctTgYLU.js","assets/dauer-B2njCoAh.js","assets/effekte-Br_mSa_w.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-D4MOjI5f.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DU0iqlnm.js","assets/gemeinsam-P34VaSWY.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-BvwOsxfv.js","assets/heute-extras-Bj6-3R1r.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CowTa367.css","assets/index-n6KDoNty.js","assets/karteikarten-DOcearML.js","assets/leer-BlU9Fwmm.js","assets/leer-C6l7xYaX.css","assets/lernen-DjwNVlwU.css","assets/lernen-ZZ149fNL.js","assets/lerntag-08TWTWJ0.js","assets/lernzettel-BH9WyRSw.js","assets/mehr-BE7DSoZw.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-igEA7iBd.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DkV1L8FU.js","assets/minime-vUARNlId.js","assets/mitschrift-buchdialog-BJgF6OdN.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CYQDMlPx.js","assets/mitschrift-mappe-S6tZKygQ.js","assets/mitschrift-spur-DlEnJRz8.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-CV8VoxpO.js","assets/pdf-Dh2eByny.js","assets/planen-BkqbSFOC.js","assets/planen-CxzKYI0P.css","assets/push-CVDPVlYy.js","assets/rangliste-uUysT3OJ.js","assets/reiter-BpddL5PA.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-D6U7lJF_.js","assets/statistik-Cb7JqUri.js","assets/suche-Dm1qnZug.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CywYfy4J.js","assets/taeglich-DlMetF-2.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DpYZwgRy.js","assets/uebersichten-C2wBPoAp.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-BZp9pSkg.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-mSmkHVUt.js","assets/wandergruppe-v7nxILmC.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
