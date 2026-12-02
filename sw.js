const CACHE_NAME = 'zahret-alasema-319-pwa-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './zahret_alasema_319.html',
  './manifest.json'
];

// توليد أيقونة PNG حقيقية داخل Service Worker لتلبية شرط Chrome للتثبيت (192x192 و 512x512)
async function generatePngIconResponse(size) {
  if (typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext('2d');
    const r = Math.round(size * 0.22);

    ctx.fillStyle = '#059669';
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(size - r, 0);
    ctx.quadraticCurveTo(size, 0, size, r);
    ctx.lineTo(size, size - r);
    ctx.quadraticCurveTo(size, size, size - r, size);
    ctx.lineTo(r, size);
    ctx.quadraticCurveTo(0, size, 0, size - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    const bw = Math.round(size * 0.36);
    const bh = Math.round(size * 0.44);
    const bx = Math.round((size - bw) / 2);
    const by = Math.round(size * 0.16);
    ctx.fillRect(bx, by, bw, bh);

    ctx.fillStyle = '#059669';
    const cols = 3;
    const rows = 4;
    const padX = Math.round(bw * 0.16);
    const padY = Math.round(bh * 0.12);
    const winW = Math.round((bw - padX * 4) / cols);
    const winH = Math.round((bh - padY * 5) / rows);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        ctx.fillRect(
          bx + padX + col * (winW + padX),
          by + padY + row * (winH + padY),
          winW,
          winH
        );
      }
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(size * 0.18)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('319', size / 2, size * 0.78);

    const blob = await canvas.convertToBlob({ type: 'image/png' });
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000'
      }
    });
  }

  const fallbackBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const binary = atob(fallbackBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Response(bytes.buffer, {
    status: 200,
    headers: { 'Content-Type': 'image/png' }
  });
}

self.addEventListener('message', (event) => {
  if (event && event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  if (url.pathname.endsWith('/icon-192.png') || url.searchParams.get('icon') === '192') {
    event.respondWith(generatePngIconResponse(192));
    return;
  }

  if (url.pathname.endsWith('/icon-512.png') || url.searchParams.get('icon') === '512') {
    event.respondWith(generatePngIconResponse(512));
    return;
  }

  if (url.hostname.includes('jsonbin.io') || url.hostname.includes('supabase.co')) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html') || caches.match('./zahret_alasema_319.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});