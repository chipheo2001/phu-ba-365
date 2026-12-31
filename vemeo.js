"use strict";
// Bộ vẽ mèo: mỗi món là một lớp hình, ghép lại thành mèo nằm (trên lịch) hoặc mèo đứng (phòng thay đồ).
const VeMeo = (() => {
  const net = (d, mau, day, them = "") => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${day}" stroke-linecap="round" stroke-linejoin="round" ${them}/>`;
  const hinh = (d, mau, them = "") => `<path d="${d}" fill="${mau}" ${them}/>`;
  const tron = (x, y, r, mau, them = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${mau}" ${them}/>`;
  const bau = (x, y, a, b, mau, them = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${mau}" ${them}/>`;
  const lat = (s) => `<g transform="matrix(-1 0 0 1 300 0)">${s}</g>`; // đối xứng qua giữa mặt
  const TAM = "#3E2012";

  // ---------- bộ lông ----------
  const LONG = {
    vang: { ten: "Mèo vàng", long: "#FBAE45", soc: "#E08324", bung: "#FFF3E0", minh: "#F09A30", minhSoc: "#D9771C" },
    tamthe: { ten: "Tam thể", long: "#FFF9F0", bung: "#FFFFFF", minh: "#F6EADB", dom: ["#F4A03C", "#4A4350"], duoi: "#F4A03C", duoiSoc: "#4A4350", mut: "#4A4350", bongMinh: "#CBB49C" },
    muop: { ten: "Mướp xám", long: "#B3BECB", soc: "#7E8B9C", bung: "#F7F8FA", minh: "#A1ADBC", minhSoc: "#73808F" },
    trang: { ten: "Mèo trắng", long: "#FFFDF9", bung: "#FFFFFF", minh: "#F0E8DE", mut: "#FFFDF9", bongMinh: "#CDBBA7" },
    den: { ten: "Mèo mun", long: "#4D4759", bung: "#8E879C", minh: "#3F3A4A", mut: "#4D4759", net: "#FFF1DC", vien: "#FFF1DC", chan: "#4D4759", ngon: "#8E879C" },
    bosua: { ten: "Bò sữa", long: "#453F50", bung: "#FFFFFF", minh: "#393443", net: "#FFF1DC", vien: "#FFF1DC", vet: "#FFFFFF" },
    xiem: { ten: "Mèo Xiêm", long: "#F8EAD6", bung: "#7A5646", minh: "#EAD6BC", mat: "#7A5646", taiNgoai: "#6A4839", duoi: "#7A5646", mut: "#5E3F32", chan: "#7A5646", ngon: "#4F3429", bongMinh: "#C2A583", mieng: "#2F1A10" },
    keo: { ten: "Kẹo dâu", long: "#FFC4D2", soc: "#F595AE", bung: "#FFFFFF", minh: "#FBAFC2", minhSoc: "#EE86A2" },
  };
  // ---------- màu mắt ----------
  const MAT = {
    nau: { ten: "Hạt dẻ" }, xanh: { ten: "Xanh biển", mau: ["#5DB4EE", "#5DB4EE"] }, la: { ten: "Xanh lá", mau: ["#74C365", "#74C365"] },
    ho: { ten: "Hổ phách", mau: ["#F5A623", "#F5A623"] }, tim: { ten: "Tím mộng", mau: ["#A98BEB", "#A98BEB"] }, hai: { ten: "Hai màu", mau: ["#5DB4EE", "#F5A623"] },
  };

  // ---------- mũ, nơ (đội trên đầu, đỉnh đầu ở y = 40) ----------
  const hoa = (x, y, mau, r = 7) => [0, 72, 144, 216, 288].map((g) => tron((x + Math.cos(g * Math.PI / 180) * r).toFixed(1), (y + Math.sin(g * Math.PI / 180) * r).toFixed(1), r * .78, mau)).join("") + tron(x, y, r * .62, "#FFD45C");
  const no = (x, y, k, mau, dam) => `<g transform="translate(${x} ${y}) scale(${k})">${hinh("M0 0C-14 -20 -38 -24 -42 -14C-46 0 -42 18 -34 20C-22 20 -8 10 0 0ZM0 0C14 -20 38 -24 42 -14C46 0 42 18 34 20C22 20 8 10 0 0Z", mau)}${net("M-12 -3L-28 -8M-12 4L-26 8M12 -3L28 -8M12 4L26 8", dam, 3)}<rect x="-9" y="-10" width="18" height="20" rx="7" fill="${dam}"/></g>`;
  const MU = {
    khong: { ten: "Không đội" },
    no: { ten: "Nơ hồng", ve: () => `<g transform="rotate(14 205 48)">${no(205, 48, .95, "#FF7FA3", "#E4557F")}</g>` },
    vuong: { ten: "Vương miện", ve: () => hinh("M108 50L101 6Q114 22 126 24Q140 14 150 -8Q160 14 174 24Q186 22 199 6L192 50Q150 38 108 50Z", "#FFCB45") + net("M109 45Q150 33 191 45", "#E79E22", 6) + tron(101, 5, 5.5, "#FFE08A") + tron(150, -9, 6.5, "#FFE08A") + tron(199, 5, 5.5, "#FFE08A") + hinh("M150 12L158 22L150 32L142 22Z", "#E8425A") + tron(125, 34, 4, "#57B7E8") + tron(175, 34, 4, "#57B7E8") },
    noi: { ten: "Mũ nồi", ve: () => `<g transform="rotate(-9 150 40)">${hinh("M84 42C74 10 118 -8 158 -6C206 -4 226 18 216 42C196 54 104 54 84 42Z", "#D8394C")}${net("M90 43Q150 56 210 43", "#A92438", 9)}${net("M156 -6Q158 -14 166 -17", "#A92438", 6)}${net("M108 18Q120 6 140 4", "#EE6B7A", 6)}</g>` },
    rom: { ten: "Mũ rơm", ve: () => bau(150, 48, 104, 17, "#E9BE6C") + bau(150, 45, 104, 15, "#F8D88F") + hinh("M96 44C94 2 118 -12 150 -12C182 -12 206 2 204 44Q150 56 96 44Z", "#F8D88F") + hinh("M95 27Q150 41 205 27L205 43Q150 57 95 43Z", "#5AA9A0") + net("M112 8Q150 18 188 8", "#E9BE6C", 3) + hoa(190, 34, "#FF8FA8", 7) },
    hoa: { ten: "Vòng hoa", ve: () => net("M82 62Q150 12 218 62", "#5E9E57", 6) + [[88, 57, "#FF8FA8"], [108, 45, "#FFFFFF"], [129, 38, "#B79BF0"], [151, 36, "#FF8FA8"], [173, 39, "#FFFFFF"], [194, 46, "#FFB25E"], [213, 58, "#FF8FA8"]].map((h) => hoa(...h, 7.5)).join("") },
    sinhnhat: { ten: "Mũ sinh nhật", ve: () => `<g transform="rotate(7 150 45) translate(27 9) scale(.82)">${hinh("M112 46L146 -34Q150 -40 154 -34L188 46Q150 58 112 46Z", "#57B7E8")}${net("M125 18L160 -18M116 40L176 18M146 50L185 38", "#FFF", 7)}${net("M113 47Q150 59 187 47", "#FFCB45", 8)}${[0, 60, 120, 180, 240, 300].map((g) => tron((150 + Math.cos(g / 57.3) * 7).toFixed(1), (-37 + Math.sin(g / 57.3) * 7).toFixed(1), 6, "#FF7FA3")).join("")}</g>` },
    noel: { ten: "Mũ Noel", ve: () => `<g transform="translate(15 5) scale(.9)">` + hinh("M92 44C98 -4 140 -34 176 -26C214 -18 232 8 232 30L214 26C206 12 196 10 200 44Z", "#DB3A4A") + net("M176 -8Q194 -4 200 14", "#B52636", 5) + net("M90 46Q150 32 206 46", "#FFFDF8", 19) + tron(225, 35, 13, "#FFFDF8") + "</g>" },
    khandong: { ten: "Khăn đóng", ve: () => hinh("M86 50C84 14 112 2 150 2C188 2 216 14 214 50Q150 28 86 50Z", "#B3202F") + net("M90 40Q150 14 210 40M96 27Q150 2 204 27", "#D9434F", 7) + net("M88 50Q150 27 212 50", "#FFCB45", 7) + tron(150, 25, 9, "#FFCB45") + tron(150, 25, 4, "#B3202F") },
    ech: { ten: "Mũ ếch", ve: () => hinh("M80 58C78 18 110 4 150 4C190 4 222 18 220 58Q150 30 80 58Z", "#7CC576") + tron(112, 6, 18, "#7CC576") + tron(188, 6, 18, "#7CC576") + tron(112, 5, 11, "#fff") + tron(188, 5, 11, "#fff") + tron(114, 6, 6, TAM) + tron(186, 6, 6, TAM) + net("M130 24Q150 34 170 24", "#3F8A45", 4) + tron(98, 34, 6, "#FF9DAE", 'opacity=".7"') + tron(202, 34, 6, "#FF9DAE", 'opacity=".7"') },
    // khoa: chỉ hiện trong phòng thay đồ khi bụt đã ban
    quaithao: { ten: "Nón quai thao", khoa: true, ve: () => net("M62 52Q44 118 70 168M238 52Q256 118 230 168", "#D8394C", 5) + net("M70 168V196M64 168V190M76 168V190M230 168V196M224 168V190M236 168V190", "#D8394C", 3.5) + bau(150, 34, 124, 21, "#D9B26A") + bau(150, 29, 124, 20, "#F2D9A0") + net("M44 29Q150 47 256 29M64 24Q150 37 236 24", "#D9B26A", 2.5) + bau(150, 24, 44, 8, "#E6C480") },
    sen: { ten: "Hoa sen cài tóc", khoa: true, ve: () => `<g transform="translate(206 44) rotate(16) scale(1.05)">${hinh("M-4 14C-34 14 -44 -2 -44 -12C-28 -12 -12 -4 0 12C12 -4 28 -12 44 -12C44 -2 34 14 4 14Z", "#F48FB1")}${hinh("M0 14C-26 6 -30 -14 -26 -26C-12 -22 -2 -8 0 12C2 -8 12 -22 26 -26C30 -14 26 6 0 14Z", "#F8A9C4")}${hinh("M0 14C-14 2 -14 -20 0 -34C14 -20 14 2 0 14Z", "#FFD3E0")}${hinh("M-22 14Q0 26 22 14Q0 20 -22 14Z", "#6DAA62")}</g>` },
  };
  // ---------- kính ----------
  const KINH = {
    khong: { ten: "Không đeo" },
    ram: { ten: "Kính râm", ve: () => net("M82 112L58 104M218 112L242 104M134 113Q150 106 166 113", "#2A2230", 6) + hinh("M80 106H136Q140 142 110 143Q80 142 80 106ZM164 106H220Q220 142 190 143Q160 142 164 106Z", "#2A2230") + net("M91 116L101 134M175 116L185 134", "#7A7088", 6, 'opacity=".75"') },
    tron: { ten: "Kính tròn", ve: () => `<g fill="#fff" fill-opacity=".22" stroke="#C98A1B" stroke-width="5"><circle cx="109" cy="121" r="26"/><circle cx="191" cy="121" r="26"/></g>` + net("M135 118Q150 110 165 118M83 116L58 108M217 116L242 108", "#C98A1B", 5) },
    tim: { ten: "Kính trái tim", ve: () => { const t = (x) => hinh(`M${x} 149C${x - 34} 128 ${x - 32} 98 ${x - 13} 98Q${x - 3} 98 ${x} 108Q${x + 3} 98 ${x + 13} 98C${x + 32} 98 ${x + 34} 128 ${x} 149Z`, "#FF5E86", 'fill-opacity=".88" stroke="#D93463" stroke-width="4" stroke-linejoin="round"'); return net("M136 114Q150 107 164 114M80 112L58 106M220 112L242 106", "#D93463", 5) + t(109) + t(191) + net("M95 110Q97 106 102 106M177 110Q179 106 184 106", "#FFD0DC", 4); } },
    meo: { ten: "Kính mắt mèo", ve: () => `<g fill="#fff" fill-opacity=".2" stroke="#8B3FA8" stroke-width="6" stroke-linejoin="round"><path d="M76 98Q108 102 134 108Q138 144 108 144Q84 142 76 98ZM224 98Q192 102 166 108Q162 144 192 144Q216 142 224 98Z"/></g>` + net("M135 114Q150 108 165 114", "#8B3FA8", 6) + tron(82, 104, 3, "#FFE08A") + tron(218, 104, 3, "#FFE08A") },
  };
  // ---------- khuyên tai (treo ở tai phải) ----------
  const moc = net("M239 58V66", "#E0A021", 3);
  const KHUYEN = {
    ngoc: { ten: "Ngọc trai", ve: () => moc + tron(239, 73, 8, "#FFFDF8") + net("M233 77.500A8 8 0 0 0 246 76.500", "#E3CDBB", 2) + tron(236.500, 70, 2.300, "#fff") },
    vang: { ten: "Khoen vàng", ve: () => `<circle cx="239" cy="74" r="11" fill="none" stroke="#FFC533" stroke-width="5"/>` },
    tim: { ten: "Trái tim", ve: () => moc + hinh("M239 86C224 76 227 64 234 64Q238 64 239 69Q240 64 244 64C251 64 254 76 239 86Z", "#F0506E") },
    sao: { ten: "Ngôi sao", ve: () => moc + hinh("M239 62L242.500 70L251 71L244.500 76.500L246.500 85L239 80.500L231.500 85L233.500 76.500L227 71L235.500 70Z", "#FFC533") },
    khong: { ten: "Không đeo" },
  };
  // ---------- cổ (lộ ra dưới cằm, y từ 178 trở xuống) ----------
  const CO = {
    khong: { ten: "Không đeo" },
    chuoi: { ten: "Chuỗi ngọc", ve: () => Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10, x = 104 + 92 * t, y = 176 * (1 - t) ** 2 + 2 * 222 * t * (1 - t) + 176 * t * t; return tron(x.toFixed(1), y.toFixed(1), 6.2, "#FFFDF8", 'stroke="#DCC6B4" stroke-width="1.500"'); }).join("") },
    chuong: { ten: "Chuông vàng", ve: () => net("M108 176Q150 206 192 176", "#D8394C", 9) + tron(150, 199, 11, "#FFCB45") + net("M140 198H160", "#D68F17", 3) + tron(150, 204, 2.600, "#7A4A10") },
    xu: { ten: "Dây xu phú bà", ve: () => net("M112 176Q150 210 188 176", "#E9A821", 5, 'stroke-dasharray="1 7"') + tron(150, 203, 14, "#FFCB45", 'stroke="#E9A821" stroke-width="4"') + bau(150, 207, 4.500, 3.600, "#B06F10") + tron(144, 201.500, 2, "#B06F10") + tron(148, 198.500, 2, "#B06F10") + tron(152.500, 198.500, 2, "#B06F10") + tron(156, 201.500, 2, "#B06F10") },
    khan: { ten: "Khăn quàng", ve: (ngan) => `<g transform="rotate(-8 172 196)${ngan ? " translate(0 -30)" : ""}"><rect x="160" y="190" width="24" height="52" rx="6" fill="#3E8FC4"/>${net(ngan ? "M163 232H181" : "M163 206H181M163 220H181", "#FFF3E0", 5)}${net("M164 243V249M172 243V249M180 243V249", "#3E8FC4", 4)}</g>` + net("M106 180Q150 210 194 180", "#3E8FC4", 21) + net("M122 184L117 199M143 190L141 206M165 189L169 204", "#FFF3E0", 5) },
    no: { ten: "Nơ đỏ", ve: () => no(150, 196, .62, "#E8425A", "#B52638") },
    camve: { ten: "Khăn yếm", ve: () => hinh("M106 174Q150 200 194 174L152 226Q150 229 148 226Z", "#F0506E") + [[128, 194], [150, 200], [172, 194], [141, 210], [159, 210], [150, 217]].map(([x, y]) => tron(x, y, 3, "#fff")).join("") },
  };

  // ---------- quần áo: vẽ thân đứng, và mảng vải phủ lưng khi mèo nằm ----------
  const THAN = "M114 168C104 200 95 246 97 288C99 312 124 319 150 319C176 319 201 312 203 288C205 246 196 200 186 168Z";
  const cham = (o, mau, r) => o.map(([x, y]) => tron(x, y, r, mau)).join("");
  const LUNG = [[176, 100], [204, 84], [236, 78], [268, 82], [300, 98], [190, 126], [222, 108], [254, 106], [286, 120], [318, 128], [206, 152], [238, 136], [270, 140], [302, 152]];
  const AO = {
    khong: { ten: "Không mặc" },
    vayhong: { ten: "Váy chấm bi", vai: "#FF8FAE", tay: "#FF8FAE", ngan: true, vaiHoa: () => cham(LUNG, "#fff", 5),
      ve: () => hinh("M112 168Q150 194 188 168C196 194 202 216 204 236C213 258 220 284 226 306Q213 318 200 307Q188 320 175 309Q163 321 150 310Q137 321 125 309Q112 320 100 307Q87 318 74 306C80 284 87 258 96 236C98 216 104 194 112 168Z", "#FF8FAE") + net("M98 238Q150 253 202 238", "#E4557F", 9) + cham([[128, 206], [152, 212], [174, 204], [112, 264], [138, 272], [164, 270], [190, 264], [98, 290], [124, 296], [152, 294], [180, 294], [204, 288]], "#fff", 4.500) + no(150, 243, .4, "#E4557F", "#C23A66") },
    aodai: { ten: "Áo dài đỏ", vai: "#D8394C", tay: "#D8394C", vaiHoa: () => LUNG.filter((_, i) => i % 2).map(([x, y]) => hoa(x, y, "#FFD45C", 5)).join(""), quan: "#FFF8EC",
      ve: () => hinh("M112 168Q150 190 188 168C197 198 204 232 205 262L212 338Q188 346 166 340L150 254L134 340Q112 346 88 338L95 262C96 232 103 198 112 168Z", "#D8394C") + net("M93 334Q114 341 133 335M207 334Q186 341 167 335M150 256L134 335M150 256L166 335", "#FFCB45", 4) + net("M124 182Q150 196 176 182", "#FFCB45", 7) + hoa(114, 304, "#FFD45C", 7) + hoa(126, 270, "#FFD45C", 5) + hoa(186, 308, "#FFD45C", 7) + hoa(136, 224, "#FFD45C", 6) },
    vest: { ten: "Vest bà chủ", vai: "#3D4F7C", tay: "#3D4F7C", vaiHoa: () => net("M160 60Q150 120 164 180M200 60Q190 120 204 180M240 60Q230 120 244 180M280 60Q270 120 284 180M320 60Q310 120 324 180", "#52669A", 3), quan: "#3D4F7C",
      ve: () => hinh(THAN, "#3D4F7C") + hinh("M126 176Q150 190 174 176L150 246Z", "#FFFDF8") + hinh("M124 172L104 200L122 210L116 220L150 256L150 246ZM176 172L196 200L178 210L184 220L150 256L150 246Z", "#52669A") + net("M150 256V316", "#2B3A60", 3) + tron(143, 270, 4.200, "#FFCB45") + tron(143, 290, 4.200, "#FFCB45") + net("M110 284H128M174 284H192", "#2B3A60", 4) + hinh("M176 232L192 228L188 242Z", "#E8425A") },
    congchua: { ten: "Váy công chúa", vai: "#C7A8F2", tay: "#E3D2FB", phong: true, vaiHoa: () => LUNG.map(([x, y], i) => i % 2 ? hinh(`M${x} ${y - 6}L${x + 2} ${y - 2}L${x + 6} ${y}L${x + 2} ${y + 2}L${x} ${y + 6}L${x - 2} ${y + 2}L${x - 6} ${y}L${x - 2} ${y - 2}Z`, "#fff") : "").join(""),
      ve: () => hinh("M97 232C68 262 56 300 50 332Q150 356 250 332C244 300 230 262 203 232Z", "#B48EEA") + hinh("M97 230C80 254 72 282 66 308Q80 322 94 310Q108 324 122 312Q136 326 150 314Q164 326 178 312Q192 324 206 310Q220 322 234 308C228 282 216 254 203 230Z", "#D9C3F8") + hinh("M112 168Q150 194 188 168C196 194 202 216 204 236Q150 253 96 236C98 216 104 194 112 168Z", "#C7A8F2") + net("M98 237Q150 254 202 237", "#FFCB45", 6) + [[96, 280], [126, 288], [156, 284], [188, 286], [212, 278], [140, 212], [162, 208]].map(([x, y]) => hinh(`M${x} ${y - 6}L${x + 2} ${y - 2}L${x + 6} ${y}L${x + 2} ${y + 2}L${x} ${y + 6}L${x - 2} ${y + 2}L${x - 6} ${y}L${x - 2} ${y - 2}Z`, "#fff")).join("") },
    hoodie: { ten: "Hoodie", vai: "#59B8A6", tay: "#59B8A6", vaiHoa: () => net("M146 160Q240 176 336 160", "#3F9988", 8),
      ve: () => hinh(THAN, "#59B8A6") + hinh("M104 176Q150 218 196 176L190 196Q150 226 110 196Z", "#3F9988") + hinh("M118 262H182L192 296Q150 304 108 296Z", "#3F9988") + net("M138 206V234M162 206V234", "#FFF3E0", 4) + net("M102 304Q150 322 198 304", "#3F9988", 9) + bau(150, 250, 6, 5, "#FFF3E0") + tron(142, 243, 2.800, "#FFF3E0") + tron(147.500, 239, 2.800, "#FFF3E0") + tron(153, 239, 2.800, "#FFF3E0") + tron(158, 243, 2.800, "#FFF3E0") },
    len: { ten: "Áo len sọc", vai: "#FFF3E0", tay: "#E8565F", vaiHoa: () => net("M168 60Q150 120 172 184M208 56Q190 120 212 184M248 56Q234 120 252 184M288 62Q276 120 292 184M326 84Q318 130 330 184", "#E8565F", 16),
      ve: (p) => `<clipPath id="${p}len"><path d="${THAN}"/></clipPath><g clip-path="url(#${p}len)">${hinh("M80 160H220V330H80Z", "#FFF3E0")}${net("M80 200Q150 218 220 200M80 236Q150 254 220 236M80 272Q150 290 220 272M80 306Q150 326 220 306", "#E8565F", 16)}</g>` + net("M116 178Q150 200 184 178", "#C63E48", 10) },
    yem: { ten: "Yếm jean", vai: "#5B86C2", tay: "#FFE08A", ngan: true, vaiHoa: () => net("M180 60Q168 120 184 180M300 66Q290 120 304 180", "#FFFFFF", 2.500, 'stroke-dasharray="6 5"') + hinh("M214 104H266V142Q240 156 214 142Z", "#4A71A8"), quan: "#5B86C2",
      ve: () => hinh(THAN, "#FFE08A") + hinh("M122 216H178L184 244C196 250 202 268 203 288C201 312 176 319 150 319C124 319 99 312 97 288C98 268 104 250 116 244Z", "#5B86C2") + net("M126 220L118 178M174 220L182 178", "#5B86C2", 10) + tron(126, 222, 5, "#FFCB45") + tron(174, 222, 5, "#FFCB45") + hinh("M132 234H168V254Q150 264 132 254Z", "#4A71A8") + net("M150 278V316", "#4A71A8", 3) },
    tuthan: { ten: "Áo tứ thân", khoa: true, vai: "#7A4A35", tay: "#7A4A35", vaiHoa: () => net("M150 176Q240 190 336 172", "#8FBF6A", 13), quan: "#3E2A24",
      ve: () => hinh(THAN, "#3E2A24") + hinh("M122 172Q150 190 178 172L186 256H114Z", "#F48FB1") + net("M128 180Q150 194 172 180", "#FFD3E0", 5) + hinh("M112 168C101 198 94 240 90 318Q108 328 126 320L132 252L126 178Z", "#7A4A35") + hinh("M188 168C199 198 206 240 210 318Q192 328 174 320L168 252L174 178Z", "#7A4A35") + net("M101 252Q150 268 199 252", "#8FBF6A", 15) + net("M146 262L136 318M156 262L166 312", "#8FBF6A", 8) },
    but: { ten: "Áo bụt", an: true, vai: "#F6E3B4", tay: "#F6E3B4", vaiHoa: () => "", quan: "#F6E3B4",
      ve: () => hinh("M112 168Q150 190 188 168C200 204 212 270 218 330Q150 352 82 330C88 270 100 204 112 168Z", "#F6E3B4") + net("M122 176L156 262M178 176L144 262", "#E3C681", 6) + net("M98 262Q150 280 202 262", "#C98A1B", 11) + net("M96 322Q150 340 204 322", "#E3C681", 6) },
  };
  // ---------- phông nền ----------
  const NEN = {
    troi: { ten: "Trời xanh", mau: ["#BFE4F3", "#D6EFF9", "#7FB9D1"] }, dao: { ten: "Hồng đào", mau: ["#FFD3DC", "#FFE4EA", "#E3A0AF"] },
    bacha: { ten: "Bạc hà", mau: ["#BFE8D4", "#D8F3E6", "#83BFA3"] }, tim: { ten: "Oải hương", mau: ["#DCD0F7", "#EBE3FC", "#AC9BD4"] },
    nang: { ten: "Nắng chiều", mau: ["#FFD9A0", "#FFE8C4", "#DDA968"] },
  };
  // ---------- đeo sau lưng, bạn nhỏ đứng cạnh: các món nằm trong domoi.js ----------
  // sau lưng: dung = vẽ sau mèo đứng, nam = vẽ sau mèo nằm, phu = phủ lên lưng mèo nằm, truoc = phần vắt qua cổ. Bạn nhỏ: ve, gốc ở giữa chân
  // vớ: T, P = hai tay, cT, cP = hai chân, mỗi chiếc { mau, soc, co, cham }. Đuôi: ve, gốc ở gần chót đuôi, nghiêng theo đuôi
  const SAU = { khong: { ten: "Không đeo" } }, BAN = { khong: { ten: "Đi một mình" } }, VOS = { khong: { ten: "Chân trần" } }, DEO = { khong: { ten: "Để trần" } };
  const LOAI = [["long", "Bộ lông", LONG], ["ao", "Quần áo", AO], ["mu", "Mũ nơ", MU], ["kinh", "Kính", KINH], ["co", "Vòng cổ", CO], ["khuyen", "Khuyên tai", KHUYEN], ["vo", "Vớ", VOS], ["duoi", "Đuôi", DEO], ["sau", "Sau lưng", SAU], ["ban", "Bạn nhỏ", BAN], ["mat", "Màu mắt", MAT], ["nen", "Phông nền", NEN]];
  const MAC_DINH = { long: "vang", mat: "nau", ao: "khong", mu: "khong", kinh: "khong", co: "khong", khuyen: "ngoc", vo: "khong", duoi: "khong", sau: "khong", ban: "khong", nen: "troi" };
  const muBan = (c) => { const m = AO[c.ao].muBan, [x, y, tl] = BAN[c.ban].dinh || []; return m && tl ? `<g transform="translate(${x} ${y}) scale(${tl})">${m()}</g>` : ""; }; // đồ ngủ đôi: bạn nhỏ đội mũ cùng mèo
  const ban = (c, x, y, tl) => (BAN[c.ban]?.ve ? `<g transform="translate(${x} ${y}) scale(${tl})"><g class="ban-nho">${BAN[c.ban].ve()}${muBan(c)}</g></g>` : "");

  // ---------- ghép hình ----------
  const DAU = "M150 40C206 40 244 74 247 118C249 160 210 185 150 185C90 185 51 160 53 118C56 74 94 40 150 40Z";
  const MINH = "M140 178C142 100 184 64 240 64C298 64 334 104 334 148C334 168 326 178 310 178Z";
  const HA = hinh("M136 150Q150 156 164 150Q163 171 150 171Q137 171 136 150Z", "#B8413F") + hinh("M142 164Q150 158 158 164Q155 171 150 171Q145 171 142 164Z", "#FF9C94");
  const NGAP = bau(150, 163, 16, 18, "#B8413F") + hinh("M138 170Q150 160 162 170Q160 181 150 181Q140 181 138 170Z", "#FF9C94");
  const LUOI = hinh("M143 152Q150 156 157 152V160Q157 168 150 168Q143 168 143 160Z", "#FF8D86");
  // tinh = hình tĩnh (ô chọn đồ, ảnh chụp): bỏ các nét mặt đang ẩn
  // ve = nét mặt vẽ cứng cho ảnh chụp: tron, cuoi, ngu, nhay (nháy mắt), o (há miệng), le (lè lưỡi); bỏ trống thì vẽ đủ lớp để CSS bật tắt
  function dau(c, p, tinh, ve) {
    const L = LONG[c.long], nm = L.net || TAM, mieng = L.mieng || TAM, ir = MAT[c.mat].mau;
    const tai = (m) => hinh("M71 88C60 56 63 30 72 21C84 20 108 36 124 52Z", m, `stroke="${m}" stroke-width="10" stroke-linejoin="round"`) + hinh("M77 74C71 54 72 40 76 34C85 36 98 46 106 54Z", "#FFB9A6", 'stroke="#FFB9A6" stroke-width="5" stroke-linejoin="round"');
    const [tT, tP] = L.dom || [L.taiNgoai || L.long, L.taiNgoai || L.long];
    let da = hinh("M40 30H260V190H40Z", L.long);
    if (L.dom) da += hinh("M40 30H132Q140 74 104 92Q70 104 40 92Z", L.dom[0]) + hinh("M178 30H260V112Q222 104 198 84Q176 64 178 30Z", L.dom[1]);
    if (L.soc) da += net("M150 36V69M127 38Q128 53 133 63M173 38Q172 53 167 63M44 108Q62 107 74 113M44 128Q60 125 73 128M256 108Q238 107 226 113M256 128Q240 125 227 128", L.soc, 10);
    if (L.vet) da += hinh("M150 60C160 90 166 112 200 140C214 170 180 190 150 190C120 190 86 170 100 140C134 112 140 90 150 60Z", L.vet);
    if (L.mat) da += bau(150, 146, 62, 44, L.mat, 'opacity=".95"');
    else da += bau(150, 188, 74, 20, L.bung);
    const mat = (x, i) => (L.vien || L.mat ? bau(x, 121, 17, 19.500, L.vien || "#F8EAD6") : "") + bau(x, 121, 14, 16.500, TAM) + (ir ? bau(x, 123, 11, 12.500, ir[i]) + bau(x, 122, 6, 9.500, TAM) : "");
    const matTinh = (v) => [[109, 0], [191, 1]].map(([x, i]) => v === "cuoi" || (v === "nhay" && i) ? net(`M${x - 14} 125Q${x} 107 ${x + 14} 125`, nm, 5.5) : v === "ngu" ? net(`M${x - 14} 121Q${x} 133 ${x + 14} 121`, nm, 5) : mat(x, i) + tron(x + 5, 114.5, 5.4, "#fff") + tron(x - 5, 128, 2.7, "#fff")).join("");
    return `<g class="dau-meo" id="${p}dauMeo">
      <g class="tai trai" id="${p}taiT">${tai(tT)}</g>
      <g class="tai phai" id="${p}taiP">${lat(tai(tP))}${KHUYEN[c.khuyen].ve ? `<g class="bong-tai">${KHUYEN[c.khuyen].ve()}</g>` : ""}</g>
      <clipPath id="${p}dau"><path d="${DAU}"/></clipPath><g clip-path="url(#${p}dau)">${da}</g>
      ${MU[c.mu].ve ? MU[c.mu].ve() : ""}
      <g id="${p}matMeo">
        <g fill="${L.bung}">${L.mat ? "" : '<ellipse cx="133" cy="150" rx="27" ry="20"/><ellipse cx="167" cy="150" rx="27" ry="20"/><ellipse cx="150" cy="164" rx="24" ry="15"/>'}</g>
        ${bau(86, 147, 14, 8.500, "#FF8A73", 'opacity=".5"')}${bau(214, 147, 14, 8.500, "#FF8A73", 'opacity=".5"')}
        ${net("M92 140L48 134M92 151L50 155M208 140L252 134M208 151L250 155", L.net ? "#FFF1DC" : "#8A4B1F", 2.400, 'opacity=".6"')}
        ${ve ? matTinh(ve) : `<g class="mat-mo" id="${p}matMo"><g id="${p}conNguoi">${mat(109, 0)}${mat(191, 1)}${tron(114, 114.5, 5.4, "#fff")}${tron(196, 114.5, 5.4, "#fff")}${tron(104, 128, 2.7, "#fff")}${tron(186, 128, 2.7, "#fff")}</g></g>`}
        ${tinh || ve ? "" : `<g class="mat-cuoi">${net("M95 125Q109 107 123 125M177 125Q191 107 205 125", nm, 5.500)}</g><g class="mat-ngu">${net("M95 121Q109 133 123 121M177 121Q191 133 205 121", nm, 5)}</g>
        <g class="mieng-ha">${HA}</g>`}${ve === "cuoi" || ve === "nhay" ? HA : ""}
        ${net("M135 148Q143 156 150 147Q157 156 165 148", mieng, 3.800)}
        ${tinh || ve ? "" : `<g id="${p}miengNgap" opacity="0">${NGAP}</g><g id="${p}luoiMeo" opacity="0">${LUOI}</g>`}${ve === "o" ? `<g transform="translate(150 160) scale(.72) translate(-150 -160)">${NGAP}</g>` : ve === "le" ? LUOI : ""}
        ${hinh("M143 137Q150 133.500 157 137Q156.500 144 150 146Q143.500 144 143 137Z", L.mat ? "#3B2218" : "#E8655A", `stroke="${L.mat ? "#3B2218" : "#E8655A"}" stroke-width="2" stroke-linejoin="round"`)}
        ${KINH[c.kinh].ve ? `<g id="${p}kinhMeo">${KINH[c.kinh].ve()}</g>` : ""}
      </g></g>`;
  }
  // đuôi: từng đốt lắc trễ hơn đốt trước
  const NGHI = [-52, -72, -94, -112, -104, -72, -30], DOT = 17.5;
  function duong(t, bien, [gx, gy, lech = 0]) {
    const q = [[gx, gy]], n = (v) => v.toFixed(1);
    NGHI.forEach((g, i) => { const a = (g + lech + Math.sin(t - i * .62) * (2 + i * 3.6) * bien) * Math.PI / 180; q.push([q[i][0] + Math.cos(a) * DOT, q[i][1] + Math.sin(a) * DOT]); });
    const tu = (d, e) => { let s = `M${n(q[d][0])} ${n(q[d][1])}`; for (let i = d; i < e; i++) { const [a, b, c, f] = [q[Math.max(i - 1, 0)], q[i], q[i + 1], q[Math.min(i + 2, 7)]]; s += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (f[0] - b[0]) / 6)} ${n(c[1] - (f[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`; } return s; };
    return [tu(0, 7), tu(0, 6), tu(6, 7), `translate(${n(q[6][0])} ${n(q[6][1])}) rotate(${n(Math.atan2(q[7][1] - q[5][1], q[7][0] - q[5][0]) * 90 / Math.PI + 26)})`];
  }
  function duoi(c, p, goc) {
    const L = LONG[c.long], d = duong(0, 1, goc), nen = L.duoi || L.minh, soc = L.minhSoc || L.duoiSoc;
    return `<g class="duoi-meo" fill="none" stroke-linejoin="round" stroke-width="27"><path id="${p}d1" d="${d[0]}" stroke="${nen}" stroke-linecap="round"/><path id="${p}d2" d="${d[1]}" stroke="${soc || nen}" stroke-dasharray="8 13" stroke-dashoffset="-16"/><path id="${p}d3" d="${d[2]}" stroke="${L.mut || L.bung}" stroke-linecap="round"/>${DEO[c.duoi].ve ? `<g id="${p}d4" transform="${d[3]}" stroke="none">${DEO[c.duoi].ve()}</g>` : ""}</g>`;
  }
  const GOC = { nam: [304, 150], dung: [196, 304, 26] };

  // hai tay gác lên mép (cuốn lịch, tờ giấy, phiếu)
  function mauTay(c) {
    const L = LONG[c.long], A = AO[c.ao];
    return { tay: A.vai && !A.ngan && !A.phong ? A.tay : L.long === "#FFF9F0" || L.mat ? L.minh : L.long, ban: L.chan || L.bung, ngon: L.ngon || "#D9A77A", gau: A.gau };
  }
  function gac(c, p, id, x) {
    const m = mauTay(c), v = VOS[c.vo][id.at(-1)];
    if (v) return `<g class="chan" id="${p}${id}"><g transform="translate(${x} 0)">${hinh("M66 178V190A23 21 0 0 0 112 190V178Q112 164 89 164Q66 164 66 178Z", m.tay)}${hinh("M65 183V190A24 22 0 0 0 113 190V183Q89 170 65 183Z", v.mau)}${v.cham ? tron(78, 195, 3.6, v.soc) + tron(91, 189, 3.6, v.soc) + tron(103, 197, 3.6, v.soc) + tron(90, 204, 3.6, v.soc) : net("M69 194Q89 184 109 194M75 205Q89 198 103 205", v.soc, 4.5)}${net("M67 181Q89 169 111 181", v.co, 8)}</g></g>`;
    return `<g class="chan" id="${p}${id}"><g transform="translate(${x} 0)"><path d="M66 178V190A23 21 0 0 0 112 190V178Q112 164 89 164Q66 164 66 178Z" fill="${m.tay}"/><path d="M66 188V191A23 21 0 0 0 112 191V188Q89 176 66 188Z" fill="${m.ban}"/><path d="M81 200V207M97 200V207" stroke="${m.ngon}" stroke-width="3" stroke-linecap="round"/>${m.gau ? net("M69.500 178.500Q89 168 108.500 178.500", m.gau[1], 5) + net("M69.500 185Q89 174 108.500 185", m.gau[0], 6) : ""}</g></g>`;
  }
  // tay giơ lên (đập tay, liếm chân, khều len): cánh tay nối từ VAI tới bàn tay, thịt = lòng bàn tay
  const VAI = { T: [92, 174], P: [208, 174] };
  function gio(c, thit, ben) {
    const m = mauTay(c), v = VOS[c.vo][ben];
    if (v) return `<path stroke="#5B3117" stroke-opacity=".3" stroke-width="47" stroke-linecap="round"/><path stroke="${m.tay}" stroke-width="42" stroke-linecap="round"/><g>${hinh("M-22.500 -4A22.500 22.500 0 1 0 22.500 -4Q0 -14 -22.500 -4Z", v.mau)}${v.cham ? tron(-9, 2, 3.4, v.soc) + tron(7, 0, 3.4, v.soc) + tron(0, 11, 3.4, v.soc) : net("M-19 2Q0 -7 19 2M-14 12Q0 4 14 12", v.soc, 4.5)}${net("M-20 -7Q0 -17 20 -7", v.co, 8)}</g>`;
    return `<path stroke="#5B3117" stroke-opacity=".3" stroke-width="47" stroke-linecap="round"/><path stroke="${m.tay}" stroke-width="42" stroke-linecap="round"/><g><path d="M-21.500 -4A21.500 21.500 0 1 0 21.500 -4Q0 -14 -21.500 -4Z" fill="${m.ban}"/>${thit ? `<g fill="#FF9DAE"><ellipse cx="0" cy="1" rx="9" ry="7"/><circle cx="-10.500" cy="9.500" r="4"/><circle cx="0" cy="13.500" r="4"/><circle cx="10.500" cy="9.500" r="4"/></g>` : `<path d="M-7.500 9V17M7.500 9V17" stroke="${m.ngon}" stroke-width="3" stroke-linecap="round"/>`}${m.gau ? net("M-18.500 -8Q0 -17 18.500 -8", m.gau[0], 6) : ""}</g>`;
  }
  const BUOM = `<g id="canhBuom"><path d="M0 -2C-6 -16 -22 -18 -22 -7C-22 0 -10 2 0 0C-12 2 -18 8 -14 13C-9 17 -2 9 0 2Z" fill="#7C6BE0"/><path d="M0 -2C6 -16 22 -18 22 -7C22 0 10 2 0 0C12 2 18 8 14 13C9 17 2 9 0 2Z" fill="#7C6BE0"/><g fill="#FFD45C"><circle cx="-14" cy="-8" r="3.500"/><circle cx="14" cy="-8" r="3.500"/></g></g><path d="M0 -8V9M0 -8Q-3 -14 -6 -14M0 -8Q3 -14 6 -14" fill="none" stroke="#3E2012" stroke-width="2.800" stroke-linecap="round"/>`;
  const LEN = `<circle r="17" fill="#FF7FA3"/><path d="M-15 -6Q0 -14 14 -8M-17 2Q0 -8 17 1M-13 10Q0 0 15 9M-6 -15Q-12 0 -4 16M6 -16Q12 0 5 16" fill="none" stroke="#E4557F" stroke-width="2.600" stroke-linecap="round"/>`;
  const haiTay = (c, p = "") => gac(c, p, "chanT", 0) + gac(c, p, "chanP", 122);
  function nam(c, p = "", tinh, ve) {
    const L = LONG[c.long], A = AO[c.ao], S = SAU[c.sau] || {};
    let da = hinh("M130 50H350V180H130Z", A.vai || L.minh);
    if (A.vai) da += A.vaiHoa();
    else if (L.minhSoc) da += net("M252 56Q250 82 262 100M284 62Q280 92 294 112M314 84Q308 112 322 134", L.minhSoc, 11);
    else if (L.dom) da += bau(268, 78, 34, 24, L.dom[0]) + bau(326, 146, 30, 26, L.dom[1]);
    else if (L.vet) da += bau(300, 178, 44, 26, L.vet);
    if (S.phu) da += S.phu();
    da += bau(150, 126, 108, 82, A.vai ? "#5B3117" : L.minhSoc || L.bongMinh || "#1E1A26", 'opacity=".28"');
    return (S.nam ? S.nam() : "") + duoi(c, p, GOC.nam) + `<g class="minh"><clipPath id="${p}minh"><path d="${MINH}"/></clipPath><g clip-path="url(#${p}minh)">${da}</g></g>` +
      hinh("M72 178Q74 140 150 140Q226 140 228 178Z", A.vai || L.minh) + (S.truoc ? S.truoc(true) : "") + (CO[c.co].ve ? CO[c.co].ve(true) : "") + dau(c, p, tinh, ve) + haiTay(c, p) + ban(c, 23, 180, .92) + (p || tinh ? "" : '<g id="gioT"></g><g id="gioP"></g><g id="vatLa"></g>');
  }
  // dang (chỉ dùng cho ảnh chụp): T, P = đường tay từ vai qua các điểm tới bàn tay; truoc = những tay vẽ đè lên mặt;
  // chuV = tay giơ hai ngón; ve = nét mặt; nga = nghiêng đầu; nhay = nhảy lên; mon = đồ cầm trước bụng
  // khop: để sẵn các nhóm rỗng (sauT, sauP, mon, nga, ban, truocT, truocP) cho sổ tiết kiệm tự vẽ tay và đầu theo từng khung hình
  function tayDang(c, ben, diem, { chuV, to } = {}) {
    const L = LONG[c.long], A = AO[c.ao], v = VOS[c.vo][ben], ch = v?.mau || L.chan || L.bung, ng = L.ngon || "#D9A77A";
    const ds = [[ben === "T" ? 114 : 186, 198], ...diem], d = "M" + ds.map((q) => q.map((n) => +n.toFixed(1)).join(" ")).join("L"), [a, b] = ds.at(-2), [x, y] = ds.at(-1), g = Math.atan2(y - b, x - a) * 180 / Math.PI - 90;
    const giua = (t) => `${(a + (x - a) * t).toFixed(1)} ${(b + (y - b) * t).toFixed(1)}`, vai = ds[0], ngan = `M${vai.join(" ")}L${(vai[0] + (ds[1][0] - vai[0]) * .4).toFixed(1)} ${(vai[1] + (ds[1][1] - vai[1]) * .4).toFixed(1)}`;
    return net(d, "#5B3117", 33, 'stroke-opacity=".22"') + net(d, L.long, 29) + (A.phong ? bau(vai[0], vai[1] + 3, 21, 18, A.tay) : A.tay ? net(A.ngan ? ngan : "M" + [...ds.slice(0, -1).map((q) => q.map((n) => +n.toFixed(1)).join(" ")), giua(.72)].join("L"), A.gau ? A.gau[0] : A.tay, 34) + (A.gau ? net("M" + [...ds.slice(0, -1).map((q) => q.map((n) => +n.toFixed(1)).join(" ")), giua(.56)].join("L"), A.tay, 34) : "") : "") +
      `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${to ? 1.22 : 1})">${chuV ? net("M-5 6L-9 25M5 6L9 25", "#5B3117", 15, 'stroke-opacity=".22"') + net("M-5 6L-9 25M5 6L9 25", ch, 11.5) : ""}${tron(0, 2, 15.5, ch)}${v ? net("M-13 -7Q0 -13 13 -7", v.co, 6.5) + (chuV ? "" : net("M-12 4Q0 -2 12 4", v.soc, 4)) : chuV ? "" : net("M-5 9V15M5 9V15", ng, 3)}</g>`;
  }
  function dung(c, p = "", tinh, boDau, dang) {
    const L = LONG[c.long], A = AO[c.ao], ch = L.chan || L.bung, ng = L.ngon || "#D9A77A", V = VOS[c.vo];
    const chan0 = (x) => { const v = V[x < 150 ? "cT" : "cP"]; return `<rect x="${x}" y="282" width="42" height="66" rx="20" fill="${A.quan || L.long}"/>` + (v ? hinh(`M${x} 317H${x + 42}V330A21 19 0 0 1 ${x} 330Z`, v.mau) + net(`M${x + 4} 329H${x + 38}M${x + 7} 339H${x + 35}`, v.soc, 4.5) + net(`M${x + 3} 317H${x + 39}`, v.co, 8) : hinh(`M${x} 326H${x + 42}V330A21 19 0 0 1 ${x} 330Z`, ch) + net(`M${x + 14} 338V344M${x + 28} 338V344`, ng, 3)); };
    const banTay = (v) => (v ? tron(80, 249, 15.5, v.mau) + (v.cham ? tron(75, 251, 3, v.soc) + tron(85, 253, 3, v.soc) : net("M70 249L86 260", v.soc, 4)) + net("M79 233L97 245", v.co, 7.5) : tron(80, 249, 14.500, ch) + net("M74 255L71 260M82 257L81 262", ng, 3));
    const chan = (x) => (dang?.nhay ? `<g transform="rotate(${x < 150 ? 26 : -26} ${x + 21} 288)">${chan0(x)}</g>` : chan0(x));
    const S = SAU[c.sau] || {}, khop = dang?.khop, ve1 = (ben) => tayDang(c, ben, dang[ben], { chuV: dang.chuV === ben, to: dang.truoc?.includes(ben) });
    const tay = (id) => khop ? `<g id="${p}sau${id.at(-1)}"></g>` : dang ? (dang.truoc?.includes(id.at(-1)) ? "" : ve1(id.at(-1))) : `<g class="chan" id="${p}${id}">` + ((s) => id === "chanP" ? lat(s) : s)(net("M114 198L82 246", L.long, 29) + (V.T ? "" : banTay()) + (A.phong ? bau(108, 202, 21, 18, A.tay) : A.tay ? net(A.ngan ? "M114 198L102 216" : "M114 198L88 237", A.gau ? A.gau[0] : A.tay, 34) + (A.gau ? net("M114 198L92 231", A.tay, 34) : "") : "") + (V.T ? banTay(V[id.at(-1)]) : "")) + "</g>";
    const than = hinh(THAN, L.long) + (L.minhSoc && !A.ve ? net("M100 226Q112 226 118 232M97 252Q110 252 116 257M200 226Q188 226 182 232M203 252Q190 252 184 257", L.soc, 9) : "") + (L.dom ? bau(186, 270, 26, 34, L.dom[0], `clip-path="url(#${p}than)"`) + bau(104, 220, 20, 28, L.dom[1], `clip-path="url(#${p}than)"`) : "") + bau(150, 262, 34, 44, L.mat ? L.minh : L.bung);
    const bong = (nho) => bau(150, 349, nho ? 60 : 92, nho ? 7 : 10, "#4A2A17", 'opacity=".16"');
    const dauMeo = boDau ? "" : dang?.nga ? `<g transform="rotate(${dang.nga} 150 178)">${dau(c, p, tinh, dang.ve)}</g>` : dau(c, p, tinh, dang?.ve);
    const bayLen = dang?.nhay ? ['<g transform="translate(0 -16)">', "</g>"] : ["", ""];
    return bong(dang?.nhay) + bayLen[0] + (S.dung ? S.dung() : "") + duoi(c, p, GOC.dung) + `<clipPath id="${p}than"><path d="${THAN}"/></clipPath><g class="nguoi">` + chan(104) + chan(154) + than + (A.ve ? A.ve(p, !!dang) : "") + (dang ? "" : ((b) => b + lat(b))(net("M114 198L84 243", "#2A1408", A.tay && !A.ngan && !A.phong ? 43 : 38, `opacity=".14" clip-path="url(#${p}than)"`))) + tay("chanT") + tay("chanP") + (S.truoc ? S.truoc() : "") + (CO[c.co].ve ? CO[c.co].ve() : "") + (dang?.mon || "") + "</g>" + (khop ? `<g id="${p}mon"></g><g id="${p}nga">${dauMeo}</g><g id="${p}ban"></g><g id="${p}truocT"></g><g id="${p}truocP"></g>` : dauMeo + (dang?.truoc || []).map(ve1).join("")) + bayLen[1] + (boDau || khop ? "" : ban(c, 284, 352, 1.12));
  }
  // nhìn từ sau lưng, vai vác tay nải: dùng cho ngày mèo bỏ nhà đi
  function lung(c) {
    const L = LONG[c.long], A = AO[c.ao], ao = A.tay && A.vai, V = VOS[c.vo], ch = L.chan || L.bung;
    const chan = (x, id) => `<g class="buoc ${id}"><rect x="${x}" y="272" width="42" height="74" rx="20" fill="${A.quan || L.long}"/>${hinh(`M${x} 326H${x + 42}V328A21 19 0 0 1 ${x} 328Z`, V["c" + id.toUpperCase()]?.mau || ch)}</g>`;
    const [tT, tP] = L.dom || [L.taiNgoai || L.long, L.taiNgoai || L.long];
    const tai = (m) => hinh("M71 88C60 56 63 30 72 21C84 20 108 36 124 52Z", m, `stroke="${m}" stroke-width="10" stroke-linejoin="round"`);
    const da = hinh("M40 30H260V190H40Z", L.long) + (L.dom ? hinh("M40 30H140Q146 88 104 104Q70 112 40 100Z", L.dom[0]) + hinh("M178 30H260V130Q214 120 196 92Q174 66 178 30Z", L.dom[1]) : "") + (L.soc ? net("M150 36V92M122 38Q124 64 131 80M178 38Q176 64 169 80M44 108Q66 107 82 116M46 134Q64 131 80 137M256 108Q234 107 218 116M254 134Q236 131 220 137", L.soc, 10) : "");
    const than = hinh(THAN, ao || L.long) + (["len", "vayhong", "congchua", "aodai"].includes(c.ao) ? A.ve("lung") : ao ? "" : (L.soc ? net("M112 214Q150 228 188 214M103 244Q150 260 197 244M100 276Q150 292 200 276", L.soc, 10) : "") + (L.dom ? bau(178, 262, 30, 38, L.dom[0], `clip-path="url(#lungthan)"`) : ""));
    const nai = `<g class="nai">${net("M222 262L262 82", "#8A5A33", 9)}${hinh("M262 74C244 60 234 48 240 40Q252 44 262 60Q272 44 286 42C290 50 280 62 264 74Z", "#D8394C")}${hinh("M262 62C300 62 318 92 312 122C306 150 284 160 262 160C240 160 218 150 212 122C206 92 224 62 262 62Z", "#E8505F")}${cham([[240, 92], [266, 84], [290, 100], [232, 122], [260, 116], [288, 132], [252, 144]], "#fff", 5.5)}</g>`;
    return bau(150, 349, 84, 10, "#4A2A17", 'opacity=".2"') + chan(104, "t") + chan(154, "p") + `<clipPath id="lungthan"><path d="${THAN}"/></clipPath>${than}${SAU[c.sau]?.dung ? SAU[c.sau].dung() : ""}` +
      net("M114 200L88 246", A.tay || L.long, 32) + tron(85, 250, 15, V.T?.mau || ch) + nai + net("M186 200L212 232L222 250", A.tay || L.long, 32) + tron(222, 254, 16, V.P?.mau || ch) +
      `<g class="duoi-lung">${net("M150 300C150 334 214 340 224 306C232 276 204 262 214 236", L.duoi || L.minh, 25)}${net("M214 246Q210 240 214 236", L.mut || L.bung, 25)}</g>` +
      `<g class="dau-lung">${tai(tT)}${lat(tai(tP))}<clipPath id="lungdau"><path d="${DAU}"/></clipPath><g clip-path="url(#lungdau)">${da}</g>${MU[c.mu].ve ? MU[c.mu].ve() : ""}</g>`;
  }
  const KHUNG = { nam: "0 0 360 214", dung: "-20 -46 340 412" };
  return { nam, dung, lung, dau, haiTay, gio, tayDang, VAI, BUOM, LEN, duong, GOC, KHUNG, LOAI, MAC_DINH, NEN, THAN, but: { net, hinh, tron, bau, lat, hoa, no, moc, cham, LUNG, TAM } };
})();
