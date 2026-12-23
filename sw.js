const CACHE_NAME = "mystore-v1";
const ASSETS = [
    "./",
    "./index.html",
    "./categories.html",
    "./search.html",
    "./product.html",
    "./cart.html",
    "./orders.html",
    "./credit.html",
    "./profile.html",
    "./assets/css/theme.css",
    "./assets/css/pages.css",
    "./assets/js/data.js",
    "./assets/js/store.js",
    "./assets/js/app.js",
    "./manifest.json"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((res) => res || fetch(event.request))
    );
});
