// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-2402394f1eb3
const VERSION = "atlas-2402394f1eb3";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CzdWxJgB.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DtaSuaKl.js","assets/aussehen-Cvzs7Pzm.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BZsJXDqn.js","assets/bewegung-seite-BDQ45mUl.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DY4OdOM2.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DiOU4EBP.js","assets/dauer-B2njCoAh.js","assets/effekte-BC2HQjda.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-SlqkVWaz.js","assets/faecher-BOrrZph5.js","assets/freunde-BztCE5xQ.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-CxVYLveu.js","assets/gipfel-Bsnbfce_.css","assets/gipfel-GoegDp6y.js","assets/heute-CRnhQ5H0.js","assets/heute-extras-Bv6kn_a6.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-Db1WwfTU.css","assets/index-DnWsUW0o.js","assets/karteikarten-CYgIuG6M.js","assets/leer-C6l7xYaX.css","assets/leer-DcWP881d.js","assets/lernen-DjwNVlwU.css","assets/lernen-ZZCcfPKe.js","assets/lerntag-CFsd0PgA.js","assets/lernzettel-CmexCbm8.js","assets/mehr-MbQS-VDQ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-B0LHqlYQ.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BhgTMKNh.js","assets/mindmaps-DDvmISrV.js","assets/minime-1C5sgvJU.js","assets/mitschrift-buchdialog-DJ4vPq_8.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-tFaDfnwn.js","assets/mitschrift-mappe-BVRt0Tcj.js","assets/mitschrift-spur-C28iP0Q9.js","assets/mitschriften-1H_egShz.js","assets/mitschriften-B4yGNRm4.css","assets/pdf-Dh2eByny.js","assets/planen-CY1pA6Hk.js","assets/planen-CxzKYI0P.css","assets/push-CvX4IEBB.js","assets/rangliste-bn60q1wW.js","assets/reiter-SXHOxnv6.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BW5UaGEw.js","assets/statistik-ygc0N6NB.js","assets/suche-D7czq5p2.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BOun6Iqs.js","assets/taeglich-CXJgnxEW.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-C-SMtFhT.js","assets/uebersichten-CxrOfKc7.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-DzIa4F3G.css","assets/umzug-LkvaGPU0.js","assets/vision-AlqppYi8.css","assets/vision-Bhew8vzS.js","assets/wandergruppe-DxGYpJm6.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
