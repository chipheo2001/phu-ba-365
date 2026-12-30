"use strict";
// Nhật ký của mèo: chỉ nằm trong máy này, không gửi đi đâu. Mỗi ngày một trang. Chỉ tải khi mở.
const NhatKy = (() => {
  const { e, nut, nho } = Chung, { k, p } = But, TEP = new URL("./nhatky.json", location.href).href;
  const MAT = { vui: ["Vui", "cuoi"], yen: ["Bình yên", "tron"], met: ["Mệt", "ngu"], buon: ["Buồn", "tron"], buc: ["Bực", "tron"] };
  const THEM = (net) => ({ buon: k("M84 104Q102 98 122 86M216 104Q198 98 178 86", net, 5.5) + p("M94 142q-9 16 0 20q9-4 0-20zM206 142q-9 16 0 20q9-4 0-20z", "#62B5E8"), buc: k("M86 92L126 106M214 92L174 106", net, 7) + k("M222 58l12 -4l2 -12M246 62l-10 6l4 12", "#E8425A", 5) });
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  let h = null, xong, so = null, anh = {}, thang, dangGhi = Promise.resolve(), guiBut;

  // ---------- cất trong máy: một tệp riêng, không dính tới sổ lịch ----------
  // Tệp hỏng thì báo lỗi chứ không coi như trống, để khỏi ghi đè mất cả cuốn
  async function doc() { const r = await (await caches.open("nhatky")).match(TEP); return r ? r.json() : { trang: {} }; }
  const ghi = () => (dangGhi = dangGhi.catch(() => {}).then(async () => (await caches.open("nhatky")).put(TEP, new Response(JSON.stringify(so), { headers: { "Content-Type": "application/json" } }))));

  const veMat = (ma) => anh[ma] ??= URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="36 4 228 190" width="228" height="190">${VeMeo.dau({ ...Meo.chon, mu: "khong", kinh: "khong", khuyen: "khong" }, `nk${ma}`, true, MAT[ma][1])}${THEM(VeMeo.LOAI[0][2][Meo.chon.long].net || "#3E2012")[ma] ?? ""}</svg>`], { type: "image/svg+xml" }));
  const hinhMat = (ma) => { const a = e("img"); a.src = veMat(ma); a.alt = MAT[ma][0]; return a; };
  const day = (...ds) => { const d = e("div", "day"); d.append(...ds); return d; };
  const viet = (d) => d.toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric", year: "numeric" });

  async function mo(luc, sangBut) {
    xong = luc; guiBut = sangBut;
    h = Phong.mo("hopthu nhatky", "Nhật ký", () => { h = null; for (const x of Object.values(anh)) URL.revokeObjectURL(x); anh = {}; xong(); });
    try { so = await doc(); } catch { h?.append(e("h2", "", "Nhật ký"), e("p", "", "Chưa mở được cuốn nhật ký. Tắt app mở lại thử, đừng xóa app nha."), day(nut("Quay lại", Phong.dong))); return; }
    if (!h) return;
    const d = new Date(); thang = new Date(d.getFullYear(), d.getMonth(), 1);
    if (!nho.lay("nk-hieu")) gioiThieu(); else cuon();
  }
  function gioiThieu() {
    const g = e("article", "giaynho");
    for (const x of ["Nhật ký chỉ nằm trong điện thoại này. Không ai khác đọc được, kể cả người tặng lịch.", "Đổi lại, xóa app hay mất máy là mất nhật ký. Lâu lâu nhớ lưu ra tệp giúp mèo.", "Ai cầm điện thoại đã mở khóa của bạn thì vẫn xem được."]) g.append(e("p", "", x));
    h.replaceChildren(e("h2", "", "Mèo giữ nhật ký cho bạn"), g, day(nut("Mèo giữ đi", () => { nho.ghi("nk-hieu", "1"); cuon(); })));
  }

  // ---------- cuốn nhật ký theo tháng ----------
  function cuon() {
    const nay = iso(new Date()), y = thang.getFullYear(), m = thang.getMonth(), luoi = e("div", "thangnk"), dem = Object.keys(so.trang).length;
    const dau = e("div", "dauthang"), lui = nut("‹", () => { thang = new Date(y, m - 1, 1); cuon(); }, "mui"), toi = nut("›", () => { thang = new Date(y, m + 1, 1); cuon(); }, "mui");
    lui.setAttribute("aria-label", "Tháng trước"); toi.setAttribute("aria-label", "Tháng sau"); toi.disabled = iso(new Date(y, m + 1, 1)) > nay;
    lui.disabled = !Object.keys(so.trang).some((x) => x < iso(thang)) && iso(thang) <= nay.slice(0, 8) + "01" && dem === 0;
    dau.append(lui, e("h2", "", `Tháng ${m + 1}, ${y}`), toi);
    for (const x of ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]) luoi.append(e("span", "thu", x));
    for (let i = (thang.getDay() + 6) % 7; i > 0; i--) luoi.append(e("span"));
    for (let i = 1, het = new Date(y, m + 1, 0).getDate(); i <= het; i++) {
      const ma = iso(new Date(y, m, i)), x = so.trang[ma], b = nut("", () => trang(ma), `ngaynk${ma === nay ? " nay" : ""}${x ? " co" : ""}`);
      b.disabled = ma > nay; b.setAttribute("aria-label", `Ngày ${i}${x ? ", đã viết" : ""}`);
      if (x?.mat) b.append(hinhMat(x.mat)); b.append(e("i", "", String(i))); luoi.append(b);
    }
    const lauRoi = dem >= 5 && Date.now() - Number(nho.lay("nk-luu") || so.tu || 0) > 30 * 864e5;
    h.replaceChildren(dau, luoi, e("p", lauRoi ? "nho nhac" : "nho", lauRoi ? "Hơn một tháng chưa lưu bản sao rồi. Lưu ra tệp cho chắc nha." : dem ? `Đã viết ${dem} trang.` : "Chưa có trang nào. Hôm nay thế nào?"),
      nut("Lưu nhật ký ra tệp", luu, "nhe"), nut("Nạp lại từ tệp đã lưu", nap, "nhe"), day(nut(so.trang[nay] ? "Viết tiếp hôm nay" : "Viết hôm nay", () => trang(nay)), nut("Quay lại", Phong.dong, "nhe")));
    if (!dem) h.querySelectorAll(".nhe")[0].hidden = true;
    h.scrollTo(0, 0);
  }

  // ---------- một trang ----------
  function trang(ma) {
    const [y, m, d] = ma.split("-").map(Number), cu = so.trang[ma] ?? { chu: "" }, o = e("textarea"), hang = e("div", "hangmat"), tt = e("p", "nho", cu.chu || cu.mat ? "Mèo đang giữ trang này." : "Viết tới đâu mèo cất tới đó."); tt.setAttribute("role", "status");
    let mat = cu.mat || null, hen;
    o.value = cu.chu; o.rows = 9; o.maxLength = 5000; o.placeholder = "Hôm nay…"; o.setAttribute("aria-label", "Trang nhật ký");
    const cat = async () => {
      clearTimeout(hen);
      const chu = o.value.trimEnd();
      if (chu === (so.trang[ma]?.chu ?? "") && mat === (so.trang[ma]?.mat ?? null)) return;
      if (!chu && !mat) delete so.trang[ma]; else so.trang[ma] = { mat, chu, luc: Date.now() };
      so.tu ??= Date.now();
      try { await ghi(); tt.textContent = "Mèo cất rồi."; navigator.storage?.persist?.().catch(() => {}); } catch { tt.textContent = "Chưa cất được. Chép chữ ra chỗ khác trước khi thoát nha."; }
    };
    const an = () => { if (document.hidden) cat(); };
    const thoat = async (viec) => { document.removeEventListener("visibilitychange", an); await cat(); if (h) viec(); };
    document.addEventListener("visibilitychange", an);
    o.oninput = () => { tt.textContent = "Đang viết…"; clearTimeout(hen); hen = setTimeout(cat, 500); };
    for (const x of Object.keys(MAT)) { const b = nut("", () => { mat = mat === x ? null : x; for (const c of hang.children) c.setAttribute("aria-pressed", c === b && mat === x); cat(); }, "matnk"); b.append(hinhMat(x), e("span", "", MAT[x][0])); b.setAttribute("aria-pressed", mat === x); hang.append(b); }
    const kem = guiBut ? nut("Gửi trang này cho Bụt", () => { if (!o.value.trim()) { o.focus(); return; } thoat(() => guiBut(o.value.trim())); }, "nhe") : null;
    h.replaceChildren(e("h2", "", viet(new Date(y, m - 1, d))), hang, o, tt, ...(kem ? [kem] : []), day(nut("Xong", () => thoat(cuon))));
    h.scrollTo(0, 0);
  }

  // ---------- lưu ra tệp và nạp lại ----------
  async function luu() {
    const chu = Object.keys(so.trang).sort().map((x) => `=== ${x} | ${MAT[so.trang[x].mat]?.[0] ?? "-"} ===\n${so.trang[x].chu}`).join("\n\n");
    try { await Chung.gui(new File([`Nhật ký, Phú Bà 365\n\n${chu}\n`], "nhat-ky.txt", { type: "text/plain" })); nho.ghi("nk-luu", Date.now()); if (h) cuon(); } catch { /* đóng bảng chia sẻ */ }
  }
  function docTep(chu) {
    const ra = {}, dong = /^=== (\d{4}-\d\d-\d\d) \| (.+?) ===$/;
    let nay = null;
    for (const x of chu.replace(/\r/g, "").split("\n")) { const q = x.match(dong); if (q) { nay = q[1]; ra[nay] = { mat: Object.keys(MAT).find((y) => MAT[y][0] === q[2]) ?? null, chu: [] }; } else if (nay) ra[nay].chu.push(x); }
    for (const x of Object.values(ra)) x.chu = x.chu.join("\n").trim().slice(0, 5000);
    return ra;
  }
  function nap() {
    const o = e("input"); o.type = "file"; o.accept = ".txt,text/plain";
    o.onchange = async () => {
      const ra = docTep(await o.files[0]?.text() ?? ""), moi = Object.keys(ra).filter((x) => !so.trang[x]);
      if (moi.length) so.tu ??= Date.now();
      for (const x of moi) so.trang[x] = { ...ra[x], luc: Date.now() };
      let cau = Object.keys(ra).length ? `Nạp thêm ${moi.length} trang. Trang đang có thì mèo giữ nguyên.` : "Tệp này không phải nhật ký của mèo.";
      if (moi.length) try { await ghi(); } catch { cau = "Chưa cất được, thử lại nha."; }
      if (h) { cuon(); h.querySelector("p.nho").textContent = cau; }
    };
    o.click();
  }
  return { mo, docTep };
})();
