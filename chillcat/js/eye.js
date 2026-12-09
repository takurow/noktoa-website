/* MVをサイトの中で再生する（2026-12-10）
   data-yt を持つもの（MV一覧・新曲のMV・瞳孔の奥の「Watch full」）を押すと、YouTube（nocookie）をダイアログで流す。
   猫の目に入っていく動きはスクロールの場面（js/gl.js・js/main.js）が受け持つ。 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);

  /* ---------- MV一覧：サイトの中で再生 ---------- */
  const dlg = $("#mvplay");
  const frame = $("#mvplay-frame");
  function openMV(id, title) {
    if (!dlg) { open(`https://youtu.be/${id}`, "_blank", "noopener"); return; }
    frame.innerHTML = "";
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
    f.title = `${title} のミュージックビデオ`;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    frame.appendChild(f);
    $("#mvplay-title").textContent = title;
    $("#mvplay-yt").href = `https://youtu.be/${id}`;
    const pv = $("#pro-video"); if (pv && !pv.paused) { pv.pause(); dlg.dataset.resume = "1"; }   // 瞳孔の奥のMVと音が重ならないように
    dlg.showModal();
  }
  if (dlg) {
    dlg.addEventListener("close", () => {
      frame.innerHTML = "";
      const pv = $("#pro-video");
      if (dlg.dataset.resume && pv) { delete dlg.dataset.resume; pv.play().catch(() => {}); }
    });
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-yt]");
    if (!b) return;
    e.preventDefault();
    openMV(b.dataset.yt, b.dataset.title);
  });
})();

/* MV一覧：最初の6本だけ見せ、残りは押してから */
(() => {
  const b = document.getElementById("mvs-more"), g = document.getElementById("mvs-grid");
  if (!b || !g) return;
  b.addEventListener("click", () => {
    const open = g.classList.toggle("is-all");
    b.setAttribute("aria-expanded", String(open));
    b.textContent = open ? "6本に戻す" : `ほかの${g.querySelectorAll(".is-more").length}本も見る`;
    if (!open) document.getElementById("mvs").scrollIntoView({ block: "start" });
  });
})();
