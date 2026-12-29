"use strict";
// Chụp dải 4 ảnh với mèo. Ảnh xử lý ngay trên máy, không gửi đi đâu.
const Dai4 = (() => {
  const { e, nut } = Phong, W = 720, RONG = 640, CAO = 480, LE = 40, HO = 26, CHAN = 176;
  // chỗ mèo ló ra ở từng khung: vẻ mặt, vị trí (theo khung 640x480), cỡ, nghiêng
  const DANG = [
    { mat: "", x: 386, y: 176, r: 270, g: 0 }, { mat: "cuoi", x: -26, y: 196, r: 260, g: 8 },
    { mat: "ngu", x: 400, y: 214, r: 260, g: -9 }, { mat: "cuoi", x: 180, y: 262, r: 290, g: 0 }];
  let luong = null;
  const CO = { "": "", cuoi: ".mat-cuoi,.mieng-ha{opacity:1}.mat-mo{opacity:0}", ngu: ".mat-ngu{opacity:1}.mat-mo{opacity:0}" };
  const [, , kw, kh] = VeMeo.KHUNG.dung.split(" ").map(Number);
  const svg = (mat, ma) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VeMeo.KHUNG.dung}" width="${kw * 2}" height="${kh * 2}"><style>.mat-cuoi,.mat-ngu,.mieng-ha{opacity:0}${CO[mat]}</style>${VeMeo.dung(Meo.chon, ma)}</svg>`;
  async function anhMeo(mat) { const a = new Image(); a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(mat, "k")); await a.decode(); return a; }
  const tat = () => { luong?.getTracks().forEach((t) => t.stop()); luong = null; };
  const nghi = (ms) => new Promise((r) => setTimeout(r, ms));

  // cắt giữa cho vừa khung 4:3; camera trước thì lật như soi gương
  function cat(nguon, w, h, lat) {
    const cv = e("canvas"), g = cv.getContext("2d"), tl = Math.max(RONG / w, CAO / h);
    cv.width = RONG; cv.height = CAO;
    if (lat) { g.translate(RONG, 0); g.scale(-1, 1); }
    g.drawImage(nguon, (RONG - w * tl) / 2, (CAO - h * tl) / 2, w * tl, h * tl);
    return cv;
  }
  async function ghep(tam) {
    const cv = e("canvas"), g = cv.getContext("2d"), mau = VeMeo.NEN[Meo.chon.nen].mau;
    cv.width = W; cv.height = LE + 4 * CAO + 3 * HO + CHAN;
    g.fillStyle = mau[0]; g.fillRect(0, 0, W, cv.height);
    for (let i = 0; i < 4; i++) {
      const y = LE + i * (CAO + HO), d = DANG[i], a = await anhMeo(d.mat);
      g.save(); g.beginPath(); g.roundRect(LE, y, RONG, CAO, 26); g.clip();
      g.drawImage(tam[i], LE, y);
      g.translate(LE + d.x + d.r / 2, y + d.y + d.r * kh / kw); g.rotate(d.g * Math.PI / 180);
      g.drawImage(a, -d.r / 2, -d.r * kh / kw, d.r, d.r * kh / kw);
      g.restore();
    }
    await document.fonts.load('800 60px "Baloo 2"', "Phú Bà ệ");
    const n = new Date(), y = cv.height - CHAN;
    g.textAlign = "center"; g.fillStyle = "#4A2A17";
    g.font = '800 62px "Baloo 2",sans-serif'; g.fillText(Meo.ten ? `Tôi và ${Meo.ten}` : "Phú Bà 365", W / 2, y + 88, W - 80);
    g.font = '700 32px "Baloo 2",sans-serif'; g.fillText(`${String(n.getDate()).padStart(2, "0")}.${String(n.getMonth() + 1).padStart(2, "0")}.${n.getFullYear()}`, W / 2, y + 136);
    return cv;
  }
  async function xong(h, tam) {
    tat();
    h.replaceChildren(e("p", "", "Đợi mèo rửa ảnh…"));
    const cv = await ghep(tam), blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", .92)), tep = new File([blob], "phu-ba-va-meo.jpg", { type: "image/jpeg" });
    const dai = e("img", "dai"); dai.src = cv.toDataURL("image/jpeg", .85); dai.alt = "Dải bốn ảnh chụp với mèo";
    const luu = nut("Lưu hoặc gửi ảnh", async () => {
      try {
        if (navigator.canShare?.({ files: [tep] })) await navigator.share({ files: [tep] });
        else { const a = e("a"); a.href = URL.createObjectURL(tep); a.download = tep.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      } catch { /* tự đóng bảng chia sẻ */ }
    });
    const hang = e("div", "hai"); hang.append(nut("Chụp lại", () => batDau(h)), nut("Xong", Phong.dong));
    h.replaceChildren(dai, luu, hang);
    h.scrollTo(0, 0);
  }
  function chonAnh(h, loi) { // không mở được camera: chọn 4 ảnh có sẵn
    const o = e("input"); o.type = "file"; o.accept = "image/*"; o.multiple = true; o.hidden = true;
    const phu = e("p", "", loi);
    o.onchange = async () => {
      const ds = [...o.files].slice(0, 4); if (!ds.length) return;
      try {
        const tam = await Promise.all(ds.map(async (f) => { const a = new Image(), u = URL.createObjectURL(f); a.src = u; await a.decode(); const c = cat(a, a.naturalWidth, a.naturalHeight); URL.revokeObjectURL(u); return c; }));
        while (tam.length < 4) tam.push(tam[tam.length % ds.length]);
        await xong(h, tam);
      } catch { phu.textContent = "Có ảnh không đọc được, chọn ảnh khác nha."; }
    };
    h.replaceChildren(e("h2", "", "Chụp dải với mèo"), phu, nut("Chọn 4 ảnh", () => o.click()), o, nut("Thôi", Phong.dong, "nhe"));
  }
  async function batDau(h) {
    h.replaceChildren(e("p", "", "Đang mở camera…"));
    try {
      luong = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    } catch (loi) {
      return chonAnh(h, loi?.name === "NotAllowedError" ? "Camera đang bị chặn. Bật lại trong Cài đặt, hoặc chọn 4 ảnh có sẵn, mèo sẽ chen vô từng tấm." : "Chọn 4 ảnh có sẵn, mèo sẽ chen vô từng tấm.");
    }
    if (!h.isConnected) return tat();
    const v = e("video"), khung = e("div", "ngam"), con = e("div", "vach"), dem = e("div", "dem3"), cho = e("div", "meo4"), phu = e("p", "", "Bốn tấm liên tiếp, mỗi tấm đếm ngược ba giây.");
    v.muted = true; v.playsInline = true; v.autoplay = true; v.setAttribute("playsinline", ""); v.srcObject = luong;
    const ve = (i) => { const d = DANG[i]; cho.innerHTML = svg(d.mat, `v${i}`).replace(/<style>.*?<\/style>/, ""); cho.className = `meo4 ${d.mat}`; cho.style.cssText = `left:${d.x / RONG * 100}%;top:${d.y / CAO * 100}%;width:${d.r / RONG * 100}%;transform:rotate(${d.g}deg)`; };
    ve(0); for (let i = 0; i < 4; i++) con.append(e("i"));
    khung.append(v, cho, dem);
    const bam = nut("Bắt đầu chụp", async () => {
      bam.hidden = true; thoi.hidden = true;
      const tam = [];
      for (let i = 0; i < 4; i++) {
        ve(i); phu.textContent = `Tấm ${i + 1}/4`;
        for (const s of [3, 2, 1]) { dem.textContent = s; await nghi(800); if (!h.isConnected || !luong) return; }
        dem.textContent = "";
        tam.push(cat(v, v.videoWidth, v.videoHeight, true));
        con.children[i].className = "co"; khung.classList.remove("nhay"); khung.getBoundingClientRect(); khung.classList.add("nhay");
        await nghi(500);
      }
      try { await xong(h, tam); } catch { chonAnh(h, "Chưa ghép được ảnh. Thử lại, hoặc chọn 4 ảnh có sẵn."); }
    }), thoi = nut("Thôi", Phong.dong, "nhe");
    h.replaceChildren(khung, con, phu, bam, thoi);
  }
  function mo(chup) { // bảng chọn kiểu ảnh
    const h = Phong.mo("dai4", "Chụp ảnh", tat), hang = e("div", "luoi"), mot = e("button", "la"), hai = e("button", "la");
    mot.type = hai.type = "button";
    mot.innerHTML = svg("", "m1").replace(/<style>.*?<\/style>/, ""); mot.append(e("span", "", "Mình mèo thôi"));
    hai.innerHTML = `<div class="mau4">${"<i></i>".repeat(4)}</div>`; hai.append(e("span", "", "Dải 4 ảnh, tôi với mèo"));
    mot.onclick = () => chup(mot.querySelector("span")); hai.onclick = () => batDau(h);
    hang.append(mot, hai);
    h.append(e("h2", "", "Chụp kiểu nào?"), hang, e("p", "nho", "Ảnh chỉ nằm trong máy bạn."), nut("Quay lại", Phong.dong, "nhe"));
  }
  return { mo };
})();
