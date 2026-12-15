// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-43796400cff6
const VERSION = "atlas-43796400cff6";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-5YOGfti3.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DlX7m3J1.js","assets/aussehen-C9ztio5p.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-iWim0IPy.js","assets/bewegung-seite-CpYphkwk.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DvfSNuyU.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-bVv1YvJH.js","assets/dauer-B2njCoAh.js","assets/effekte-BBdtPLmS.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-49oaLh6C.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DKHJtF80.js","assets/gemeinsam-D-4RQhtc.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-97lSyTgJ.js","assets/heute-extras-CON9TBLh.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CMIjX_1K.css","assets/index-OCqshla3.js","assets/karteikarten-Ct5T117y.js","assets/leer-C6l7xYaX.css","assets/leer-CKZVnx3e.js","assets/lernen-DRqSnrQz.js","assets/lernen-DjwNVlwU.css","assets/lerntag-DAAJN_vX.js","assets/lernzettel-BoldRwuy.js","assets/mehr-CqEJJOlX.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-B7co5u_V.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-arcZVF1i.js","assets/minime-DJWs00rT.js","assets/mitschrift-buchdialog-CU5tp7Z4.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DlsuWPSY.js","assets/mitschrift-mappe-BnAi6-2F.js","assets/mitschrift-spur-DsS2ca4J.js","assets/mitschriften-Cjn2eF1g.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-Dh2eByny.js","assets/planen-COnqAR4E.js","assets/planen-Cq30A9ij.css","assets/push-C4SuUb6h.js","assets/rangliste-DAUHjsgv.js","assets/reiter-BN4bdvtj.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DCCERF2_.js","assets/statistik-DwHAWMlc.js","assets/suche-DATWGghT.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BuZ8qSsO.js","assets/taeglich-DHJEheni.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Cesb_cdq.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-whzplAOU.js","assets/umzug-DzIa4F3G.css","assets/umzug-McHkmn4K.js","assets/vision-AlqppYi8.css","assets/vision-ZXCfd8Nl.js","assets/wandergruppe-eWyGVCjF.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
