"use strict";
const { khoaCongKhai, ngayDau, ten, mayGui } = self.CAU_HINH;
const { $, e: the, nut, nho } = Chung;
const lich = $("lich"), chong = $("chong"), duoi = $("duoi");
const THU = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const THANG = ["Một", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười Một", "Mười Hai"];

// ---------- tiện ích ----------
const ngayCua = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };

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

const quenHet = () => { for (const k of ["da-boc", "cap-tiem", "dieu-uoc", "da-thuMo", "da-qua", "da-phieu", "da-que", "da-bi", "sn-2027-02-07", "xu-but", "do-but", "but-phep", "do-doi", "yeu-cau", "qua-nho", "qua-nho-xem", "man-chon", "qua-xe", "giau-cho"]) nho.xoa(k); ManHinh.quen(); };
async function docThu() {
  const ds = await So.thu();
  // Máy thử: trước ngày đầu chỉ giữ tờ diễn tập, từ ngày đầu chỉ giữ tờ thật
  const daToi = new Date() >= ngayCua(ngayDau), bo = ds.filter((x) => !!x.dienTap === daToi);
  if (!bo.length || bo.length === ds.length) return ds;
  await So.boThu(bo.map((x) => x.ngay));
  quenHet();
  return docThu();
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
    if (ManHinh.mayBay) ManHinh.bay(to); else to.classList.add("roi");
    ManHinh.keu("xe");
    Meo.goi(false);
    Meo.thuong(true);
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

// Menu dưới lịch: mục nào cũng chạm thẳng vào được, kể cả khi còn tờ chưa bóc
const thayDo = (san) => { Meo.tam(null); TuDo.mo(async () => { await manLich(); Giau.sauThayDo(manLich); }, { quay: moQuay, ...san }); };
async function moQuay() {
  try { await Chung.tai("quayxu.js"); } catch { Meo.noi("Mạng yếu, thử lại nha"); return; }
  QuayXu.mo(manLich, thayDo);
}
// Đồng xu ở góc trên lịch: còn bao nhiêu xu, chạm vào là tới quầy xu. Chấm đỏ khi có quà mở được mà chưa mở
function veXu() {
  const b = lich.querySelector(".nutxu") || lich.appendChild(nut("", moQuay, "nutxu")), moi = QuaNho.moi.length > 0 || (YeuCau.du && !YeuCau.daMo);
  b.innerHTML = MENU.xu; b.append(String(ViXu.con)); b.classList.toggle("cham", moi);
  b.setAttribute("aria-label", `Quầy xu, bạn có ${ViXu.con} xu${moi ? ", có quà mở được" : ""}`);
}
async function menu() {
  const m = the("nav", "menu"), thu = await HopThu.dem(), but = nho.doc("but-tin", null);
  m.setAttribute("aria-label", "Các mục");
  // so: con số nhỏ ở góc; cham: chấm đỏ báo có cái mới
  const muc = (html, ten, viec, { so = 0, cham = false, doc = "" } = {}) => {
    const b = nut("", viec, cham ? "cham" : "");
    b.innerHTML = html; b.append(the("span", "", ten));
    if (so) b.append(the("i", "", String(so)));
    b.setAttribute("aria-label", doc ? `${ten}, ${doc}` : ten); m.append(b);
  };
  muc(MENU.do, "Thay đồ", () => thayDo());
  muc(Tiem.icon, "Tiệm", () => Tiem.mo(manLich), { cham: Tiem.lenDoi, doc: Tiem.lenDoi ? "vừa lên đời" : "" });
  muc(MENU.so, "Tiết kiệm", () => Tiem.moSo(manLich));
  muc(HopThu.icon, "Hộp thư", () => HopThu.mo(manLich), { so: thu.moi, cham: HopThu.coMoiTang, doc: thu.moi ? `${thu.moi} lá chưa mở` : "" });
  muc(HopThu.HINH.nk, "Nhật ký", () => HopThu.moNhatKy(manLich));
  if (but) muc(HopThu.HINH.but, "Gửi Bụt", () => HopThu.moBut(manLich), { cham: HopThu.coMoiCon, doc: HopThu.coMoiCon ? "có thư trả lời" : "" });
  return m;
}
const MENU = {
  xu: '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="#FFCB45" stroke="#E79E22" stroke-width="3"/><g fill="#C27A12"><ellipse cx="15" cy="18.500" rx="4.600" ry="3.700"/><circle cx="9.500" cy="14" r="1.900"/><circle cx="13" cy="10.800" r="1.900"/><circle cx="17.200" cy="10.800" r="1.900"/><circle cx="20.500" cy="14" r="1.900"/></g></svg>',
  do: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 7L4 15l5 9 5-3v21h20V21l5 3 5-9-12-8q-8 7-16 0z" fill="#FF8FAE"/><path d="M16 7q8 7 16 0l-3-1.500q-5 3.500-10 0z" fill="#E4557F"/><g fill="#fff"><circle cx="20" cy="24" r="2"/><circle cx="28" cy="24" r="2"/><circle cx="24" cy="31" r="2"/><circle cx="19" cy="37" r="2"/><circle cx="29" cy="37" r="2"/></g></svg>',
  so: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 14q-6 4-6 11v11a9 9 0 0 0 9 9h16a9 9 0 0 0 9-9V25q0-7-6-11z" fill="#DDF1F9" stroke="#9CCADD" stroke-width="2"/><path d="M7.500 29q8-4 16.500 0t16.500 0v7a8.500 8.500 0 0 1-8.500 8.500H16A8.500 8.500 0 0 1 7.500 36z" fill="#FFCB45"/><circle cx="17" cy="31" r="4.500" fill="#FFE08A" stroke="#E79E22" stroke-width="2"/><circle cx="29" cy="34" r="4.500" fill="#FFE08A" stroke="#E79E22" stroke-width="2"/><rect x="10" y="5" width="28" height="10" rx="4" fill="#2F8272"/><rect x="19" y="8.500" width="10" height="3" rx="1.500" fill="#12463C"/></svg>',
};
// Món mèo để trên tờ lịch: ống quẻ, hộp quà, gói quà, phiếu cào, quà theo xu. Chưa chạm thì hôm sau vẫn còn, trừ quẻ chỉ linh trong ngày.
// Chỉ có hai chỗ, hai bên số ngày. Nhiều hơn thì đợi tới lượt, để không món nào chạm vào lời nhắn.
// sn: ngày của tờ sinh nhật chưa thổi nến
async function danMon(to, sn) {
  const ngay = Kho.ngay, dan = the("div", "dan");
  const them = (html, ten, viec) => { if (dan.children.length > 1) return; const b = nut("", viec, "mondan"); b.innerHTML = html; b.setAttribute("aria-label", ten); dan.append(b); };
  const nen = { khoa: "nen", lop: "lon", hinh: SinhNhat.NHO, ten: "Bánh sinh nhật, chạm để thổi nến", loi: "Có bánh kem nè!", cham: () => SinhNhat.mo(() => nho.ghi(`sn-${sn}`, 1), manLich) };
  // Dịp lớn của chính tờ này đứng một mình: đọc xong lời nhắn mới hiện, chạm mới mở, chưa xong thì mở lại app vẫn còn
  const lon = sn === ngay && sn ? nen : Uoc.toiHan ? Uoc.treo(manLich) : null;
  if (lon) return QuaXe.treo(to, lon);
  const [qua, phieu, que] = await Promise.all(["qua", "phieu", "que"].map((k) => Kho.cho(k)));
  const nay = que.find((x) => x.tu === ngay);
  if (nay) them(Que.NHO, "Rút quẻ", () => Que.mo(nay, manLich));
  if (sn) them(nen.hinh, nen.ten, nen.cham); // qua ngày rồi mà nến chưa thổi: bánh vẫn đợi
  if (YeuCau.moi) them(YeuCau.hinh(), YeuCau.dong, () => YeuCau.mo(manLich));
  if (qua.length) them(Qua.hinh("goi"), "Mèo tha quà về, chạm để mở", () => Qua.mo(qua[0], manLich));
  if (phieu.length) them(Phieu.VE, "Phiếu cào", () => Phieu.mo(phieu[0], manLich));
  for (const id of QuaNho.moi) them(QuaNho.hinh(id), `${QuaNho.DS[id].ten}, dùng được rồi`, () => QuaNho.mo(id, manLich));
  if (dan.children.length) to.append(dan); else QuaXe.treo(to); // mỗi tờ một món thôi: đang có món khác thì quà mới đợi
}
const laSinhNhat = (x) => x?.ngay.slice(5) === "02-07";

const ban = () => TuDo.dangMo || Phong.dangMo || ManHinh.dangThu; // đang ở phòng khác thì đừng vẽ lại lịch

// Tám với mèo: chỉ khi không còn tờ nào chờ bóc
async function goiChat(hoi) {
  const dk = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
  return dk ? goiMay("/chat", { endpoint: dk.endpoint, ten: Meo.ten, hoi }) : { ma: 403 };
}
const veBong = () => Chat.bongBong(goiChat, manLich, !lich.classList.contains("gon") && !chong.querySelector(".tren"));

async function manLich() {
  if (Vang.nay()) return Vang.mo(manLich);
  lich.classList.remove("gon");
  ManHinh.thoi();
  Meo.goi(false);
  const ds = await docThu();
  navigator.clearAppBadge?.().catch(() => {});
  if (!ds.length) {
    ViXu.nap(0, ""); veXu();
    chong.replaceChildren(toBia());
    duoi.replaceChildren(await menu());
    veBong();
    return;
  }
  // Tờ trên cùng là tờ bóc gần nhất. Lỡ mấy hôm thì bóc lần lượt từng tờ, không mất câu nào.
  const daBoc = nho.lay("da-boc") || "", i = ds.filter((x) => x.ngay <= daBoc).length;
  const tren = i ? toNgay(ds[i - 1]) : toBia();
  ViXu.nap(i, i ? ds[i - 1].ngay : ""); veXu();
  Kho.ngay = i ? ds[i - 1].ngay : "";
  Meo.tam(laSinhNhat(ds[i - 1]) ? { mu: "sinhnhat" } : null);
  if (i === ds.length) {
    const sn = ds.find((x) => laSinhNhat(x) && !nho.lay(`sn-${x.ngay}`))?.ngay || "";
    await danMon(tren, sn);
    chong.replaceChildren(tren);
    duoi.replaceChildren(await menu());
    veBong();
    if (!sn && !Uoc.toiHan && Tiem.lenDoi) Meo.noi("Tiệm lên đời rồi!");
    return;
  }
  const moi = toNgay(ds[i]), con = ds.length - i;
  moi.setAttribute("aria-hidden", "true");
  chong.replaceChildren(moi, tren);
  duoi.replaceChildren(the("p", "", con > 1 ? `Còn ${con} tờ chưa bóc, kéo xuống để bóc.` : "Kéo tờ lịch xuống để bóc."), await menu());
  Chat.bongBong(goiChat, manLich, false);
  Meo.goi(true);
  choBoc(tren, async () => { nho.ghi("da-boc", ds[i].ngay); await manLich(); (chong.querySelector(".tren") || chong.lastChild).classList.add("hien"); henGiau(); });
}

// Giữ dải đỏ trên lịch 2 giây để mở lại màn đăng ký, phòng khi cần sửa
let giu;
const dai = document.querySelector(".gay");
dai.addEventListener("pointerdown", () => { giu = setTimeout(async () => manBat(await navigator.serviceWorker.ready, "", true), 2000); });
for (const ten of ["pointerup", "pointercancel", "pointerleave"]) dai.addEventListener(ten, () => clearTimeout(giu));
dai.addEventListener("contextmenu", (e) => e.preventDefault());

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
  Chat.bongBong(goiChat, manLich, false);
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

// ---------- đăng ký với máy gửi ----------
function khoaNhiPhan(b64) {
  const s = atob((b64 + "=".repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}
const muiGio = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const dungKhoa = (dk) => { const k = dk.options?.applicationServerKey, m = khoaNhiPhan(khoaCongKhai); return !k || (k.byteLength === m.length && new Uint8Array(k).every((x, i) => x === m[i])); };
async function goiMay(duong, x) {
  const r = await fetch(mayGui + duong, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(x) });
  return { ma: r.status, ...(await r.json().catch(() => ({}))) };
}
// Cất đủ các lá thư "Mở khi…" vào hộp, trừ lá đã đọc. Trả về true nếu hộp có thêm lá.
async function catHop(ds) {
  if (!Array.isArray(ds)) return false;
  const co = new Map((await So.kem("thuMo")).map((x) => [x.id, JSON.stringify(x)])), da = new Set(Kho.da("thuMo").map((x) => x.id));
  const moi = ds.filter((x) => !da.has(x.id) && co.get(x.id) !== JSON.stringify(x));
  if (moi.length) await So.catMon("thuMo", moi);
  return moi.some((x) => !co.has(x.id));
}
// Các tờ đang có trong máy, để máy gửi biết còn thiếu tờ nào. Tờ diễn tập không tính khi đã tới ngày thật.
const toDangCo = async () => { const daToi = new Date() >= ngayCua(ngayDau); return (await docThu()).filter((x) => !!x.dienTap !== daToi).map((x) => x.ngay); };
let doiThu = 0; // máy thử: máy gửi đợi chừng này giây rồi mới đẩy tờ tập
async function ghiDanh(dk, matKhau) {
  const kq = await goiMay("/dangky", { matKhau, dk: dk.toJSON(), tz: muiGio() });
  if (kq.ma === 200) { doiThu = kq.cho || 0; nho.ghi("da-gui", dk.endpoint); nho.ghi("mat-khau", matKhau); await catHop(kq.thuMo).catch(() => {}); }
  return kq;
}
const LOI_MAY = { 403: "Sai mật khẩu rồi. Hỏi lại người đưa link cho bạn nha.", 429: "Thử sai nhiều lần quá, một tiếng nữa quay lại nha.", 503: "Mèo chưa dậy. Nhắn người đưa link cho bạn giúp mèo." };

async function manBat(reg, loi, coLich) {
  const cu = await reg.pushManager.getSubscription();
  if (cu && !dungKhoa(cu)) await cu.unsubscribe(); // đăng ký từ máy gửi cũ
  bia(ten, "Mỗi sáng 8 giờ, mèo gửi bạn một tờ lịch có lời nhắn.");
  const o = the("input", "matkhau"), bao = the("p", "", loi || "");
  o.placeholder = coLich ? "Gõ lại mật khẩu" : "Mật khẩu của mèo"; o.setAttribute("aria-label", "Mật khẩu của mèo"); o.value = coLich ? "" : nho.lay("mat-khau") || ""; // tự mở màn này là để đổi mật khẩu, đừng điền sẵn cái cũ
  o.maxLength = 60; o.autocomplete = "off"; o.autocapitalize = "none"; o.spellcheck = false; o.enterKeyHint = "go";
  const b = nut("Nhận lời nhắn mỗi sáng", async () => {
    if (!o.value.trim()) { bao.textContent = "Gõ mật khẩu của mèo trước đã."; o.focus(); return; }
    b.disabled = true; bao.textContent = "";
    let dk;
    const ghi = () => reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: khoaNhiPhan(khoaCongKhai) });
    try {
      await Notification.requestPermission(); // xin quyền ngay trong lúc bấm, rồi mới đợi sw.js cài xong
      await navigator.serviceWorker.ready;
      try { dk = await ghi(); }
      catch (e) { const cu2 = await reg.pushManager.getSubscription(); if (!cu2) throw e; await cu2.unsubscribe(); dk = await ghi(); } // còn dính đăng ký cũ
      if (!nho.lay("mat-khau")) { await So.xoaHet(); quenHet(); } // lần đầu ghi danh: bắt đầu từ tờ trắng
    } catch {
      bao.textContent = Notification.permission === "denied"
        ? `Thông báo đang bị chặn. Vào Cài đặt > Thông báo > ${ten}, bật Cho phép thông báo rồi mở lại.`
        : "Chưa bật được thông báo. Kiểm tra mạng rồi bấm lại.";
      b.disabled = false; return;
    }
    let kq = { ma: 0 };
    try { kq = await ghiDanh(dk, o.value.trim()); } catch { /* mất mạng */ }
    b.disabled = false;
    if (kq.ma !== 200) { bao.textContent = LOI_MAY[kq.ma] || "Mạng đang chập chờn, bấm lại giúp mèo."; return; }
    Meo.thuong();
    await manLich();
    if (doiThu) duoi.prepend(the("p", "", `Khóa máy đi, khoảng ${doiThu} giây nữa mèo gọi.`));
    setTimeout(() => { chamCuoi = 0; chamMay(reg); }, doiThu ? (doiThu + 6) * 1000 : 0); // lấy tờ còn thiếu và hộp thư của vai này
  });
  o.onkeydown = (e) => { if (e.key === "Enter") { o.blur(); b.click(); } };
  duoi.replaceChildren(o, b, bao, ...(coLich ? [nut("Về lịch", manLich, "nhe")] : []));
}

// Mỗi lần mở app: báo múi giờ hiện tại và lấy bù tờ còn thiếu (thông báo có thể lạc). Máy gửi quên máy này thì tự ghi danh lại.
let chamCuoi = 0;
async function chamMay(reg) {
  if (Date.now() - chamCuoi < 60000) return;
  chamCuoi = Date.now();
  try {
    const dk = await reg.pushManager.getSubscription();
    if (!dk) return;
    const kq = dungKhoa(dk) ? await goiMay("/cham", { endpoint: dk.endpoint, tz: muiGio(), co: await toDangCo(), bao: Notification.permission }) : { ma: 200, biet: false };
    if (kq.ma !== 200) return;
    if (kq.biet && Chat.bat !== !!kq.chat) { Chat.bat = !!kq.chat; veBong(); }
    if (kq.biet) {
      const thieu = kq.to ?? [];
      if (thieu.length) await So.cat(thieu);
      const themThu = await catHop(kq.thuMo), tinBut = HopThu.nhanTin(kq.vai, kq.but);
      if ((themThu || tinBut || thieu.length) && !ban() && !chong.querySelector(".roi,.keo")) { await manLich(); if (thieu.length) henGiau(true); }
      return;
    }
    const mk = nho.lay("mat-khau");
    if (mk && dungKhoa(dk) && (await ghiDanh(dk, mk)).ma === 200) return;
    if (!ban()) manBat(reg, "Mèo cần bạn bật lại thông báo.");
  } catch { chamCuoi = 0; /* mất mạng: lần sau mở app báo lại */ }
}

// ---------- bắt đầu ----------
ManHinh.ap(); // mặc lại gáy, giấy, cảnh đã chọn
async function batDau() {
  if (trongAppKhac) return manMoSafari();
  if (laIOS && !laApp) return manThem();
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    bia(ten, "Máy này chưa nhận được thông báo từ web. iPhone cần iOS 16.4 trở lên.");
    return duoi.replaceChildren();
  }
  const reg = await navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }); // không đợi cài xong, để lần đầu cũng vẽ được ngay
  navigator.serviceWorker.onmessage = (e) => { if (e.data?.mo) return e.data.bam ? moThang(e.data.mo) : coTinBut(); if (e.data !== "co-thu-moi") return; So.quen(); if (!ban()) manLich(); };
  const dk = await reg.pushManager.getSubscription();
  if (!dk || nho.lay("da-gui") !== dk.endpoint) manBat(reg);
  else {
    await manLich();
    const mo = new URLSearchParams(location.search).get("mo");
    if (mo) { history.replaceState(null, "", location.pathname); moThang(mo); } else chamMay(reg);
  }
  Giau.canh(manLich, ban);
  henGiau(true);
}
// ---------- thư gửi Bụt: thông báo tới hoặc bấm vào thông báo ----------
const goiKem = async (duong, x) => {
  try { const dk = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); return dk ? await goiMay(duong, { ...x, endpoint: dk.endpoint }) : { ma: 403 }; } catch { return { ma: 0 }; }
};
HopThu.noi(goiKem); YeuCau.noi(goiKem); QuaNho.noi(goiKem);
async function coTinBut() { chamCuoi = 0; await chamMay(await navigator.serviceWorker.ready); if (!ban() && HopThu.coMoi) Meo.noi("Có thư kìa!"); }
async function moThang(mo) {
  if (mo !== "but" || Vang.nay()) return;
  chamCuoi = 0; await chamMay(await navigator.serviceWorker.ready).catch(() => {});
  if (nho.doc("but-tin", null)) (HopThu.coMoiTang && !HopThu.coMoiCon ? HopThu.moHop : HopThu.moBut)(manLich);
}
// Vài lời nhắn giấu lòi ra lúc mở app: đọc xong tờ lịch thì có mẩu giấy ở góc, chạm mới mở. Còn tờ chưa bóc thì đợi bóc xong mới tính, nhớ lại là đã vắng mấy tờ.
let henMo, voNhieu = 0, daTinh = false;
async function henGiau(moApp) {
  if (moApp) daTinh = false;
  const con = (await docThu()).filter((x) => x.ngay > (nho.lay("da-boc") || "")).length;
  voNhieu = Math.max(voNhieu, con);
  clearTimeout(henMo);
  henMo = setTimeout(() => {
    if (ban() || daTinh || !Giau.daBocHet() || QuaXe.dangCho) return; // đang có quà rải thì lời nhắn giấu để hôm khác
    daTinh = true;
    Giau.lucMo(voNhieu).then((co) => co && QuaXe.lai());
    voNhieu = 0;
  }, 2800);
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) So.quen(); // lúc app nằm ngầm có thể đã có tờ mới
  if (!document.hidden && Vang.dangMo && !Vang.nay()) Phong.dong(); // sang ngày mới, mèo về
  if (!document.hidden) navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {}); // có bản mới thì sw.js tự nạp lại trang
  if (!document.hidden && !ban() && !lich.classList.contains("gon") && !chong.querySelector(".roi")) manLich().then(() => henGiau(true)).then(async () => chamMay(await navigator.serviceWorker.ready));
});
// Lịch vẽ xong và style.css đã vào thì cất màn chờ
const coCss = new Promise((r) => { const c = $("css"); if (!c || c.media === "all") r(); else c.addEventListener("load", r); });
Promise.all([batDau(), coCss]).finally(() => { const c = $("cho"); c?.classList.add("xong"); setTimeout(() => c?.remove(), 260); });
