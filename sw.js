self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: "LEVEL UP",
      body: event.data ? event.data.text() : "لديك إشعار جديد"
    };
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "LEVEL UP", {
      body: data.body || "لديك إشعار جديد",
      icon: "/level-up-admin/assets/level-up-icon-192.png",
      badge: "/level-up-admin/assets/level-up-icon-192.png",
      tag: data.tag || "levelup-admin",
      data: { url: "/level-up-admin/" },
      vibrate: [200, 100, 200]
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const target = new URL("/level-up-admin/", self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clients => {
      for (const client of clients) {
        if (client.url.startsWith(target)) {
          return client.focus();
        }
      }

      return self.clients.openWindow(target);
    })
  );
});
