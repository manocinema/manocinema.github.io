/* MANO CINEMA — الموقع يفتح ويتصفح من غير نت، والأفلام بس محتاجة نت.
   الصفحة والكتالوج: نت الأول بمهلة قصيرة ثم الكاش (تحديث تلقائي مع كل نشر،
   ومن غير ما النت الضعيف يعلّق الفتح). الصور والبوسترات والترجمة: كاش الأول
   وتحديث في الخلفية. غيّر رقم النسخة مع كل نشر كبير. */
const VERSION = "mano-cinema-v7-20261220-10";
const CORE = ["/", "/index.html", "/assets/catalog-first.js", "/assets/app.css", "/manifest.json", "/assets/intro-data-m.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(req, res) {
  if (res && res.ok) {
    const copy = res.clone();
    caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
  }
  return res;
}
function networkFirst(req, fallbackUrl) {
  const net = fetch(req).then((res) => put(req, res));
  const timeout = new Promise((_, reject) => setTimeout(reject, 3000));
  return Promise.race([net, timeout]).catch(() =>
    caches.match(req, { ignoreSearch: true })
      .then((hit) => hit || (fallbackUrl ? caches.match(fallbackUrl) : undefined))
      .then((hit) => hit || net)
  );
}
function cacheFirst(req, e) {
  return caches.match(req).then((hit) => {
    const refresh = fetch(req).then((res) => put(req, res)).catch(() => hit);
    if (hit) { e.waitUntil(refresh.catch(() => {})); return hit; }
    return refresh;
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.get("range")) return; // الأفلام من النت على طول
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) {
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(req, e));
    return; // يوتيوب والأرشيف والـAPI: نت بس
  }
  if (req.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith("/index.html")) {
    e.respondWith(networkFirst(req, "/index.html"));
  } else if (url.pathname.endsWith("/assets/catalog.js") || url.pathname.endsWith("/assets/catalog-first.js") || url.pathname.endsWith("/assets/catalog-rest.js") || url.pathname.endsWith("/assets/overviews.js") || url.pathname.endsWith("/assets/app.css") || url.pathname.endsWith("/assets/v.txt") || url.pathname.endsWith("/manifest.json")) {
    e.respondWith(networkFirst(req));
  } else if (url.pathname.endsWith(".apk")) {
    return;
  } else {
    e.respondWith(cacheFirst(req, e));
  }
});
