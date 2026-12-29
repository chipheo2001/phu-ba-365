"use strict";
// Phiếu cào: cào lớp bạc bằng ngón tay, ra phiếu đổi quà thật.
const Phieu = (() => {
  const { e, nut } = Phong;
  function mo(x, xong, daCao = false) {
    const h = Phong.mo("cao", "Phiếu cào", xong), ve = e("div", "ve"), trong = e("div", "trong");
    trong.append(e("span", "", "Phiếu đổi quà"), e("strong", "", x.chu), e("span", "", "Phú Bà 365"));
    ve.append(trong);
    const tua = e("h2", "", daCao ? "Phiếu của bạn" : "Có phiếu cào nè"), phu = e("p", "", daCao ? "Gửi phiếu cho người tặng để đổi." : "Lấy ngón tay cào lớp bạc đi.");
    h.append(tua, ve, phu);
    const lo = () => {
      Kho.danh("phieu", x);
      tua.textContent = "Trúng rồi!"; phu.textContent = "Gửi phiếu cho người tặng để đổi. Chưa đổi liền thì phiếu nằm trong hộp thư.";
    };
    const gui = nut("Gửi phiếu để đổi", async () => {
      const text = `Tôi đổi phiếu này nha: ${x.chu}`;
      try {
        if (navigator.share) await navigator.share({ text });
        else { await navigator.clipboard.writeText(text); gui.textContent = "Đã sao chép, dán gửi đi nha"; }
      } catch { /* tự đóng bảng chia sẻ */ }
    });
    const cat = nut(daCao ? "Quay lại" : "Để dành", () => (daCao ? xong() : Phong.dong()), "nhe");
    if (daCao) { h.append(gui, cat); return; }

    const cv = e("canvas"); ve.append(cv);
    const r = ve.getBoundingClientRect(), W = (cv.width = Math.round(r.width)), H = (cv.height = Math.round(r.height)), g = cv.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#C9CED6"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#D9DDE3"; for (let i = -H; i < W; i += 26) { g.beginPath(); g.moveTo(i, H); g.lineTo(i + H, 0); g.lineTo(i + H + 11, 0); g.lineTo(i + 11, H); g.fill(); }
    g.fillStyle = "#8E96A3"; g.textAlign = "center"; g.font = '800 26px "Baloo 2",sans-serif'; g.fillText("Cào ở đây", W / 2, H / 2 + 9);
    g.globalCompositeOperation = "destination-out"; g.lineCap = g.lineJoin = "round"; g.lineWidth = 42;
    let truoc = null, het = false;
    const cho = (ev) => { const q = cv.getBoundingClientRect(); return [(ev.clientX - q.left) * W / q.width, (ev.clientY - q.top) * H / q.height]; };
    const lauHet = () => { if (het) return; het = true; cv.classList.add("bay-di"); h.classList.add("vui"); Phong.phaoGiay(h, 40); lo(); ho.remove(); h.append(gui, cat); };
    const dem = () => { const a = g.getImageData(0, 0, W, H).data; let n = 0, tong = 0; for (let i = 3; i < a.length; i += 4 * 37) { tong++; if (a[i] < 90) n++; } return n / tong; };
    cv.onpointerdown = (ev) => { ev.preventDefault(); try { cv.setPointerCapture(ev.pointerId); } catch { /* kệ */ } truoc = cho(ev); g.beginPath(); g.arc(...truoc, 21, 0, 7); g.fill(); };
    cv.onpointermove = (ev) => { if (!truoc) return; const q = cho(ev); g.beginPath(); g.moveTo(...truoc); g.lineTo(...q); g.stroke(); truoc = q; };
    cv.onpointerup = cv.onpointercancel = () => { truoc = null; if (dem() > .42) lauHet(); };
    const ho = nut("Nhờ mèo cào giùm", lauHet, "nhe");
    h.append(ho);
  }
  const VE = '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-10 50 50)"><path d="M8 30h84v13a8 8 0 0 0 0 15v13H8V58a8 8 0 0 0 0-15z" fill="#FFCB45"/><path d="M30 34v34" stroke="#C27A12" stroke-width="3" stroke-dasharray="4 5"/><path d="M61 64C48 55 47 43 54.500 43Q59.500 43 61 48Q62.500 43 67.500 43C75 43 74 55 61 64Z" fill="#E8425A"/></g></svg>';
  return { mo, VE };
})();
