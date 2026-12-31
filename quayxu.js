"use strict";
// Quầy xu: bày mọi món đổi bằng xu kèm giá, rồi tới quà theo số xu đã kiếm. Chỉ tải khi mở.
const QuayXu = (() => {
  const { e, nut } = Chung, { o, t, e: bau, p, k } = But;
  // hình nhỏ cho các món màn hình; món của mèo thì mượn hình trong phòng thay đồ
  const khung = (s, nen = "#BFE4F3") => `<svg viewBox="0 0 100 76" aria-hidden="true">${o(0, 0, 100, 76, nen, 10)}${s}</svg>`;
  const lich = (gay, giay) => o(20, 14, 60, 54, giay || "#fff", 6) + `<path d="M20 26V20Q20 14 26 14H74Q80 14 80 20V26Z" fill="${gay}"/>`;
  const canh = (nen, s) => khung(s, nen);
  const HINH = {
    demtien: khung(`${[0, 1, 2].map((i) => o(22 + i * 5, 40 - i * 9, 46, 25, i === 2 ? "#8FD0A8" : "#6FBE8E", 4, 'stroke="#2F8272" stroke-width="2"')).join("")}${t(55, 34.500, 6.500, "#DFF3E6")}${t(80, 58, 9, "#FFCB45", 'stroke="#E79E22" stroke-width="2.500"')}`),
    hoanhi: khung(lich("#FFF1DD") + [[27, 20], [39, 18], [51, 21], [63, 18], [74, 21]].map(([x, y], i) => [0, 72, 144, 216, 288].map((g) => t((x + Math.sin(g / 57.3) * 2.6).toFixed(1), (y - Math.cos(g / 57.3) * 2.6).toFixed(1), 2, i % 2 ? "#5DA9D6" : "#F4738F")).join("") + t(x, y, 1.4, "#FFCB45")).join("") + k("M36 44H64M40 54H60", "#E4CDB8", 4)),
    oly: khung(lich("#D23B4B") + k("M20 34H80M20 42H80M20 50H80M20 58H80M36 26V68M44 26V68M52 26V68M60 26V68M68 26V68M76 26V68", "#A9BFE8", 1.1) + k("M29 26V68", "#F08A9B", 1.8)),
    maybay: khung(p("M16 42L86 12L58 64L46 46Z", "#fff") + p("M46 46L86 12L41 43Z", "#E7D8C6") + p("M46 46L86 12L52 52L49 62Z", "#D5C1AB") + k("M8 66Q24 70 34 58", "#fff", 2.5, 'stroke-dasharray="4 6"')),
    co: khung(p("M22 30H36L52 16V60L36 46H22Z", "#4A2A17") + k("M62 28Q70 38 62 48M72 20Q86 38 72 56", "#E8505F", 5)),
    phoco: canh("#CDE8F2", o(0, 24, 26, 60, "#F6CB6B") + o(76, 18, 24, 60, "#F2A98E") + p("M72 20L78 10H100V20Z", "#C96D49") + o(7, 32, 12, 18, "#4E9A7E", 2) + o(83, 30, 12, 18, "#4F8FBF", 2) + k("M0 12Q50 22 100 6M0 18Q50 28 100 12", "#4A4350", 1.4) + k("M0 54H100M0 72H100M12 54V72M30 54V72M48 54V72M66 54V72M84 54V72", "#3A4A48", 2.6) + t(94, 4, 9, "#E85A9B") + t(84, 0, 7, "#F48DBB")),
    bien: canh("#FFC9A3", t(34, 34, 15, "#FFE08A") + o(0, 38, 100, 22, "#5FB3C4") + p("M0 60Q12 52 25 60T50 60T75 60T100 60V76H0Z", "#F7DDAE") + k("M84 58Q88 34 80 14", "#A9754A", 5) + p("M80 16Q62 6 52 20Q68 14 80 18ZM80 16Q96 4 104 18Q92 14 80 18ZM80 16Q74 -4 58 2Q74 6 80 18Z", "#3F8A62")),
    mua: canh("#FFE3CF", `${k("M20 0V16", "#8A5A33", 2)}${bau(20, 26, 13, 10, "#D8394C")}${o(15, 34, 10, 4, "#FFCB45")}${t(58, 24, 15, "#FFF1C9", 'stroke="#F2CE72" stroke-width="2"')}${p("M80 70H88V62H98L84 40H90L79 22L68 40H74L60 62H72V70Z", "#37906A")}${t(76, 50, 2.5, "#FFCB45")}${t(84, 58, 2.500, "#E8505F")}${o(16, 48, 24, 24, "#4F8F52", 3)}${k("M24 48V72M32 48V72M16 56H40M16 64H40", "#F3E3B0", 1.8)}`),
  };
  const MEO = [["vo", "cocach"], ["duoi", "nochuong"], ["mu", "baohiem"], ["kinh", "bitmat"], ["ao", "dobo"], ["ao", "baba"], ["sau", "choang"], ["tro", "demtien"], ["ban", "gacon"], ["long", "vangkim"]];
  const BO = [
    ["Cổ trang", [["ao", "nhatbinh"], ["ao", "aotac"], ["ao", "giaolinh"], ["ao", "quantrang"], ["ao", "hiepkhach"]]],
    ["Hiện đại", [["ao", "caro"], ["ao", "ngudoi"], ["ao", "leonui"], ["ao", "mangto"], ["ao", "tapde"]]],
    ["Mũ thú", [["mu", "capyquyt"], ["mu", "vitvang"], ["mu", "gautruc"], ["mu", "khunglong"]]],
  ];
  const MAN = [["gay", "hoanhi"], ["giay", "oly"], ["xe", "maybay"], ["tieng", "co"], ["canh", "phoco"], ["canh", "bien"], ["canh", "mua"]];
  const laMan = (k1) => !!ManHinh.MON[k1], mon = (k1, ma) => (laMan(k1) ? ManHinh.MON[k1][ma] : VeMeo.LOAI.find((l) => l[0] === k1)[2][ma]);
  const co = (k1, ma) => (laMan(k1) ? ManHinh.co(k1, ma) : ViXu.co(k1, ma)), dang = (k1, ma) => (laMan(k1) ? ManHinh.dang(k1, ma) : Meo.chon[k1] === ma);
  let cuon = 0;

  // thayDo({ k, ma }) mở phòng thay đồ ở đúng món đó
  function mo(xong, thayDo) {
    let tiep = null;
    const h = Phong.mo("quayxu hopthu", "Quầy xu", () => { cuon = h.scrollTop; const f = tiep || xong; tiep = null; f(); }), day = e("div", "day"), lai = () => mo(xong, thayDo);
    const di = (f) => { tiep = f; Phong.dong(); };
    function o1([k1, ma], i) {
      const m = mon(k1, ma), b = e("button", "o"), so = co(k1, ma), dung = so && dang(k1, ma);
      b.type = "button"; b.innerHTML = laMan(k1) ? HINH[ma] : TuDo.hinh(k1, ma, `q${i}`, true);
      b.append(e("span", "", m.tenDai || m.ten), e("b", so ? "gia co" : m.gia > ViXu.con ? "gia thieu" : "gia", so ? (dung ? "Đang dùng" : "Đã có") : `${m.gia} xu`));
      b.onclick = () => {
        if (!laMan(k1)) return di(() => thayDo({ k: k1, ma }));
        if (so && !m.kieu) { ManHinh.bat(k1, dung ? "" : ma); veLai(); return; }
        di(() => ManHinh.thu(k1, ma, lai));
      };
      return b;
    }
    const ke = (ds, dau) => { const d = e("div", "kexu"); d.append(...ds.map((x, i) => o1(x, dau + i))); return d; };
    function qua(html, ten, can, viec, chu) {
      const b = e("button", "quaxu"), v = e("div", "tiendo"), i = e("i"), g = e("div"); b.type = "button"; b.innerHTML = html;
      i.style.width = `${Math.max(3, Math.min(1, ViXu.kiem / can) * 100)}%`; v.append(i);
      g.append(e("b", "", ten), v, e("span", "", chu || `${Math.min(ViXu.kiem, can)}/${can} xu`)); b.append(g); b.onclick = viec; return b;
    }
    function veLai() {
      const cu = h.scrollTop, dauTrang = e("div", "dauxu"), TAT = [...MEO, ...BO.flatMap(([, ds]) => ds), ...MAN], soCo = TAT.filter(([k1, ma]) => co(k1, ma)).length;
      dauTrang.append(e("h2", "", "Quầy xu"), e("span", "vixu", `${ViXu.con} xu`));
      const quaDs = Object.entries(QuaNho.DS).map(([id, q]) => qua(QuaNho.hinh(id), q.ten, q.can, () => di(() => QuaNho.mo(id, lai)), QuaNho.daGui(id) ? QuaNho.dong(id) : QuaNho.du(id) ? "Mở được rồi" : ""));
      const treoCanh = ManHinh.MON.canh, cat = Object.keys(treoCanh).some((ma) => ManHinh.dang("canh", ma)) ? [nut("Gỡ cảnh, về tường trơn", () => { ManHinh.bat("canh", ""); veLai(); }, "nhe")] : [];
      h.replaceChildren(dauTrang, e("p", "nho", `Mỗi tờ lịch được 1 xu, lâu lâu xé trúng tờ có quà. ${soCo ? `Bạn có ${soCo}/${TAT.length} món.` : "Món nào cũng thử trước được."}`),
        e("h2", "muc", "Cho mèo"), ke(MEO, 0), ...BO.flatMap(([ten, ds], i) => [e("h2", "muc", ten), ke(ds, 40 + i * 10)]), e("h2", "muc", "Cho lịch và màn hình"), ke(MAN, 20), ...cat,
        e("h2", "muc", "Quà theo xu đã kiếm"), e("p", "nho", "Đổi đồ ở trên không làm giảm số này."), ...quaDs, qua(YeuCau.hinh(), YeuCau.daMo ? YeuCau.dong : "Hộp quà", YeuCau.CAN, () => di(() => YeuCau.mo(lai)), YeuCau.daMo ? "Của bạn rồi" : YeuCau.du ? "Mở được rồi" : ""), day);
      h.scrollTop = cu;
    }
    day.append(nut("Về lịch", () => { cuon = 0; Phong.dong(); }));
    veLai(); h.scrollTop = cuon;
  }
  return { mo, MEO, BO, MAN, HINH };
})();
