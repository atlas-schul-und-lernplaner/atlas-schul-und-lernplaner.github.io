// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d749eeb07a52
const VERSION = "atlas-d749eeb07a52";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-Bncyb3lt.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-fPdWEDNu.js","assets/aussehen-C_dnnYC8.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-CEphNE8o.js","assets/bewegung-seite-BCLfd19z.js","assets/bilddatei-CFWLbAsx.js","assets/chat-BCBqPaZu.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BtX-I_l8.js","assets/dauer-B2njCoAh.js","assets/effekte-B5sOW9v6.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-D9eZCcTY.js","assets/faecher-BOrrZph5.js","assets/freunde-BWjHMo1s.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-uvh-p_y6.js","assets/gipfel-BD3PA6b8.js","assets/gipfel-OxeVPokr.css","assets/heute-Qbv7fNrK.js","assets/heute-extras-1yuNLKou.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-Db1WwfTU.css","assets/index-Dopz4gHA.js","assets/karteikarten-vY93LD4n.js","assets/leer-C6l7xYaX.css","assets/leer-D_Pw4fKK.js","assets/lernen-CFOxr19o.js","assets/lernen-DjwNVlwU.css","assets/lerntag-BnFlJvQP.js","assets/lernzettel-b4VOQxf6.js","assets/mehr-B9fE6WVF.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor--b1ZIIMV.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DKBEmtaf.js","assets/minime-DOQZOrlf.js","assets/mitschrift-buchdialog-DouQpChu.js","assets/mitschrift-editor-Bd-66vdB.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BCtWahvf.js","assets/mitschrift-spur-DgR4BzNa.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-DiEdB3lw.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-DATlekxW.js","assets/push-CJcWRpyx.js","assets/rangliste-Tru7GvXA.js","assets/reiter-7F6rp4_w.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-Dpf-SdSA.js","assets/statistik-Du7_bHPn.js","assets/suche-CWNcCBfm.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BDm9M7nV.js","assets/taeglich-C0gaMdt6.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-D6jVpMDA.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DZeR32P5.js","assets/umzug-CkBq1n5R.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-BnywO_IP.js","assets/wandergruppe-Cezy5yZl.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
