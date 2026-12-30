"use strict";
// Cất một tờ lịch và các món gửi kèm vào máy. Dùng chung cho sw.js (thông báo tới) và app.js (lấy bù lúc mở app).
self.catTo = async ({ kem, ...thu }) => {
  const cho = (duong) => new URL(duong, new URL("./", self.location.href)).href;
  const doKem = await caches.open("kem");
  for (const [loai, mon] of Object.entries(kem || {})) if (mon?.id) await doKem.put(cho(`kem/${loai}/${mon.id}.json`), new Response(JSON.stringify(mon)));
  await (await caches.open("thu")).put(cho(`thu/${thu.ngay}.json`), new Response(JSON.stringify(thu), { headers: { "Content-Type": "application/json" } }));
};
