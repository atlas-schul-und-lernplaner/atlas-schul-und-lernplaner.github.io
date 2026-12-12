// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-656c840def6f
const VERSION = "atlas-656c840def6f";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BhB4tOZy.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-BvEw1l0B.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BddQfVE7.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-CG-MlUO8.js","assets/bewegung-seite-DGfDke8x.js","assets/bilddatei-CFWLbAsx.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/chat-vgNxs-8W.js","assets/codes-DF7-QtEf.js","assets/dauer-B2njCoAh.js","assets/effekte-BhYayYKF.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-DoHJZbtJ.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-mZIr3vPH.js","assets/gemeinsam-ChWSLL9M.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-DaeSZpN0.js","assets/heute-extras-BEIFjI3s.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-D5gU-rNM.js","assets/index-DWzfkAoO.css","assets/karteikarten-KT5_CgFS.js","assets/leer-C6l7xYaX.css","assets/leer-lfu_GqpS.js","assets/lernen-D78lsIFe.js","assets/lernen-DjwNVlwU.css","assets/lerntag-D_3HbROt.js","assets/lernzettel-BqIi7jsO.js","assets/mehr-CHhJMC7f.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Cp3dBMh9.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DV-mwneG.js","assets/minime-DVay1KyQ.js","assets/mitschrift-buchdialog-CKnxbKmo.js","assets/mitschrift-editor-C0Ll0AEa.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-XO2csAJa.js","assets/mitschrift-spur-BjFFL_po.js","assets/mitschriften-B4yGNRm4.css","assets/mitschriften-CgIKK821.js","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-sL7gFw6k.js","assets/push-D-JIYdgC.js","assets/rangliste-DGWhu06d.js","assets/reiter-CEcJYb7j.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BPr9NYKz.js","assets/schach-BQyO5rf4.css","assets/statistik-DQsJDGb3.js","assets/suche-1zVJCsEk.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BCcm8jw5.js","assets/taeglich-Dbbss20z.js","assets/tagebuch-B-Fxh9pj.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/uebersichten-BKOIQ6Tv.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-BGRu_iJ5.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-DDiIbEZ1.js","assets/wandergruppe-DAg5JrHz.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
