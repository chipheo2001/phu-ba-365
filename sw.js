// Nhận thông báo mỗi sáng, cất lời nhắn vào máy và cho mở khi mất mạng.
importScripts("config.js");
const VO = "vo-3"; // tăng số này mỗi khi đổi giao diện
const THU = "thu";
const TEP = ["./", "style.css", "meo.js", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png",
  "fonts/baloo-2-latin-wght-normal.woff2", "fonts/baloo-2-vietnamese-wght-normal.woff2",
  "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VO).then((c) => c.addAll(TEP)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const ten of await caches.keys()) if (ten !== VO && ten !== THU) await caches.delete(ten);
    await self.clients.claim();
  })());
});

// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const moi = await fetch(e.request);
      if (moi.ok) (await caches.open(VO)).put(e.request, moi.clone());
      return moi;
    } catch (loi) {
      const cu = await caches.match(e.request, { ignoreSearch: true });
      if (cu) return cu;
      if (e.request.mode === "navigate") return caches.match("./");
      throw loi;
    }
  })());
});

async function catThu(thu) {
  const kho = await caches.open(THU);
  const khoa = new URL(`thu/${thu.ngay}.json`, self.registration.scope).href;
  await kho.put(khoa, new Response(JSON.stringify(thu), { headers: { "Content-Type": "application/json" } }));
}

self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    let thu = null;
    try { thu = e.data.json(); } catch { /* gói tin hỏng: vẫn phải hiện thông báo */ }
    const hien = self.registration.showNotification(thu?.so ? `Ngày ${thu.so}/365` : self.CAU_HINH.ten, {
      body: thu?.cau || "Có lời nhắn mới, mở ra xem nhé.",
      icon: "icons/icon-192.png",
      tag: thu?.ngay || "loi-nhan", // cùng một ngày thì thay nhau, không hiện hai lần
      data: { ngay: thu?.ngay },
    });
    const viec = [hien];
    if (thu?.ngay) viec.push(catThu(thu));
    if (self.navigator.setAppBadge) viec.push(self.navigator.setAppBadge(1).catch(() => {}));
    await Promise.all(viec);
    for (const cua of await self.clients.matchAll({ type: "window" })) cua.postMessage("co-thu-moi");
  })());
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const [cua] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (cua) return cua.focus();
    return self.clients.openWindow("./");
  })());
});
