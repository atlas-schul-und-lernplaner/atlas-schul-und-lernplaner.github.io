// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-0fd8e4f07be4
const VERSION = "atlas-0fd8e4f07be4";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BUoKXLR2.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DudArNFC.js","assets/aussehen-DwSu-2-R.css","assets/aussehen-dtYxSxEZ.js","assets/bewegung-seite-BVr_QhaL.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DUN2dtiq.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BPPMN1Kp.js","assets/dauer-B2njCoAh.js","assets/effekte-BVJL3sqa.js","assets/effekte-RQs9kxD_.css","assets/freunde-B8UPPu6f.js","assets/freunde-DGmdejGb.css","assets/gebaeude-DcqzIJxp.js","assets/gemeinsam-JQJ83DG0.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-BaotPPuK.js","assets/heute-UzIR0J0c.css","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-bBDTx8gR.js","assets/heute-karten-ZDWSJBZT.js","assets/hinweis-CCDNliSB.js","assets/index-DIVjzo7b.js","assets/index-DipJ_we3.css","assets/karteikarten-CsU1NC28.js","assets/leer-BpUEEk67.js","assets/leer-DWtRxUsB.css","assets/lernen-DjwNVlwU.css","assets/lernen-Du4o9VvX.js","assets/lerntag-DNdWKMUo.js","assets/lernzettel-Bx19FZVN.js","assets/mehr-BjwH-pO-.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-JIS8X35l.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BqjuOjBR.js","assets/mindmaps-DDvmISrV.js","assets/minime-Di7sF0IL.js","assets/mitschrift-buchdialog-C_yBG-tZ.js","assets/mitschrift-editor-6mube9JU.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-UzAbBzkt.js","assets/mitschrift-spur-CJkfYXgz.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-Cxd86K6l.js","assets/pdf-Dh2eByny.js","assets/planen-C63BJB_T.js","assets/planen-CxzKYI0P.css","assets/push-ZgnxWCxx.js","assets/rangliste-L3_eUNql.js","assets/reiter-Cfm5mcK9.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-B-q5J-Fe.js","assets/schach-BQyO5rf4.css","assets/suche-BlIwxu24.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BXSH9X8u.js","assets/taeglich-DI6CiLQh.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-oYNFGdWK.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-JemRalj1.js","assets/umzug-Dlfe6l9R.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BNyN4xKq.js","assets/welt-CFzWVQQM.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
