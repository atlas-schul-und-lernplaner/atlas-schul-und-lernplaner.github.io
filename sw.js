// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-37d1dfef7b75
const VERSION = "atlas-37d1dfef7b75";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-sQ3M0Dae.js","assets/ausschnitt-B8sKr9pR.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BqlHPie6.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-DyeWGGW9.js","assets/bilddatei-CFWLbAsx.js","assets/business-CsoH2m3M.js","assets/business-DL4mIHAt.css","assets/business-gadgets-BswQ6qxy.css","assets/business-gadgets-D8ZNQxRI.js","assets/business-heute-nDQxwIck.js","assets/business-hintergrund-CIe3tmvC.js","assets/business-hintergrund-CY6ot8M1.css","assets/business-momente-CAyky7QJ.js","assets/business-palette-JvXqlTk_.js","assets/business-seiten-DNOeWXgo.js","assets/business-wahl-BDRFQ2DD.js","assets/business-wahl-CxqwznUL.css","assets/chat-Bhb2I2oM.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DAaz9EBv.js","assets/dauer-B2njCoAh.js","assets/effekte-B_fmQ_g7.js","assets/effekte-RQs9kxD_.css","assets/freunde-BvZc67df.js","assets/freunde-DGmdejGb.css","assets/gebaeude-Db0KLinW.js","assets/gemeinsam-lQgwitl3.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-BdxDZmcD.css","assets/heute-Mw73UO-v.js","assets/heute-extras-B_slrixS.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/hinweis-CCDNliSB.js","assets/index-BPllhDxt.js","assets/index-wKdso3mW.css","assets/karteikarten-DOuRDaVT.js","assets/leer-DRqQjiTn.js","assets/leer-DWtRxUsB.css","assets/lernen-CB0DnyPl.js","assets/lernen-DjwNVlwU.css","assets/lerntag-SMA60p4v.js","assets/lernzettel-C87gDnmH.js","assets/medaillen-BCHLDVLy.js","assets/mehr-ZrarLqSB.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-B7UgfVg2.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DEO0cmV4.js","assets/minime-BV82c52a.js","assets/mitschrift-buchdialog-D2RR7cft.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DeDBQrzX.js","assets/mitschrift-mappe-rm5490NT.js","assets/mitschrift-spur-Cq62CnrX.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-DBDUb-H1.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-Dc3821y7.js","assets/push-CHVsArD4.js","assets/rang-DkzmCEdt.js","assets/rangliste-Db25eBsj.js","assets/reiter-BExzDgPF.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BX5ZuYmO.js","assets/suche-BZoz34E3.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C76wLpN-.js","assets/taeglich-Cuz6b1R0.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Dj7zas4Z.js","assets/uebersichten-CICoJApg.js","assets/uebersichten-D-DgyTQr.css","assets/umzug--MnjPObi.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-yRTCEmqD.js","assets/welt-CbIstFF8.js","assets/werte-DYos542J.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
