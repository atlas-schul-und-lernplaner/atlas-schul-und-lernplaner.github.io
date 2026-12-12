// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d7eb59ffbffc
const VERSION = "atlas-d7eb59ffbffc";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-D3TbXl5f.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-j1JaXmHo.js","assets/aussehen-DwSu-2-R.css","assets/aussehen-DwWbGTm0.js","assets/bewegung-seite-BrtSw0N4.js","assets/bilddatei-CFWLbAsx.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/chat-q8ZGApdG.js","assets/codes-CQQjQzkH.js","assets/dauer-B2njCoAh.js","assets/effekte-DwmZXseM.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-DFj0Ra5H.js","assets/faecher-BOrrZph5.js","assets/freunde-CdC0sX2f.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-DHVUMvPL.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-M_ZxgKGR.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DRXNXZX4.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-C0o_sJ6b.css","assets/index-DiPSagPm.js","assets/karteikarten-uXdWxLGE.js","assets/leer-B8vSNTLR.js","assets/leer-C6l7xYaX.css","assets/lernen-DjwNVlwU.css","assets/lernen-lkVIiI1e.js","assets/lerntag-ilJGPSHS.js","assets/lernzettel-gAmNSGw_.js","assets/mehr-Qmyw5f7p.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DnSdDpPP.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DlIb49Pz.js","assets/minime-BTkKJVBZ.js","assets/mitschrift-buchdialog-DDICG-Dw.js","assets/mitschrift-editor-2f-qzXj_.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-Ba3UjD-l.js","assets/mitschrift-spur-DLQ03x6I.js","assets/mitschriften-9lanizIF.js","assets/mitschriften-B4yGNRm4.css","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DV3m9caP.js","assets/push-BXPrQ-t1.js","assets/rangliste-BJoxSJXR.js","assets/reiter-CFco0aza.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DuhU3s5J.js","assets/statistik-uc86GzQx.js","assets/suche-DvXQ3ih9.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BkVEj4Px.js","assets/taeglich-DKmxZC8C.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Ck-KlCRh.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DU6cbjLd.js","assets/umzug-DzIa4F3G.css","assets/umzug-dqFl1mDA.js","assets/vision-AlqppYi8.css","assets/vision-Da26nUjN.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
