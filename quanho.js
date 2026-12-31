"use strict";
// Hai quà nhỏ theo số xu đã kiếm: 100 xu được hỏi một câu, 200 xu được ra đề một tấm ảnh. Đổi đồ khác không làm giảm.
// Phần gửi đi tắt chung với hộp quà (yeuCau trong config.js) cho tới khi máy gửi có đường /quanho/gui.
const QuaNho = (() => {
  const { e, nut, nho } = Chung, { o, t, e: bau, k, p } = But;
  const chanMeo = (x, y, s, m = "#E9A821") => `<g transform="translate(${x} ${y}) scale(${s})">${bau(0, 6, 11, 9, m)}${t(-13, -5, 4.8, m)}${t(-5, -12, 4.8, m)}${t(5, -12, 4.8, m)}${t(13, -5, 4.8, m)}</g>`;
  const DS = {
    hoi: { can: 100, ten: "Một câu hỏi thật", loi: "Hỏi một câu bất kỳ, bạn sẽ được trả lời thật.", nhan: "Câu hỏi của bạn", goi: "Bạn muốn biết điều gì?", tra: "Câu trả lời nè!", gan: "Câu hỏi đang trên đường",
      ve: `${p("M8 6H84Q92 6 92 14V52Q92 60 84 60H44L26 76V60H16Q8 60 8 52V14Q8 6 16 6Z", "#5DB4EE")}${p("M8 6H84Q92 6 92 14V20H8Z", "#fff", 'opacity=".18"')}${k("M39 26Q40 16 50 16T61 26Q61 32 50 37V42", "#fff", 6.5)}${t(50, 51, 4, "#fff")}` },
    anh: { can: 200, ten: "Một tấm ảnh theo đề", loi: "Bạn ra đề, sẽ có một tấm ảnh chụp đúng đề gửi lại cho bạn.", nhan: "Đề bài của bạn", goi: "Ví dụ: một thứ màu vàng", tra: "Ảnh theo đề của bạn nè!", gan: "Đề bài đang trên đường",
      ve: `${o(8, 20, 84, 54, "#4A4350", 10)}${p("M32 20L38 8H62L68 20Z", "#4A4350")}${o(8, 32, 84, 10, "#E8505F")}${t(50, 47, 21, "#FFF3E0")}${t(50, 47, 15, "#5DB4EE")}${t(50, 47, 8, "#2F6FA3")}${t(44, 41, 4, "#fff", 'opacity=".85"')}${o(74, 24, 11, 6, "#FFCB45", 2)}` },
  };
  const tat = () => nho.doc("qua-nho", {}), doc = (id) => tat()[id] || null, ghi = (id, x) => nho.ghi("qua-nho", JSON.stringify({ ...tat(), [id]: x }));
  const du = (id) => ViXu.kiem >= DS[id].can;
  const daXem = () => nho.doc("qua-nho-xem", []);
  let goi = async () => ({ ma: 0 });
  const hinh = (id) => `<svg viewBox="0 0 100 82" aria-hidden="true">${DS[id].ve}</svg>`;
  const dong = (id) => { const x = doc(id); return x?.tt === "xong" ? DS[id].tra : x ? DS[id].gan : DS[id].ten; };
  const giay = (chu) => { const g = e("article", "giaynho"); g.append(e("p", "", chu)); return g; };

  function mo(id, xong) {
    if (du(id) && !doc(id)) nho.ghi("qua-nho-xem", JSON.stringify([...new Set([...daXem(), id])])); // mở xem một lần rồi thì thôi nhắc trên tờ lịch
    const q = DS[id], x = doc(id), h = Phong.mo("quanho", q.ten, xong), canh = e("div", "canh"), ds = [];
    canh.innerHTML = Phong.om(`<g transform="translate(80 206) scale(1.4)">${q.ve}</g>`, "qn");
    if (x?.tt === "xong") {
      h.classList.add("vui"); ds.push(e("h2", "", q.tra), giay(x.chu));
      if (x.anh) { const a = e("img", "anhqua"); a.src = x.anh; a.alt = `Ảnh theo đề: ${x.chu}`; ds.push(a); }
      if (x.dap) ds.push(e("p", "loidap", x.dap));
    } else if (x) ds.push(e("h2", "", "Mèo mang đi rồi"), giay(x.chu), e("p", "nho", "Có trả lời thì mèo báo liền."));
    else if (!du(id)) {
      const v = e("div", "tiendo"), i = e("i"); i.style.width = `${Math.max(3, ViXu.kiem / q.can * 100)}%`; v.append(i);
      ds.push(e("h2", "", q.ten), e("p", "", `${q.loi} Đủ ${q.can} xu là dùng được.`), v, e("p", "nho", `Bạn đã kiếm ${ViXu.kiem} xu, đổi đồ khác không bị trừ ở đây.`));
    } else {
      const o1 = e("textarea"), bao = e("p", "nho", ""), gui = nut("Đưa mèo mang đi", async () => {
        const chu = o1.value.trim(); if (!chu) { bao.textContent = "Viết vài chữ trước đã."; o1.focus(); return; }
        if (!self.CAU_HINH.yeuCau) { bao.textContent = "Mèo chưa mang đi được lúc này. Quà vẫn là của bạn, lát mở lại nha."; return; }
        gui.disabled = true; bao.textContent = "";
        const kq = await goi("/quanho/gui", { loai: id, chu });
        if (kq.ma !== 200) { gui.disabled = false; bao.textContent = "Mạng chập chờn, chữ vẫn còn đây. Bấm lại nha."; return; }
        ghi(id, { chu, tt: "cho" }); if (h.isConnected) mo(id, xong);
      });
      bao.setAttribute("role", "status"); o1.rows = 3; o1.maxLength = 300; o1.placeholder = q.goi; o1.setAttribute("aria-label", q.nhan);
      ds.push(e("h2", "", q.ten), e("p", "", `${q.loi} Chỉ một lần thôi, cứ nghĩ cho kỹ.`), o1, bao, gui);
    }
    h.append(canh, ...ds, nut("Quay lại", Phong.dong, "nhe"));
  }
  return {
    DS, mo, hinh, dong, du,
    noi(f) { goi = f; },
    nhan(id, them) { const x = doc(id); if (!x) return false; ghi(id, { ...x, ...them, tt: "xong" }); return true; }, // máy gửi báo có trả lời
    daGui: (id) => !!doc(id),
    get moi() { return Object.keys(DS).filter((id) => du(id) && !doc(id) && !daXem().includes(id)); }, // vừa đủ xu, chưa mở xem lần nào
  };
})();
