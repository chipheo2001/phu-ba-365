"use strict";
// Động tác của mèo: tự diễn khi để yên, và phản ứng khi chạm. Chạm một chỗ nhiều lần thì mỗi lần ra một trò khác.
// Mỗi động tác là một hàm theo tiến độ p (0 tới 1), trả về tư thế để meo.js vẽ:
// dau [lệch x, lệch y, nghiêng], mat [x, y] hướng nhìn, duoi độ quẫy thêm.
self.DongTac = (() => {
  const { $ } = Chung, lich = $("lich"), mem = (t) => t * t * (3 - 2 * t);
  // nội suy qua các mốc [[p, giá trị], …], giá trị là số hoặc mảng số
  function moc(p, ds) {
    if (p <= ds[0][0]) return ds[0][1];
    for (let i = 1; i < ds.length; i++) if (p <= ds[i][0]) {
      const [a, u] = ds[i - 1], [b, v] = ds[i], t = mem((p - a) / (b - a));
      return Array.isArray(u) ? u.map((x, j) => x + (v[j] - x) * t) : u + (v - u) * t;
    }
    return ds.at(-1)[1];
  }
  const trong = (p, a, b) => p >= a && p <= b;
  const NGHI = { T: [89, 192], P: [211, 192] };
  const TO = '<rect x="-29" y="-15" width="58" height="30" rx="4" fill="#8FD0A8" stroke="#2F8272" stroke-width="2.500"/><circle r="7.500" fill="#DFF3E6"/><path d="M-21 -8h7M14 8h7" stroke="#2F8272" stroke-width="2.500" stroke-linecap="round"/>';
  const xapTien = (lop) => `<g class="${lop}"><path d="M-29 0H29V22Q0 27 -29 22Z" fill="#5FB07F"/><path d="M-29 6Q0 11 29 6M-29 12Q0 17 29 12M-29 18Q0 23 29 18" fill="none" stroke="#2F8272" stroke-width="1.800"/>${TO}</g>`;
  const TIEN = `<g id="tienDem">${xapTien("xap-tien")}${xapTien("da-dem")}<g class="to-tien">${TO}</g></g>`;
  const mo = (id, v) => $(id)?.setAttribute("opacity", v);
  const nham = (co) => lich.classList.toggle("nham", co);
  function gio(ben, cho, thit) {
    const g = $("gio" + ben), kieu = cho ? (thit ? "thit" : "mu") : "";
    if (!g) return;
    if ((g.dataset.kieu || "") !== kieu) { g.dataset.kieu = kieu; g.innerHTML = cho ? VeMeo.gio(Meo.chon, thit, ben) : ""; $("chan" + ben).style.opacity = cho ? 0 : ""; }
    if (!cho) return;
    const [a, b] = VeMeo.VAI[ben], [x, y] = cho.map((v) => v.toFixed(1)), [vien, tay, ban] = g.children;
    for (const net of [vien, tay]) net.setAttribute("d", `M${a} ${b}L${x} ${y}`);
    ban.setAttribute("transform", `translate(${x} ${y}) rotate(${(Math.atan2(y - b, x - a) * 180 / Math.PI - 90).toFixed(1)})`);
  }
  const ngap = (v) => { const g = $("miengNgap"); if (!g) return; g.setAttribute("opacity", v > .03 ? 1 : 0); g.setAttribute("transform", `translate(150 152) scale(${(.45 + .55 * v).toFixed(3)} ${Math.max(v, .01).toFixed(3)}) translate(-150 -152)`); };
  const nhinToi = (x, y) => { const dx = x - 150, dy = y - 118, d = Math.hypot(dx, dy) || 1, m = Math.min(d / 90, 1); return [dx / d * m, dy / d * m]; };
  const vat = (html, x, y, g = 0) => { const v = $("vatLa"); if (!v) return; if (v.dataset.la !== html.slice(0, 20)) { v.innerHTML = html; v.dataset.la = html.slice(0, 20); } v.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})`); };

  let nay = null, bat = 0, sau = null, da = {}; // da: những việc chỉ làm một lần trong lượt diễn, như thả tim
  const DS = {
    ngap: { ms: 2800, buoc(p) { nham(trong(p, .14, .84)); ngap(moc(p, [[.12, 0], [.3, 1], [.62, 1], [.78, 0]])); return { dau: moc(p, [[0, [0, 0, 0]], [.34, [0, -7, -5]], [.62, [0, -8, -5]], [1, [0, 0, 0]]]), mat: [0, 0] }; } },
    vuon: { ms: 2900, lop: "vuon", buoc(p) { nham(trong(p, .16, .72)); const r = moc(p, [[0, 0], [.3, 1], [.62, 1], [1, 0]]); $("chanT").style.transform = `translate(${-13 * r}px,${5 * r}px)`; $("chanP").style.transform = `translate(${13 * r}px,${5 * r}px)`; ngap(moc(p, [[.34, 0], [.46, .75], [.58, .75], [.68, 0]])); return { dau: moc(p, [[0, [0, 0, 0]], [.3, [0, 13, 0]], [.62, [0, 13, 0]], [.82, [0, -6, 0]], [1, [0, 0, 0]]]), mat: [0, .2], duoi: 1.1 * r }; } },
    liem: { ms: 5000, buoc(p) {
      const l = trong(p, .15, .5) ? Math.sin((p - .15) * 62) : 0;
      nham(trong(p, .52, .9)); mo("luoiMeo", trong(p, .15, .5) && l > -.35 ? 1 : 0);
      gio("T", moc(p, [[0, NGHI.T], [.13, [124, 178]], [.5, [124, 178]], [.58, [96, 112]], [.66, [82, 142]], [.74, [98, 108]], [.82, [82, 144]], [.93, [88, 180]], [1, NGHI.T]]).map((v, i) => v + (i ? l * 2.5 : 0)));
      return { dau: moc(p, [[0, [0, 0, 0]], [.15, [-4, 4, -7]], [.5, [-4, 4, -7]], [.6, [-3, 0, -10]], [.7, [-6, 3, -4]], [.78, [-3, 0, -10]], [1, [0, 0, 0]]]).map((v, i) => v + (i === 1 ? l * 2 : 0)), mat: [-.35, .8] };
    } },
    nghieng: { ms: 2700, dau() { this.b = Math.random() < .5 ? -1 : 1; }, buoc(p) { const b = this.b; return { dau: moc(p, [[0, [0, 0, 0]], [.2, [4 * b, 2, 15 * b]], [.46, [4 * b, 2, 15 * b]], [.6, [-3 * b, 1, -11 * b]], [.8, [-3 * b, 1, -11 * b]], [1, [0, 0, 0]]]), mat: [0, .15] }; } },
    buom: { ms: 7600, xong() { Meo.noi("Hụt rồi…"); }, buoc(p) {
      const rung = [Math.sin(p * 70) * 5, Math.cos(p * 96) * 5];
      const [x, y] = moc(p, [[0, [-40, 70]], [.2, [52, -8]], [.38, [150, -26]], [.54, [232, 16]], [.68, [238, 20]], [.74, [282, -30]], [.88, [350, -96]], [1, [430, -190]]]).map((v, i) => v + rung[i]);
      vat(VeMeo.BUOM, x, y, moc(p, [[0, 24], [.5, 10], [.7, -14], [1, 30]]));
      $("canhBuom")?.setAttribute("transform", `scale(${(.25 + .75 * Math.abs(Math.cos(p * 150))).toFixed(2)} 1)`);
      lich.classList.toggle("rinh", trong(p, .5, .67));
      gio("P", trong(p, .66, .86) ? moc(p, [[.66, NGHI.P], [.71, [254, 76]], [.76, [262, 92]], [.86, NGHI.P]]) : null, true);
      return { dau: moc(p, [[0, [0, 0, 0]], [.5, [0, 0, 0]], [.6, [4, 9, 3]], [.67, [4, 9, 3]], [.71, [10, -9, 7]], [.86, [0, 0, 0]], [1, [0, 0, 0]]]), mat: p < .92 ? nhinToi(x, y) : [0, .2], duoi: trong(p, .45, .72) ? .9 : 0 };
    } },
    len: { ms: 6400, buoc(p) {
      const [x, y] = moc(p, [[0, [-46, 161]], [.24, [40, 161]], [.4, [40, 161]], [.44, [24, 161]], [.53, [42, 161]], [.62, [42, 161]], [.76, [-34, 161]], [.8, [-44, 176]], [.92, [-60, 420]], [1, [-60, 420]]]);
      vat(VeMeo.LEN, x, y, x * 3.4);
      gio("T", trong(p, .34, .78) ? moc(p, [[.34, NGHI.T], [.4, [62, 146]], [.44, [46, 158]], [.52, [66, 140]], [.58, [74, 128]], [.63, [44, 156]], [.7, [40, 160]], [.78, NGHI.T]]) : null);
      return { dau: moc(p, [[0, [0, 0, 0]], [.2, [-6, 2, -7]], [.66, [-8, 4, -9]], [.8, [-9, 0, -12]], [1, [0, 0, 0]]]), mat: p < .84 ? nhinToi(x, Math.min(y, 210)) : [-.2, .4], duoi: trong(p, .3, .7) ? .7 : 0 };
    } },
    daykinh: { ms: 2600, buoc(p) {
      gio("P", moc(p, [[0, NGHI.P], [.28, [160, 146]], [.4, [156, 132]], [.62, [156, 132]], [.9, [206, 184]], [1, NGHI.P]]));
      $("kinhMeo")?.setAttribute("transform", `translate(0 ${moc(p, [[0, 0], [.1, 5], [.28, 5], [.4, -3], [.7, 0]]).toFixed(1)})`);
      vat('<path d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#fff"/>', 212, 98, p * 200); const s = moc(p, [[.42, 0], [.52, 1], [.68, 0]]); $("vatLa")?.firstChild?.setAttribute("transform", `scale(${Math.max(s, .001).toFixed(3)})`);
      return { dau: moc(p, [[0, [0, 0, 0]], [.4, [0, -5, -4]], [.65, [0, -5, -4]], [1, [0, 0, 0]]]), mat: [0, 0] };
    } },
    duimat: { ms: 3800, buoc(p) {
      nham(trong(p, .08, .92));
      const q = trong(p, .16, .5) ? (p - .16) * 74 : 0;
      gio("T", p < .6 ? moc(p, [[0, NGHI.T], [.14, [104, 126]], [.5, [104, 126]], [.6, NGHI.T]]).map((v, i) => v + (q ? (i ? Math.sin(q) : Math.cos(q)) * 6 : 0)) : null);
      ngap(moc(p, [[.6, 0], [.7, 1], [.82, 1], [.9, 0]]));
      return { dau: moc(p, [[0, [0, 3, 3]], [.16, [-3, 2, -8]], [.5, [-3, 2, -8]], [.74, [0, -6, -3]], [1, [0, 0, 0]]]), mat: [0, .5] };
    } },
    chao: { ms: 2500, noi: ["Meo~ vô chơi nè!", "Tới rồi hả?", "Mèo đợi nãy giờ"], buoc(p) {
      const r = moc(p, [[0, 0], [.18, 1], [.82, 1], [1, 0]]), v = Math.sin(p * 34) * 13 * r;
      gio("T", [89 - 45 * r + v, 192 - 98 * r], true);
      return { dau: [-2 * r, -3 * r, -6 * r + v * .12], mat: [0, 0], duoi: .5 * r };
    } },
    uoa: { ms: 3600, buoc(p) {
      const mo = p > .58; if (mo && !da.uoa) { da.uoa = true; Meo.noi("Ú òa!"); }
      lich.classList.toggle("vui", mo && p < .94);
      const rung = p > .18 && !mo ? Math.sin(p * 90) * 1.5 : 0, nua = (b, che, xoe) => moc(p, [[0, NGHI[b]], [.16, che], [.56, che], [.64, xoe], [.84, xoe], [1, NGHI[b]]]).map((v) => v + rung);
      gio("T", nua("T", [113, 122], [42, 104]), mo); gio("P", nua("P", [187, 122], [258, 104]), mo);
      return { dau: moc(p, [[0, [0, 0, 0]], [.2, [0, 6, 0]], [.55, [0, 6, 0]], [.64, [0, -8, 0]], [.84, [0, -5, 0]], [1, [0, 0, 0]]]), mat: [0, 0] };
    } },
    hatxi: { ms: 2500, buoc(p) {
      if (p > .47 && !da.hatxi) { da.hatxi = true; Meo.noi("Hắt xì!"); }
      nham(trong(p, .2, .74)); ngap(moc(p, [[.16, 0], [.42, .6], [.47, 0]]));
      const s = moc(p, [[.46, 0], [.6, 1], [.72, 1.3]]);
      if (trong(p, .46, .72)) { vat('<g fill="#fff"><path d="M-26 14q-4 9 1 11q5-2 1-11zM0 20q-4 10 1 12q5-2 1-12zM26 14q-4 9 1 11q5-2 1-11z"/></g>', 150, 172); $("vatLa")?.firstChild?.setAttribute("transform", `scale(${s.toFixed(2)})`); $("vatLa")?.firstChild?.setAttribute("opacity", moc(p, [[.6, 1], [.72, 0]]).toFixed(2)); }
      return { dau: moc(p, [[0, [0, 0, 0]], [.4, [0, -11, -5]], [.46, [0, -13, -6]], [.5, [0, 15, 4]], [.62, [0, 11, 2]], [1, [0, 0, 0]]]), mat: [0, -.3] };
    } },
    hon: { ms: 2800, noi: ["Chụt!", "Moah~"], buoc(p) {
      if (p > .46 && !da.hon) { da.hon = true; Meo.tim(); }
      lich.classList.toggle("vui", trong(p, .4, .9));
      gio("P", moc(p, [[0, NGHI.P], [.2, [164, 166]], [.38, [164, 166]], [.54, [262, 112]], [.78, [262, 112]], [1, NGHI.P]]), p > .42);
      return { dau: moc(p, [[0, [0, 0, 0]], [.25, [2, 3, 4]], [.54, [6, -5, 9]], [.78, [6, -5, 9]], [1, [0, 0, 0]]]), mat: [.3, 0], duoi: .4 };
    } },
    nhay: { ms: 4200, noi: ["Là la la~", "Quẩy lên!"], buoc(p) {
      const r = moc(p, [[0, 0], [.1, 1], [.88, 1], [1, 0]]), b = Math.sin(p * Math.PI * 9) * r;
      lich.classList.toggle("vui", trong(p, .06, .92));
      gio("T", [89 - 34 * r, 192 - (42 + 34 * Math.max(b, 0)) * r]); gio("P", [211 + 34 * r, 192 - (42 + 34 * Math.max(-b, 0)) * r]);
      return { dau: [b * 9, -Math.abs(b) * 5, b * 9], mat: [0, 0], duoi: 1.2 * r };
    } },
    lecluoi: { ms: 2400, noi: ["Lêu lêu~", "Blè~"], dau() { this.b = Math.random() < .5 ? -1 : 1; }, buoc(p) {
      mo("luoiMeo", trong(p, .14, .84) ? 1 : 0);
      return { dau: moc(p, [[0, [0, 0, 0]], [.18, [0, 3, 11 * this.b]], [.8, [0, 3, 11 * this.b]], [1, [0, 0, 0]]]).map((v, i) => v + (i === 2 && trong(p, .2, .8) ? Math.sin(p * 38) * 2.5 : 0)), mat: [0, 0] };
    } },
    // ---- phản ứng khi chạm ----
    // trò đổi bằng xu: tay trái giữ xấp tiền, tay phải lật từng tờ sang bên
    demtien: { ms: 5200, noi: ["Để mèo đếm coi…", "Tiền đâu, tiền đâu…"], xong() { Meo.noi("Đủ rồi nha!"); }, buoc(p) {
      const r = moc(p, [[0, 0], [.08, 1], [.9, 1], [1, 0]]), n = trong(p, .1, .88) ? (p - .1) / .78 * 9 : p < .1 ? 0 : 9, t = n % 1, q = trong(p, .1, .88) ? moc(t, [[0, 0], [.55, 1], [1, 1]]) : 0;
      const g = (b, x, y) => [NGHI[b][0] + (x - NGHI[b][0]) * r, NGHI[b][1] + (y - NGHI[b][1]) * r];
      gio("T", g("T", 106, 194)); gio("P", g("P", 178 + 34 * Math.sin(Math.PI * Math.min(t / .8, 1)) * (n < 9 ? 1 : 0), 192 - 14 * q * (1 - q) * 4));
      vat(TIEN, 0, 0); const v = $("vatLa"), bay = v?.querySelector(".to-tien"), xap = v?.querySelector(".xap-tien"), dem = v?.querySelector(".da-dem");
      if (bay) { v.setAttribute("opacity", r.toFixed(2)); bay.setAttribute("transform", `translate(${(132 + 74 * q).toFixed(1)} ${(186 - 26 * Math.sin(Math.PI * q)).toFixed(1)}) rotate(${(-8 + 34 * q).toFixed(1)}) scale(${(1 - .5 * Math.sin(Math.PI * q)).toFixed(2)} 1)`); bay.setAttribute("opacity", n > 0 && n < 9 && t < .98 ? 1 : 0); xap.setAttribute("transform", `translate(132 ${(186 + n * .9).toFixed(1)})`); xap.setAttribute("opacity", n < 8.9 ? 1 : 0); dem.setAttribute("transform", `translate(206 ${(194 - n * .9).toFixed(1)})`); dem.setAttribute("opacity", n >= .55 ? 1 : 0); }
      return { dau: [2 * Math.sin(p * 30) * r, 4 * r, (-4 + 7 * q) * r], mat: [(-.5 + 1.1 * q) * r, .9 * r], duoi: .5 * r };
    } },
    haitay: { ms: 1900, noi: ["Đập hai tay!"], buoc(p) {
      if (p > .28 && !da.haitay) { da.haitay = true; Meo.tim(); }
      const di = (b, x) => moc(p, [[0, NGHI[b]], [.2, [x, 110]], [.28, [x, 94]], [.36, [x, 104]], [.44, [x, 94]], [.72, [x, 94]], [1, NGHI[b]]]);
      gio("T", di("T", 36), true); gio("P", di("P", 264), true);
      return { dau: moc(p, [[0, [0, 0, 0]], [.28, [0, -8, 0]], [.72, [0, -6, 0]], [1, [0, 0, 0]]]), mat: [0, -.2] };
    } },
    dui: { ms: 1500, buoc: (p) => ({ dau: [Math.sin(p * 19) * 7 * (1 - p), -3 * (1 - p), Math.sin(p * 19 + .6) * 9 * (1 - p)], mat: [0, 0] }) },
    daptayT: { ms: 1500, noi: ["Đập tay nè!"], buoc: (p) => dapTay(p, "T") }, daptayP: { ms: 1500, noi: ["Đập tay nè!"], buoc: (p) => dapTay(p, "P") },
    duoi: { ms: 1500, noi: ["Ê, cái đuôi!", "Buông ra coi"], buoc: (p) => ({ dau: moc(p, [[0, [0, 0, 0]], [.16, [7, -5, 9]], [.7, [7, -3, 9]], [1, [0, 0, 0]]]), mat: [1, -.15], duoi: 3.2 * (1 - p) }) },
    ngua: { ms: 3200, lop: "ngua", noi: ["Xoa bụng đi", "Gãi chỗ này nè"], buoc(p) {
      nham(false); lich.classList.toggle("vui", trong(p, .14, .9));
      const r = moc(p, [[0, 0], [.2, 1], [.8, 1], [1, 0]]), l = Math.sin(p * 40) * 5 * r, d = (a, b) => a.map((v, i) => v + (b[i] - v) * r);
      gio("T", d(NGHI.T, [62, 118 + l]), true); gio("P", d(NGHI.P, [240, 116 - l]), true);
      return { dau: [-3 * r, 7 * r, -17 * r + l * .5], mat: [0, 0], duoi: .8 * r };
    } },
  };
  function dapTay(p, ben) {
    const b = ben === "T" ? -1 : 1, cao = [150 + b * 114, 96];
    if (p > .3 && !da.dap) { da.dap = true; Meo.tim(); }
    gio(ben, moc(p, [[0, NGHI[ben]], [.2, [cao[0], cao[1] + 14]], [.3, cao], [.36, [cao[0], cao[1] + 7]], [.42, cao], [.7, cao], [1, NGHI[ben]]]), true);
    return { dau: moc(p, [[0, [0, 0, 0]], [.3, [b * 4, -4, b * 7]], [.7, [b * 4, -4, b * 7]], [1, [0, 0, 0]]]), mat: [b * .8, -.3] };
  }

  function dung() {
    if (!nay) return;
    const x = nay; nay = null;
    lich.classList.remove("nham", "rinh", ...(x.lop ? [x.lop] : []));
    if (["ngua", "uoa", "hon", "nhay"].some((k) => x === DS[k])) lich.classList.remove("vui");
    if (Meo.dangGoi) lich.classList.add("goi");
    for (const b of ["T", "P"]) { gio(b, null); const c = $("chan" + b); if (c) c.style.transform = ""; }
    ngap(0); mo("luoiMeo", 0); $("kinhMeo")?.removeAttribute("transform");
    const v = $("vatLa"); if (v) { v.innerHTML = ""; delete v.dataset.la; v.removeAttribute("opacity"); }
  }
  const DAU = ["ngap", "nghieng", "hatxi", "lecluoi"]; // chỉ dùng cái đầu, nên mèo đứng thử đồ cũng làm được
  function dien(ten, tiep) {
    dung();
    if (Meo.tinh.matches || !DS[ten] || (Meo.dang !== "nam" && !DAU.includes(ten))) return;
    da = {}; sau = tiep || null;
    nay = DS[ten]; bat = performance.now(); nay.dau?.();
    if (nay.lop) lich.classList.add(nay.lop);
    lich.classList.remove("goi");
    if (nay.noi) Meo.noi(nay.noi[Math.floor(Math.random() * nay.noi.length)]);
    hen(nay.ms + nghi());
  }
  function buoc(luc) {
    if (!nay) return null;
    const p = (luc - bat) / nay.ms;
    if (p >= 1) { const x = nay, t = sau; dung(); x.xong?.(); if (t) dien(t); return null; }
    return nay.buoc(Math.max(p, 0));
  }

  // ---------- chạm: mỗi chỗ có một chuỗi trò, lần sau khác lần trước ----------
  const TRO = {
    dau: ["dui", "uoa", "lecluoi", "nghieng", "hatxi", "nhay"], tay: ["dap", "hon", "haitay", "liem", "chao"],
    duoi: ["duoi", "vuon", "hatxi"], lung: ["ngua", "nhay", "vuon", "ngap"],
  }, luot = {};
  let lucCham = 0, choCu = "";
  function cham(phan) {
    const cho = phan.matches(".chan") ? "tay" : phan.matches(".duoi-meo") ? "duoi" : phan.matches(".minh") ? "lung" : "dau", luc = performance.now();
    const doDap = cho === choCu && luc - lucCham < 900; lucCham = luc; choCu = cho;
    if (doDap && nay) { if (cho === "dau") Meo.tim(); return; } // gãi liên tục thì cho diễn nốt trò đang dở
    const ds = cho === "tay" && self.ManHinh?.demTien ? ["demtien", ...TRO.tay] : TRO[cho], i = luot[cho] = (luot[cho] ?? -1) + 1, ten = ds[i % ds.length];
    if (ten === "dui") Meo.xoa(); else if (cho === "dau") Meo.tim();
    dien(ten === "dap" ? (phan.id === "chanT" ? "daptayT" : "daptayP") : ten);
  }

  // ---------- tự diễn khi để yên ----------
  const BO = ["buom", "liem", "nghieng", "len", "ngap", "vuon", "uoa", "hatxi", "hon", "nhay", "lecluoi"];
  let bo = [], henTu = 0;
  const nghi = () => (Meo.dangGoi ? 6000 : 2600) + Math.random() * 2600; // nghỉ giữa hai trò; có tờ mới thì để mèo gọi nhiều hơn
  function boc() {
    if (Meo.dang !== "nam") return DAU[Math.floor(Math.random() * DAU.length)];
    if (Meo.khuya) return Math.random() < .5 ? "ngap" : "duimat";
    if (!bo.length) { bo = [...BO, ...(["khong", "bitmat"].includes(Meo.chon.kinh) ? [] : ["daykinh"])]; for (let i = bo.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bo[i], bo[j]] = [bo[j], bo[i]]; } }
    return bo.pop();
  }
  function hen(ms) { clearTimeout(henTu); henTu = setTimeout(() => { if (!nay && Meo.roi) dien(boc()); else hen(1500); }, ms); }
  // mở app là mèo chào; buổi sáng thì vươn vai rồi ngáp
  function moMan() {
    hen(9000);
    setTimeout(() => { if (nay || !Meo.roi || Meo.dang !== "nam" || Meo.khuya) return; if (new Date().getHours() < 10) dien("vuon", "ngap"); else dien("chao"); }, 1300);
  }
  moMan();
  document.addEventListener("visibilitychange", () => { if (document.hidden) dung(); else moMan(); });

  return { buoc, dien, dung, cham, moc, DS, get dangDien() { return !!nay; } };
})();
