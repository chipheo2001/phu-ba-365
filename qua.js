"use strict";
// Mèo đi chơi, tha quà quê về. Quà bày trên kệ trong tiệm.
const Qua = (() => {
  const { e, nut } = Phong, { o, t, e: b, p, k, chu } = But;
  const da = (x, y, r = 0) => o(x, y, 13, 12, "#fff", 3, `opacity=".75" transform="rotate(${r} ${x + 6} ${y + 6})"`); // viên đá
  const HINH = {
    goi: () => p("M16 52Q50 34 84 52Q92 88 50 90Q8 88 16 52Z", "#E8505C") + [[34, 62], [50, 72], [66, 62], [40, 80], [62, 80]].map(([x, y]) => t(x, y, 3.5, "#FFF3E0")).join("") + p("M50 48Q26 20 18 34Q18 46 50 48Q74 20 82 34Q82 46 50 48Z", "#C93A49") + b(50, 48, 8, 6, "#E8505C"),
    lixi: () => o(26, 12, 48, 76, "#E8434F", 7) + p("M26 19a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7L50 44Z", "#C92F3E") + t(50, 52, 15, "#FFCB45") + chu(50, 57.5, "Lộc", 15, "#C92F3E"),
    banhtrang: () => p("M24 34Q50 26 76 34L80 84Q50 96 20 84Z", "#F0A04B") + k("M28 50Q40 42 50 52T74 48M26 64Q38 56 52 66T76 62M28 78Q42 70 54 80T76 76", "#FFD98A", 5) + k("M36 44l8 9M60 58l9-7M42 74l9-8", "#D9532F", 4) + [[34, 58], [62, 70], [52, 42]].map(([x, y]) => p(`M${x} ${y}q7-9 13 0q-6 7-13 0z`, "#4E9F5B")).join("") + t(44, 60, 6, "#fff") + t(44, 60, 3, "#FFB02E") + p("M22 36Q50 28 78 36L80 84Q50 96 20 84Z", "#fff", 'opacity=".28"') + k("M34 32Q50 14 66 32", "#E8505C", 4) + p("M36 24L28 12M64 24L72 12", "none") + k("M50 24V10M42 24L36 12M58 24L64 12", "#EAF4F8", 5),
    nonla: () => k("M26 66Q50 108 74 66", "#F0789A", 4) + p("M50 18L94 66Q50 82 6 66Z", "#F4E2B0") + k("M41 28Q50 31 59 28M31 40Q50 46 69 40M20 53Q50 62 80 53", "#D9BE7C", 2.5) + k("M50 19L30 71M50 19L70 71M50 19V75", "#E3CB8E", 2),
    caphe: () => p("M28 24H72L66 88H34Z", "#E3F1F6") + p("M30 38H70L67 72H33Z", "#6B3E22") + p("M33 72H67L66 86H34Z", "#FFEFD2") + da(36, 42, 12) + da(52, 46, -14) + da(42, 57, 8) + k("M58 60L68 10L78 8", "#E8505C", 4) + k("M28 24H72", "#fff", 4),
    banhmi: () => p("M10 58Q14 34 50 32T90 50Q92 70 52 74T10 58Z", "#E09A4A") + p("M14 58Q40 46 88 50Q88 60 50 64T14 58Z", "#FFF0D0") + k("M18 58Q30 50 40 57T62 54T84 53", "#5DAE62", 6) + k("M26 60l12 -3M50 58l10 -3M70 56l9-2", "#F0703C", 4) + k("M30 44l6-6M46 40l6-6M62 40l6-6", "#C67E33", 4),
    xoai: () => b(66, 72, 25, 15, "#fff") + b(66, 68, 20, 9, "#E8552F") + [[60, 66], [70, 70], [74, 65], [64, 71]].map(([x, y]) => t(x, y, 1.6, "#FFE8C0")).join("") + ["#8CC152", "#A5D467", "#8CC152"].map((m, i) => p(`M${8 + i * 13} ${70 - i * 4}Q${10 + i * 13} ${22 - i * 2} ${34 + i * 13} ${16 + i * 2}Q${30 + i * 13} ${50 - i * 2} ${22 + i * 13} ${74 - i * 4}Z`, "#EAF3B4") + k(`M${8 + i * 13} ${70 - i * 4}Q${10 + i * 13} ${22 - i * 2} ${34 + i * 13} ${16 + i * 2}`, m, 5)).join(""),
    dep: () => [[30, -10], [70, 10]].map(([x, g]) => `<g transform="rotate(${g} ${x} 52)">${p(`M${x - 16} 34Q${x - 16} 12 ${x} 12T${x + 16} 34Q${x + 14} 52 ${x + 13} 74Q${x + 12} 90 ${x} 90T${x - 13} 74Q${x - 14} 52 ${x - 16} 34Z`, "#F7F1DD")}${p(`M${x - 17} 44Q${x} 18 ${x + 17} 44L${x + 16} 58Q${x} 40 ${x - 16} 58Z`, "#E8D9A8")}${[[-8, 42], [0, 37], [8, 42], [-11, 50], [11, 50]].map(([a, c]) => t(x + a, c, 2.6, "#B99F5E")).join("")}</g>`).join(""),
    phuong: () => k("M12 86Q44 72 60 40", "#8A5A30", 5) + [[20, 60, -40], [30, 52, -30], [70, 74, 30], [58, 82, 20]].map(([x, y, g]) => b(x, y, 13, 6, "#59A86B", `transform="rotate(${g} ${x} ${y})"`)).join("") + [[60, 34, 1], [36, 34, .72], [78, 58, .72]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((g, i) => b(0, -13, 8.5, 12, i ? "#EE4B3C" : "#FF9A6B", `transform="rotate(${g})"`)).join("")}${t(0, 0, 5, "#FFCB45")}${k("M0 0L4 -18M0 0L-7 -15M0 0L11 -12", "#C92F2F", 1.8)}</g>`).join(""),
    trada: () => p("M26 20H74L68 88H32Z", "#E3F1F6") + p("M28 34H72L67.500 85H32.500Z", "#E5B95A") + da(35, 36, 10) + da(52, 38, -12) + da(44, 50, 20) + da(56, 56, 6) + k("M38 24L41 80M62 24L59 80", "#fff", 3, 'opacity=".55"') + k("M26 20H74", "#fff", 4),
    quat: () => o(45, 66, 10, 20, "#5AA9D6") + p("M26 92q0-10 12-10h24q12 0 12 10z", "#3E8FC4") + t(50, 40, 32, "#EAF6FB") + [0, 120, 240].map((g) => p("M50 40Q36 22 50 13Q66 20 50 40Z", "#5AA9D6", `transform="rotate(${g} 50 40)"`)).join("") + t(50, 40, 32, "none", 'stroke="#3E8FC4" stroke-width="4"') + t(50, 40, 20, "none", 'stroke="#3E8FC4" stroke-width="1.500" opacity=".5"') + t(50, 40, 6, "#E8505C"),
    che: () => p("M28 26H72L66 90H34Z", "#EAF4F8") + p("M33.500 74H66.500L65.500 87H34.500Z", "#C93A49") + p("M32 58H68L66.500 74H33.500Z", "#FFD45C") + p("M30.500 42H69.500L68 58H32Z", "#59B36B") + p("M29 34Q40 22 50 30T71 34L69.500 44H30.500Z", "#fff") + k("M60 34L74 8", "#A9B6BF", 4) + b(75, 9, 6, 4, "#A9B6BF", 'transform="rotate(-60 75 9)"') + k("M36 34q7 6 14 0t14 1", "#F3E3C8", 3),
    aomua: () => p("M50 8Q68 10 68 28L90 80Q50 96 10 80L32 28Q32 10 50 8Z", "#FFD94F", 'opacity=".92"') + p("M50 14Q62 16 61 28Q50 38 39 28Q38 16 50 14Z", "#7A5A1E", 'opacity=".55"') + k("M50 36V88M34 34L22 82M66 34L78 82", "#E0AE1F", 3) + [[16, 22], [84, 24], [8, 44], [92, 48]].map(([x, y]) => p(`M${x} ${y}q5 8 0 11q-6-2 0-11z`, "#5DB4EE")).join(""),
    pho: () => k("M36 26q-6-7 0-13t0-10M52 24q-6-7 0-13M68 26q-6-7 0-13t0-10", "#fff", 4, 'opacity=".9"') + p("M8 46H92Q90 84 62 88H38Q10 84 8 46Z", "#fff") + k("M16 62Q50 76 84 62", "#5AA9D6", 4) + b(50, 46, 42, 13, "#F1D9A0") + k("M22 46q8-6 16 0t16 0t16 0", "#FFF8EA", 4) + b(36, 42, 11, 5, "#B5654A") + b(58, 50, 12, 5, "#C47A5C") + k("M64 40l10 4M46 38l6 5M28 50l7-3", "#59A86B", 3.5) + t(74, 47, 3, "#E8434F"),
    chuonchuon: () => p("M38 92H62L56 82H44Z", "#C08A45") + k("M50 82V54", "#C08A45", 4) + b(30, 40, 24, 7, "#8CD0BE", 'transform="rotate(14 30 40)"') + b(70, 40, 24, 7, "#8CD0BE", 'transform="rotate(-14 70 40)"') + b(33, 52, 20, 6, "#B9E5D8", 'transform="rotate(-10 33 52)"') + b(67, 52, 20, 6, "#B9E5D8", 'transform="rotate(10 67 52)"') + k("M50 50V12", "#E8505C", 6) + t(50, 53, 7, "#E8505C") + t(46.500, 55, 2.4, "#3E2012") + t(53.500, 55, 2.4, "#3E2012"),
    nuocmam: () => o(43, 6, 14, 12, "#E8434F", 3) + p("M44 18H56V30Q68 36 68 48V88a5 5 0 0 1-5 5H37a5 5 0 0 1-5-5V48Q32 36 44 30Z", "#B5571E") + o(34, 50, 32, 30, "#FFF3E0", 3) + p("M40 65q9-9 18 0l6-5v10l-6-5q-9 9-18 0z", "#3E8FC4") + k("M37 44V38", "#E9A06A", 4),
    denongsao: () => k("M50 58V96", "#C08A45", 5) + t(50, 40, 34, "none", 'stroke="#FFCB45" stroke-width="4"') + p("M50 8L59 30L83 31L64 46L71 69L50 56L29 69L36 46L17 31L41 30Z", "#E8434F") + p("M50 22L55 34L68 35L58 43L61 56L50 49L39 56L42 43L32 35L45 34Z", "#FFD45C") + k("M20 58v14M80 58v14", "#F0789A", 4),
    com: () => p("M50 30Q92 26 92 58Q88 86 50 84Q12 86 8 58Q8 26 50 30Z", "#4E9F5B") + k("M50 82L22 40M50 82L36 32M50 82V30M50 82L64 32M50 82L78 40", "#3C8449", 2.5) + b(50, 56, 28, 16, "#A8CF6B") + [[34, 54], [42, 48], [52, 50], [62, 52], [40, 60], [50, 62], [60, 62], [68, 57], [46, 55], [56, 57]].map(([x, y], i) => b(x, y, 4, 2.6, i % 2 ? "#C9E58F" : "#8FBC50", `transform="rotate(${i * 37} ${x} ${y})"`)).join("") + k("M14 72Q50 92 86 72", "#E9C46A", 3.500),
    ghe: () => p("M24 34H76L86 90H74L69 60H31L26 90H14Z", "#D93A48") + p("M20 22a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6l2 14H18Z", "#F0566B") + b(50, 25, 8, 3.5, "#B32C3A") + o(28, 60, 44, 8, "#F0566B", 3),
    raumuong: () => ["#4E9F5B", "#6DBB7C", "#59A86B", "#6DBB7C", "#4E9F5B"].map((m, i) => { const x = 22 + i * 14; return k(`M${42 + i * 4} 92Q${46 + i * 2} 56 ${x} 26`, m, 5) + p(`M${x} 30Q${x - 14} 18 ${x} 4Q${x + 14} 18 ${x} 30Z`, m) + b(x + (i < 2 ? -8 : 8), 40, 10, 4.5, m, `transform="rotate(${i < 2 ? 30 : -30} ${x} 40)"`); }).join("") + o(36, 62, 28, 9, "#E9C46A", 4),
    bap: () => `<g transform="rotate(38 50 50)">${k("M50 80V104", "#C08A45", 5)}${p("M34 62Q20 50 26 30Q40 44 44 84ZM66 62Q80 50 74 30Q60 44 56 84Z", "#8CC152")}${p("M50 -2Q66 10 66 46Q64 80 50 84Q36 80 34 46Q34 10 50 -2Z", "#FFC93C")}${[0, 1, 2, 3, 4, 5].map((i) => k(`M37 ${14 + i * 11}H63`, "#E8A020", 1.800)).join("")}${k("M44 6V80M56 6V80", "#E8A020", 1.800)}${b(44, 30, 5, 8, "#A85F1E", 'opacity=".6"')}${b(57, 52, 5, 8, "#A85F1E", 'opacity=".6"')}${k("M42 44l6 3M54 28l6-2M46 62l6 2", "#4E9F5B", 3.500)}</g>`,
    veso: () => `<g transform="rotate(-7 50 50)">${o(6, 26, 88, 48, "#FFF3E0", 5)}${o(6, 26, 88, 13, "#E8434F", 5)}${chu(50, 36, "XỔ SỐ KIẾN THIẾT", 8.500, "#fff")}${chu(56, 60, "070227", 19, "#C92F3E")}${t(20, 55, 9, "#FFCB45")}${chu(20, 59, "10", 10, "#8A4B10")}${k("M12 69H88", "#E4CDB8", 2)}</g>`,
    khanran: () => { let s = p("M14 30Q50 14 86 30V66Q50 84 14 66Z", "#fff"); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) s += o(15 + i * 12, 27 + j * 11, 12, 11, "#3A3540"); return s + k("M14 30Q50 14 86 30V66Q50 84 14 66Z", "#3A3540", 3) + k("M20 70v14M32 74v14M44 77v13M56 77v13M68 74v14M80 70v14", "#3A3540", 3); },
    keodua: () => p("M8 40Q8 22 30 20Q56 20 58 42Q54 62 32 62Q10 60 8 40Z", "#8A5A30") + b(34, 40, 19, 16, "#fff") + b(34, 42, 12, 9, "#EAF4F8") + `<g transform="rotate(-14 62 72)">${p("M42 72L26 60V84ZM82 72L98 60V84Z", "#A9DCC9")}${o(40, 59, 44, 26, "#59B8A6", 6)}${chu(62, 77, "DỪA", 14, "#fff")}</g>`,
    lich: () => o(20, 12, 60, 78, "#E4CDB8", 6) + o(20, 10, 60, 74, "#fff", 6) + o(20, 10, 60, 17, "#E8434F", 6) + t(32, 18, 3, "#9E2433") + t(68, 18, 3, "#9E2433") + chu(50, 66, "1", 44, "#1C6E5A") + k("M38 76H62", "#E4CDB8", 4),
    mai: () => k("M10 92Q40 74 52 50T84 10M50 56Q66 58 78 70M36 76Q26 62 24 46", "#8A5A30", 5) + [[52, 46, 1], [82, 16, .8], [26, 40, .8], [78, 68, .75], [38, 72, .6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((g) => t(0, -10, 8.500, "#FFCB45", `transform="rotate(${g})"`)).join("")}${t(0, 0, 5, "#F08A24")}</g>`).join("") + p("M64 30q10-6 14 4q-10 4-14-4z", "#7CB95C"),
    banhchung: () => o(14, 18, 72, 68, "#4E9F5B", 9) + p("M14 38H86M14 64H86", "none") + o(14, 34, 72, 5, "#EED9A0") + o(14, 64, 72, 5, "#EED9A0") + o(33, 18, 5, 68, "#EED9A0") + o(62, 18, 5, 68, "#EED9A0") + k("M20 26L30 80M50 22V82M80 26L70 80", "#3C8449", 1.800, 'opacity=".6"') + p("M50 14q-12-10-14 0q4 6 14 2q10 4 14-2q-2-10-14 0z", "#E8434F"),
  };
  const hinh = (id, lop = "") => `<svg class="${lop}" viewBox="0 0 100 100" aria-hidden="true">${(HINH[id] || HINH.goi)()}</svg>`;
  const nhan = () => Kho.da("qua");

  function mo(mon, xong) {
    const h = Phong.mo("qua", "Mèo tha quà về", xong), canh = e("div", "canh"), chu1 = e("h2", "", `${Meo.ten || "Mèo"} đi chơi về nè`), phu = e("p", "", "Nó tha theo một cái gói. Chạm vào mở thử.");
    canh.innerHTML = `<svg viewBox="-20 -46 340 412" role="button" tabindex="0" aria-label="Mở gói quà">${VeMeo.dung(Meo.chon, "q")}<g class="goi-qua"><g transform="translate(78 206) scale(1.440)">${HINH.goi()}</g></g></svg>`;
    let xongMo = false;
    const moGoi = () => {
      if (xongMo) return;
      xongMo = true;
      canh.querySelector(".goi-qua").innerHTML = `<g transform="translate(78 206) scale(1.440)"><g class="bat">${(HINH[mon.id] || HINH.goi)()}</g></g>`;
      canh.querySelector("svg").setAttribute("aria-label", mon.ten);
      h.classList.add("vui"); chu1.textContent = mon.ten; phu.textContent = mon.cau;
      Phong.phaoGiay(h, 34);
      Kho.danh("qua", mon);
      h.append(Khoe.nut("Chụp hình gửi người tặng", "qua", mon), nut("Bày vào tiệm", Phong.dong, "nhe"));
    };
    canh.onpointerdown = moGoi;
    canh.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); moGoi(); } };
    h.append(canh, chu1, phu);
  }
  // kệ trong tiệm: chạm vào món nào thì đọc lại câu của món đó
  function ke() {
    const ds = nhan();
    if (!ds.length) return null;
    const k1 = e("div", "kequa"), hang = e("div", "hangqua"), cau = e("p", "nho", `Mèo tha về ${ds.length}/${ds.at(-1).tong || 26} món`);
    for (const x of [...ds].reverse()) {
      const b1 = e("button", "mon"); b1.type = "button"; b1.innerHTML = hinh(x.id); b1.setAttribute("aria-label", x.ten);
      b1.onclick = () => { cau.textContent = `${x.ten}. ${x.cau}`; for (const y of hang.children) y.classList.toggle("chon", y === b1); };
      hang.append(b1);
    }
    k1.append(hang, cau);
    return k1;
  }
  return { mo, ke, hinh, HINH };
})();
