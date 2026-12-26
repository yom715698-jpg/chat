self.addEventListener('notificationclick', e => {
  e.notification.close();
  const group = e.notification.data.group;
  e.waitUntil(clients.matchAll({type:'window', includeUncontrolled:true}).then(list => {
    const app = list.find(c => c.url.includes('app2.html'));
    if (app) { app.postMessage({group}); return app.focus(); }
    return clients.openWindow('app2.html');
  }));
});
