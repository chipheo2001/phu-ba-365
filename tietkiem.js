"use strict";
// Sổ tiết kiệm: ghi lại tiền bỏ vào, lấy ra. Chỉ là sổ ghi, không giữ tiền thật, chỉ nằm trong máy này. Chỉ tải khi mở.
const TietKiem = (() => {
  const { e, nut, nho } = Chung, { t, p, k, o, e: bau, chu } = But, { moc } = DongTac, tinh = matchMedia("(prefers-reduced-motion: reduce)");
  const TEP = new URL("./tietkiem.json", location.href).href;
  const SAN = { ten: "Vốn mở công ty", dich: 500000000, tien: "VND" }, HAN = self.CAU_HINH.ngayCuoi; // mục tiêu điền sẵn, hẹn tới tờ lịch cuối
  const TIEN = { VND: { ten: "Đồng", kh: "đ", le: 0 }, JPY: { ten: "Yên", kh: "¥", le: 0 }, USD: { ten: "Đô la", kh: "$", le: 2 }, EUR: { ten: "Euro", kh: "€", le: 2 } };
  const VUA = 1, NHIEU = 5, CAC_MOC = [25, 50, 75, 100]; // phần trăm mục tiêu: từ 1% là vừa, từ 5% là nhiều
  let h = null, xong, so = null, khung = null, dangGhi = Promise.resolve();

  // ---------- cất trong máy: một tệp riêng. Tệp hỏng thì báo lỗi chứ không coi như trống, để khỏi ghi đè mất sổ ----------
  async function doc() { const r = await (await caches.open("tietkiem")).match(TEP); return r ? r.json() : { lan: [] }; }
  const ghi = () => (dangGhi = dangGhi.catch(() => {}).then(async () => {
    await (await caches.open("tietkiem")).put(TEP, new Response(JSON.stringify(so), { headers: { "Content-Type": "application/json" } }));
    if (so.dich) nho.ghi("tk-muc", phanTram()); // chỉ phần trăm, cho tiệm biết mình lớn tới đâu
  }));
  // đổi sổ rồi cất; cất không được thì trả sổ về như cũ
  async function sua(viec) {
    const cu = JSON.stringify(so);
    viec();
    try { await ghi(); navigator.storage?.persist?.().catch(() => {}); return true; } catch { so = JSON.parse(cu); return false; }
  }

  // ---------- tiền ----------
  const tron = (n) => Math.round(n * 100) / 100;
  const du = (ds = so.lan) => tron(ds.reduce((x, y) => x + y.tien, 0));
  const phanTram = (n = du()) => Math.max(0, Math.floor(n / so.dich * 1e4 + 1e-6) / 100); // làm tròn xuống: thiếu một đồng thì chưa tính là đủ
  const viet = (n, ma = so.tien) => { const x = TIEN[ma], c = Math.abs(n).toLocaleString("vi-VN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: x.le }); return ma === "VND" ? `${c} đ` : `${x.kh}${c}`; };
  const che = () => nho.lay("tk-che") === "1", kin = (n) => (che() ? "••••••" : viet(n));
  const doSo = (chuoi, ma) => (TIEN[ma].le ? tron(parseFloat(chuoi.replace(/[^\d.,]/g, "").replace(/[.,](?=.*[.,])/g, "").replace(",", ".")) || 0) : Number(chuoi.replace(/\D/g, "").slice(0, 13)) || 0);
  // đọc thành lời, để khỏi gõ dư gõ thiếu số không
  function docLoi(n) {
    const ra = [];
    for (const [c, ten] of [[1e9, "tỷ"], [1e6, "triệu"], [1e3, "nghìn"], [1, ""]]) { const x = Math.floor(n / c); if (x) ra.push(`${x.toLocaleString("vi-VN")}${ten && ` ${ten}`}`); n %= c; }
    return ra.join(" ");
  }
  function oTien(o1, ma, bao) {
    const ve = () => {
      const n = doSo(o1.value, ma());
      if (!TIEN[ma()].le) o1.value = n ? n.toLocaleString("vi-VN") : "";
      bao.textContent = !n ? "" : TIEN[ma()].le ? viet(n, ma()) : `${docLoi(n)} ${TIEN[ma()].ten.toLowerCase()}`;
    };
    o1.type = "text"; o1.inputMode = TIEN[ma()].le ? "decimal" : "numeric"; o1.autocomplete = "off"; o1.maxLength = 20; o1.placeholder = "0"; o1.oninput = ve;
    return ve;
  }
  const ngay = (luc) => new Date(luc).toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });
  const conNgay = () => { const [y, m, d] = HAN.split("-").map(Number); return Math.round((new Date(y, m - 1, d) - new Date(new Date().setHours(0, 0, 0, 0))) / 864e5); };

  // ================= cảnh: mèo đứng cạnh hũ tiền =================
  const dong = (x, y, r) => t(x, y, r, "#FFCB45", 'stroke="#E79E22" stroke-width="2.500"') + p(`M${x} ${y - r * .42}L${x + r * .42} ${y}L${x} ${y + r * .42}L${x - r * .42} ${y}Z`, "#C27A12"); // đồng tiền lỗ vuông, khác hẳn xu chân mèo
  const THAN = "M-40 -104Q-54 -96 -54 -78V-22A22 22 0 0 0 -32 0H32A22 22 0 0 0 54 -22V-78Q54 -96 40 -104Z";
  const dongTien = () => { let s = p("M-60 8Q-30 -6 0 0T60 4V130H-60Z", "#F2B531"); for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) s += dong(-48 + j * 16 + (i % 2) * 7, 6 + i * 12 + ((i * 3 + j * 5) % 4), 9.5); return s + `<g transform="translate(-22 16) rotate(-16)">${o(-17, -9, 34, 18, "#8CC9A8", 4)}${o(-4, -9, 8, 18, "#F4F0DC")}</g><g transform="translate(24 40) rotate(12)">${o(-17, -9, 34, 18, "#8CC9A8", 4)}${o(-4, -9, 8, 18, "#F4F0DC")}</g>`; };
  const nap = `<g id="tkNap">${o(-47, -132, 94, 20, "#2F8272", 7)}${o(-39, -128, 78, 4, "#4FA898", 2)}${o(-13, -141, 26, 10, "#25685B", 5)}</g>`;
  const nhan = () => `<g transform="translate(0 -44) rotate(-4)">${o(-22, -17, 44, 34, "#FFFDF8", 7, 'stroke="#E4CDB8" stroke-width="2"')}${chu(0, 9, TIEN[so?.tien || SAN.tien].kh, 26, "#2F8272")}</g>`;
  const hu = (trong = `<g id="tkMuc">${dongTien()}</g>`, coNap = true) => `<g id="tkHu">${bau(0, 0, 58, 7, "#4A2A17", 'opacity=".16"')}<clipPath id="tkTrong"><path d="${THAN}"/></clipPath>${p(THAN, "#EAF7FC")}<g clip-path="url(#tkTrong)">${trong}</g>${p(THAN, "none", 'stroke="#BBDAE7" stroke-width="3.500"')}${k("M-43 -74V-34", "#fff", 7, 'opacity=".9"')}${nhan()}${o(-43, -116, 86, 13, "#F7FCFE", 5, 'stroke="#BBDAE7" stroke-width="2.500"')}${coNap ? nap : ""}</g>`;
  const DAT = [268, 349, 1, 0], NGHI = { T: [98, 222, 82, 246], P: [226, 188, 260, 203] }; // chỗ hũ đứng; tay trái buông, tay phải gác nắp hũ
  const dien = (id, tf) => Chung.$(id)?.setAttribute("transform", tf), s1 = (n) => +n.toFixed(2);
  let c = null, muc = 0; // bộ đồ trong cảnh, mức tiền đang vẽ (0 tới 1)
  const cao = (pt) => (pt > 0 ? .1 + .86 * Math.min(pt, 100) / 100 : 0);
  const datHu = ([x, y, s, g]) => dien("tkHu", `translate(${s1(x)} ${s1(y)}) rotate(${s1(g)}) scale(${s1(s)})`);
  const datNap = (v) => dien("tkNap", `translate(${s1(v * 40)} ${s1(-v * 30)}) rotate(${s1(v * 32)} 0 -122)`);
  const datMuc = (v) => { muc = v; dien("tkMuc", `translate(0 ${s1(v > 0 ? -104 * v : 20)})`); };
  const datDau = ([x, y, g]) => dien("tknga", `translate(${s1(x)} ${s1(y)}) rotate(${s1(g)} 150 178)`);
  const datThan = (x, y, g = 0) => { dien("tkMeo", `translate(${s1(x)} ${s1(y)}) rotate(${s1(g)} 150 349)`); dien("tkmon", `rotate(${s1(-g)} 150 349) translate(${s1(-x)} ${s1(-y)})`); }; // mèo nhún nhảy, hũ đứng yên
  function datTay(ben, v, sau) { const a = Chung.$(`tktruoc${ben}`), b = Chung.$(`tksau${ben}`); if (!a) return; const ve = VeMeo.tayDang(c, ben, [[v[0], v[1]], [v[2], v[3]]]); a.innerHTML = sau ? "" : ve; b.innerHTML = sau ? ve : ""; }
  const net = (lop, co) => khung.classList.toggle(lop, co);
  function noi(cau) { const n = khung?.querySelector(".noi"); if (!n) return; n.textContent = cau; n.classList.add("hien"); clearTimeout(n.hen); n.hen = setTimeout(() => n.classList.remove("hien"), 2600); }
  // đồng tiền bay: n đồng, mỗi khung hình đặt lại chỗ
  function rai(n, r = 12) { Chung.$("tkBay").innerHTML = Array.from({ length: n }, () => `<g>${dong(0, 0, r)}</g>`).join(""); }
  const datXu = (i, x, y, hien, g = 0, s = 1) => { const x1 = Chung.$("tkBay").children[i]; if (!x1) return; x1.setAttribute("opacity", hien ? 1 : 0); if (hien) x1.setAttribute("transform", `translate(${s1(x)} ${s1(y)}) rotate(${s1(g)}) scale(${s1(s)})`); };
  const nam = (x) => `<g id="tkNam" opacity="0">${[[-22, 4], [0, 8], [22, 4], [-11, -8], [12, -8], [0, -20]].map(([a, b]) => dong(x + a, b, 13)).join("")}</g>`; // nắm tiền mèo đưa ra
  const datNam = (x, y, s, mo) => { dien("tkNam", `translate(${s1(x)} ${s1(y)}) scale(${s1(s)})`); Chung.$("tkNam")?.setAttribute("opacity", s1(mo)); };

  function veDung(them = {}) {
    c = { ...Meo.chon, ...them };
    khung.querySelector("svg").innerHTML = `<g id="tkMeo">${VeMeo.dung(c, "tk", false, false, { khop: true })}</g><g id="tkBay"></g>`;
    Chung.$("tkmon").innerHTML = hu(); Chung.$("tktruocT").insertAdjacentHTML("beforebegin", nam(0));
    yen();
  }
  function yen() { datThan(0, 0); datHu(DAT); datNap(0); datMuc(cao(phanTram())); datDau([0, 0, 0]); datTay("T", NGHI.T, true); datTay("P", NGHI.P); datNam(0, 0, 1, 0); Chung.$("tkBay").innerHTML = ""; net("vui", false); net("nham", false); }
  // rút hết: mèo chui vào hũ ngồi, đợi tiền mới
  function veTrongHu() {
    c = { ...Meo.chon };
    const L = VeMeo.LOAI[0][2][c.long], ch = L.chan || L.bung;
    const minh = p("M-60 10V-70Q-52 -104 0 -106T60 -70V10Z", L.minh) + bau(0, -34, 31, 40, L.bung) + k("M46 -14Q52 -52 34 -62", L.duoi || L.long, 13) + [-24, 24].map((x) => bau(x, -7, 17, 11, ch) + bau(x, -5, 6, 4, "#FF9DAE") + [-8, 0, 8].map((y) => t(x + y, -13, 2.4, "#FF9DAE")).join("")).join("");
    khung.querySelector("svg").innerHTML = `<g id="tkMeo"><g transform="translate(160 350) scale(1.95)">${hu(minh, false).replace('id="tkHu"', "")}</g><g transform="translate(31 -34) scale(.86)">${VeMeo.dau(c, "tk")}${VeMeo.haiTay(c, "tk")}${c.mu === "khong" ? `<g transform="translate(142 168) rotate(-7)">${nap}</g>` : ""}</g></g><g id="tkBay"></g>`;
  }
  const veYen = () => (so.lan.length && !du() ? veTrongHu() : veDung());

  // ---------- các màn diễn: mỗi màn là một hàm theo tiến độ p (0 tới 1), như dongtac.js ----------
  const trong = (v, a, b) => v >= a && v <= b, HUT = [150, 336, .92, 0], OM = { T: [62, 246, 116, 296], P: [238, 246, 184, 296] }, DUA = { T: [80, 238, 124, 286], P: [220, 238, 176, 286] };
  let da = {}; const mot = (ten, viec) => { if (!da[ten]) { da[ten] = true; viec(); } };
  // nắm tiền đưa ra trước mặt rồi bay đi: dùng chung cho ba kiểu rút. q chạy 0 tới 1
  function dua(q) {
    const pt = moc(q, [[0, [150, 262, .6]], [.25, [150, 262, 1]], [.6, [150, 286, 1.5]], [.75, [150, 286, 1.5]], [1, [150, 440, 2]]]);
    datNam(pt[0], pt[1], pt[2], moc(q, [[0, 0], [.12, 1], [.85, 1], [1, 0]]));
    datTay("T", moc(q, [[0, NGHI.T], [.2, DUA.T], [.78, DUA.T], [1, NGHI.T]])); datTay("P", moc(q, [[0, [226, 200, 236, 236]], [.2, DUA.P], [.78, DUA.P], [1, NGHI.P]]));
  }
  const MAN = {
    // thả một đồng vào hũ, áp tai nghe thử
    napIt: { ms: 4600, dau() { rai(1, 13); }, buoc(v, a, b) {
      datNap(moc(v, [[0, 0], [.1, 1], [.4, 1], [.5, 0]]));
      datTay("P", moc(v, [[0, NGHI.P], [.12, [230, 176, 266, 160]], [.24, [230, 176, 266, 160]], [.36, [228, 196, 246, 232]], [.86, [228, 200, 244, 236]], [1, NGHI.P]]), trong(v, .42, .88));
      const y = moc(v, [[.2, 172], [.32, 330 - 100 * b]]); datXu(0, 266, v < .2 ? 148 + (v < .12 ? 30 * (1 - v / .12) : 0) : y, v > .04 && v < .32);
      datMuc(moc(v, [[.3, a], [.42, b]])); datHu([268, 349, 1, trong(v, .32, .42) ? Math.sin(v * 160) * 2.5 : 0]);
      datDau(moc(v, [[.4, [0, 0, 0]], [.52, [34, 26, 21]], [.84, [34, 28, 21]], [1, [0, 0, 0]]]));
      net("nham", trong(v, .48, .82)); net("vui", v > .84);
      if (v > .54) mot("noi", () => noi("Keng! Nghe đã tai ghê"));
    } },
    // ôm hũ dụi má
    napVua: { ms: 5200, dau() { rai(6, 12); }, buoc(v, a, b) {
      datNap(moc(v, [[0, 0], [.06, 1], [.26, 1], [.33, 0]]));
      for (let i = 0; i < 6; i++) { const q = (v - .05 - i * .03) / .09; datXu(i, 268 + (i % 3 - 1) * 14, -90 + 340 * q * q, q > 0 && q < 1, q * 200); }
      datMuc(moc(v, [[.1, a], [.3, b]]));
      datHu(moc(v, [[.3, DAT], [.42, HUT], [.86, HUT], [1, DAT]]));
      datTay("T", moc(v, [[.3, NGHI.T], [.42, OM.T], [.86, OM.T], [1, NGHI.T]]), v < .32 || v > .98); datTay("P", moc(v, [[.3, NGHI.P], [.42, OM.P], [.86, OM.P], [1, NGHI.P]]));
      const r = moc(v, [[.4, 0], [.46, 1], [.8, 1], [.88, 0]]), l = Math.sin(v * 58) * r; datDau([l * 7, 16 * r, l * 9]);
      net("vui", trong(v, .38, .92));
      if (v > .44) mot("noi", () => noi("Hũ này của mình~"));
    } },
    // tung tiền lên trời, nhảy múa
    napNhieu: { ms: 6000, dau() { rai(20, 12); noi("Mưa tiền kìa!"); }, buoc(v, a, b) {
      const r = moc(v, [[0, 0], [.08, 1], [.9, 1], [1, 0]]), n = Math.sin(v * Math.PI * 12) * r, tay = (ben, x) => [ben === "T" ? 72 : 228, 172, x, 116 - 20 * (ben === "T" ? n : -n)];
      datNap(moc(v, [[0, 0], [.05, 1], [.88, 1], [.96, 0]])); datMuc(moc(v, [[.25, a], [.75, b]]));
      datThan(n * 7, -Math.abs(n) * 13, n * 2.5); datDau([n * 5, 0, n * 8]);
      datTay("T", moc(v, [[0, NGHI.T], [.08, tay("T", 38)], [.9, tay("T", 38)], [1, NGHI.T]])); datTay("P", moc(v, [[0, NGHI.P], [.08, tay("P", 262)], [.9, tay("P", 262)], [1, NGHI.P]]));
      for (let i = 0; i < 20; i++) { const q = ((v - .04 - (i % 10) * .012) / .44) - (i > 9 ? .95 : 0), x = 268 + ((i * 47) % 100 - 78) * 4.2 * q; datXu(i, x, 222 - 940 * q + 1110 * q * q, q > 0 && q < 1, q * 500); }
      net("vui", trong(v, .03, .97));
    } },
    // 25, 50, 75%: đeo kính ngồi đếm tiền như kế toán
    dem: { ms: 6800, them: () => (Meo.chon.kinh === "khong" ? { kinh: "tron" } : {}), dau(m) {
      this.m = m;
      const cot = (x, i) => `<g id="tkCot${i}" transform="translate(${x} 270)"></g>`;
      Chung.$("tkban").innerHTML = o(-14, 270, 328, 16, "#C8794A", 6) + o(0, 286, 300, 66, "#A9683C", 4) + o(104, 294, 92, 38, "#FFF3E0", 8) + chu(150, 322, `${m}%`, 27, "#2F8272") + cot(52, 0) + cot(90, 1);
      Chung.$("tkban").parentNode.insertBefore(Chung.$("tkban"), Chung.$("tktruocT"));
      noi("Để mèo đếm lại coi…");
    }, buoc(v) {
      const vao = moc(v, [[0, 0], [.1, 1], [.94, 1], [1, 0]]); datHu([268 - 14 * vao, 349 - 79 * vao, 1 - .2 * vao, 0]);
      const nhip = Math.max(0, Math.min(1, (v - .12) / .62)) * 10, i = Math.floor(nhip), f = nhip - i, dem = v < .74, cot = i % 2;
      for (const j of [0, 1]) { const g = Chung.$(`tkCot${j}`), so1 = Math.min(5, Math.floor((i + (f > .5 ? 1 : 0) + (1 - j)) / 2)) * (v > .12 ? 1 : 0); if (g && +g.dataset.n !== so1) { g.dataset.n = so1; g.innerHTML = Array.from({ length: so1 }, (_, y) => o(-17, -9 - y * 9, 34, 8, y % 2 ? "#FFD862" : "#FFCB45", 4, 'stroke="#E79E22" stroke-width="2"')).join(""); } }
      const lay = [214, 224, 206, 254], bo = [196, 226, cot ? 100 : 66, 246 - Math.floor(i / 2) * 7], giu = [66, 226, 40, 252];
      datTay("P", dem && v > .1 ? moc(f, [[0, lay], [.45, bo], [.55, bo], [1, lay]]) : moc(v, [[0, NGHI.P], [.1, lay], [.74, lay], [.82, [222, 196, 158, 150]], [.92, [222, 196, 158, 146]], [1, NGHI.P]]));
      datTay("T", moc(v, [[0, NGHI.T], [.1, giu], [.92, giu], [1, NGHI.T]]));
      datDau(dem ? [f > .5 ? -3 : 3, 6 * vao, (cot ? 3 : -3) * vao] : moc(v, [[.74, [0, 6, 0]], [.84, [0, -4, -4]], [1, [0, 0, 0]]]));
      net("vui", v > .84);
      if (v > .78) mot("noi", () => noi({ 25: "Một phần tư rồi. Sổ sách rõ ràng!", 50: "Nửa đường rồi đó sếp!", 75: "Còn một phần tư nữa thôi!" }[this.m]));
    } },
    // đủ 100%: đội vương miện, thả pháo giấy
    du: { ms: 6400, them: () => ({ mu: "vuong" }), dau() { rai(16, 12); Phong.phaoGiay(h, 80); noi("Đủ rồi! Phú bà thiệt rồi!"); }, buoc(v) {
      const r = moc(v, [[0, 0], [.08, 1], [.92, 1], [1, 0]]), n = Math.abs(Math.sin(v * Math.PI * 7)) * r, l = Math.sin(v * Math.PI * 14) * r;
      datNap(moc(v, [[0, 0], [.05, 1], [.9, 1], [1, 0]])); datThan(0, -30 * n); datDau([0, 0, l * 6]);
      datTay("T", moc(v, [[0, NGHI.T], [.08, [58, 176, 30, 112]], [.92, [58, 176, 30, 112]], [1, NGHI.T]])); datTay("P", moc(v, [[0, NGHI.P], [.08, [242, 176, 270, 112]], [.92, [242, 176, 270, 112]], [1, NGHI.P]]));
      for (let i = 0; i < 16; i++) { const q = ((v * 2.2 + i / 16) % 1), x = 268 + ((i * 37) % 80 - 40) * 2.4 * q; datXu(i, x, 226 - 420 * q + 620 * q * q, v > .05 && v < .9, q * 400); }
      net("vui", trong(v, .03, .97));
    } },
    // rút một phần: mở nắp, hai tay đưa tiền
    rutPhan: { ms: 4800, buoc(v, a, b) {
      datNap(moc(v, [[0, 0], [.1, 1], [.34, 1], [.44, 0]])); datMuc(moc(v, [[.14, a], [.3, b]]));
      if (v < .3) datTay("P", moc(v, [[0, NGHI.P], [.1, [232, 180, 268, 196]], [.18, [232, 196, 268, 238]], [.3, [226, 200, 236, 236]]])); else dua((v - .3) / .7);
      datDau(moc(v, [[0, [0, 0, 0]], [.14, [6, 4, 6]], [.32, [0, 0, 0]], [.55, [0, 5, -4]], [.85, [0, 5, -4]], [1, [0, 0, 0]]])); net("vui", trong(v, .42, .94));
      if (v > .45) mot("noi", () => noi("Cầm đi, có việc cần mà"));
    } },
    // rút nhiều: ôm hũ một giây rồi mới đưa, vẫy tay chào
    rutNhieu: { ms: 7000, dau() { noi("Cho mèo ôm một giây…"); }, buoc(v, a, b) {
      datHu(moc(v, [[0, DAT], [.1, HUT], [.3, HUT], [.4, DAT]])); datNap(moc(v, [[.38, 0], [.43, 1], [.54, 1], [.6, 0]])); datMuc(moc(v, [[.42, a], [.54, b]]));
      net("nham", trong(v, .1, .3)); net("vui", trong(v, .56, .97));
      datDau(moc(v, [[0, [0, 0, 0]], [.1, [0, 16, 5]], [.3, [0, 16, 5]], [.4, [0, 0, 0]], [.7, [0, 0, -6]], [.94, [0, 0, -6]], [1, [0, 0, 0]]]));
      if (v < .5) { datTay("T", moc(v, [[0, NGHI.T], [.1, OM.T], [.3, OM.T], [.4, NGHI.T]])); datTay("P", moc(v, [[0, NGHI.P], [.1, OM.P], [.3, OM.P], [.4, NGHI.P], [.44, [232, 180, 268, 196]], [.5, [226, 200, 236, 236]]])); }
      else dua((v - .5) / .5);
      if (v > .78) { const l = Math.sin(v * 90) * 13; datTay("T", moc(v, [[.78, DUA.T], [.84, [60, 178, 40 + l, 112]], [.96, [60, 178, 40 + l, 112]], [1, NGHI.T]])); }
      if (v > .6) mot("noi", () => noi("Đi khéo nha, xong việc thì về"));
    } },
    // rút hết: đưa tiền rồi chui vào hũ ngồi
    rutHet: { ms: 6400, buoc(v, a, b) {
      if (v < .56) {
        datNap(moc(v, [[0, 0], [.07, 1]])); datMuc(moc(v, [[.1, a], [.22, b]]));
        if (v < .2) datTay("P", moc(v, [[0, NGHI.P], [.07, [232, 180, 268, 196]], [.13, [232, 196, 268, 238]], [.2, [226, 200, 236, 236]]])); else dua((v - .2) / .36);
        net("vui", v > .24); if (v > .26) mot("noi", () => noi("Cầm hết đi nè"));
      } else if (v < .7) { net("vui", true); const q = (v - .56) / .14; datThan(118 * q, -150 * Math.sin(q * Math.PI * .5), 0); Chung.$("tkMeo").setAttribute("opacity", s1(1 - Math.max(0, q - .5) * 2)); }
      else {
        mot("chui", () => { veTrongHu(); net("vui", false); noi("Mèo giữ chỗ cho tiền mới"); });
        const s = moc(v, [[.7, .5], [.78, 1.08], [.84, .97], [.9, 1]]); Chung.$("tkMeo").setAttribute("transform", `translate(160 350) scale(${s1(s)} ${s1(2 - s > 1.4 ? 1.4 : 2 - s)}) translate(-160 -350)`);
      }
    } },
  };
  let luot = 0;
  // diễn lần lượt các màn; ds: [tên màn, mức cũ, mức mới, tham số]
  async function dienMan(ds) {
    const so1 = ++luot;
    if (!khung || tinh.matches || document.hidden) { veYen(); return; }
    for (const [ten, a, b, x] of ds) {
      const M = MAN[ten]; if (so1 !== luot || !khung) return;
      da = {}; veDung(M.them?.()); datMuc(cao(a)); M.dau?.(x);
      await new Promise((r) => { let bat = 0; const buoc = (luc) => { if (so1 !== luot || !khung) return r(); bat ||= luc; const v = Math.min((luc - bat) / M.ms, 1); M.buoc(v, cao(a), cao(b)); v < 1 ? requestAnimationFrame(buoc) : r(); }; requestAnimationFrame(buoc); });
    }
    if (so1 === luot && khung) { net("vui", false); net("nham", false); veYen(); }
  }
  // chọn màn theo phần trăm mục tiêu
  function chonMan(truoc, sau) {
    const a = phanTram(truoc), b = phanTram(sau), d = Math.abs(sau - truoc) / so.dich * 100;
    if (sau > truoc) { const m = CAC_MOC.filter((x) => a < x && b >= x).at(-1); return [[d < VUA ? "napIt" : d < NHIEU ? "napVua" : "napNhieu", a, b], ...(m ? [[m === 100 ? "du" : "dem", b, b, m]] : [])]; }
    return [[!sau ? "rutHet" : d < NHIEU ? "rutPhan" : "rutNhieu", a, b]];
  }

  // ================= các màn hình =================
  async function mo(luc) {
    xong = luc;
    h = Phong.mo("hopthu tietkiem", "Sổ tiết kiệm", () => { h = khung = null; luot++; xong(); });
    const day1 = (...ds) => { const d = e("div", "day"); d.append(...ds); return d; };
    try { so = await doc(); } catch { h?.append(e("h2", "", "Sổ tiết kiệm"), e("p", "", "Chưa mở được sổ. Tắt app mở lại thử, đừng xóa app nha."), day1(nut("Quay lại", Phong.dong))); return; }
    if (!h) return;
    so.dich ? chinh() : muctieu(true);
  }
  const veDay = (...ds) => { const d = e("div", "day"); d.append(...ds); return d; };
  function canh() { khung = e("div", "canh"); khung.innerHTML = '<svg viewBox="-40 -62 404 424" role="img" aria-label="Mèo đứng cạnh hũ tiền"></svg><div class="noi" aria-hidden="true"></div>'; return khung; }

  function chinh(man) {
    const n = du(), pt = phanTram(n), dau = e("div", "dautk"), bang = e("div", "bang"), so1 = e("p", "sotien"), thanh = e("div", "tiendo"), i = e("i"), con = conNgay();
    const mat = nut("", () => { nho.ghi("tk-che", che() ? "0" : "1"); chinh(); }, "mat"); mat.innerHTML = MAT(che()); mat.setAttribute("aria-label", che() ? "Hiện số tiền" : "Che số tiền");
    dau.append(e("h2", "", so.ten), mat);
    so1.append(e("b", "", kin(n)), e("span", "", che() ? "" : `trên ${viet(so.dich)}`));
    i.style.width = `${pt > 0 ? Math.min(100, Math.max(3, pt)) : 0}%`; thanh.append(i, ...[25, 50, 75].map((x) => { const v = e("u"); v.style.left = `${x}%`; return v; }));
    const chuPt = che() ? "" : pt >= 100 ? "Đủ rồi! " : `${pt > 0 && pt < 1 ? "Chưa tới 1" : Math.floor(pt)}%. `;
    const bac = Tiem.cap(pt), toi = Tiem.MOC[bac + 1], thieu = toi ? tron(so.dich * toi / 100 - n) : 0;
    bang.append(so1, thanh, e("p", "nho tiemtk", `Tiệm đang là ${Tiem.TEN[bac]}.${toi ? che() ? "" : ` Thêm ${so.tien === "VND" ? docLoi(Math.ceil(thieu)) : viet(thieu)} nữa lên ${Tiem.TEN[bac + 1]}.` : ""}`), e("p", "nho", `${chuPt}${con > 0 ? `Còn ${con} ngày, tới ${ngay(new Date(...HAN.split("-").map((x, j) => x - (j === 1))))}.` : ""}`));
    const hai = e("div", "hai"), rut = nut("Lấy ra", () => nhap(-1), "rut"); rut.disabled = n <= 0; hai.append(nut("Bỏ vào", () => nhap(1)), rut);
    const lauRoi = so.lan.length >= 5 && Date.now() - Number(nho.lay("tk-luu") || so.lan[0].luc) > 30 * 864e5;
    h.replaceChildren(dau, canh(), bang, hai, ...lichSu(),
      e("p", lauRoi ? "nho nhac" : "nho", lauRoi ? "Hơn một tháng chưa lưu bản sao rồi. Lưu ra tệp cho chắc nha." : "Đây chỉ là sổ ghi, mèo không giữ tiền thật. Sổ nằm trên máy bạn thôi, xóa app là mất."),
      ...(so.lan.length ? [nut("Lưu sổ ra tệp", luu, "nhe")] : []), nut("Nạp lại từ tệp đã lưu", napTep, "nhe"), nut("Sửa mục tiêu", () => muctieu(false), "nhe"), veDay(nut("Về lịch", Phong.dong)));
    h.scrollTo(0, 0);
    if (man) dienMan(man); else { luot++; veYen(); }
  }
  const MAT = (kinDi) => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16Q9 7 16 7T29 16Q23 25 16 25T3 16Z" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.500" fill="currentColor"/>${kinDi ? '<path d="M6 27L26 5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' : ""}</svg>`;

  let hienHet = false;
  function lichSu() {
    if (!so.lan.length) return [];
    const ds = e("div", "dslan"), moi = [...so.lan].sort((a, b) => b.luc - a.luc), hien = hienHet ? moi : moi.slice(0, 8);
    for (const x of hien) {
      const d = e("div", `lan ${x.tien > 0 ? "vao" : "ra"}`), chuX = e("div");
      const xoa = nut("Xóa", () => {
        const that = nut("Xóa thật", async () => {
          const con = so.lan.filter((y) => y.id !== x.id);
          if (du(con) < 0) { d.querySelector("span").textContent = "Xóa lần này thì sổ bị âm. Xóa một lần lấy ra trước nha."; huy.remove(); that.remove(); return; }
          if (await sua(() => { so.lan = con; })) { if (h) chinh(); } else that.textContent = "Chưa xóa được";
        }, "xoa"), huy = nut("Thôi", () => { that.remove(); huy.replaceWith(xoa); }, "nhe");
        xoa.replaceWith(that, huy);
      }, "nhe");
      chuX.append(e("b", "", `${x.tien > 0 ? "+" : "−"} ${kin(x.tien)}`), e("span", "", [x.chu, ngay(x.luc)].filter(Boolean).join(" · ")));
      d.append(chuX, xoa); ds.append(d);
    }
    return [e("h2", "muc", "Đã ghi"), ds, ...(moi.length > hien.length ? [nut(`Xem hết ${moi.length} lần`, () => { hienHet = true; chinh(); }, "nhe")] : [])];
  }

  // ---------- nhập tiền ----------
  function nhap(dau) {
    luot++; khung = null;
    const o1 = e("input", "matkhau"), bao = e("p", "docso"), o2 = e("input", "matkhau ghichu"), loi = e("p", "nho"), ve = oTien(o1, () => so.tien, bao), vao = dau > 0; loi.setAttribute("role", "status");
    o1.setAttribute("aria-label", "Số tiền"); o2.placeholder = "Ghi chú, để trống cũng được"; o2.maxLength = 60; o2.autocomplete = "off"; o2.setAttribute("aria-label", "Ghi chú"); o2.enterKeyHint = "done";
    const cat = async () => {
      const n = doSo(o1.value, so.tien), truoc = du();
      if (!n) { loi.textContent = "Chưa ghi số tiền."; o1.focus(); return; }
      if (!vao && n > truoc) { loi.textContent = che() ? "Trong hũ không đủ chừng đó." : `Trong hũ chỉ còn ${viet(truoc)}.`; o1.focus(); return; }
      gui.disabled = true;
      const ok = await sua(() => so.lan.push({ id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, tien: dau * n, chu: o2.value.trim(), luc: Date.now() }));
      if (!h) return;
      if (!ok) { gui.disabled = false; loi.textContent = "Chưa ghi được, thử lại nha."; return; }
      chinh(chonMan(truoc, du()));
    };
    const gui = nut(vao ? "Bỏ vào hũ" : "Lấy ra", cat);
    o1.onkeydown = o2.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); cat(); } };
    const them = TIEN[so.tien].le ? null : nut("+ 000", () => { if (doSo(o1.value, so.tien)) { o1.value += "000"; ve(); } o1.focus(); }, "khong3"), hang = e("div", "hangso");
    hang.append(o1, ...(them ? [them] : []));
    h.replaceChildren(e("h2", "", vao ? "Bỏ vào bao nhiêu?" : "Lấy ra bao nhiêu?"), hang, bao, o2, loi, gui, ...(vao || che() ? [] : [e("p", "nho", `Trong hũ đang có ${viet(du())}.`)]), nut("Quay lại", () => chinh(), "nhe"));
    h.scrollTo(0, 0); o1.focus();
  }

  // ---------- mở sổ lần đầu, sửa mục tiêu ----------
  function muctieu(dauTien) {
    luot++; khung = null;
    const x = { ...SAN, ...(so.dich ? so : {}) }, f = e("div", "formtk"), ten = e("input", "matkhau"), dich = e("input", "matkhau"), tien = e("select", "matkhau"), bao = e("p", "docso"), loi = e("p", "nho"); loi.setAttribute("role", "status");
    for (const [ma, y] of Object.entries(TIEN)) tien.append(new Option(`${y.ten} (${y.kh})`, ma)); tien.value = x.tien;
    ten.value = x.ten; ten.maxLength = 30; ten.autocomplete = "off"; const ve = oTien(dich, () => tien.value, bao); dich.value = TIEN[x.tien].le ? String(x.dich).replace(".", ",") : x.dich.toLocaleString("vi-VN"); ve();
    tien.onchange = () => { dich.inputMode = TIEN[tien.value].le ? "decimal" : "numeric"; ve(); };
    const o1 = (chuO, x1) => { const l = e("label"); l.append(e("span", "", chuO), x1); return l; };
    f.append(o1("Để dành cho", ten), o1("Cần bao nhiêu", dich), bao, o1("Loại tiền", tien));
    const cat = nut(dauTien ? "Mở sổ" : "Lưu mục tiêu", async () => {
      const n = doSo(dich.value, tien.value);
      if (!n) { loi.textContent = "Chưa ghi số tiền cần để dành."; dich.focus(); return; }
      cat.disabled = true;
      if (await sua(() => Object.assign(so, { ten: ten.value.trim() || SAN.ten, dich: n, tien: tien.value }))) { if (h) chinh(); } else { cat.disabled = false; loi.textContent = "Chưa lưu được, thử lại nha."; }
    });
    h.replaceChildren(...(dauTien ? [canh()] : []), e("h2", "", dauTien ? "Mở sổ tiết kiệm" : "Sửa mục tiêu"), ...(dauTien ? [e("p", "", "Có tiền thì bỏ vào, cần thì lấy ra. Mèo đếm giùm cho.")] : []), f, loi, cat,
      e("p", "nho", "Đây chỉ là sổ ghi, mèo không giữ tiền thật. Số tiền chỉ nằm trên máy bạn."), nut(dauTien ? "Để sau" : "Quay lại", () => (dauTien ? Phong.dong() : chinh()), "nhe"));
    if (dauTien) { nut2(); const cu = so; so = { ...SAN, lan: [] }; veDung(); so = cu; }
    h.scrollTo(0, 0);
    function nut2() { h.append(nut("Nạp lại từ tệp đã lưu", napTep, "nhe")); }
  }

  // ---------- lưu ra tệp và nạp lại ----------
  function thanhTep() {
    return `Sổ tiết kiệm, Phú Bà 365\nTên: ${so.ten}\nMục tiêu: ${so.dich} ${so.tien}\nĐang có: ${du()} ${so.tien}\n\n${[...so.lan].sort((a, b) => a.luc - b.luc).map((x) => `=== ${new Date(x.luc).toISOString()} | ${x.tien > 0 ? "+" : ""}${x.tien} | ${x.id} ===\n${x.chu}`).join("\n")}\n`;
  }
  async function luu() { try { await Chung.gui(new File([thanhTep()], "so-tiet-kiem.txt", { type: "text/plain" })); nho.ghi("tk-luu", Date.now()); } catch { /* đóng bảng chia sẻ */ } }
  function docTep(chuT) {
    const dong1 = chuT.replace(/\r/g, "").split("\n"), mt = chuT.match(/^Mục tiêu: ([\d.]+) (VND|JPY|USD|EUR)\s*$/m), ra = { ten: chuT.match(/^Tên: (.+)$/m)?.[1].trim().slice(0, 30), dich: Number(mt?.[1]) || 0, tien: mt?.[2], lan: [] };
    dong1.forEach((x, i) => { const q = x.match(/^=== (\S+) \| ([+-]?[\d.]+) \| (\w+) ===$/); if (q && Number(q[2]) && Date.parse(q[1])) ra.lan.push({ id: q[3], tien: Number(q[2]), luc: Date.parse(q[1]), chu: (dong1[i + 1]?.startsWith("===") ? "" : dong1[i + 1] ?? "").trim().slice(0, 60) }); });
    return ra;
  }
  function napTep() {
    const o1 = e("input"); o1.type = "file"; o1.accept = ".txt,text/plain";
    o1.onchange = async () => {
      const ra = docTep(await o1.files[0]?.text() ?? ""), co = new Set(so.lan.map((x) => x.id)), moi = ra.lan.filter((x) => !co.has(x.id));
      let cau = "Tệp này không phải sổ tiết kiệm của mèo.";
      if (ra.dich && ra.tien) {
        if (so.dich && so.tien !== ra.tien) cau = "Tệp này ghi bằng loại tiền khác, mèo không trộn chung được.";
        else if (du([...so.lan, ...moi]) < 0) cau = "Nạp tệp này vào thì sổ bị âm, nên mèo chưa nạp.";
        else cau = await sua(() => { if (!so.dich) Object.assign(so, { ten: ra.ten || SAN.ten, dich: ra.dich, tien: ra.tien }); so.lan.push(...moi); so.lan.sort((a, b) => a.luc - b.luc); }) ? `Nạp thêm ${moi.length} lần. Những lần đang có thì mèo giữ nguyên.` : "Chưa cất được, thử lại nha.";
      }
      if (!h) return;
      so.dich ? chinh() : muctieu(true);
      const b = e("p", "nhac", cau); h.prepend(b); h.scrollTo(0, 0);
    };
    o1.click();
  }
  return { mo, docTep, docLoi, MAN, get thu() { return { so, du, phanTram, chonMan, dienMan, chinh, thanhTep }; } };
})();
