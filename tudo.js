"use strict";
// Phòng thay đồ: chọn món nào mèo mặc ngay món đó, phối ngẫu nhiên, chụp ảnh khoe bạn.
const TuDo = (() => {
  const { $, e, nut } = Chung, hop = $("tudo"), lich = $("lich");
  const KHEN = ["Xinh chưa?", "Hợp ghê!", "Sang quá!", "Mê luôn~", "Chuẩn phú bà!"];
  // khung nhìn của ô chọn: phóng vào đúng chỗ món đồ
  const KHUNG = { long: "36 4 228 190", ao: "28 158 252 200", mu: "36 -44 228 190", kinh: "44 62 212 118", co: "76 130 148 122", khuyen: "176 20 92 82", sau: "-24 40 348 324", ban: "-36 -64 72 72", mat: "72 92 156 62" };
  let loai = "long", xong, mo = false, dem = 0, thu = null; // thu: món đang mặc thử, chưa đổi xu

  // món bụt ban thì phải nhận rồi mới có; áo của bụt thì không ai mặc được
  const coDo = ([ma, mon]) => !mon.an && (!mon.khoa || Chung.nho.doc("do-but", []).includes(ma));
  const chuaDoi = (k, [ma, mon]) => !!mon.gia && !ViXu.co(k, ma);
  const khen = () => KHEN[dem++ % KHEN.length];
  const danhMuc = () => VeMeo.LOAI.find((l) => l[0] === loai);

  function veKe(giuCuon) {
    const ke = hop.querySelector(".ke"), cu = ke.scrollTop, [k, , D] = danhMuc();
    ke.replaceChildren(...Object.entries(D).filter(coDo).map(([ma, mon], i) => {
      const o = e("button", "o"), c = { ...Meo.chon, [k]: ma };
      if (k !== "mu" && k !== "long") c.mu = "khong";
      if (k !== "sau") c.sau = "khong";
      if (k !== "ban") c.ban = "khong";
      if (k === "mat") c.kinh = "khong";
      if (k === "ao" || k === "sau") c.co = "khong";
      if (k === "long") Object.assign(c, { mu: "khong", kinh: "khong", khuyen: "khong" });
      o.type = "button";
      o.innerHTML = k === "nen" ? `<i style="background:linear-gradient(115deg,${mon.mau[0]} 48%,${mon.mau[1]} 48%)"></i>`
        : `<svg viewBox="${KHUNG[k]}" aria-hidden="true">${k === "ban" ? mon.ve?.() ?? "" : ["ao", "co", "sau"].includes(k) ? VeMeo.dung(c, `o${i}`, true, k === "ao") : VeMeo.dau(c, `o${i}`, true)}</svg>`;
      o.append(e("span", "", mon.ten));
      const gia = chuaDoi(k, [ma, mon]);
      if (gia) { o.append(e("b", "gia", `${mon.gia} xu`)); o.classList.add("khoa"); }
      o.setAttribute("aria-pressed", thu ? thu.k === k && thu.ma === ma : Meo.chon[k] === ma);
      o.onclick = () => {
        if (gia) macThu(k, ma, mon); else { thoiThu(); Meo.mac({ [k]: ma }, khen()); }
        for (const x of ke.children) x.setAttribute("aria-pressed", x === o);
      };
      return o;
    }));
    ke.scrollTop = giuCuon ? cu : 0;
  }
  // ---------- đổi xu: mặc thử trước, ưng rồi mới đổi ----------
  function veXu() { const x = hop.querySelector(".vixu"); if (x) x.textContent = `${ViXu.con} xu`; }
  function veDuoi() {
    const d = hop.querySelector(".khoe");
    if (!d) return;
    if (!thu) { d.replaceChildren(nut("Phối ngẫu nhiên", ngauNhien, "phoi"), nut("Chụp ảnh", () => Dai4.mo(chup))); return; }
    const { k, ma, mon } = thu, thieu = mon.gia - ViXu.con;
    const doi = nut(thieu > 0 ? `Còn thiếu ${thieu} xu` : `Đổi ${mon.gia} xu`, () => {
      if (!ViXu.doi(k, ma, mon.gia)) { doi.textContent = "Chưa đổi được, thử lại nha"; return; }
      thu = null; Meo.tam(null); Meo.mac({ [k]: ma }, "Của mèo rồi nha!"); Meo.thuong();
      veXu(); veDuoi(); veKe(true);
    });
    doi.disabled = thieu > 0;
    d.replaceChildren(nut("Thôi", () => { thoiThu(); veKe(true); }, "phoi"), doi);
  }
  function macThu(k, ma, mon) { thu = { k, ma, mon }; Meo.tam({ [k]: ma }); Meo.noi(mon.gia > ViXu.con ? "Mặc thử thôi nha" : "Đổi không nè?"); veDuoi(); }
  function thoiThu() { if (!thu) return; thu = null; Meo.tam(null); veDuoi(); }
  function chonLoai(k) {
    thoiThu();
    loai = k;
    for (const b of hop.querySelectorAll(".loai button")) {
      const co = b.dataset.k === k;
      b.setAttribute("aria-selected", co);
      if (co) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
    veKe();
  }
  function ngauNhien() {
    const moi = {};
    thoiThu();
    for (const [k, , D] of VeMeo.LOAI) {
      const ds = Object.entries(D).filter((x) => coDo(x) && !chuaDoi(k, x)).map(([m]) => m).filter((m) => m !== "khong");
      moi[k] = D.khong && (!ds.length || Math.random() < (k === "ao" ? .08 : .35)) ? "khong" : ds[Math.floor(Math.random() * ds.length)];
    }
    Meo.mac(moi, khen());
    veKe(true);
  }

  // ---------- ảnh khoe mèo ----------
  async function chup(b) {
    if (b.dang) return;
    const cu = b.textContent;
    b.dang = true;
    try { await Chung.gui(await Chung.tep(await Khoe.VE.meo(), "meo-phu-ba.png", "image/png")); }
    catch (loi) { if (loi.name !== "AbortError") { b.textContent = "Chưa chụp được, thử lại"; setTimeout(() => (b.textContent = cu), 2500); } }
    finally { b.dang = false; }
  }

  function dong() {
    thoiThu();
    mo = false;
    hop.hidden = true;
    hop.replaceChildren();
    document.body.classList.remove("thaydo");
    lich.classList.remove("tu");
    Meo.dung(false);
    xong();
  }
  return {
    get dangMo() { return mo; },
    mo(luc) {
      xong = luc; mo = true;
      const dau = e("div", "ten"), o = e("input"), tab = e("div", "loai"), duoi = e("div", "khoe");
      o.value = Meo.ten; o.maxLength = 16; o.placeholder = "Đặt tên cho mèo"; o.enterKeyHint = "done"; o.autocomplete = "off";
      o.setAttribute("aria-label", "Tên mèo");
      o.oninput = () => Meo.datTen(o.value);
      o.onkeydown = (ev) => { if (ev.key === "Enter") o.blur(); };
      dau.append(o, e("span", "vixu", `${ViXu.con} xu`), nut("Xong", dong));
      tab.setAttribute("role", "tablist");
      for (const [k, ten] of VeMeo.LOAI) { const b = nut(ten, () => chonLoai(k)); b.dataset.k = k; b.setAttribute("role", "tab"); tab.append(b); }
      hop.replaceChildren(dau, tab, e("div", "ke"), duoi);
      hop.hidden = false;
      document.body.classList.add("thaydo");
      lich.classList.add("tu");
      Meo.goi(false);
      Meo.dung(true);
      veDuoi();
      chonLoai(loai);
      scrollTo(0, 0);
    },
  };
})();
