const CACHE_NAME = "life-mini-app-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/maps/china-provinces.js",
  "./assets/emperor-avatar.png",
  "./assets/emperor-states/morning-court.png",
  "./assets/emperor-states/day-review.png",
  "./assets/emperor-states/evening-dining.png",
  "./assets/emperor-states/night-sleepy.png",
  "./assets/ui/cloud.png",
  "./assets/ui/jade-seal.png",
  "./assets/ui/lantern.png",
  "./assets/ui/waist-token.png",
  "./assets/foods/soy_milk_youtiao.png",
  "./assets/foods/rice_noodles.png",
  "./assets/foods/congee.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
