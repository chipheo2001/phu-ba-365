"use strict";
// Đồ đổi bằng xu bóc lịch. Thêm món mới: thêm một dòng vào đúng loại dưới đây, ghi gia = số xu. Món không có gia thì mặc miễn phí.
(() => {
  const { net, hinh, tron, bau } = VeMeo.but;
  const them = (loai, ds) => Object.assign(VeMeo.LOAI.find((l) => l[0] === loai)[2], ds);
  them("long", {
    vangkim: { ten: "Vàng kim", gia: 30, long: "#FFD24A", soc: "#E8A317", bung: "#FFF7D6", minh: "#F7BE2B", minhSoc: "#D98F0E" },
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
    gacon: { ten: "Gà con đi cùng", gia: 25, ve: () => bau(0, 0, 20, 4, "#4A2A17", 'opacity=".14"') + net("M-7 -6V-1M-7 -1H-12M-7 -1H-3M7 -6V-1M7 -1H2M7 -1H11", "#F08A24", 3) + bau(0, -25, 23, 22, "#FFD84F") + bau(0, -16, 15, 12, "#FFE98F") + hinh("M-21 -28Q-31 -20 -20 -13Q-13 -18 -14 -27ZM21 -28Q31 -20 20 -13Q13 -18 14 -27Z", "#F5BE2E") + net("M-4 -46Q-6 -54 -1 -52M1 -47Q3 -57 7 -52", "#F5BE2E", 3.5) + tron(-8, -31, 3.2, "#3E2012") + tron(8, -31, 3.2, "#3E2012") + tron(-7, -32.2, 1.1, "#fff") + tron(9, -32.2, 1.1, "#fff") + hinh("M-5 -26Q0 -30 5 -26Q0 -19 -5 -26Z", "#F08A24") + bau(-14, -25, 4, 2.6, "#FF9A7A", 'opacity=".7"') + bau(14, -25, 4, 2.6, "#FF9A7A", 'opacity=".7"') },
  });
})();

// Ví xu: mỗi tờ lịch bóc được một xu, cộng xu bụt ban và xu thưởng, trừ những món đã đổi. Sổ chỉ ghi món nào đổi giá bao nhiêu, số dư thì tính ra.
const ViXu = (() => {
  const { nho } = Chung;
  let kiem = 0;
  const daDoi = () => nho.doc("do-doi", []), ma = (loai, mon) => `${loai}/${mon}`;
  const con = () => Math.max(0, kiem - daDoi().reduce((t, x) => t + x.gia, 0));
  // xu thưởng: 5 xu mỗi mốc 50 tờ, 1 xu sau mỗi ngày mèo đi vắng (những ngày đó không có tờ nào để bóc)
  const thuong = (soTo, ngay) => Math.floor(soTo / 50) * 5 + (self.CAU_HINH.ngayVang || []).filter((x) => x < ngay).length;
  return {
    // app.js báo mỗi lần vẽ lịch: đã bóc bao nhiêu tờ, tờ cuối là ngày nào
    nap(soTo, ngay) { kiem = soTo ? soTo + thuong(soTo, ngay) + Number(nho.lay("xu-but") || 0) : 0; },
    get con() { return con(); }, // xu còn để đổi đồ
    get kiem() { return kiem; }, // xu đã kiếm từ đầu, đổi đồ không làm giảm: dùng cho món đặc biệt 365 xu
    co: (loai, mon) => daDoi().some((x) => x.ma === ma(loai, mon)),
    doi(loai, mon, gia) {
      if (this.co(loai, mon)) return true;
      if (con() < gia) return false;
      nho.ghi("do-doi", JSON.stringify([...daDoi(), { ma: ma(loai, mon), gia }]));
      return this.co(loai, mon); // máy không cho lưu thì coi như chưa đổi
    },
  };
})();
