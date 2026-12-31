"use strict";
// Sinh nhật: đèn tối, mèo bưng bánh, chạm để thổi từng ngọn nến rồi pháo giấy rơi.
const SinhNhat = (() => {
  const { e, nut } = Chung;
  const nen = (x, i) => `<g class="nen" data-i="${i}"><rect x="${x - 5}" y="214" width="10" height="36" rx="4" fill="${["#59B8A6", "#FFCB45", "#A98BEB"][i]}"/><path d="M${x - 5} 226l10 -6M${x - 5} 240l10 -6" stroke="#fff" stroke-width="3"/><path d="M${x} 214v-6" stroke="#4A2A17" stroke-width="2.500"/><g class="lua"><circle cx="${x}" cy="195" r="26" fill="#FFD45C" opacity=".22"/><path d="M${x} 178C${x + 11} 192 ${x + 9} 208 ${x} 209C${x - 9} 208 ${x - 11} 192 ${x} 178Z" fill="#FFB02E"/><path d="M${x} 191C${x + 5} 198 ${x + 4} 207 ${x} 207C${x - 4} 207 ${x - 5} 198 ${x} 191Z" fill="#FFF3C4"/></g><path class="khoi" d="M${x} 204q-7 -9 0 -17t0 -17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  const dau = (x, y) => `<path d="M${x} ${y + 11}C${x - 13} ${y + 1} ${x - 9} ${y - 9} ${x} ${y - 6}C${x + 9} ${y - 9} ${x + 13} ${y + 1} ${x} ${y + 11}Z" fill="#E8425A"/><path d="M${x - 6} ${y - 7}l6 4l6 -4" stroke="#59A86B" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const BANH = `<ellipse cx="150" cy="356" rx="116" ry="13" fill="#000" opacity=".12"/><rect x="42" y="346" width="216" height="12" rx="6" fill="#FFF"/>
    <path d="M58 300h184v40a8 8 0 0 1-8 8H66a8 8 0 0 1-8-8z" fill="#FFB9C9"/><path d="M58 292a8 8 0 0 1 8-8h168a8 8 0 0 1 8 8v16q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0q-11.500 14 -23 0z" fill="#FFF8EF"/>
    <path d="M88 258h124v28H88z" fill="#FFD98A"/><path d="M88 254a7 7 0 0 1 7-7h110a7 7 0 0 1 7 7v11q-10.300 12 -20.700 0q-10.300 12 -20.700 0q-10.300 12 -20.600 0q-10.300 12 -20.700 0q-10.300 12 -20.700 0q-10.300 12 -20.600 0z" fill="#FFF"/>${[74, 112, 150, 188, 226].map((x) => dau(x, 326)).join("")}`;

  function mo(xong, ve) {
    const h = Phong.mo("sinhnhat toi", "Sinh nhật", ve), khung = e("div", "canh"), chu = e("h2", "", "Có người thêm tuổi kìa"), phu = e("p", "", "Ước một điều đi, rồi chạm vào nến để thổi.");
    khung.innerHTML = `<svg viewBox="-20 -78 340 456" role="button" tabindex="0" aria-label="Thổi nến"><g transform="translate(0 -36)">${VeMeo.dung({ ...Meo.chon, mu: "sinhnhat" }, "sn")}</g>${BANH}${nen(116, 0)}${nen(150, 1)}${nen(184, 2)}</svg>`;
    const svg = khung.firstChild, thoi = (ev) => {
      const con = [...svg.querySelectorAll(".nen:not(.tat)")];
      if (!con.length) { Phong.phaoGiay(h, 24); return; }
      (ev.target.closest?.(".nen:not(.tat)") || con[0]).classList.add("tat");
      if (con.length > 1) { phu.textContent = con.length === 3 ? "Còn hai ngọn nữa." : "Ngọn cuối, thổi mạnh vào!"; return; }
      setTimeout(() => {
        h.classList.remove("toi"); h.classList.add("vui");
        chu.textContent = "Chúc mừng sinh nhật!";
        phu.textContent = "Ước xong rồi thì viết ra, mèo giữ giùm cho.";
        Phong.phaoGiay(h, 60);
        h.append(nut("Viết điều ước", () => Uoc.viet(h, xong)));
      }, 700);
    };
    svg.addEventListener("pointerdown", thoi);
    svg.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); thoi(ev); } });
    h.append(chu, khung, phu);
  }
  return { mo, NHO: `<svg viewBox="46 168 208 194" aria-hidden="true">${BANH}${nen(116, 0)}${nen(150, 1)}${nen(184, 2)}</svg>` }; // NHO: bánh nhỏ trên tờ lịch
})();
