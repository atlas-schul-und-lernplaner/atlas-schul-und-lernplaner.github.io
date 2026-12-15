// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-8b2312d3ad0d
const VERSION = "atlas-8b2312d3ad0d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-WiSxGq3R.js","assets/ausschnitt-DHu9VI61.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BdJx-pnV.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-CL8eMQc3.js","assets/bewegung-seite-BW1w1QJF.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CVFk23gO.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Cv9HoBPN.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-o8MyebAh.js","assets/einfuehrung-BcrH8iwR.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DraC6eGy.js","assets/gemeinsam-DdHinAHm.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-DhTzQOBG.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-h3yjr2MH.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CMIjX_1K.css","assets/index-D-hJyFC0.js","assets/karteikarten-D4X91LDd.js","assets/leer-C6l7xYaX.css","assets/leer-Clg5JXCJ.js","assets/lernen-DjwNVlwU.css","assets/lernen-ob4SJxLa.js","assets/lerntag-BsyYmU9T.js","assets/lernzettel-INYFNHir.js","assets/mehr-B_VQS558.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-oos3Pl9n.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DMtL-BUC.js","assets/minime-dTxmKOnQ.js","assets/mitschrift-buchdialog-CrJM81Gz.js","assets/mitschrift-editor-BD3iNzwn.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BjZ8H0Ix.js","assets/mitschrift-spur-yfunFa5S.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-dcr4EJf6.js","assets/pdf-Dh2eByny.js","assets/planen-CQNt-ka8.js","assets/planen-Cq30A9ij.css","assets/push-CbcvQoNl.js","assets/rangliste-Di_mPvFs.js","assets/reiter-C56yKFAh.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BHaLQHfI.js","assets/schach-BQyO5rf4.css","assets/statistik-DPBTgUI8.js","assets/suche-DtWhT42W.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BnNP-EE3.js","assets/taeglich-DDrTFysk.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DjgOCIqm.js","assets/uebersichten-4YVyyfdw.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-DrwJHVan.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-CN7NMeaA.js","assets/wandergruppe-t2A9NPR8.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
