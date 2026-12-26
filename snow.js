/* 12STORIES seasonal snow — Christmas/New Year winter overlay.
   Auto-off after 2 Jan 2027 (IST). Pointer-events none: clicks/scroll untouched. */
(function () {
  "use strict";
  if (new Date() > new Date("2027-01-03T00:00:00+05:30")) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.getElementById("snow12")) return;

  var canvas = document.createElement("canvas");
  canvas.id = "snow12";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55;";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, flakes = [], raf = null, t = 0;

  function makeFlakes() {
    var count = Math.max(35, Math.min(90, Math.round(W / 16)));
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 2.2,
        speed: 0.35 + Math.random() * 0.85,
        sway: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.45,
        gold: Math.random() < 0.18
      });
    }
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    makeFlakes();
  }

  function frame() {
    t += 0.008;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed;
      f.x += Math.sin(t * 2 + f.phase) * f.sway * 0.35;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4;
      if (f.x < -4) f.x = W + 4;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.gold
        ? "rgba(232,201,116," + f.alpha + ")"
        : "rgba(255,255,255," + f.alpha + ")";
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf) raf = requestAnimationFrame(frame); }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  window.addEventListener("resize", resize);

  resize();
  start();
})();
