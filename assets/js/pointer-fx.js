/*
 * Pointer-reactive background: a constellation/graph trail.
 *
 * As the pointer moves, small nodes are dropped along its path. Nearby nodes
 * get a connecting line drawn between them, and everything fades out over
 * about a second. Colour is read from the site's own --global-link-color
 * custom property, so it automatically matches whichever theme (and light/
 * dark mode) the visitor has selected — see _sass/theme/*.scss.
 *
 * Respects prefers-reduced-motion (bails out entirely) and only reacts to
 * mouse/pen input, not touch.
 */
(function () {
  "use strict";

  var canvas = document.getElementById("pointer-fx-canvas");
  if (!canvas) return;

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var pixelRatio = 1;

  function resize() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * pixelRatio);
    canvas.height = Math.round(window.innerHeight * pixelRatio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // -- theme-aware accent colour, cached and refreshed on theme changes --
  var accentRGB = [47, 127, 147]; // fallback: the default theme's primary color

  function hexToRgb(hex) {
    hex = hex.trim().replace("#", "");
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    if (hex.length !== 6) return null;
    var num = parseInt(hex, 16);
    if (isNaN(num)) return null;
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function refreshAccent() {
    var raw = getComputedStyle(document.documentElement).getPropertyValue(
      "--global-link-color"
    );
    var rgb = raw && hexToRgb(raw);
    if (rgb) accentRGB = rgb;
  }
  refreshAccent();

  // The site's theme toggle flips [data-theme] on <html>; watch for that
  // (and any class-based toggle) so the trail updates without a reload.
  if (window.MutationObserver) {
    new MutationObserver(refreshAccent).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
  }

  // -- node system --
  var nodes = [];
  var maxNodes = 70;
  var spawnSpacing = 22; // px travelled between spawns
  var linkDistance = 110; // px: max distance for a connecting line
  var previousPoint = null;
  var carriedDistance = 0;

  function addNode(x, y) {
    nodes.push({
      x: x,
      y: y,
      life: 1,
      decay: 0.006 + Math.random() * 0.006,
    });
    if (nodes.length > maxNodes) {
      nodes.splice(0, nodes.length - maxNodes);
    }
  }

  function onPointerMove(e) {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
      return;
    }

    if (!previousPoint) {
      previousPoint = { x: e.clientX, y: e.clientY };
      return;
    }

    var dx = e.clientX - previousPoint.x;
    var dy = e.clientY - previousPoint.y;
    var distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 0.5) return;

    var available = carriedDistance + distance;
    var count = Math.min(Math.floor(available / spawnSpacing), 10);

    for (var i = 0; i < count; i++) {
      var travelled = spawnSpacing * (i + 1) - carriedDistance;
      var progress = Math.min(travelled / distance, 1);
      addNode(previousPoint.x + dx * progress, previousPoint.y + dy * progress);
    }

    carriedDistance =
      count >= 10 ? 0 : available - count * spawnSpacing;
    previousPoint = { x: e.clientX, y: e.clientY };
  }

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", function () {
    previousPoint = null;
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i];
        var b = nodes[j];
        var ddx = a.x - b.x;
        var ddy = a.y - b.y;
        var dist = Math.sqrt(ddx * ddx + ddy * ddy);
        if (dist >= linkDistance) continue;

        var strength = (1 - dist / linkDistance) * Math.min(a.life, b.life);
        if (strength <= 0.01) continue;

        ctx.strokeStyle =
          "rgba(" + accentRGB.join(",") + "," + (strength * 0.5).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    for (var k = 0; k < nodes.length; k++) {
      var n = nodes[k];
      ctx.beginPath();
      ctx.fillStyle =
        "rgba(" + accentRGB.join(",") + "," + (n.life * 0.85).toFixed(3) + ")";
      ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      n.life -= n.decay;
    }

    nodes = nodes.filter(function (n) {
      return n.life > 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
})();
