// Home page: the tapered title and the L frame drawn behind the content. Loaded by overrides/home.html only.

// TaperTitle: one span per letter, weight from 720 to 160; spaces count as letters.
(function () {
  document.querySelectorAll("[data-taper]").forEach(function (el) {
    var text = el.textContent, n = text.length, html = "", i = 0;
    text.split(" ").forEach(function (word, w, words) {
      html += '<span class="w">';
      for (var c = 0; c < word.length; c++, i++) html += '<span style="font-weight:' + Math.round(720 - 560 * i / (n - 1)) + '">' + word[c] + "</span>";
      html += "</span>";
      if (w < words.length - 1) { html += '<span class="sp" style="font-weight:' + Math.round(720 - 560 * i / (n - 1)) + '"> </span>'; i++; }
    });
    el.innerHTML = html;
  });
})();

// The L frame of the page: stem, waveform carried by the stem, ribbon into the LuxDSP ChipBlock, light out of it,
// columns of the systems, foot with the chip. Redrawn on resize, so the stem follows the document.
(function () {
  var ACCENT = "#61a4a1", LINE = "#6b727a", T1 = "#eef0f2";
  var home = document.getElementById("home"), svg = document.getElementById("frame");

  function rect(el) {
    var r = el.getBoundingClientRect(), h = home.getBoundingClientRect();
    return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height, r: r.right - h.left, b: r.bottom - h.top };
  }
  function chipPins(cx, cy, s) {
    var pw = Math.max(1.6, s * .055), pl = Math.max(3, s * .12), gap = s * .2, off = Math.max(2, s * .06), out = "";
    [-1, 0, 1].forEach(function (k) {
      out += '<rect x="' + (cx + k * gap - pw / 2) + '" y="' + (cy - s / 2 - off - pl) + '" width="' + pw + '" height="' + pl + '" rx="' + pw / 2 + '"/>';
      out += '<rect x="' + (cx + k * gap - pw / 2) + '" y="' + (cy + s / 2 + off) + '" width="' + pw + '" height="' + pl + '" rx="' + pw / 2 + '"/>';
    });
    return out + '<rect x="' + (cx - s / 2) + '" y="' + (cy - s / 2) + '" width="' + s + '" height="' + s + '" rx="' + s * .27 + '"/>';
  }

  function draw() {
    var phone = window.innerWidth < 600;
    var W = home.clientWidth, H = home.scrollHeight;
    var sw = phone ? 40 : 66, x0 = phone ? 0 : 18, k = sw / 44, x1 = x0 + sw, top = 12;
    var ay = H - (phone ? 46 : 58), tx = x0 + 130 * k;
    var cs = phone ? 44 : 46, cx = W - Math.max(sw * 2.6, W * .09);
    svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var s = "";
    s += '<defs>' +
      '<linearGradient id="rib" gradientUnits="userSpaceOnUse" x1="0" y1="' + top + '" x2="0" y2="' + ay + '"><stop offset="0" stop-color="#f6f7f9"/><stop offset=".5" stop-color="#c9ced4"/><stop offset="1" stop-color="#858c95"/></linearGradient>' +
      '<linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="' + (cx + cs / 2) + '" y1="0" x2="' + W + '" y2="0"><stop offset="0" stop-color="' + ACCENT + '"/><stop offset=".72" stop-color="' + ACCENT + '" stop-opacity=".9"/><stop offset="1" stop-color="' + ACCENT + '" stop-opacity="0"/></linearGradient>' +
      '<filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .7 0" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '</defs>';

    // Stem, bending into the foot (the path of the brand canvases)
    s += '<path fill="url(#rib)" d="M' + x1 + ' ' + top + 'C' + (x0 + 20 * k) + ' ' + (top + 4 * k) + ' ' + x0 + ' ' + (top + 30 * k) + ' ' + x0 + ' ' + (top + 66 * k) +
      'V' + (ay - 86 * k) + 'C' + x0 + ' ' + (ay - 20 * k) + ' ' + (x0 + 56 * k) + ' ' + (ay + 1.6 * k) + ' ' + tx + ' ' + (ay + 1.6 * k) +
      'V' + (ay - 1.4 * k) + 'C' + (x0 + 88 * k) + ' ' + (ay - 1.4 * k) + ' ' + x1 + ' ' + (ay - 22 * k) + ' ' + x1 + ' ' + (ay - 92 * k) + 'Z"/>';

    // LuxDSP ChipBlock
    var d = rect(document.getElementById("dsp"));
    var my = d.y + Math.min(d.h / 2, 150);

    // Waveform carried by the stem, from the hero down to the ribbon that enters the chip
    var y = top + 66 * k + 40, i = 0, bars = "";
    while (y < my - (phone ? 46 : 104) - 10) {
      var h = Math.abs(Math.sin(i * .71) * Math.sin(i * .173 + 1) * Math.sin(i * .031 + .4));
      var len = Math.max(3, (sw - 16) * Math.pow(h, 1.1));
      bars += '<rect x="' + (x0 + sw / 2 - len / 2) + '" y="' + y + '" width="' + len + '" height="2.2" rx="1.1"/>';
      y += 5.2; i++;
    }
    s += '<g fill="#101316" opacity=".5">' + bars + '</g>';

    // Ribbon from the stem into the chip: it bends out of the L, carries the waveform and thins into a thread
    var gx = d.x, L = gx - x1, R = phone ? 46 : 104, env = function (u) { return .8 + (R - .8) * Math.pow(1 - u, 3); };
    var up = [], dn = [];
    for (var q = 0; q <= 48; q++) { var u = q / 48, e = env(u), xx = (x1 - 1 + (L + 1) * u).toFixed(1); up.push(xx + ' ' + (my - e).toFixed(1)); dn.unshift(xx + ' ' + (my + e).toFixed(1)); }
    s += '<path fill="url(#rib)" d="M' + up.join('L') + 'L' + dn.join('L') + 'Z"/>';
    var rb = "";
    for (var bx = x1 + 6, bi = 0; bx < gx - 10; bx += 5.2, bi++) {
      var uu = (bx - x1) / L, ee = env(uu), wv = Math.abs(Math.sin(bi * .71 + 2) * Math.sin(bi * .173 + 1.4));
      var bh = Math.min(2 * ee - 10, 4 + (phone ? 22 : 40) * wv);
      if (bh > 2) rb += '<rect x="' + (bx - 1.1).toFixed(1) + '" y="' + (my - bh / 2).toFixed(1) + '" width="2.2" height="' + bh.toFixed(1) + '" rx="1.1"/>';
    }
    s += '<g fill="#101316" opacity=".5">' + rb + '</g>';

    // The ChipBlock: outline, pins along top and bottom
    var pins = "", step = phone ? 26 : 34, p0 = d.x + 40;
    for (var px = p0; px < d.r - 30; px += step) {
      pins += '<rect x="' + (px - 1.3) + '" y="' + (d.y - 13) + '" width="2.6" height="7" rx="1.3"/><rect x="' + (px - 1.3) + '" y="' + (d.b + 6) + '" width="2.6" height="7" rx="1.3"/>';
    }
    s += '<g filter="url(#glow)"><rect x="' + d.x + '" y="' + d.y + '" width="' + d.w + '" height="' + d.h + '" rx="20" fill="none" stroke="' + ACCENT + '" stroke-width="1.5"/><g fill="' + ACCENT + '">' + pins + '</g></g>';

    // Light out of the chip: one thread from a pin, then a branch to each system
    var nodes = Array.prototype.map.call(document.querySelectorAll("[data-node]"), rect);
    var tX = phone ? nodes[0].x + 8 : p0 + step * 2, tY = d.b + 13, lit = "";
    var ends = nodes.map(function (n) { return { x: phone ? tX : n.x, y: n.y + 12 }; });
    ends.forEach(function (e) {
      if (phone) lit += 'M' + tX + ' ' + tY + 'V' + e.y;
      else { var a = (e.y - tY) * .62; lit += 'M' + tX + ' ' + tY + 'C' + tX + ' ' + (tY + a) + ' ' + e.x + ' ' + (e.y - a) + ' ' + e.x + ' ' + e.y; }
    });
    s += '<path d="' + lit + '" fill="none" stroke="' + ACCENT + '" stroke-width="1.6" filter="url(#glow)"/>';
    ends.forEach(function (e) {
      s += '<rect x="' + (e.x - 4.5) + '" y="' + (e.y - 4.5) + '" width="9" height="9" rx="2.5" fill="' + ACCENT + '"/>';
    });

    // The Android branch carries on into the LuxDroid block
    if (!phone) {
      var an = ends[ends.length - 1], dr = rect(document.getElementById("droid"));
      s += '<path d="M' + an.x + ' ' + an.y + 'V' + (dr.y + 22) + '" stroke="' + ACCENT + '" stroke-width="1.6" filter="url(#glow)"/>';
      s += '<rect x="' + (an.x - 4.5) + '" y="' + (dr.y + 17.5) + '" width="9" height="9" rx="2.5" fill="' + ACCENT + '"/>';
    }

    // The columns of the systems through the download matrix; the visitor's column carries the light
    if (!phone) {
      var m = rect(document.getElementById("matrix"));
      var cols = Array.prototype.map.call(document.querySelectorAll(".dhead span"), rect);
      var os = ["windows", "macos", "linux", "freebsd", "android", "any"];
      cols.forEach(function (c, j) {
        var on = document.querySelector('.lux-buttons a.md-button--primary[data-os="' + os[j] + '"]');
        if (on) s += '<rect x="' + (c.x - 4.5) + '" y="' + (c.y + c.h / 2 - 4.5) + '" width="9" height="9" rx="2.5" fill="' + ACCENT + '" filter="url(#glow)"/>';
        s += '<path d="M' + c.x + ' ' + (on ? c.y + c.h / 2 : m.y + 8) + 'V' + (m.b - 14) + '" stroke="' + (on ? ACCENT : "rgba(255,255,255,.09)") + '" stroke-width="' + (on ? 1.6 : 1) + '"' + (on ? ' filter="url(#glow)"' : "") + '/>';
      });
    }

    // Foot: dim thread, the waveform, the chip, and the light that leaves it
    var wx0 = tx + (phone ? 10 : 260), wx1 = cx - cs / 2 - (phone ? 14 : 40), wave = "";
    var nb = Math.floor((wx1 - wx0) / 5.2);
    for (var b = 0; b < nb; b++) {
      var u = b / (nb - 1), hh = 3 + (phone ? 16 : 24) * Math.pow(Math.abs(Math.sin(b * .71) * Math.sin(b * .173 + 1) * Math.sin(Math.PI * u)), 1.15);
      wave += '<rect x="' + (wx0 + b * 5.2).toFixed(1) + '" y="' + (ay - hh / 2).toFixed(1) + '" width="2.4" height="' + hh.toFixed(1) + '" rx="1.2" fill="' + (u < .42 ? T1 : LINE) + '"/>';
    }
    s += '<path d="M' + tx + ' ' + ay + 'H' + (cx - cs / 2 - 6) + '" stroke="' + LINE + '" stroke-width="1" opacity=".6"/>' + wave;
    s += '<path d="M' + (cx + cs / 2 + 3) + ' ' + ay + 'H' + W + '" stroke="url(#fade)" stroke-width="2" filter="url(#glow)"/>';
    s += '<g fill="' + ACCENT + '" filter="url(#glow)">' + chipPins(cx, ay, cs) + '</g>';

    svg.innerHTML = s;
  }

  function fit() {
    var t = document.querySelector(".taper");
    if (window.innerWidth >= 600) {
      t.style.fontSize = "100px"; t.style.display = "inline-block";
      var avail = home.clientWidth - parseFloat(getComputedStyle(home).paddingLeft) - parseFloat(getComputedStyle(home).paddingRight);
      t.style.fontSize = Math.min(176, 100 * avail / t.getBoundingClientRect().width) + "px"; t.style.display = "";
    } else t.style.fontSize = "";
  }
  function all() { fit(); draw(); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { all(); setTimeout(all, 300); });
  window.addEventListener("resize", all);
})();
