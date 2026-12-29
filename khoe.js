"use strict";
// Vẽ món vừa nhận thành một tấm hình rồi mở bảng chia sẻ, để gửi cho người tặng.
const Khoe = (() => {
  const { nut } = Phong, W = 1080, H = 1350, TRON = '"Baloo 2",sans-serif', CHU = '"Be Vietnam Pro",sans-serif';
  async function anh(noiDung, khung, rong) {
    const [, , w, h] = khung.split(" ").map(Number), a = new Image();
    a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${khung}" width="${rong}" height="${rong * h / w}"><style>.mat-mo,.mat-ngu{opacity:0}</style>${noiDung}</svg>`);
    await a.decode();
    return a;
  }
  // viết chữ xuống dòng, trả về vị trí dòng kế tiếp
  function viet(g, chu, x, y, rong, cao, toiDa = 6) {
    const dong = [""];
    for (const tu of chu.split(" ")) { const thu = `${dong.at(-1)} ${tu}`.trim(); if (g.measureText(thu).width > rong && dong.at(-1)) dong.push(tu); else dong[dong.length - 1] = thu; }
    dong.slice(0, toiDa).forEach((d, i) => g.fillText(d, x, y + i * cao));
    return y + Math.min(dong.length, toiDa) * cao;
  }
  async function nen() {
    const cv = document.createElement("canvas"), g = cv.getContext("2d"), mau = VeMeo.NEN[Meo.chon.nen].mau;
    cv.width = W; cv.height = H;
    g.fillStyle = mau[0]; g.fillRect(0, 0, W, H); g.fillStyle = mau[1];
    for (const x of [330, 660]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 280, 0); g.lineTo(x + 40, H * .74); g.lineTo(x - 240, H * .74); g.fill(); }
    await Promise.all([document.fonts.load(`800 60px ${TRON}`, "Phú Bà ệ"), document.fonts.load(`500 40px ${CHU}`, "Phú Bà ệ")]);
    g.textAlign = "center"; g.fillStyle = "#4A2A17";
    return [cv, g];
  }
  function chan(g) {
    const [y, m, d] = (Kho.ngay || "2027-02-06").split("-");
    g.fillStyle = "#4A2A17"; g.font = `700 36px ${TRON}`; g.fillText(`Phú Bà 365, ${d}/${m}/${y}`, W / 2, H - 46);
  }
  const the = (g, x, y, w, h, r, mau) => { g.fillStyle = mau; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  // mèo ló đầu sau thẻ, tay bám mép: vẽ đầu trước thẻ, vẽ tay sau thẻ
  const lo = async (g, mep, hinh) => g.drawImage(await anh(hinh(Meo.chon, "k"), "20 -46 260 262", 520), W / 2 - 260, mep - 436);
  // chữ canh giữa: thu hẹp bề ngang tới khi các dòng dài gần bằng nhau
  function deu(g, chu, rong, toiDa) { const n = soDong(chu, g.font, rong, toiDa); let r = rong; while (r > rong * .55 && soDong(chu, g.font, r - 16, toiDa) === n) r -= 16; return r; }
  const soDong = (chu, font, rong, toiDa) => { const g = document.createElement("canvas").getContext("2d"); g.font = font; return viet(g, chu, 0, 0, rong, 1, toiDa); };

  const VE = {
    async qua(x) {
      const [cv, g] = await nen();
      const a = await anh(`${VeMeo.dung(Meo.chon, "k")}<g transform="translate(78 206) scale(1.440)">${Qua.HINH[x.id]?.() ?? Qua.HINH.goi()}</g>`, VeMeo.KHUNG.dung, 760), cao = 148 + soDong(x.cau, `500 40px ${CHU}`, W - 250, 4) * 58, y0 = H - 120 - cao, ch = y0 - 60, r = ch * a.width / a.height;
      g.drawImage(a, (W - r) / 2, 36, r, ch);
      the(g, 70, y0, W - 140, cao, 44, "#fff");
      g.fillStyle = "#D23B4B"; g.font = `800 68px ${TRON}`; g.fillText(x.ten, W / 2, y0 + 92, W - 220);
      g.fillStyle = "#4A2A17"; g.font = `500 40px ${CHU}`; viet(g, x.cau, W / 2, y0 + 162, deu(g, x.cau, W - 250, 4), 58, 4);
      chan(g); return cv;
    },
    async phieu(x) {
      const [cv, g] = await nen();
      g.font = `800 74px ${TRON}`; g.fillText("Tôi đổi phiếu này nha!", W / 2, 130, W - 100);
      await lo(g, 590, VeMeo.dau);
      the(g, 70, 590, W - 140, 560, 50, "#FFCB45");
      g.strokeStyle = "#C27A12"; g.lineWidth = 7; g.setLineDash([22, 16]); g.beginPath(); g.roundRect(108, 628, W - 216, 484, 32); g.stroke(); g.setLineDash([]);
      await lo(g, 590, VeMeo.haiTay);
      g.fillStyle = "#8A4B10"; g.font = `700 40px ${TRON}`; g.fillText("Phiếu đổi quà", W / 2, 730);
      g.fillStyle = "#4A2A17"; g.font = `800 72px ${TRON}`; viet(g, x.chu, W / 2, 940 - (soDong(x.chu, g.font, W - 300, 4) - 1) * 44, deu(g, x.chu, W - 300, 4), 88, 4);
      chan(g); return cv;
    },
    async que(l) {
      const [cv, g] = await nen();
      await lo(g, 520, VeMeo.dau);
      the(g, 70, 520, W - 140, 660, 44, "#C92F3E");
      g.strokeStyle = "#FFCB45"; g.lineWidth = 7; g.beginPath(); g.roundRect(94, 544, W - 188, 612, 30); g.stroke();
      await lo(g, 520, VeMeo.haiTay);
      g.fillStyle = "#FFD98A"; g.font = `700 42px ${TRON}`; g.fillText(`Quẻ số ${l.so}`, W / 2, 640);
      g.fillStyle = "#FFCB45"; g.font = `800 84px ${TRON}`; g.fillText(l.bac, W / 2, 734, W - 260);
      g.fillStyle = "#FFF3E0"; g.font = `500 44px ${CHU}`; let y = viet(g, l.cau, W / 2, 816, deu(g, l.cau, W - 280, 3), 62, 3) + 2;
      g.fillStyle = "#E4656F"; g.fillRect(150, y, W - 300, 4); y += 76;
      g.textAlign = "left";
      for (const [k, v] of [["Nên", l.nen], ["Kỵ", l.ky]]) { g.fillStyle = "#FFCB45"; g.font = `800 44px ${TRON}`; g.fillText(k, 150, y); g.fillStyle = "#FFF3E0"; g.font = `500 40px ${CHU}`; y = viet(g, v, 270, y, W - 430, 56, 2) + 22; }
      g.textAlign = "center"; chan(g); return cv;
    },
  };
  // Vẽ sẵn ngay khi nút hiện ra: iPhone chỉ cho mở bảng chia sẻ liền sau cú chạm
  function nutGui(chu, loai, mon, lop) {
    let tep = null;
    const ve = () => VE[loai](mon).then((cv) => new Promise((r) => cv.toBlob(r, "image/jpeg", .92))).then((b) => (tep = new File([b], "phu-ba-365.jpg", { type: "image/jpeg" })));
    let cho = ve().catch(() => null);
    const b = nut(chu, async () => {
      if (!tep) { b.disabled = true; await cho; if (!tep) cho = ve().catch(() => null); await cho; b.disabled = false; }
      try {
        if (!tep) throw new Error("ve");
        if (navigator.canShare?.({ files: [tep] })) await navigator.share({ files: [tep] });
        else { const a = document.createElement("a"); a.href = URL.createObjectURL(tep); a.download = tep.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      } catch (loi) { if (loi.name !== "AbortError") { b.textContent = "Chưa gửi được, chạm lại nha"; setTimeout(() => (b.textContent = chu), 2500); } }
    }, lop);
    return b;
  }
  return { nut: nutGui, VE };
})();
