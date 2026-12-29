"use strict";
// Đồ trang trí cho ảnh chụp với mèo: phụ kiện dán lên người và khung ảnh.
const PhuKien = (() => {
  const { o, t, e, p, k, chu } = But, muc = (loai) => VeMeo.LOAI.find((l) => l[0] === loai)[2];
  const tu = (loai, ma) => () => muc(loai)[ma].ve();
  const tai = (m) => p("M71 88C60 56 63 30 72 21C84 20 108 36 124 52Z", m, `stroke="${m}" stroke-width="10" stroke-linejoin="round"`) + p("M77 74C71 54 72 40 76 34C85 36 98 46 106 54Z", "#FFB9A6", 'stroke="#FFB9A6" stroke-width="5" stroke-linejoin="round"');
  const tim = (x, y, s, m) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 21C-8 15 -11 11 -11 6.800A5.800 5.800 0 0 1 0 4.400A5.800 5.800 0 0 1 11 6.800C11 11 8 15 0 21Z" fill="${m}"/>`;
  const nhan = (m, dam) => () => o(3, 3, 214, 66, m, 33, `stroke="${dam}" stroke-width="6"`) + tim(32, 20, 1.3, dam);
  // khung: hộp bao hình; r: bề ngang so với ảnh; x, y: chỗ dán lúc đầu, tính cho mặt ở giữa ảnh
  const MON = {
    taimeo: { ten: "Tai mèo", khung: [58, 8, 184, 90], r: .4, y: .16, ve: () => k("M84 92Q150 46 216 92", "#4A2A17", 7) + tai("#FBAE45") + `<g transform="matrix(-1 0 0 1 300 0)">${tai("#FBAE45")}</g>` },
    raumeo: { ten: "Râu mèo", khung: [44, 126, 212, 48], r: .42, y: .5, ve: () => k("M104 142L50 132M104 151L48 152M106 160L54 170M196 142L250 132M196 151L252 152M194 160L246 170", "#4A2A17", 4) + p("M138 133Q150 127 162 133Q161 144 150 148Q139 144 138 133Z", "#E8655A", 'stroke="#E8655A" stroke-width="3" stroke-linejoin="round"') + k("M150 148V156M130 158Q141 168 150 156Q159 168 170 158", "#4A2A17", 4) },
    vuongmien: { ten: "Vương miện", khung: [94, -18, 112, 72], r: .3, y: .13, ve: tu("mu", "vuong") },
    kinhram: { ten: "Kính râm", khung: [54, 98, 192, 48], r: .36, y: .4, ve: tu("kinh", "ram") },
    kinhtim: { ten: "Kính trái tim", khung: [54, 94, 192, 60], r: .38, y: .41, ve: tu("kinh", "tim") },
    kinhtron: { ten: "Kính tròn", khung: [54, 90, 192, 62], r: .36, y: .4, ve: tu("kinh", "tron") },
    no: { ten: "Nơ", khung: [160, 18, 92, 62], r: .2, x: .62, y: .2, ve: tu("mu", "no") },
    nonla: { ten: "Nón lá", khung: [2, 14, 96, 80], r: .44, y: .2, ve: () => Qua.HINH.nonla() },
    musinhnhat: { ten: "Mũ sinh nhật", khung: [108, -40, 84, 100], r: .2, y: .15, ve: tu("mu", "sinhnhat") },
    vonghoa: { ten: "Vòng hoa", khung: [70, 24, 162, 52], r: .4, y: .18, ve: tu("mu", "hoa") },
    khandong: { ten: "Khăn đóng", khung: [80, -2, 140, 56], r: .36, y: .16, ve: tu("mu", "khandong") },
    mahong: { ten: "Má hồng", khung: [0, 0, 200, 40], r: .3, y: .48, ve: () => [26, 174].map((x) => e(x, 20, 24, 15, "#FF7F8E", 'opacity=".55"') + k(`M${x - 9} 25l5-10M${x} 26l5-10M${x + 9} 25l5-10`, "#E8505C", 2.500, 'opacity=".7"')).join("") },
    tim: { ten: "Trái tim", khung: [0, 0, 100, 64], r: .24, x: .78, y: .2, ve: () => tim(30, 4, 2.300, "#F0506E") + tim(74, 0, 1.500, "#FF8FA8") + tim(66, 34, 1.200, "#FFB0C0") },
    phuba: { ten: "Nhãn Phú Bà", khung: [0, 0, 220, 72], r: .36, x: .24, y: .87, ve: nhan("#FFCB45", "#D23B4B"), chu: ["Phú Bà", 126, 49, 40, "#4A2A17"] },
    giamdoc: { ten: "Nhãn Giám đốc", khung: [0, 0, 220, 72], r: .36, x: .24, y: .87, ve: nhan("#FFFDF8", "#1C6E5A"), chu: ["Giám đốc", 128, 47, 34, "#1C6E5A"] },
  };
  const CO = { tron: "", cuoi: ".mat-cuoi,.mieng-ha{opacity:1}.mat-mo{opacity:0}", ngu: ".mat-ngu{opacity:1}.mat-mo{opacity:0}" };
  for (const [ma, ten] of [["tron", "Mèo"], ["cuoi", "Mèo cười"], ["ngu", "Mèo lim dim"]])
    MON[`meo-${ma}`] = { ten, meo: true, khung: VeMeo.KHUNG.dung.split(" ").map(Number), r: .34, x: .82, y: .74, ve: () => `<g class="meo4 ${ma}">${VeMeo.dung(Meo.chon, `d${ma}`)}</g>` };

  const svg = (m) => `<svg viewBox="${m.khung.join(" ")}" aria-hidden="true">${m.ve()}${m.chu ? chu(m.chu[1], m.chu[2], m.chu[0], m.chu[3], m.chu[4]) : ""}</svg>`;
  // hình để vẽ vào canvas; chữ vẽ riêng vì phông của trang không vào được ảnh SVG
  let kho = new Map();
  function anh(ma) {
    if (!kho.has(ma)) {
      const m = MON[ma], [, , w, h] = m.khung, a = new Image();
      a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${m.khung.join(" ")}" width="640" height="${640 * h / w}"><style>.mat-cuoi,.mat-ngu,.mieng-ha{opacity:0}${m.meo ? CO[ma.slice(4)] : ""}</style>${m.ve()}</svg>`);
      kho.set(ma, a.decode().then(() => a));
    }
    return kho.get(ma);
  }
  async function dan(g, s, x, y, w, h) {
    const m = MON[s.ma], a = await anh(s.ma), [kx, ky, kw, kh] = m.khung, rong = s.r * w;
    g.save(); g.translate(x + s.x * w, y + s.y * h); g.rotate(s.g * Math.PI / 180); g.scale(rong / kw, rong / kw);
    g.drawImage(a, -kw / 2, -kh / 2, kw, kh);
    if (m.chu) { g.textAlign = "center"; g.fillStyle = m.chu[4]; g.font = `800 ${m.chu[3]}px "Baloo 2",sans-serif`; g.fillText(m.chu[0], m.chu[1] - kx - kw / 2, m.chu[2] - ky - kh / 2); }
    g.restore();
  }

  // ---------- khung: màu nền và ô hoa văn 120x120 lặp lại ----------
  const mai = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((g) => t(0, -10, 8.500, "#FFCB45", `transform="rotate(${g})"`)).join("")}${t(0, 0, 5, "#F08A24")}</g>`;
  const chanMeo = (x, y, g) => `<g transform="translate(${x} ${y}) rotate(${g})" fill="#FFF3E0"><ellipse cy="6" rx="11" ry="9"/><circle cx="-13" cy="-5" r="4.600"/><circle cx="-5" cy="-12" r="4.600"/><circle cx="5" cy="-12" r="4.600"/><circle cx="13" cy="-5" r="4.600"/></g>`;
  const sao = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#FFF6D6"/>`;
  const KHUNG = {
    tron: { ten: "Trơn", nen: () => VeMeo.NEN[Meo.chon.nen].mau[0], o: "" },
    caro: { ten: "Caro", nen: "#FFF6F8", o: [0, 60].map((x) => o(x, 0, 30, 120, "#FF9DB5", 0, 'opacity=".45"') + o(0, x, 120, 30, "#FF9DB5", 0, 'opacity=".45"')).join("") },
    bi: { ten: "Chấm bi", nen: "#8FD3BE", o: t(30, 30, 12, "#fff") + t(90, 90, 12, "#fff") },
    tim: { ten: "Trái tim", nen: "#FFE0E8", o: tim(30, 14, 1.700, "#F0506E") + tim(90, 74, 1.700, "#FF8FA8") },
    chan: { ten: "Dấu chân", nen: "#FFAF45", o: chanMeo(32, 34, -16) + chanMeo(90, 92, 18) },
    mai: { ten: "Hoa mai", nen: "#C92F3E", o: mai(32, 32, 1.100) + mai(92, 90, .8) + t(88, 26, 3, "#FFCB45") + t(24, 92, 3, "#FFCB45"), chu: "#FFE7A3" },
    phim: { ten: "Cuộn phim", nen: "#26211F", o: "", chu: "#FFF3E0", lo: true },
    bachu: { ten: "Bà chủ", nen: "#F7BE36", o: sao(30, 32, 1) + sao(92, 88, .7) + sao(88, 24, .4) + sao(26, 94, .4), tua: "Bà chủ tương lai" },
  };
  const mauNen = (kh) => (typeof kh.nen === "function" ? kh.nen() : kh.nen);
  const oHoa = (kh) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">${kh.o}</svg>`;
  const nenCss = (ma) => { const kh = KHUNG[ma]; return `${mauNen(kh)}${kh.o ? ` url("data:image/svg+xml,${encodeURIComponent(oHoa(kh))}") 0 0/40px` : ""}`; };
  async function veNen(g, ma, W, H, tl) {
    const kh = KHUNG[ma];
    g.fillStyle = mauNen(kh); g.fillRect(0, 0, W, H);
    if (kh.o) {
      const a = new Image(), c = document.createElement("canvas"), r = Math.max(8, Math.round(120 * tl)); c.width = c.height = r;
      a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(oHoa(kh)); await a.decode();
      c.getContext("2d").drawImage(a, 0, 0, r, r);
      g.fillStyle = g.createPattern(c, "repeat"); g.fillRect(0, 0, W, H);
    }
    if (kh.lo) { g.fillStyle = "#F4EBDD"; const cao = 34 * tl, buoc = 62 * tl; for (let y = 22 * tl; y < H - cao; y += buoc) for (const x of [15 * tl, W - 45 * tl]) { g.beginPath(); g.roundRect(x, y, 30 * tl, cao, 7 * tl); g.fill(); } }
  }
  return { MON, KHUNG, svg, dan, veNen, nenCss, quen() { kho = new Map(); } };
})();
