"use strict";
// Hộp của bụt: chỉ máy của người tặng thấy. Đọc thư, nhờ AI gợi ý nếu muốn, rồi tự viết lời bụt.
const HopBut = (() => {
  const { e, nut, nho } = Chung;
  let h = null, goi, la = [];
  const ngay = (luc) => new Date(luc).toLocaleString("vi-VN", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
  const dau = (x) => [x.vi && x.vi !== "khac" ? OngBut.VI[x.vi]?.[0] : "", x.chu].filter(Boolean).join(". ");
  const day = (...ds) => { const d = e("div", "day"); d.append(...ds); return d; };
  async function mo(goiMay, xong) {
    goi = goiMay; h = Phong.mo("hopthu hopbut", "Hộp của bụt", () => { h = null; xong(); });
    h.append(e("h2", "", "Hộp của bụt"), e("p", "", "Đang lấy thư…"));
    await tai();
  }
  async function tai() {
    const kq = await goi("/but/hop", {});
    if (!h) return;
    if (kq.ma !== 200) { h.replaceChildren(e("h2", "", "Hộp của bụt"), e("p", "", kq.ma === 403 ? "Máy này chưa được vào hộp. Ghi danh lại bằng mật khẩu của người tặng." : "Chưa lấy được thư. Kiểm tra mạng rồi thử lại."), day(nut("Thử lại", tai), nut("Về lịch", Phong.dong, "nhe"))); return; }
    la = kq.la; nho.ghi("but-tang-xem", Math.max(0, ...la.filter((x) => x.ben === "con").map((x) => x.id))); ds();
  }
  function ds() {
    const con = la.filter((x) => x.ben === "con"), traRoi = new Set(la.filter((x) => x.ben === "but").map((x) => x.tra)), cho = con.filter((x) => !traRoi.has(x.id)).length, khung = e("div", "dsthu");
    for (const x of con) {
      const b = nut("", () => doc(x), `dong${traRoi.has(x.id) ? "" : " doi"}${x.gap ? " gap" : ""}`);
      b.append(e("b", "", `${x.gap ? "Đọc ngay! " : ""}${x.luong === "thu" ? "Thư thử" : "Thư của bạn ấy"}`), e("span", "", dau(x)), e("i", "", `${ngay(x.luc)} · ${traRoi.has(x.id) ? "đã trả lời" : "chưa trả lời"}`)); khung.append(b);
    }
    h.replaceChildren(e("h2", "", "Hộp của bụt"), e("p", "nho", con.length ? (cho ? `${cho} lá đang đợi bụt trả lời.` : "Trả lời hết rồi, bụt nghỉ được.") : "Chưa có lá nào. Muốn thử thì tự viết một lá ở mục Thư gửi Bụt."), khung, day(nut("Về lịch", Phong.dong)));
    h.scrollTo(0, 0);
  }
  function doc(x) {
    const khoa = `but-tra-${x.id}`, nhap = nho.doc(khoa, {}), g = e("article", "lathu"), o = e("textarea"), bao = e("p", "nho"), phep = e("select"), phieu = e("input"); bao.setAttribute("role", "status");
    g.append(e("h2", "", OngBut.VI[x.vi]?.[0] || "Con thưa bụt")); for (const d of (x.chu || "(không viết gì thêm)").split("\n").filter(Boolean)) g.append(e("p", "", d));
    const cu = la.filter((y) => y.tra === x.id).reverse().map((y) => { const c = e("article", "lathu tra"); c.append(e("p", "thua", `Bụt đã trả lời, ${ngay(y.luc)}`)); for (const d of y.chu.split("\n").filter(Boolean)) c.append(e("p", "", d)); return c; });
    o.rows = 6; o.maxLength = 3000; o.placeholder = "Con à, bụt nghe rồi…"; o.value = nhap.chu || ""; o.setAttribute("aria-label", "Lời bụt");
    phep.setAttribute("aria-label", "Ban phép"); phep.append(new Option("Không ban phép", ""), new Option("10 xu cho tiệm", "xu"), ...Object.entries(OngBut.DO).map(([ma, [, ten]]) => new Option(`Đồ cho mèo: ${ten}`, ma)), new Option("Phiếu của bạn (tự ghi)", "phieu")); phep.value = nhap.phep || "";
    phieu.placeholder = "Phiếu ghi gì? Ví dụ: 1 bữa cơm nhà"; phieu.maxLength = 60; phieu.value = nhap.phieu || ""; phieu.setAttribute("aria-label", "Nội dung phiếu"); phieu.hidden = phep.value !== "phieu";
    const cat = () => { phieu.hidden = phep.value !== "phieu"; nho.ghi(khoa, JSON.stringify({ chu: o.value, phep: phep.value, phieu: phieu.value })); };
    o.oninput = phep.onchange = phieu.oninput = cat;
    const chep = nut("Chép để hỏi AI", async () => {
      const loi = `Giúp tôi viết một lá thư trả lời ngắn, dưới 120 chữ, bằng giọng ông Bụt trong truyện cổ tích: gọi người nhận là "con", xưng "bụt", ấm áp, hơi dí dỏm, không giảng đạo lý, không hứa điều bụt không làm được. Đưa hai phương án.\n\nThư nhận được:\n"""\n${dau(x)}\n"""`;
      try { await navigator.clipboard.writeText(loi); bao.textContent = "Đã chép. Trước khi dán, xóa tên người và chi tiết riêng nha."; } catch { bao.textContent = "Máy không cho chép. Bôi đen thư rồi chép tay giúp bụt."; }
    }, "nhe");
    const gui = nut("Gửi lời bụt", async () => {
      const chu = o.value.trim();
      if (!chu) { o.focus(); return; }
      if (phep.value === "phieu" && !phieu.value.trim()) { phieu.focus(); bao.textContent = "Phiếu chưa ghi gì."; return; }
      const ma = nho.doc(khoa, {}).ma || (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`); cat(); nho.ghi(khoa, JSON.stringify({ ...nho.doc(khoa, {}), ma }));
      gui.disabled = true; bao.textContent = "Đang gửi…";
      const f = phep.value, kq = await goi("/but/tra", { ma, id: x.id, chu, phep: !f ? null : f === "xu" ? { loai: "xu" } : f === "phieu" ? { loai: "phieu", chu: phieu.value.trim() } : { loai: "do", do: f } });
      if (kq.ma === 200) nho.xoa(khoa);
      if (!h) return;
      gui.disabled = false;
      if (kq.ma !== 200) { bao.textContent = "Chưa gửi được. Chữ vẫn còn đây, kiểm tra mạng rồi bấm lại."; return; }
      h.replaceChildren(e("h2", "", "Bụt gửi rồi"), e("p", "", kq.hoan ? "Chỗ bạn ấy đang khuya hoặc đang là ngày mèo đi vắng. Thư nằm sẵn trong app, còn thông báo thì để sáng hôm sau." : "Bạn ấy sẽ nhận được thông báo."), day(nut("Về hộp của bụt", tai)));
    });
    h.replaceChildren(e("p", "nho", `${x.luong === "thu" ? "Thư thử" : "Thư của bạn ấy"}, ${ngay(x.luc)}`), ...(x.gap ? [e("p", "nhac", "Thư này có lời đáng lo. Gọi cho bạn ấy ngay, đừng chỉ trả lời thư.")] : []), g, ...cu, chep, o, phep, phieu, bao, day(gui, nut("Quay lại", ds, "nhe")));
    h.scrollTo(0, 0);
  }
  return { mo, tai: () => h && tai() };
})();
