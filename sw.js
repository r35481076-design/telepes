// Ничего не кэшируем, чтобы приложение всегда открывалось в свежей версии.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => self.clients.claim())
));
// нажатие на уведомление открывает приложение
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => list[0] ? list[0].focus() : clients.openWindow('./')));
});
