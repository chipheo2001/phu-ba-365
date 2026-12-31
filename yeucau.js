"use strict";
// Tờ yêu cầu: kiếm đủ 365 xu thì mèo đưa một tờ đóng dấu chân vàng, ghi một bài hát để được đàn cho nghe.
// Tắt trong config.js (yeuCau) cho tới khi máy gửi có đường /yeucau/gui và /yeucau/doc.
const YeuCau = (() => {
  const { e, nut, nho } = Chung, { o, t, e: bau, k, p } = But, CAN = 365, bat = () => !!self.CAU_HINH.yeuCau;
  const doc = () => nho.doc("yeu-cau", null), ghi = (x) => nho.ghi("yeu-cau", JSON.stringify(x));
  const du = () => ViXu.kiem >= CAN;
  let goi = async () => ({ ma: 0 });
  const dau = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#E9A821">${bau(0, 6, 11, 9, "#E9A821")}${t(-13, -5, 4.8, "#E9A821")}${t(-5, -12, 4.8, "#E9A821")}${t(5, -12, 4.8, "#E9A821")}${t(13, -5, 4.8, "#E9A821")}</g>`;
  const to = (x, y, s, khoa) => `<g transform="translate(${x} ${y}) scale(${s})">${o(0, 0, 100, 76, "#FFF6DC", 7, 'stroke="#E9A821" stroke-width="4"')}${o(7, 7, 86, 62, "none", 4, 'stroke="#F2CE72" stroke-width="2"')}${k("M15 22H85M15 29H85M15 36H85M15 43H85", "#E4CDB8", 1.8)}${k("M29 40V21L49 17V36", "#D23B4B", 3.4)}${bau(24.5, 40.5, 5.4, 4.2, "#D23B4B")}${bau(44.5, 36.5, 5.4, 4.2, "#D23B4B")}${dau(71, 54, .86)}${k("M17 57H45", "#E4CDB8", 3.5)}${khoa ? o(0, 0, 100, 76, "#FFF6DC", 7, 'opacity=".55"') + o(36, 34, 28, 22, "#8A6A55", 5) + k("M42 34V28a8 8 0 0 1 16 0V34", "#8A6A55", 5) : ""}</g>`;
  const hinh = () => `<svg viewBox="-3 -3 106 82" aria-hidden="true">${to(0, 0, 1, !du())}</svg>`;
  const CHU = { cho: "Bài yêu cầu, đang đợi", nhan: "Bài yêu cầu, đã nhận lời", doi: "Bài yêu cầu, chọn bài khác nha", xong: "Bài yêu cầu, đàn rồi" };

  function mo(xong) {
    const h = Phong.mo("yeucau", "Tờ yêu cầu", xong), x = doc(), canh = e("div", "canh");
    canh.innerHTML = Phong.om(`<g class="${du() ? "goi-qua" : ""}">${to(82, 214, 1.36, !du())}</g>`, "yc");
    const them = (...ds) => h.append(canh, ...ds, nut("Quay lại", Phong.dong, "nhe"));
    if (!du()) {
      const v = e("div", "tiendo"), i = e("i"); i.style.width = `${Math.max(3, ViXu.kiem / CAN * 100)}%`; v.append(i);
      return them(e("h2", "", "Tờ yêu cầu"), e("p", "", `Đủ ${CAN} xu thì đổi được một bài hát, đàn riêng cho bạn nghe. Bạn đã kiếm ${ViXu.kiem} xu, đổi đồ cũng không bị trừ.`), v);
    }
    if (x?.tt === "cho") return them(e("h2", "", "Mèo mang đi rồi"), giay(x), e("p", "nho", "Có trả lời thì mèo báo liền."));
    if (x?.tt === "nhan") { h.classList.add("vui"); return them(e("h2", "", "Được nhận lời rồi!"), giay(x), e("p", "nho", "Đang tập đàn bài này cho bạn đó.")); }
    if (x?.tt === "xong") { h.classList.add("vui"); Phong.phaoGiay(h, 50); return them(e("h2", "", "Đàn xong bài này rồi!"), giay(x)); }
    const doi = x?.tt === "doi", bai = e("input", "matkhau"), o1 = e("textarea"), bao = e("p", "nho", ""), gui = nut("Đưa mèo mang đi", async () => {
      const ten = bai.value.trim(), chu = o1.value.trim(); if (!ten) { bao.textContent = "Ghi tên bài hát trước đã."; bai.focus(); return; }
      gui.disabled = true; bao.textContent = "";
      const kq = await goi("/yeucau/gui", { bai: ten, chu });
      if (kq.ma !== 200) { gui.disabled = false; bao.textContent = "Mạng chập chờn, chữ vẫn còn đây. Bấm lại nha."; return; }
      ghi({ bai: ten, chu, tt: "cho" }); if (h.isConnected) mo(xong);
    });
    bao.setAttribute("role", "status"); bai.maxLength = 80; bai.autocomplete = "off"; bai.placeholder = "Tên bài hát"; bai.setAttribute("aria-label", "Tên bài hát"); if (!doi) bai.value = x?.bai || "";
    o1.rows = 2; o1.maxLength = 200; o1.placeholder = "Lời nhắn kèm theo, để trống cũng được"; o1.setAttribute("aria-label", "Lời nhắn kèm theo"); o1.value = x?.chu || "";
    them(e("h2", "", doi ? "Chọn bài khác nha" : `Đủ ${CAN} xu rồi!`), e("p", "", doi ? `Bài "${x.bai}" chưa đàn được. Tờ vẫn là của bạn, ghi bài khác vào nha.` : "Tờ này đổi được một bài hát, đàn riêng cho bạn nghe."), bai, o1, bao, gui);
  }
  const giay = (x) => { const g = e("article", "giaynho"); g.append(e("b", "", x.bai), ...(x.chu ? [e("p", "", x.chu)] : [])); return g; };
  return {
    mo, hinh, NHO: `<svg viewBox="-6 -14 112 104" aria-hidden="true">${to(0, 0, 1)}</svg>`,
    noi(f) { goi = f; },
    nhan(tt) { const x = doc(); if (x && CHU[tt] && x.tt !== tt) { ghi({ ...x, tt }); return true; } return false; }, // máy gửi báo trạng thái mới
    get bat() { return bat(); },
    get moi() { const x = doc(); return bat() && du() && (!x || x.tt === "doi"); },
    get dong() { return CHU[doc()?.tt] ?? (du() ? "Tờ yêu cầu của bạn" : `Tờ yêu cầu, ${ViXu.kiem}/${CAN} xu`); },
  };
})();
