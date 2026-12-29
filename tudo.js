"use strict";
// Phòng thay đồ: chọn món nào mèo mặc ngay món đó, phối ngẫu nhiên, chụp ảnh khoe bạn.
const TuDo = (() => {
  const $ = (id) => document.getElementById(id), hop = $("tudo"), lich = $("lich");
  const KHEN = ["Xinh chưa?", "Hợp ghê!", "Sang quá!", "Mê luôn~", "Chuẩn phú bà!"];
  // khung nhìn của ô chọn: phóng vào đúng chỗ món đồ
  const KHUNG = { long: "36 4 228 190", ao: "28 158 252 200", mu: "36 -44 228 190", kinh: "44 62 212 118", co: "76 130 148 122", khuyen: "176 20 92 82", mat: "72 92 156 62" };
  let loai = "long", xong, mo = false, dem = 0;

  const e = (the, lop, chu) => { const x = document.createElement(the); if (lop) x.className = lop; if (chu) x.textContent = chu; return x; };
  const nut = (chu, viec, lop) => { const b = e("button", lop, chu); b.type = "button"; b.onclick = viec; return b; };
  const khen = () => KHEN[dem++ % KHEN.length];
  const danhMuc = () => VeMeo.LOAI.find((l) => l[0] === loai);

  function veKe(giuCuon) {
    const ke = hop.querySelector(".ke"), cu = ke.scrollTop, [k, , D] = danhMuc();
    ke.replaceChildren(...Object.entries(D).map(([ma, mon], i) => {
      const o = e("button", "o"), c = { ...Meo.chon, [k]: ma };
      if (k !== "mu" && k !== "long") c.mu = "khong";
      if (k === "mat") c.kinh = "khong";
      if (k === "ao") c.co = "khong";
      if (k === "long") Object.assign(c, { mu: "khong", kinh: "khong", khuyen: "khong" });
      o.type = "button";
      o.innerHTML = k === "nen" ? `<i style="background:linear-gradient(115deg,${mon.mau[0]} 48%,${mon.mau[1]} 48%)"></i>`
        : `<svg viewBox="${KHUNG[k]}" aria-hidden="true">${k === "ao" || k === "co" ? VeMeo.dung(c, `o${i}`, true, k === "ao") : VeMeo.dau(c, `o${i}`, true)}</svg>`;
      o.append(e("span", "", mon.ten));
      o.setAttribute("aria-pressed", Meo.chon[k] === ma);
      o.onclick = () => { Meo.mac({ [k]: ma }, khen()); for (const x of ke.children) x.setAttribute("aria-pressed", x === o); };
      return o;
    }));
    ke.scrollTop = giuCuon ? cu : 0;
  }
  function chonLoai(k) {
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
    for (const [k, , D] of VeMeo.LOAI) {
      const ds = Object.keys(D).filter((m) => m !== "khong");
      moi[k] = D.khong && Math.random() < (k === "ao" ? .08 : .35) ? "khong" : ds[Math.floor(Math.random() * ds.length)];
    }
    Meo.mac(moi, khen());
    veKe(true);
  }

  // ---------- ảnh khoe mèo ----------
  async function chup(b) {
    const cu = b.textContent;
    if (b.dang) return;
    b.dang = true;
    try {
      const W = 1080, H = 1350, cv = e("canvas"), g = cv.getContext("2d"), mau = VeMeo.NEN[Meo.chon.nen].mau;
      cv.width = W; cv.height = H;
      g.fillStyle = mau[0]; g.fillRect(0, 0, W, H);
      g.fillStyle = mau[1];
      g.beginPath(); g.moveTo(330, 0); g.lineTo(610, 0); g.lineTo(370, H * .74); g.lineTo(90, H * .74); g.fill();
      g.beginPath(); g.moveTo(660, 0); g.lineTo(940, 0); g.lineTo(700, H * .74); g.lineTo(420, H * .74); g.fill();
      const anh = new Image(), [, , w, h] = VeMeo.KHUNG.dung.split(" ");
      anh.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VeMeo.KHUNG.dung}" width="${w * 2.7}" height="${h * 2.7}">${VeMeo.dung(Meo.chon, "a", true)}</svg>`);
      await anh.decode();
      const cao = 1030, rong = cao * w / h;
      g.drawImage(anh, (W - rong) / 2, 60, rong, cao);
      await document.fonts.load('800 92px "Baloo 2"', "Phú Bà ệ");
      g.textAlign = "center"; g.fillStyle = "#4A2A17";
      g.font = '800 92px "Baloo 2",sans-serif'; g.fillText(Meo.ten || "Mèo của tôi", W / 2, 1210, W - 120);
      g.font = '700 40px "Baloo 2",sans-serif'; g.fillText("Phú Bà 365", W / 2, 1282);
      const tep = new File([await new Promise((r) => cv.toBlob(r, "image/png"))], "meo-phu-ba.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [tep] })) await navigator.share({ files: [tep] });
      else { const a = e("a"); a.href = URL.createObjectURL(tep); a.download = tep.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
    } catch (loi) {
      if (loi.name !== "AbortError") { b.textContent = "Chưa chụp được, thử lại"; setTimeout(() => (b.textContent = cu), 2500); }
    } finally { b.dang = false; }
  }

  function dong() {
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
      dau.append(o, nut("Xong", dong));
      tab.setAttribute("role", "tablist");
      for (const [k, ten] of VeMeo.LOAI) { const b = nut(ten, () => chonLoai(k)); b.dataset.k = k; b.setAttribute("role", "tab"); tab.append(b); }
      const anh = nut("Chụp ảnh", () => Dai4.mo(chup));
      duoi.append(nut("Phối ngẫu nhiên", ngauNhien, "phoi"), anh);
      hop.replaceChildren(dau, tab, e("div", "ke"), duoi);
      hop.hidden = false;
      document.body.classList.add("thaydo");
      lich.classList.add("tu");
      Meo.goi(false);
      Meo.dung(true);
      chonLoai(loai);
      scrollTo(0, 0);
    },
  };
})();
