// Kiểm tra trước khi đưa trang lên. Hỏng chỗ nào thì dừng, trang đang chạy giữ nguyên.
// Quan trọng nhất: đổi tệp mà quên tăng số VO trong sw.js thì điện thoại sẽ giữ mãi bản cũ.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const WEB = process.env.WEB ?? "https://chipheo2001.github.io/phu-ba-365/", loi = [];
const doc = (t) => readFileSync(t, "utf8"), sw = doc("sw.js"), soVo = (s) => Number(s.match(/const VO = "vo-(\d+)"/)?.[1]);
const TEP = [...sw.split("const TEP = [")[1].split("];")[0].matchAll(/"([^"]+)"/g)].map((x) => (x[1] === "./" ? "index.html" : x[1]));
for (const t of readdirSync(".").filter((x) => x.endsWith(".js"))) {
  try { execFileSync(process.execPath, ["--check", t], { stdio: "pipe" }); } catch (e) { loi.push(`${t} sai cú pháp: ${String(e.stderr).split("\n").slice(0, 3).join(" ")}`); }
}
for (const t of TEP) if (!existsSync(t)) loi.push(`sw.js nhắc tới ${t} nhưng không có tệp này`);
for (const t of readdirSync(".").filter((x) => /\.(js|css)$/.test(x) && x !== "sw.js")) if (!TEP.includes(t)) loi.push(`${t} chưa có trong danh sách TEP của sw.js`);
for (const [, t] of doc("index.html").matchAll(/<(?:script src|link [^>]*href)="([^":]+)"/g)) if (!existsSync(t)) loi.push(`index.html gọi ${t} nhưng không có tệp này`);
// TRUOC = mã commit ngay trước lần đẩy này: so với nó. Không có thì so với trang đang chạy.
const TRUOC = /^[0-9a-f]{40}$/.test(process.env.TRUOC ?? "") && !/^0+$/.test(process.env.TRUOC) ? process.env.TRUOC : null;
const lay = async (t) => {
  if (TRUOC) { try { return execFileSync("git", ["show", `${TRUOC}:${t}`], { maxBuffer: 2 ** 26, stdio: ["ignore", "pipe", "ignore"] }); } catch { return null; } }
   const r = await fetch(`${WEB}${t}?kiem=${Date.now()}`, { cache: "no-store" }); return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
};
const swCu = await lay("sw.js");
if (!swCu) console.log("Không lấy được bản trước, bỏ qua bước so phiên bản.");
else {
  const cu = soVo(swCu.toString()), moi = soVo(sw), khac = [];
  for (const t of ["sw.js", ...TEP]) if (existsSync(t) && !readFileSync(t).equals((await lay(t)) ?? Buffer.alloc(0))) khac.push(t);
  console.log(`Bản trước vo-${cu}, bản này vo-${moi}, ${khac.length} tệp đổi: ${khac.join(", ") || "không có"}`);
  if (khac.length && !(moi > cu)) loi.push(`Có tệp đổi nhưng VO vẫn là vo-${moi}. Tăng số VO trong sw.js lên ${cu + 1}.`);
}
if (loi.length) { for (const x of loi) console.log(`::error::${x}`); process.exit(1); }
console.log("Ổn.");
