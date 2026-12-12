// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-c6b4e0c6bf20
const VERSION = "atlas-c6b4e0c6bf20";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DDTD1qyO.js","assets/ausschnitt-B9SCY9nB.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-F7St5Aj0.js","assets/berg-gross-CSqYuQSU.js","assets/bewegung-seite-BRxE4rY_.js","assets/bilddatei-CFWLbAsx.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/chat-qg4TMpK7.js","assets/codes-dHlpedPP.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-xitwd3EI.js","assets/einfuehrung-B7_vHcio.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DlsJKQP9.js","assets/gemeinsam-CJiUXWB1.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-CLKzE5Fq.js","assets/heute-extras-BKDy4B2c.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CMIjX_1K.css","assets/index-CszzJGDv.js","assets/karteikarten-C5p4WOLY.js","assets/leer-C6l7xYaX.css","assets/leer-CE_b14fo.js","assets/lernen-5RCP4eWw.js","assets/lernen-DjwNVlwU.css","assets/lerntag-B7JgmHVU.js","assets/lernzettel-CNUIYUPM.js","assets/mehr-BHb_yP4y.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DBlu4jVh.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DtQ_4rJU.js","assets/minime-CxncJr7l.js","assets/mitschrift-buchdialog-GX-W8Xn3.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-eo_Zb_D_.js","assets/mitschrift-mappe-C8MAytUf.js","assets/mitschrift-spur-DegSTuuG.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-Dhhj-O5C.js","assets/pdf-Dh2eByny.js","assets/planen-B-65EDzA.js","assets/planen-CxzKYI0P.css","assets/push-CcqLVN-e.js","assets/rangliste-BLsbg30u.js","assets/reiter-WQhOnxhr.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-6gdsWVTv.js","assets/schach-BQyO5rf4.css","assets/statistik-7xYFOVnO.js","assets/suche-CxwiQmcN.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DCyssmYD.js","assets/taeglich-DnVBJ4JA.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CmWTmUtu.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-UtiAKYyj.js","assets/umzug-BCGjZDe8.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BlNKiSsx.js","assets/wandergruppe-G9DMzivA.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
