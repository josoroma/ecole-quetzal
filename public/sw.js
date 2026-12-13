// Keeps the pages a pupil has already opened readable without a connection.
// Online, every page comes from the network, so a new version shows at once.
const CACHE = 'quetzal-v1'

const keep = (request, response) => {
  if (response.ok && response.type === 'basic') {
    const copy = response.clone()
    caches.open(CACHE).then((cache) => cache.put(request, copy))
  }
  return response
}

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Build files carry a hash in their name and never change: cache first.
  if (url.pathname.includes('/_next/static/')) {
    event.respondWith(
      caches
        .match(request)
        .then(
          (hit) =>
            hit ?? fetch(request).then((response) => keep(request, response)),
        ),
    )
    return
  }

  // Pages and data: the network when there is one, the last copy otherwise.
  event.respondWith(
    fetch(request)
      .then((response) => keep(request, response))
      .catch(() =>
        caches.match(request).then((hit) => hit ?? Response.error()),
      ),
  )
})
