"use strict";
// Hộp thư "Mở khi…": thư đến kèm tờ lịch, mỗi lá mở một lần.
const HopThu = (() => {
  const { e, nut, nho } = Chung, MAU = ["#FFB9A6", "#FFD98A", "#A9DCC9", "#C9B6F5", "#A9D5F0", "#FFC1D2", "#F7C58B", "#B9D99A"];
  const danhSach = async () => ({ moi: (await Kho.cho("thuMo")).sort((a, b) => a.stt - b.stt), mo: Kho.da("thuMo") });
  const bi = (mau, mo) => `<svg viewBox="0 0 80 58" aria-hidden="true"><rect x="2" y="${mo ? 14 : 4}" width="76" height="${mo ? 42 : 52}" rx="8" fill="${mau}"/>${mo ? '<path d="M2 20L40 2L78 20Z" fill="#000" opacity=".1"/>' : '<path d="M5 8L40 34L75 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 47C31 40 31 32 36.500 32Q39.500 32 40 35Q40.500 32 43.500 32C49 32 49 40 40 47Z" fill="#E8425A"/>'}</svg>`;

  async function mo(xong) {
    const h = Phong.mo("hopthu", "Hộp thư", xong), { moi, mo: cu } = await danhSach(), day = e("div", "day");
    day.append(nut("Về lịch", Phong.dong));
    const luoi = e("div", "luoi");
    for (const x of moi) {
      const b = e("button", "la"); b.type = "button";
      b.innerHTML = bi(MAU[x.stt % MAU.length]); b.append(e("span", "", `Mở khi ${x.mo}`));
      b.onclick = () => hoi(h, x, xong); luoi.append(b);
    }
    for (const x of cu) { const d = e("div", "la roi"); d.innerHTML = bi("#D9CFC6", true); d.append(e("span", "", `Mở khi ${x.mo}`)); luoi.append(d); }
    const quay = () => mo(xong), them = e("div", "luoi");
    const o = (html, chu, viec) => { const b = e("button", "la"); b.type = "button"; b.innerHTML = html; b.append(e("span", "", chu)); b.onclick = viec; them.append(b); };
    if (Uoc.co) o(Uoc.hu(!Uoc.daMo, !Uoc.daMo), Uoc.daMo ? "Điều ước của bạn" : "Điều ước, mèo giữ", () => (Uoc.toiHan ? Uoc.tra : Uoc.xem)(quay));
    for (const id of Object.keys(QuaNho.DS)) if (QuaNho.du(id) || QuaNho.daGui(id)) o(QuaNho.hinh(id), QuaNho.dong(id), () => QuaNho.mo(id, quay));
    if (YeuCau.daMo || YeuCau.du) o(YeuCau.hinh(), YeuCau.dong, () => YeuCau.mo(quay));
    for (const x of Kho.da("phieu")) o(Phieu.VE, x.chu, () => Phieu.mo(x, quay, true));
    const mach = await Giau.mach(), voiMeo = e("div", "luoi"), tin = nho.doc("but-tin", null);
    const muc = (html, chu, moi, viec) => { const b = e("button", moi ? "la comoi" : "la"); b.type = "button"; b.innerHTML = html; b.append(e("span", "", chu)); b.onclick = viec; voiMeo.append(b); };
    if (tin) muc(HINH.but, "Thư gửi Bụt", moiCon(tin), () => moBut(quay));
    muc(HINH.nk, "Nhật ký", false, () => moNhatKy(quay));
    if (tin?.vai === "tang") muc(HINH.hop, "Hộp của bụt", moiTang(tin), () => moHop(quay));
    h.replaceChildren(e("h2", "", "Hộp thư"), voiMeo, e("p", "nho", moi.length ? "Mỗi lá chỉ mở được một lần." : ""), luoi, ...(them.children.length ? [e("h2", "muc", "Đồ của bạn"), them] : []), ...(mach ? [e("p", "nho", mach)] : []), day);
  }
  // ---------- thư gửi Bụt, nhật ký, hộp của bụt: tải khi mở ----------
  let goiMay = async () => ({ ma: 0 });
  const moiCon = (t) => t.con > Number(nho.lay("but-xem") || 0), moiTang = (t) => t.vai === "tang" && t.tang > Number(nho.lay("but-tang-xem") || 0);
  async function moThem(tep, viec, xong) {
    try { await Chung.tai("them.css", ...tep); } catch { const h = Phong.mo("hopthu", "Chưa mở được", xong); h.append(e("h2", "", "Chưa mở được"), e("p", "", "Kiểm tra mạng rồi thử lại nha."), nut("Quay lại", Phong.dong)); return; }
    viec();
  }
  const moBut = (xong) => moThem(["anhbut.js", "but.js"], () => OngBut.mo(goiMay, xong), xong);
  const moHop = (xong) => moThem(["anhbut.js", "but.js", "hopbut.js"], () => HopBut.mo(goiMay, xong), xong);
  const moNhatKy = (xong) => moThem(["anhbut.js", "but.js", "nhatky.js"], () => NhatKy.mo(xong, nho.doc("but-tin", null) ? (chu) => { OngBut.nhapSan(chu); moBut(xong); } : null), xong);
  const HINH = {
    but: '<svg viewBox="0 0 80 62" aria-hidden="true"><path d="M20 22L18 4L34 12M60 22L62 4L46 12" fill="#FBAE45" stroke="#FBAE45" stroke-width="4" stroke-linejoin="round"/><ellipse cx="40" cy="28" rx="27" ry="21" fill="#FBAE45"/><path d="M30 25v3M50 25v3" stroke="#3E2012" stroke-width="5" stroke-linecap="round"/><path d="M22 32Q31 28 40 33Q49 28 58 32Q58 48 40 61Q22 48 22 32Z" fill="#fff" stroke="#DCE3EA" stroke-width="1.500"/><circle cx="40" cy="32" r="2.600" fill="#E8655A"/></svg>',
    nk: '<svg viewBox="0 0 80 62" aria-hidden="true"><rect x="15" y="4" width="52" height="54" rx="7" fill="#5AA9D6"/><rect x="21" y="4" width="46" height="54" rx="6" fill="#FFF6DC"/><rect x="15" y="4" width="10" height="54" rx="5" fill="#3E87B4"/><path d="M33 36h26M33 45h18" stroke="#D9CFC6" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="46" cy="24" rx="5" ry="4.200" fill="#E08324"/><circle cx="38.500" cy="18" r="2.300" fill="#E08324"/><circle cx="43.500" cy="14.500" r="2.400" fill="#E08324"/><circle cx="49" cy="14.500" r="2.400" fill="#E08324"/><circle cx="53.700" cy="18" r="2.300" fill="#E08324"/></svg>',
    hop: '<svg viewBox="0 0 80 62" aria-hidden="true"><rect x="10" y="22" width="60" height="36" rx="7" fill="#A9683C"/><path d="M8 22Q8 8 22 8H58Q72 8 72 22V28H8Z" fill="#C8794A"/><rect x="33" y="22" width="14" height="15" rx="4" fill="#FFCB45"/><circle cx="40" cy="28" r="2.500" fill="#7A4A10"/></svg>',
  };

  function hoi(h, x, xong) {
    const d = e("div", "canh bithu"); d.innerHTML = Phong.om(`<g class="goi-qua"><svg x="72" y="206" width="156" height="113" viewBox="0 0 80 58">${bi(MAU[x.stt % MAU.length])}</svg></g>`, "th");
    h.replaceChildren(d, e("h2", "", `Mở khi ${x.mo}`), e("p", "", "Gấp lại rồi là không mở ra lần nữa được. Mở luôn chứ?"),
      nut("Mở thư", () => doThu(h, x, xong)), nut("Để dành", () => mo(xong), "nhe"));
  }
  // Gấp lại mới tính là đã đọc, lỡ có cuộc gọi chen ngang thì thư vẫn còn
  async function gap(x) {
    Kho.danh("thuMo", { id: x.id, stt: x.stt, mo: x.mo });
    await Kho.nguon.xoa("thuMo", x.id).catch(() => {});
  }
  function doThu(h, x, xong) {
    const to = e("article", "lathu"); to.append(e("h2", "", `Mở khi ${x.mo}`));
    for (const doan of x.noi.split("\n")) to.append(e("p", "", doan));
    h.replaceChildren(Phong.lo(to), nut("Gấp thư lại", async () => { await gap(x); mo(xong); }));
    h.scrollTo(0, 0);
  }
  return {
    mo, moBut, moHop, moNhatKy, HINH,
    get coMoiCon() { const t = nho.doc("but-tin", null); return !!t && moiCon(t); },
    // app.js đưa cách gọi máy gửi; máy gửi báo thư mới nhất qua mỗi lần mở app
    noi(goi) { goiMay = goi; },
    nhanTin(vai, but) {
      const cu = nho.lay("but-tin"), moi = but ? JSON.stringify({ vai, con: but.con || 0, tang: but.tang || 0 }) : null;
      if (cu === moi) return false;
      if (moi) nho.ghi("but-tin", moi); else nho.xoa("but-tin");
      return true;
    },
    get coMoi() { const t = nho.doc("but-tin", null); return !!t && (moiCon(t) || moiTang(t)); },
    get coMoiTang() { const t = nho.doc("but-tin", null); return !!t && moiTang(t); },
    async dem() { const { moi, mo: cu } = await danhSach(); return { moi: moi.length, tong: moi.length + cu.length + (Uoc.co ? 1 : 0) + Kho.da("phieu").length }; },
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M21 34h6v12h-6z" fill="#A9743F"/><path d="M6 20a10 10 0 0 1 10-10h16a10 10 0 0 1 10 10v16H6z" fill="#5AA9D6"/><path d="M6 20a10 10 0 0 1 20 0v16H6z" fill="#3E8FC4"/><path d="M11 21h10" stroke="#FFF3E0" stroke-width="3.500" stroke-linecap="round"/><path d="M34 22V6h8v6h-5" fill="none" stroke="#E8425A" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  };
})();
