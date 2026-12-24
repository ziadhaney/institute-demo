/* Service worker: network-first for the site's pages and scripts.
   بيجيب النسخة الجديدة من الشبكة الأول، ولو مفيش نت يرجّع آخر نسخة من الكاش.
   كل بناء جديد بيمسح كاش النسخ القديمة. */
var BUILD = "20261225-5";
var CACHE = "institute-" + BUILD;

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isFreshTarget(req, url) {
  if (req.mode === "navigate") return true;
  var p = url.pathname;
  return /\.(html|js|json)$/i.test(p) || p.endsWith("/");
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!isFreshTarget(req, url)) return;

  event.respondWith(
    fetch(req, { cache: "no-store" }).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || new Response("offline", { status: 503, headers: { "Content-Type": "text/plain" } });
      });
    })
  );
});
