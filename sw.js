// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-588c17c601e0
const VERSION = "atlas-588c17c601e0";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-vEL0MWV9.js","assets/ausschnitt-DJwupxRa.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-gisG6nHj.js","assets/berg-gross-CzqURh8P.js","assets/bewegung-seite-Ce0lCe_b.js","assets/bilddatei-CFWLbAsx.js","assets/chat-C7KRyHKo.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CM9JEwm_.js","assets/dauer-B2njCoAh.js","assets/effekte-BaxYDte2.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-z20o2SVj.js","assets/faecher-BOrrZph5.js","assets/freunde-C8NB4HAp.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-tCGdfG6A.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-B12XkRaM.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-vpuuY8DJ.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CMIjX_1K.css","assets/index-DOMJ_5WH.js","assets/karteikarten-C0M3xwFy.js","assets/leer-C6l7xYaX.css","assets/leer-_LxyrJWA.js","assets/lernen-DjwNVlwU.css","assets/lernen-HXfjpIz3.js","assets/lerntag-kPy2_ZX5.js","assets/lernzettel-N33OiQiL.js","assets/mehr-BfM-Bf9b.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CbKAzUgq.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BLUpXCfz.js","assets/mindmaps-DDvmISrV.js","assets/minime-CpXoWd8Y.js","assets/mitschrift-buchdialog-KcuVkG7D.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-Dma0ew4w.js","assets/mitschrift-mappe-CUaHCuK7.js","assets/mitschrift-spur-BugmJQ1h.js","assets/mitschriften-CFoCEAe8.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-Dh2eByny.js","assets/planen-CakHQ0vX.js","assets/planen-Cq30A9ij.css","assets/push-BjS5RnZo.js","assets/rangliste-CbwhlhzG.js","assets/reiter-CDl3sKxT.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BmeVe_-O.js","assets/statistik-B1bMGII6.js","assets/suche-B7KQGboQ.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-D_ABd44Y.js","assets/taeglich-DijrmH3h.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-YH0dU-3g.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-HANUzqTr.js","assets/umzug-CHZkjKZm.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BDuPbZbp.js","assets/wandergruppe-CTSfilTu.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
