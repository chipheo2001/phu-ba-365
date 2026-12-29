"use strict";
// Phòng phụ mở đè lên lịch (tiệm, hộp thư, sinh nhật), kèm pháo giấy dùng chung.
const Phong = (() => {
  let hop = null, dongXong = null;
  const e = (the, lop, chu) => { const x = document.createElement(the); if (lop) x.className = lop; if (chu != null) x.textContent = chu; return x; };
  const nut = (chu, viec, lop) => { const b = e("button", lop, chu); b.type = "button"; b.onclick = viec; return b; };
  function dong() {
    if (!hop) return;
    hop.remove(); hop = null;
    document.body.classList.remove("cophong");
    const f = dongXong; dongXong = null; f?.();
  }
  function mo(lop, ten, xong) {
    if (hop) hop.remove();
    dongXong = xong;
    hop = e("section", `phong ${lop}`);
    hop.setAttribute("role", "dialog"); hop.setAttribute("aria-modal", "true"); hop.setAttribute("aria-label", ten);
    hop.tabIndex = -1;
    hop.onkeydown = (ev) => { if (ev.key === "Escape") dong(); };
    document.body.append(hop); document.body.classList.add("cophong");
    hop.focus();
    return hop;
  }
  function phaoGiay(cho, so = 46) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mau = ["#FF7FA3", "#FFCB45", "#59B8A6", "#A98BEB", "#5DB4EE", "#FFFDF8"];
    for (let i = 0; i < so; i++) {
      const g = e("i", "giay");
      g.style.cssText = `left:${Math.random() * 100}%;background:${mau[i % 6]};--x:${(Math.random() - .5) * 120}px;--q:${Math.random() * 900 + 300}deg;animation-duration:${2.2 + Math.random() * 1.8}s;animation-delay:${Math.random() * .7}s${i % 3 ? "" : ";border-radius:50%"}`;
      g.onanimationend = () => g.remove();
      cho.append(g);
    }
  }
  // Mèo ló đầu sau một tấm giấy, hai tay bám mép trên
  function lo(tam) {
    const c = Meo.chon, tren = c.mu === "khong" ? 4 : -36, d = e("div", "lo");
    const lop = (hinh, ten) => { const x = e("div", ten); x.innerHTML = `<svg viewBox="20 ${tren} 260 ${214 - tren}" aria-hidden="true">${hinh}</svg>`; return x; };
    d.style.setProperty("--ho", (172 - tren) / 260);
    d.append(lop(VeMeo.dau(c, "l"), "lo-dau"), tam, lop(VeMeo.haiTay(c, "l"), "lo-tay"));
    return d;
  }
  // Mèo đứng, tay ôm một món
  const om = (mon, ma = "om") => `<svg viewBox="${VeMeo.KHUNG.dung}" aria-hidden="true">${VeMeo.dung(Meo.chon, ma)}${mon}</svg>`;
  return { mo, dong, e, nut, phaoGiay, lo, om, get dangMo() { return !!hop; } };
})();

// Kho đồ gửi kèm tờ lịch. Nội dung nằm trong Cache "kem" do sw.js cất, dấu "đã xem" nằm trong localStorage.
const Kho = (() => {
  const nguon = {
    async doc(loai) {
      if (!("caches" in window)) return [];
      const kho = await caches.open("kem");
      return (await Promise.all((await kho.keys()).filter((k) => k.url.includes(`/kem/${loai}/`)).map(async (k) => (await kho.match(k))?.json()))).filter(Boolean);
    },
    async xoa(loai, id) {
      const kho = await caches.open("kem");
      for (const k of await kho.keys()) if (k.url.endsWith(`/kem/${loai}/${id}.json`)) await kho.delete(k);
    },
    lay(k) { try { return localStorage.getItem(k); } catch { return null; } },
    ghi(k, v) { try { localStorage.setItem(k, v); } catch { /* chế độ riêng tư */ } },
  };
  const da = (loai) => { try { return JSON.parse(nguon.lay(`da-${loai}`)) || []; } catch { return []; } };
  return {
    nguon, da, ngay: "",
    danh(loai, mon) { const cu = da(loai); if (!cu.some((x) => x.id === mon.id)) nguon.ghi(`da-${loai}`, JSON.stringify([...cu, mon])); },
    // món đã tới ngày mà chưa mở
    async cho(loai) {
      const id = new Set(da(loai).map((x) => x.id));
      return (await nguon.doc(loai)).filter((x) => !id.has(x.id) && (!x.tu || x.tu <= Kho.ngay)).sort((a, b) => (a.tu < b.tu ? -1 : 1));
    },
  };
})();

// Bút vẽ dùng chung cho các hình nhỏ
const But = {
  o: (x, y, w, h, m, r = 0, them = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${m}" ${them}/>`,
  t: (x, y, r, m, them = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" ${them}/>`,
  e: (x, y, a, b, m, them = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${m}" ${them}/>`,
  p: (d, m, them = "") => `<path d="${d}" fill="${m}" ${them}/>`,
  k: (d, m, w, them = "") => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${them}/>`,
  chu: (x, y, c, co, m, them = "") => `<text x="${x}" y="${y}" font-size="${co}" fill="${m}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" ${them}>${c}</text>`,
};
