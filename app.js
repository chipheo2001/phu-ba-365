"use strict";
const { khoaCongKhai, ngayDau, ten } = self.CAU_HINH;
const $ = (id) => document.getElementById(id);
const lich = $("lich"), chong = $("chong"), duoi = $("duoi");
const THU = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const THANG = ["Một", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười Một", "Mười Hai"];

// ---------- tiện ích ----------
const nho = {
  lay(k) { try { return localStorage.getItem(k); } catch { return null; } },
  ghi(k, v) { try { localStorage.setItem(k, v); } catch { /* chế độ riêng tư */ } },
};
const ngayCua = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
function the(ten, lop, chu) {
  const e = document.createElement(ten);
  if (lop) e.className = lop;
  if (chu != null) e.textContent = chu;
  return e;
}
function nut(chu, viec, lop) {
  const b = the("button", lop, chu);
  b.type = "button";
  b.onclick = viec;
  return b;
}

// ---------- đang mở ở đâu ----------
const ua = navigator.userAgent;
const laIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const laApp = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const trongAppKhac = /Zalo|FBAN|FBAV|Messenger|Instagram|Line\/|TikTok|musical_ly/i.test(ua);

// ---------- các tờ lịch ----------
function toBia() {
  const to = the("article", "to bia");
  const con = Math.round((ngayCua(ngayDau) - new Date(new Date().setHours(0, 0, 0, 0))) / 86400000);
  if (con > 0) {
    to.append(the("p", "thu-ngay", "Tờ đầu tiên còn"), the("p", "so", String(con)), the("p", "thang", "ngày nữa"));
    const d = ngayCua(ngayDau);
    to.append(the("p", "", `8 giờ sáng ${THU[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1} mèo sẽ gọi.`));
  } else {
    to.append(the("h1", "", ten), the("p", "", "Mỗi sáng 8 giờ có một tờ lịch mới."));
  }
  return to;
}

function toNgay(thu) {
  const d = ngayCua(thu.ngay);
  const to = the("article", "to" + (thu.do ? " do" : ""));
  to.append(the("p", "thu-ngay", THU[d.getDay()]), the("p", "so", String(d.getDate())),
    the("p", "thang", `Tháng ${THANG[d.getMonth()]} ${d.getFullYear()}`));
  if (thu.dip) to.append(the("p", "dip", thu.dip));
  to.append(the("p", "cau", thu.cau));
  if (thu.am) to.append(the("p", "am", thu.am));
  return to;
}

async function docThu() {
  if (!("caches" in window)) return [];
  const kho = await caches.open("thu");
  const ds = await Promise.all((await kho.keys()).map(async (k) => (await kho.match(k)).json()));
  return ds.sort((a, b) => (a.ngay < b.ngay ? -1 : 1));
}

// ---------- bóc lịch ----------
function choBoc(to, xong) {
  let y0 = null, da = false;
  to.classList.add("tren");
  to.tabIndex = 0;
  to.setAttribute("role", "button");
  to.setAttribute("aria-label", "Bóc tờ lịch");
  const boc = () => {
    if (da) return;
    da = true;
    to.classList.add("roi");
    Meo.goi(false);
    Meo.thuong();
    setTimeout(() => { to.remove(); xong(); }, 780);
  };
  to.onpointerdown = (e) => { y0 = e.clientY; try { to.setPointerCapture(e.pointerId); } catch { /* kệ */ } };
  to.onpointermove = (e) => {
    if (y0 === null || da) return;
    const keo = Math.max(0, e.clientY - y0);
    to.classList.add("keo");
    to.style.transform = `translateY(${keo * 0.5}px) rotate(${Math.min(keo / 22, 8)}deg)`;
  };
  to.onpointerup = (e) => {
    if (y0 === null) return;
    const keo = e.clientY - y0;
    y0 = null;
    if (keo > 50 || Math.abs(keo) < 8) boc(); // kéo xuống hoặc chạm
    else { to.style.transform = ""; to.classList.remove("keo"); }
  };
  to.onpointercancel = () => { y0 = null; if (!da) { to.style.transform = ""; to.classList.remove("keo"); } };
  to.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); boc(); } };
}

async function manLich() {
  lich.classList.remove("gon");
  Meo.goi(false);
  const ds = await docThu();
  navigator.clearAppBadge?.().catch(() => {});
  if (!ds.length) {
    chong.replaceChildren(toBia());
    duoi.replaceChildren(nut("Gửi lại mã", manGuiMa, "nhe"));
    return;
  }
  const cuoi = ds.length - 1;
  const xem = (i) => {
    chong.replaceChildren(toNgay(ds[i]));
    const hang = the("div", "lat");
    const truoc = nut("Tờ trước", () => xem(i - 1)), sau = nut("Tờ sau", () => xem(i + 1));
    truoc.disabled = i === 0;
    sau.disabled = i === cuoi;
    hang.append(truoc, sau);
    duoi.replaceChildren(hang, nut("Gửi lại mã", manGuiMa, "nhe"));
  };
  if (nho.lay("da-boc") === ds[cuoi].ngay) return xem(cuoi);
  // Có tờ mới: tờ cũ nằm trên, bóc ra mới thấy
  const tren = cuoi > 0 ? toNgay(ds[cuoi - 1]) : toBia();
  const moi = toNgay(ds[cuoi]);
  moi.setAttribute("aria-hidden", "true");
  chong.replaceChildren(moi, tren);
  duoi.replaceChildren(the("p", "", "Kéo tờ lịch xuống để bóc."));
  Meo.goi(true);
  choBoc(tren, () => { nho.ghi("da-boc", ds[cuoi].ngay); xem(cuoi); chong.firstChild.classList.add("hien"); });
}

// ---------- hướng dẫn thêm vào màn hình chính ----------
const HINH = {
  chiaSe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5 12 3l4 3.5M8 10H5.5v11h13V10H16"/></svg>',
  them: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
};
function danhSach(...buoc) {
  const ol = the("ol");
  for (const html of buoc) { const li = the("li"), s = the("span"); s.innerHTML = html; li.append(s); ol.append(li); }
  return ol;
}
function bia(tieuDe, chu) {
  const to = the("article", "to bia");
  to.append(the("h1", "", tieuDe), the("p", "", chu));
  lich.classList.add("gon");
  Meo.goi(false);
  chong.replaceChildren(to);
}

function manMoSafari() {
  bia(ten, "Trang này cần mở bằng Safari.");
  const chep = nut("Sao chép link", async () => {
    try { await navigator.clipboard.writeText(location.href); chep.textContent = "Đã sao chép"; }
    catch { chep.replaceWith(the("p", "", location.href)); }
  });
  duoi.replaceChildren(danhSach("Sao chép link bên dưới.", "Mở app <b>Safari</b>, dán vào ô địa chỉ."), chep);
}

function manThem() {
  bia(ten, "Cất mèo vào màn hình chính để mỗi sáng mèo gọi được bạn.");
  duoi.replaceChildren(danhSach(
    `Bấm nút <b>•••</b> cạnh ô địa chỉ, chọn <b>Chia sẻ</b> ${HINH.chiaSe}. Máy đời cũ có sẵn nút ${HINH.chiaSe} ở cạnh dưới.`,
    `Kéo xuống, chọn <b>Thêm vào màn hình chính</b> ${HINH.them}, rồi bấm <b>Thêm</b>.`,
    "Mở icon <b>con mèo</b> vừa hiện trên màn hình chính."));
}

// ---------- bật thông báo và gửi mã ----------
function khoaNhiPhan(b64) {
  const s = atob((b64 + "=".repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}
function maDangKy(dk) {
  const goi = JSON.stringify({ v: 1, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, dk: dk.toJSON() });
  return "PB365." + btoa(goi).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function manBat(reg, loi) {
  bia(ten, "Mỗi sáng 8 giờ, mèo gửi bạn một tờ lịch có lời nhắn.");
  const b = nut("Nhận lời nhắn mỗi sáng", async () => {
    b.disabled = true;
    try {
      await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: khoaNhiPhan(khoaCongKhai) });
      reg.showNotification("Mèo gọi thử", { body: "Thấy dòng này là được rồi. Còn một bước nữa: gửi mã.", icon: "icons/icon-192.png", tag: "thu-nghiem" });
      Meo.thuong();
      manGuiMa();
    } catch {
      manBat(reg, Notification.permission === "denied"
        ? `Thông báo đang bị chặn. Vào Cài đặt > Thông báo > ${ten}, bật Cho phép thông báo rồi mở lại.`
        : "Chưa bật được. Kiểm tra mạng rồi bấm lại.");
    }
  });
  duoi.replaceChildren(...(loi ? [the("p", "", loi)] : []), b);
}

async function manGuiMa() {
  const reg = await navigator.serviceWorker.ready;
  const dk = await reg.pushManager.getSubscription();
  if (!dk) return manBat(reg);
  bia("Còn một bước", "Gửi mã này cho người đã đưa link cho bạn.");
  const ma = maDangKy(dk);
  const xong = nut("Xong, xem lịch", () => { nho.ghi("da-gui", dk.endpoint); manLich(); }, "nhe");
  const gui = nut("Gửi mã", async () => {
    try {
      if (navigator.share) await navigator.share({ text: ma });
      else { await navigator.clipboard.writeText(ma); gui.textContent = "Đã sao chép mã"; }
      nho.ghi("da-gui", dk.endpoint);
    } catch (e) {
      if (e.name === "AbortError") return; // tự đóng bảng chia sẻ
      const o = the("textarea");
      o.value = ma; o.readOnly = true; o.rows = 4; o.style.width = "100%";
      gui.replaceWith(o); o.select();
    }
  });
  duoi.replaceChildren(gui, xong);
}

// ---------- bắt đầu ----------
async function batDau() {
  if (trongAppKhac) return manMoSafari();
  if (laIOS && !laApp) return manThem();
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    bia(ten, "Máy này chưa nhận được thông báo từ web. iPhone cần iOS 16.4 trở lên.");
    return duoi.replaceChildren();
  }
  await navigator.serviceWorker.register("sw.js");
  const reg = await navigator.serviceWorker.ready;
  navigator.serviceWorker.onmessage = (e) => { if (e.data === "co-thu-moi") manLich(); };
  const dk = await reg.pushManager.getSubscription();
  if (!dk) return manBat(reg);
  if (nho.lay("da-gui") !== dk.endpoint) return manGuiMa();
  manLich();
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !lich.classList.contains("gon") && !chong.querySelector(".roi")) manLich();
});
batDau();
