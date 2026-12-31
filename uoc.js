"use strict";
// Điều ước sinh nhật: viết xong đưa mèo giữ, bóc hết tờ cuối mới được mở. Chỉ nằm trong máy này.
const Uoc = (() => {
  const { e, nut } = Chung, { o, p, k, t, e: b } = But, CUOI = self.CAU_HINH?.ngayCuoi || "2028-02-05";
  const sao = (x, y, r, m) => p(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .5 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z", m, 'stroke-linejoin="round"');
  const hu = (co, dong) => `<svg x="94" y="198" width="112" height="131" viewBox="0 0 120 140" aria-hidden="true">${b(60, 132, 42, 5, "#000", 'opacity=".12"')}${p("M22 44Q14 52 14 64V112a18 18 0 0 0 18 18h56a18 18 0 0 0 18-18V64Q106 52 98 44Z", "#E9F5FA", 'stroke="#C9E2ED" stroke-width="2.500"')}${co ? `<g class="saouoc">${sao(60, 90, 24, "#FFCB45")}</g>` : ""}${sao(34, 74, 5, "#FF8FA8")}${sao(88, 70, 6, "#A98BEB")}${sao(84, 112, 5, "#59B8A6")}${k("M26 62V104", "#fff", 5, 'opacity=".9"')}${o(24, 34, 72, 11, "#F7FCFE", 5, 'stroke="#C9E2ED" stroke-width="2"')}${dong ? o(22, 16, 76, 21, "#E8425A", 7) + k("M34 22V31M48 22V31M62 22V31M76 22V31M88 22V31", "#C92F45", 3) : ""}</svg>`;
  const lay = () => Chung.nho.doc("dieu-uoc", null);
  const con = () => { const [y, m, d] = CUOI.split("-").map(Number); return Math.max(0, Math.round((new Date(y, m - 1, d) - new Date(new Date().setHours(0, 0, 0, 0))) / 864e5)); };
  const xongNam = () => Kho.ngay >= CUOI || (con() === 0 && new Date() > new Date(`${CUOI}T23:59:59`));

  function viet(h, xong) {
    const hinh = e("div", "hu"); hinh.innerHTML = hu(false, false);
    const o1 = e("textarea"); o1.maxLength = 200; o1.rows = 3; o1.placeholder = "Tuổi này tôi ước…"; o1.setAttribute("aria-label", "Điều ước");
    const dua = nut("Đưa mèo giữ", () => {
      const chu = o1.value.trim();
      if (!chu) { o1.focus(); return; }
      Chung.nho.ghi("dieu-uoc", JSON.stringify({ chu, mo: false }));
      navigator.storage?.persist?.().catch(() => {});
      hinh.className = "canh"; hinh.innerHTML = Phong.om(hu(true, true)); h.classList.add("vui");
      h.replaceChildren(hinh, e("h2", "", "Mèo giữ rồi nha"), e("p", "", "Bóc xong tờ cuối, 05/02/2028, mèo trả lại."), nut("Về lịch", Phong.dong));
      Phong.phaoGiay(h, 50);
      xong();
    });
    h.className = "phong uoc"; h.replaceChildren(hinh, e("h2", "", "Viết điều ước ra đây"), e("p", "nho", "Chỉ lưu trên máy bạn. Hết năm mèo mới trả lại."), o1, dua, nut("Ước thầm thôi", () => { xong(); Phong.dong(); }, "nhe"));
  }
  function tra(xong) {
    const x = lay(); if (!x) return;
    const h = Phong.mo("uoc", "Mèo trả điều ước", xong), hinh = e("div", "canh");
    hinh.innerHTML = Phong.om(`<g class="goi-qua">${hu(true, true)}</g>`);
    const mo = nut("Mở hũ", () => {
      Chung.nho.ghi("dieu-uoc", JSON.stringify({ ...x, mo: true }));
      h.classList.add("vui");
      const to = e("article", "giaynho"), dap = e("p", "", "Thành thật chưa?"); to.append(e("p", "", x.chu));
      const tl = (cau) => { dap.textContent = cau; hai.replaceWith(nut("Về lịch", Phong.dong)); Phong.phaoGiay(h, 60); };
      const hai = e("div", "hai"); hai.append(nut("Thành rồi!", () => tl("Biết ngay mà. Vậy là khao nha.")), nut("Đang tới", () => tl("Vậy mèo giữ tiếp phần may mắn cho bạn.")));
      h.replaceChildren(e("h2", "", "Điều ước hôm sinh nhật"), Phong.lo(to), dap, hai);
      Phong.phaoGiay(h, 60);
    });
    h.append(hinh, e("h2", "", "Trọn một năm rồi"), e("p", "", "Mèo trả lại điều ước bạn gửi hôm sinh nhật nè."), mo);
  }
  function xem(xong) { // từ hộp thư
    const x = lay(), h = Phong.mo("uoc", "Điều ước", xong), hinh = e("div", "canh");
    hinh.innerHTML = Phong.om(hu(true, true));
    if (x.mo) { const to = e("article", "giaynho"); to.append(e("p", "", x.chu)); h.classList.add("vui"); h.append(e("h2", "", "Điều ước hôm sinh nhật"), Phong.lo(to)); }
    else h.append(hinh, e("h2", "", "Mèo đang giữ"), e("p", "", `Còn ${con()} ngày nữa mới mở được. Năn nỉ mèo cũng không đưa đâu.`));
    h.append(nut("Quay lại", Phong.dong));
  }
  const treo = (ve) => ({ khoa: "uoc", lop: "lon", hinh: hu(true, true), ten: "Điều ước hôm sinh nhật, chạm để nhận lại", loi: "Điều ước của bạn nè!", cham: () => tra(ve) }); // miếng dán trên tờ cuối
  return { viet, tra, xem, treo, hu, get co() { return !!lay(); }, get daMo() { return !!lay()?.mo; }, get toiHan() { const x = lay(); return !!x && !x.mo && xongNam(); } };
})();
