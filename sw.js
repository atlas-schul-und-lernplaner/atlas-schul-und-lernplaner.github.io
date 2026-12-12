// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-5180ac8eda18
const VERSION = "atlas-5180ac8eda18";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-F4opBiGA.js","assets/ausschnitt-CqugvwkH.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-CaCGu-AI.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-DVGf2QoJ.js","assets/bewegung-seite-qI3yRvvQ.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D-xlaInO.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Bwew10Eh.js","assets/dauer-B2njCoAh.js","assets/effekte-DDEmH5B8.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-D0mz2sAn.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-Dz_8-Ik-.js","assets/gemeinsam-CSNRr9sy.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-ClZLCoy8.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-ukLEdkYe.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-7HNUgSRW.js","assets/index-CMIjX_1K.css","assets/karteikarten-CvEEt5i5.js","assets/leer-BhJQySgh.js","assets/leer-C6l7xYaX.css","assets/lernen-CLudX-MD.js","assets/lernen-DjwNVlwU.css","assets/lerntag-I5m9O8qI.js","assets/lernzettel-Cjjup1Jh.js","assets/mehr-CC3zRZ-U.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DUg7sD21.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-sOKsxjAi.js","assets/minime-F1UY3rR1.js","assets/mitschrift-buchdialog-BHCiNliZ.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CkzNy9EF.js","assets/mitschrift-mappe-HGHxVGpM.js","assets/mitschrift-spur-Dvst568-.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BUTgPF2a.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-Dk_ZzqCJ.js","assets/push-ChXFsYST.js","assets/rangliste-DMMIP4TD.js","assets/reiter-unAql_Cv.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CCSeD5wi.js","assets/statistik-ZElwy30P.js","assets/suche-BuNqmlZM.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CHOoq4Wc.js","assets/taeglich-DTILxY21.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-n45q_v2O.js","assets/uebersichten-44HUs-Rj.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-Dl5wd2A-.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-B4NnReuu.js","assets/wandergruppe-CbcWTYF-.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
