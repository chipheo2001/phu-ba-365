// Nhận thông báo mỗi sáng, cất lời nhắn vào máy và cho mở khi mất mạng.
importScripts("config.js", "so.js");
const VO = "vo-32"; // đổi bất kỳ tệp nào cũng phải tăng số này, không thì điện thoại giữ mãi bản cũ
const MEO = "meo"; // tên mèo người dùng đặt, để thông báo gọi đúng tên
const TEP = ["./", "style.css", "them.css", "anhbut.js", "but.js", "hopbut.js", "nhatky.js", "tietkiem.css", "tietkiem.js", "chung.js", "so.js", "vemeo.js", "domoi.js", "bosuutap.js", "quaxe.js", "meo.js", "dongtac.js", "manhinh.js", "canh.js", "quayxu.js", "tudo.js", "phong.js", "khoe.js", "qua.js", "phieu.js", "que.js", "giau.js", "uoc.js", "dangchup.js", "phukien.js", "dai4.js", "chat.js", "tiem.js", "yeucau.js", "quanho.js", "hopthu.js", "sinhnhat.js", "vang.js", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png",
  "fonts/baloo-2-latin-wght-normal.woff2", "fonts/baloo-2-vietnamese-wght-normal.woff2",
  "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VO).then((c) => c.addAll(TEP.map((t) => new Request(t, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const cu = (await caches.keys()).filter((ten) => ten.startsWith("vo-") && ten !== VO);
    for (const ten of cu) await caches.delete(ten);
    await self.clients.claim();
    // vừa thay bản cũ: trang đang mở tự nạp lại (không await, vì lần nạp đó phải đợi bước này xong)
    if (cu.some((ten) => ten.startsWith("vo-"))) for (const cua of await self.clients.matchAll({ type: "window" })) cua.navigate(cua.url).catch(() => {});
  })());
});

// App nằm sẵn trong máy nên mở là lên ngay, không đợi mạng. Có bản mới (đổi số VO) thì trình duyệt tự tải sw.js mới, cài xong nạp lại trang.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // máy gửi ở nơi khác: đi thẳng
  e.respondWith((async () => {
    const kho = await caches.open(VO), co = await kho.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true });
    if (co) return co;
    const moi = await fetch(e.request.url, { cache: "no-cache" }); // máy dọn mất bản lưu: lấy lại từ mạng
    if (moi.ok) kho.put(e.request, moi.clone());
    return moi;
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
const ngu = (ms, x) => new Promise((r) => setTimeout(r, ms, x));
// Báo máy gửi là đã nhận tờ nào và thông báo có hiện được không. Gói tin mang sẵn mã máy, vì ở đây iPhone không phải lúc nào cũng cho hỏi đăng ký.
async function baoNhan(thu, hien) {
  const kq = await Promise.race([hien.then(() => "có hiện", (loi) => `không hiện: ${loi?.name} ${loi?.message}`), ngu(2500, "chưa rõ")]);
  const dk = thu.may ? null : await Promise.race([self.registration.pushManager.getSubscription(), ngu(2000, null)]);
  await fetch(`${self.CAU_HINH.mayGui}/nhan`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ may: thu.may, endpoint: dk?.endpoint, ngay: thu.ngay, hien: kq }) });
}

// Gửi lại cùng một tờ: dọn cái cũ trước, vì iPhone không phải lúc nào cũng tự thay thông báo trùng nhãn
async function donTrung(ngay) {
  try { for (const cu of await self.registration.getNotifications()) if (cu.tag === ngay || cu.data?.ngay === ngay) cu.close(); } catch { /* máy không cho hỏi thì thôi */ }
}

// Mỗi việc chạy riêng: một việc bị treo thì các việc khác vẫn xong
self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    const thu = docTin(e), ten = await Promise.race([tenMeo(), ngu(600, "Mèo")]); // không đọc được tin thì vẫn phải hiện thông báo
    if (thu?.ngay) await Promise.race([donTrung(thu.ngay), ngu(600)]);
    const hien = self.registration.showNotification(thu?.tieuDe ? thu.tieuDe : thu?.bao ? `${ten} nhắn nè` : `${ten} có tờ mới nè!`, {
      body: thu?.bao ? thu.bao : thu?.dip ? `Hôm nay đặc biệt nha: ${thu.dip}.` : GOI[(thu?.so || 0) % GOI.length],
      icon: "icons/icon-192.png", lang: "vi",
      tag: thu?.ngay || thu?.the || (thu?.bao ? "bao" : "loi-nhan"), // cùng một ngày thì thay nhau, không hiện hai lần
      data: { ngay: thu?.ngay, mo: thu?.mo },
      navigate: new URL(thu?.mo ? `./?mo=${thu.mo}` : "./", self.registration.scope).href, // iOS đòi có địa chỉ này khi gói tin là kiểu tự hiện, thiếu là báo TypeError
    });
    if (!thu?.bao || thu.mo) self.navigator.setAppBadge?.(1).catch(() => {});
    const cat = async () => {
      if (thu?.ngay) await self.So.cat([thu]);
      for (const cua of await self.clients.matchAll({ type: "window" })) cua.postMessage(thu?.mo ? { mo: thu.mo } : "co-thu-moi");
    };
    await Promise.allSettled([hien, cat(), thu?.ngay ? baoNhan(thu, hien) : null]);
  })());
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const [cua] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const mo = e.notification.data?.mo;
    if (cua) { if (mo) cua.postMessage({ mo, bam: true }); return cua.focus(); }
    return self.clients.openWindow(mo ? `./?mo=${mo}` : "./");
  })());
});
