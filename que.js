"use strict";
// Rút quẻ ba ngày Tết và mùng 1 âm lịch: lắc ống ba cái, một thẻ rơi ra.
const Que = (() => {
  const { e, nut } = Phong, { o, p, k, t, e: b, chu } = But;
  const THE = [[-44, -7], [-30, -4], [-17, -2], [-4, 0], [9, 2], [22, 4], [34, 7]];
  const ong = () => `<g class="cacthe">${THE.map(([x, g], i) => `<g transform="rotate(${g} 100 190)"><g class="the${i === 3 ? " trung" : ""}">${o(100 + x, 18 + (i * 5 % 4) * 8, 9, 130, i % 2 ? "#F2D08A" : "#E3B766", 2)}${k(`M${104.5 + x} ${30 + (i * 5 % 4) * 8}v26`, "#8E1F2C", 2.500, 'stroke-dasharray="5 6"')}</g></g>`).join("")}</g>` +
    p("M50 92H150V230Q150 244 100 244T50 230Z", "#C92F3E") + b(100, 92, 50, 11, "#8E1F2C") + p("M50 108Q100 128 150 108V118Q100 138 50 118ZM50 214Q100 234 150 214V224Q100 244 50 224Z", "#FFCB45") + t(100, 174, 30, "#FFCB45") + chu(100, 186, "QUẺ", 25, "#C92F3E");
  const NHO = `<svg viewBox="30 14 140 236" aria-hidden="true">${ong()}</svg>`;
  function mo(x, xong) {
    const h = Phong.mo("que", "Rút quẻ", xong);
    const dauNam = ["2027-02-06", "2027-02-07", "2027-02-08", "2028-01-26", "2028-01-27", "2028-01-28"].includes(x.id);
    const canh = e("div", "canh"), chu1 = e("h2", "", dauNam ? "Rút quẻ đầu năm" : "Rút quẻ đầu tháng"), phu = e("p", "", "Chạm vào ống ba cái, vừa chạm vừa nghĩ tới chuyện mình muốn hỏi.");
    canh.innerHTML = `<svg viewBox="20 4 160 250" role="button" tabindex="0" aria-label="Lắc ống quẻ"><g class="ong">${ong()}</g></svg>`;
    let lan = 0, ban = false;
    const lac = () => {
      if (ban || lan >= 3) return;
      ban = true; lan++;
      const g = canh.querySelector(".ong"); g.classList.remove("lac"); g.getBoundingClientRect(); g.classList.add("lac");
      try { navigator.vibrate?.(30); } catch { /* kệ */ }
      phu.textContent = ["Lắc thêm hai cái nữa.", "Cái cuối nè.", "Rớt rồi!"][lan - 1];
      setTimeout(() => { ban = false; if (lan === 3) { canh.querySelector(".trung").classList.add("rot"); setTimeout(hien, 900); } }, 460);
    };
    const hien = () => {
      const rut = new Set(Kho.da("que").map((q) => q.so)), con = x.la.filter((l) => !rut.has(l.so)), ds = con.length ? con : x.la, l = ds[Math.floor(Math.random() * ds.length)];
      Kho.danh("que", { id: x.id, so: l.so });
      const to = e("article", "laque"), hai = e("dl");
      to.append(e("p", "soque", `Quẻ số ${l.so}`), e("h2", "", l.bac), e("p", "loi", l.cau));
      hai.append(e("dt", "", "Nên"), e("dd", "", l.nen), e("dt", "", "Kỵ"), e("dd", "", l.ky));
      to.append(hai);
      h.classList.add("vui");
      h.replaceChildren(Phong.lo(to), e("p", "nho", "Quẻ của mèo, đúng sai mèo không chịu trách nhiệm."), Khoe.nut("Chụp quẻ gửi người tặng", "que", l), nut("Về lịch", Phong.dong, "nhe"));
      Phong.phaoGiay(h, 30);
    };
    canh.onpointerdown = lac;
    canh.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); lac(); } };
    h.append(chu1, canh, phu);
  }
  return { mo, NHO };
})();
