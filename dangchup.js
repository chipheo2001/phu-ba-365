"use strict";
// Dáng của mèo trong ảnh chụp. Mỗi lần chụp bốc bốn dáng khác nhau, tránh lặp lại lần trước.
const DangChup = (() => {
  const { o, t, p, k } = But, { nho } = Chung;
  const tim = (x, y, s, m) => p(`M${x} ${y + 9 * s}C${x - 13 * s} ${y - 1 * s} ${x - 9 * s} ${y - 11 * s} ${x} ${y - 5 * s}C${x + 9 * s} ${y - 11 * s} ${x + 13 * s} ${y - 1 * s} ${x} ${y + 9 * s}Z`, m);
  const qua = (ma, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${Qua.HINH[ma]()}</g>`;
  const bang = (m, dam) => o(62, 226, 176, 78, dam, 14) + o(68, 232, 164, 66, m, 10);
  const DUNG = "-20 -46 340 412", NAM = "-4 -10 372 214", LO = "20 -46 260 262", MAT = "24 -46 252 240";
  // chỗ đứng: [x, y, nghiêng] theo tâm hình; góc dưới trái và phải để không che mặt người
  const GOC = [[.17, .74, 5], [.83, .74, -5]], GOC2 = [[.18, .78, 9], [.82, .78, -9]];
  const dung = (ten, dang, them = {}) => ({ ten, khung: DUNG, r: .42, cho: GOC, ve: (c, id) => VeMeo.dung(c, id, false, false, { ve: "tron", ...dang }), ...them });
  const OM = { T: [[88, 236], [112, 268]], P: [[212, 236], [188, 268]] }, GIU = { T: [[74, 226], [66, 264]], P: [[226, 226], [234, 264]] }; // ôm trước bụng, giữ hai mép bảng
  const cam = (ten, ve, mon, tay = OM) => ({ ten, khung: DUNG, r: .42, cho: GOC, nhom: "cam", ve: (c, id) => VeMeo.dung(c, id, false, false, { ve, ...tay, mon: mon(), truoc: ["T", "P"] }) });
  const DS = {
    // đứng tạo dáng
    chuv: dung("Chữ V", { ve: "nhay", nga: 7, T: [[82, 246]], P: [[250, 214], [254, 150]], chuV: "P", truoc: ["P"] }),
    giotay: dung("Giơ hai tay", { ve: "cuoi", T: [[46, 176], [30, 118]], P: [[254, 176], [270, 118]] }),
    nhay: dung("Nhảy lên", { ve: "cuoi", nhay: true, T: [[44, 182], [22, 134]], P: [[256, 182], [278, 134]] }, { cho: GOC2 }),
    chongnanh: dung("Chống nạnh", { ve: "tron", nga: -4, T: [[70, 226], [106, 258]], P: [[230, 226], [194, 258]] }),
    oma: dung("Ôm má", { ve: "o", T: [[62, 206], [80, 164]], P: [[238, 206], [220, 164]], truoc: ["T", "P"] }),
    bimat: dung("Che mắt", { ve: "tron", T: [[70, 184], [109, 121]], P: [[230, 184], [191, 121]], truoc: ["T", "P"] }),
    chitay: dung("Chỉ qua bạn", { ve: "le", nga: 6, T: [[82, 246]], P: [[248, 196], [296, 184]] }, { cho: [[.17, .74, 0]] }),
    thatim: dung("Thả tim", { ve: "nhay", nga: -5, T: [[74, 226], [120, 246]], P: [[226, 226], [180, 246]] }, { sau: () => tim(150, 214, 3.4, "#F0506E") + tim(36, 70, 1.5, "#FF8FA8") + tim(272, 34, 1.9, "#F0506E") + tim(290, 96, 1.1, "#FFB0C0") }),
    quay: dung("Quẩy", { ve: "cuoi", nga: 12, T: [[52, 178], [44, 122]], P: [[236, 232], [276, 252]] }, { cho: [[.17, .75, 12], [.83, .75, 8]] }),
    // cầm đồ
    tim: cam("Ôm trái tim", "ngu", () => tim(150, 262, 4.6, "#F0506E")),
    caphe: cam("Uống cà phê", "nhay", () => qua("caphe", 90, 190, 1.2)),
    lixi: cam("Khoe lì xì", "cuoi", () => qua("lixi", 92, 196, 1.16)),
    bachu: { ...cam("Bảng Phú Bà", "cuoi", () => bang("#FFCB45", "#D23B4B"), GIU), chu: ["Phú Bà", 150, 279, 37, "#4A2A17"] },
    banthan: { ...cam("Bảng Bạn thân", "nhay", () => bang("#FFFDF8", "#1C6E5A"), GIU), chu: ["Bạn thân", 150, 276, 29, "#1C6E5A"] },
    // nằm và phóng to mặt
    nam: { ten: "Nằm dài", khung: NAM, r: .56, nhom: "nam", cho: [[.3, .85, 0], [.7, .85, 0]], ve: (c, id) => VeMeo.nam(c, id, false, "cuoi") },
    ngu: { ten: "Ngủ gục", khung: NAM, r: .56, nhom: "nam", cho: [[.3, .85, 0], [.7, .85, 0]], ve: (c, id) => VeMeo.nam(c, id, false, "ngu") },
    canmat: { ten: "Dí sát camera", khung: MAT, r: .6, nhom: "nam", cho: [[.15, .72, 12], [.85, .72, -12]], ve: (c, id) => VeMeo.dau(c, id, false, "o") },
    // ló ra từ mép ảnh
    loduoi: { ten: "Ló từ dưới lên", khung: LO, r: .36, nhom: "lo", cho: [[.24, .8, 0], [.76, .8, 0]], ve: (c, id) => VeMeo.dau(c, id, false, "tron") + VeMeo.haiTay(c, id) },
    longang: { ten: "Ló từ bên hông", khung: LO, r: .36, nhom: "lo", cho: [[.155, .5, 90], [.845, .5, -90]], ve: (c, id) => VeMeo.dau(c, id, false, "le") + VeMeo.haiTay(c, id) },
    treo: { ten: "Treo ngược", khung: LO, r: .36, nhom: "lo", cho: [[.2, .2, 180], [.8, .2, 180]], ve: (c, id) => VeMeo.dau(c, id, false, "cuoi") + VeMeo.haiTay(c, id) },
  };
  const tron = (ds) => { const a = [...ds]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // một chỗ đứng của dáng; ben: 0 trái, 1 phải, bỏ trống thì tùy
  function dat(ma, ben) {
    const d = DS[ma], [x, y, g] = d.cho[Math.min(ben ?? Math.floor(Math.random() * d.cho.length), d.cho.length - 1)];
    return { ma: `meo-${ma}`, x, y, g, r: d.r };
  }
  // bốn dáng cho một lượt chụp: mỗi kiểu một dáng (đứng, cầm đồ, nằm, ló), khác với lượt trước
  function bon() {
    const cu = nho.doc("dang-cu", []), nhom = (n) => { const a = tron(Object.keys(DS).filter((k) => (DS[k].nhom || "dung") === n)); return a.find((k) => !cu.includes(k)) || a[0]; };
    const ds = tron(["dung", "cam", "nam", "lo"].map(nhom)); let ben = Math.random() < .5 ? 0 : 1;
    nho.ghi("dang-cu", JSON.stringify([...ds, ...cu].slice(0, 8)));
    return ds.map((ma) => dat(ma, (ben = 1 - ben)));
  }
  const khac = (ma) => { const ds = Object.keys(DS).filter((k) => `meo-${k}` !== ma); return ds[Math.floor(Math.random() * ds.length)]; };
  let dangTruoc = "";
  const dungDai = () => (dangTruoc = tron(Object.keys(DS).filter((k) => DS[k].khung === DUNG && !DS[k].chu && k !== dangTruoc))[0]); // một mình mèo, khác lần ngay trước
  let so = 0;
  const ve = (ma) => DS[ma].ve(Meo.chon, `c${so++}`) + (DS[ma].sau?.() || ""); // sau: vẽ thêm lên trên cùng
  return { DS, dat, bon, khac, dungDai, ve };
})();
