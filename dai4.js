"use strict";
// Chụp 4 tấm với mèo rồi trang trí: dán phụ kiện, chọn khung, chọn kiểu ghép. Ảnh xử lý ngay trên máy, không gửi đi đâu.
const Dai4 = (() => {
  const { e, nut } = Chung, RONG = 960, CAO = 720;
  // W, H: cỡ ảnh ghép; o: các ô [x, y, rộng]; chan: chiều cao phần chữ
  const KIEU = {
    dai: { ten: "Dải 4 ảnh", W: 1080, H: 3320, chan: 264, o: [0, 1, 2, 3].map((i) => [60, 60 + i * 759, 960]) },
    luoi: { ten: "Lưới 2 × 2", W: 1596, H: 1420, chan: 234, o: [[60, 60, 720], [816, 60, 720], [60, 636, 720], [816, 636, 720]] },
    mot: { ten: "Một ảnh lớn", W: 1080, H: 1020, chan: 234, o: [[60, 60, 960]] },
  };
  let luong = null;
  const tat = () => { luong?.getTracks().forEach((t) => t.stop()); luong = null; };
  const nghi = (ms) => new Promise((r) => setTimeout(r, ms));
  const man = (h, lop) => { h.className = `phong dai4 ${lop || ""}`; };

  // cắt giữa cho vừa khung 4:3; camera trước thì lật như soi gương
  function cat(nguon, w, h, lat) {
    const cv = e("canvas"), g = cv.getContext("2d"), tl = Math.max(RONG / w, CAO / h);
    cv.width = RONG; cv.height = CAO;
    if (lat) { g.translate(RONG, 0); g.scale(-1, 1); }
    g.drawImage(nguon, (RONG - w * tl) / 2, (CAO - h * tl) / 2, w * tl, h * tl);
    return cv;
  }
  // ghép thành một hình; tl nhỏ hơn 1 để xem trước cho nhanh
  async function ghep(bo, tl = 1) {
    const K = KIEU[bo.kieu], kh = PhuKien.KHUNG[bo.khung], cv = e("canvas"), g = cv.getContext("2d");
    cv.width = K.W * tl; cv.height = K.H * tl;
    await document.fonts.load('800 60px "Baloo 2"', "Phú Bà ệ");
    await PhuKien.veNen(g, bo.khung, cv.width, cv.height, tl);
    g.scale(tl, tl);
    for (const [i, [x, y, w]] of K.o.entries()) {
      const tam = bo.tam[bo.kieu === "mot" ? bo.nay : i], h = w * CAO / RONG;
      g.save(); g.beginPath(); g.roundRect(x, y, w, h, kh.lo ? 12 : 36); g.clip();
      g.drawImage(tam.anh, x, y, w, h);
      for (const s of tam.dan) await PhuKien.dan(g, s, x, y, w, h);
      g.restore();
    }
    const n = new Date(), y = K.H - K.chan, chu = kh.tua || (Meo.ten ? `Tôi và ${Meo.ten}` : "Phú Bà 365"), ngay = `${String(n.getDate()).padStart(2, "0")}.${String(n.getMonth() + 1).padStart(2, "0")}.${n.getFullYear()}`;
    g.textAlign = "center"; g.font = '800 92px "Baloo 2",sans-serif';
    if (kh.o) { g.fillStyle = "#FFFDF8"; const r = Math.min(g.measureText(chu).width + 120, K.W - 120); g.beginPath(); g.roundRect((K.W - r) / 2, y + 26, r, 178, 60); g.fill(); }
    g.fillStyle = kh.o ? "#4A2A17" : kh.chu || "#4A2A17";
    g.fillText(chu, K.W / 2, y + 124, K.W - 200);
    g.font = '700 44px "Baloo 2",sans-serif'; g.fillText(ngay, K.W / 2, y + 182);
    return cv;
  }

  // ---------- xong: lưu, gửi, hoặc sửa tiếp ----------
  async function xong(h, bo) {
    man(h); h.replaceChildren(e("p", "", "Đợi mèo rửa ảnh…"));
    const tep = await Chung.tep(await ghep(bo), "phu-ba-va-meo.jpg"), dai = e("img", "dai"), url = URL.createObjectURL(tep);
    dai.src = url; dai.alt = "Ảnh chụp với mèo";
    const luu = nut("Lưu hoặc gửi ảnh", () => Chung.gui(tep).catch(() => {})); // tự đóng bảng chia sẻ thì thôi
    const hang = e("div", "hai"); hang.append(nut("Sửa tiếp", () => { URL.revokeObjectURL(url); trangTri(h, bo); }), nut("Xong", Phong.dong));
    h.replaceChildren(dai, luu, hang);
    h.scrollTo(0, 0);
  }

  // ---------- trang trí ----------
  const NHAC = "Chạm món để dán. Kéo để dời, hai ngón để phóng và xoay.";
  function trangTri(h, bo) {
    man(h, "trangtri");
    const dau = e("header"), san = e("div", "san"), giay = e("div", "giayanh"), lop = e("div", "lopdan"), vien = e("div", "vien"), hang = e("div", "hangtam"), bang = e("div", "bangtt"), tab = e("div", "loai"), ke = e("div", "kett"), nhac = e("p", "", NHAC);
    const tam = () => bo.tam[bo.nay];
    let mon = null, muc = "phukien", lanVe = 0;
    const sua = () => muc === "phukien" || muc === "meo", laMeo = (s) => PhuKien.MON[s.ma].meo;
    dau.append(nut("Chụp lại", () => bo.lai(h), "nhe"), e("h2", "", "Trang trí ảnh"), nut("Xong", () => xong(h, bo)));

    // --- dán, kéo, phóng, xoay
    const dat = (el, s) => { const [, , w, c] = PhuKien.MON[s.ma].khung; el.style.cssText = `left:${s.x * 100}%;top:${s.y * 100}%;width:${s.r * 100}%;aspect-ratio:${w}/${c};transform:translate(-50%,-50%) rotate(${s.g}deg)`; };
    const oCua = (s) => lop.children[tam().dan.indexOf(s)];
    function chon(s) { mon = s; vien.hidden = !s; if (s) { dat(vien, s); doi.hidden = !laMeo(s); } }
    const lai = () => { if (mon) { dat(oCua(mon), mon); dat(vien, mon); } };
    function veLop() {
      lop.replaceChildren(...tam().dan.map((s) => {
        const d = e("div", "mondan2"); d.innerHTML = PhuKien.svg(PhuKien.MON[s.ma]); d.tabIndex = 0; d.setAttribute("role", "button"); d.setAttribute("aria-label", PhuKien.MON[s.ma].ten);
        d.onfocus = () => chon(s);
        d.onkeydown = (ev) => {
          const b = { ArrowLeft: ["x", -.02], ArrowRight: ["x", .02], ArrowUp: ["y", -.02], ArrowDown: ["y", .02], "+": ["r", .03], "=": ["r", .03], "-": ["r", -.03], "[": ["g", -6], "]": ["g", 6] }[ev.key];
          if (ev.key === "Delete" || ev.key === "Backspace") { ev.preventDefault(); bo1(s); } else if (b) { ev.preventDefault(); s[b[0]] += b[1]; s.r = Math.max(s.r, .06); lai(); }
        };
        dat(d, s); return d;
      }));
      if (mon && !tam().dan.includes(mon)) chon(null);
    }
    function bo1(s) { tam().dan.splice(tam().dan.indexOf(s), 1); chon(null); veLop(); veHang(); }
    const xoa = nut("", () => mon && bo1(mon), "xoadan"), nam = e("span", "namdan");
    xoa.setAttribute("aria-label", "Bỏ món này"); xoa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7L17 17M17 7L7 17" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg>';
    nam.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16 8M10 7.500H16.500V14M7.500 10V16.500H14" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    // mèo có thêm nút đổi dáng ngay trên hình
    const doi = nut("", () => mon && doiDang(mon, DangChup.khac(mon.ma)), "doidang");
    doi.setAttribute("aria-label", "Đổi dáng mèo"); doi.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9A7.500 7.500 0 0 0 5.500 8M5 15A7.500 7.500 0 0 0 18.500 16M5 4V8.500H9.500M19 20V15.500H14.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function doiDang(s, ma) { Object.assign(s, DangChup.dat(ma, s.x < .5 ? 0 : 1)); veLop(); chon(s); veHang(); veKe(); }
    vien.append(xoa, nam, doi); vien.hidden = true;
    const ngon = new Map(); let goc = null;
    const kep = (v, a, b) => Math.min(b, Math.max(a, v));
    function lamGoc(tay) { // ghi lại lúc bắt đầu để tính theo độ lệch, không bị trôi
      const r = lop.getBoundingClientRect();
      goc = mon && { s: { ...mon }, r, tay, q: [...ngon.values()].map((v) => [...v]) };
    }
    giay.onpointerdown = (ev) => {
      if (!sua() || ev.target.closest(".xoadan,.doidang")) return;
      const tay = !!ev.target.closest(".namdan"), d = ev.target.closest(".mondan2");
      ngon.set(ev.pointerId, [ev.clientX, ev.clientY]);
      try { giay.setPointerCapture(ev.pointerId); } catch { /* kệ */ }
      if (!tay && ngon.size === 1) { giay.trong = !d; if (d) chon(tam().dan[[...lop.children].indexOf(d)]); }
      lamGoc(tay);
    };
    giay.onpointermove = (ev) => {
      if (!ngon.has(ev.pointerId)) return;
      ngon.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (!mon || !goc) return;
      const { s, r, tay, q } = goc, n = [...ngon.values()], tamX = r.left + s.x * r.width, tamY = r.top + s.y * r.height;
      const xoay = (a, b, c, d) => { // từ vectơ a→b sang c→d: phóng bao nhiêu, xoay bao nhiêu
        const v = [b[0] - a[0], b[1] - a[1]], u = [d[0] - c[0], d[1] - c[1]];
        mon.r = kep(s.r * Math.hypot(...u) / (Math.hypot(...v) || 1), .06, 1.6);
        mon.g = s.g + (Math.atan2(u[1], u[0]) - Math.atan2(v[1], v[0])) * 180 / Math.PI;
      };
      if (tay) xoay([tamX, tamY], q[0], [tamX, tamY], n[0]);
      else if (n.length > 1 && q.length > 1) { xoay(q[0], q[1], n[0], n[1]); mon.x = s.x + ((n[0][0] + n[1][0]) - (q[0][0] + q[1][0])) / 2 / r.width; mon.y = s.y + ((n[0][1] + n[1][1]) - (q[0][1] + q[1][1])) / 2 / r.height; }
      else if (!giay.trong) { mon.x = s.x + (n[0][0] - q[0][0]) / r.width; mon.y = s.y + (n[0][1] - q[0][1]) / r.height; }
      mon.x = kep(mon.x, -.1, 1.1); mon.y = kep(mon.y, -.1, 1.1);
      if (Math.hypot(n[0][0] - q[0][0], n[0][1] - q[0][1]) > 6 || n.length > 1) giay.trong = false;
      lai();
    };
    giay.onpointerup = giay.onpointercancel = (ev) => { if (!ngon.delete(ev.pointerId)) return; if (giay.trong && !ngon.size) chon(null); if (ngon.size) lamGoc(false); else { goc = null; veHang(); } };

    // --- hàng bốn tấm nhỏ
    function veHang() {
      const co = sua() || (muc === "kieu" && bo.kieu === "mot");
      hang.hidden = !co; if (!co) return;
      hang.replaceChildren(...bo.tam.map((t, i) => {
        const b = nut("", () => { bo.nay = i; chon(null); ve(); }), c = e("canvas"), g = c.getContext("2d"); c.width = 120; c.height = 90;
        g.drawImage(t.anh, 0, 0, 120, 90); (async () => { for (const s of t.dan) await PhuKien.dan(g, s, 0, 0, 120, 90); })();
        b.append(c); b.setAttribute("aria-label", `Tấm ${i + 1}`); b.setAttribute("aria-pressed", i === bo.nay); return b;
      }));
      if (muc === "phukien") hang.append(nut("Dán cả 4", () => {
        const ds = tam().dan.filter((s) => !laMeo(s));
        if (!ds.length) { nhac.textContent = "Dán món nào đó lên tấm này trước đã."; return; }
        for (const t of bo.tam) if (t !== tam()) t.dan = [...t.dan.filter(laMeo), ...ds.map((s) => ({ ...s }))];
        nhac.textContent = "Đã dán y vậy lên cả 4 tấm."; veHang();
      }, "chep"));
    }

    // --- kệ đồ theo từng mục
    const o = (hinh, ten, viec, dang) => { const b = nut("", viec, "o"); b.innerHTML = hinh; b.append(e("span", "", ten)); if (dang != null) b.setAttribute("aria-pressed", dang); return b; };
    function veKe() {
      const cuon = ke.scrollLeft;
      const meoNay = tam().dan.filter(laMeo).at(-1);
      ke.replaceChildren(...(muc === "meo" ? Object.entries(DangChup.DS).map(([ma, d]) => o(PhuKien.svg(PhuKien.MON[`meo-${ma}`]), d.ten, () => {
        let s = tam().dan.filter(laMeo).at(-1); if (!s) tam().dan.push(s = { x: .8 }); // tấm này lỡ bỏ mèo rồi thì thêm lại
        doiDang(s, ma);
      }, meoNay?.ma === `meo-${ma}`)) : muc === "phukien" ? Object.entries(PhuKien.MON).filter(([, m]) => !m.meo).map(([ma, m]) => o(PhuKien.svg(m), m.ten, () => {
        if (tam().dan.length >= 14) { nhac.textContent = "Nhiều quá rồi, bỏ bớt món nào đi."; return; }
        const s = { ma, x: m.x ?? .5, y: m.y ?? .5, r: m.r, g: 0 }; while (tam().dan.some((t) => Math.hypot(t.x - s.x, t.y - s.y) < .02)) { s.x += .05; s.y += .05; }
        tam().dan.push(s); veLop(); chon(s); veHang(); nhac.textContent = NHAC;
      })) : muc === "khung" ? Object.entries(PhuKien.KHUNG).map(([ma, x]) => o(`<i style='background:${PhuKien.nenCss(ma)}'><b></b><b></b></i>`, x.ten, () => { bo.khung = ma; ve(); }, bo.khung === ma))
        : Object.entries(KIEU).map(([ma, x]) => o(`<i class="kieu ${ma}">${"<b></b>".repeat(x.o.length)}</i>`, x.ten, () => { bo.kieu = ma; ve(); }, bo.kieu === ma))));
      ke.scrollLeft = cuon;
    }
    async function ve() {
      const lan = ++lanVe;
      for (const b of tab.children) b.setAttribute("aria-selected", b.dataset.k === muc);
      veKe(); veHang();
      nhac.textContent = muc === "phukien" ? NHAC : muc === "meo" ? "Chọn dáng cho mèo ở tấm này." : muc === "khung" ? "Chọn khung cho cả tấm hình." : bo.kieu === "mot" ? "Chọn tấm muốn phóng lớn." : "Chọn cách xếp ảnh.";
      if (sua()) { giay.className = "giayanh"; veLop(); giay.replaceChildren(tam().anh, lop, vien); return; }
      const cv = await ghep(bo, .42).catch(() => null);
      if (lan !== lanVe || !cv) return;
      giay.className = "giayanh xem"; giay.replaceChildren(cv);
    }
    for (const [k, ten] of [["phukien", "Phụ kiện"], ["meo", "Dáng mèo"], ["khung", "Khung"], ["kieu", "Kiểu ghép"]]) { const b = nut(ten, () => { muc = k; chon(null); ke.scrollLeft = 0; ve(); }); b.dataset.k = k; b.setAttribute("role", "tab"); tab.append(b); }
    tab.setAttribute("role", "tablist"); nhac.setAttribute("aria-live", "polite");
    san.append(giay); bang.append(hang, tab, ke, nhac);
    h.replaceChildren(dau, san, bang);
    ve();
  }
  const vaoTrangTri = (h, anh, lai, dang = DangChup.bon()) => { PhuKien.quen(); trangTri(h, { tam: anh.map((a, i) => ({ anh: a, dan: [dang[i]] })), nay: 0, khung: "tron", kieu: "dai", lai }); };

  // ---------- chụp ----------
  function chonAnh(h, loi) { // không mở được camera: chọn 4 ảnh có sẵn
    man(h);
    const o = e("input"); o.type = "file"; o.accept = "image/*"; o.multiple = true; o.hidden = true;
    const phu = e("p", "", loi);
    o.onchange = async () => {
      const ds = [...o.files].slice(0, 4); if (!ds.length) return;
      try {
        const tam = await Promise.all(ds.map(async (f) => { const a = new Image(), u = URL.createObjectURL(f); a.src = u; await a.decode(); const c = cat(a, a.naturalWidth, a.naturalHeight); URL.revokeObjectURL(u); return c; }));
        while (tam.length < 4) tam.push(tam[tam.length % ds.length]);
        vaoTrangTri(h, tam, (h2) => chonAnh(h2, loi));
      } catch { phu.textContent = "Có ảnh không đọc được, chọn ảnh khác nha."; }
    };
    h.replaceChildren(e("h2", "", "Chụp với mèo"), phu, nut("Chọn 4 ảnh", () => o.click()), o, nut("Thôi", Phong.dong, "nhe"));
  }
  async function batDau(h) {
    man(h); h.replaceChildren(e("p", "", "Đang mở camera…"));
    try {
      luong = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    } catch (loi) {
      return chonAnh(h, loi?.name === "NotAllowedError" ? "Camera đang bị chặn. Bật lại trong Cài đặt, hoặc chọn 4 ảnh có sẵn, mèo sẽ chen vô từng tấm." : "Chọn 4 ảnh có sẵn, mèo sẽ chen vô từng tấm.");
    }
    if (!h.isConnected) return tat();
    const v = e("video"), khung = e("div", "ngam"), con = e("div", "vach"), dem = e("div", "dem3"), cho = e("div", "mondan2"), phu = e("p", "", "Bốn tấm liên tiếp, mỗi tấm đếm ngược ba giây. Chụp xong mới trang trí.");
    v.muted = true; v.playsInline = true; v.autoplay = true; v.setAttribute("playsinline", ""); v.srcObject = luong;
    const dang = DangChup.bon(); // bốn dáng cho lượt này, lần chụp sau lại khác
    const ve = (i) => { const d = dang[i], m = PhuKien.MON[d.ma]; cho.innerHTML = PhuKien.svg(m); cho.style.cssText = `left:${d.x * 100}%;top:${d.y * 100}%;width:${d.r * 100}%;aspect-ratio:${m.khung[2]}/${m.khung[3]};transform:translate(-50%,-50%) rotate(${d.g}deg)`; };
    ve(0); for (let i = 0; i < 4; i++) con.append(e("i"));
    khung.append(v, cho, dem);
    const bam = nut("Bắt đầu chụp", async () => {
      bam.hidden = true; thoi.hidden = true;
      const tam = [];
      for (let i = 0; i < 4; i++) {
        ve(i); phu.textContent = `Tấm ${i + 1}/4`;
        for (const s of [3, 2, 1]) { dem.textContent = s; await nghi(800); if (!h.isConnected || !luong) return; }
        dem.textContent = "";
        tam.push(cat(v, v.videoWidth, v.videoHeight, true));
        con.children[i].className = "co"; khung.classList.remove("nhay"); khung.getBoundingClientRect(); khung.classList.add("nhay");
        await nghi(500);
      }
      tat();
      try { vaoTrangTri(h, tam, batDau, dang); } catch { chonAnh(h, "Chưa ghép được ảnh. Thử lại, hoặc chọn 4 ảnh có sẵn."); }
    }), thoi = nut("Thôi", Phong.dong, "nhe");
    h.replaceChildren(khung, con, phu, bam, thoi);
  }
  function mo(chup) { // bảng chọn kiểu ảnh
    const h = Phong.mo("dai4", "Chụp ảnh", tat), hang = e("div", "luoi"), mot = e("button", "la"), hai = e("button", "la");
    mot.type = hai.type = "button";
    mot.innerHTML = PhuKien.svg(PhuKien.MON["meo-chuv"]); mot.append(e("span", "", "Mình mèo thôi"));
    hai.innerHTML = `<div class="mau4">${"<i></i>".repeat(4)}</div>`; hai.append(e("span", "", "Tôi với mèo, 4 tấm"));
    mot.onclick = () => chup(mot.querySelector("span")); hai.onclick = () => batDau(h);
    hang.append(mot, hai);
    h.append(e("h2", "", "Chụp kiểu nào?"), hang, e("p", "nho", "Ảnh chỉ nằm trong máy bạn."), nut("Quay lại", Phong.dong, "nhe"));
  }
  return { mo };
})();
