"use strict";
// Món đặc biệt 365 xu: một hộp quà đóng kín, đủ xu mới mở được. Trong hộp là tờ ghi tên một bài hát để được đàn cho nghe.
// Trước lúc mở, không chữ nào trên màn hình (kể cả nhãn cho trình đọc màn hình) được nói trong hộp có gì.
// Phần gửi bài hát tắt trong config.js (yeuCau) cho tới khi máy gửi có đường /yeucau/gui.
const YeuCau = (() => {
  const { e, nut, nho } = Chung, { o, t, e: bau, k, p } = But, CAN = 365;
  // Gợi ý mơ hồ theo số xu đã kiếm. Muốn bỏ thì để trống: const GOI_Y = {};
  const GOI_Y = { 100: "Mèo ngửi thử rồi. Không ăn được.", 200: "Mèo mặc thử rồi. Không mặc được luôn.", 300: "Lúc mở nhớ kiếm chỗ yên yên mà ngồi nha." };
  const doc = () => nho.doc("yeu-cau", null), ghi = (x) => nho.ghi("yeu-cau", JSON.stringify(x));
  const du = () => ViXu.kiem >= CAN;
  let goi = async () => ({ ma: 0 });
  // ---------- hình ----------
  const nap = (m) => `${o(4, 22, 92, 20, m, 6)}${o(42, 22, 16, 20, "#FFCB45")}${p("M50 22C42 4 22 0 18 9C16 18 34 23 50 22ZM50 22C58 4 78 0 82 9C84 18 66 23 50 22Z", "#FFCB45")}${bau(50, 20, 8, 6, "#E9A821")}`;
  const hop = (mo) => `${o(10, 40, 80, 46, "#7C5CC4", 7)}${o(42, 40, 16, 46, "#FFCB45")}${o(10, 40, 80, 6, "#000", 0, 'opacity=".12"')}${mo ? "" : nap("#9474DB")}`;
  const dau = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${bau(0, 6, 11, 9, "#E9A821")}${t(-13, -5, 4.8, "#E9A821")}${t(-5, -12, 4.8, "#E9A821")}${t(5, -12, 4.8, "#E9A821")}${t(13, -5, 4.8, "#E9A821")}</g>`;
  const to = `${o(0, 0, 100, 76, "#FFF6DC", 7, 'stroke="#E9A821" stroke-width="4"')}${o(7, 7, 86, 62, "none", 4, 'stroke="#F2CE72" stroke-width="2"')}${k("M15 22H85M15 29H85M15 36H85M15 43H85", "#E4CDB8", 1.8)}${k("M29 40V21L49 17V36", "#D23B4B", 3.4)}${bau(24.5, 40.5, 5.4, 4.2, "#D23B4B")}${bau(44.5, 36.5, 5.4, 4.2, "#D23B4B")}${dau(71, 54, .86)}${k("M17 57H45", "#E4CDB8", 3.5)}`;
  const hinh = () => (doc() ? `<svg viewBox="-3 -3 106 82" aria-hidden="true">${to}</svg>` : `<svg viewBox="0 0 100 90" aria-hidden="true">${hop()}</svg>`);
  const CHU = { mo: "Tờ xin bài hát", cho: "Bài hát, đang đợi", nhan: "Bài hát, được nhận lời", doi: "Bài hát, chọn bài khác nha", xong: "Bài hát của bạn" };
  const thanh = () => { const v = e("div", "tiendo"), i = e("i"); i.style.width = `${Math.max(3, Math.min(1, ViXu.kiem / CAN) * 100)}%`; v.append(i); return v; };
  const goiY = () => { const m = Object.keys(GOI_Y).map(Number).filter((x) => ViXu.kiem >= x).at(-1); return m ? GOI_Y[m] : ""; };

  function mo(xong) {
    const x = doc(), h = Phong.mo("yeucau", x ? "Tờ xin bài hát" : "Hộp quà", xong), canh = e("div", "canh"), ve = Phong.om;
    const them = (hinhMon, ...ds) => { canh.innerHTML = ve(hinhMon, "yc"); h.append(canh, ...ds, nut("Quay lại", Phong.dong, "nhe")); };
    const cam = (them1 = "") => `<g class="${them1}"><g transform="translate(82 214) scale(1.36)">${to}</g></g>`, camHop = (lop) => `<g class="${lop}" id="hopqua"><g transform="translate(74 196) scale(1.52)">${hop()}</g></g>`;
    if (!x && !du()) {
      const g = goiY();
      return them(camHop(""), e("h2", "", "Hộp quà này là gì ta?"), e("p", "", `Đủ ${CAN} xu là mở được. Bạn đã kiếm ${ViXu.kiem} xu, đổi đồ khác không bị trừ ở đây.`), thanh(), ...(g ? [e("p", "nho", `Mèo nhắc khéo: ${g}`)] : []));
    }
    if (!x) {
      const b = nut("Mở hộp", () => {
        b.disabled = true; h.classList.add("vui"); ghi({ tt: "mo" });
        canh.querySelector("#hopqua").innerHTML = `<g transform="translate(74 196) scale(1.52)">${hop(true)}</g><g class="bat"><g transform="translate(82 168) scale(1.36)">${to}</g></g>`;
        Phong.phaoGiay(h, 70); setTimeout(() => { if (h.isConnected) mo(xong); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1900);
      });
      return them(camHop("goi-qua"), e("h2", "", `Đủ ${CAN} xu rồi!`), e("p", "", "Mèo ôm hộp này chờ bạn cả năm đó."), b);
    }
    if (x.tt === "cho") return them(cam(), e("h2", "", "Mèo mang đi rồi"), giay(x), e("p", "nho", "Có trả lời thì mèo báo liền."));
    if (x.tt === "nhan") { h.classList.add("vui"); return them(cam(), e("h2", "", "Được nhận lời rồi!"), giay(x)); }
    if (x.tt === "xong") { h.classList.add("vui"); Phong.phaoGiay(h, 50); return them(cam(), e("h2", "", "Bài hát của bạn nè!"), giay(x)); }
    const doi = x.tt === "doi", bai = e("input", "matkhau"), o1 = e("textarea"), bao = e("p", "nho", ""), gui = nut("Đưa mèo mang đi", async () => {
      const ten = bai.value.trim(), chu = o1.value.trim(); if (!ten) { bao.textContent = "Ghi tên bài hát trước đã."; bai.focus(); return; }
      if (!self.CAU_HINH.yeuCau) { bao.textContent = "Mèo chưa mang đi được lúc này. Tờ vẫn là của bạn, lát mở lại nha."; return; }
      gui.disabled = true; bao.textContent = "";
      const kq = await goi("/yeucau/gui", { bai: ten, chu });
      if (kq.ma !== 200) { gui.disabled = false; bao.textContent = "Mạng chập chờn, chữ vẫn còn đây. Bấm lại nha."; return; }
      ghi({ bai: ten, chu, tt: "cho" }); if (h.isConnected) mo(xong);
    });
    bao.setAttribute("role", "status"); bai.maxLength = 80; bai.autocomplete = "off"; bai.placeholder = "Tên bài hát"; bai.setAttribute("aria-label", "Tên bài hát");
    o1.rows = 2; o1.maxLength = 200; o1.placeholder = "Lời nhắn kèm theo, để trống cũng được"; o1.setAttribute("aria-label", "Lời nhắn kèm theo"); o1.value = x.chu || "";
    them(cam(), e("h2", "", doi ? "Chọn bài khác nha" : "Một bài hát cho riêng bạn"), e("p", "", doi ? `Bài "${x.bai}" chưa đàn được. Tờ vẫn là của bạn, ghi bài khác vào nha.` : "Ghi tên bài bạn muốn nghe, bài đó sẽ được đàn cho bạn."), bai, o1, bao, gui);
  }
  const giay = (x) => { const g = e("article", "giaynho"); g.append(e("b", "", x.bai), ...(x.chu ? [e("p", "", x.chu)] : [])); return g; };
  return {
    mo, hinh, thanh, goiY, CAN,
    noi(f) { goi = f; },
    nhan(tt) { const x = doc(); if (x?.bai && CHU[tt] && x.tt !== tt) { ghi({ ...x, tt }); return true; } return false; }, // máy gửi báo trạng thái mới
    get du() { return du(); },
    get daMo() { return !!doc(); },
    get moi() { const x = doc(); return (!x && du()) || x?.tt === "doi"; }, // có việc chờ: hiện trên tờ lịch
    get dong() { return doc() ? CHU[doc().tt] : du() ? "Hộp quà, mở được rồi" : `Hộp quà, ${ViXu.kiem}/${CAN} xu`; },
  };
})();
