// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-e848bb3f304c
const VERSION = "atlas-e848bb3f304c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DJjDyQ_4.js","assets/ausschnitt-BC-E58RI.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-CscBYWzD.js","assets/aussehen-DwSu-2-R.css","assets/bewegung-seite-CMk47DhD.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CgPBfytC.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-tp2iOn06.js","assets/dauer-B2njCoAh.js","assets/effekte-CjUwPO3V.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-C2p-uUWJ.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-HsCXn4fO.js","assets/gemeinsam-C22MoEsp.js","assets/gipfel-B0nJmgOb.js","assets/gipfel-_pJKl9iG.css","assets/heute-D0s7akpB.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-bY27OBBM.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-BXi_qyxC.js","assets/index-NLO2QkhC.css","assets/karteikarten-LWcqA7LH.js","assets/leer-C6l7xYaX.css","assets/leer-DRGrBXYn.js","assets/lernen-B1PHvclQ.js","assets/lernen-DjwNVlwU.css","assets/lerntag-D1LSI1Xu.js","assets/lernzettel-Dp0V0i40.js","assets/mehr-C5fxVUKF.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DMBNDoOy.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-B3uV6Ajc.js","assets/mindmaps-DDvmISrV.js","assets/minime-p1DtmcRn.js","assets/mitschrift-buchdialog-D1a94HyL.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-D2ksnC1r.js","assets/mitschrift-mappe-BM0YAw6Z.js","assets/mitschrift-spur-DWV9daEY.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-BjkIKbod.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-PcYasQtr.js","assets/push-D-zpRruW.js","assets/rangliste-BbjyMh33.js","assets/reiter-DyLRDAYa.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BKnorz_w.js","assets/schach-BQyO5rf4.css","assets/statistik-BXE3P8Mg.js","assets/suche-ClQYTid9.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Be9T_LrL.js","assets/taeglich-ONym8MFl.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-B8D3x7K7.js","assets/tagebuch-BBFCNPpT.css","assets/uebersichten-3eqdBGwE.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-DzIa4F3G.css","assets/umzug-i6xrkY4m.js","assets/vision-AlqppYi8.css","assets/vision-DTnp42sX.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
