"use strict";
// Sổ của app: mọi tờ lịch và món gửi kèm nằm chung một tệp trong máy, đọc một lần là đủ (cuối năm có hơn 360 tờ).
// Dùng chung cho sw.js (thông báo tới) và app. Mỗi lần chỉ một bên được ghi, để không đè mất của nhau.
self.So = (() => {
  const TEP = new URL("./so.json", self.location.href).href, trong = () => ({ thu: {}, kem: {} });
  let nho = null; // bản đang giữ trong bộ nhớ
  // chờ lượt tối đa 2,5 giây: iPhone có thể đang đóng băng bên giữ lượt
  const lanLuot = async (viec) => {
    if (!self.navigator.locks || !self.AbortSignal?.timeout) return viec();
    let toiLuot = false;
    try { return await self.navigator.locks.request("so", { signal: AbortSignal.timeout(2500) }, () => { toiLuot = true; return viec(); }); } catch (loi) { if (toiLuot) throw loi; return viec(); }
  };
  async function mo() {
    const co = await (await caches.open("so")).match(TEP);
    return co ? co.json().catch(trong) : null;
  }
  const ghi = async (d) => (await caches.open("so")).put(TEP, new Response(JSON.stringify(d), { headers: { "Content-Type": "application/json" } }));
  // Bản trước cất mỗi tờ một tệp: gom hết vào sổ rồi mới dọn
  async function chuyenCu() {
    const d = trong(), cu = (await caches.keys()).filter((x) => x === "thu" || x === "kem");
    if (!cu.length) return d;
    const doc = async (ten) => { if (!cu.includes(ten)) return []; const k = await caches.open(ten); return Promise.all((await k.keys()).map(async (q) => [q.url, await (await k.match(q)).json()])); };
    for (const [, x] of await doc("thu")) d.thu[x.ngay] = x;
    for (const [url, x] of await doc("kem")) (d.kem[url.split("/").at(-2)] ??= {})[x.id] = x;
    await ghi(d);
    for (const ten of cu) await caches.delete(ten);
    return d;
  }
  async function doc() {
    if (!("caches" in self)) return trong();
    return nho ??= mo().then((d) => d ?? lanLuot(async () => (await mo()) ?? chuyenCu())).catch((loi) => { nho = null; throw loi; });
  }
  const sua = (viec) => lanLuot(async () => {
    if (!("caches" in self)) return;
    const d = (await mo()) ?? await chuyenCu();
    viec(d); await ghi(d);
    nho = Promise.resolve(d);
  });
  return {
    thu: async () => Object.values((await doc()).thu).sort((a, b) => (a.ngay < b.ngay ? -1 : 1)),
    kem: async (loai) => Object.values((await doc()).kem[loai] ?? {}),
    // cất các tờ vừa tới, kèm các món của tờ đó
    cat: (ds) => sua((d) => { for (const { kem, may, ...x } of ds) { d.thu[x.ngay] = x; for (const [loai, mon] of Object.entries(kem ?? {})) if (mon?.id) (d.kem[loai] ??= {})[mon.id] = mon; } }),
    catMon: (loai, ds) => sua((d) => { for (const x of ds) (d.kem[loai] ??= {})[x.id] = x; }),
    boThu: (ds) => sua((d) => { for (const ngay of ds) delete d.thu[ngay]; }),
    boMon: (loai, id) => sua((d) => { delete d.kem[loai]?.[id]; }),
    xoaHet: () => sua((d) => { d.thu = {}; d.kem = {}; }),
    quen() { nho = null; }, // sw.js vừa ghi: lần sau đọc lại từ máy
  };
})();
