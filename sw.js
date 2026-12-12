// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d98a5f6111b1
const VERSION = "atlas-d98a5f6111b1";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-8kIUqFLV.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-AJw0TihK.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-C7_4SKaW.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-DsSCDJZz.js","assets/bewegung-seite-CHdV96lG.js","assets/bilddatei-CFWLbAsx.js","assets/chat-B3pBkfnq.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Dy5cWLUy.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-RrUApt6E.js","assets/einfuehrung-D2LbWG4K.js","assets/faecher-BOrrZph5.js","assets/freunde-BOnMYGvm.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-CkdzcCJO.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-CkJ9LtPQ.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DMlaY7Jy.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-Db1WwfTU.css","assets/index-IcwwW-EI.js","assets/karteikarten-DIH8hDBT.js","assets/leer-C6l7xYaX.css","assets/leer-m2KcdtOa.js","assets/lernen-CtmSt0DO.js","assets/lernen-DjwNVlwU.css","assets/lerntag-BXo4xSln.js","assets/lernzettel-DsEN3TTj.js","assets/mehr-DQlu4Vgd.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CBMA-L_-.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CKmMzixm.js","assets/mindmaps-DDvmISrV.js","assets/minime-B00k8Swg.js","assets/mitschrift-buchdialog-0tS75k-j.js","assets/mitschrift-editor-BtFeWOlr.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-DYYeFULm.js","assets/mitschrift-spur-WMY77ogJ.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BD7p3NyM.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-Dm8ygVda.js","assets/push-BW0o58Qc.js","assets/rangliste-DWvtyBht.js","assets/reiter-DHcK8O4l.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DAgyipso.js","assets/statistik-C9PuZzO5.js","assets/suche-BoeJ5l7S.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BDyZluOM.js","assets/taeglich-lS-k9imy.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DE9-kMRn.js","assets/uebersichten-BOsxXJb-.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-CCPYjNv9.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-CtUMxjrJ.js","assets/wandergruppe-Dko6_HKH.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
