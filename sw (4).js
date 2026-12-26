self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const app = list.find(c => c.url.includes('app2.html'));
    if (!app) return clients.openWindow('app2.html');
    app.postMessage({ group: e.notification.data.group });
    return app.focus();
  }));
});
