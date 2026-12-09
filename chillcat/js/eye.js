/* 猫の目に吸い込まれて MV へ（2026-12-10 試作）
   ENTER → ロゴの瞳孔（76.9%, 64.0%）へ寄る → 瞳の黒で一度暗くなる → 虹彩が開いて「KILL’EM ALL」の冒頭が始まる
   「サイトへ」・下へスクロール・Esc・再生の終わりで本編へ。動きなしで見る人には使わない（main.js が呼ばない）。
   MV一覧（#mvs）はサイトの中で YouTube（nocookie）を再生する。 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  // 瞳孔の中心（ロゴ 1724×2000 の 1326, 1280 を実測）。虹彩の幅は約4.9%、瞳孔は約1.9%
  const EYE_X = 0.7691, EYE_Y = 0.640;

  /* ---------- 入口：目に入る ---------- */
  const gate = $("#gate");
  const logo = $(".gate__logo", gate);
  const layer = $("#eyemv");
  const video = $("#eyemv-video");
  const iris = $("#eyemv-iris");
  let done = null, leaving = false, armed = false;

  function eyeDive(onDone) {
    if (!gate || !layer || !video) { onDone(); return; }
    done = onDone;
    // クリックの瞬間に音つきで再生を始める（ブラウザの自動再生の制限はこの操作で外れる）。冒頭の約1秒は黒
    video.muted = false; video.currentTime = 0;
    const p = video.play();
    if (p && p.catch) p.catch(() => { video.muted = true; video.play().catch(() => {}); layer.classList.add("is-muted"); });

    const r = logo.getBoundingClientRect();
    const ex = r.left + r.width * EYE_X, ey = r.top + r.height * EYE_Y;
    // 瞳孔の幅で画面の対角線を覆うまで寄せる（黄の虹彩を抜けて、最後は瞳の黒に着く）
    const eyeD = r.width * 0.019;
    const diag = Math.hypot(innerWidth, innerHeight);
    const k = (diag / eyeD) * 1.15;
    logo.style.transformOrigin = `${EYE_X * 100}% ${EYE_Y * 100}%`;
    const dx = innerWidth / 2 - ex, dy = innerHeight / 2 - ey;
    gate.classList.add("is-diving");

    // 倍率は対数で進める（線形だと最初の一瞬で黒に飛ぶ）。目の位置は前半で画面の中心へ
    const DUR = 1500, lnK = Math.log(k), t0 = performance.now();
    const easeIn = t => t * t * (1.6 - 0.6 * t);
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    (function step(now) {
      const t = Math.min(1, (now - t0) / DUR);
      const s = Math.exp(lnK * easeIn(t)), m = easeOut(Math.min(1, t * 1.6));
      logo.style.transform = `translate(${(dx * m).toFixed(1)}px, ${(dy * m).toFixed(1)}px) scale(${s.toFixed(3)})`;
      if (t < 1) requestAnimationFrame(step);
      else {
        layer.hidden = false;
        requestAnimationFrame(() => layer.classList.add("is-open"));
        armed = true;
      }
    })(t0);
  }

  function exitToSite() {
    if (leaving || !done) return;
    leaving = true; armed = false;
    layer.classList.add("is-leaving");
    // 音は1秒で下げてから止める
    const v0 = video.volume, t0 = performance.now();
    (function fade(t) {
      const q = Math.min(1, (t - t0) / 1000);
      video.volume = v0 * (1 - q);
      if (q < 1) requestAnimationFrame(fade); else video.pause();
    })(t0);
    done();
    setTimeout(() => { layer.hidden = true; layer.classList.remove("is-open", "is-leaving"); gate.classList.remove("is-diving"); }, 1300);
  }

  if (layer) {
    $("#eyemv-site").addEventListener("click", exitToSite);
    $("#eyemv-sound").addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.paused) video.play().catch(() => {});
      layer.classList.toggle("is-muted", video.muted);
    });
    $("#eyemv-full").addEventListener("click", () => {
      exitToSite();
      setTimeout(() => openMV("k_2j41fOmAE", "KILL’EM ALL"), 700);
    });
    video.addEventListener("ended", exitToSite);
    addEventListener("wheel", e => { if (armed && e.deltaY > 8) exitToSite(); }, { passive: true });
    let ty = null;
    addEventListener("touchstart", e => { ty = e.touches[0].clientY; }, { passive: true });
    addEventListener("touchmove", e => { if (armed && ty !== null && ty - e.touches[0].clientY > 40) exitToSite(); }, { passive: true });
    addEventListener("keydown", e => { if (armed && (e.key === "Escape" || e.key === "ArrowDown" || e.key === " " || e.key === "PageDown")) { e.preventDefault(); exitToSite(); } });
  }
  window.eyeDive = eyeDive;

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
    dlg.showModal();
  }
  if (dlg) {
    dlg.addEventListener("close", () => { frame.innerHTML = ""; });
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
