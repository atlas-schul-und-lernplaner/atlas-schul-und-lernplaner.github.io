// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-aeb0a19e4e71
const VERSION = "atlas-aeb0a19e4e71";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-Beqqgo2G.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-CE5fgKju.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DuYWUvyn.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-YzZ9rqGU.js","assets/bewegung-seite-CQC9mqkp.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CA5j_FTe.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-ByA6xLpC.js","assets/dauer-B2njCoAh.js","assets/effekte-BV8ylB2q.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-C5vEEjZr.js","assets/faecher-BOrrZph5.js","assets/freunde-CZGWbN8g.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-DvgWzJqR.js","assets/gipfel-DnwfFsK3.css","assets/gipfel-DqZB7bpQ.js","assets/heute-C02JnGgD.js","assets/heute-extras-BnoVAhjs.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-Db1WwfTU.css","assets/index-DwTDq9EL.js","assets/karteikarten-CWTaJ9sI.js","assets/leer-C6l7xYaX.css","assets/leer-Ct9owsn2.js","assets/lernen-BuJrdpaS.js","assets/lernen-DjwNVlwU.css","assets/lerntag-B0AaDmGj.js","assets/lernzettel-D5CNkKjk.js","assets/mehr-D_NBDPRn.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BbzHhWGy.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DN70yor8.js","assets/minime-CDhF4hlA.js","assets/mitschrift-buchdialog-BpsfK59m.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CgMjXCIu.js","assets/mitschrift-mappe-BNEgmKRN.js","assets/mitschrift-spur-Cw1TR2VI.js","assets/mitschriften--eRjwk45.js","assets/mitschriften-B4yGNRm4.css","assets/pdf-Dh2eByny.js","assets/planen-C-_a334g.js","assets/planen-CxzKYI0P.css","assets/push-DDT2N-U6.js","assets/rangliste-ylZQLdUS.js","assets/reiter-D7oaWto9.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CIdh-WBE.js","assets/statistik-Dj-qgjk7.js","assets/suche-mH-dTriH.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DJt39Pkd.js","assets/taeglich-wKzUwO8t.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DkGwPYGq.js","assets/uebersichten-BcBK21Nk.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-CAl7o20p.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BiFBVZM7.js","assets/wandergruppe-C5qv3gvQ.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
