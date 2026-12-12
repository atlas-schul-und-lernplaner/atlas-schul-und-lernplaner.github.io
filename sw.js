// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7ed1eddac15a
const VERSION = "atlas-7ed1eddac15a";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CboWiEGy.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-BwxIA8uk.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BqXG01Je.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-CtA1Q59j.js","assets/bilddatei-CFWLbAsx.js","assets/chat-Bq8AiWos.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Dsd75s_4.js","assets/dauer-B2njCoAh.js","assets/effekte-Dm0iYGxL.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-BOFPYqm2.js","assets/faecher-BOrrZph5.js","assets/freunde-B7FTIXIL.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-9wOatoKt.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-BP-Mo8AD.js","assets/heute-extras-B9mrFW5q.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-BegbJD08.js","assets/index-NLO2QkhC.css","assets/karteikarten--FVLNDfz.js","assets/leer-BEdj0ZIf.js","assets/leer-C6l7xYaX.css","assets/lernen-DjwNVlwU.css","assets/lernen-_wXsGARa.js","assets/lerntag-BL9UIikP.js","assets/lernzettel-CRkOmH7N.js","assets/mehr-DAymzi75.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-LQi5JK3q.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CPg14wX4.js","assets/mindmaps-DDvmISrV.js","assets/minime-hCFcySjx.js","assets/mitschrift-buchdialog-BPX_PirP.js","assets/mitschrift-editor-BU5Nd8wh.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-B7TVBZEq.js","assets/mitschrift-spur-9jfCCsfb.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-Dx1bgUAo.js","assets/pdf-Dh2eByny.js","assets/planen-CVfbsbct.js","assets/planen-CxzKYI0P.css","assets/push-Dg6iERtV.js","assets/rangliste-IkcVlGhQ.js","assets/reiter-6oBYMiCq.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DxASzlyj.js","assets/statistik-CQgwKfK_.js","assets/suche-BYHqycsp.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C900XQJd.js","assets/taeglich-CZeKbPRS.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CujuZBzk.js","assets/uebersichten-BZ3w1-8f.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-C37X8RGg.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-CQsMX0YL.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
