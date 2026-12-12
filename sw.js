// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-be603d3f7d0b
const VERSION = "atlas-be603d3f7d0b";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-ConrBle6.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-B-DzQH2y.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-Pg7rN75q.js","assets/bewegung-seite-C3O4VnYA.js","assets/bilddatei-CFWLbAsx.js","assets/chat-BKguERK0.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CEzgRxBs.js","assets/dauer-B2njCoAh.js","assets/effekte-C99RbDBx.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-Ci1n7_UW.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-vkriXNyh.js","assets/gemeinsam-CmRl9zsV.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-Bw_u1CXw.js","assets/heute-extras-CGqa3Crw.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-DF4N0Nij.css","assets/index-DNyKva9b.js","assets/karteikarten-BQFxEXlF.js","assets/leer-C6l7xYaX.css","assets/leer-DCLe2S-a.js","assets/lernen-DZzz282o.js","assets/lernen-DjwNVlwU.css","assets/lerntag-B9ivi64w.js","assets/lernzettel-CMQiUWbA.js","assets/mehr-CwXdr7hm.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D8Qgc7lQ.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-PWFzz-4a.js","assets/minime-DB_kQ9EY.js","assets/mitschrift-buchdialog-KHxSLfWL.js","assets/mitschrift-editor-BoYqsdgB.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-DDQp7VYZ.js","assets/mitschrift-spur-xfH0LzXt.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BIpgqU6U.js","assets/pdf-Dh2eByny.js","assets/planen-Bc7L4sU5.js","assets/planen-CxzKYI0P.css","assets/push-DR9zkH_R.js","assets/rangliste-B_ycyZxA.js","assets/reiter-B65ki0WB.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DBeVLkOX.js","assets/statistik-B348WjrH.js","assets/suche-f4BBErHC.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Cy1DJFjn.js","assets/taeglich-_LSlkgRc.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CU9_PE5R.js","assets/uebersichten-CRHjq3L4.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-Cail6mA_.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-DU5XAI0C.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
