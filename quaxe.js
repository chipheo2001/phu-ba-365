"use strict";
// Quà rải ngẫu nhiên theo tờ lịch: xé trúng tờ có quà là có luôn một bạn nhỏ hoặc một bộ đồ. Mỗi tờ nhiều nhất một món.
// Bảng ngày cố định nên mở lại, cài lại hay xé trễ vẫn ra đúng món đó. Các ngày này đã né lễ, sinh nhật, quà quê, phiếu, quẻ, ngày mèo đi vắng, mốc xu 100, 200, 365.
const QuaXe = (() => {
  const { nut, nho } = Chung;
  const BANG = [
    ["2027-02-11", "ban/de"], ["2027-02-22", "ao/ngudoi"], ["2027-03-17", "ban/chovang"], ["2027-04-03", "ao/leonui"], ["2027-04-23", "ban/capybara"], ["2027-05-18", "ao/giaolinh"], ["2027-06-03", "ban/rua"],
    ["2027-06-12", "ao/hiepkhach"], ["2027-07-07", "ban/cavang"], ["2027-07-30", "ban/vit"], ["2027-08-18", "ao/quantrang"], ["2027-08-28", "ban/tho"], ["2027-09-20", "ao/caro"], ["2027-10-02", "ban/bocau"],
    ["2027-10-22", "ban/cumeo"], ["2027-11-02", "ao/mangto"], ["2027-11-18", "ban/nhim"], ["2027-12-04", "ao/aotac"], ["2027-12-15", "ban/canhcut"], ["2028-01-05", "ao/nhatbinh"], ["2028-01-23", "ban/khi"],
  ];
  // Tới ngày mà món đó đã đổi bằng xu rồi thì tặng món đầu tiên chưa có trong dãy này: đồ cho mèo đắt trước rẻ sau, hết đồ cho mèo thì tới đồ cho lịch
  const THAY = ["long/vangkim", "ban/gacon", "ao/nhatbinh", "ao/aotac", "ao/giaolinh", "ao/quantrang", "sau/choang", "ao/hiepkhach", "ao/caro", "ao/ngudoi", "ao/leonui", "ao/mangto", "ao/baba", "ao/dobo",
    "ao/tapde", "mu/capyquyt", "mu/baohiem", "kinh/bitmat", "mu/vitvang", "mu/gautruc", "mu/khunglong", "duoi/nochuong", "vo/cocach", "canh/mua", "canh/phoco", "canh/bien", "tro/demtien", "xe/maybay", "tieng/co", "gay/hoanhi", "giay/oly"];
  // Quà không ghi vào sổ mà tính lại từ tờ đã bóc và sổ đổi xu (có ghi đổi lúc đang ở tờ nào), nên không mất, không trùng
  let khoa = null, ds = [], da = new Set();
  function tinh() {
    const k = `${ViXu.den}|${nho.lay("do-doi") || ""}`;
    if (k === khoa) return ds;
    const mua = nho.doc("do-doi", []), co = new Set();
    khoa = k; ds = []; da = new Set();
    for (const [ngay, ma] of BANG) {
      if (ngay > ViXu.den) break;
      for (const x of mua) if ((x.luc || "") < ngay) co.add(x.ma);
      const m = co.has(ma) ? THAY.find((y) => !co.has(y)) : ma;
      if (m) { co.add(m); da.add(m); ds.push({ ngay, ma: m }); }
    }
    return ds;
  }
  ViXu.noi((ma) => { tinh(); return da.has(ma); });

  // ---------- báo quà: miếng dán nhỏ ở góc tờ lịch, chỉ hiện sau khi đủ giờ đọc xong lời nhắn ----------
  // qua-xe: { xem: quà mới nhất đã hiện, nhan: quà mới nhất đã chạm }
  let doc = { ngay: "", luc: 0 }, hen, daHien = "";
  const so = () => nho.doc("qua-xe", {}), ghi = (x) => nho.ghi("qua-xe", JSON.stringify({ ...so(), ...x }));
  const cho = () => { const { xem = "", nhan = "" } = so(); return tinh().filter((x) => x.ngay > nhan && (x.ngay > xem || x.ngay === Kho.ngay)); };
  const mon = (ma) => { const [k, m] = ma.split("/"); return { k, m, man: !!ManHinh.MON[k], x: ManHinh.MON[k]?.[m] || VeMeo.LOAI.find((l) => l[0] === k)[2][m] }; };
  const giay = (chu) => Math.min(9000, 3000 + chu.length * 45); // lời dài thì đợi lâu hơn
  function treo(to) {
    clearTimeout(hen);
    const ds = cho(); if (!ds.length) return;
    if (doc.ngay !== Kho.ngay) doc = { ngay: Kho.ngay, luc: Date.now() };
    const q = ds[0], con = daHien === q.ngay ? 0 : Math.max(500, giay(to.querySelector(".cau")?.textContent || "") - (Date.now() - doc.luc));
    const hien = async () => {
      const { k, m, x, man } = mon(q.ma), ban = k === "ban";
      if (man) try { await Chung.tai("quayxu.js"); } catch { return; }
      if (!to.isConnected || document.hidden || document.body.classList.contains("cophong") || TuDo.dangMo || ManHinh.dangThu) return; // đang ở chỗ khác: về lịch thì treo lại
      const dan = Chung.e("div", "dan"), lanDau = daHien !== q.ngay;
      const b = nut("", () => {
        ghi({ nhan: q.ngay }); dan.remove();
        if (man) { ManHinh.bat(k, Object.keys(x.kieu || { [m]: 1 })[0]); Meo.noi("Đẹp chưa nè?"); } else TuDo.macBo(k, m, ban ? `${x.ten} đi cùng nè!` : `${x.ten} nè, sang chưa?`);
        treo(to); // còn quà của mấy tờ bóc bù thì hiện tiếp
      }, "mondan quaxe");
      b.innerHTML = man ? QuayXu.HINH[m] : TuDo.hinh(k, m, "qx", "gan"); b.setAttribute("aria-label", `Mèo được tặng ${x.tenDai || x.ten}. Chạm để ${ban ? "cho đi cùng" : "dùng luôn"}`);
      if (!lanDau) b.classList.add("yen");
      dan.append(b); to.append(dan); daHien = q.ngay; if (q.ngay > (so().xem || "")) ghi({ xem: q.ngay });
      if (lanDau) Meo.noi(ban ? `${x.ten} tới ở cùng nè!` : man ? "Có quà cho tờ lịch nè!" : "Mèo có đồ mới nè!");
    };
    if (con) hen = setTimeout(hien, con); else hien();
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) { clearTimeout(hen); doc.ngay = ""; } }); // chưa đọc xong mà cất máy: lần sau đợi lại từ đầu

  return { BANG, THAY, treo, get ds() { return tinh(); }, get dangCho() { return cho().length > 0; }, conBan: () => { tinh(); return BANG.filter(([, ma]) => ma.startsWith("ban/") && !da.has(ma)).length; } };
})();
