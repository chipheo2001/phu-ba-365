// Nhận thông báo mỗi sáng, cất lời nhắn vào máy và cho mở khi mất mạng.
importScripts("config.js", "cat.js");
const VO = "vo-21"; // tăng số này mỗi khi đổi giao diện
const THU = "thu";
const MEO = "meo"; // tên mèo người dùng đặt, để thông báo gọi đúng tên
const KEM = "kem"; // thư, quà, phiếu cào, quẻ, lời nhắn giấu đến kèm tờ lịch
const TEP = ["./", "style.css", "chung.js", "cat.js", "vemeo.js", "meo.js", "dongtac.js", "tudo.js", "phong.js", "khoe.js", "qua.js", "phieu.js", "que.js", "giau.js", "uoc.js", "dangchup.js", "phukien.js", "dai4.js", "chat.js", "tiem.js", "hopthu.js", "sinhnhat.js", "vang.js", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png",
  "fonts/baloo-2-latin-wght-normal.woff2", "fonts/baloo-2-vietnamese-wght-normal.woff2",
  "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VO).then((c) => c.addAll(TEP.map((t) => new Request(t, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const cu = (await caches.keys()).filter((ten) => ![VO, THU, MEO, KEM].includes(ten));
    for (const ten of cu) await caches.delete(ten);
    await self.clients.claim();
    // vừa thay bản cũ: trang đang mở tự nạp lại (không await, vì lần nạp đó phải đợi bước này xong)
    if (cu.some((ten) => ten.startsWith("vo-"))) for (const cua of await self.clients.matchAll({ type: "window" })) cua.navigate(cua.url).catch(() => {});
  })());
});

// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // máy gửi ở nơi khác: đi thẳng
  e.respondWith((async () => {
    try {
      // GitHub Pages cho trình duyệt giữ tệp 10 phút; luôn hỏi lại để không lẫn bản cũ với bản mới
      const moi = await fetch(e.request.url, { cache: "no-cache" });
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

// iOS 18.4 trở lên đọc sẵn thông báo trong gói (e.notification) và tự hiện nếu đoạn dưới đây không chạy được.
// Máy khác nhận nguyên gói qua e.data. Tờ lịch luôn nằm trong notification.data.
function docTin(e) {
  try {
    const goi = e.notification ? { notification: e.notification } : e.data.json();
    return (goi.notification ? goi.notification.data : goi) ?? null; // gói kiểu cũ để thẳng tờ lịch ở ngoài
  } catch { return null; }
}
// Báo máy gửi là đã nhận, để máy gửi khỏi gửi lại
async function baoNhan(ngay, hien) {
  const dk = await self.registration.pushManager.getSubscription();
  if (dk) await fetch(`${self.CAU_HINH.mayGui}/nhan`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: dk.endpoint, ngay, hien }) });
}

self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    const thu = docTin(e); // không đọc được thì vẫn phải hiện thông báo
    const hien = self.registration.showNotification(thu?.bao ? `${await tenMeo()} nhắn nè` : `${await tenMeo()} có tờ mới nè!`, {
      body: thu?.bao ? thu.bao : thu?.dip ? `Hôm nay đặc biệt nha: ${thu.dip}.` : GOI[(thu?.so || 0) % GOI.length],
      icon: "icons/icon-192.png", lang: "vi",
      tag: thu?.ngay || (thu?.bao ? "bao" : "loi-nhan"), // cùng một ngày thì thay nhau, không hiện hai lần
      data: { ngay: thu?.ngay },
    });
    const viec = [hien];
    if (thu?.ngay) viec.push(self.catTo(thu));
    if (self.navigator.setAppBadge && !thu?.bao) viec.push(self.navigator.setAppBadge(1).catch(() => {}));
    const [kq] = await Promise.allSettled(viec);
    for (const cua of await self.clients.matchAll({ type: "window" })) cua.postMessage("co-thu-moi");
    if (thu?.ngay) await baoNhan(thu.ngay, kq.status === "fulfilled").catch(() => {});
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
