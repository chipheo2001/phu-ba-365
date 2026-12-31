"use strict";
// Phòng thay đồ: chọn món nào mèo mặc ngay món đó, phối ngẫu nhiên, chụp ảnh khoe bạn.
const TuDo = (() => {
  const { $, e, nut } = Chung, hop = $("tudo"), lich = $("lich");
  const KHEN = ["Xinh chưa?", "Hợp ghê!", "Sang quá!", "Mê luôn~", "Chuẩn phú bà!"];
  // khung nhìn của ô chọn: phóng vào đúng chỗ món đồ
  const KHUNG = { long: "36 4 228 190", ao: "28 158 252 200", mu: "36 -44 228 190", kinh: "44 62 212 118", co: "76 130 148 122", khuyen: "176 20 92 82", vo: "44 226 212 134", duoi: "176 176 116 98", sau: "-24 40 348 324", ban: "-36 -70 72 78", mat: "72 92 156 62" };
  let loai = "long", xong, quay, mo = false, dem = 0, thu = null; // thu: món đang mặc thử, chưa đổi xu

  // món bụt ban, bạn nhỏ tới khi xé lịch thì phải nhận rồi mới có; áo của bụt thì không ai mặc được
  const coDo = ([ma, mon]) => !mon.an && (!mon.xe || ViXu.co("ban", ma)) && (!mon.khoa || Chung.nho.doc("do-but", []).includes(ma));
  const chuaDoi = (k, [ma, mon]) => !!mon.gia && !ViXu.co(k, ma);
  const khen = () => KHEN[dem++ % KHEN.length];
  const danhMuc = () => VeMeo.LOAI.find((l) => l[0] === loai);

  // mặc áo theo bộ: món đi kèm của bộ cũ thì cởi ra, chỗ nào đang trống thì đeo món đi kèm của bộ mới
  function macBo(k, ma, noi) {
    const moi = { [k]: ma };
    if (k === "ao") {
      const D = VeMeo.LOAI.find((l) => l[0] === "ao")[2], cu = Meo.chon;
      for (const [o, m] of Object.entries(D[cu.ao].bo || {})) if (cu[o] === m) moi[o] = "khong";
      for (const [o, m] of Object.entries(D[ma].bo || {})) if ((moi[o] ?? cu[o]) === "khong") moi[o] = m;
    }
    Meo.mac(moi, noi);
  }
  // hình một món trên con mèo đang có, dùng cho kệ đồ và quầy xu. ca = vẽ mèo mặc đủ cả bộ; "gan" = lại gần, cho miếng dán nhỏ
  function hinh(k, ma, p, ca) {
    const c = { ...Meo.chon, [k]: ma }, mon = VeMeo.LOAI.find((l) => l[0] === k)[2][ma];
    if (ca && mon.bo) return `<svg viewBox="${ca === "gan" ? "24 -36 252 300" : "-34 -34 368 392"}" aria-hidden="true">${VeMeo.dung({ ...VeMeo.MAC_DINH, long: c.long, mat: c.mat, khuyen: "khong", [k]: ma, ...mon.bo }, p, true)}</svg>`;
    if (k === "nen") return `<i style="background:linear-gradient(115deg,${mon.mau[0]} 48%,${mon.mau[1]} 48%)"></i>`;
    if (k !== "mu" && k !== "long") c.mu = "khong";
    if (k !== "sau") c.sau = "khong";
    if (k !== "ban") c.ban = "khong";
    if (k === "mat" || k === "mu") c.kinh = k === "mat" || c.kinh === "bitmat" ? "khong" : c.kinh;
    if (["ao", "sau", "vo", "duoi"].includes(k)) c.co = "khong";
    if (k === "long") Object.assign(c, { mu: "khong", kinh: "khong", khuyen: "khong" });
    const than = ["ao", "co", "sau", "vo", "duoi"].includes(k);
    const mot = k === "ban" && !mon.ve; // đi một mình: vẽ chính con mèo, để ô khỏi trống
    return `<svg viewBox="${KHUNG[mot ? "long" : k]}" aria-hidden="true">${k === "ban" && !mot ? mon.ve() : than ? VeMeo.dung(c, p, true, ["ao", "vo", "duoi"].includes(k)) : VeMeo.dau(c, p, true)}</svg>`;
  }
  function veKe(giuCuon) {
    const ke = hop.querySelector(".ke"), cu = ke.scrollTop, [k, , D] = danhMuc();
    ke.replaceChildren(...Object.entries(D).filter(coDo).map(([ma, mon], i) => {
      const o = e("button", "o");
      o.type = "button"; o.innerHTML = hinh(k, ma, `o${i}`);
      o.append(e("span", "", mon.ten));
      const gia = chuaDoi(k, [ma, mon]);
      if (gia) { o.append(e("b", "gia", `${mon.bo || mon.theo ? "Bộ " : ""}${mon.gia} xu`)); o.classList.add("khoa"); }
      o.setAttribute("aria-pressed", thu ? (thu.k === k && thu.ma === ma) || thu.mon.bo?.[k] === ma : Meo.chon[k] === ma);
      o.onclick = () => {
        if (gia) macThu(k, ma, mon); else { thoiThu(); macBo(k, ma, khen()); }
        for (const x of ke.children) x.setAttribute("aria-pressed", x === o);
      };
      return o;
    }));
    if (k === "ban" && QuaXe.conBan()) { const o = e("div", "o conban"); o.append(e("b", "", "?"), e("span", "", `Còn ${QuaXe.conBan()} bạn, xé lịch là gặp`)); ke.append(o); }
    ke.scrollTop = giuCuon ? cu : 0;
  }
  // ---------- đổi xu: mặc thử trước, ưng rồi mới đổi ----------
  function veXu() { const x = hop.querySelector(".vixu"); if (x) x.textContent = `${ViXu.con} xu`; }
  function veDuoi() {
    const d = hop.querySelector(".khoe");
    if (!d) return;
    if (!thu) { d.replaceChildren(nut("Phối ngẫu nhiên", ngauNhien, "phoi"), nut("Chụp ảnh", () => Dai4.mo(chup))); return; }
    const { k, ma, mon } = thu, thieu = mon.gia - ViXu.con;
    const doi = nut(thieu > 0 ? `Còn thiếu ${thieu} xu` : `Đổi ${mon.gia} xu${mon.bo ? " cả bộ" : ""}`, () => {
      if (!ViXu.doi(k, ma, mon.gia)) { doi.textContent = "Chưa đổi được, thử lại nha"; return; }
      thu = null; Meo.tam(null); Meo.mac({ [k]: ma, ...mon.bo }, "Của mèo rồi nha!"); Meo.thuong();
      veXu(); veDuoi(); veKe(true);
    });
    doi.disabled = thieu > 0;
    d.replaceChildren(nut("Thôi", () => { thoiThu(); veKe(true); }, "phoi"), doi);
  }
  function macThu(k, ma, mon) { if (mon.theo) { [k, ma] = mon.theo.split("/"); mon = VeMeo.LOAI.find((l) => l[0] === k)[2][ma]; } thu = { k, ma, mon }; Meo.tam({ [k]: ma, ...mon.bo }); Meo.noi(mon.gia > ViXu.con ? "Mặc thử thôi nha" : "Đổi không nè?"); veDuoi(); }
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

  // im = đóng để sang quầy xu, chưa về lịch
  function dong(im) {
    thoiThu();
    mo = false;
    hop.hidden = true;
    hop.replaceChildren();
    document.body.classList.remove("thaydo");
    lich.classList.remove("tu");
    Meo.dung(false);
    if (im !== true) xong();
  }
  return {
    hinh, macBo,
    get dangMo() { return mo; },
    // san: { quay } cách sang quầy xu, { k, ma } mở sẵn đúng món vừa chọn ở quầy
    mo(luc, san = {}) {
      xong = luc; quay = san.quay; mo = true;
      const dau = e("div", "ten"), o = e("input"), tab = e("div", "loai"), duoi = e("div", "khoe");
      o.value = Meo.ten; o.maxLength = 16; o.placeholder = "Đặt tên cho mèo"; o.enterKeyHint = "done"; o.autocomplete = "off";
      o.setAttribute("aria-label", "Tên mèo");
      o.oninput = () => Meo.datTen(o.value);
      o.onkeydown = (ev) => { if (ev.key === "Enter") o.blur(); };
      const vi = nut(`${ViXu.con} xu`, () => { if (quay) { dong(true); quay(); } }, "vixu"); vi.setAttribute("aria-label", `Bạn có ${ViXu.con} xu, mở quầy xu`);
      dau.append(o, vi, nut("Xong", dong));
      tab.setAttribute("role", "tablist");
      for (const [k, ten] of VeMeo.LOAI) { const b = nut(ten, () => chonLoai(k)); b.dataset.k = k; b.setAttribute("role", "tab"); tab.append(b); }
      hop.replaceChildren(dau, tab, e("div", "ke"), duoi);
      hop.hidden = false;
      document.body.classList.add("thaydo");
      lich.classList.add("tu");
      Meo.goi(false);
      Meo.dung(true);
      veDuoi();
      chonLoai(san.k || loai);
      if (san.ma) { const mon = danhMuc()[2][san.ma]; if (chuaDoi(san.k, [san.ma, mon])) macThu(san.k, san.ma, mon); else macBo(san.k, san.ma, khen()); veKe(); hop.querySelector('.ke [aria-pressed="true"]')?.scrollIntoView({ block: "nearest" }); }
      scrollTo(0, 0);
    },
  };
})();
