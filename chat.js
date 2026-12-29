"use strict";
// Tám với mèo: câu trả lời do AI viết, đi qua máy gửi. App không lưu lại; Google xử lý câu chat theo điều khoản của họ.
const Chat = (() => {
  const { e, nut } = Phong;
  const MO = ["Ngồi đi, mèo nghe nè.", "Hôm nay sao rồi?", "Có chuyện gì kể mèo nghe coi."];
  const LOI = { 429: "Hôm nay nói nhiều quá, mèo khan tiếng rồi. Mai tám tiếp nha.", 503: "Mèo đang bận liếm lông, lát quay lại nha.", 403: "Mèo chưa nhận ra máy này. Đóng app rồi mở lại giúp mèo." };
  let bat = false, lan = 0;
  const nutNhan = () => nut("Nhắn cho người tặng", async () => {
    const text = "Rảnh không? Tôi muốn nói chuyện chút.";
    try { if (navigator.share) await navigator.share({ text }); else await navigator.clipboard.writeText(text); } catch { /* tự đóng bảng chia sẻ */ }
  }, "nhannguoi");

  function mo(goi, xong) {
    const vv = window.visualViewport, h = Phong.mo("chat", "Tám với mèo", () => { vv?.removeEventListener("resize", vua); vv?.removeEventListener("scroll", vua); xong(); });
    const dau = e("header"), hop = e("div", "loichat"), chan = e("form", "gochat"), o = e("input"), gui = e("button", "", "Gửi"), nho = [];
    // bàn phím iPhone che nửa dưới: co khung theo phần còn nhìn thấy
    function vua() { h.style.height = `${vv.height}px`; h.style.top = `${vv.offsetTop}px`; hop.scrollTop = hop.scrollHeight; }
    vv?.addEventListener("resize", vua); vv?.addEventListener("scroll", vua);
    const mat = e("div", "matchat"); mat.innerHTML = `<svg viewBox="20 -46 260 262" aria-hidden="true">${VeMeo.dau(Meo.chon, "ch")}</svg>`;
    const ten = e("div"); ten.append(e("h2", "", Meo.ten || "Mèo"), e("p", "", "Mèo máy, AI của Google trả lời. Đừng kể bí mật nha."));
    dau.append(mat, ten, nut("Xong", Phong.dong));
    o.maxLength = 400; o.placeholder = "Nói gì với mèo đi"; o.setAttribute("aria-label", "Lời nhắn cho mèo"); o.enterKeyHint = "send"; o.autocomplete = "off";
    gui.type = "submit";
    chan.append(o, gui);
    hop.setAttribute("aria-live", "polite");
    const noi = (vai, chu) => { const b = e("p", vai, chu); hop.append(b); hop.scrollTop = hop.scrollHeight; return b; };
    const khan = () => { const k = e("div", "khan"); k.append(e("p", "", "Nếu bạn đang gặp nguy hiểm, hoặc nghĩ tới chuyện làm đau mình, hãy gọi số khẩn cấp ở nơi bạn đang ở ngay bây giờ. Rồi gọi cho một người bạn tin."), nutNhan()); hop.append(k); hop.scrollTop = hop.scrollHeight; };
    noi("meo", MO[lan++ % MO.length]);
    let dang = false;
    chan.onsubmit = async (ev) => {
      ev.preventDefault();
      const chu = o.value.trim();
      if (!chu || dang) return;
      dang = true; gui.disabled = true; o.value = "";
      noi("toi", chu); nho.push({ vai: "toi", chu });
      const cho = noi("meo cho", "");
      cho.append(e("i"), e("i"), e("i"));
      h.classList.add("nghi");
      let kq = { ma: 0 };
      try { kq = await goi(nho.slice(-12)); } catch { /* mất mạng */ }
      h.classList.remove("nghi"); cho.remove();
      if (kq.ma === 200) {
        if (kq.tra) { noi("meo", kq.tra); nho.push({ vai: "meo", chu: kq.tra }); }
        h.classList.add("vui"); setTimeout(() => h.classList.remove("vui"), 1600);
      } else { nho.pop(); noi("meo", LOI[kq.ma] || "Mạng chập chờn, mèo nghe không rõ. Nói lại nha."); if (!kq.nguy && kq.ma !== 429) o.value = chu; }
      if (kq.nguy) khan(); else if (kq.goi) { hop.append(nutNhan()); hop.scrollTop = hop.scrollHeight; }
      dang = false; gui.disabled = false;
    };
    h.append(dau, hop, chan);
  }
  // bong bóng ba chấm cạnh đầu mèo, chỉ hiện khi máy gửi đã bật chat
  function bongBong(goi, xong, duoc) {
    const lich = document.getElementById("lich"), cu = lich.querySelector(".bongchat");
    if (!bat || !duoc) { cu?.remove(); return; }
    if (cu) return;
    const b = nut("", () => mo(goi, xong), "bongchat");
    b.setAttribute("aria-label", "Tám với mèo"); b.append(e("i"), e("i"), e("i"));
    lich.append(b);
  }
  return { mo, bongBong, set bat(co) { bat = co; }, get bat() { return bat; } };
})();
