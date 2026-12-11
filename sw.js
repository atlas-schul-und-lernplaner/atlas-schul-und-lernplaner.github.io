// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7a11eab298c1
const VERSION = "atlas-7a11eab298c1";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-Cg45h4D_.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-BGMq71Ut.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-TD1rurhT.js","assets/bewegung-seite-CQTuIdko.js","assets/bilddatei-CFWLbAsx.js","assets/business-CEGk0jwJ.js","assets/business-DL4mIHAt.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-gIqWjlan.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-Bdcgv3Su.js","assets/business-palette-BDmfQ_tS.js","assets/business-seiten-nml-dSwi.js","assets/business-wahl-CxqwznUL.css","assets/business-wahl-Vsualc-Y.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/chat-lt9jh6_r.js","assets/codes-oxyN9V7r.js","assets/dauer-B2njCoAh.js","assets/effekte-Dnt0JBO4.js","assets/effekte-RQs9kxD_.css","assets/freunde-BpORubPp.js","assets/freunde-DGmdejGb.css","assets/gebaeude-rt53f9uA.js","assets/gemeinsam-4O2UkXj1.js","assets/heute-BRgkeb5s.js","assets/heute-BdxDZmcD.css","assets/heute-extras-CAElAhY1.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-BmkaQ2w1.js","assets/index-wKdso3mW.css","assets/karteikarten-D3ExIE94.js","assets/leer-DWtRxUsB.css","assets/leer-YKVRuM-V.js","assets/lernen-CzcEChKN.js","assets/lernen-DjwNVlwU.css","assets/lerntag-C2qT-R1i.js","assets/lernzettel-CG6wRIf0.js","assets/medaillen-BCHLDVLy.js","assets/mehr-CeyPubyp.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BJmYigeT.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BWQtrJwR.js","assets/mindmaps-DDvmISrV.js","assets/minime-BiaQHDk3.js","assets/mitschrift-buchdialog-CjX7onA8.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DgYaUXnM.js","assets/mitschrift-mappe-C-dOcQqY.js","assets/mitschrift-spur-DUBzcTjo.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-DPrgIJb5.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-D04e6Dgt.js","assets/push-BuXNGpTp.js","assets/rang-Cy0ydzTN.js","assets/rangliste-O9up9Q40.js","assets/reiter-B5xdef71.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BRQLiAm1.js","assets/suche-Bn41knpP.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C8i7cMEf.js","assets/taeglich-kFiGemV5.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DWp-Hu6X.js","assets/uebersichten-C4FHSpeB.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-63GVB_py.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BrV8lxJe.js","assets/welt-qxIh1yA4.js","assets/werte-tJ6c-rf5.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
