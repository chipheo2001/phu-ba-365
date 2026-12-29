"use strict";
// Mèo vàng: thở, chớp mắt, vẫy tai, đuôi đung đưa, mắt nhìn theo tay, chạm vào thì gừ gừ.
const Meo = (() => {
  const $ = (id) => document.getElementById(id);
  const lich = $("lich"), noi = $("noi"), bay = $("bay");
  const tinh = matchMedia("(prefers-reduced-motion: reduce)");
  const ngau = (a, b) => a + Math.random() * (b - a);
  // ---------- bộ đồ đang mặc, lưu trên máy ----------
  let chon = { ...VeMeo.MAC_DINH }, ten = "", dang = "nam", tamThoi = null;
  try {
    const cu = JSON.parse(localStorage.getItem("meo") || "{}");
    for (const [k, , D] of VeMeo.LOAI) if (D[cu.chon?.[k]]) chon[k] = cu.chon[k];
    ten = String(cu.ten || "").slice(0, 16);
  } catch { /* chế độ riêng tư hoặc dữ liệu hỏng: dùng mèo mặc định */ }
  const luu = () => { try { localStorage.setItem("meo", JSON.stringify({ chon, ten })); } catch { /* kệ */ } };
  function ve() {
    $("meo").setAttribute("viewBox", VeMeo.KHUNG[dang]);
    $("meo").innerHTML = VeMeo[dang]({ ...chon, ...tamThoi });
  }
  ve();

  let hen, dangGoi = false, chamCuoi = performance.now(), epDem = null, lan = 0;

  // ---------- giờ giấc: đêm mèo ngủ, để yên lâu mèo cũng gật gù ----------
  const khuya = () => epDem ?? (new Date().getHours() >= 22 || new Date().getHours() < 6);
  function xemGio() {
    const dem = khuya() && dang === "nam", goc = document.documentElement, mau = VeMeo.NEN[chon.nen].mau;
    goc.classList.toggle("dem", dem);
    ["--tuong", "--nang", "--bong"].forEach((b, i) => (dem ? goc.style.removeProperty(b) : goc.style.setProperty(b, mau[i])));
    $("mauNen")?.setAttribute("content", dem ? "#37457A" : mau[0]);
    const lau = performance.now() - chamCuoi;
    lich.classList.toggle("ngu", dang === "nam" && (!dangGoi && lau > (dem ? 11000 : 90000) || (dem && !dangGoi && lan === 0)));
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
  const xu = () => tha(12, (i) => {
    const e = document.createElement("span");
    e.className = "xu";
    e.innerHTML = '<svg viewBox="0 0 30 30"><ellipse cx="15" cy="18.500" rx="5" ry="4"/><circle cx="9" cy="13.500" r="2.100"/><circle cx="13" cy="10.300" r="2.100"/><circle cx="17.500" cy="10.300" r="2.100"/><circle cx="21" cy="13.500" r="2.100"/></svg>';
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
  // chạm chỗ nào phản ứng chỗ đó; đang ngủ khuya thì dụi mắt đã
  $("meo").addEventListener("pointerdown", (ev) => {
    const cho = dang === "nam" ? ev.target.closest?.(".dau-meo,.chan,.duoi-meo,.minh") : null, D = self.DongTac;
    if (!cho || !D || tinh.matches) return xoa();
    if (ngu()) { noiCau("Hửm? Meo…"); lan++; chamCuoi = performance.now(); xemGio(); D.dien(khuya() ? "duimat" : "ngap"); return; }
    if (cho.matches(".chan")) { nhanCham("Đập tay nè!"); D.dien(cho.id === "chanT" ? "daptayT" : "daptayP"); }
    else if (cho.matches(".duoi-meo")) { nhanCham("Ê, cái đuôi!"); D.dien("duoi"); }
    else if (cho.matches(".minh")) { nhanCham("Xoa bụng đi"); D.dien("ngua"); }
    else { xoa(); D.dien("dui"); }
  });
  function nhanCham(chu) { lan++; chamCuoi = performance.now(); noiCau(chu); xemGio(); }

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
    const r = $("dauMeo").getBoundingClientRect();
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
    VeMeo.duong(t, bien, VeMeo.GOC[dang]).forEach((d, i) => $(`d${i + 1}`).setAttribute("d", d));
  }
  let pha = 0, truoc = 0, bien = 1;
  // Động tác đang diễn: DongTac trả về tư thế từng khung (đầu lệch, mắt nhìn, tay giơ), ở đây chỉ vẽ ra
  let tuThe = null;
  function khung(luc) {
    const dt = Math.min((luc - truoc) / 1000, .05); truoc = luc;
    const say = ngu(), hung = lich.classList.contains("vui") || dangGoi;
    pha += dt * (say ? .7 : hung ? 5.2 : 2.1);
    bien += ((say ? .35 : hung ? 1.25 : 1) + (tuThe?.duoi || 0) - bien) * dt * (tuThe?.duoi ? 9 : 3);
    veDuoi(pha, bien);
    tuThe = self.DongTac?.buoc(luc) || null;
    const [tx, ty] = tuThe?.mat || (say ? [0, .5] : [mx, my]), k = 1 - Math.exp(-dt * 9);
    x += (tx - x) * k; y += (ty - y) * k;
    const nhun = say ? Math.sin(luc / 800) * 1.6 + 2 : lich.classList.contains("vui") ? -Math.abs(Math.sin(luc / 170)) * 4 : 0;
    const [hx, hy, hr] = tuThe?.dau || [0, 0, 0];
    $("dauMeo").setAttribute("transform", `translate(${(x * 2 + hx).toFixed(2)} ${(y * 1.5 + nhun + hy).toFixed(2)}) rotate(${(x * 3.5 + (say ? 4 : 0) + hr).toFixed(2)} 150 170)`);
    $("matMeo").setAttribute("transform", `translate(${(x * 6).toFixed(2)} ${(y * 4).toFixed(2)})`);
    $("conNguoi").setAttribute("transform", `translate(${(x * 3).toFixed(2)} ${(y * 2.5).toFixed(2)})`);
    requestAnimationFrame(khung);
  }
  veDuoi(0, 1); xemGio();
  if (!tinh.matches) requestAnimationFrame(khung);

  return {
    get dang() { return dang; },
    get roi() { return dang === "nam" && !dangGoi && !ngu() && !lich.classList.contains("vui") && !document.hidden && !document.body.classList.contains("cophong"); },
    get khuya() { return khuya(); },
    noi: noiCau, tim, tinh,
    goi(co) { if (co) self.DongTac?.dung(); dangGoi = co; lich.classList.toggle("goi", co); if (co) noiCau("Có tờ mới nè!", true); else noi.classList.remove("hien"); xemGio(); },
    thuong() { chamCuoi = performance.now(); lan ||= 1; vui(2400); xu(); xemGio(); },
    get chon() { return chon; },
    tam(o) { if (JSON.stringify(o) !== JSON.stringify(tamThoi)) { tamThoi = o; ve(); } }, // món mặc tạm ngày lễ, không lưu
    nhac(chu) { noiCau(chu); },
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
