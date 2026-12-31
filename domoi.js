"use strict";
// Đồ đổi bằng xu bóc lịch. Thêm món mới: thêm một dòng vào đúng loại dưới đây, ghi gia = số xu. Món không có gia thì mặc miễn phí.
(() => {
  const { net, hinh, tron, bau, hoa, no, LUNG } = VeMeo.but;
  const them = (loai, ds) => Object.assign(VeMeo.LOAI.find((l) => l[0] === loai)[2], ds);
  them("long", {
    vangkim: { ten: "Vàng kim", tenDai: "Bộ lông vàng kim", gia: 30, long: "#FFD24A", soc: "#E8A317", bung: "#FFF7D6", minh: "#F7BE2B", minhSoc: "#D98F0E" },
  });
  them("vo", {
    cocach: { ten: "Vớ len cọc cạch", gia: 5, T: { mau: "#E8505F", soc: "#FFF3E0", co: "#FFF3E0" }, P: { mau: "#3F9C8C", soc: "#FFD45C", co: "#FFD45C", cham: true },
      cT: { mau: "#7C6BD6", soc: "#FFC1D2", co: "#FFC1D2" }, cP: { mau: "#F2A62B", soc: "#FFF8EC", co: "#C9541F" } },
  });
  them("duoi", {
    nochuong: { ten: "Nơ chuông ở đuôi", gia: 8, ve: () => `<g transform="scale(.54)">${no(0, 0, 1, "#E8425A", "#B52638")}</g>` + tron(0, 11.500, 6.500, "#FFCB45", 'stroke="#D68F17" stroke-width="2"') + tron(0, 14, 1.700, "#7A4A10") },
  });
  them("mu", {
    baohiem: { ten: "Mũ bảo hiểm nửa đầu", gia: 10, ve: () => net("M80 52Q58 112 78 164M220 52Q242 112 222 164", "#4B4458", 5) + hinh("M78 58C72 4 106 -22 150 -22C194 -22 228 4 222 58Q150 30 78 58Z", "#4DB6A2") + hinh("M133 -21Q150 -23.500 167 -21L172 40Q150 37.500 128 40Z", "#FFF8EC") + net("M96 24Q100 -2 122 -11", "#A6E3D7", 7) + net("M79 56Q150 28 221 56", "#2F8272", 9) + hinh("M104 41Q150 25 196 41Q204 56 190 57Q150 43 110 57Q96 56 104 41Z", "#2F8272") + bau(150, 10, 6, 5, "#E8505F") + tron(142, 3, 2.800, "#E8505F") + tron(147.500, -1.500, 2.800, "#E8505F") + tron(153, -1.500, 2.800, "#E8505F") + tron(158.500, 3, 2.800, "#E8505F") },
  });
  // bịt mắt: thức thì đẩy lên trán, đêm mèo ngủ thì style.css kéo xuống che mắt
  them("kinh", {
    bitmat: { ten: "Bịt mắt ngủ", gia: 10, ve: () => `<g transform="translate(0 -42)"><g class="bitmat">${net("M72 116Q58 110 50 100M228 116Q242 110 250 100", "#5B4BA6", 6)}${hinh("M72 118C70 98 88 94 112 95Q150 99 188 95C212 94 230 98 228 118C226 144 206 148 188 146C168 144 164 130 150 130C136 130 132 144 112 146C94 148 74 144 72 118Z", "#7C6BD6", 'stroke="#5B4BA6" stroke-width="4"')}${net("M95 119Q109 131 123 119M177 119Q191 131 205 119", "#FFF3E0", 5)}${net("M97 126L93 131M109 129V135M121 126L125 131M179 126L175 131M191 129V135M203 126L207 131", "#FFF3E0", 3)}</g></g>` },
  });
  const BONG = [[122, 196, "#FF8FA8"], [172, 206, "#FFFFFF"], [134, 226, "#FFFFFF"], [180, 238, "#FF8FA8"], [112, 248, "#FFB25E"], [156, 252, "#FF8FA8"]], KHAN = (d, day) => net(d, "#FFFDF8", day) + `<path d="${d}" fill="none" stroke="#3A3340" stroke-width="${day}" stroke-dasharray="5 7" stroke-opacity=".82"/>` + net(d, "#FFFDF8", day * .3);
  them("ao", {
    dobo: { ten: "Đồ bộ bông", gia: 15, vai: "#8FC1F0", tay: "#8FC1F0", ngan: true, quan: "#8FC1F0", vaiHoa: () => LUNG.map(([x, y], i) => hoa(x, y, ["#FF8FA8", "#FFFFFF", "#FFB25E"][i % 3], 5.5)).join(""),
      ve: () => hinh(VeMeo.THAN, "#7DB1E4") + hinh("M112 168Q150 190 188 168C197 198 204 232 206 264Q150 284 94 264C96 232 103 198 112 168Z", "#8FC1F0") + net("M96 264Q150 283 204 264", "#5D93CB", 4) + net("M150 188V276", "#5D93CB", 2.500) + [204, 226, 248].map((y) => tron(150, y, 3.600, "#FFF8EC")).join("") + BONG.map((h) => hoa(...h, 6)).join("") + hoa(118, 294, "#FFFFFF", 5) + hoa(180, 292, "#FF8FA8", 5) + net("M118 176Q150 200 182 176", "#FFF8EC", 7) },
    baba: { ten: "Áo bà ba", gia: 15, vai: "#8A5BB0", tay: "#8A5BB0", quan: "#2F2938", vaiHoa: () => net("M170 60Q158 120 172 180M300 66Q290 120 306 180", "#734796", 3),
      ve: () => hinh(VeMeo.THAN, "#2F2938") + hinh("M112 168Q150 190 188 168C198 200 206 240 208 286L190 292L186 262V290Q150 304 114 290V262L110 292L92 286C94 240 102 200 112 168Z", "#8A5BB0") + net("M150 190V298M116 262V288M184 262V288", "#734796", 3) + [208, 228, 248, 268].map((y) => tron(150, y, 3.600, "#F4E3FF")).join("") + net("M118 258H138V276H118ZM162 258H182V276H162Z", "#734796", 3) + KHAN("M126 196L118 262", 17) + KHAN("M106 180Q150 212 194 180", 20) },
  });
  // ---------- đeo sau lưng ----------
  const vien = (d, day) => net(d, "#FFF8EF", day);
  const dom = (ds) => ds.map(([x, y]) => bau(x, y, 2.6, 4, "#3E2012")).join("");
  them("sau", {
    choang: { ten: "Áo choàng Siêu Phú Bà", gia: 20,
      dung: () => hinh("M108 178C74 214 44 290 32 338Q150 372 268 338C256 290 226 214 192 178Z", "#B3202F") + net("M84 224C70 260 60 296 54 334M216 224C230 260 240 296 246 334", "#8E1526", 5) + vien("M34 334Q150 370 266 334", 20) + dom([[52, 338], [82, 347], [218, 347], [248, 338]]),
      phu: () => hinh("M150 50H350V180H150Z", "#B3202F") + net("M206 62Q194 118 206 180M246 60Q240 120 250 180M288 70Q286 120 298 180", "#8E1526", 5) + vien("M318 60Q340 118 326 184", 20) + dom([[324, 96], [331, 122], [330, 150]]),
      truoc: () => vien("M104 180Q150 214 196 180", 22) + dom([[116, 188], [132, 196], [168, 196], [184, 188]]) + tron(150, 200, 8, "#FFCB45", 'stroke="#E79E22" stroke-width="3"') },
  });
  // ---------- bạn nhỏ: gốc (0, 0) ở giữa hai chân, cao khoảng 60 ----------
  them("ban", {
    gacon: { ten: "Gà con đi cùng", gia: 25, dinh: [0, -46, .85], noi: ["Chíp chíp!", "Chíp?", "Chíp chíp chíp"], tieng: "chip", ve: () => bau(0, 0, 20, 4, "#4A2A17", 'opacity=".14"') + net("M-7 -6V-1M-7 -1H-12M-7 -1H-3M7 -6V-1M7 -1H2M7 -1H11", "#F08A24", 3) + bau(0, -25, 23, 22, "#FFD84F") + bau(0, -16, 15, 12, "#FFE98F") + hinh("M-21 -28Q-31 -20 -20 -13Q-13 -18 -14 -27ZM21 -28Q31 -20 20 -13Q13 -18 14 -27Z", "#F5BE2E") + net("M-4 -46Q-6 -54 -1 -52M1 -47Q3 -57 7 -52", "#F5BE2E", 3.5) + tron(-8, -31, 3.2, "#3E2012") + tron(8, -31, 3.2, "#3E2012") + tron(-7, -32.2, 1.1, "#fff") + tron(9, -32.2, 1.1, "#fff") + hinh("M-5 -26Q0 -30 5 -26Q0 -19 -5 -26Z", "#F08A24") + bau(-14, -25, 4, 2.6, "#FF9A7A", 'opacity=".7"') + bau(14, -25, 4, 2.6, "#FF9A7A", 'opacity=".7"') },
  });
})();

// Ví xu: mỗi tờ lịch bóc được một xu, cộng xu bụt ban và xu bù ngày mèo đi vắng, trừ những món đã đổi. Sổ chỉ ghi món nào đổi giá bao nhiêu, lúc đang ở tờ nào (luc), số dư thì tính ra.
const ViXu = (() => {
  const { nho } = Chung;
  let kiem = 0, den = "", tang = () => false; // tang: món được tặng khi xé lịch (quaxe.js)
  const daDoi = () => nho.doc("do-doi", []), ma = (loai, mon) => VeMeo.LOAI.find((l) => l[0] === loai)?.[2][mon]?.theo || `${loai}/${mon}`; // món đi kèm thì tính theo bộ của nó
  const con = () => Math.max(0, kiem - daDoi().reduce((t, x) => t + x.gia, 0));
  // 1 xu bù sau mỗi ngày mèo đi vắng, vì những ngày đó không có tờ để bóc: 361 tờ + 4 ngày = 365 xu đúng tờ cuối
  const bu = (ngay) => (self.CAU_HINH.ngayVang || []).filter((x) => x < ngay).length;
  return {
    // app.js báo mỗi lần vẽ lịch: đã bóc bao nhiêu tờ, tờ cuối là ngày nào
    nap(soTo, ngay) { den = ngay; kiem = soTo ? soTo + bu(ngay) + Number(nho.lay("xu-but") || 0) : 0; },
    get con() { return con(); }, // xu còn để đổi đồ
    get kiem() { return kiem; }, // xu đã kiếm từ đầu, đổi đồ không làm giảm: dùng cho món đặc biệt 365 xu
    get den() { return den; }, // tờ cuối đã bóc
    noi(f) { tang = f; },
    co: (loai, mon) => { const m = ma(loai, mon); return daDoi().some((x) => x.ma === m) || tang(m); },
    doi(loai, mon, gia) {
      if (this.co(loai, mon)) return true;
      if (con() < gia) return false;
      nho.ghi("do-doi", JSON.stringify([...daDoi(), { ma: ma(loai, mon), gia, luc: den }]));
      return this.co(loai, mon); // máy không cho lưu thì coi như chưa đổi
    },
  };
})();
