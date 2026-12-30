"use strict";
// Đồ nghề dùng chung cho mọi màn: tạo phần tử, nhớ trên máy, vẽ SVG thành ảnh, gửi ảnh đi.
const Chung = (() => {
  const $ = (id) => document.getElementById(id);
  function e(ten, lop, chu) {
    const x = document.createElement(ten);
    if (lop) x.className = lop;
    if (chu != null) x.textContent = chu;
    return x;
  }
  function nut(chu, viec, lop) {
    const b = e("button", lop, chu);
    b.type = "button";
    b.onclick = viec;
    return b;
  }
  // localStorage có thể bị chặn ở chế độ riêng tư: khi đó app vẫn chạy, chỉ là không nhớ
  const nho = {
    lay(k) { try { return localStorage.getItem(k); } catch { return null; } },
    ghi(k, v) { try { localStorage.setItem(k, v); } catch { /* chế độ riêng tư */ } },
    xoa(k) { try { localStorage.removeItem(k); } catch { /* chế độ riêng tư */ } },
    doc(k, macDinh) { try { return JSON.parse(nho.lay(k)) ?? macDinh; } catch { return macDinh; } },
  };
  // khung = viewBox, rong = bề ngang tính bằng điểm ảnh. Phông chữ của trang không vào được ảnh này.
  async function anhSvg(khung, hinh, rong, css = "") {
    const [, , w, h] = khung.split(" ").map(Number), a = new Image();
    a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${khung}" width="${rong}" height="${rong * h / w}"><style>${css}</style>${hinh}</svg>`);
    await a.decode();
    return a;
  }
  const tep = async (cv, ten, loai = "image/jpeg") => new File([await new Promise((r) => cv.toBlob(r, loai, .92))], ten, { type: loai });
  // mở bảng chia sẻ của máy; máy không có thì tải tệp về
  async function gui(tep) {
    if (navigator.canShare?.({ files: [tep] })) return navigator.share({ files: [tep] });
    const a = e("a"), url = URL.createObjectURL(tep);
    a.href = url; a.download = tep.name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  // tải thêm một màn khi cần tới, để lúc mở app khỏi phải đọc hết
  const daTai = {};
  const tai = (...ds) => Promise.all(ds.map((ten) => daTai[ten] ??= new Promise((r, loi) => {
    const css = ten.endsWith(".css"), x = e(css ? "link" : "script");
    if (css) { x.rel = "stylesheet"; x.href = ten; } else x.src = ten;
    x.onload = () => r(); x.onerror = () => { delete daTai[ten]; x.remove(); loi(new Error(ten)); };
    document.head.append(x);
  })));
  return { $, e, nut, nho, anhSvg, tep, gui, tai };
})();
