"use strict";
// Mèo vàng: thở, chớp mắt, vẫy tai, đuôi đung đưa, mắt nhìn theo tay, chạm vào thì gừ gừ.
const Meo = (() => {
  const { $, nho } = Chung;
  const lich = $("lich"), noi = $("noi"), bay = $("bay");
  const tinh = matchMedia("(prefers-reduced-motion: reduce)");
  const ngau = (a, b) => a + Math.random() * (b - a);
  // ---------- bộ đồ đang mặc, lưu trên máy ----------
  let chon = { ...VeMeo.MAC_DINH }, ten = "", dang = "nam", tamThoi = null;
  const cu = nho.doc("meo", {});
  for (const [k, , D] of VeMeo.LOAI) if (D[cu.chon?.[k]]) chon[k] = cu.chon[k];
  ten = String(cu.ten || "").slice(0, 16);
  const luu = () => nho.ghi("meo", JSON.stringify({ chon, ten }));
  const phan = {}; // các phần động đậy mỗi khung hình, tìm sẵn một lần mỗi khi vẽ lại mèo
  function ve() {
    $("meo").setAttribute("viewBox", VeMeo.KHUNG[dang]);
    $("meo").innerHTML = VeMeo[dang]({ ...chon, ...tamThoi });
    for (const id of ["dauMeo", "matMeo", "conNguoi", "d1", "d2", "d3", "d4"]) phan[id] = $(id);
    phan.nguc = $("meo").querySelector(".minh,.nguoi"); phan.bongTai = $("meo").querySelector(".bong-tai");
  }
  ve();

  let hen, dangGoi = false, chamCuoi = performance.now(), epDem = null, lan = 0;

  // ---------- giờ giấc: đêm mèo ngủ, để yên lâu mèo cũng gật gù ----------
  const khuya = () => epDem ?? (new Date().getHours() >= 22 || new Date().getHours() < 6);
  function xemGio() {
    const dem = khuya() && dang === "nam", goc = document.documentElement, mau = (dang === "nam" && self.ManHinh?.mau) || VeMeo.NEN[chon.nen].mau; // đang treo cảnh thì theo màu cảnh
    goc.classList.toggle("dem", dem);
    ["--tuong", "--nang", "--bong"].forEach((b, i) => (dem ? goc.style.removeProperty(b) : goc.style.setProperty(b, mau[i])));
    $("mauNen")?.setAttribute("content", dem ? "#37457A" : mau[0]);
    goc.style.background = "";
    const L = VeMeo.LOAI[0][2][chon.long], cho = [mau[0], L.long, L.mat || L.bung, L.net || "#3E2012"].join(); // màu cho màn chờ lần sau
    if (nho.lay("mau-cho") !== cho) nho.ghi("mau-cho", cho);
    const lau = performance.now() - chamCuoi;
    lich.classList.toggle("ngu", dang === "nam" && (!dangGoi && lau > (dem ? 11000 : 180000) || (dem && !dangGoi && lan === 0)));
  }
  const ngu = () => lich.classList.contains("ngu") && !lich.classList.contains("vui");

  // ---------- nói, tim, xu ----------
  function noiCau(chu, giu) {
    clearTimeout(noi.hen);
    noi.textContent = chu;
    noi.classList.add("hien");
    if (!giu) noi.hen = setTimeout(() => (dangGoi ? noiCau("Có tờ mới nè!", true) : noi.classList.remove("hien")), 1700);
  }
  function tha(so, tao) {
    if (tinh.matches) return;
    for (let i = 0; i < so; i++) {
      const e = tao(i);
      e.onanimationend = () => e.remove();
      bay.append(e);
    }
  }
  function kieu(e, k, x, y, t, tre) {
    for (const [ten, v] of [["--k", k], ["--x", `${x}px`], ["--y", `${y}px`], ["--t", `${t}s`], ["--tre", `${tre}s`]]) e.style.setProperty(ten, v);
    return e;
  }
  // cao: xu tung quanh mèo rồi tan trước khi chạm tờ lịch, dùng lúc vừa xé để không rơi ngang lời nhắn
  const xu = (cao) => tha(12, (i) => {
    const e = document.createElement("span");
    e.className = "xu";
    e.innerHTML = '<svg viewBox="0 0 30 30"><ellipse cx="15" cy="18.500" rx="5" ry="4"/><circle cx="9" cy="13.500" r="2.100"/><circle cx="13" cy="10.300" r="2.100"/><circle cx="17.500" cy="10.300" r="2.100"/><circle cx="21" cy="13.500" r="2.100"/></svg>';
    if (cao) e.style.setProperty("--roi", "calc(6*var(--c))");
    return kieu(e, "xu", (i - 5.5) * 27 + ngau(-12, 12), ngau(-150, -70), ngau(1.2, 1.7), ngau(0, .22));
  });
  const tim = () => tha(5, (i) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    e.setAttribute("class", "tim"); e.setAttribute("viewBox", "0 0 24 22");
    e.innerHTML = '<path d="M12 21C4 15 1 11 1 6.800A5.800 5.800 0 0 1 12 4.400A5.800 5.800 0 0 1 23 6.800C23 11 20 15 12 21Z"/>';
    return kieu(e, "tim", (i - 2) * 40 + ngau(-10, 10), ngau(-150, -100), ngau(1, 1.5), i * .07);
  });

  function vui(ms) {
    clearTimeout(hen);
    lich.classList.add("vui");
    hen = setTimeout(() => lich.classList.remove("vui"), ms);
  }
  function xoa() {
    const cau = [ten ? `${ten} nè~` : "Meo~", "Gừ gừ…", "Xoa nữa đi", "Thích ghê"];
    if (ngu()) noiCau("Hửm? Meo…"); else noiCau(cau[lan % cau.length]);
    lan++;
    chamCuoi = performance.now();
    vui(1500); tim(); vayTai(); xemGio();
  }
  // chạm chỗ nào diễn trò chỗ đó; đang ngủ thì dậy đã
  $("meo").addEventListener("pointerdown", (ev) => {
    const ban = ev.target.closest?.(".ban-nho"), cho = ev.target.closest?.(".dau-meo,.chan,.duoi-meo,.minh"), D = self.DongTac;
    if (ban) { const b = VeMeo.LOAI.find((l) => l[0] === "ban")[2][{ ...chon, ...tamThoi }.ban]; chay(ban, "nhun"); if (b.tieng) self.ManHinh?.keu(b.tieng); noiCau(b.noi[lan++ % b.noi.length]); return; } // bạn nhỏ chỉ nhúc nhích khi chạm
    self.ManHinh?.keu("meo");
    if (dang !== "nam" || !cho || !D || tinh.matches) return xoa();
    const vuaNgu = ngu();
    lan++; chamCuoi = performance.now(); xemGio();
    if (vuaNgu) { noiCau("Hửm? Meo…"); D.dien(khuya() ? "duimat" : "ngap"); } else D.cham(cho);
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { chamCuoi = performance.now(); xemGio(); } });

  // ---------- chớp mắt, vẫy tai ----------
  const chay = (e, lop) => { e.classList.remove(lop); e.getBoundingClientRect(); e.classList.add(lop); };
  function chop() {
    chay($("matMo"), "chop");
    if (Math.random() < .25) setTimeout(() => chay($("matMo"), "chop"), 260);
    setTimeout(chop, ngau(1900, 5200));
  }
  function vayTai() { chay($(Math.random() < .5 ? "taiT" : "taiP"), "vay"); }
  (function lapTai() { setTimeout(() => { vayTai(); lapTai(); }, ngau(3000, 8000)); })();
  setTimeout(chop, 1200);

  // ---------- mắt nhìn theo ngón tay ----------
  let mx = 0, my = 0, x = 0, y = 0, lucNhin = 0;
  function nhin(e) {
    const r = phan.dauMeo.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .6), xa = Math.hypot(dx, dy) || 1;
    const manh = Math.min(xa / 120, 1);
    mx = dx / xa * manh; my = dy / xa * manh;
    lucNhin = performance.now();
    if (e.type === "pointerdown") { chamCuoi = lucNhin; lan ||= khuya() ? 0 : 1; }
  }
  addEventListener("pointermove", nhin, { passive: true });
  addEventListener("pointerdown", nhin, { passive: true });
  setInterval(() => {
    xemGio();
    if (performance.now() - lucNhin < 2600) return;
    if (dangGoi && Math.random() < .6) { mx = .25; my = 1; } // liếc xuống tờ lịch
    else if (Math.random() < .55) { mx = ngau(-1, 1); my = ngau(-.5, .7); } else mx = my = 0;
  }, 1500);

  // ---------- đuôi ----------
  function veDuoi(t, bien) {
    VeMeo.duong(t, bien, VeMeo.GOC[dang]).forEach((d, i) => phan[`d${i + 1}`]?.setAttribute(i < 3 ? "d" : "transform", d));
  }
  let pha = 0, truoc = 0, bien = 1, tho = 0;
  function khung(luc) {
    // Mèo nằm yên thì vẽ khoảng 30 hình một giây là đủ mượt; đang diễn, đang vui hay vừa chạm thì vẽ hết mức
    const che = document.body.classList.contains("cophong"), nhanh = !che && (self.DongTac?.dangDien || lich.classList.contains("vui") || luc - lucNhin < 1500);
    if (nhanh) requestAnimationFrame(khung); else setTimeout(() => requestAnimationFrame(khung), che ? 200 : 26);
    const dt = Math.min((luc - truoc) / 1000, .05); truoc = luc;
    if (che) return; // màn phụ đang che, khỏi vẽ
    const tuThe = self.DongTac?.buoc(luc); // động tác đang diễn: đầu lệch, mắt nhìn, đuôi quẫy
    const say = ngu(), hung = lich.classList.contains("vui") || dangGoi;
    pha += dt * (say ? .7 : hung ? 5.2 : 2.1);
    bien += ((say ? .35 : hung ? 1.25 : 1) + (tuThe?.duoi || 0) - bien) * dt * (tuThe?.duoi ? 9 : 3);
    veDuoi(pha, bien);
    const [tx, ty] = tuThe?.mat || (say ? [0, .5] : [mx, my]), k = 1 - Math.exp(-dt * 9);
    x += (tx - x) * k; y += (ty - y) * k;
    const nhun = say ? Math.sin(luc / 800) * 1.6 + 2 : lich.classList.contains("vui") ? -Math.abs(Math.sin(luc / 170)) * 4 : 0;
    const [hx, hy, hr] = tuThe?.dau || [0, 0, 0];
    phan.dauMeo.setAttribute("transform", `translate(${(x * 2 + hx).toFixed(2)} ${(y * 1.5 + nhun + hy).toFixed(2)}) rotate(${(x * 3.5 + (say ? 4 : 0) + hr).toFixed(2)} 150 170)`);
    phan.matMeo.setAttribute("transform", `translate(${(x * 6).toFixed(2)} ${(y * 4).toFixed(2)})`);
    phan.conNguoi.setAttribute("transform", `translate(${(x * 3).toFixed(2)} ${(y * 2.5).toFixed(2)})`);
    // thở và lắc bông tai vẽ chung nhịp này, để mỗi hình chỉ phải tô mèo một lần
    tho += dt / (say ? 5 : dang === "dung" ? 3 : 3.4);
    const no = (1 - Math.cos(tho * 6.2832)) / 2, [nx, ny] = dang === "dung" ? [.008, .016] : [.012, .035];
    phan.nguc.style.transform = `scale(${(1 + nx * no).toFixed(4)},${(1 + ny * no).toFixed(4)})`;
    if (phan.bongTai) phan.bongTai.style.transform = `rotate(${(.5 - 7.5 * Math.cos(luc / 1300 * 3.1416)).toFixed(1)}deg)`;
  }
  veDuoi(0, 1); xemGio();
  if (!tinh.matches) requestAnimationFrame(khung);

  return {
    get dang() { return dang; },
    get dangGoi() { return dangGoi; },
    get roi() { return !ngu() && !lich.classList.contains("vui") && !document.hidden && !document.body.classList.contains("cophong"); },
    get khuya() { return khuya(); },
    noi: noiCau, xoa, tim, tinh, xemGio,
    goi(co) { if (co) self.DongTac?.dung(); dangGoi = co; lich.classList.toggle("goi", co); if (co) noiCau("Có tờ mới nè!", true); else noi.classList.remove("hien"); xemGio(); },
    thuong(cao) { chamCuoi = performance.now(); lan ||= 1; vui(2400); xu(cao); xemGio(); },
    get chon() { return chon; },
    tam(o) { if (JSON.stringify(o) !== JSON.stringify(tamThoi)) { tamThoi = o; ve(); } }, // món mặc tạm ngày lễ, không lưu
    get ten() { return ten; },
    datTen(t) {
      ten = t.trim().slice(0, 16); luu();
      if ("caches" in window) caches.open("meo").then((k) => k.put("ten", new Response(ten))).catch(() => {});
    },
    mac(moi, khen) {
      chon = { ...chon, ...moi }; luu(); ve(); xemGio();
      if (khen) { vui(900); noiCau(khen); if (dang === "dung" && moi.ao && !tinh.matches) chay($("meo"), "xoay"); }
    },
    dung(co) { self.DongTac?.dung(); dang = co ? "dung" : "nam"; chamCuoi = performance.now(); clearTimeout(hen); lich.classList.remove("vui", "ngu"); noi.classList.remove("hien"); mx = my = 0; ve(); xemGio(); },
    dem(co) { epDem = co; lan = 0; chamCuoi = performance.now(); xemGio(); },
  };
})();
