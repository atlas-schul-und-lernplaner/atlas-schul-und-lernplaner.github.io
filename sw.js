// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-06a2450e6fbb
const VERSION = "atlas-06a2450e6fbb";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DEdJetjc.js","assets/ausschnitt-CmE-Oqap.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-B-OEGgNB.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BBtks_P7.js","assets/bewegung-seite-B-RA7ooA.js","assets/bilddatei-CFWLbAsx.js","assets/chat-9k4nFZCC.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-idJ0mB1u.js","assets/dauer-B2njCoAh.js","assets/effekte-C3KsPB3C.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-D5Id28Jx.js","assets/erinnerungen-Dd6ns5lk.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-Dsb3p3Y9.js","assets/gemeinsam-ClA-Q_9o.js","assets/gipfel-BAt4Ik_M.css","assets/gipfel-DtPQq_Ph.js","assets/heute-DJAdgq2J.js","assets/heute-extras-CIdJh5Db.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CP9n-KV2.css","assets/index-JCEX7A-i.js","assets/karteikarten-CiXS01IN.js","assets/leer-C6l7xYaX.css","assets/leer-DA0h9wyD.js","assets/lernen-BheSyMtz.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CLcef6ke.js","assets/lernzettel-RVKMiuxW.js","assets/mehr-Bz-g4rlO.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Dn2UwEBa.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DSsRvnt9.js","assets/minime-CiWz50fe.js","assets/mitschrift-buchdialog-CeMXj7vE.js","assets/mitschrift-editor-B2cLx4Aq.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-swHjoA__.js","assets/mitschrift-spur-DyifP0pF.js","assets/mitschriften-BvVPf8r0.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-Dh2eByny.js","assets/planen-BBqMD9Vt.js","assets/planen-Cq30A9ij.css","assets/push-BHhuwMMW.js","assets/rangliste-C_oyiNyN.js","assets/reiter-hysyizuw.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DDyr5cg2.js","assets/statistik-DIMfXOOq.js","assets/suche-mOXE7RDW.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BI0-tctl.js","assets/taeglich-CZ8aL1pH.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-K87ChUD0.js","assets/uebersichten-BDqpxVPV.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-C7mvQqj9.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BW11o4_K.js","assets/wandergruppe-BIEh4Rc9.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
// Seit 16.12.2026 auch Erinnerungen an Aufgaben (Ziel „heute“), vom Gerät selbst verschlüsselt.
const ZIELE = ['chat', 'freunde', 'arena', 'rangliste', 'schach', 'heute'];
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
    return self.clients.openWindow(ziel === 'heute' ? './#heute' : ZIELE.includes(ziel) ? './#gemeinsam' : './');
  }));
});
