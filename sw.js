// Nhận thông báo mỗi sáng, cất lời nhắn vào máy và cho mở khi mất mạng.
importScripts("config.js");
const VO = "vo-10"; // tăng số này mỗi khi đổi giao diện
const THU = "thu";
const MEO = "meo"; // tên mèo người dùng đặt, để thông báo gọi đúng tên
const KEM = "kem"; // thư, quà, phiếu cào, quẻ, lời nhắn giấu đến kèm tờ lịch
const TEP = ["./", "style.css", "vemeo.js", "meo.js", "tudo.js", "phong.js", "qua.js", "phieu.js", "que.js", "giau.js", "uoc.js", "dai4.js", "tiem.js", "hopthu.js", "sinhnhat.js", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png",
  "fonts/baloo-2-latin-wght-normal.woff2", "fonts/baloo-2-vietnamese-wght-normal.woff2",
  "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VO).then((c) => c.addAll(TEP)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const ten of await caches.keys()) if (![VO, THU, MEO, KEM].includes(ten)) await caches.delete(ten);
    await self.clients.claim();
  })());
});

// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // máy gửi ở nơi khác: đi thẳng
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

async function catThu({ kem, ...thu }) {
  const doKem = await caches.open(KEM);
  for (const [loai, mon] of Object.entries(kem || {})) if (mon?.id) await doKem.put(new URL(`kem/${loai}/${mon.id}.json`, self.registration.scope).href, new Response(JSON.stringify(mon)));
  const kho = await caches.open(THU);
  const khoa = new URL(`thu/${thu.ngay}.json`, self.registration.scope).href;
  await kho.put(khoa, new Response(JSON.stringify(thu), { headers: { "Content-Type": "application/json" } }));
}

// Thông báo chỉ gọi vào xem, không lộ câu: câu nằm trên tờ lịch, bóc ra mới thấy
const GOI = [
  "Kéo một cái là biết hôm nay có gì.",
  "Dậy chưa? Vào bóc lịch với mèo đi.",
  "Có lời nhắn đang đợi bạn đó.",
  "Mèo giữ hộ từ sáng, chưa cho ai xem đâu.",
  "Bóc nhanh kẻo mèo cào mất.",
  "Vào xoa đầu mèo rồi bóc lịch nha.",
  "Hôm nay có câu này hay lắm.",
  "Meo~ Mở ra coi thử đi.",
  "Uống miếng nước rồi vào bóc lịch nè.",
  "Mèo ngồi canh tờ lịch nãy giờ.",
  "Có người gửi bạn mấy chữ nè.",
];
async function tenMeo() {
  try { return await (await (await caches.open(MEO)).match("ten"))?.text() || "Mèo"; } catch { return "Mèo"; }
}

self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    let thu = null;
    try { thu = e.data.json(); } catch { /* gói tin hỏng: vẫn phải hiện thông báo */ }
    const hien = self.registration.showNotification(thu?.bao ? `${await tenMeo()} nhắn nè` : `${await tenMeo()} có tờ mới nè!`, {
      body: thu?.bao ? thu.bao : thu?.dip ? `Hôm nay đặc biệt nha: ${thu.dip}.` : GOI[(thu?.so || 0) % GOI.length],
      icon: "icons/icon-192.png",
      tag: thu?.ngay || (thu?.bao ? "bao" : "loi-nhan"), // cùng một ngày thì thay nhau, không hiện hai lần
      data: { ngay: thu?.ngay },
    });
    const viec = [hien];
    if (thu?.ngay) viec.push(catThu(thu));
    if (self.navigator.setAppBadge && !thu?.bao) viec.push(self.navigator.setAppBadge(1).catch(() => {}));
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
