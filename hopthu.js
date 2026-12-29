"use strict";
// Hộp thư "Mở khi…": thư đến kèm tờ lịch, mỗi lá mở một lần.
const HopThu = (() => {
  const { e, nut } = Chung, MAU = ["#FFB9A6", "#FFD98A", "#A9DCC9", "#C9B6F5", "#A9D5F0", "#FFC1D2", "#F7C58B", "#B9D99A"];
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
    if (Uoc.co) o(Uoc.hu(!Uoc.daMo, !Uoc.daMo), Uoc.daMo ? "Điều ước của bạn" : "Điều ước, mèo giữ", () => Uoc.xem(quay));
    for (const x of Kho.da("phieu")) o(Phieu.VE, x.chu, () => Phieu.mo(x, quay, true));
    const mach = await Giau.mach();
    h.replaceChildren(e("h2", "", "Hộp thư"), e("p", "nho", moi.length ? "Chọn lá đúng lúc này.\nMỗi lá chỉ mở được một lần." : "Bạn đã đọc hết thư trong hộp."), luoi, ...(them.children.length ? [e("h2", "muc", "Đồ của bạn"), them] : []), ...(mach ? [e("p", "nho", mach)] : []), day);
  }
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
    mo,
    async dem() { const { moi, mo: cu } = await danhSach(); return { moi: moi.length, tong: moi.length + cu.length + (Uoc.co ? 1 : 0) + Kho.da("phieu").length }; },
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M21 34h6v12h-6z" fill="#A9743F"/><path d="M6 20a10 10 0 0 1 10-10h16a10 10 0 0 1 10 10v16H6z" fill="#5AA9D6"/><path d="M6 20a10 10 0 0 1 20 0v16H6z" fill="#3E8FC4"/><path d="M11 21h10" stroke="#FFF3E0" stroke-width="3.500" stroke-linecap="round"/><path d="M34 22V6h8v6h-5" fill="none" stroke="#E8425A" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  };
})();
