"use strict";
// Tiệm của Phú Bà: mỗi tờ lịch bóc được một xu, tiệm lớn dần theo các mốc trong năm.
const Tiem = (() => {
  const MOC = [1, 50, 100, 150, 200, 250, 300, 350];
  const TEN = ["Gánh hàng rong", "Sạp vỉa hè", "Xe đẩy", "Tiệm nhỏ", "Tiệm hai gian", "Cửa hàng mặt phố", "Văn phòng", "Công ty Phú Bà"];
  const CAU = ["Mời vào, mời vào!", "Hôm nay đắt hàng ghê", "Khách quen, bớt 10%", "Thu tiền mỏi cả chân", "Sắp mở chi nhánh rồi"];
  const { e, nut } = Phong;
  let so = 0, xu = 0, dem = 0;
  const lay = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, v); } catch { /* kệ */ } };
  const cap = (n = so) => Math.max(0, MOC.filter((m) => n >= m).length - 1);

  // ---------- bút vẽ ----------
  const D = 320; // mặt đất
  const o = (x, y, w, h, m, r = 0, them = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${m}" ${them}/>`;
  const t = (x, y, r, m, them = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" ${them}/>`;
  const p = (d, m, them = "") => `<path d="${d}" fill="${m}" ${them}/>`;
  const k = (d, m, w, them = "") => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${them}/>`;
  const chu = (x, y, c, co, m, them = "") => `<text x="${x}" y="${y}" font-size="${co}" fill="${m}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" ${them}>${c}</text>`;
  const bat = (x, y, w, h, n, a, b) => Array.from({ length: n }, (_, i) => { const s = w / n, x0 = x + i * s; return p(`M${x0} ${y}h${s}v${h}a${s / 2} ${s / 2.4} 0 0 1 ${-s} 0z`, i % 2 ? b : a); }).join("");
  const ca = (x, y, m = "#7FB4D6") => p(`M${x - 13} ${y}q11 -11 22 0l8 -6v12l-8 -6q-11 11 -22 0z`, m) + t(x - 7, y - 1, 1.6, "#3E2012");
  const banh = (x, y) => p(`M${x - 11} ${y + 6}q0 -15 11 -15t11 15z`, "#E9A557") + k(`M${x - 5} ${y - 2}l3 -3M${x + 2} ${y - 2}l3 -3`, "#FFF3E0", 2);
  const chau = (x, y) => p(`M${x - 11} ${y - 18}h22l-4 18h-14z`, "#C96F43") + [[-9, -26], [0, -33], [9, -26]].map(([a, b], i) => t(x + a, y + b, 8, ["#59A86B", "#6DBB7C", "#59A86B"][i])).join("") + t(x - 5, y - 30, 3, "#FF8FA8") + t(x + 7, y - 28, 3, "#FFD45C");
  const long = (x, y) => k(`M${x} ${y - 14}V${y - 8}`, "#7A3B1E", 2) + `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" fill="#E8434F"/>` + k(`M${x} ${y + 9}v7`, "#FFCB45", 3);
  let dm = 0;
  const meo = (x, y, tl, c, lop = "") => `<g transform="translate(${x - 150 * tl} ${y - 349 * tl}) scale(${tl})"><g class="nv ${lop}">${VeMeo.dung({ ...VeMeo.MAC_DINH, khuyen: "khong", ...c }, `t${dm++}`)}</g></g>`;
  const the = (x, y, c) => { const w = c.length * 6.6 + 18; return o(x - w / 2, y - 14, w, 20, "#fff", 10) + p(`M${x - 5} ${y + 5}h10l-5 6z`, "#fff") + chu(x, y + 1, c, 12, "#4A2A17"); };
  const cua = (x, y, w, h) => o(x - 3, y - 3, w + 6, h + 6, "#fff", 5) + o(x, y, w, h, "#BFE6F2", 3, 'class="kinh"') + k(`M${x + w / 2} ${y}v${h}`, "#fff", 2.5);

  function nha({ w, tang = 0, ht = 58, tuong, dam, bien, nhon }) {
    const x = 180 - w / 2, y1 = D - 178, dinh = y1 - tang * ht;
    let s = "";
    if (nhon) s += p(`M${x - 16} ${dinh + 6}L180 ${dinh - 58}L${x + w + 16} ${dinh + 6}Z`, "#D8505C") + t(180, dinh - 20, 11, "#FFF3E0") + t(180, dinh - 20, 7, "#BFE6F2", 'class="kinh"');
    s += o(x, dinh, w, D - dinh, tuong, nhon ? 0 : 6);
    if (!nhon) s += o(x - 7, dinh - 9, w + 14, 14, dam, 5);
    for (let i = 0; i < tang; i++) {
      const n = Math.floor((w - 20) / 52), g = (w - n * 32) / (n + 1), y = dinh + i * ht + 14;
      for (let j = 0; j < n; j++) s += cua(x + g + j * (32 + g), y, 32, ht - 28);
      s += o(x, dinh + (i + 1) * ht - 4, w, 5, dam);
    }
    s += o(x + 14, y1 + 8, w - 28, 32, dam, 9) + chu(180, y1 + 31, bien, 20, "#FFF3E0");
    s += cua(x + 18, y1 + 104, w / 2 - 52, 44) + cua(180 + 34, y1 + 104, w / 2 - 52, 44);
    s += o(180 - 25, y1 + 92, 50, 86, dam, 5) + o(180 - 19, y1 + 98, 38, 54, "#BFE6F2", 3, 'class="kinh"') + t(180 + 15, y1 + 162, 3, "#FFCB45");
    return s + bat(x - 6, y1 + 46, w + 12, 20, Math.round(w / 24), "#F0566B", "#FFF8EF");
  }
  const KHACH = [{ long: "tamthe", mu: "no" }, { long: "den", co: "chuong" }, { long: "trang", ao: "vayhong" }, { long: "xiem", mu: "rom" }, { long: "keo", ao: "yem" }, { long: "bosua", co: "khan" }];
  const khach = (i, x, y = 346, tl = .27) => meo(x, y, tl, KHACH[i % KHACH.length], "khach");
  const nv1 = (x, y, tl, ao) => meo(x, y, tl, { long: "muop", ao, kinh: "tron" }, "nv1") + the(x, y - 349 * tl - 2, "Nhân viên số 1");

  function canh(n) {
    dm = 0;
    const chu1 = { ...Meo.chon }, chuMeo = (x, y, tl) => meo(x, y, tl, chu1, "chu");
    const dat = `<ellipse cx="180" cy="${D + 14}" rx="176" ry="30" fill="#000" opacity=".07"/>`;
    if (n === 0) {
      const thung = (x) => k(`M${x} 214L${x - 27} 282M${x} 214L${x + 27} 282M${x} 214V282`, "#A9743F", 2.5) + p(`M${x - 34} 282h68l-8 38h-52z`, "#D9A35B") + k(`M${x - 30} 294h60M${x - 28} 306h56`, "#B67F3C", 3) + o(x - 37, 277, 74, 9, "#C08A45", 4);
      return dat + k("M44 214Q180 192 316 214", "#A9743F", 7) + banh(50, 270) + banh(72, 270) + banh(61, 260) + ca(288, 270) + ca(309, 271, "#F2A07B") + ca(299, 261, "#8CC6A4") + thung(61) + thung(299) + chuMeo(180, 322, .64) + khach(0, 236, 350, .24);
    }
    if (n === 1) return dat + k("M180 40V262", "#C08A45", 7) + p("M44 78Q180 -76 316 78Z", "#F0566B") + p("M44 78Q112 -30 180 -1Q122 20 98 78ZM180 -1Q248 -30 316 78H262Q238 20 180 -1Z", "#FFF8EF", 'opacity=".95"') + chuMeo(180, 326, .66) +
      o(58, 262, 244, 12, "#C08A45", 5) + bat(62, 274, 236, 32, 10, "#59B8A6", "#FFF8EF") + [80, 104, 92].map((x, i) => banh(x, i === 2 ? 245 : 256)).join("") + ca(262, 254) + ca(284, 254, "#F2A07B") + ca(273, 245, "#8CC6A4") + khach(0, 40) + khach(1, 326);
    if (n === 2) return dat + o(64, 74, 7, 170, "#8A5A30") + o(289, 74, 7, 170, "#8A5A30") + chuMeo(180, 306, .62) + bat(46, 50, 268, 26, 11, "#FFB44C", "#FFF8EF") + o(46, 42, 268, 11, "#DE8425", 5) +
      o(50, 232, 260, 66, "#F0566B", 10) + o(44, 226, 272, 12, "#C63E50", 6) + chu(180, 276, "PHÚ BÀ", 30, "#FFF8EF") + [70, 92].map((x) => banh(x, 219)).join("") + ca(270, 217) + ca(292, 217, "#8CC6A4") +
      [104, 256].map((x) => t(x, 304, 21, "#4A2A17") + t(x, 304, 14, "#FFD98A") + k(`M${x - 13} 304h26M${x} 291v26`, "#4A2A17", 3)).join("") + khach(2, 34) + khach(1, 330) + khach(0, 180, 360, .2);
    const sau = [
      { w: 236, tuong: "#FFE3B8", dam: "#B4583F", bien: "TIỆM PHÚ BÀ", nhon: true }, { w: 316, tuong: "#CDEBDD", dam: "#2F8272", bien: "TIỆM PHÚ BÀ" },
      { w: 292, tang: 1, tuong: "#FFD3DC", dam: "#B8405F", bien: "CỬA HÀNG PHÚ BÀ" }, { w: 270, tang: 2, ht: 50, tuong: "#E3DAFA", dam: "#6A55B0", bien: "VĂN PHÒNG PHÚ BÀ" },
      { w: 250, tang: 3, ht: 48, tuong: "#CFE3F7", dam: "#3D4F7C", bien: "CÔNG TY PHÚ BÀ" }][n - 3];
    let s = dat + nha(sau);
    if (n === 7) s += p("M146 -10L139 -46Q152 -34 163 -32Q174 -40 180 -56Q186 -40 197 -32Q208 -34 221 -46L214 -10Z", "#FFCB45") + t(180, -55, 5, "#FFE08A") + t(139, -45, 4, "#FFE08A") + t(221, -45, 4, "#FFE08A") + p("M180 -30l7 9l-7 9l-7 -9z", "#E8425A");
    if (n >= 4) { const r = sau.w / 2 + 2; s += long(180 - r + 14, 226) + long(180 + r - 14, 226); }
    if (n < 4) s += chau(180 - sau.w / 2 - 4, D + 2);
    if (n < 5) s += chau(180 + sau.w / 2 + 4, D + 2);
    s += chuMeo(112, 334, .4);
    if (n >= 5) s += nv1(246, 336, .37, n >= 7 ? "vest" : "hoodie");
    s += khach(0, 184, 352, .25) + (n >= 4 ? khach(1, 30, 352) : "") + (n >= 5 ? khach(4, 332, 354, .25) : khach(2, 262, 350)) + (n >= 6 ? khach(3, 62, 360, .22) : "") + (n >= 7 ? khach(5, 296, 362, .22) : "");
    return s;
  }

  // ---------- màn hình tiệm ----------
  function mo(xong) {
    const n = cap(), cu = Number(lay("cap-tiem") ?? -1), sau = MOC[n + 1];
    ghi("cap-tiem", n);
    const h = Phong.mo("tiem", "Tiệm của Phú Bà", xong), khung = e("div", "canh"), noi = e("div", n === 7 ? "noi thap" : "noi"), bang = e("div", "bang");
    khung.innerHTML = `<svg viewBox="0 -66 360 436" role="img" aria-label="${TEN[n]}">${canh(n)}</svg>`;
    khung.append(noi);
    const goiNv = Giau.cham(5, 1600, () => Giau.thu("nv1", () => mo(xong)));
    khung.onpointerdown = (ev) => {
      if (ev.target.closest?.(".nv1")) goiNv();
      khung.classList.remove("nhon"); khung.getBoundingClientRect(); khung.classList.add("nhon", "vui");
      noi.textContent = CAU[dem++ % CAU.length]; noi.classList.add("hien");
      clearTimeout(khung.hen); khung.hen = setTimeout(() => { khung.classList.remove("vui", "nhon"); noi.classList.remove("hien"); }, 1700);
    };
    bang.append(e("h2", "", TEN[n]), e("p", "", `${xu} xu trong hũ`));
    if (sau) {
      const con = sau - so, tl = (so - MOC[n]) / (sau - MOC[n]), v = e("div", "tiendo"), i = e("i");
      i.style.width = `${Math.max(3, tl * 100)}%`; v.append(i);
      bang.append(v, e("p", "nho", `Còn ${con} ngày nữa lên ${TEN[n + 1]}`));
    } else bang.append(e("p", "nho", "Từ gánh hàng rong mà thành công ty rồi đó."));
    const ke = Qua.ke();
    if (ke) { bang.append(ke); h.classList.add("coke"); }
    bang.append(nut("Về lịch", Phong.dong));
    h.append(khung, bang);
    if (cu >= 0 && n > cu) { Phong.phaoGiay(h); noi.textContent = "Lên đời rồi!"; noi.classList.add("hien"); khung.classList.add("vui"); setTimeout(() => { khung.classList.remove("vui"); noi.classList.remove("hien"); }, 2600); }
  }
  return {
    mo, TEN,
    capNhat(ngay, soXu) { so = ngay; xu = soXu; },
    get xu() { return xu; },
    get lenDoi() { const cu = lay("cap-tiem"); return so > 0 && (cu === null || cap() > Number(cu)); },
    icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 22h32v19a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#FFE3B8"/><path d="M27 29h8v15h-8z" fill="#B4583F"/><path d="M13 29h9v8h-9z" fill="#BFE6F2"/><path d="M5 8h38l2 11a5 5 0 0 1-10 1a5 5 0 0 1-9.500 0h-3a5 5 0 0 1-9.500 0A5 5 0 0 1 3 19z" fill="#F0566B"/><path d="M14 8h6v13a5 5 0 0 1-7-1zM28 8h6l1 12a5 5 0 0 1-7 1z" fill="#FFF8EF"/></svg>',
  };
})();
