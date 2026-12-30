"use strict";
// Thư gửi Bụt Mèo: bụt hiện lên hỏi, con viết, người tặng đọc rồi trả lời bằng lời bụt. Chỉ tải khi mở.
const OngBut = (() => {
  const { e, nut, nho } = Chung, { t, p, k } = But;
  const VI = {
    nha: ["Con nhớ nhà", "Nhà vẫn ở đó đợi con. Nín đi, để bụt về nghĩ cách."],
    sep: ["Con bị sếp mắng", "Sếp nào dám mắng con của bụt? Nín đi, để bụt về nghĩ cách."],
    tien: ["Con hết tiền", "Bụt cũng đang chờ lương đây. Nín đi, để bụt về nghĩ cách."],
    vui: ["Con vui quá nên khóc", "Khóc vì vui thì cứ khóc cho đã đi con. Bụt về kể cho cả xóm nghe."],
    khac: ["Chuyện khác", "Con nín đi, để bụt về nghĩ cách."],
  };
  const DO = { quaithao: ["mu", "Nón quai thao"], sen: ["mu", "Hoa sen cài tóc"], tuthan: ["ao", "Áo tứ thân"] };
  const LOI = { 0: "Mất mạng rồi. Chữ của con vẫn còn đây, lát con gửi lại nha.", 429: "Hôm nay con gửi nhiều thư quá, bụt đọc không kịp. Mai con viết tiếp nha.", 423: "Hôm nay mèo đi vắng, bụt cũng đi tìm mèo rồi. Mai con quay lại.", 410: "Hết năm rồi con. Bụt chỉ giữ thư cũ cho con đọc lại thôi." };
  let h = null, goi, xong, la = [];

  // ---------- hình bụt: chính con mèo đang nuôi, thêm râu, áo thụng, gậy trúc ----------
  const hinh = (ve, khoi) => {
    const c = { ...Meo.chon, ao: "but", mu: "khong", kinh: "khong", co: "khong", khuyen: "khong" };
    const sau = t(150, 112, 124, "#FFE9A8", 'opacity=".5"') + t(150, 112, 98, "#FFF3CC", 'opacity=".75"') + k("M247 356L247 60", "#A9743F", 9) + k("M247 60C247 34 212 34 214 58C216 72 234 68 232 57", "#A9743F", 9) + k("M243 120H251M243 190H251M243 270H251", "#7E5228", 3);
    const rau = p("M96 156C104 150 122 150 134 157Q150 147 166 157C178 150 196 150 204 156C212 196 186 226 150 286C114 226 88 196 96 156Z", "#fff", 'stroke="#DCE3EA" stroke-width="3" stroke-linejoin="round"') + k("M124 178Q128 206 146 240M176 178Q172 206 154 240M150 182V226", "#DCE3EA", 3.5) + p("M150 157C136 146 118 150 108 164C124 170 142 168 150 161C158 168 176 170 192 164C182 150 164 146 150 157Z", "#fff", 'stroke="#DCE3EA" stroke-width="3" stroke-linejoin="round"') + p("M143 137Q150 133.500 157 137Q156.500 144 150 146Q143.500 144 143 137Z", "#E8655A");
    const may = k("M88 98Q104 84 124 94M212 98Q196 84 176 94", "#fff", 9) + k("M88 98Q104 84 124 94M212 98Q196 84 176 94", "#DCE3EA", 2);
    return `<svg viewBox="${VeMeo.KHUNG.dung}" role="img" aria-label="Bụt Mèo">${sau}${VeMeo.dung(c, "bt", true, false, { T: [[86, 226], [112, 250]], P: [[228, 226], [247, 196]], ve })}${rau}${may}${khoi ? `<g class="khoi">${[[70, 320, 44], [130, 338, 52], [196, 334, 50], [244, 312, 42], [100, 262, 40], [206, 258, 42], [150, 210, 46], [150, 296, 56]].map(([x, y, r], i) => t(x, y, r, i % 2 ? "#fff" : "#F3F6FA", `style="--i:${i}"`)).join("")}</g>` : ""}</svg>`;
  };
  function dung(ve, khoi) { const d = e("div", "canh butmeo"); d.innerHTML = hinh(ve, khoi); return d; }
  const noi = (chu) => e("p", "loibut", chu);
  const veHop = () => nut("Quay lại hộp thư", () => { Phong.dong(); }, "nhe");
  const hanXoa = () => { const [y, m, d] = self.CAU_HINH.ngayCuoi.split("-").map(Number); return new Date() >= new Date(y, m - 1, d - 7) ? e("p", "nho nhac", `Sau ngày ${d}/${m}/${y} thư sẽ được xóa hết. Con nhớ lưu lại nha.`) : null; };
  const dat = (...ds) => { h.replaceChildren(...ds.filter(Boolean)); h.scrollTo(0, 0); };

  async function mo(goiMay, luc) {
    goi = goiMay; xong = luc;
    h = Phong.mo("but", "Thư gửi Bụt", () => { h = null; xong(); });
    const cho = noi("Bụt đang tới, con đợi chút…"); dat(dung("cuoi", true), cho);
    const kq = await goi("/but/doc", {});
    if (!h) return;
    la = kq.la ?? [];
    if (!nho.lay("but-hieu")) return gioiThieu();
    const xem = Number(nho.lay("but-xem") || 0), moi = la.filter((x) => x.ben === "but" && x.id > xem).at(-1);
    if (moi) doc(moi, true); else viet(kq.ma === 200 ? "" : kq.ma === 0 ? "Đang mất mạng. Con cứ viết, có mạng rồi gửi." : "");
  }
  function gioiThieu() {
    const g = e("article", "giaynho"), ds = ["Bụt Mèo là hình của mèo. Người đọc thư và trả lời con là người tặng lịch này, người thật chứ không phải máy.", "Có lúc bụt hỏi thêm AI để tìm lời, nhưng câu gửi cho con là do người thật viết.", "Thư giữ tới hết năm lịch rồi xóa."];
    for (const x of ds) g.append(e("p", "", x));
    dat(dung("cuoi", true), e("h2", "", "Bụt nói thật với con nè"), g, nut("Dạ, con hiểu", () => { nho.ghi("but-hieu", "1"); const moi = la.filter((x) => x.ben === "but").at(-1); moi ? doc(moi, true) : viet(); }), veHop());
  }

  // ---------- viết ----------
  function viet(loi) {
    const nhap = nho.doc("but-nhap", {});
    let vi = nhap.vi || null;
    const chon = e("div", "chonvi"), o = e("textarea"), bao = e("p", "nho", loi || ""); bao.setAttribute("role", "status");
    o.rows = 4; o.maxLength = 3000; o.placeholder = "Dạ thưa bụt…"; o.value = nhap.chu || ""; o.setAttribute("aria-label", "Thư gửi Bụt");
    const cat = () => nho.ghi("but-nhap", JSON.stringify({ vi, chu: o.value }));
    o.oninput = cat;
    for (const [ma, [chu]] of Object.entries(VI)) {
      const b = nut(chu, () => { vi = vi === ma ? null : ma; for (const x of chon.children) x.setAttribute("aria-pressed", x === b && vi === ma); cat(); }, "vi");
      b.setAttribute("aria-pressed", vi === ma); chon.append(b);
    }
    const gui = nut("Thưa bụt", async () => {
      const chu = o.value.trim();
      if (!chu && (!vi || vi === "khac")) { bao.textContent = "Con chọn một chuyện, hoặc viết cho bụt vài chữ đã."; return; }
      const ma = nho.doc("but-nhap", {}).ma || (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`); // gửi lại vẫn cùng một mã nên không thành hai lá
      nho.ghi("but-nhap", JSON.stringify({ vi, chu: o.value, ma }));
      gui.disabled = true; gui.textContent = "Bụt đang cầm thư…"; bao.textContent = "";
      const kq = await goi("/but/gui", { ma, vi: vi || "khac", chu });
      if (kq.ma === 200) nho.xoa("but-nhap");
      if (!h) return;
      gui.disabled = false; gui.textContent = "Thưa bụt";
      if (kq.ma !== 200) { bao.textContent = LOI[kq.ma] || LOI[0]; return; }
      la.unshift({ id: kq.id, ben: "con", vi: vi || "khac", chu, luc: Date.now() });
      kq.gap ? nang() : guiRoi(vi || "khac");
    });
    const coThu = la.length > 0;
    dat(dung("tron", true), noi("Vì sao con khóc?"), chon, o, bao, gui, e("p", "nho", "Bụt trả lời trong ngày. Chuyện gấp thì con gọi thẳng cho người tặng lịch."), hanXoa(), coThu ? nut(`Thư cũ (${la.length})`, () => thuCu(), "nhe") : null, veHop());
  }
  function guiRoi(vi) {
    h.classList.add("vui"); setTimeout(() => h?.classList.remove("vui"), 2400);
    dat(dung("cuoi"), noi(VI[vi][1]), e("p", "nho", "Bụt trả lời trong ngày. Có thư là mèo gọi con liền."), nut("Dạ, con cảm ơn bụt", () => Phong.dong()), nut("Con thưa thêm", () => viet(), "nhe"));
  }
  // Thư nặng nề: bỏ giọng đùa, nhắc gọi người thật
  function nang() {
    dat(dung("tron"), e("h2", "", "Bụt đọc rồi, và bụt lo cho con"), e("p", "", "Bụt đã báo cho người tặng lịch đọc ngay. Nhưng thư có thể tới chậm, con đừng ngồi đợi một mình."), e("p", "", "Con gọi liền cho người tặng lịch, hoặc người con tin nhất đang ở gần. Nếu con thấy mình không an toàn, gọi số khẩn cấp nơi con đang ở."), nut("Con hiểu rồi", () => Phong.dong()), nut("Con thưa thêm", () => viet(), "nhe"));
  }

  // ---------- đọc thư trả lời và nhận phép ----------
  const daNhan = (x) => nho.doc("but-phep", []).includes(x.id);
  const tenPhep = (f) => f.loai === "xu" ? `${f.so} xu cho tiệm` : f.loai === "do" ? `${DO[f.do]?.[1] ?? "Món đồ"} cho mèo` : "Một phiếu cào";
  async function nhanPhep(x) {
    if (daNhan(x)) return "";
    const f = x.phep, co = nho.doc("do-but", []);
    let cau;
    if (f.loai === "phieu") { await So.catMon("phieu", [{ id: `but-${x.id}`, tu: "2000-01-01", chu: f.chu }]); cau = "Phiếu nằm trên tờ lịch rồi. Con ra cào đi."; }
    else if (f.loai === "do" && DO[f.do] && !co.includes(f.do)) { nho.ghi("do-but", JSON.stringify([...co, f.do])); Meo.mac({ [DO[f.do][0]]: f.do }); cau = `Mèo mặc liền rồi đó. Muốn đổi thì con vào phòng thay đồ.`; }
    else { nho.ghi("xu-but", Number(nho.lay("xu-but") || 0) + (f.so || 10)); cau = "Xu vô hũ rồi. Con ghé tiệm coi đi."; }
    nho.ghi("but-phep", JSON.stringify([...nho.doc("but-phep", []), x.id]));
    return cau;
  }
  function doc(x, moi) {
    if (moi) nho.ghi("but-xem", x.id);
    const goc = la.find((y) => y.id === x.tra), g = e("article", "lathu");
    if (goc) g.append(e("p", "thua", `Con thưa: ${[goc.vi && goc.vi !== "khac" ? VI[goc.vi]?.[0] : "", goc.chu].filter(Boolean).join(". ")}`));
    for (const d of x.chu.split("\n").filter((s) => s.trim())) g.append(e("p", "", d));
    g.append(e("p", "ky", "Bụt"));
    const phep = x.phep && !daNhan(x) ? nut(`Nhận phép: ${tenPhep(x.phep)}`, async () => {
      phep.disabled = true;
      try { const cau = await nhanPhep(x); if (!h) return; phep.replaceWith(e("p", "", cau)); h.classList.add("vui"); Phong.phaoGiay(h, 50); } catch { phep.disabled = false; }
    }) : null;
    dat(dung("cuoi", moi), noi(moi ? "Bụt hiện lên đây con." : "Lời bụt hôm trước nè."), g, phep, nut("Con thưa bụt tiếp", () => viet(), phep ? "nhe" : ""), nut(moi ? "Dạ, con cảm ơn bụt" : "Thư cũ", () => (moi ? Phong.dong() : thuCu()), "nhe"));
  }
  const ngay = (luc) => new Date(luc).toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });
  function thuCu() {
    const ds = e("div", "dsthu");
    for (const x of la) {
      const b = nut("", () => (x.ben === "but" ? doc(x) : docCon(x)), `dong ${x.ben}`);
      b.append(e("b", "", x.ben === "but" ? "Bụt" : "Con"), e("span", "", x.chu || VI[x.vi]?.[0] || ""), e("i", "", `${ngay(x.luc)}${x.phep && !daNhan(x) ? " · còn phép chưa nhận" : ""}`)); ds.append(b);
    }
    dat(e("h2", "", "Thư của con với bụt"), hanXoa(), ds, nut("Lưu thư ra tệp", () => luu()), nut("Quay lại", () => viet(), "nhe"));
  }
  function docCon(x) { const g = e("article", "lathu"); g.append(e("h2", "", VI[x.vi]?.[0] || "Con thưa bụt")); for (const d of (x.chu || "").split("\n").filter(Boolean)) g.append(e("p", "", d)); dat(e("p", "nho", ngay(x.luc)), g, nut("Thư cũ", () => thuCu())); }
  function luu() {
    const chu = [...la].reverse().map((x) => `=== ${ngay(x.luc)}, ${x.ben === "but" ? "Bụt" : "Con"} ===\n${[x.ben === "con" && x.vi !== "khac" ? VI[x.vi]?.[0] : "", x.chu].filter(Boolean).join("\n")}`).join("\n\n");
    return Chung.gui(new File([`Thư gửi Bụt, Phú Bà 365\n\n${chu}\n`], "thu-gui-but.txt", { type: "text/plain" })).catch(() => {});
  }
  // trang nhật ký chép sang: chỉ điền sẵn vào ô, con vẫn tự bấm gửi
  const nhapSan = (chu) => nho.ghi("but-nhap", JSON.stringify({ vi: "khac", chu: chu.slice(0, 3000) }));
  return { mo, nhapSan, VI, DO, hinh, get dangMo() { return !!h; } };
})();
