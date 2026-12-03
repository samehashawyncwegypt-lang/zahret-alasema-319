const CACHE_NAME = 'zahret-alasema-319-pwa-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// توليد أيقونة PNG صالحة بأبعاد حقيقية (192x192 أو 512x512) باستخدام OffscreenCanvas عند الدعم
async function createGuaranteedPngResponse(size) {
  try {
    if (typeof OffscreenCanvas !== 'undefined') {
      const canvas = new OffscreenCanvas(size, size);
      const ctx = canvas.getContext('2d');
      const radius = Math.round(size * 0.22);

      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(size - radius, 0);
      ctx.quadraticCurveTo(size, 0, size, radius);
      ctx.lineTo(size, size - radius);
      ctx.quadraticCurveTo(size, size, size - radius, size);
      ctx.lineTo(radius, size);
      ctx.quadraticCurveTo(0, size, 0, size - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold ${Math.round(size * 0.28)}px sans-serif`;
      ctx.fillText('319', size / 2, size * 0.52);

      const blob = await canvas.convertToBlob({ type: 'image/png' });
      return new Response(blob, {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=86400'
        }
      });
    }
  } catch (e) {}

  try {
    const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const binary = atob(pngBase64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Response(bytes.buffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=86400'
      }
    });
  } catch (err) {
    return new Response('', {
      status: 200,
      headers: { 'Content-Type': 'image/png' }
    });
  }
}

self.addEventListener('message', (event) => {
  try {
    if (event && event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  } catch (err) {}
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k).catch(() => false))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  try {
    if (!event || !event.request || event.request.method !== 'GET') return;
    const url = new URL(event.request.url);

    // لا تتدخل أبداً في طلبات السحابة (JSONBin / Supabase) حتى تصل البيانات اللحظية بدون كاش قديم
    if (url.origin !== self.location.origin) {
      return;
    }

    if (url.pathname.endsWith('/icon-192.png') || url.searchParams.get('icon') === '192') {
      event.respondWith(createGuaranteedPngResponse(192));
      return;
    }

    if (url.pathname.endsWith('/icon-512.png') || url.searchParams.get('icon') === '512') {
      event.respondWith(createGuaranteedPngResponse(512));
      return;
    }

    if (event.request.mode === 'navigate') {
      event.respondWith(
        fetch(event.request)
          .then((response) => {
            if (response && response.ok) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
            }
            return response;
          })
          .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
      );
      return;
    }

    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && response.status === 200 && response.type === 'basic') {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  } catch (err) {}
});
