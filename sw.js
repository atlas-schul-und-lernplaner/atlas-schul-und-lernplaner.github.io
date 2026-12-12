// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ea5f7ab04190
const VERSION = "atlas-ea5f7ab04190";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-B6iOhb3v.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-gAhExmrC.js","assets/aussehen-BQsRl_Cj.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-eNm1cA_T.js","assets/bewegung-seite-BwphEAgI.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D1WJd9LI.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-C_b1tQRa.js","assets/dauer-B2njCoAh.js","assets/effekte-BD0G6kqq.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-BncgInqL.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-JsCkVuJw.js","assets/gemeinsam-ColMSP7x.js","assets/gipfel-DnwfFsK3.css","assets/gipfel-DqZB7bpQ.js","assets/heute-D56qGyn9.js","assets/heute-extras-BogXbBKy.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-DEpbUkZ-.js","assets/index-Db1WwfTU.css","assets/karteikarten-DTzK7Sd6.js","assets/leer-C42CXomN.js","assets/leer-C6l7xYaX.css","assets/lernen-BRr_XiHC.js","assets/lernen-DjwNVlwU.css","assets/lerntag-788EowQO.js","assets/lernzettel-D0GlpAjj.js","assets/mehr-Dh5uHQGZ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-dtZhVvNA.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DbxhX0gN.js","assets/minime-CyrUr3wZ.js","assets/mitschrift-buchdialog-CV4F_te5.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CmE6GguY.js","assets/mitschrift-mappe-CXKBwMP_.js","assets/mitschrift-spur-iALO3jQb.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-Bx3lMoLb.js","assets/pdf-Dh2eByny.js","assets/planen-BFLe_E7R.js","assets/planen-CxzKYI0P.css","assets/push-CLfUUVYb.js","assets/rangliste-ZlC8CvLt.js","assets/reiter-tV9IguYi.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-Br_CnFU8.js","assets/statistik-Cmg7sWs0.js","assets/suche-BubfSytS.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Ch_b9b8I.js","assets/taeglich-Cj03Bl5R.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Dw2Eiv7n.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-Dd1XJzgV.js","assets/umzug-Cul8FFyW.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-pOmLky9E.js","assets/wandergruppe-DrB6bGDy.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
