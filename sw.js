// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d4e0e3fafa59
const VERSION = "atlas-d4e0e3fafa59";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CB-7WVE2.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-c33tcIpD.js","assets/aussehen-CbZL0D89.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-DC9bc2E5.js","assets/bewegung-seite-BzzzlnV5.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D1YU_usD.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-csLMyjns.js","assets/dauer-B2njCoAh.js","assets/effekte-DQyzd0M3.js","assets/effekte-RQs9kxD_.css","assets/einfuehrung-CaRxN5N5.js","assets/faecher-BOrrZph5.js","assets/freunde-B1HCnd6q.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-BE6fMr-n.js","assets/gipfel-Ctsk9gr4.js","assets/gipfel-DD2KPEbf.css","assets/heute-B2rbpZ4B.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-lwIXdJTm.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-Dw4dhYVP.js","assets/index-oaaEDnSd.css","assets/karteikarten-Cy7_NGCA.js","assets/leer-C6l7xYaX.css","assets/leer-zqK_pO_u.js","assets/lernen-DN9uh7pc.js","assets/lernen-DjwNVlwU.css","assets/lerntag-DGI_37gA.js","assets/lernzettel-Btr4uXMg.js","assets/mehr-3Re8Jq9b.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-pZpUW8Br.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DU8jIvnk.js","assets/minime-DqLh5-R4.js","assets/mitschrift-buchdialog-Bs1-Vz6z.js","assets/mitschrift-editor-CFnOpx2U.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BSzXKNP_.js","assets/mitschrift-spur-B_ZRYv6H.js","assets/mitschriften--J2Da2eQ.js","assets/mitschriften-B4yGNRm4.css","assets/pdf-Dh2eByny.js","assets/planen-CxzKYI0P.css","assets/planen-Dj5e5qH4.js","assets/push-9u_FsD7p.js","assets/rangliste-CUYTPbh2.js","assets/reiter-CRZlV9wR.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DtFlSAvX.js","assets/statistik-C1MM0rYa.js","assets/suche-UMtjW9IM.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DNx1zj6B.js","assets/taeglich-DgvyvOkM.js","assets/tagebuch-B7jOkjPY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CUVR_9s-.js","assets/uebersichten-BGNxyDkB.js","assets/uebersichten-D-DgyTQr.css","assets/umzug-CnNJZjzF.js","assets/umzug-DzIa4F3G.css","assets/vision-AlqppYi8.css","assets/vision-DO_IAkmK.js","assets/wandergruppe-DPFcwgti.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
