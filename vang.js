"use strict";
// Ngày mèo bỏ nhà đi: những ngày không có tờ lịch (ngayVang trong config.js). Không thông báo, cả app chỉ còn màn này.
const Vang = (() => {
  const { e, nho } = Chung, { o, t, e: bau, p, k, chu } = But;
  const NGAY = self.CAU_HINH.ngayVang || [];
  const homNay = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const THU = [
    "Mèo đi bụi một hôm.\nĐừng tìm. Mai đói là mèo về.",
    "Mèo lại đi nữa nè.\nLịch nghỉ thì mèo cũng nghỉ.",
    "Mèo đi xem thế giới đây.\nTới đầu ngõ rồi tính tiếp.",
    "Lần này mèo đi thật.\nNhớ để phần cơm cho mèo.",
  ];
  const DAP = ["Đã bảo đừng tìm mà.", "Mai về. Hứa.", "Không quay lại đâu. Chắc vậy.", "Có cá thì mèo nghĩ lại."];
  let man = null;

  // dấu chân từ cái nệm ra cửa: x, y, góc xoay, cỡ
  const DAU = [[288, 344, -78, 1], [266, 330, -66, .96], [243, 334, -74, .92], [222, 319, -62, .88], [201, 322, -40, .84]];
  const chanMeo = ([x, y, g, c]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${c})">${bau(0, 3, 6, 5, "#8E5B34")}${t(-6.5, -3.5, 2.5, "#8E5B34")}${t(-2.3, -6.5, 2.7, "#8E5B34")}${t(2.6, -6.5, 2.7, "#8E5B34")}${t(6.7, -3.5, 2.5, "#8E5B34")}</g>`;
  const canh = () => `<svg viewBox="0 0 360 380" role="img" aria-label="Cửa mở, mèo vác tay nải đi xa dần trên con đường ngoài đồi">
    ${o(108, 38, 144, 262, "#A9683C", 8)}
    <clipPath id="ocua"><path d="M118 50H242V301H118Z"/></clipPath><g clip-path="url(#ocua)">
      <path class="troi" d="M118 50H242V301H118Z"/><g class="matgioi">${t(214, 86, 15, "#FFD45C")}</g><g class="trang">${t(214, 86, 14, "#FFF1C9")}${t(208, 82, 11, "#33406F")}${[[136, 74], [160, 98], [178, 68], [232, 122], [142, 128]].map(([x, y]) => t(x, y, 1.8, "#FFF1C9")).join("")}</g>
      <g class="may">${p("M128 112a9 9 0 0 1 9-9a12 12 0 0 1 22-2a9 9 0 0 1 11 11z", "#fff")}</g>
      <path class="doixa" d="M110 214Q150 168 196 198Q226 178 250 192V301H110Z"/><path class="doigan" d="M110 238Q178 196 250 232V301H110Z"/>
      <path class="duong" d="M150 301C162 276 214 268 206 246C202 234 186 230 187 216H193C194 228 220 232 224 248C230 272 214 280 212 301Z"/>
    </g>
    <path class="nangcua" d="M118 301H242L296 380H64Z"/>
    ${p("M118 49L66 26V330L118 301Z", "#C8794A")}${p("M108 62L78 50V160L108 164ZM108 182L78 182V300L108 284Z", "#B1663A")}${t(75, 176, 5, "#FFCB45")}
    ${k("M304 74V62", "#8A5A33", 3)}${o(276, 74, 56, 64, "#fff", 6)}${p("M276 92V80Q276 74 282 74H326Q332 74 332 80V92Z", "#D23B4B")}${chu(304, 122, "NGHỈ", 19, "#D23B4B")}
    ${bau(306, 330, 44, 15, "#4A2A17", 'opacity=".14"')}${bau(306, 322, 43, 17, "#F08A9B")}${bau(306, 317, 31, 10, "#D96B80")}
    ${bau(46, 358, 26, 7, "#4A2A17", 'opacity=".14"')}${p("M22 340H70L64 360H28Z", "#5DA9D6")}${bau(46, 340, 24, 6.5, "#3E87B4")}
    ${DAU.map(chanMeo).join("")}
    <g class="di"><g class="nhun"><g transform="translate(-150 -348)">${VeMeo.lung(Meo.chon)}</g></g></g>
  </svg>`;

  function mo(xong) {
    if (man?.isConnected) return;
    navigator.clearAppBadge?.().catch(() => {});
    man = Phong.mo("vang", "Mèo bỏ nhà đi rồi", () => { man = null; xong(); });
    const to = e("div", "thubui"), hinh = e("div", "canh"), noi = e("div", "noi");
    to.append(e("p", "", THU[Math.max(0, NGAY.indexOf(homNay())) % THU.length]), e("b", "", Meo.ten || "Mèo"));
    hinh.innerHTML = canh(); hinh.append(noi);
    let lan = 0, hen;
    hinh.onclick = () => { noi.textContent = DAP[lan++ % DAP.length]; noi.classList.add("hien"); clearTimeout(hen); hen = setTimeout(() => noi.classList.remove("hien"), 2200); };
    man.append(e("h2", "", "Mèo bỏ nhà đi rồi"), to, hinh);
  }
  const nay = () => NGAY.includes(homNay()) && nho.doc("but-tin", null)?.vai !== "tang"; // người tặng vẫn vào đọc thư được
  if (nay() && nho.lay("da-gui")) mo(() => {}); // mở ngay, khỏi thoáng thấy mèo còn nằm trên lịch
  return { mo, nay, THU, get dangMo() { return !!man?.isConnected; } };
})();
