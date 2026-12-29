"use strict";
// Lời nhắn giấu quanh trang: làm đúng chuyện thì lòi ra, mỗi lời hiện một lần.
const Giau = (() => {
  const { e, nut } = Phong;
  const MACH = { gai: "Thử gãi mèo lâu lâu một chút xem.", cuaso: "Cửa sổ sau lưng mèo gõ được đó.", giuso: "Có con số nào giữ được không ta?", dosep: "Mèo mặc vest, đeo kính thì ra dáng lắm.", musn: "Mũ sinh nhật đâu có bắt phải đúng ngày.", namlan: "Có ngày nào bạn ghé mèo tới năm lần không?" };
  const TONG = 10;
  let dangMo = false;
  const daTim = () => Kho.da("bi").length;
  // Mọi món bất ngờ chỉ hiện khi đã bóc hết các tờ đang chờ
  const daBocHet = () => !!Kho.ngay && !document.querySelector("#chong .tren");
  async function thu(id, xong) {
    if (dangMo || !daBocHet()) return false;
    const x = (await Kho.cho("bi")).find((y) => y.id === id);
    if (!x || dangMo) return false;
    dangMo = true;
    Kho.danh("bi", { id });
    const h = Phong.mo("giau", "Lời nhắn giấu", () => { dangMo = false; xong?.(); }), to = e("article", "giaynho");
    to.append(e("p", "", x.cau));
    h.classList.add(id === "khuya" ? "ngu" : "vui");
    h.append(e("h2", "", "Bạn vừa tìm ra một lời nhắn giấu"), Phong.lo(to), e("p", "nho", daTim() < TONG ? `Tìm được ${daTim()}/${TONG}. Còn nữa đó.` : "Đủ cả mười rồi. Bái phục."), nut("Cất đi", Phong.dong));
    return true;
  }
  // gợi ý trong hộp thư, chỉ nhắc món đã nằm trên máy
  async function mach() {
    const ds = await Kho.cho("bi");
    if (!ds.length) return null;
    const co = ds.map((x) => MACH[x.id]).filter(Boolean);
    return `Mèo còn giấu lời nhắn quanh đây, bạn tìm được ${daTim()}/${TONG}.${co.length ? ` ${co[new Date().getDate() % co.length]}` : ""}`;
  }
  // đếm chạm liên tục: đủ số lần trong khoảng thời gian thì kích
  const cham = (so, ms, viec) => { let n = 0, luc = 0; return () => { const gio = Date.now(); n = gio - luc < ms ? n + 1 : 1; luc = gio; if (n === so) { n = 0; viec(); } }; };
  function canh(ve, ban) {
    const goi = (id) => { if (!ban()) thu(id, ve); };
    document.getElementById("meo").addEventListener("pointerdown", cham(10, 1500, () => goi("gai")));
    const go = cham(4, 1200, () => goi("cuaso"));
    document.addEventListener("pointerdown", (ev) => { if (!ban() && [document.body, document.documentElement, document.getElementById("man")].includes(ev.target)) go(); });
    let hen;
    const chong = document.getElementById("chong");
    chong.addEventListener("pointerdown", (ev) => { if (ev.target.classList.contains("so") && !ev.target.closest(".tren,.bia")) hen = setTimeout(() => goi("giuso"), 1800); });
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) chong.addEventListener(t, () => clearTimeout(hen));
    chong.addEventListener("contextmenu", (ev) => ev.preventDefault());
  }
  // lúc mở app: mất mạng, lâu ngày quay lại, khuya, hoặc ghé tới lần thứ năm
  async function lucMo(ve, lo) {
    const d = new Date(), nay = d.toDateString(), [ngay, lan] = (Kho.nguon.lay("lan-mo") || "|0").split("|"), so = ngay === nay ? +lan + 1 : 1;
    Kho.nguon.ghi("lan-mo", `${nay}|${so}`);
    if (!navigator.onLine && await thu("matmang", ve)) return;
    if (lo >= 3 && await thu("vang", ve)) return;
    if (d.getHours() >= 1 && d.getHours() < 4 && await thu("khuya", ve)) return;
    if (so >= 5) await thu("namlan", ve);
  }
  function sauThayDo(ve) {
    const c = Meo.chon, d = new Date();
    if (c.ao === "vest" && c.kinh !== "khong") thu("dosep", ve);
    else if (c.mu === "sinhnhat" && !(d.getMonth() === 1 && d.getDate() === 7) && Kho.ngay.slice(5) !== "02-07") thu("musn", ve);
  }
  return { thu, daBocHet, mach, cham, canh, lucMo, sauThayDo };
})();
