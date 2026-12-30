"use strict";
// Ảnh kèm thư gửi Bụt: chọn, thu nhỏ, xem, gỡ. Vẽ lại thành JPEG nên vị trí chụp trong ảnh gốc không đi theo.
const AnhBut = (() => {
  const { e, nut, nho } = Chung, VUA = 400000, kho = new Map(); // ảnh đã lấy về chỉ nằm trong bộ nhớ, tắt app là hết
  const nguon = (du) => `data:image/jpeg;base64,${du}`;
  async function gon(tep) {
    const a = new Image(), u = URL.createObjectURL(tep);
    a.src = u;
    try {
      await a.decode();
      const cv = e("canvas"), w = a.naturalWidth, h = a.naturalHeight;
      let du = "";
      for (const [canh, dep] of [[1280, .8], [1280, .65], [1000, .6], [800, .5]]) {
        const tl = Math.min(1, canh / Math.max(w, h)), g = cv.getContext("2d");
        cv.width = Math.max(1, Math.round(w * tl)); cv.height = Math.max(1, Math.round(h * tl));
        g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(a, 0, 0, cv.width, cv.height);
        du = cv.toDataURL("image/jpeg", dep).split(",")[1];
        if (du.length <= VUA) break;
      }
      cv.width = cv.height = 0; // trả bộ nhớ liền, iPhone giữ canvas rất lâu
      return du;
    } finally { URL.revokeObjectURL(u); }
  }

  // Khung viết có chỗ kèm ảnh. khoa: ảnh đang chờ gửi là của lá nào, để gửi hụt hay tắt app thì ảnh vẫn còn.
  function khung(khoa, o, bao, doi) {
    const cu = nho.doc("but-anh", {}), v = e("div", "oviet"), hang = e("div", "kemanh"), chon = e("input");
    let du = cu.khoa === khoa ? cu.du : "";
    chon.type = "file"; chon.accept = "image/*"; chon.hidden = true;
    const dat = (moi) => { du = moi; du ? nho.ghi("but-anh", JSON.stringify({ khoa, du })) : nho.xoa("but-anh"); ve(); doi(); };
    const them = nut("Kèm một ảnh", () => chon.click(), "nhe"), bo = nut("Bỏ ảnh", () => dat(""), "nhe"), hinh = e("img");
    hinh.alt = "Ảnh kèm theo thư";
    const ve = () => { if (du) hinh.src = nguon(du); hang.replaceChildren(...(du ? [hinh, bo] : [them])); };
    chon.onchange = async () => {
      const tep = chon.files[0]; chon.value = "";
      if (!tep) return;
      them.disabled = true; them.textContent = "Đang thu nhỏ…"; bao.textContent = "";
      try { const moi = await gon(tep); if (v.isConnected) dat(moi); } catch { bao.textContent = "Ảnh này không đọc được, chọn ảnh khác nha."; }
      them.disabled = false; them.textContent = "Kèm một ảnh";
    };
    ve(); v.append(o, hang, chon);
    return { v, get du() { return du; }, xong(id) { if (du) kho.set(id, du); nho.xoa("but-anh"); } };
  }

  function phongTo(du, luu) {
    const cu = document.activeElement, m = e("div", "phongto"), hinh = e("img"), hang = e("div"), dong = nut("Đóng", () => { m.remove(); cu?.focus?.(); }, "nhe");
    hinh.src = nguon(du); hinh.alt = "Ảnh trong thư";
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Ảnh trong thư");
    m.onclick = (ev) => { if (ev.target === m || ev.target === hinh) dong.click(); };
    m.onkeydown = (ev) => { if (ev.key === "Escape") dong.click(); };
    if (luu) hang.append(nut("Lưu ảnh", () => Chung.gui(new File([Uint8Array.from(atob(du), (c) => c.charCodeAt(0))], "anh-thu-but.jpg", { type: "image/jpeg" })).catch(() => {}), "nhe"));
    hang.append(dong); m.append(hinh, hang); document.body.append(m); dong.focus();
  }
  // Ảnh trong một lá thư. go: thư của chính mình thì gỡ được.
  function xem(goi, x, { go, luu } = {}) {
    const v = e("div", "anhthu");
    async function tai() {
      v.replaceChildren(e("p", "nho", "Đang lấy ảnh…"));
      const kq = kho.has(x.id) ? { ma: 200, anh: kho.get(x.id) } : await goi("/but/anh", { id: x.id });
      if (kq.ma === 404) { x.anh = 0; v.replaceChildren(e("p", "nho", "Ảnh đã được gỡ.")); return; }
      if (kq.ma !== 200) { v.replaceChildren(nut("Chưa lấy được ảnh. Thử lại", tai, "nhe")); return; }
      kho.set(x.id, kq.anh);
      const hinh = e("img"), mo = nut("", () => phongTo(kq.anh, luu), "xemanh");
      hinh.src = nguon(kq.anh); hinh.alt = "Ảnh trong thư, bấm để phóng to"; mo.append(hinh); v.replaceChildren(mo);
      if (go) v.append(nutGo());
    }
    function nutGo() {
      let chac = false;
      const b = nut("Gỡ ảnh", async () => {
        if (!chac) { chac = true; b.textContent = "Gỡ luôn? Bấm lần nữa"; setTimeout(() => { chac = false; if (!b.disabled) b.textContent = "Gỡ ảnh"; }, 4000); return; }
        b.disabled = true; b.textContent = "Đang gỡ…";
        const kq = await goi("/but/go", { id: x.id });
        if (kq.ma === 200 || kq.ma === 404) { kho.delete(x.id); x.anh = 0; v.replaceChildren(e("p", "nho", "Ảnh đã được gỡ.")); return; }
        b.disabled = false; chac = false; b.textContent = "Chưa gỡ được. Thử lại";
      }, "nhe");
      return b;
    }
    tai();
    return v;
  }
  return { khung, xem };
})();
