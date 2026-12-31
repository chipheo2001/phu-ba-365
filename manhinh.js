"use strict";
// Đồ đổi xu cho màn hình: gáy lịch, giấy, kiểu xé, tiếng, cảnh sau lưng, trò của mèo.
// Món nào cũng thử được ngay trên lịch rồi mới đổi. Cảnh vẽ trong canh.js, chỉ tải khi có dùng.
self.ManHinh = (() => {
  const { $, e, nut, nho } = Chung, lich = $("lich"), goc = document.documentElement;
  const MON = {
    tro: { demtien: { ten: "Trò đếm tiền", gia: 20, chu: "Chạm vào chân là mèo ngồi đếm tiền." } },
    gay: { hoanhi: { ten: "Gáy lịch hoa nhí", gia: 10, chu: "Thay dải đỏ trên đầu lịch." } },
    giay: { oly: { ten: "Giấy ô ly học trò", gia: 10, chu: "Tờ lịch thành trang vở ngày xưa." } },
    xe: { maybay: { ten: "Xé lịch ra máy bay giấy", gia: 15, chu: "Tờ vừa xé gấp lại rồi bay đi." } },
    tieng: { co: { ten: "Tiếng xé giấy, tiếng meo", gia: 15, chu: "Chỉ kêu khi bạn chạm." } },
    // mau = màu tường, màu nắng, màu bóng: thay cho Phông nền khi treo cảnh. kieu = một món mà có nhiều cảnh
    canh: {
      phoco: { ten: "Cảnh ban công phố cổ", gia: 25, chu: "Nhà ống, dây điện, giàn hoa giấy.", mau: ["#CDE8F2", "#DDF1F8", "#8FBACB"] },
      bien: { ten: "Cảnh biển chiều", gia: 25, chu: "Tối thì thành biển đêm.", mau: ["#FFC9A3", "#FFDDBF", "#D99A72"] },
      mua: { ten: "Bộ cảnh Tết, Trung thu, Giáng sinh", gia: 30, chu: "Ba cảnh, thích cảnh nào treo cảnh đó.", kieu: { tet: "Tết", trungthu: "Trung thu", noel: "Giáng sinh" } },
      tet: { mau: ["#FFE3CF", "#FFEEDF", "#DDAE8C"] }, trungthu: { mau: ["#D9CBF3", "#E7DDF8", "#A896CC"] }, noel: { mau: ["#CFE6EC", "#E0F1F5", "#93B7C0"] },
    },
  };
  const chuCua = (k, ma) => (k === "canh" && MON.canh.mua.kieu[ma] ? "mua" : ma); // cảnh tet, trungthu, noel thuộc về món mua
  const co = (k, ma) => ViXu.co(k, chuCua(k, ma));
  let chon = nho.doc("man-chon", {}), tam = null;
  const dung = (k) => (tam && k in tam ? tam[k] : chon[k] && MON[k]?.[chon[k]] && co(k, chon[k]) ? chon[k] : "");
  const mauCanh = () => MON.canh[dung("canh")]?.mau || null;

  // ---------- áp lên màn hình ----------
  let dangTreo = "";
  async function treo(ma) {
    if (ma === dangTreo) return;
    dangTreo = ma; $("canh")?.remove(); document.body.classList.toggle("cocanh", !!ma);
    if (!ma) return;
    try { await Chung.tai("canh.js"); } catch { if (dangTreo === ma) { dangTreo = ""; document.body.classList.remove("cocanh"); } return; } // mất mạng: để nền trơn, lần sau thử lại
    if (dangTreo !== ma || $("canh")) return;
    const c = e("div"); c.id = "canh"; c.setAttribute("aria-hidden", "true"); c.innerHTML = Canh.ve(ma); document.body.prepend(c);
  }
  function ap() {
    lich.dataset.gay = dung("gay"); lich.dataset.giay = dung("giay");
    treo(dung("canh")); Meo.xemGio();
  }
  function bat(k, ma) { chon = { ...chon, [k]: ma || undefined }; nho.ghi("man-chon", JSON.stringify(chon)); ap(); }

  // ---------- xé ra máy bay giấy ----------
  const MAYBAY = '<svg viewBox="0 0 120 84" aria-hidden="true"><path d="M4 40L116 4L70 80L52 54Z" fill="#fff"/><path d="M52 54L116 4L44 48Z" fill="#E7D8C6"/><path d="M52 54L116 4L60 62L56 78Z" fill="#D5C1AB"/><path d="M4 40L116 4L44 48Z" fill="#FFFDF8"/><path d="M34 35L84 18M78 60L96 34" stroke="#1C6E5A" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>';
  function bay(to) { to.classList.add("roi", "gap"); const b = e("div", "maybay"); b.innerHTML = MAYBAY; b.onanimationend = () => b.remove(); lich.append(b); }

  // ---------- tiếng: tự tạo bằng Web Audio, không tệp nào phải tải. iPhone gạt nút im lặng thì cũng im ----------
  let ctx = null, cho = "", lucKeu = 0;
  function moTieng() {
    if (!dung("tieng")) return;
    try {
      if (!ctx) { if (navigator.audioSession) navigator.audioSession.type = "ambient"; ctx = new (self.AudioContext || self.webkitAudioContext)(); }
      const xong = () => { if (cho && ctx.state === "running") { const k = cho; cho = ""; phat(k); } };
      if (ctx.state === "running") xong(); else ctx.resume().then(xong).catch(() => {});
    } catch { /* máy không có thì thôi */ }
  }
  addEventListener("pointerup", moTieng, { passive: true }); // iPhone chỉ cho phát tiếng sau khi nhấc tay
  const nguon = (nut1, loc, ra) => { nut1.connect(loc); loc.connect(ra); ra.connect(ctx.destination); };
  const TIENG = {
    xe(t) {
      const dai = .46, n = Math.floor(ctx.sampleRate * dai), dem = ctx.createBuffer(1, n, ctx.sampleRate), d = dem.getChannelData(0);
      let rach = .5; for (let i = 0; i < n; i++) { if (i % 220 === 0) rach = .25 + Math.random() * .75; d[i] = (Math.random() * 2 - 1) * rach * Math.sin(Math.PI * Math.min(1, i / n * 1.05)) ** .6; }
      const s = ctx.createBufferSource(), l = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = dem; l.type = "bandpass"; l.Q.value = .7; l.frequency.setValueAtTime(1900, t); l.frequency.linearRampToValueAtTime(4200, t + dai); g.gain.value = .32;
      nguon(s, l, g); s.start(t);
    },
    meo(t) {
      const cao = .92 + Math.random() * .2, dai = .52, s = ctx.createOscillator(), l = ctx.createBiquadFilter(), g = ctx.createGain();
      s.type = "sawtooth"; s.frequency.setValueAtTime(430 * cao, t); s.frequency.linearRampToValueAtTime(700 * cao, t + .16); s.frequency.linearRampToValueAtTime(390 * cao, t + dai);
      l.type = "bandpass"; l.Q.value = 3.2; l.frequency.setValueAtTime(700, t); l.frequency.linearRampToValueAtTime(1900, t + .2); l.frequency.linearRampToValueAtTime(800, t + dai);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.3, t + .07); g.gain.setValueAtTime(.26, t + .3); g.gain.linearRampToValueAtTime(.0001, t + dai);
      nguon(s, l, g); s.start(t); s.stop(t + dai);
    },
    chip(t) {
      for (const i of [0, .13]) { const s = ctx.createOscillator(), l = ctx.createBiquadFilter(), g = ctx.createGain(); s.type = "sine"; l.type = "lowpass"; l.frequency.value = 6000; s.frequency.setValueAtTime(2500, t + i); s.frequency.linearRampToValueAtTime(3500, t + i + .07); g.gain.setValueAtTime(.16, t + i); g.gain.linearRampToValueAtTime(.0001, t + i + .09); nguon(s, l, g); s.start(t + i); s.stop(t + i + .1); }
    },
  };
  function phat(k) { try { TIENG[k](ctx.currentTime + .01); } catch { /* kệ */ } }
  function keu(k) {
    if (!dung("tieng")) return;
    const luc = performance.now(); if (k !== "xe" && luc - lucKeu < 900) return; lucKeu = luc;
    if (ctx?.state === "running") phat(k); else cho = k;
  }

  // ---------- thử ngay trên lịch ----------
  let xongThu = null;
  function thoi() { if (!xongThu && !tam) return; tam = null; xongThu = null; self.DongTac?.dung(); ap(); }
  function dien(k) {
    if (k === "tro") self.DongTac?.dien("demtien");
    if (k === "tieng") { cho = "xe"; moTieng(); setTimeout(() => { if (dung("tieng")) phat("meo"); }, 800); }
    if (k === "xe") { const chong = $("chong"), m = chong.lastElementChild; if (!m || chong.querySelector(".mau")) return; const to = m.cloneNode(true); to.classList.remove("hien", "keo"); to.classList.add("tren", "mau"); chong.append(to); keu("xe"); setTimeout(() => bay(to), 120); setTimeout(() => to.remove(), 1000); }
  }
  // duoi: chỗ dưới lịch, tạm thay menu bằng hai nút Thôi, Đổi
  function thu(k, ma, xong) {
    const mon = MON[k][ma], duoi = $("duoi"), kieu = mon.kieu ? Object.entries(mon.kieu) : [], hang = e("div", "hai"), lai = { tro: "Đếm lại", tieng: "Nghe lại", xe: "Xé lại" }[k];
    const cai = (m) => { tam = { [k]: m }; ap(); for (const b of duoi.querySelectorAll("[data-ma]")) b.setAttribute("aria-pressed", b.dataset.ma === m); };
    const ve = () => { if (xongThu !== xong) return; thoi(); xong(); };
    xongThu = xong;
    const thieu = mon.gia - ViXu.con, daCo = co(k, ma), doi = nut(daCo ? "Treo cảnh này" : thieu > 0 ? `Còn thiếu ${thieu} xu` : `Đổi ${mon.gia} xu`, () => {
      if (!daCo && !ViXu.doi(k, ma, mon.gia)) { doi.textContent = "Chưa đổi được, thử lại nha"; return; }
      const m = tam[k]; tam = null; bat(k, m); if (!daCo) Meo.thuong(); setTimeout(ve, daCo ? 0 : 1300);
    });
    doi.disabled = !daCo && thieu > 0;
    hang.append(nut("Thôi", ve, "phoi"), doi);
    const chu = e("div", "thumon"); chu.append(e("b", "", mon.ten), e("p", "", mon.chu));
    if (kieu.length) { const h = e("div", "chonkieu"); for (const [m, t] of kieu) { const b = nut(t, () => cai(m)); b.dataset.ma = m; h.append(b); } chu.append(h); }
    duoi.replaceChildren(chu, hang, ...(lai ? [nut(lai, () => dien(k), "nhe")] : []));
    Meo.goi(false); cai(kieu.length ? (kieu.find(([m]) => m === chon.canh) || kieu[0])[0] : ma); dien(k);
  }

  return {
    MON, co, bat, thu, thoi, keu, bay, ap,
    dang: (k, ma) => !!dung(k) && (dung(k) === ma || chuCua(k, dung(k)) === ma),
    quen() { chon = {}; tam = null; ap(); },
    get mau() { return mauCanh(); },
    get dangThu() { return !!xongThu; },
    get mayBay() { return !!dung("xe"); }, get demTien() { return !!dung("tro"); },
  };
})();
