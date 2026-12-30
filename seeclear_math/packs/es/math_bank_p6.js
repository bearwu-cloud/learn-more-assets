(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Mateo', 'Sofía', 'Lucas', 'Lucía', 'Hugo', 'Martina', 'Daniel', 'Paula', 'Alejandro', 'Valeria', 'Pablo', 'Alba', 'Adrián', 'Carla', 'Diego', 'Emma'];
  var ADULTS = ['Prof. García', 'Prof. López', 'Director Martínez', 'Mamá', 'Papá', 'Sra. López', 'Tía Elena', 'Sr. García', 'Tío Marcos', 'Sr. Pérez'];
  var SHOPS = ['papelería', 'supermercado', 'tienda de deportes', 'librería', 'juguetería', 'grandes almacenes', 'tienda de electrónica', 'panadería', 'frutería', 'tienda de ropa'];
  var PLACES = ['colegio', 'biblioteca', 'polideportivo', 'parque', 'estación de metro', 'centro cívico', 'piscina', 'centro comercial', 'parque ciclista', 'muelle'];
  var ITEMS_STATIONERY = ['bolígrafo', 'cuaderno', 'subrayador', 'regla', 'estuche', 'rotulador', 'carpeta', 'goma de borrar'];
  var ITEMS_SNACK = ['galleta', 'chocolate', 'zumo', 'leche', 'tartaleta de huevo', 'pan', 'manzana', 'naranja', 'polo', 'sándwich'];
  var ITEMS_SPORT = ['zapatillas deportivas', 'mochila', 'balón de fútbol', 'raqueta de bádminton', 'camiseta deportiva', 'cantimplora', 'casco de ciclismo', 'gafas de natación'];
  var CLUBS = ['coro', 'equipo de baloncesto', 'taller de programación', 'equipo de olimpiadas matemáticas', 'clase de dibujo', 'equipo de atletismo', 'equipo de natación', 'club de ajedrez'];

  function ri(min, max) {
    return Math.floor((root.__LM_MATH_RAND__ ? root.__LM_MATH_RAND__() : Math.random()) * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor((root.__LM_MATH_RAND__ ? root.__LM_MATH_RAND__() : Math.random()) * arr.length)];
  }
  function pickTwo(arr) {
    var a = pick(arr);
    var b = pick(arr);
    var tries = 0;
    while (b === a && tries < 10) { b = pick(arr); tries++; }
    return [a, b];
  }
  function pickN(arr, n) {
    var cp = arr.slice();
    for (var i = cp.length - 1; i > 0; i--) {
      var j = Math.floor((root.__LM_MATH_RAND__ ? root.__LM_MATH_RAND__() : Math.random()) * (i + 1));
      var t = cp[i]; cp[i] = cp[j]; cp[j] = t;
    }
    return cp.slice(0, n);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((root.__LM_MATH_RAND__ ? root.__LM_MATH_RAND__() : Math.random()) * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { var t = a % b; a = b; b = t; }
    return a || 1;
  }
  function frac(n, d) {
    if (!d) return '0';
    var g = gcd(n, d);
    n = Math.round(n / g);
    d = Math.round(d / g);
    if (d === 1) return String(n);
    return n + '/' + d;
  }
  function mixedFrac(n, d) {
    var g = gcd(n, d);
    n = Math.round(n / g);
    d = Math.round(d / g);
    if (d === 1) return String(n);
    if (n > d) {
      var w = Math.floor(n / d);
      var r = n % d;
      return r ? (w + ' y ' + r + '/' + d) : String(w);
    }
    return n + '/' + d;
  }
  function rd(val, dp) {
    var f = Math.pow(10, dp == null ? 2 : dp);
    return Math.round((Number(val) + Number.EPSILON) * f) / f;
  }
  function fmt(val, maxDp) {
    var v = rd(val, maxDp == null ? 2 : maxDp);
    if (Object.is ? Object.is(v, -0) : v === 0) v = 0;
    return String(v);
  }
  function money(val) {
    var v = rd(val, 2);
    return Number.isInteger(v) ? (v + ' €') : (v.toFixed(1).replace(/\.0$/, '') + ' €');
  }
  function mkOpts(ans, distractors) {
    var ansStr = String(ans).trim();
    var seen = {};
    seen[ansStr] = true;
    var list = [ansStr];
    (distractors || []).forEach(function (d) {
      var s = String(d == null ? '' : d).trim();
      if (!s || seen[s] || /NaN|undefined|Infinity/.test(s)) return;
      seen[s] = true;
      list.push(s);
    });
    // 若干擾項碰撞不足 4 個，依題型語意自動補生成合理干擾選項（絕不出現「以上皆非 (1)」！）
    var guard = 0;
    var DIRS8 = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
    var SOLIDS8 = ['pirámide triangular', 'pirámide cuadrangular', 'pirámide pentagonal', 'pirámide hexagonal', 'prisma triangular', 'prisma cuadrangular', 'prisma pentagonal', 'prisma hexagonal'];
    var twoDirM = ansStr.match(/^先向([東南西北]{1,2}方)，再向([東南西北]{1,2}方)$/);
    var fracM = ansStr.match(/^(.*?)(\d+)\s*\/\s*(\d+)(.*)$/);
    var prefNumM = ansStr.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
    while (list.length < 4 && guard < 30) {
      guard++;
      var cand = '';
      if (DIRS8.indexOf(ansStr) !== -1) {
        cand = DIRS8[(DIRS8.indexOf(ansStr) + guard) % 8];
      } else if (twoDirM) {
        var i1 = DIRS8.indexOf(twoDirM[1]), i2 = DIRS8.indexOf(twoDirM[2]);
        if (i1 !== -1 && i2 !== -1) {
          cand = 'Primero hacia el ' + DIRS8[(i1 + guard) % 8] + ', y luego hacia el ' + DIRS8[(i2 + guard + 1) % 8];
        }
      } else if (SOLIDS8.indexOf(ansStr) !== -1) {
        cand = SOLIDS8[(SOLIDS8.indexOf(ansStr) + guard) % SOLIDS8.length];
      } else if (fracM) {
        var fn = parseInt(fracM[2], 10), fd = parseInt(fracM[3], 10);
        var stepF = (guard % 2 === 1 ? 1 : -1) * Math.ceil(guard / 2);
        var nn = Math.max(1, fn + stepF);
        var nd = (nn === fn) ? (fd + 1) : fd;
        if (nd > 1 && nn !== nd) cand = fracM[1] + frac(nn, nd) + fracM[4];
        else cand = fracM[1] + frac(Math.max(1, fn + guard), fd + 1) + fracM[4];
      } else if (prefNumM) {
        var pre = prefNumM[1], rawNum = prefNumM[2], suf = prefNumM[3];
        var base = parseFloat(rawNum);
        var dp = (rawNum.split('.')[1] || '').length;
        var step = dp > 0 ? Math.pow(10, -dp) * (dp === 2 ? 10 : 1) : (Math.abs(base) >= 50 ? 5 : (Math.abs(base) >= 10 ? 2 : 1));
        var delta = (guard % 2 === 1 ? 1 : -1) * Math.ceil(guard / 2) * step;
        var nextVal = base + delta;
        if (base >= 0 && nextVal <= 0) nextVal = base + Math.abs(delta) + step;
        var numStr = dp > 0 ? rd(nextVal, dp).toFixed(dp) : String(Math.round(nextVal));
        cand = pre + numStr + suf;
      } else {
        cand = ansStr + '(' + guard + ')';
      }
      if (cand && !seen[cand]) { seen[cand] = true; list.push(cand); }
    }
    return shuffle(list.slice(0, 4));
  }
  function mkQ(stage, stem, answer, distractors, diag, opts) {
    var o = opts || {};
    return {
      stage: stage,
      stem: stem,
      answer: String(answer),
      options: mkOpts(answer, distractors),
      diagnostic: diag,
      trapTag: o.trap || '',
      renderHint: o.mode || (stage === 3 ? 'word' : 'fill'),
      diagramHtml: o.svg || ''
    };
  }

  // =========================================================================
  // 精準無劇透考卷附圖 SVG 產生器（依題目動態數值即時繪製）
  // =========================================================================
  var SVG = {
    // 1. 排水法水箱前後水位對照圖
    tank: function (L, W, h1, h2, labelObj) {
      var maxH = Math.max(h2 + 4, 14);
      var y1 = Math.round(98 - (h1 / maxH) * 68);
      var y2 = Math.round(98 - (h2 / maxH) * 68);
      return '<svg viewBox="0 0 340 126" width="320" height="118" xmlns="http://www.w3.org/2000/svg">' +
        // 左箱：放入前
        '<rect x="26" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="27" y="' + y1 + '" width="94" height="' + (97 - y1) + '" fill="#BAE6FD" opacity="0.85"/>' +
        '<line x1="26" y1="' + y1 + '" x2="122" y2="' + y1 + '" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="3,2"/>' +
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Antes de sumergir</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Largo ' + L + ' cm × ancho ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Objeto') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Después de sumergir (totalmente sumergido)</text>' +
        '<text x="296" y="' + (y2 + 4) + '" font-size="10.5" font-weight="800" fill="#BE123C">' + h2 + ' cm</text>' +
      '</svg>';
    },

    // 2. 圓形（半徑或直徑標示）
    circle: function (val, isDiam, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 210 120" width="195" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="105" cy="60" r="46" fill="#F8FAFC" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="105" cy="60" r="2.8" fill="#1E293B"/>' +
        (isDiam
          ? '<line x1="59" y1="60" x2="151" y2="60" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>' +
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Diámetro ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Diámetro ' + rOrD + ' ' + u) : ('Radio ' + rOrD + ' ' + u);
        return '<svg viewBox="0 0 220 112" width="205" height="104" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M 35 84 A 75 75 0 0 1 185 84 Z" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
          '<circle cx="110" cy="84" r="2.8" fill="#1E293B"/>' +
          (kind === 'semi_r' ? '<line x1="110" y1="84" x2="185" y2="84" stroke="#DC2626" stroke-width="2.4"/>' : '') +
          '<text x="110" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">' + lbl + '</text>' +
        '</svg>';
      }
      if (kind === 'quarter') {
        return '<svg viewBox="0 0 180 116" width="168" height="108" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M 48 92 L 48 20 A 72 72 0 0 1 120 92 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
          '<rect x="48" y="80" width="12" height="12" fill="none" stroke="#1E293B" stroke-width="1.5"/>' +
          '<text x="84" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">' + rOrD + ' ' + u + '</text>' +
          '<text x="26" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + rOrD + ' ' + u + '</text>' +
        '</svg>';
      }
      // track (stadium)
      return '<svg viewBox="0 0 280 112" width="260" height="104" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M 85 24 L 195 24 A 32 32 0 0 1 195 88 L 85 88 A 32 32 0 0 1 85 24 Z" fill="#ECFDF5" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="85" y1="24" x2="85" y2="88" stroke="#64748B" stroke-width="1.4" stroke-dasharray="3,3"/>' +
        '<line x1="195" y1="24" x2="195" y2="88" stroke="#64748B" stroke-width="1.4" stroke-dasharray="3,3"/>' +
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Tramo recto ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Ancho (diámetro) ' + rOrD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 圓環 / 正方形內接圓陰影
    ringOrSquare: function (kind, big, small, unit) {
      var u = unit || 'cm';
      if (kind === 'ring') {
        return '<svg viewBox="0 0 220 122" width="205" height="114" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="110" cy="61" r="48" fill="#BFDBFE" stroke="#1E293B" stroke-width="2"/>' +
          '<circle cx="110" cy="61" r="24" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
          '<circle cx="110" cy="61" r="2.5" fill="#1E293B"/>' +
          '<line x1="110" y1="61" x2="134" y2="61" stroke="#0284C7" stroke-width="1.8"/>' +
          '<text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284C7">' + small + u + '</text>' +
          '<line x1="110" y1="61" x2="72" y2="33" stroke="#DC2626" stroke-width="1.8"/>' +
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Radio del círculo mayor ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Lado del cuadrado ' + big + ' ' + u + '</text>' +
      '</svg>';
    },

    // 5. 行程圖（距離-時間折線圖）
    travelGraph: function (pts, maxT, maxD, tUnit, dUnit) {
      var x0 = 46, y0 = 104, w = 236, h = 80;
      var toX = function (t) { return x0 + (t / maxT) * w; };
      var toY = function (d) { return y0 - (d / maxD) * h; };
      var grid = '';
      for (var gy = 0; gy <= 4; gy++) {
        var dv = rd((maxD / 4) * gy, 1);
        var py = toY(dv);
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#CBD5E1" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">' + dv + '</text>';
      }
      var poly = pts.map(function (p) { return toX(p[0]).toFixed(1) + ',' + toY(p[1]).toFixed(1); }).join(' ');
      var dots = pts.map(function (p) {
        return '<circle cx="' + toX(p[0]).toFixed(1) + '" cy="' + toY(p[1]).toFixed(1) + '" r="3.2" fill="#DC2626"/>' +
          '<text x="' + toX(p[0]).toFixed(1) + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">' + p[0] + '</text>';
      }).join('');
      return '<svg viewBox="0 0 315 130" width="300" height="124" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        '<line x1="' + x0 + '" y1="' + (y0 - h - 6) + '" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polyline points="' + poly + '" fill="none" stroke="#0284C7" stroke-width="2.4"/>' +
        dots +
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Distancia(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Tiempo(' + (tUnit || 'horas') + ')</text>' +
      '</svg>';
    },

    // 6. 角與反角 / 平角 / 周角示意圖
    angleFig: function (kind, deg1, deg2) {
      var cx = 110, cy = 78, r = 56;
      if (kind === 'reflex') {
        var rad = (deg1 * Math.PI) / 180;
        var ex = cx + r * Math.cos(-rad);
        var ey = cy + r * Math.sin(-rad);
        var ar = 22;
        var ax = cx + ar * Math.cos(-rad);
        var ay = cy + ar * Math.sin(-rad);
        var largeArc = (360 - deg1) > 180 ? 1 : 0;
        return '<svg viewBox="0 0 220 120" width="205" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="#1E293B" stroke-width="2.2"/>' +
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#1E293B" stroke-width="2.2"/>' +
          '<path d="M ' + (cx + ar) + ' ' + cy + ' A ' + ar + ' ' + ar + ' 0 ' + largeArc + ' 1 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="#DC2626" stroke-width="2"/>' +
          '<text x="' + (cx + 26) + '" y="' + (cy - 10) + '" font-size="11.5" font-weight="800" fill="#0284C7">' + deg1 + '°</text>' +
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">Ángulo cóncavo a</text>' +
        '</svg>';
      }
      if (kind === 'straight') {
        var r1 = (deg1 * Math.PI) / 180;
        var ex1 = cx + r * Math.cos(Math.PI - r1);
        var ey1 = cy - r * Math.sin(Math.PI - r1);
        return '<svg viewBox="0 0 220 105" width="205" height="98" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="36" y1="84" x2="184" y2="84" stroke="#1E293B" stroke-width="2.2"/>' +
          '<line x1="' + cx + '" y1="84" x2="' + ex1.toFixed(1) + '" y2="' + (ey1 + 6).toFixed(1) + '" stroke="#1E293B" stroke-width="2.2"/>' +
          '<text x="' + (cx - 34) + '" y="70" font-size="12" font-weight="800" fill="#0284C7">' + deg1 + '°</text>' +
          '<text x="' + (cx + 26) + '" y="70" font-size="12.5" font-weight="900" fill="#DC2626">a</text>' +
        '</svg>';
      }
      // around a point (3 angles)
      return '<svg viewBox="0 0 220 116" width="205" height="108" xmlns="http://www.w3.org/2000/svg">' +
        '<line x1="110" y1="60" x2="168" y2="60" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="110" y1="60" x2="72" y2="20" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="110" y1="60" x2="68" y2="98" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="110" cy="60" r="2.8" fill="#1E293B"/>' +
        '<text x="128" y="42" font-size="11.5" font-weight="800" fill="#0284C7">' + deg1 + '°</text>' +
        '<text x="64" y="64" font-size="11.5" font-weight="800" fill="#059669">' + (deg2 || 90) + '°</text>' +
        '<text x="128" y="88" font-size="12.5" font-weight="900" fill="#DC2626">a</text>' +
      '</svg>';
    },

    // 7. 折線圖（動態數據）
    lineGraph: function (labels, vals, yTitle, yMax, yStep) {
      var x0 = 46, y0 = 100, w = 244, h = 76;
      var n = labels.length;
      var toX = function (i) { return x0 + 14 + (i / Math.max(1, n - 1)) * (w - 28); };
      var toY = function (v) { return y0 - (v / yMax) * h; };
      var grid = '';
      for (var v = 0; v <= yMax; v += yStep) {
        var py = toY(v);
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">' + v + '</text>';
      }
      var pts = vals.map(function (v, i) { return toX(i).toFixed(1) + ',' + toY(v).toFixed(1); }).join(' ');
      var dots = vals.map(function (v, i) {
        var px = toX(i).toFixed(1), py = toY(v).toFixed(1);
        return '<circle cx="' + px + '" cy="' + py + '" r="3.4" fill="#0284C7"/>' +
          '<text x="' + px + '" y="' + (toY(v) - 6).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + v + '</text>' +
          '<text x="' + px + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">' + labels[i] + '</text>';
      }).join('');
      return '<svg viewBox="0 0 315 124" width="300" height="118" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        '<line x1="' + x0 + '" y1="' + (y0 - h - 4) + '" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polyline points="' + pts + '" fill="none" stroke="#0284C7" stroke-width="2.2"/>' +
        dots +
        '<text x="' + (x0 - 2) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + yTitle + '</text>' +
      '</svg>';
    },

    // 8. 圓形圖（依真實百分比／圓心角繪製，可留空其中一塊作「？」考題）
    pieChart: function (slices) {
      var cx = 78, cy = 66, r = 52;
      var colors = ['#BAE6FD', '#FDE68A', '#BBF7D0', '#FECDD3', '#DDD6FE'];
      var total = slices.reduce(function (s, x) { return s + x.val; }, 0) || 100;
      var ang = -Math.PI / 2;
      var paths = '';
      var legend = '';
      slices.forEach(function (sl, i) {
        var sweep = (sl.val / total) * Math.PI * 2;
        var a2 = ang + sweep;
        var x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var lg = sweep > Math.PI ? 1 : 0;
        var col = colors[i % colors.length];
        paths += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + lg + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + col + '" stroke="#1E293B" stroke-width="1.5"/>';
        var mid = ang + sweep / 2;
        var lx = cx + (r * 0.62) * Math.cos(mid), ly = cy + (r * 0.62) * Math.sin(mid);
        paths += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + sl.txt + '</text>';
        legend += '<rect x="150" y="' + (20 + i * 22) + '" width="12" height="12" rx="2" fill="' + col + '" stroke="#1E293B" stroke-width="1"/>' +
          '<text x="168" y="' + (30 + i * 22) + '" font-size="11" font-weight="700" fill="#1E293B">' + sl.name + '(' + sl.txt + ')</text>';
        ang = a2;
      });
      return '<svg viewBox="0 0 295 130" width="285" height="124" xmlns="http://www.w3.org/2000/svg">' + paths + legend + '</svg>';
    },

    // 9. 誤導性棒形圖（縱軸不從 0 開始）
    misleadingBar: function (labels, vals, yMin, yMax, unit) {
      var x0 = 46, y0 = 98, w = 224, h = 74;
      var step = (yMax - yMin) / 4;
      var grid = '';
      for (var i = 0; i <= 4; i++) {
        var v = rd(yMin + i * step, 1);
        var py = y0 - (i / 4) * h;
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">' + v + '</text>';
      }
      var bars = vals.map(function (v, idx) {
        var bx = x0 + 24 + idx * 68;
        var bh = Math.max(4, ((v - yMin) / (yMax - yMin)) * h);
        var by = y0 - bh;
        return '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="34" height="' + bh.toFixed(1) + '" fill="#38BDF8" stroke="#0369A1" stroke-width="1.4"/>' +
          '<text x="' + (bx + 17) + '" y="' + (by - 4).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">' + v + '</text>' +
          '<text x="' + (bx + 17) + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">' + labels[idx] + '</text>';
      }).join('');
      return '<svg viewBox="0 0 295 120" width="280" height="114" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        '<line x1="' + x0 + '" y1="18" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        bars +
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Ventas') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Diámetro ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Alto ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Cara lateral (rectángulo)</text>' +
      '</svg>';
    }
  };

  root.LM_MATH_HELPERS = Object.assign(root.LM_MATH_HELPERS || {}, {
    NAMES: NAMES, ADULTS: ADULTS, SHOPS: SHOPS, PLACES: PLACES,
    ITEMS_STATIONERY: ITEMS_STATIONERY, ITEMS_SNACK: ITEMS_SNACK,
    ITEMS_SPORT: ITEMS_SPORT, CLUBS: CLUBS,
    ri: ri, pick: pick, pickTwo: pickTwo, pickN: pickN, shuffle: shuffle,
    gcd: gcd, frac: frac, mixedFrac: mixedFrac, rd: rd, fmt: fmt, money: money,
    mkOpts: mkOpts, mkQ: mkQ, SVG: SVG
  });
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['es'] = root.LM_MATH_BANKS_BY_LANG['es'] || {};
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P6 Topics 01–06（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 01: MATH-P6-01-DECDIV    小數（六）：小數除法與四則混合運算
   - 02: MATH-P6-02-PCT1      百分數（一）：認識及與小數、分數互化
   - 03: MATH-P6-03-PCT2      百分數（二）：求部分、求百分率與增減變化
   - 04: MATH-P6-04-DISCOUNT  百分數（三）：折扣與日常百分比應用
   - 05: MATH-P6-05-EQUATION2 簡易方程（二）：兩步方程、括號方程與應用題
   - 06: MATH-P6-06-VOLWATER  體積與容量（排水法求不規則立體體積）
   每課嚴格依 12 基礎 (stage 1) ＋ 6 陷阱 (stage 2) ＋ 2 高階挑戰 (stage 3) 編排
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 01. MATH-P6-01-DECDIV：小數除法與四則混合運算（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-01-DECDIV'] = [
    // --- Stage 1: 12 種基礎鞏固 ---
    function () { // T01 整數除以小數（商為整數）
      var d = H.pick([0.2, 0.4, 0.5, 0.8]);
      var q = H.ri(12, 45);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Multiplica el dividendo y el divisor por 10 para convertirlo en división de enteros: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Mueve el punto decimal un lugar a la derecha en ambos: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'El divisor tiene dos decimales; multiplica dividendo y divisor por 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'No alcanza en las décimas, así que debes escribir «0» para guardar la posición; no saltes las décimas escribiendo ' + noZero + ', el cociente correcto es ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Calcula ' + a + ' ÷ ' + d + ' (redondea la respuesta a dos decimales):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Divide hasta el tercer decimal (' + (a / d).toFixed(3) + ') y redondea a las centésimas para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Calcula: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Según el orden de operaciones (primero multiplicación y división, luego suma y resta), calcula primero ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', y sumamos ' + H.fmt(b) + ' para obtener ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Calcula: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Calcula primero lo de dentro del paréntesis: ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', y luego divide entre ' + d + ' para obtener ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Descompón ' + H.fmt(total) + ' L de jugo se reparten en partes iguales en vasos de ' + cap + ' L de capacidad cada uno. ¿Cuántos vasos se pueden llenar exactamente?',
        cups + ' vasos', [(cups - 1) + ' vasos', (cups + 2) + ' vasos', (cups * 10) + ' vasos'],
        'Operación: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (vasos).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' ¿Qué día está entre ' + H.pick(H.SHOPS) + ' Compró ' + qty + ' unidades iguales de ' + item + ', pagando en total ' + H.money(total) + ', en promedio cada ' + item + '?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Precio unitario = Precio total ÷ Cantidad = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'En clase de manualidades hay una cinta de ' + H.fmt(total) + ' m de largo; si se corta en trozos de ' + lenEach + ' m cada uno para hacer lazos, ¿cuántos trozos se pueden cortar en total?',
        segs + ' trozos', [(segs + 1) + ' trozos', (segs - 2) + ' trozos', (segs * 10) + ' trozos'],
        'Número de trozos = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (trozos).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, '¿Cuál de las siguientes operaciones da un resultado mayor que ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Al dividir un número positivo entre un decimal positivo menor que 1 (como 0.8), el cociente es mayor que el número original; al dividir entre uno mayor que 1 o multiplicar por uno menor que 1, disminuye.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, '¿Cuál de las siguientes operaciones tiene el mismo cociente que « ' + H.fmt(a) + ' ÷ ' + b + ' »?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Propiedad del cociente invariante: el dividendo y el divisor deben multiplicarse por el mismo número (ambos por 100) para que el cociente sea igual.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Descompón ' + H.fmt(total) + ' L de leche de soja se envasan en botellas de ' + cap + ' L cada una. ¿Cuántas botellas se pueden llenar como máximo? ¿Cuántos L de leche de soja sobran?',
        full + ' botellas, sobran ' + H.fmt(rem) + ' L',
        [full + ' botellas, sobran ' + H.fmt(rem * 10) + ' L', (full + 1) + ' botellas, sobran 0 L', (full - 1) + ' botellas, sobran ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Redondeando hacia abajo se llenan como máximo ' + full + ' botellas; error común: olvidar devolver el punto decimal al resto tras convertir a enteros y escribir que sobran ' + H.fmt(rem * 10) + ' L! El resto correcto es ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Devolver el punto decimal al resto en división decimal' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Un supermercado envasa ' + H.fmt(total) + ' kg de frutos secos en bolsas; cada bolsa admite como máximo ' + cap + ' kg. Para guardar todos los frutos secos, ¿cuántas bolsas se necesitan como mínimo?',
        need + ' manzanas', [full + ' manzanas', (need + 1) + ' manzanas', (full - 1) + ' manzanas'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' bolsas y sobran ' + H.fmt(extra) + ' kg; los frutos secos restantes requieren 1 bolsa adicional (redondeo hacia arriba), así que se necesitan como mínimo ' + need + ' manzanas.',
        { mode: 'word', trap: 'Lógica del resto: redondeo hacia arriba' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Hay una jarra grande con ' + H.fmt(totalL) + ' L de té con limón. Si se sirven ' + cupMl + ' mL en cada vaso, ¿cuántos vasos se pueden llenar como máximo?',
        full + ' vasos', [Math.floor(totalL / cupMl) + ' vasos', (full + 1) + ' vasos', (full * 10) + ' vasos'],
        'Primero hay que igualar las unidades: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (o ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), luego dividir y tomar la parte entera para obtener ' + full + ' vasos.',
        { mode: 'fill', trap: 'Mezclar unidades de L y mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' compró una docena de bolígrafos iguales, pagó con un billete de ' + pay + ' $ y le devolvieron ' + H.money(change) + '. ¿Cuánto cuesta en promedio cada bolígrafo? (Plantea la operación usando paréntesis)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Dato implícito: «una docena = 12 unidades». Expresión: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Dato implícito (1 docena = 12) + cambio' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': según su ficha, su equipaje pesa ' + H.fmt(a) + ' kg; equivale al de ' + p[1] + ' multiplicado por ' + mult + ' veces. ' + p[1] + ': ¿cuántos kg pesa su equipaje?',
        H.fmt(b) + ' kilogramos', [H.fmt(H.rd(a * mult, 2)) + ' kilogramos', H.fmt(H.rd(a - mult, 2)) + ' kilogramos', H.fmt(H.rd(b + 1, 1)) + ' kilogramos'],
        'Comparación inversa de múltiplos: se conoce el mayor (' + H.fmt(a) + '), que es ' + mult + ' veces el menor; para hallar el menor hay que dividir: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (no multipliques solo por ver «veces»).',
        { mode: 'fill', trap: 'Comparación inversa de múltiplos' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'En la pastelería, cada paquete de galletas pesa 0.25 kg y cada caja de chocolates cuesta ' + H.money(extraPrice) + '。' + nm + ' Compró ' + qty + ' paquetes de galletas pagando en total ' + H.money(total) + ', ¿cuánto cuesta en promedio cada paquete de galletas?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '«0.25 kg» y el «precio del chocolate» son datos distractores. Usa directamente precio total ÷ número de paquetes: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Distracción por información sobrante' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Un supermercado vende dos presentaciones de la misma marca de leche: el paquete A de 6 envases cuesta ' + H.money(priceA) + ', y el paquete B de 8 envases cuesta ' + H.money(priceB) + '. Al comprar el más barato, ¿cuánto se ahorra en promedio por envase?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Paquete A por envase: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; paquete B por envase: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; ahorro por envase: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Comparación de precio unitario entre presentaciones' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' tenía ' + H.fmt(total) + ' kg de harina; tras usar ' + H.fmt(used) + ' kg para hornear un pastel, el resto se envasa en bolsitas de 0.4 kg cada una. ¿Cuántas bolsitas se pueden llenar como máximo? ¿Cuántos kg de harina sobran?',
        bags + ' bolsitas, sobran ' + H.fmt(left) + ' kilogramos',
        [(bags + 1) + ' bolsitas, sobran 0 kg', bags + ' bolsitas, sobran ' + H.fmt(H.rd(left * 10, 1)) + ' kilogramos', Math.floor(total / pack) + ' bolsitas, sobran ' + H.fmt(left) + ' kilogramos'],
        'Primero resta lo usado: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; luego divide: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' bolsas y sobran ' + H.fmt(left) + ' kg. Para',
        { mode: 'word', trap: 'Restar y luego dividir + devolver el punto decimal al resto' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Descompón ' + p + '% a decimal:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Quita el «%» y mueve el punto decimal dos lugares a la izquierda: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Convierte el número decimal ' + d + ' a porcentaje:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Mueve el punto decimal dos lugares a la derecha y añade «%»: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Convierte la fracción ' + pair[0] + '/' + pair[1] + ' a porcentaje:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Descompón ' + p + '% a fracción (simplifica la respuesta a fracción irreducible):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; divide numerador y denominador entre su MCD ' + H.gcd(p, 100) + '; al simplificar se obtiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Convierte la fracción ' + n + '/8 a porcentaje:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Recuerda que 1/8 = 12.5%, así que ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Convierte el número mixto ' + w + ' y ' + pair[0] + '/' + pair[1] + ' a porcentaje:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Parte entera ' + w + ' = ' + (w * 100) + '%, más ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, en total ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Convierte el número decimal ' + d + ' a porcentaje:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (mueve el punto decimal dos lugares a la derecha).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Descompón ' + p + '% a decimal:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Desplaza el punto decimal dos lugares a la izquierda: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'En una cuadrícula de 100 cuadrados iguales, hay ' + shaded + ' cuadrados coloreados. ¿Qué porcentaje de toda la figura representa la parte en blanco?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Lee bien que pregunta por la «parte en blanco»: 100 − ' + shaded + ' = ' + (100 - shaded) + ' cuadrados, es decir, representa ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Convierte el entero ' + k + ' convertido a porcentaje es:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, por lo tanto ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Al ser ambos porcentajes, se pueden sumar directamente los números: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Calcula: 1 − ' + p + '% = ? (Expresa la respuesta en porcentaje)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Primero convierte 1 en 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, '¿Cuánto es el porcentaje de una cifra « ' + p + '%» convertido a número decimal?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Trampa frecuente de error: ' + p + '% = ' + p + '/100 = 0.0' + p + ', no muevas el punto solo un lugar escribiendo por error 0. ' + p + '(0.' + p + ' son ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Añadir 0 al mover el punto decimal en porcentajes de una cifra' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Descompón ' + p + '% a decimal:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Desplaza el punto decimal dos lugares a la izquierda: ' + p + '% = ' + ans + ' (no lo escribas por error como ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Añadir dos ceros al convertir porcentajes menores que 1% a decimal' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Convierte la fracción ' + pair[0] + '/' + pair[1] + ' convertido a porcentaje (expresado como número mixto y simplificado a fracción irreducible):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (la parte fraccionaria debe simplificarse a fracción irreducible).',
        { mode: 'fill', trap: 'Convertir fracciones no exactas a porcentaje como número mixto simplificado' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Convierte todo a porcentaje: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Convierte todo a porcentaje: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Convierte todo a porcentaje: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Escribe « ' + pack.arr.join(', ') + ' » de menor a mayor (solo puntúa si está todo correcto):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', y luego ordénalos según su escritura original.',
        { mode: 'mc', trap: 'Ordenación mixta de fracciones, decimales y porcentajes (todo correcto para puntuar)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Descompón ' + pair[0] + '% convertido a fracción irreducible:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000; simplificando el numerador y el denominador a fracción irreducible se obtiene ' + pair[1] + '。',
        { mode: 'fill', trap: 'Amplificar porcentajes decimales y simplificar a fracción irreducible' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, '¿Cuál de los siguientes números 【NO es igual】 a « ' + pack.q + ' »?', pack.neq, pack.eq,
        '¡Atención al enunciado: busca el que 【NO es igual】! ' + pack.eq.join(', ') + ' son todos iguales a ' + pack.q + ', excepto ' + pack.neq + ' , que no es igual.',
        { mode: 'mc', trap: 'Trampa de lectura con la negación «no es igual»' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, '¿Cuál de los siguientes porcentajes tiene un valor comprendido entre ' + lo[0] + ' y ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Convierte ambos extremos a porcentaje para comparar: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', y solo ' + ans + ' queda dentro del intervalo.',
        { mode: 'mc', trap: 'Estimación por acotación de intervalo' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Calcula: ' + w + ' y ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Expresa la respuesta en porcentaje)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Convierte todo a porcentaje para calcular: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Cálculo mixto de fracciones, decimales y porcentajes' });
    }
  ];

  // =========================================================================
  // 03. MATH-P6-03-PCT2：百分數（二）：求部分、求百分率與增減變化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-03-PCT2'] = [
    function () { // T01 求一個數的百分之幾
      var tot = H.pick([80, 120, 150, 200, 240, 300]);
      var pct = H.pick([15, 25, 35, 40, 65, 75]);
      var ans = H.rd((tot * pct) / 100, 1);
      return H.mkQ(1, H.pick(H.CLUBS) + ' tiene en total ' + tot + ' miembros, de los cuales los de cursos superiores representan el ' + pct + '%. ¿Cuántos miembros de cursos superiores hay?',
        H.fmt(ans) + ' personas', [H.fmt(tot - ans) + ' personas', H.fmt(ans + 10) + ' personas', H.fmt(H.rd(tot / pct, 1)) + ' personas'],
        'Parte = Total × Porcentaje = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' alumnos.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'En una clase de 6.º curso hay ' + tot + ' alumnos en total; hoy ' + part + ' alumnos participan en el recital de la asamblea matinal. ¿Qué porcentaje de la clase representan los alumnos participantes?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Porcentaje = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Hay un cómic de ' + tot + ' páginas; ya se ha leído el ' + used + '% del libro. ¿Cuántas páginas quedan por leer?',
        H.fmt(ans) + ' páginas', [H.fmt(tot - ans) + ' páginas', (100 - used) + ' páginas', H.fmt(ans + 20) + ' páginas'],
        'Páginas sin leer = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' páginas.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'La biblioteca prestó el mes pasado ' + orig + ' libros; este mes los préstamos aumentaron un ' + inc + '% respecto al mes pasado. ¿Cuántos libros se prestaron este mes?',
        H.fmt(ans) + ' libros', [H.fmt(orig + inc) + ' libros', H.fmt(H.rd(orig * inc / 100, 1)) + ' libros', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' libros'],
        'Valor nuevo = Valor original × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' libros.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'El consumo eléctrico del colegio este mes respecto a los ' + orig + ' kWh del mes pasado disminuyó un ' + dec + '%. ¿Cuál es el consumo eléctrico de este mes?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Consumo eléctrico de este mes = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'El precio de una revista subió de los ' + orig + ' $ originales a ' + now + ' $. ¿Qué porcentaje aumentó el precio?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Porcentaje de aumento = (Valor nuevo − Valor original) ÷ Valor original × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (¡el denominador siempre es el valor original!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'El volumen de agua de un embalse bajó de ' + orig + ' decenas de miles de m³ a ' + now + ' decenas de miles de m³. ¿Qué porcentaje disminuyó?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Porcentaje de disminución = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'En 6.º curso hay en total ' + tot + ' alumnos en total; hoy ' + absent + ' alumnos ausentes. ¿Cuál es el porcentaje de asistencia de hoy?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Primero halla el número de asistentes: ' + tot + ' − ' + absent + ' = ' + present + ' personas; porcentaje de asistencia = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Un puesto de la feria del libro tiene en total ' + tot + ' libros; los libros de cuentos representan el ' + p1 + '% y los de divulgación científica el ' + p2 + '%. ¿Cuántos libros suman estos dos tipos en total?',
        ans + ' libros', [H.rd(tot * p1 / 100, 0) + ' libros', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' libros', (ans + 20) + ' libros'],
        'En conjunto representan (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, en total ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' libros.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'En el día de plantación del colegio hay en total ' + tot + ' macetas de plantas; las rosas representan el ' + p1 + '% y los girasoles el ' + p2 + '%. ¿Cuántas macetas de rosas hay más que de girasoles?',
        ans + ' macetas', [(p1 - p2) + ' macetas', H.rd(tot * (p1 + p2) / 100, 0) + ' macetas', (ans + 10) + ' macetas'],
        'La diferencia es de ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' macetas.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' ha reunido ' + part + ' pegatinas, que son exactamente el ' + pct + '% de la colección completa. ¿Cuántas pegatinas tiene la colección completa?',
        tot + ' pegatinas', [H.rd(part * pct / 100, 1) + ' pegatinas', (part + pct) + ' pegatinas', (tot + 40) + ' pegatinas'],
        'Total = Parte ÷ Porcentaje = ' + part + ' ÷ ' + pct + '% = ' + tot + ' pegatinas.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'El coro tiene en total ' + tot + ' miembros; los chicos representan el ' + boysPct + '%. ¿Cuántas chicas hay?',
        girls + ' personas', [(tot - girls) + ' personas', (100 - boysPct) + ' personas', (girls + 10) + ' personas'],
        'Las chicas representan el 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, por lo que hay ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' alumnos.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' tiene de paga ' + a + ' dólares, más que ' + p[1] + ' más ' + pct + '%。' + p[1] + ', ¿cuánto dinero tiene de paga?',
        b + ' €', [H.fmt(a * (1 - pct / 100)) + ' €', (a - pct) + ' €', H.fmt(a * (1 + pct / 100)) + ' €'],
        '¡Trampa clásica de comparación inversa en exámenes! La cantidad base (100%) es ' + p[1] + ', por lo tanto ' + p[0] + ' es (1 + ' + pct + '%); para hallar la de ' + p[1] + ' hay que dividir: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' $ (no calcules ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Comparación inversa: A es un X% más que B, hallar B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Unas zapatillas deportivas se venden ahora por ' + a + ' $, lo que es un ' + pct + '% menos que el precio original. ¿Cuál es el precio original de estas zapatillas?',
        b + ' €', [H.fmt(a * (1 + pct / 100)) + ' €', (a + pct) + ' €', H.fmt(a / (pct / 100)) + ' €'],
        'El precio actual es (1 − ' + pct + '%) = ' + (100 - pct) + '%; precio original = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' $ (no multipliques el precio actual directamente por 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Comparación inversa: un X% menos que el precio original, hallar el precio original' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' tenía ' + tot + ' $; el primer día gastó el ' + p1 + '%, y el segundo día gastó 【de lo que quedaba】 el ' + p2 + '%. ¿Cuánto gastó el segundo día?',
        H.fmt(day2) + ' €', [H.fmt(wrong) + ' €', H.fmt(rem1 - day2) + ' €', H.fmt(tot - rem1 + day2) + ' €'],
        '¡Trampa estrella «el ' + p2 + '% de lo que quedaba»! Después del primer día quedan ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' $, y el segundo día gastó ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' $ (no uses directamente ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Porcentaje «el X% de lo que queda»' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'El número A es un ' + pack.up + '% mayor que el número B; entonces, ¿en qué porcentaje es menor B que A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Supongamos que B = 100, entonces A = ' + (100 + pack.up) + '; B es menor que A en ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (el denominador ha cambiado al número A, la respuesta nunca es ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Trampa de intercambio de la cantidad base' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'En la mesa de la fiesta hay ' + apples + ' manzanas, ' + oranges + ' naranjas y ' + choc + ' bombones de chocolate. ¿Qué porcentaje de todas las 【frutas】 representan las manzanas?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Dato distractor: ¡los bombones no son fruta! Total de frutas = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' piezas; las manzanas representan el ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Dato distractor (el chocolate no es fruta)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Una frutería recibió ' + dozens + ' docenas de huevos; tras revisarlos, se descubrió que el ' + badPct + '% estaba roto. ¿Cuántos huevos quedaron en buen estado?',
        good + ' huevos', [(total - good) + ' huevos', (dozens * 3) + ' huevos', (good + 6) + ' huevos'],
        'Primero convierte la cantidad oculta: ' + dozens + ' docenas = ' + total + ' unidades; las intactas son 1 − 25% = 75%, en total ' + total + ' × 75% = ' + good + ' mascotas.',
        { mode: 'fill', trap: 'Dato oculto (docena = 12) + pregunta por las intactas, no las rotas' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Unas zapatillas con precio original de ' + orig + ' $ suben primero un ' + pct + '% y, un mes después, sobre el nuevo precio se rebajan un ' + pct + '%. ¿Cuántos $ más barato es el precio final respecto al precio original?',
        H.fmt(orig - finalP) + ' €', ['0 $ (igual que el precio original)', H.fmt(orig * pct / 100) + ' €', H.fmt(orig - finalP + 10) + ' €'],
        'Tras la subida: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' $; tras la rebaja: × (1 − ' + pct + '%) = ' + finalP + ' $, más barato que el precio original por ' + (orig - finalP) + ' $ (bajada neta de ' + diffPct + '%, ¡en absoluto queda igual!).',
        { mode: 'word', trap: 'Subir y bajar el mismo porcentaje siempre disminuye el total' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Gasta de su paga un ' + p1 + '% en libros y, de lo que queda, un ' + p2 + '% en papelería; al final le quedan ' + left + ' $. ¿Cuántos $ tenía al principio? (Escribe la operación)',
        tot + ' €', [H.fmt(H.rd(left / 0.55, 1)) + ' €', (left * 2) + ' €', (tot + 50) + ' €'],
        'Lo que queda representa (1 − 20%) × (1 − 25%) = 80% × 75% = 60% del total; cantidad inicial = ' + left + ' ÷ 60% = ' + tot + ' $ (no restes erróneamente 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Calcular el total a partir de «X% del resto»' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% de descuento (80%)', 0.8], [7, '30% de descuento (70%)', 0.7], [9, '10% de descuento (90%)', 0.9], [6, '40% de descuento (60%)', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Un ' + H.pick(H.ITEMS_SPORT) + ' Con precio de etiqueta de ' + mp + ' $, ahora se vende con un ' + disc[1] + '; ¿cuál es el precio rebajado en $?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Es decir, se vende al ' + (disc[2] * 100) + '% del precio de etiqueta: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% de descuento (85%)', 0.85], ['25% de descuento (75%)', 0.75], ['5% de descuento (95%)', 0.95], ['35% de descuento (65%)', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Gran rebaja: los artículos con precio original de ' + mp + ' $ tienen todos un ' + disc[0] + '; ¿a cuántos $ se venden ahora?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; precio de venta = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% de descuento (80%)', 0.8], ['30% de descuento (70%)', 0.7], ['15% de descuento (85%)', 0.85], ['25% de descuento (75%)', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Unas zapatillas con precio original de ' + mp + ' $ se vende ahora con un ' + disc[0] + '; ¿cuántos $ ahorra un cliente al comprar este abrigo?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Ahorro = precio de etiqueta × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% de descuento (80%)'], [0.7, '30% de descuento (70%)'], [0.75, '25% de descuento (75%)'], [0.85, '15% de descuento (85%)'], [0.6, '40% de descuento (60%)']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Un par de zapatillas con precio original de ' + mp + ' $ se rebaja ahora a ' + sp + ' $; ¿con qué descuento se venden estas zapatillas?',
        pair[1], ['80% de descuento (20%)', '70% de descuento (30%)', pair[1] === '20% de descuento (80%)' ? '25% de descuento (75%)' : '20% de descuento (80%)'],
        'Porcentaje del precio = precio de venta ÷ precio original × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, es decir, ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% de descuento (80%)', 0.8], ['10% de descuento (90%)', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Cada ' + item + ' Con precio de etiqueta de ' + mp + ' $, ' + nm + ' Compró ' + qty + ' unidades con un ' + disc[0] + '; ¿cuántos $ hay que pagar en total?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Precio total = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Descompón ' + p + ' $ en el banco con una tasa de interés anual del ' + r + '%; ¿cuántos $ de interés se obtienen tras 1 año?',
        inter + ' €', [(p + inter) + ' €', (inter * 10) + ' €', (inter / 2) + ' €'],
        'Interés simple = capital × tasa anual × años = ' + p + ' × ' + r + '% × 1 = ' + inter + ' $.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Descompón ' + p + ' $ en un depósito a plazo fijo de 2 años con interés anual del ' + r + '%; al vencer el plazo, ¿cuántos $ se retiran en total (capital + interés)?',
        (p + inter) + ' €', [inter + ' €', (p + inter / 2) + ' €', (p + inter * 2) + ' €'],
        'Interés de 2 años = ' + p + ' × ' + r + '% × 2 = ' + inter + ' $; capital + interés = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' $.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Una juguetería compra una maqueta a precio de coste de ' + cost + ' $ y la vende con un ' + prof + '% de ganancia; ¿cuál es el precio de venta en $?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Precio de venta = coste × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'El dueño de la tienda compra un artículo por ' + cost + ' $ y en liquidación lo vende con una pérdida del ' + loss + '%; ¿cuál es el precio de venta en $?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Precio de venta = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Una familia almuerza en un restaurante; la comida cuesta en total ' + bill + ' $, más un «10% de servicio»; ¿cuántos $ deben pagar en total?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Servicio (10%) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' $; total a pagar = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Compra una mochila con precio de etiqueta de ' + mp + ' $ y un 25% de descuento (75%); si paga con un billete de 200 $, ¿cuántos $ deben devolverle?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Precio rebajado = ' + mp + ' × 75% = ' + H.money(sp) + '; cambio = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Compra 3 y llévate 1 gratis', ans: '25% de descuento (75%)', w: ['70% de descuento (30%)', '75% de descuento (25%)', '33% de descuento (67%)'], note: 'Pagas 3 unidades y recibes 4: 3 ÷ 4 = 75% = 25% de descuento (75%)' },
        { txt: 'Compra 4 y llévate 1 gratis', ans: '20% de descuento (80%)', w: ['80% de descuento (20%)', '25% de descuento (75%)', '15% de descuento (85%)'], note: 'Pagas 4 unidades y recibes 5: 4 ÷ 5 = 80% = 20% de descuento (80%)' },
        { txt: '2x1 (compra 1 y llévate 1 gratis)', ans: '50% de descuento (50%)', w: ['90% de descuento (10%)', '10% de descuento (90%)', '25% de descuento (75%)'], note: 'Pagas 1 unidad y recibes 2: 1 ÷ 2 = 50% = 50% de descuento (50%)' }
      ]);
      return H.mkQ(1, 'En el supermercado una bebida tiene la oferta « ' + pack.txt + ' » (todas las botellas al mismo precio); ¿a qué descuento equivale esta promoción?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Un cartel del centro comercial dice «Todo al ' + offPct + '% OFF». Una sudadera con precio de etiqueta de ' + mp + ' $, ¿cuál es su precio rebajado en $?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        '¡Trampa habitual en los descuentos! « ' + offPct + '% OFF» significa restar un ' + offPct + '% (es decir, pagar el ' + (100 - offPct) + '%), ¡nunca multiplicar por ' + offPct + '%! Precio rebajado = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Diferencia entre «pagar el X%» y «X% OFF»' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% de descuento (80%)', 0.8], ['25% de descuento (75%)', 0.75], ['40% de descuento (60%)', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Una maleta se vende con un ' + disc[0] + ' a un precio rebajado de ' + H.money(sp) + '. ¿Cuál es su precio original (de etiqueta) en $?',
        mp + ' €', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' €'],
        'Precio original = precio rebajado ÷ porcentaje pagado = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' $.',
        { mode: 'fill', trap: 'Hallar el precio original a partir del precio rebajado' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% de descuento (80%)', 0.8, 20], ['25% de descuento (75%)', 0.75, 25], ['30% de descuento (70%)', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Un diccionario de tapa dura se vende con un ' + disc[0] + ' y cuesta ' + save + ' $ menos que el precio de etiqueta; ¿cuál es el precio de etiqueta en $?',
        mp + ' €', [H.fmt(H.rd(save / disc[1], 1)) + ' €', (save * 2) + ' €', (mp - save) + ' €'],
        'Clave del problema: ' + save + ' $ es la «cantidad ahorrada», que corresponde a la rebaja (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Precio de etiqueta = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' $.',
        { mode: 'word', trap: 'Hallar el precio original a partir del ahorro' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Un abrigo de plumas con precio de etiqueta de ' + mp + ' $ se vende primero con un 20% de descuento (80%), y los socios obtienen un 10% de descuento adicional (90%) («descuento sobre descuento»). ¿Cuántos $ paga un socio al final?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Trampa de descuentos acumulados: 20% y luego 10% de descuento es × 80% × 90% = 72% (28% de descuento), ¡nunca 30% de descuento (70%)! Precio = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Descuentos acumulados («descuento sobre descuento»)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Descompón ' + p + ' $ en el banco con una tasa de interés anual del ' + r + '%; ¿cuántos $ de interés se obtienen tras «medio año»?',
        inter + ' €', [(inter * 2) + ' €', (inter * 12) + ' €', (p + inter) + ' €'],
        'Trampa de tiempo oculto: «medio año» = 0.5 años (6/12 años). Interés = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' $ (no olvides multiplicar por 0.5).',
        { mode: 'fill', trap: 'Dato oculto: medio año = 0.5 años' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Una misma mochila con precio de etiqueta de 400 $ tiene distintas ofertas en cuatro tiendas; ¿en qué tienda resulta 【más barata】?',
        'Tienda C: 30% OFF',
        ['Tienda A: 25% de descuento (75%)', 'Tienda B: 20% OFF', 'Tienda D: 20% de descuento (80%) y luego menos 25 $'],
        'Cálculo uno a uno: Tienda A 400×75%=300 $; Tienda B 400×80%=320 $; Tienda C 400×70%=280 $; Tienda D 400×80%−25=295 $; ¡así que la Tienda C es la más barata!',
        { mode: 'mc', trap: 'Comparación de descuentos entre cuatro tiendas' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'El dueño compra unos auriculares a un coste de ' + cost + ' $, fija el precio de etiqueta subiendo el coste un 50% y luego los vende con un 20% de descuento (80%). ¿Cuántos $ ganó al final? (¿O qué porcentaje ganó?)',
        'Ganó ' + profit + ' $ (20%)',
        ['Ganó ' + (mp - cost) + ' $ (30%)', 'Perdió ' + profit + ' €', 'Ni ganó ni perdió (0 $)'],
        'Pasos: (1) Precio de etiqueta = ' + cost + ' × (1 + 50%) = ' + mp + ' $; (2) Precio de venta = ' + mp + ' × 80% = ' + sp + ' $; (3) Ganancia = ' + sp + ' − ' + cost + ' = ' + profit + ' $ (20%).',
        { mode: 'word', trap: 'Coste → etiqueta → descuento → ganancia neta' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'El precio original de la comida en un restaurante es ' + bill + ' $; los socios tienen un 20% de descuento (80%) en la comida, pero el «10% de servicio» se calcula sobre el 【precio original】. ¿Cuál es el total a pagar en $?',
        total + ' €', [(discSp * 1.1) + ' €', (bill * 0.9) + ' €', (discSp + 10) + ' €'],
        '¡Trampa de lectura: el servicio se calcula sobre el precio original! Comida rebajada = ' + bill + ' × 80% = ' + discSp + ' $, servicio (10%) = ' + bill + ' × 10% = ' + svc + ' $, total = ' + total + ' $.',
        { mode: 'word', trap: 'Servicio del 10% calculado sobre el precio original' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Primero elimina sumas y restas: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; luego multiplicaciones y divisiones: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Suma a ambos lados ' + b + ' para obtener ' + a + 'x = ' + (c + b) + ', y luego divide ambos lados entre ' + a + ' para obtener x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Resuelve la ecuación: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Primero resta ' + b + ' para obtener x/' + a + ' = ' + q + ', y luego multiplica por ' + a + ' para obtener x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Resuelve la ecuación: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Primero suma ' + b + ' para obtener x/' + a + ' = ' + q + ', y luego multiplica por ' + a + ' para obtener x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Primero trata todo el paréntesis como un bloque y divide ambos lados entre ' + a + ' para obtener x + ' + b + ' = ' + (x + b) + ', por lo tanto x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Dividimos ambos lados entre ' + a + ' y obtenemos x - ' + b + ' = ' + (x - b) + ', y sumamos ' + b + ' para obtener x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Primero agrupamos los términos semejantes: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', por lo tanto x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Primero agrupamos: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Resuelve la ecuación: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Multiplicamos ambos lados por el inverso ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Resuelve la ecuación: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Compró ' + qty + ' unidades iguales de ' + item + ' y un estuche de ' + extra + ' $, pagando en total ' + tot + ' $. ¿Cuánto cuesta cada ' + item + '? (Debes plantear una ecuación)',
        unit + ' €', [Math.round((tot + extra) / qty) + ' €', (unit + 2) + ' €', (tot - extra) + ' €'],
        'Sea x $ el precio de cada ' + item + ': ' + qty + 'x + ' + extra + ' = ' + tot + ', de donde x = ' + unit + '. Respuesta: cada unidad cuesta ' + unit + ' $.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'El perímetro de un jardín rectangular es de ' + P + ' m y su largo es de ' + L + ' m. ¿Cuánto mide su ancho en metros? (Debes plantear una ecuación)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Sea y m el ancho: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Si ' + a + 'x − ' + b + ' = ' + c + ', entonces ¿cuál es el valor de «x + ' + askAdd + ' »?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        '¡Trampa de lectura! Primero despejamos x = ' + x + ', pero la pregunta pide x + ' + askAdd + ', ¡no te detengas al hallar x! Respuesta = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Tras hallar x, hay que sustituirlo para calcular el valor de la expresión algebraica' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Resuelve la ecuación: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Cuando la incógnita está después del signo menos, ¡no sumes ' + c + ' y ' + b + ' ! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', por lo tanto k = ' + x + '。',
        { mode: 'fill', trap: 'La incógnita está en la posición del sustraendo' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Hay ' + a + ' pegatinas; respecto a ' + p[1] + ' multiplicado por ' + m + ' , menos ' + less + ' pegatinas. ' + p[1] + ', ¿cuántas pegatinas tiene? (Debes plantear una ecuación)',
        b + ' pegatinas', [Math.round((a - less) / m) + ' pegatinas', (a * m - less) + ' pegatinas', (b + 4) + ' pegatinas'],
        'Sea x el número de pegatinas que tiene ' + p[1] + ': ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (¡no restes solo por ver «menos»!).',
        { mode: 'word', trap: 'Comparación inversa: X menos que N veces B; hallar B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' y ' + friends + ' amigos pidieron juntos el mismo menú del día. Tras usar un cupón de ' + disc + ' $, pagaron en total ' + paid + ' $. ¿Cuál era el precio original de cada menú? (Debes plantear una ecuación)',
        each + ' €', [Math.round((paid + disc) / friends) + ' €', Math.round((paid - disc) / people) + ' €', (each + 5) + ' €'],
        'Trampa de cantidad oculta: « ' + nm + ' y ' + friends + ' amigos» son en total ' + people + ' personas. Sea x $ el precio original de cada menú: ' + people + 'x − ' + disc + ' = ' + paid + ', de donde x = ' + each + '。',
        { mode: 'word', trap: 'Cantidad oculta: el protagonista y N amigos son N+1 personas en total' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'El área de un trapecio es ' + area + ' cm², su base inferior es de ' + b + ' cm y su altura mide ' + h + ' cm. ¿Cuántos cm mide su base superior? (Debes plantear una ecuación)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Sea y cm la base superior: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + '; primero multiplicamos por 2 para obtener (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', de donde y = ' + a + ' cm。',
        { mode: 'word', trap: 'Olvidar multiplicar por 2 al despejar la fórmula del trapecio' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' y ' + p[1] + ' tienen en total ' + tot + ' canicas. La cantidad de ' + p[0] + ' equivale a la de ' + p[1] + ' multiplicado por ' + m + ' veces. ' + p[0] + ', ¿cuántas canicas tiene?',
        (m * b) + ' puntos', [b + ' puntos', Math.round(tot / m) + ' puntos', (m * b - b) + ' puntos'],
        'Sea x el número de pegatinas que tiene ' + p[1] + ' tiene x canicas, entonces ' + p[0] + ' Hay ' + m + ' x canicas; x + ' + m + 'x = ' + tot + ' para obtener x = ' + b + '. Atención, la pregunta pide [' + p[0] + '], por lo tanto es ' + m + ' × ' + b + ' = ' + (m * b) + ' canicas.',
        { mode: 'mc', trap: 'Ecuación de suma y múltiplo + pregunta por el mayor (no por x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Resuelve la ecuación: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Reducimos a común denominador y agrupamos: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Ecuación con fracciones de distinto denominador: reducir a común denominador y agrupar' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'La suma de tres números pares consecutivos es ' + tot + '. ¿Cuál es el número par [mayor]? (Debes plantear una ecuación)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Sea x el número par menor; los otros dos son (x + 2) y (x + 4): x + (x + 2) + (x + 4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; el número mayor es ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Números pares consecutivos (diferencia de 2) y pregunta por el mayor' });
    }
  ];

  // =========================================================================
  // 06. MATH-P6-06-VOLWATER：體積與容量（排水法）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-06-VOLWATER'] = [
    function () { // T01 基本水位上升求單一石頭體積（附動態水箱圖）
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10, 12]);
      var h1 = H.ri(5, 8), dh = H.ri(2, 4), h2 = h1 + dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Como se muestra en la figura, un depósito rectangular mide ' + L + ' cm de largo y ' + W + ' cm, y la profundidad inicial del agua es de ' + h1 + ' cm. Tras introducir una piedra y sumergirla por completo, el nivel del agua sube hasta ' + h2 + ' cm. ¿Cuál es el volumen de la piedra en cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volumen de la piedra = área de la base del depósito × aumento del nivel del agua = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Piedra') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Un depósito rectangular mide ' + L + ' cm de largo y ' + W + ' cm, y tras introducir ' + n + ' canicas de vidrio del mismo tamaño (todas sumergidas), la profundidad del agua pasa de ' + h1 + ' cm a ' + h2 + ' cm. ¿Cuál es el volumen promedio de cada canica en cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Primero calculamos el volumen total de las ' + n + ' canicas: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; luego dividimos entre ' + n + ' y obtenemos por cada canica ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' Canicas') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'En un vaso medidor había inicialmente ' + v1 + ' mL de agua; al introducir una bola de hierro y sumergirla por completo, la marca del agua sube hasta ' + v2 + ' mL. ¿Cuál es el volumen de esta bola de hierro en cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, volumen de la bola de hierro = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Descompón ' + L + ' litros (L) a centímetros cúbicos (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, por lo tanto ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'La capacidad de una pecera es de ' + cm3 + ' cm³; ¿a cuántos litros (L) equivale?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Las medidas interiores de un depósito rectangular son ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm. ¿Cuántos litros de agua puede contener como máximo?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Capacidad = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Un tanque rectangular mide ' + L + ' cm de largo y ' + W + ' cm y tiene en su interior un coral totalmente sumergido; en ese momento, la profundidad del agua es de ' + h2 + ' cm. Al sacar el coral, la profundidad del agua baja a ' + h1 + ' cm. ¿Cuál es el volumen del coral en cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'El volumen de agua que baja es el volumen del coral: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Largo ' + L + ' cm de largo y ' + W + ' cm contiene una cantidad adecuada de agua; al introducir un bloque metálico con un volumen de ' + vol + ' cm³ (totalmente sumergido y sin que se desborde agua), ¿cuántos cm sube el nivel del agua?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Altura que sube = volumen del objeto ÷ área de la base = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'En un vaso de rebose [lleno hasta el borde], al introducir un muñeco macizo de madera (totalmente sumergido), el agua que se desborda llena exactamente un vaso medidor de ' + overflow + ' mL. ¿Cuál es el volumen de este muñeco en cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Cuando el depósito está lleno, el volumen del agua desbordada = volumen del objeto sumergido = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Descompón ' + Ltr + ' litros de agua limpia se vierten en una pecera rectangular vacía de ' + L + ' cm de largo y ' + W + ' cm. ¿Cuál es la profundidad del agua dentro de la pecera en cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; profundidad del agua = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Una caja de plástico cúbica tiene una arista interior de ' + s + ' cm. ¿Cuántos litros de agua puede contener como máximo?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Al usar el «método de desplazamiento de agua» para medir con precisión el volumen de una piedra irregular, ¿cuál de las siguientes condiciones se [debe] cumplir?',
        'La piedra debe quedar totalmente sumergida en el agua',
        ['La piedra debe flotar en la superficie del agua', 'El depósito debe llenarse primero hasta el borde', 'El depósito debe ser un cubo', ],
        'Si el objeto solo está sumergido hasta la mitad, el agua desplazada solo equivale al volumen de la parte sumergida y no permite medir el volumen total; por eso debe quedar totalmente sumergido.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Una caja gruesa de madera [sin tapa] está hecha con tablas de ' + th + ' cm de grosor y sus medidas exteriores son ' + outL + ' cm de largo y ' + outW + ' cm de largo y ' + outH + ' cm. ¿Cuál es su capacidad en cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        '¡Trampa clásica de examen! «Sin tapa» significa que solo hay tabla en la base y no arriba: largo interior = ' + outL + ' − 2×' + th + ' = 20 cm, ancho interior = ' + outW + ' − 2×' + th + ' = 15 cm, y al alto interior solo se le resta 1 vez el grosor = ' + outH + ' − ' + th + ' = 10 cm. Capacidad = 20 × 15 × 10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Caja gruesa sin tapa (al alto solo se le resta 1 vez el grosor)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Las medidas interiores de una caja de cartón rectangular son ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm. ¿Cuántos bloques cúbicos de ' + s + ' cm de arista caben como máximo?',
        ans + ' manzanas', [wrong + ' manzanas', (ans + 4) + ' manzanas', (ans * 2) + ' manzanas'],
        '¡Trampa obligatoria de «división entera por lado»! No se pueden dividir los volúmenes directamente (daría por error ' + wrong + ' unidades); hay que ver cuántos caben en cada lado: largo 11 ÷ 3 = 3, ancho 7 ÷ 3 = 2, alto 8 ÷ 3 = 2 capas; como máximo caben 3 × 2 × 2 = ' + ans + ' manzanas.',
        { mode: 'mc', trap: 'Redondear por cada lado al colocar cubos' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + boxH + ' cm tiene inicialmente una profundidad de agua de ' + h1 + ' cm. Tras introducir una piedra grande y sumergirla por completo, el depósito se llena y se desbordan ' + overflow + ' mL de agua. ¿Cuál es el volumen de la piedra grande en cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Trampa de dos tramos con desbordamiento: volumen de la piedra = espacio restante llenado + agua desbordada = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Objeto introducido en depósito no lleno que provoca desbordamiento' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Un depósito rectangular tiene medidas interiores de «0.5 metros de largo» y «20 centímetros de ancho»; al introducir una maqueta y sumergirla por completo, el nivel del agua sube « ' + (dhCm * 10) + ' milímetros». ¿Cuál es el volumen de la maqueta en cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Primero unificamos todo en centímetros: 0.5 metros = 50 cm, ' + (dhCm * 10) + ' milímetros = ' + dhCm + ' cm; volumen = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Uso mixto de tres unidades: metros, centímetros y milímetros' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Largo ' + L + ' cm de largo y ' + W + ' cm tiene inicialmente una profundidad de agua de ' + h1 + ' cm; tras introducir una piedra decorativa de ' + vol + ' cm³ de volumen (totalmente sumergida y sin desbordamiento), ¿[hasta] cuántos cm sube ahora la profundidad del agua?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Trampa de lectura: «lo que subió» es ' + dh + ' cm, pero la pregunta pide «sube hasta», por lo que la profundidad actual = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Trampa de palabras clave: «subió» vs. «sube hasta»' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Un depósito de 100 cm² de área de base tiene una profundidad inicial de agua de ' + h0 + ' cm. Al introducir primero la bola grande, la profundidad sube hasta ' + h1 + ' cm; luego, al introducir la bola pequeña (ambas sumergidas), la profundidad sube hasta ' + h2 + ' cm. ¿Cuál es el volumen de la bola pequeña en cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'La bola pequeña solo hace subir el nivel del agua de ' + h1 + ' cm a ' + h2 + ' cm, por lo que el volumen de la bola pequeña = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (no restes la profundidad inicial de ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Al introducir dos objetos sucesivamente, solo se cuenta la segunda diferencia de nivel' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'En un recipiente de rebose lleno de agua, al introducir 1 bola de hierro grande y 2 pequeñas se derraman ' + w1 + ' mL de agua; si se introducen 1 bola de hierro grande y 5 pequeñas, se derraman ' + w2 + ' mL de agua. ¿Cuál es el volumen de cada bola de hierro grande en cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'La diferencia entre ambos casos son 3 bolas pequeñas: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; bola grande = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Método de desplazamiento de agua por eliminación para hallar el volumen de las bolas' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'El tanque A mide de largo ' + L1 + ' cm de largo y ' + W1 + ' cm y tiene una profundidad de agua de ' + h1 + ' cm. Ahora se vierte toda el agua del tanque A en el tanque B vacío, que mide de largo ' + L2 + ' cm de largo y ' + W2 + ' cm. ¿Cuál es la profundidad del agua en el tanque B en cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'El volumen del agua no cambia: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; profundidad en el tanque B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'El volumen del agua se mantiene constante al cambiar de recipiente' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P6 Topics 07–12（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 07: MATH-P6-07-CIRCUM       圓周（一）：圓的性質與圓周率 π
   - 08: MATH-P6-08-SEMIARC      圓周（二）：半圓周界、扇形周界與跑道組合
   - 09: MATH-P6-09-CIRCAREA     圓面積（切餅拼長方形 A = πr² 與圓環面積）
   - 10: MATH-P6-10-SPEED        速率（時間、距離、速率與往返行程）
   - 11: MATH-P6-11-PROTRACTOR   角（二）：量角器讀數、平角、周角與反角
   - 12: MATH-P6-12-TESSELLATION 圖形密鋪（平面無縫鑲嵌與 360° 頂點條件）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el diámetro del círculo es ' + d + ' cm. Calcula la circunferencia de este círculo. (Usa π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Circunferencia = π × diámetro = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el radio del círculo es ' + r + ' cm. Calcula la circunferencia de este círculo. (Usa π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Primero halla el diámetro a partir del radio: ' + r + ' × 2 = ' + (2 * r) + ' cm; circunferencia = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'El diámetro de un plato circular es ' + d + ' cm. ¿Cuánto mide su circunferencia en cm? (Usa π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'El diámetro es múltiplo de 7, así que simplificar con π = 22/7 es lo más preciso: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'El radio de un parterre circular es ' + r + ' m. Si se coloca una valla de alambre alrededor del borde del parterre, ¿cuántos metros mide la valla? (Usa π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Circunferencia = 2 × ' + r + ' × 22/7 = ' + c + ' metros.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'La circunferencia de un círculo es ' + H.fmt(c) + ' cm. ¿Cuál es su diámetro en cm? (Usa π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diámetro = circunferencia ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Una cuerda de ' + c + ' cm de alambre forman exactamente un círculo. ¿Cuál es el radio de este círculo en cm? (Usa π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diámetro = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; radio = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'El diámetro de la rueda de una bicicleta es ' + d + ' cm. Si la rueda gira hacia adelante ' + turns + ' vueltas, ¿cuántos metros avanza en total? (Usa π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Distancia de 1 vuelta = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' vueltas = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (¡recuerda convertir a metros!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Sobre las propiedades del círculo, ¿cuál de las siguientes afirmaciones es [CORRECTA]?',
        'En un mismo círculo, el diámetro es 2 veces el radio, y el círculo tiene infinitos ejes de simetría',
        ['El valor exacto de π es exactamente igual a 3.14', 'El número π de un círculo grande es mayor que el de un círculo pequeño', 'El círculo solo tiene 4 ejes de simetría'],
        'Sin importar el tamaño del círculo, π es siempre un número decimal infinito no periódico fijo (aprox. 3.14159…), y 3.14 es solo una aproximación; el círculo tiene infinitos ejes de simetría.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'El diámetro del círculo grande es ' + d1 + ' cm y el diámetro del círculo pequeño es ' + d2 + ' cm. ¿Cuántos cm más larga es la circunferencia del círculo grande que la del pequeño? (Usa π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Diferencia de circunferencias = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'El minutero de un reloj de pared mide ' + r + ' cm. Al cabo de 1 hora, ¿cuántos cm recorre la punta del minutero? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'La longitud del minutero es el radio ' + r + ' cm; en 1 hora da exactamente 1 vuelta completa: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Si el radio de un círculo pasa a ser ' + k + ' veces el original, ¿cuántas veces mayor será su circunferencia?',
        k + ' veces', [(k * k) + ' veces', (k * 2) + ' veces', 'No cambia'],
        'Como C = 2πr, la circunferencia es directamente proporcional al radio: si el radio pasa a ser ' + k + ' veces el original, la circunferencia también pasa a ser ' + k + ' veces mayor (¡el área sería ' + (k * k) + ' veces mayor!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Con un alambre de ' + H.fmt(rope) + ' cm de cuerda de cáñamo dan exactamente ' + wraps + ' vueltas alrededor de un tronco circular. ¿Cuál es el diámetro de la sección transversal del tronco en cm? (Usa π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Primero halla la circunferencia de 1 vuelta: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; diámetro = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Con un alambre de ' + total + ' cm de cuerda se enrollan alrededor de una lata cilíndrica ' + wraps + ' vueltas y sobran ' + extra + ' cm. ¿Cuál es el diámetro de la base de la lata en cm? (Usa π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Primero resta los ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm sobrantes; diámetro = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Primero resta la cuerda sobrante y luego divide entre el número de vueltas' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'De un papel rectangular de ' + L + ' cm de largo y ' + W + ' cm de una cartulina rectangular se recorta el círculo [MÁS GRANDE] posible. ¿Cuál es la circunferencia de este círculo en cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'El diámetro del círculo máximo está limitado por el lado más corto del rectángulo (ancho ' + W + ' cm, nunca el largo ' + L + ' cm). Circunferencia = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Recortar el círculo máximo dentro de un rectángulo (diámetro = ancho)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'El radio de una rueda de medición (trundle wheel) es ' + r + ' cm. Si rueda en línea recta por una pista durante ' + H.fmt(distM) + ' m, ¿cuántas vueltas dio la rueda? (Usa π = 22/7)',
        turns + ' vueltas', [(turns * 2) + ' vueltas', H.fmt(turns / 100) + ' vueltas', (turns + 10) + ' vueltas'],
        'Circunferencia de 1 vuelta = 2 × 35 × 22/7 = 220 cm = 2.2 m; número de vueltas = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' vueltas (doble trampa: dan el radio + conversión de m/cm).',
        { mode: 'word', trap: 'Radio × 2 + mezcla de unidades entre metros y centímetros' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'El minutero de un reloj grande mide ' + r + ' cm. Desde las 2:00 p.m. hasta las 2: ' + mins + ' , ¿cuántos cm se desplazó la punta del minutero? (Usa π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Transcurren ' + mins + ' minutos, es decir, ' + H.frac(mins, 60) + ' de vuelta; distancia = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Convertir la fracción de minutos del reloj en vueltas' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Un alambre que forma exactamente un cuadrado de lado ' + side + ' cm se endereza y se vuelve a doblar para formar un círculo. ¿Cuál es el diámetro de este círculo en cm? (Usa π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'La longitud total del alambre no cambia = ' + side + ' × 4 = ' + c + ' cm; diámetro del círculo = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Al transformar un cuadrado en círculo, el perímetro no cambia' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Como se muestra en la figura, un círculo está inscrito exactamente en un cuadrado de lado ' + s + ' cm. Calcula la circunferencia de este círculo. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'El diámetro del círculo inscrito es igual al lado del cuadrado: ' + s + ' cm (¡no es el radio!), circunferencia = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Lado del cuadrado = diámetro del círculo inscrito' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Con una cuerda se atan firmemente 2 latas de bebida cilíndricas cuyo diámetro de sección transversal es ' + d + ' cm dando una vuelta (sin contar el nudo). ¿Cuántos cm de cuerda se necesitan como mínimo? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Los dos semicírculos de los extremos forman juntos 1 circunferencia completa (' + H.fmt(H.rd(d * pi, 2)) + ' cm), y los dos tramos rectos superior e inferior miden 1 diámetro cada uno (2 × ' + d + ' = ' + (2 * d) + ' cm), en total ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Atar dos latas circulares = 1 circunferencia + 2 diámetros' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Un estadio circular tiene dos pistas concéntricas, interior y exterior, separadas por ' + gap + ' m (el radio de la pista interior es de 20 m). Tras correr una vuelta, ¿cuántos metros más larga es la pista exterior que la interior? (Usa π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'El radio exterior mide ' + gap + ' m más que el interior; diferencia de perímetros = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (¡no depende del radio interior de 20 m!).',
        { mode: 'word', trap: 'Diferencia de perímetros de círculos concéntricos = 2π × ancho' });
    }
  ];

  // =========================================================================
  // 08. MATH-P6-08-SEMIARC：半圓周界、扇形周界與跑道組合（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-08-SEMIARC'] = [
    function () { // T01 求半圓的「弧長」（不含直徑）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      return H.mkQ(1, 'El diámetro de un semicírculo es ' + d + ' cm. Calcula la [LONGITUD DEL ARCO] de este semicírculo (sin incluir el diámetro, usa π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Atención, el problema solo pregunta la «longitud del arco»: longitud del arco semicircular = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Como se muestra en la figura, calcula el [PERÍMETRO] de este semicírculo de diámetro ' + d + ' cm. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Perímetro del semicírculo = longitud del arco semicircular + diámetro = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el radio del semicírculo es ' + r + ' cm. Calcula el perímetro de este semicírculo. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Perímetro del semicírculo = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (¡recuerda sumar los dos radios, es decir, el diámetro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Como se muestra en la figura, calcula el perímetro de este cuarto de círculo de radio ' + r + ' cm. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perímetro del cuarto de círculo = 1/4 de la circunferencia + dos radios = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Como se muestra en la figura, una pista de atletismo está formada por un rectángulo central y dos semicírculos a los lados. El tramo recto mide ' + straight + ' m de largo y de ancho (diámetro del semicírculo) ' + d + ' m. ¿Cuál es la longitud total de una vuelta a la pista en metros? (Usa π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Los dos semicírculos laterales forman 1 circunferencia completa (' + d + ' × 22/7 = ' + c + ' m), más los dos tramos rectos superior e inferior (' + straight + ' × 2 = ' + (2 * straight) + ' m), en total ' + ans + ' m (¡no sumes los diámetros punteados!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'A una pizza circular (de radio ' + r + ' cm) se le corta 1/4. ¿Cuál es el perímetro de los 3/4 de pizza restantes en cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perímetro = 3/4 de circunferencia + los dos radios del corte = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Un sector circular tiene un ángulo central de 60° y un radio de ' + r + ' cm. ¿Cuál es la longitud de su arco en cm? (Usa π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 de círculo; longitud del arco = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Un sector circular tiene un ángulo central de 120° y un radio de ' + r + ' cm. ¿Cuál es su [PERÍMETRO] en cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 de circunferencia = ' + H.fmt(arc) + ' cm, más los dos radios ' + (2 * r) + ' cm; perímetro = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Una puerta en arco está formada por un rectángulo inferior de ancho ' + d + ' cm de largo y ' + sideH + ' cm, más un semicírculo superior de diámetro ' + d + ' cm. Calcula el perímetro exterior de toda la puerta. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'El perímetro exterior incluye: la longitud del arco semicircular (' + H.fmt(arc) + ') + los dos lados rectos laterales (' + (2 * sideH) + ') + la base (' + d + ')= ' + H.fmt(ans) + ' cm (no se debe contar dos veces la unión central).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Un granjero cerca un huerto semicircular apoyado contra un muro recto con un diámetro de ' + d + ' m (el lado pegado al muro no necesita valla). ¿Cuántos metros de valla necesita? (Usa π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'El diámetro ya está junto al muro, así que solo hace falta cercar el arco semicircular: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Se unen extremo con extremo dos arcos semicirculares, ambos de diámetro ' + d + ' cm, formando una curva en forma de «S». ¿Cuál es la longitud total de esta curva en cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Dos arcos semicirculares iguales forman exactamente 1 circunferencia completa: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Se corta una cartulina circular de ' + d + ' cm de diámetro por su diámetro en dos semicírculos. ¿En cuántos cm aumentó la suma de los perímetros de ambos semicírculos respecto a la circunferencia original?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (el perímetro total no cambia)', (d / 2) + ' cm'],
        'Al hacer un corte aparecen «dos diámetros» nuevos en los bordes del corte, por lo que el perímetro total aumenta 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'El radio de una tabla semicircular es de ' + r + ' cm. ¿Cuál es su perímetro en cm? (Usa π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '¡Trampa número 1 de 6.º! Al perímetro del semicírculo hay que sumarle el diámetro (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (si solo se suma 1 radio o se olvida el diámetro, se pierde todo el ejercicio).',
        { mode: 'mc', trap: 'El perímetro del semicírculo debe incluir el diámetro (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'El perímetro de un semicírculo es ' + H.fmt(p) + ' cm. Halla el radio de este semicírculo. (Usa π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Perímetro del semicírculo = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (¡no dividas directamente entre π!).',
        { mode: 'word', trap: 'Hallar el radio a partir del perímetro del semicírculo (÷ (π + 2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' corrió alrededor de una pista estándar con rectas de 90 m y dos semicírculos de 70 m de diámetro en los extremos durante ' + laps + ' vueltas. ¿Cuántos kilómetros corrió en total? (Usa π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 vuelta = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' vueltas = ' + (400 * laps) + ' metros = ' + totalKm + ' km (¡cuidado al convertir metros a kilómetros: ÷ 1000!).',
        { mode: 'word', trap: 'Varias vueltas a la pista + trampa de conversión de metros a km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Una figura está formada arriba por 1 arco semicircular grande de ' + D + ' cm de diámetro, y abajo por 2 arcos semicirculares pequeños de ' + (D / 2) + ' cm de diámetro cada uno (sin lados rectos). ¿Cuál es el perímetro de esta figura en cm? (Usa π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Arco semicircular grande = ' + (ans / 2) + ' cm; los dos arcos semicirculares pequeños juntos equivalen a 1 circunferencia de diámetro ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm; perímetro total = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Arco semicircular grande + dos arcos semicirculares pequeños (sin diámetros)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'De una pizza circular de diámetro ' + d + ' cm se corta un sector circular con un ángulo central de 90°. ¿Cuál es el perímetro de este trozo en cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'El enunciado da el diámetro ' + d + ' cm (radio ' + r + ' cm): longitud del arco = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, más dos radios (en total ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Hallar el perímetro de un sector de 90° dado el diámetro' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Al calcular el perímetro exterior de una pista estándar formada por un rectángulo y dos semicírculos a izquierda y derecha, ¿cuál de las siguientes fórmulas es correcta? (Sea L la longitud de cada recta y D el diámetro de los semicírculos)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Los dos diámetros internos están dentro de la figura y no forman parte del perímetro exterior, así que solo se suma «1 circunferencia completa (πD) + 2 tramos rectos (2L)».',
        { mode: 'mc', trap: 'No incluir líneas interiores en el perímetro exterior' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Un abanico de papel tiene forma de «cuarto de corona circular», con radio mayor de 14 cm y radio menor de 7 cm. Halla el perímetro de este abanico. (Usa π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Arco exterior = 2 × 14 × 22/7 ÷ 4 = 22 cm; arco interior = 2 × 7 × 22/7 ÷ 4 = 11 cm; cada lado recto mide (14 − 7) = 7 cm, en total 22 + 11 + 7 × 2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Perímetro de un sector de corona circular = arco exterior + arco interior + 2 × ancho' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Tomando como diámetro los cuatro lados de un cuadrado de ' + s + ' cm de lado, se dibujan hacia afuera 4 semicírculos formando una flor de cuatro pétalos. Halla el perímetro exterior de esta flor. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'El perímetro exterior está formado por 4 arcos semicirculares (= 2 circunferencias completas); ¡los cuatro lados del cuadrado están dentro y no se cuentan! Perímetro = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Perímetro exterior de la flor de 4 pétalos = 2 circunferencias (sin el cuadrado interior)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el radio del círculo es ' + r + ' cm. Halla el área de este círculo. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Área del círculo = π × radio × radio = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (no escribas cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el diámetro del círculo es ' + d + ' cm. Halla el área de este círculo. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Primero halla el radio: ' + d + ' ÷ 2 = ' + r + ' cm; área = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'El radio de un estanque circular es de ' + r + ' m. ¿Cuál es el área de la superficie del agua en m²? (Usa π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Área = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el radio del semicírculo es ' + r + ' cm. Halla el área de este semicírculo. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Área del semicírculo = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (¡al calcular el área no hay que sumar el diámetro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Como se muestra en la figura, halla el área de este cuarto de círculo de ' + r + ' cm de radio. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Área del cuarto de círculo = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Como se muestra en la figura, el radio mayor de una corona circular concéntrica es de ' + R + ' cm y el radio menor es de ' + r + ' cm. Halla el área de la corona circular sombreada. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Área de la corona circular = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (no calcules por error π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Se divide un círculo de ' + r + ' cm de radio en muchos sectores iguales y se colocan formando aproximadamente un rectángulo. ¿A qué se aproximan el «largo» y el «ancho» de este rectángulo?',
        'Largo = mitad de la circunferencia (πr), ancho = radio (r)',
        ['Largo = circunferencia completa (2πr), ancho = radio (r)', 'Largo = diámetro (2r), ancho = radio (r)', 'Largo = mitad de la circunferencia (πr), ancho = diámetro (2r)'],
        'Al formar el rectángulo, los lados superior e inferior están formados cada uno por la mitad de la circunferencia, por lo que largo = πr y ancho = r; de ahí se deduce que el área del círculo = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'La circunferencia de un parterre circular es de ' + H.fmt(c) + ' m. ¿Cuál es su área en m²? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Pasos: (1) radio = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) área = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el lado del cuadrado mide ' + s + ' cm y tiene inscrito el círculo más grande posible. Halla el área de la parte sombreada en gris. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Área sombreada = área del cuadrado − área del círculo = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Halla el área de un sector circular de ' + r + ' cm de radio y ' + deg + ' ° de ángulo central. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Área del sector = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Como se muestra en la figura, un campo deportivo está formado por un rectángulo central de ' + L + ' m y de ancho ' + d + ' m de largo y dos semicírculos a izquierda y derecha. Halla el área total del campo deportivo. (Usa π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Los dos semicírculos de los extremos forman 1 círculo de 7 m de radio (154 m²) + rectángulo central (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Una oveja está atada a una estaca en medio de una pradera llana con una cuerda de ' + rope + ' m de largo. ¿Cuál es el área máxima de hierba que puede comer la oveja? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'La longitud de la cuerda de ' + rope + ' m es el radio del círculo: área = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Si el diámetro de un círculo se multiplica por ' + k + ' , ¿por cuánto se multiplica su área?',
        (k * k) + ' veces', [k + ' veces', (k * 2) + ' veces', (k * k * k) + ' veces'],
        '¡El área es proporcional al cuadrado del radio (o diámetro)! Si se multiplica por ' + k + ' , el área se multiplica por ' + k + ' × ' + k + ' = ' + (k * k) + ' (no lo confundas con la circunferencia eligiendo ' + k + ' ).',
        { mode: 'mc', trap: 'El área varía con el cuadrado del radio (k² veces)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Alrededor de un estanque circular de ' + r + ' m de radio se construyó un sendero circular de ' + road + ' m de ancho. ¿Cuál es el área de este sendero en m²? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Primero halla el radio exterior R = ' + r + ' + ' + road + ' = ' + R + ' m; área del sendero = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Radio exterior de la corona = radio interior + ancho del camino' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Al calcular el área de un círculo de ' + r + ' cm de radio, ' + H.pick(H.NAMES) + ' calculó por error «3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». ¿En cuántos cm² supera la respuesta correcta a la suya? (Usa π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Área correcta del círculo = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², que supera a la circunferencia mal calculada en ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Distinguir entre r² (área) y 2r (circunferencia)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Después de dividir un círculo en partes iguales y formar un rectángulo aproximado, se observa que el perímetro de este rectángulo es ' + (2 * r) + ' cm mayor que la circunferencia original. ¿Cuál era el área del círculo original en cm²? (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '¡Los dos anchos que sobran al formar el rectángulo son exactamente «2 radios»! Por tanto, r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, y el área del círculo = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Perímetro extra al formar el rectángulo = 2r para hallar el área' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Dentro de un círculo de ' + d + ' cm de diámetro se dibuja el cuadrado más grande posible (su diagonal es el diámetro). ¿Cuál es el área de la parte que queda fuera del cuadrado en cm²? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Área del círculo = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; el cuadrado inscrito se divide en dos triángulos de base ' + d + ' y altura ' + r + ' , área = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; restante = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Área del mayor cuadrado inscrito en un círculo = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Con tres alambres exactamente de la misma longitud se forman un círculo, un cuadrado y un rectángulo. ¿Qué figura tiene el área más grande?',
        'Círculo', ['Cuadrado', 'Rectángulo', 'Las tres figuras tienen la misma área'],
        'Teorema isoperimétrico: a igual perímetro, cuantos más lados tiene el polígono regular, mayor es su área; el círculo tiene el área máxima (círculo > cuadrado > rectángulo).',
        { mode: 'mc', trap: 'Comparar áreas con igual perímetro (el círculo es mayor)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Dentro de un cuadrado de ' + r + ' cm de lado se dibujan dos cuartos de círculo tomando como centros dos vértices opuestos y con ' + r + ' cm de radio; ambos se superponen formando una región sombreada con forma de «hoja». Halla el área sombreada de la hoja. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        '¡Clásico ejercicio de áreas superpuestas! Área de la hoja = 2 cuartos de círculo − área del cuadrado = área del semicírculo − área del cuadrado = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Área de la hoja superpuesta (semicírculo − cuadrado)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'El área de un cuadrado es ' + sq + ' cm². Si se dibuja un círculo tomando como radio el lado de este cuadrado, ¿cuál es el área del círculo en cm²? (Usa π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Sustitución directa de nivel avanzado: área del cuadrado = lado × lado = r² = ' + sq + ' cm². No hace falta hallar r; sustituye directamente en área del círculo = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Sustituir r² directamente para hallar el área del círculo' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Un autobús recorrió ' + d + ' km por la autopista en ' + t + ' horas. ¿Cuál fue la velocidad media del autobús en km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Velocidad = distancia ÷ tiempo = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' corrió en la pista de atletismo a una velocidad de ' + v + ' m/s durante ' + t + ' segundos. ¿Cuántos metros corrió en total?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Distancia = velocidad × tiempo = ' + v + ' × ' + t + ' = ' + d + ' metros.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Un ferri navega a una velocidad de ' + v + ' km/h y recorre ' + H.fmt(d) + ' km, ¿cuántas horas tarda?',
        H.fmt(t) + ' horas', [H.fmt(t + 1) + ' horas', H.fmt(d * v) + ' horas', H.fmt(H.rd(t / 2, 2)) + ' horas'],
        'Tiempo = Distancia ÷ Velocidad = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' horas.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'La imagen muestra el gráfico de recorrido de ' + H.pick(H.NAMES) + ' en bicicleta. ¿Cuántos minutos [descansó (estuvo parado)] durante el trayecto?',
        restMin + ' minutos', [Math.round(t1 * 60) + ' minutos', Math.round(t3 * 60) + ' minutos', '0 minutos'],
        'En el gráfico de recorrido, el segmento horizontal representa que la distancia no cambia (descanso): de ' + t1 + ' h a ' + t2 + ' h, en total ' + H.fmt(t2 - t1) + ' h = ' + restMin + ' minutos.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'horas', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Según el gráfico de recorrido de abajo, ¿cuál es la velocidad media en las primeras ' + t1 + ' horas (en km/h)?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'En las primeras ' + t1 + ' horas recorrió ' + d1 + ' km, velocidad = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'horas', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Convierte la velocidad de ' + ms + ' m/s a km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 hora = 3600 segundos, 1 kilómetro = 1000 metros: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Un tren de metro circula a una velocidad de ' + kmh + ' km/h. ¿Cuántos metros recorre por segundo (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Un coche circula a una velocidad de ' + v + ' km/h durante ' + mins + ' minutos. ¿Cuántos kilómetros recorre en total?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Primero agrupa ' + mins + ' minutos en horas: ' + mins + '/60 = ' + H.frac(mins, 60) + ' horas; Distancia = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Dos coches, A y B, salen al mismo tiempo desde dos pueblos separados por ' + d + ' km y van uno hacia el otro. La velocidad del coche A es de ' + v1 + ' km/h y la del coche B es de ' + v2 + ' km/h. ¿Al cabo de cuántas horas se encuentran?',
        t + ' horas', [(t + 1) + ' horas', H.fmt(H.rd(d / v1, 1)) + ' horas', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' horas'],
        'Tiempo de encuentro = Distancia total ÷ Suma de velocidades = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' horas.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Un camión y un coche salen al mismo tiempo desde la misma estación en la misma dirección. La velocidad del coche es de ' + v1 + ' km/h y la del camión es de ' + v2 + ' km/h，' + t + ' horas después, ¿cuántos kilómetros separan a los dos vehículos?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Distancia en la misma dirección = (Diferencia de velocidades) × Tiempo = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Cuatro estudiantes participan en la final de 100 metros lisos con los siguientes resultados. ¿Qué estudiante tiene la velocidad [más rápida]?',
        'Lucas: 14.8 segundos',
        ['Mateo: 15.4 segundos', 'Hugo: 16.1 segundos', 'Diego: 15.05 segundos'],
        'A igual distancia, ¡cuanto menor es el tiempo empleado, mayor es la velocidad! 14.8 segundos es el menor tiempo, así que Lucas es el más rápido.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Un autocar sale del colegio a las 9:15 de la mañana y llega a su destino a las 10:45 de la mañana. En todo el recorrido viaja ' + d + ' km. ¿Cuál es su velocidad media en km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Tiempo de viaje = 10:45 − 9:15 = 1 hora y 30 minutos = 1.5 horas (¡no confundir con 1.3 horas!); Velocidad = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Un coche va desde el punto A hasta el punto B, situado a ' + pack.d + ' km de distancia. La velocidad de ida es de ' + pack.v1 + ' km/h, y vuelve al punto A por el mismo camino a ' + pack.v2 + ' km/h. ¿Cuál es la velocidad media de todo el trayecto de ida y vuelta en km/h?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        '¡Trampa clásica de examen de 6.º! Velocidad media = Distancia total ÷ Tiempo total; nunca hagas simplemente (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Distancia total = ' + (pack.d * 2) + ' km, Tiempo total = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' horas, Velocidad media = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Velocidad media de ida y vuelta = Distancia total ÷ Tiempo total' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Camina desde casa una distancia de ' + d + ' m hasta ' + H.pick(H.PLACES) + ', recoge un libro y vuelve de inmediato por el mismo camino. En [ida y vuelta] tarda en total ' + tMin + ' minutos. ¿Cuántos metros camina por minuto de media?',
        ans + ' m/min', [(ans / 2) + ' m/min', (d * 2) + ' m/min', (ans + 20) + ' m/min'],
        'Dato oculto: «ida y vuelta» = 2 trayectos. Distancia total = ' + d + ' × 2 = ' + (d * 2) + ' m; Velocidad = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/min.',
        { mode: 'fill', trap: 'Dato oculto: distancia de ida y vuelta × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Según el gráfico de recorrido de abajo (con 1 hora de descanso en medio), ¿cuál es la velocidad media de [todo el viaje (desde la salida hasta la llegada)] en km/h?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        '¡El denominador de la velocidad media total debe incluir el tiempo de descanso! Distancia total 24 km ÷ Tiempo total 3 horas = 8 km/h (si restaras el descanso daría erróneamente 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'horas', 'km'), trap: 'La velocidad media total debe incluir el tiempo de descanso' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Un coche circula a ' + v + ' km/h durante 1 hora y 15 minutos. ¿Cuántos kilómetros recorre en total?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        '¡Trampa del sistema sexagesimal! 1 hora y 15 minutos = 1 y 15/60 = 1.25 horas (¡nunca 1.15 horas!); Distancia = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 h 15 min = 1.25 horas (no 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Un guepardo corre a una velocidad de 25 m/s y una lancha rápida navega a 72 km/h. ¿Cuál va más rápido y por cuántos km/h de diferencia?',
        'El guepardo es más rápido, por 18 km/h',
        ['La lancha es más rápida, por 47 km/h', 'Ambos van a la misma velocidad', 'El guepardo es más rápido, por 10 km/h'],
        'Primero unificamos a km/h: guepardo = 25 × 3.6 = 90 km/h, lancha = 72 km/h, así que el guepardo es más rápido por 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Comparación mezclando unidades km/h y m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Un camión sale primero a 40 km/h y, ' + H.fmt(leadH) + ' horas después, un coche sale desde el mismo lugar por el mismo camino a 60 km/h para alcanzarlo. ¿Cuántas horas tarda el coche en alcanzar al camión?',
        H.fmt(catchT) + ' horas', [H.fmt(H.rd(gap / vFast, 1)) + ' horas', H.fmt(catchT + leadH) + ' horas', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' horas'],
        'El camión lleva de ventaja 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; cada hora se acerca (60 − 40) = 20 km; Tiempo de alcance = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' horas.',
        { mode: 'word', trap: 'Problema de alcance = Distancia de ventaja ÷ Diferencia de velocidades' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Un tren de ' + train + ' m de longitud circula a una velocidad de ' + v + ' m/s y cruza por completo un puente de ' + bridge + ' m de largo (desde que entra la locomotora hasta que sale el último vagón). ¿Cuántos segundos tarda en total?',
        t + ' segundos', [(bridge / v) + ' segundos', ((bridge - train) / v) + ' segundos', (t + 5) + ' segundos'],
        'Problema clásico de tren cruzando puente: para pasar por completo debe recorrer «largo del puente + largo del tren» = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; Tiempo = ÷ ' + v + ' = ' + t + ' segundos.',
        { mode: 'word', trap: 'Distancia de tren cruzando puente = Largo del puente + Largo del tren' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Las ciudades A y B están separadas por 300 km. Dos coches salen al mismo tiempo desde ambas ciudades uno hacia el otro y se encuentran tras 2.5 horas. Sabiendo que la velocidad media del coche A es de ' + v1 + ' km/h, ¿cuál es la velocidad media del coche B en km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Suma de velocidades = 300 ÷ 2.5 = 120 km/h; Velocidad del coche B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Problema de encuentro inverso: hallar la velocidad de un vehículo' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, '¿Cuál de los siguientes ángulos es un «ángulo cóncavo»?',
        ref + '°', ['90°', '135°', '180°'],
        'Un ángulo cóncavo mide más de 180° y menos de 360°; 180° es un ángulo llano, 135° es un ángulo obtuso y 90° es un ángulo recto.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Como se muestra en la figura, el ángulo menor entre las dos semirrectas es de ' + deg + ' °. Calcula la medida del ángulo cóncavo exterior a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Ángulo completo = 360°, ángulo cóncavo a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Como se muestra en la figura, dos ángulos adyacentes sobre una línea recta miden ' + deg + ' ° y a. Calcula la medida del ángulo a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'La suma de los ángulos adyacentes sobre una recta forma un ángulo llano de 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Como se muestra en la figura, tres semirrectas parten de un mismo punto. Se sabe que dos de los ángulos miden ' + d1 + ' ° y ' + d2 + ' °. Calcula la medida del ángulo a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'La suma de los ángulos alrededor de un punto = 360° (ángulo completo): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Un ángulo recto se divide mediante una semirrecta en dos ángulos; uno de ellos mide ' + d + ' °. ¿Cuántos grados mide el otro ángulo?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Ángulo recto = 90°, el otro ángulo = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'Por la tarde: ' + hr + ' en punto, ¿cuántos grados mide el [ángulo menor] formado por la aguja horaria y el minutero?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Cada división grande del reloj = 360° ÷ 12 = 30°; ' + hr + ' en punto abarca ' + Math.min(hr, 12 - hr) + ' divisiones = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Ordena los siguientes ángulos de menor a mayor (todos deben ser correctos): ángulo llano, ángulo cóncavo, ángulo obtuso, ángulo recto',
        'Ángulo recto < Ángulo obtuso < Ángulo llano < Ángulo cóncavo',
        ['Ángulo recto < Ángulo llano < Ángulo obtuso < Ángulo cóncavo', 'Ángulo obtuso < Ángulo recto < Ángulo llano < Ángulo cóncavo', 'Ángulo recto < Ángulo obtuso < Ángulo cóncavo < Ángulo llano'],
        'Ángulo recto = 90° < Ángulo obtuso (90°–180°) < Ángulo llano = 180° < Ángulo cóncavo (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Dos de los ángulos interiores de un triángulo miden ' + a + ' ° y ' + b + ' °. ¿Cuántos grados mide el tercer ángulo interior?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Suma de ángulos interiores de un triángulo = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'El ángulo desigual de un triángulo isósceles mide ' + top + ' °. ¿Cuántos grados mide cada ángulo de la base?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Los dos ángulos de la base son iguales: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Tres de los ángulos interiores de un cuadrilátero miden ' + a + '°, ' + b + ' ° y ' + c + ' °. ¿Cuántos grados mide el cuarto ángulo interior?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Suma de ángulos interiores de un cuadrilátero = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Ángulo llano (180°)' : (k === 3 ? '270° (ángulo cóncavo)' : 'Ángulo completo (360°)');
      return H.mkQ(1, k + ' ángulos rectos juntos, ¿a cuántos grados equivalen?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Cada ángulo recto mide 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'norte', deg: 135, dir: 'en sentido horario', ans: 'sureste', w: ['noreste', 'suroeste', 'este'] },
        { from: 'este', deg: 225, dir: 'en sentido horario', ans: 'noroeste', w: ['suroeste', 'noreste', 'oeste'] },
        { from: 'sur', deg: 135, dir: 'en sentido antihorario', ans: 'noreste', w: ['noroeste', 'sureste', 'este'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Mirando originalmente hacia el ' + pack.from + '，' + pack.dir + ', gira ' + pack.deg + '°(' + (pack.deg / 45) + ' octavos de vuelta completa), ¿hacia qué dirección mira ahora?',
        pack.ans, pack.w, 'Cada giro de 45° avanza 1 punto de los ocho rumbos; al girar ' + pack.deg + ' ° avanza ' + (pack.deg / 45) + ' pasos hasta ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Al medir con el transportador un [ángulo obtuso] claramente mayor que un ángulo recto, se leyó por error la otra escala y se escribió « ' + wrong + ' °». ¿Cuál debe ser la medida correcta de este ángulo?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        '¡Las escalas interior y exterior del transportador son suplementarias (suman 180°)! Como la figura es un ángulo obtuso, la lectura correcta = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Error al leer las escalas suplementarias del transportador' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Alinea un lado del ángulo con la marca de ' + s + ' ° de la escala interior del transportador, y el otro lado apunta a la marca de ' + e + ' ° de la escala interior. ¿Cuántos grados mide este ángulo?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '¡Si no está alineado con 0°, no se puede leer directamente ' + e + ' °! La medida del ángulo = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Con origen distinto de cero en el transportador se debe restar' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Por la mañana: ' + hr + ' en punto, ¿cuántos grados mide el [ángulo cóncavo] formado por la aguja horaria y el minutero?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        '¡Lee con atención [ángulo cóncavo] (>180°)! Ángulo menor = ' + hr + ' × 30° = ' + small + ' °, ángulo cóncavo = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Calcular el «ángulo cóncavo» en el reloj y no el ángulo menor' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Al medir un ángulo cóncavo con un transportador semicircular común, primero se mide su ángulo interior menor y resulta ' + small + ' °. ¿Cuántos grados mide ese ángulo cóncavo?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Método correcto para medir un ángulo cóncavo: 360° − ángulo menor = 360° − ' + small + '° = ' + (360 - small) + ' ° (¡no sumes 180° por error!).',
        { mode: 'fill', trap: 'Ángulo cóncavo = 360° − ángulo menor (no 180° + ángulo menor)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: 'las 3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'A las 3:30, el minutero señala el 6 (180°) y la aguja horaria está justo entre el 3 y el 4 (105°); ángulo = 180° − 105° = 75° (¡nunca 90°!).' },
        { t: 'las 2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'A las 2:30, el minutero señala el 6 (180°) y la aguja horaria está justo entre el 2 y el 3 (75°); ángulo = 180° − 75° = 105°' },
        { t: 'la 1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'A la 1:30, el minutero señala el 6 (180°) y la aguja horaria está justo entre el 1 y el 2 (45°); ángulo = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Cuando el reloj marca « ' + pack.t + ' », ¿cuántos grados mide el ángulo menor entre la aguja horaria y el minutero?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'A la media hora la aguja horaria ya ha avanzado 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Tres ángulos adyacentes sobre una línea recta miden a, 2a y ' + extra + ' °; halla la medida del ángulo «2a»:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, de donde a = ' + a + ' °; atención: el problema pide 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Ecuación de ángulo llano y hallar 2a en vez de a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Dos rectas se cortan en un punto formando cuatro ángulos. Si uno de los ángulos agudos mide ' + a + ' °, ¿cuánto miden su ángulo obtuso adyacente y su ángulo opuesto por el vértice?',
        'Ángulo obtuso adyacente ' + (180 - a) + ' °, ángulo opuesto por el vértice ' + a + '°',
        ['Ángulo obtuso adyacente ' + a + ' °, ángulo opuesto por el vértice ' + (180 - a) + '°', 'Ángulo obtuso adyacente ' + (90 + a) + ' °, ángulo opuesto por el vértice ' + a + '°', 'Ambos miden ' + (180 - a) + '°'],
        'Dos rectas que se cortan: los ángulos opuestos por el vértice son iguales (' + a + ' °), y dos ángulos adyacentes sobre la misma recta son suplementarios (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Ángulos opuestos por el vértice y suplementarios adyacentes' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Se dobla hacia arriba una tira de papel rectangular por una línea de pliegue que forma con el borde inferior un ángulo de ' + fold + ' °. Como las dos capas del pliegue tienen ángulos iguales, ¿cuánto mide la parte restante del ángulo llano que queda descubierta?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Al doblar, en el borde inferior se forman dos ángulos iguales de ' + fold + ' °, y el ángulo restante = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Ángulos iguales ocultos al doblar papel (restar el doble del ángulo)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Respecto a la definición de «teselado» (recubrimiento del plano), ¿cuál de las siguientes afirmaciones es la más exacta?',
        'Cubrir el plano con figuras sin dejar huecos ni superposiciones entre ellas',
        ['Puede haber pequeños huecos entre las figuras siempre que estén bien alineadas', 'Todas las figuras deben ser cuadrados', 'Las figuras pueden superponerse unas sobre otras'],
        'Dos condiciones básicas de un teselado: sin huecos (sin espacios vacíos) y sin superposiciones.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['pentágono regular', 'Heptágono regular', 'octógono regular', 'Decágono regular']);
      return H.mkQ(1, '¿Cuál de los siguientes polígonos regulares NO puede teselar el plano por sí solo?',
        bad, ['Triángulo equilátero', 'Cuadrado', 'hexágono regular'],
        '¡Solo los polígonos regulares cuyo ángulo interior divide exactamente a 360° (triángulo equilátero 60°, cuadrado 90°, hexágono regular 120°) pueden teselar por sí solos!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Al teselar con polígonos iguales, ¿a cuántos grados debe ser igual la suma de todos los ángulos interiores que concurren en cada vértice común?',
        '360°', ['180°', '270°', '90°'],
        'Para rodear por completo el vértice común sin huecos ni superposiciones, la suma de los ángulos interiores debe ser exactamente un ángulo completo de 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Cada ángulo interior de un triángulo equilátero mide 60°. Al teselar el plano con él, ¿cuántos triángulos equiláteros concurren en cada vértice común?',
        '6 números', ['3', '4 números', '5 números'],
        '360° ÷ 60° = 6 triángulos.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'El panal de las abejas está formado por un teselado de hexágonos regulares. Si cada ángulo interior mide 120°, ¿cuántos hexágonos regulares se unen en cada vértice?',
        '3', ['4 números', '6 números', '5 números'],
        '360° ÷ 120° = 3 hexágonos (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, '¿Cuál de las siguientes afirmaciones sobre el teselado con triángulos es correcta?',
        'Cualquier triángulo (incluidos los triángulos escalenos) puede teselar por sí solo',
        ['Solo el triángulo equilátero puede teselar por sí solo', 'Solo los triángulos rectángulos y equiláteros pueden teselar', 'Los triángulos obtusángulos no pueden teselar por sí solos'],
        'Dos triángulos iguales cualesquiera unidos al revés forman un paralelogramo, y todo paralelogramo puede teselar; por eso «cualquier triángulo» puede teselar (suma de ángulos 180° × 2 = 360°).', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'De las siguientes cuatro figuras, ¿cuál NO puede teselar el plano por sí sola?',
        'Círculo', ['Cuadrilátero convexo irregular', 'Trapecio', 'Paralelogramo'],
        'Cualquier cuadrilátero (suma de ángulos 360°) puede unir sus cuatro ángulos distintos en un punto para teselar; el círculo tiene borde curvo y al tocarse deja huecos, por lo que no puede teselar.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Cada ángulo interior de un pentágono regular mide 108°. Si se colocan 3 pentágonos regulares en un mismo vértice, ¿de cuántos grados es el hueco que queda?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, que difiere de 360° en 360° − 324° = 36° (y si se pone un 4.º se pasa de 360° y se superpone), ¡por eso no puede teselar por sí solo!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Se unen 2 cuadrados (cada ángulo de 90°) y varios triángulos equiláteros (cada ángulo de 60°) en un mismo vértice para hacer un teselado combinado. ¿Cuántos triángulos equiláteros se necesitan en ese vértice?',
        '3', ['2 monedas', '4 números', '1 moneda'],
        '2 × 90° = 180°, quedan 360° − 180° = 180°, 180° ÷ 60° = 3 triángulos equiláteros.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Cada ángulo interior de un octógono regular mide 135°. En el teselado combinado de las baldosas de un centro comercial, cada vértice tiene 2 octógonos regulares y 1 polígono regular. ¿Qué forma tiene ese polígono regular?',
        'Cuadrado (ángulo interior de 90°)', ['Triángulo equilátero (ángulo interior de 60°)', 'Pentágono regular (ángulo interior de 108°)', 'Hexágono regular (ángulo interior de 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°; ¡90° corresponde a un cuadrado!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'En el vértice de un teselado combinado ya se han colocado 2 hexágonos regulares (cada ángulo interior de 120°). ¿Cuántos triángulos equiláteros (cada ángulo interior de 60°) faltan para completar 360°?',
        '2 monedas', ['1 moneda', '3', '4 números'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 triángulos equiláteros.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Se recorta una pieza curva del lado izquierdo de un cuadrado y se traslada al lado derecho para formar una nueva figura. ¿Puede esta nueva figura teselar el plano por sí sola?',
        'Sí, porque los bordes entrante y saliente de izquierda y derecha encajan perfectamente sin huecos',
        ['No, porque ya no es un polígono regular', 'No, porque las líneas curvas nunca pueden teselar', 'Solo puede teselar combinándose con triángulos'],
        'Una figura creada recortando y trasladando conserva el área y el encaje periódico; los bordes izquierdo y derecho se complementan perfectamente y puede teselar por sí sola (principio de los teselados de Escher).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'El profesor reparte cuatro modelos de baldosas: A (rombo), B (trapecio rectángulo), C (triángulo escaleno) y D (pentágono regular). ¿Cuántos de ellos pueden teselar el plano por sí solos?',
        '3 modelos (A, B y C)', ['1 modelo (solo A)', '2 modelos (A y B)', '4 modelos (todos)'],
        '¡Cualquier triángulo y cualquier cuadrilátero (incluidos rombos y trapecios) pueden teselar por sí solos! Solo el pentágono regular (108° no divide a 360°) no puede, así que son 3 modelos.',
        { mode: 'mc', trap: 'Cualquier triángulo y cuadrilátero puede teselar' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Cada ángulo interior de un dodecágono regular mide 150°. Si se unen 2 dodecágonos regulares en un mismo vértice y se añade 1 polígono regular para completar el teselado, ¿qué polígono regular es?',
        'Triángulo equilátero (60°)', ['Cuadrado (90°)', 'Hexágono regular (120°)', 'No puede teselar'],
        '360° − 2 × 150° = 60°; ¡cabe justo 1 triángulo equilátero!',
        { mode: 'mc', trap: 'Teselado combinado: 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, '¿Cuál de las siguientes afirmaciones sobre el teselado es INCORRECTA?',
        'Solo los polígonos regulares con todos sus lados iguales pueden teselar el plano por sí solos',
        ['El hexágono regular y el triángulo equilátero pueden formar un teselado combinado', 'Los triángulos rectángulos obtenidos al cortar un rectángulo por su diagonal pueden teselar', 'Los círculos no pueden teselar el plano sin dejar huecos'],
        '¡Lee bien y busca la opción INCORRECTA! Los rectángulos, paralelogramos, trapecios y triángulos no son polígonos regulares, pero todos pueden teselar por sí solos.',
        { mode: 'mc', trap: 'Leer con atención la pregunta negativa («cuál es incorrecta»)' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Un pasillo mide ' + (L / 100) + ' m y de ancho ' + (W / 100) + ' m de largo; si se cubre todo el suelo con baldosas cuadradas de ' + s + ' cm de lado, ¿cuántas baldosas se necesitan en total?',
        cnt + ' galletas', [((L * W) / s) + ' galletas', (cnt / 10) + ' galletas', (cnt * 10) + ' galletas'],
        'Primero pasa los metros a centímetros: largo ' + L + ' cm ÷ 30 = ' + (L / s) + ' baldosas, ancho ' + W + ' cm ÷ 30 = ' + (W / s) + ' baldosas, en total ' + cnt + ' baldosas (¡cuidado de no mezclar m y cm!).',
        { mode: 'word', trap: 'Teselado con baldosas y conversión entre metros y centímetros' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Un diseño de baldosas de colores une sin huecos en cada vértice 1 hexágono regular (120°), 2 cuadrados (90° cada uno) y 1 polígono regular desconocido. ¿Cuánto mide cada ángulo interior de ese polígono desconocido?',
        '60° (triángulo equilátero)', ['90° (cuadrado)', '120° (hexágono regular)', '45°'],
        '360° − 120° − 90° × 2 = 60°; ¡es un triángulo equilátero!',
        { mode: 'fill', trap: 'Hallar el ángulo interior en un teselado combinado de tres figuras' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Los ángulos interiores de un paralelogramo miden ' + a + ' ° y ' + b + ' °. Al teselar con él, cada vértice está formado exactamente por 2 ángulos de ' + a + ' ° y ¿cuántos ángulos de ' + b + ' °?',
        '2 monedas', ['1 moneda', '3', '4 números'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, por lo que hacen falta 2 ángulos de ' + b + ' °.',
        { mode: 'fill', trap: 'Ángulos adyacentes suplementarios de un paralelogramo suman 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, '¿Cuál de los siguientes grupos de polígonos regulares NO puede formar exactamente 360° en un vértice para teselar?',
        '2 pentágonos regulares (108°) + 1 octógono regular (135°)',
        ['1 hexágono regular (120°) + 4 triángulos equiláteros (60°)', '2 octógonos regulares (135°) + 1 cuadrado (90°)', '2 dodecágonos regulares (150°) + 1 triángulo equilátero (60°)'],
        'Comprueba la suma en cada opción: 2 × 108° + 135° = 351° ≠ 360° (faltan 9°, queda un hueco); ¡las otras tres opciones suman exactamente 360°!',
        { mode: 'mc', trap: 'Comprobar qué grupos de polígonos regulares suman 360°' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Un mural mide 120 cm de largo y 90 cm de ancho. Si se cubre sin huecos con cartulinas en forma de triángulos rectángulos iguales de catetos 30 cm y 15 cm, ¿cuántas cartulinas triangulares se necesitan en total?',
        cnt + ' pegatinas', [(cnt / 2) + ' pegatinas', (cnt * 2) + ' pegatinas', '24 cartulinas'],
        '2 triángulos rectángulos forman 1 rectángulo de 30 cm × 15 cm (450 cm²); área total 10800 ÷ 225 = ' + cnt + ' pegatinas.',
        { mode: 'word', trap: 'Contar triángulos rectángulos agrupándolos en rectángulos al teselar' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P6 Topics 13–18（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 13: MATH-P6-13-CROSSSEC  立體圖形（四）：立體截面與圓柱展開圖
   - 14: MATH-P6-14-ROTSYM    對稱進階與旋轉對稱
   - 15: MATH-P6-15-AVERAGE   平均數（移多補少、含 0 陷阱與逆算未知項）
   - 16: MATH-P6-16-LINEDESC  折線圖（變化趨勢、陡峭程度與中間值估計）
   - 17: MATH-P6-17-PIECHART  圓形圖（扇形比例、百分率與 360° 圓心角）
   - 18: MATH-P6-18-STATMIS   統計圖的選用與誤導性統計圖辨析
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Si se corta un cilindro con un corte recto PARALELO a la base, ¿qué forma tiene la sección?',
        'Un círculo del mismo tamaño que la base', ['Rectángulo', 'Un óvalo (elipse)', 'Triángulo'],
        'Al cortar un cilindro paralelamente a su base, la sección tiene siempre la misma forma y el mismo tamaño que la base (un círculo).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Si se corta un cilindro con un corte recto PERPENDICULAR a la base, ¿qué forma tiene la sección?',
        'Rectángulo (o cuadrado)', ['Círculo', 'Triángulo', 'Trapecio'],
        'Al cortar perpendicularmente a la base de un cilindro, la sección es un rectángulo con lados opuestos iguales y cuatro ángulos rectos (o un cuadrado si la altura coincide con la cuerda).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['prisma triangular', 'Triángulo'], ['prisma pentagonal', 'Pentágono'], ['prisma hexagonal', 'Hexágono']]);
      return H.mkQ(1, 'Si se corta un ' + p[0] + ' paralelamente a la base, ¿cuál es la forma y el tamaño de la sección obtenida?',
        'Del mismo tamaño que la base: ' + p[1], ['Más pequeña que la base: ' + p[1], 'Rectángulo', 'Círculo'],
        'Un prisma tiene el mismo grosor de arriba abajo; al cortarlo paralelamente a la base se obtiene siempre una sección idéntica a la base: ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['cono', 'Círculo'], ['pirámide cuadrangular', 'Cuadrilátero'], ['pirámide triangular', 'Triángulo']]);
      return H.mkQ(1, 'Si se corta un ' + p[0] + ' paralelamente a la base, ¿qué forma tiene la sección y cómo es su tamaño en comparación con la base?',
        'Igual forma que la base: ' + p[1] + ', pero de menor área que la base',
        ['Exactamente del mismo tamaño que la base: ' + p[1], 'Más grande que la base: ' + p[1], 'Rectángulo'],
        'Un cono o pirámide se estrecha hacia arriba: al cortarlo paralelamente a la base la forma es la misma, ¡pero cuanto más cerca del vértice, más pequeña es la sección!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Sin importar el ángulo con que se haga un corte plano en una esfera maciza, ¿qué forma tendrá siempre la sección?',
        'Círculo', ['Un óvalo (elipse)', 'Semicírculo', 'Triángulo'],
        'Cualquier corte plano de una esfera da como sección un círculo, y el de mayor área es el que pasa por el centro de la esfera.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'En la imagen se muestra el desarrollo plano de un cilindro. ¿A qué medida de la base del cilindro equivale el «largo» del rectángulo de la superficie lateral?',
        'La circunferencia de la base', ['Diámetro de la base', 'Radio de la base', 'Altura del cilindro'],
        'Al enrollar el rectángulo lateral, su largo rodea exactamente una vuelta completa del círculo de la base, por lo que es igual a la circunferencia de la base (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Como se muestra en la figura, el diámetro de la base del cilindro es ' + d + ' cm y su altura es ' + h + ' cm. Al cortar la cara lateral a lo largo de la altura y extenderla, ¿cuál es el largo de este rectángulo en cm? (Usa π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Largo del rectángulo lateral = circunferencia de la base = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Una lata cilíndrica de refresco tiene una base de diámetro ' + d + ' cm de largo y ' + h + ' cm y toda su cara lateral está cubierta por una etiqueta que da una vuelta completa (sin superponerse). ¿Cuál es el área de la etiqueta en cm²? (Usa π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Área lateral = circunferencia de la base × altura = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Si se corta un cono recto verticalmente hacia abajo desde el vértice hasta el centro de la base, ¿qué figura se obtiene en la sección transversal?',
        'Triángulo isósceles', ['Círculo', 'Rectángulo', 'Trapecio'],
        'Al cortar un cono verticalmente pasando por el vértice, los dos lados inclinados tienen la misma longitud y la base es el diámetro, por lo que siempre se obtiene un triángulo isósceles.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'El diámetro de la base de un cilindro es ' + d + ' cm, y su cara lateral desplegada forma exactamente un cuadrado. ¿Cuál es la altura de este cilindro en cm? (Usa π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Si la cara lateral desplegada es un cuadrado, entonces «altura = circunferencia de la base» = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Al cortar y extender un cono, ¿qué dos figuras planas forman su desarrollo plano?',
        '1 sector circular y 1 círculo', ['1 triángulo y 1 círculo', '1 rectángulo y 2 círculos', '2 sectores circulares'],
        'La superficie curva lateral de un cono desplegada es un sector circular, y su base es un círculo.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, '¿Cuál de los siguientes cuerpos geométricos, al cortarlo horizontalmente en paralelo a la base a distintas alturas, produce siempre secciones transversales exactamente del mismo tamaño?',
        'prisma hexagonal', ['pirámide cuadrangular', 'cono', 'Esfera'],
        'Todos los prismas y cilindros son uniformes de arriba abajo, por lo que al cortarlos en paralelo a la base a cualquier altura las secciones son congruentes; en cambio, las pirámides, los conos y las esferas cambian de tamaño.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Si se hace un corte oblicuo en un jamón cilíndrico (sin ser paralelo a la base y sin tocar las bases superior ni inferior), ¿qué forma tiene la sección transversal obtenida?',
        'Un óvalo (elipse)', ['Círculo', 'Rectángulo', 'Trapecio'],
        'Trampa frecuente: solo al cortar un cilindro en paralelo a la base se obtiene un círculo; ¡al cortarlo oblicuamente siempre se obtiene una elipse!',
        { mode: 'mc', trap: 'Un corte oblicuo en un cilindro da una elipse (no un círculo)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Al cortar un cubo con un solo corte recto y plano, ¿cuál de las siguientes formas de sección transversal NO es posible obtener?',
        'Círculo (o heptágono)', ['Triángulo equilátero', 'Rectángulo', 'Hexágono'],
        'Un cubo solo tiene 6 caras planas: un corte puede atravesar como máximo 6 caras a la vez (como máximo un hexágono) y todos sus lados son rectos, ¡así que es imposible obtener un círculo o un heptágono!',
        { mode: 'mc', trap: 'La sección de un cubo tiene como máximo 6 lados y todos deben ser rectos' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Para armar un cilindro con una cartulina rectangular y dos discos circulares (sin superposiciones ni huecos), si el diámetro de los discos es 10 cm, ¿qué dimensiones debe tener la cartulina rectangular? (Usa π = 3.14)',
        'Largo 31.4 cm × ancho 15 cm',
        ['Largo 10 cm × ancho 15 cm', 'Largo 20 cm × ancho 10 cm', 'Largo 78.5 cm × ancho 10 cm'],
        'Un lado del rectángulo debe ser exactamente igual a la circunferencia: 10 × 3.14 = 31.4 cm (¡78.5 es la trampa del área y 10 es la trampa del diámetro!).',
        { mode: 'mc', trap: 'Comprobación del desarrollo plano del cilindro: largo = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Una cinta de ' + L + ' cm de largo y ' + w + ' cm de largo y ' + h + ' cm se sierra transversalmente, perpendicular a su largo, en 2 trozos. ¿En cuántos cm² AUMENTA el área total de su superficie?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        '¡Cada corte añade 2 caras nuevas! Área de la sección = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², por lo que aumenta 2 × ' + (w * h) + ' = ' + inc + ' cm² (el largo de ' + L + ' cm es un dato distractor innecesario).',
        { mode: 'fill', trap: 'Cada corte añade 2 áreas de sección transversal' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Se sierra transversalmente un tronco cilíndrico de 7 cm de radio de base en 3 cilindros más pequeños. ¿En cuántos cm² aumenta el área total respecto a la original? (Usa π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        '¡Doble trampa! Para dividir en 3 trozos hay que hacer 2 cortes; cada corte añade 2 caras circulares, es decir, 4 bases más en total: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm².',
        { mode: 'word', trap: 'Cortar en 3 trozos = 2 cortes = 4 secciones más' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Un pastel cilíndrico tiene un radio de base de 10 cm y una altura de 12 cm. Si se corta recto y perpendicular a la base pasando por el centro del círculo, ¿cuál es el área de la sección (rectángulo) en cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        '¡Trampa de lectura! Al cortar recto pasando por el centro, el ancho del rectángulo es el «diámetro» de 20 cm (¡no el radio de 10 cm!) y la altura es 12 cm: área de la sección = 20 × 12 = 240 cm².',
        { mode: 'fill', trap: 'Corte recto por el centro del cilindro: ancho de la sección = diámetro (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Como se muestra en la figura, una lata cilíndrica con tapa tiene un diámetro de base de 14 cm y una altura de ' + h + ' cm. ¿Cuántos cm² de hojalata se necesitan en total para fabricar esta lata? (Usa π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Área lateral = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; las dos bases = 2 × (22/7 × 7²) = 308 cm²; área total = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Área total del cilindro = área lateral + 2 áreas de la base' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Se fabrica con cartulina un portalápices cilíndrico SIN tapa con un diámetro de base de 10 cm y una altura de ' + h + ' cm. ¿Cuántos cm² de cartulina se necesitan como mínimo? (Usa π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '¡«Sin tapa» solo cuenta 1 base! Área lateral = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², más 1 base de 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Cilindro sin tapa: solo se suma 1 área de la base' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Al girar un cuadrado una vuelta completa (360°) alrededor de su centro, ¿cuántas veces coincide con la figura original (es decir, cuál es su orden de simetría rotacional)?',
        'Orden 4', ['Orden 2', 'Orden 1', 'Orden 8'],
        'Un cuadrado coincide con la figura original cada 90° de giro: 360° ÷ 90° = simetría rotacional de orden 4.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Un rectángulo cuyo largo y ancho no son iguales, ¿cuántos ejes de simetría tiene y de qué orden es su simetría rotacional?',
        '2 ejes de simetría, simetría rotacional de orden 2',
        ['4 ejes de simetría, simetría rotacional de orden 4', '2 ejes de simetría, simetría rotacional de orden 4', '4 ejes de simetría, simetría rotacional de orden 2'],
        '¡Las diagonales de un rectángulo (que no sea cuadrado) NO son ejes de simetría! Solo tiene 2 ejes de simetría y coincide cada 180° de giro, por lo que tiene simetría rotacional de orden 2.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Triángulo equilátero', 3], ['pentágono regular', 5], ['hexágono regular', 6], ['octógono regular', 8]]);
      return H.mkQ(1, p[0] + ' ¿qué orden de simetría rotacional tiene y cuántos ejes de simetría posee?',
        p[1] + ' (orden de simetría rotacional), ' + p[1] + ' ejes de simetría',
        [p[1] + ' (orden de simetría rotacional), ' + (p[1] * 2) + ' ejes de simetría', 'Orden 2 de simetría rotacional, ' + p[1] + ' ejes de simetría', 'Orden 1, ' + p[1] + ' ejes de simetría'],
        'Todo polígono regular de n lados tiene siempre n ejes de simetría y simetría rotacional de orden n (ángulo mínimo de giro = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Una figura de orden ' + n + ' de simetría rotacional, ¿cuántos grados como mínimo debe girar en sentido horario alrededor de su centro para coincidir por primera vez con la figura original?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Ángulo mínimo de coincidencia = 360° ÷ orden = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Un molinillo gira alrededor de su centro en sentido horario y cada ' + ang + ' ° coincide exactamente con su aspecto original. ¿De qué orden es su simetría rotacional?',
        fold + ' (orden)', [(180 / ang) + ' (orden)', (fold * 2) + ' (orden)', ang + ' (orden)'],
        'Orden = 360° ÷ ' + ang + '° = ' + fold + ' .', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Respecto a un rombo cuyos cuatro ángulos no son rectos, ¿cuáles son sus propiedades de simetría?',
        '2 ejes de simetría, simetría rotacional de orden 2',
        ['4 ejes de simetría, simetría rotacional de orden 4', '0 ejes de simetría, simetría rotacional de orden 2', '2 ejes de simetría, sin simetría rotacional'],
        'Las dos diagonales del rombo son sus 2 ejes de simetría, y coincide al girarlo 180°, por lo que tiene simetría rotacional de orden 2.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, '¿Cuál de las siguientes letras mayúsculas tiene A LA VEZ simetría axial y simetría rotacional?',
        good, ['A', 'M', 'S'],
        'La A y la M solo tienen simetría axial; la S solo tiene simetría rotacional de orden 2; la ' + good + ' posee a la vez simetría axial y simetría rotacional de orden 2 (la O tiene infinitos órdenes).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, '¿Cuál de las siguientes letras mayúsculas tiene simetría rotacional, pero NO tiene ejes de simetría?',
        good, ['H', 'T', 'B'],
        good + ' coincide con la letra original al girarla 180° (simetría rotacional de orden 2), pero al doblarla por la mitad de cualquier forma sus dos lados nunca coinciden exactamente (0 ejes de simetría).', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Respecto a las propiedades de simetría de un «trapecio isósceles», ¿cuál de las siguientes afirmaciones es correcta?',
        'Tiene 1 eje de simetría y no es una figura con simetría rotacional',
        ['Tiene 2 ejes de simetría y simetría rotacional de orden 2', 'No tiene ejes de simetría y tiene simetría rotacional de orden 2', 'Tiene 1 eje de simetría y simetría rotacional de orden 2'],
        'Un trapecio isósceles coincide al doblarlo por la línea que une los puntos medios de sus bases (1 eje de simetría), pero al girarlo 180° queda invertido de arriba abajo, por lo que no tiene simetría rotacional.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, '¿Cuántos ejes de simetría tiene un círculo?',
        'Infinitos', ['4 lados', '2 lados', '360'],
        'Cualquier recta que pase por el centro del círculo es un eje de simetría, por lo que hay infinitos.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Triángulo isósceles (no equilátero)', 'Semicírculo', 'Trapecio isósceles', 'Estrella regular de cinco puntas sin una punta']);
      return H.mkQ(1, '¿Cuál de las siguientes figuras planas NO tiene simetría rotacional?',
        bad, ['Paralelogramo', 'hexágono regular', 'Rectángulo'],
        bad + ' debe girar los 360° completos para coincidir por primera vez con la figura original (solo 1 vez), por lo que según la definición no es una figura con simetría rotacional.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'El emblema de la bauhinia de la Región Administrativa Especial de Hong Kong está formado por 5 pétalos de exactamente la misma forma y tamaño dispuestos en sentido horario. ¿De qué orden es su simetría rotacional y tiene ejes de simetría?',
        'Simetría rotacional de orden 5, 0 ejes de simetría',
        ['Simetría rotacional de orden 5, 5 ejes de simetría', 'Orden 1, 5 ejes de simetría', 'Simetría rotacional de orden 10, 5 ejes de simetría'],
        'Los 5 pétalos curvados en el mismo sentido coinciden cada 72° de giro (orden 5); como todos se curvan hacia el mismo lado, no coinciden al doblarlos (¡0 ejes de simetría!).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'En un paralelogramo común cuyos cuatro lados no son todos iguales y sus cuatro ángulos no son rectos, ¿cuántos ejes de simetría tiene y cuál es su orden de simetría rotacional?',
        '0 ejes de simetría, simetría rotacional de orden 2',
        ['2 ejes de simetría, simetría rotacional de orden 2', '2 ejes de simetría, sin simetría rotacional', '0 ejes de simetría, sin simetría rotacional'],
        '¡La trampa de geometría con más errores! Un paralelogramo común «no tiene ningún eje de simetría» (no coincide al doblarlo), ¡pero coincide al girarlo 180° (simetría rotacional de orden 2)!',
        { mode: 'mc', trap: 'Paralelogramo: 0 ejes de simetría, simetría rotacional de orden 2' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' dice: «Cualquier figura vuelve a su posición original al girar una vuelta de 360°, así que todas las figuras tienen simetría rotacional». ¿Es correcta su afirmación?',
        'Incorrecto; una figura con simetría rotacional debe coincidir AL MENOS 2 veces durante una vuelta completa',
        ['Correcto; toda figura tiene al menos simetría rotacional de orden 1', 'Incorrecto; debe tener ejes de simetría para tener simetría rotacional', 'Correcto; mientras el área no cambie, tiene simetría rotacional'],
        'Definición matemática: una figura solo se llama simétrica por rotación si al girar una vuelta completa (360°) alrededor de un punto fijo coincide con la figura original 2 veces o más.',
        { mode: 'mc', trap: 'Definición de simetría rotacional: coincide >= 2 veces en una vuelta' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Si un rectángulo de 10 cm de largo y 6 cm de ancho se dobla por una de sus diagonales, ¿coinciden completamente ambas partes? ¿Es esa diagonal un eje de simetría?',
        'No coinciden completamente; la diagonal NO es un eje de simetría del rectángulo',
        ['Sí coinciden completamente, porque los dos triángulos son congruentes', 'Sí coinciden completamente; el rectángulo tiene 4 ejes de simetría', 'No coinciden, porque el rectángulo no tiene ejes de simetría'],
        'Aunque la diagonal divide el rectángulo en dos triángulos congruentes, ¡al doblarlo los vértices quedan desfasados y no coinciden! Solo las diagonales de un cuadrado son ejes de simetría.',
        { mode: 'mc', trap: 'La diagonal de un rectángulo no es eje de simetría' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, '¿Cuál de las siguientes afirmaciones sobre la clasificación y simetría de los cuadriláteros en Primaria de Hong Kong es CORRECTA?',
        'Todos los cuadrados son rectángulos y rombos especiales, y tienen simetría rotacional de orden 4',
        ['Ningún paralelogramo tiene ejes de simetría', 'Todos los triángulos isósceles tienen solo 1 eje de simetría', 'Los rectángulos no son paralelogramos'],
        'Según la definición inclusiva de conjuntos de Hong Kong: el cuadrado es un paralelogramo (con 4 ejes de simetría) y el triángulo equilátero es un triángulo isósceles (con 3 ejes de simetría), ¡por lo que solo la primera afirmación es totalmente correcta!',
        { mode: 'mc', trap: 'Definición inclusiva de conjuntos en geometría de Hong Kong' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, '¿Cuál de las siguientes tarjetas de números de reloj digital se lee exactamente igual al girarla 180° (tiene simetría rotacional de orden 2)?',
        code, ['828', '151', '639'],
        'El 0, el 1 y el 8 no cambian al girar 180°, y el 6 y el 9 se intercambian entre sí, por lo tanto ' + code + ' al girarlo 180° sigue leyéndose como ' + code + '!',
        { mode: 'mc', trap: 'Identificación de números con simetría rotacional de 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'En un cuadrado blanco de 4 casillas (originalmente con simetría rotacional de orden 4), se pintan de negro 2 casillas opuestas en diagonal y se dejan blancas las otras 2. ¿De qué orden pasa a ser la simetría rotacional del diseño?',
        'Orden 2', ['Orden 4', 'Sin simetría rotacional', 'Orden 3'],
        'Tras pintar de negro 2 casillas opuestas en diagonal, al girar 90° el blanco y el negro se intercambian y no coinciden; hay que girar 180° para que coincidan, por lo que pasa de orden 4 a orden 2.',
        { mode: 'mc', trap: 'Colorear para cambiar el orden de simetría rotacional' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'El círculo interior de una insignia es un cuadrado (simetría rotacional de orden 4) y el exterior concéntrico es un hexágono regular (simetría rotacional de orden 6). ¿De qué orden es la simetría rotacional de toda la insignia junta?',
        'Orden 2', ['Orden 4', 'Orden 6', 'Orden 12'],
        'Para que ambas capas coincidan a la vez, el orden es el máximo común divisor de 4 y 6: MCD(4, 6) = orden 2 (¡coinciden al girar cada 180°!).',
        { mode: 'mc', trap: 'Orden de figura concéntrica doble = MCD' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'En una cuadrícula de 3×3 ya se han sombreado 2 casillas: la esquina superior izquierda (fila 1, columna 1) y la superior central (fila 1, columna 2). ¿Cuántas casillas más hay que sombrear como mínimo para que toda la cuadrícula tenga simetría rotacional de orden 2?',
        '2 casillas (esquina inferior derecha e inferior central)', ['1 casilla (la casilla central)', '3 casillas', '4 casillas'],
        'La simetría rotacional de orden 2 implica que la casilla opuesta a 180° respecto al centro (2,2) también debe estar sombreada: (1,1)→(3,3), (1,2)→(3,2). ¡Hay que sombrear como mínimo 2 casillas más!',
        { mode: 'mc', trap: 'Parejas simétricas respecto al centro en cuadrícula 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Las notas de cuatro pruebas de matemáticas son ' + a + ' puntos, ' + b + ' puntos, ' + c + ' puntos y ' + d + ' puntos. ¿Cuál es su nota media?',
        avg + ' min', [(avg + 2) + ' min', (avg - 2) + ' min', (a + b + c + d) + ' min'],
        'Media = Suma ÷ Cantidad de datos = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'De lunes a viernes, una librería vendió las siguientes cantidades de revistas infantiles: ' + arr.join(', ') + ' ejemplares. ¿Cuántos ejemplares vendió de media al día en estos cinco días?',
        H.fmt(ans) + ' libros', [base + ' libros', H.fmt(ans + 1) + ' libros', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' libros'],
        'Suma ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' libros.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' alumnos tienen un peso medio de ' + avg + ' kg (o una nota media de ' + avg + ' puntos). ¿Cuál es el total de estos ' + n + ' alumnos?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Total = Media × Cantidad = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La nota media de cuatro exámenes (Lengua, Inglés, Matemáticas y Ciencias) es de ' + avg + ' puntos. Si en Lengua sacó ' + s1 + ' puntos, en Inglés ' + s2 + ' puntos y en Ciencias ' + s3 + ' puntos, ¿qué nota sacó en Matemáticas?',
        s4 + ' min', [(s4 - 4) + ' min', (s4 + 4) + ' min', avg + ' min'],
        'Suma de las 4 asignaturas = ' + avg + ' × 4 = ' + (avg * 4) + ' puntos; Matemáticas = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La nota media de los 3 primeros dictados es de ' + curAvg + ' puntos. Quiere subir la media total de 4 dictados a ' + targetAvg + ' puntos. ¿Qué nota debe sacar en el 4.º dictado?',
        need + ' min', [(targetAvg + 3) + ' min', (need - 3) + ' min', (targetAvg * 2 - curAvg) + ' min'],
        'Suma objetivo de 4 dictados = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; en el 4.º debe sacar ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Los 3 alumnos del grupo A donaron de media 80 euros cada uno, y los 2 alumnos del grupo B donaron de media 90 euros cada uno. ¿Cuánto donaron de media entre los 5 alumnos?',
        ans + ' €', ['85 euros', '82 euros', '86 euros'],
        'Donación total = 3 × 80 + 2 × 90 = 420 euros; media total = 420 ÷ 5 = 84 euros (¡nunca calcules (80 + 90) ÷ 2 = 85 euros!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Las estaturas de cinco alumnos están entre 138 cm y 156 cm. ¿Cuál de los siguientes valores 【puede ser】 su estatura media?',
        '147 cm', ['135 cm', '158 cm', 'Menos de 138 cm'],
        'La media siempre está entre el valor mínimo y el valor máximo del grupo de datos (entre 138 cm y 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' En 【una semana】 gastó en transporte un total de ' + tot + ' euros. ¿Cuánto gastó de media al día en transporte?',
        avg + ' €', [H.fmt(H.rd(tot / 5, 1)) + ' €', (avg + 5) + ' €', (avg - 5) + ' €'],
        'Dato oculto «1 semana = 7 días»: ' + tot + ' ÷ 7 = ' + avg + ' euros (no dividas por 5 días por error).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'La media de 4 números es ' + avg + '. Si se añade el número ' + add + ' , ¿cuál es la nueva media de los 5 números?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nueva suma = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nueva media = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'La puntuación media dada por 5 jueces a una actuación es de 82 puntos. Si se elimina la puntuación más alta de 98 puntos, ¿cuál es la media de los 4 jueces restantes?',
        newAvg + ' min', ['80 puntos', '79 puntos', '86 puntos'],
        'Total de los 5 jueces: 410 − 98 = 312 puntos; media de los 4 restantes = 312 ÷ 4 = 78 puntos.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'La cesta A tiene ' + b + ' manzanas y la cesta B tiene ' + a + ' manzanas. ¿Cuántas manzanas hay que pasar de la cesta A a la cesta B para que ambas tengan exactamente la misma cantidad (igual a la media)?',
        '4 números', ['8', '2 monedas', '6 números'],
        'La diferencia es de 8 manzanas; al pasar la mitad de la diferencia (8 ÷ 2 = 4 manzanas), ambas cestas quedan con ' + (a + 4) + ' frutas!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Las capacidades de tres botellas de zumo son 1.4 litros, 1.8 litros y 2.2 litros. ¿Cuántos litros tiene de media cada botella?',
        '1.8 litros', ['1.6 litros', '2.0 litros', '5.4 litros'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 litros.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' El registro de saltos a la comba de lunes a jueves es: ' + n1 + ' saltos, 0 saltos (descanso), ' + n2 + ' saltos, ' + n3 + ' saltos. ¿Cuántos saltos dio de media al día durante estos 【cuatro días】?',
        ans + ' veces', [wrong + ' veces', (ans + 4) + ' veces', sum + ' veces'],
        '¡Trampa clásica de examen! El «0» es un dato válido, así que hay que dividir entre 4 (cuatro días) y no entre 3. (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' veces.',
        { mode: 'mc', trap: 'La media con «0» debe contarse en el denominador' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Un grupo de 4 alumnos tenía un examen, pero 1 estuvo enfermo y 【no participó】. Las notas de los otros 3 fueron 80, 86 y 92 puntos. ¿Cuál es la nota media de los alumnos que hicieron el examen?',
        '86 puntos', ['64.5 puntos', '84 puntos', '88 puntos'],
        '¡Quien estuvo enfermo y no asistió no se cuenta en el denominador! Solo se divide entre los 3 que asistieron: (80 + 86 + 92) ÷ 3 = 86 puntos (distingue entre «0 puntos» y «ausente sin dato»).',
        { mode: 'mc', trap: 'Distinguir entre «ausente sin dato» y «0 puntos»' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'En 6.º curso hay 20 niños (media de 75 puntos en matemáticas) y 30 niñas (media de 85 puntos en matemáticas). ¿Cuál es la nota media de matemáticas de todo el curso?',
        ans + ' min', ['80 puntos', '82 puntos', '79 puntos'],
        'Como no hay el mismo número de alumnos, ¡nunca hagas (75 + 85) ÷ 2 = 80! Suma total = 20 × 75 + 30 × 85 = 4050 puntos; media del curso = 4050 ÷ 50 = 81 puntos.',
        { mode: 'word', trap: 'En la media ponderada no se promedian directamente las dos medias' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' y 3 amigos reúnen entre todos ' + sum + ' euros para comprar un regalo de cumpleaños. ¿Cuánto debe pagar cada uno de media?',
        avg + ' €', [H.fmt(H.rd(sum / 3, 1)) + ' €', (avg - 4) + ' €', (avg + 6) + ' €'],
        'Trampa de cantidad oculta: ' + nm + ' y 3 amigos son 4 personas en total. Media por persona = ' + sum + ' ÷ 4 = ' + avg + ' euros (no dividas por 3 por error).',
        { mode: 'fill', trap: 'Personas ocultas: protagonista y N amigos = N+1 personas' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'El profesor calculó la nota media de 5 alumnos y obtuvo 78 puntos. Al revisar, vio que anotó por error 74 puntos en lugar de 89 a uno de ellos. Tras corregirlo, ¿cuál es la media correcta de los 5 alumnos?',
        '81 puntos', ['75 puntos', '93 puntos', '80 puntos'],
        'Se contaron 89 − 74 = 15 puntos de menos; al repartirlos entre 5 alumnos, cada uno suma 15 ÷ 5 = 3 puntos. ¡Media correcta = 78 + 3 = 81 puntos!',
        { mode: 'word', trap: 'Corregir la media por un dato mal copiado' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'La media de cuatro números es 24. Si dos de ellos son 18 y 22 y los otros dos son iguales, ¿cuál es el valor de cada uno de esos dos números?',
        '28', ['56', '24', '26'],
        'Suma de los 4 números = 24 × 4 = 96; suma de los otros dos = 96 − 18 − 22 = 56; cada número = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Hallar dos números desconocidos iguales' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'En un concurso de recitación hay 5 jueces que puntúan 94, 88, 86, 84 y 72 puntos. Según las reglas, se quitan la nota más alta y la más baja antes de calcular la media final. ¿Cuál es la puntuación final del participante?',
        trimAvg + ' min', ['84.8 puntos', '85 puntos', '87 puntos'],
        'Al quitar la más alta (94) y la más baja (72), quedan 3 notas: (88 + 86 + 84) ÷ 3 = 86 puntos (ojo: el denominador pasa a ser 3).',
        { mode: 'word', trap: 'Al quitar los extremos, el denominador baja en 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'La media de 5 números es ' + mid + '; la media de los 3 primeros es ' + (mid - 4) + ' y la media de los 3 últimos es ' + (mid + 4) + '. ¿Cuál es el número central (el 3.º)?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Problema avanzado: la suma de los 3 primeros (' + sumF3 + ') + la suma de los 3 últimos (' + sumL3 + ') cuenta el número central una vez de más. Número central = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Cálculo inverso con término repetido (suma 3 primeros + suma 3 últimos − suma de los 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Según el gráfico de líneas de abajo, ¿en qué mes fueron 【más altas】 las ventas y cuántas unidades se vendieron?',
        'Abril, 50 unidades', ['Mayo, 40 unidades', 'Febrero, 35 unidades', 'Abril, 45 unidades'],
        'El punto más alto del gráfico de líneas está en abril, que corresponde a 50 unidades en el eje vertical.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventas (unidades)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'El gráfico de líneas de abajo registra las temperaturas de cinco días de una semana. ¿Qué día tuvo la temperatura 【más baja】?',
        'Miércoles (18°C)', ['Martes (22°C)', 'Jueves (24°C)', 'Viernes (28°C)'],
        'El punto más bajo está en el miércoles, con 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Según el gráfico de líneas de abajo, ¿cuántos libros 【más】 se prestaron en junio que en marzo?',
        (v2 - v1) + ' libros', [v2 + ' libros', (v2 + v1) + ' libros', (v2 - v1 - 5) + ' libros'],
        'Junio: ' + v2 + ' libros − Marzo: ' + v1 + ' libros = diferencia: ' + (v2 - v1) + ' libros.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Préstamos (libros)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Según el gráfico de líneas de abajo sobre la afluencia en un centro comercial, ¿en qué franja horaria 【subió más rápido】 la afluencia (segmento más inclinado)?',
        'De 10:00 a 11:00', ['De 9:00 a 10:00', 'De 11:00 a 12:00', 'De 12:00 a 13:00'],
        '¡De 10:00 a 11:00 sube bruscamente de 15 a 45 (aumenta 30), el segmento tiene la pendiente más pronunciada!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Personas (cientos)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Según el siguiente gráfico de líneas de ventas de helados, ¿entre qué dos meses consecutivos 【bajaron más】 las ventas?',
        'De agosto a septiembre', ['De julio a agosto', 'De septiembre a octubre', 'De octubre a noviembre'],
        'De agosto a septiembre cae bruscamente de 50 a 20 (baja 30), es el mayor descenso.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventas (cajas)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Semana 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Según el siguiente gráfico de líneas de la altura de una planta, ¿durante qué período la altura de la planta 【se mantuvo igual】?',
        'De la semana 2 a la semana 3', ['De la semana 1 a la semana 2', 'De la semana 3 a la semana 4', 'De la semana 4 a la semana 5'],
        'Un segmento horizontal en el gráfico de líneas indica que el valor no cambia (tanto en la semana 2 como en la semana 3 es de 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Altura (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Según el siguiente gráfico de líneas, ¿cuántos paraguas se vendieron en total de enero a mayo?',
        '100 paraguas', ['90 paraguas', '110 paraguas', '20 paraguas'],
        'Total = 10 + 20 + 15 + 25 + 30 = 100 paraguas.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventas (paraguas)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Según el siguiente gráfico de líneas, ¿cuál es el promedio mensual de ventas de estos 5 meses en unidades?',
        '20 unidades', ['100 unidades', '22 unidades', '18 unidades'],
        'Total: 12 + 18 + 20 + 24 + 26 = 100 unidades; promedio = 100 ÷ 5 = 20 unidades.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventas (unidades)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Observa el siguiente gráfico de líneas de préstamos de libros electrónicos, ¿cuál es la tendencia general de 2021 a 2025?',
        'Aumento continuo', ['Descenso continuo', 'Primero sube y luego baja', 'Se mantiene igual'],
        'Los valores aumentan año tras año (15→25→35→42→55), mostrando una clara tendencia de aumento continuo.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Préstamos (miles)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8:00', '10:00', '12:00', '14:00'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Según el siguiente gráfico de líneas de temperatura, ¿cuál es la temperatura aproximada a las «9:00» (justo entre las 8:00 y las 10:00) en °C?',
        '25°C', ['20°C', '30°C', '22°C'],
        'A las 8:00 es de 20°C y a las 10:00 es de 30°C; justo en el punto medio del segmento (9:00) se estima en (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Según el siguiente gráfico de líneas, ¿cuál es la diferencia entre el registro más alto y el más bajo en estos cinco días?',
        '36', ['54', '18', '24'],
        'Máximo 54 − mínimo 18 = diferencia de 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Personas', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, '¿Para qué tipo de datos estadísticos es más adecuado un gráfico de líneas?',
        'La tendencia de cambio de los datos a lo largo del tiempo',
        ['El porcentaje que representa cada parte del total', 'La comparación de frutas favoritas entre distintas clases', 'La comparación del número de niños y niñas en toda la escuela'],
        'La ventaja principal del gráfico de líneas es mostrar claramente las subidas, bajadas y la rapidez del cambio (pendiente) en un tiempo continuo.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Según el siguiente gráfico de líneas, ¿【en qué porcentaje aumentaron】 las ventas de febrero respecto a enero?',
        '25%', ['10%', '20%', '125%'],
        'Porcentaje de aumento = (50 − 40) ÷ 40 × 100% = 25% (¡no respondas 10% por ser 10 unidades más, ni uses 50 como denominador!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ventas (unidades)', 60, 15), trap: 'Gráfico de líneas + cálculo del porcentaje de aumento (usando el valor inicial como denominador)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Marzo', 'Abril', 'Mayo', 'Junio'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Observa el siguiente gráfico de líneas de asistencia a la exposición (fíjate en que la unidad del eje vertical es «miles de personas»), ¿cuántas personas asistieron en mayo?',
        '25000 personas', ['25 personas', '2500 personas', '250 personas'],
        'El título del eje vertical indica «(miles de personas)», ¡así que la lectura 25 representa 25 × 1000 = 25000 personas! Pasar por alto la unidad entre paréntesis hace perder puntos.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Personas (miles)', 30, 10), trap: 'Trampa del multiplicador de unidad «(miles)» en el eje vertical' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Marzo', 'Abril', 'Mayo', 'Junio'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Según el siguiente gráfico de líneas, ¿cuál fue el aumento neto de ventas en junio en comparación con marzo?',
        '15 unidades', ['30 unidades', '35 unidades', '50 unidades'],
        'El enunciado solo compara junio (35) con marzo (20): 35 − 20 = 15 unidades (el pico de 50 en mayo es un distractor).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventas (unidades)', 60, 15), trap: 'Ignorar extremos intermedios y comparar solo los dos meses indicados' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Según el siguiente gráfico de líneas, la temperatura del agua sube de forma uniforme de 30°C a las 11:00 a 50°C a las 12:00, ¿a qué hora alcanza aproximadamente los 40°C?',
        '11:30', ['11:15', '11:45', '12:30'],
        '40°C está justo en el punto medio entre 30°C y 50°C, por lo que corresponde al punto medio entre las 11:00 y las 12:00 = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura del agua (°C)', 60, 15), trap: 'Deducir la hora del eje horizontal a partir del valor medio del eje vertical' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Al dibujar un gráfico de líneas para las ventas de cuatro frutas («manzana, naranja, plátano, sandía»), el profesor dijo que no es adecuado. ¿Por qué?',
        'Las distintas frutas son categorías independientes y no cambios continuos en el tiempo; debe usarse un gráfico de barras',
        ['Las ventas de fruta no pueden representarse con números', 'En un gráfico de líneas solo se pueden dibujar 3 elementos', 'Debe usarse un gráfico circular para mostrar las ventas'],
        'El gráfico de líneas solo sirve para datos continuos ordenados (como años, meses u horas); para comparar categorías independientes se debe usar un gráfico de barras.',
        { mode: 'mc', trap: 'No usar gráfico de líneas para datos categóricos' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Según el siguiente gráfico de líneas, ¿qué porcentaje de las 【ventas totales】 de estos cinco meses representan las ventas de febrero?',
        '25%', ['20%', '30%', '15%'],
        'Ventas totales de los cinco meses = 15 + 25 + 20 + 10 + 30 = 100 unidades; febrero representa 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ventas (unidades)', 40, 10), trap: 'Gráfico de líneas: calcular el porcentaje del total' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'El siguiente gráfico de líneas muestra las ventas de bolsas ecológicas de una tienda en los primeros 4 meses. Si sigue aumentando con el mismo patrón mensual, ¿cuál será la venta estimada en junio?',
        '56 bolsas', ['48 bolsas', '50 bolsas', '64 bolsas'],
        '¡Aumenta de forma constante 8 bolsas cada mes! Cuidado, la pregunta salta a 【junio】 (no mayo, que es 48): mayo 48 → ¡junio 48 + 8 = 56 bolsas!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Ventas (bolsas)', 48, 12), trap: 'Predicción saltando un mes (pregunta por junio, no mayo)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Enero', 'Febrero', 'Marzo', 'Abril'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'El siguiente gráfico de líneas registra los ahorros de enero a abril (en $). Si el 【ahorro promedio de los cinco meses】 de enero a mayo es de $38, ¿cuánto debe ahorrar en mayo?',
        '$40', ['$38', '$45', '$35'],
        'Ahorro total de 5 meses = 38 × 5 = $190; primeros 4 meses en total = 30 + 40 + 35 + 45 = $150; mayo = 190 − 150 = $40.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Ahorro ($)', 50, 10), trap: 'Gráfico de líneas y cálculo inverso de promedio' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'El siguiente gráfico circular muestra la distribución del deporte favorito de los alumnos de 6.º de primaria. ¿Qué porcentaje del curso prefiere «bádminton»?',
        x + '%', ['20%', '30%', '75%'],
        'El gráfico circular completo es 100%: bádminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'balón de fútbol', val: a, txt: a + '%' }, { name: 'Pelota de baloncesto', val: b, txt: b + '%' }, { name: 'Natación', val: c, txt: c + '%' }, { name: 'Bádminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'El siguiente gráfico circular muestra el medio de transporte de ' + tot + ' alumnos para ir a la escuela. ¿Cuántos van en «autobús»?',
        ans + ' personas', [(tot * p1 / 100) + ' personas', p2 + ' personas', (ans + 20) + ' personas'],
        'El autobús representa el 25%: ' + tot + ' × 25% = ' + ans + ' alumnos.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'A pie', val: p1, txt: '40%' }, { name: 'autobús', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Autobús escolar', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'En un gráfico circular, un sector que representa el ' + pct + '% del total, ¿cuántos grados mide su ángulo central?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Ángulo central = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'En un gráfico circular, el ángulo central del sector de un elemento es de ' + pair[0] + ' °. ¿Qué porcentaje del total representa este elemento?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'El siguiente gráfico circular muestra la distribución de libros de la biblioteca mediante ángulos centrales. ¿Cuántos grados mide el ángulo central del sector de «cómics»?',
        x + '°', ['60°', '120°', '100°'],
        'La suma de los ángulos centrales es 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Cuentos', val: a, txt: '120°' }, { name: 'Ciencia', val: b, txt: '90°' }, { name: 'Historia', val: c, txt: '60°' }, { name: 'Cómics', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'En un gráfico circular que muestra las actividades extraescolares de ' + tot + ' alumnos, el ángulo central del sector de «taller de dibujo» es exactamente un ángulo recto (90°). ¿Cuántos alumnos asisten al taller de dibujo?',
        ans + ' personas', [(tot / 2) + ' personas', '90 alumnos', (ans + 10) + ' personas'],
        '90° ÷ 360° = 1/4 (25%), por lo tanto hay ' + tot + ' × 1/4 = ' + ans + ' alumnos.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'El siguiente gráfico circular registra las bebidas elegidas por ' + tot + ' clientes. ¿Cuántos clientes más eligieron «té con leche» que «café»?',
        diff + ' personas', ['25 personas', (tot * 0.45) + ' personas', (tot * 0.65) + ' personas'],
        'La diferencia es 45% − 20% = 25%, diferencia de personas = ' + tot + ' × 25% = ' + diff + ' alumnos.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Té con leche', val: 45, txt: '45%' }, { name: 'Té con limón', val: 25, txt: '25%' }, { name: 'Café', val: 20, txt: '20%' }, { name: 'Otros', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Un gráfico circular se divide en tres partes: A representa 1/2, B representa 1/3 y C representa el resto. ¿Qué fracción del gráfico circular completo representa C? (Expresa como fracción irreducible)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'En un gráfico circular con un total de ' + tot + ' encuestas, «Muy satisfecho» tiene un ángulo central de ' + deg + ' °. ¿Cuántas encuestas eligieron «Muy satisfecho»?',
        ans + ' encuestas', [deg + ' encuestas', (tot - ans) + ' encuestas', (ans * 2) + ' encuestas'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' encuestas.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Se dibuja un gráfico circular para representar 60 macetas de flores: 15 de rosas, 25 de tulipanes y 20 de crisantemos. ¿Cuántos grados debe medir el ángulo central del sector de «tulipanes»?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'En un gráfico circular, los libros de cuentos representan el 35% y los cómics el 25%. ¿Qué fracción del total de libros representan juntos estos dos tipos? (Expresa como fracción irreducible)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, '¿Cuál es la función principal de un gráfico circular?',
        'La proporción de cada parte respecto al total (en porcentaje o fracción)',
        ['La tendencia de cambio de la temperatura diaria', 'Enumerar con exactitud la estatura de cada persona', 'Comparar el número total de alumnos de dos escuelas distintas'],
        'El gráfico circular representa el total (100%) con todo el círculo, permitiendo ver de un vistazo la proporción que ocupa cada categoría.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Según el gráfico circular de abajo, se sabe que van al colegio en «Metro» ' + part + ' alumnos. ¿Cuántos alumnos hay en total en todo el curso?',
        tot + ' personas', [(part * 3) + ' personas', H.fmt(part * 0.25) + ' personas', (tot + part) + ' personas'],
        'Cálculo inverso del total: el 25% del Metro corresponde a ' + part + ' alumnos, total = ' + part + ' ÷ 25% = ' + tot + ' alumnos!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'A pie', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'autobús', val: 20, txt: '20%' }, { name: 'Autobús escolar', val: 15, txt: '15%' }]), trap: 'Hallar el total a partir de un solo sector' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'En el gráfico circular de abajo, los alumnos que eligieron «Cuentos» (45%) superan a los que eligieron «Divulgación científica» (25%) en ' + diff + ' alumnos. ¿Cuántos alumnos fueron encuestados en total?',
        tot + ' personas', [(diff * 4) + ' personas', (diff * 2) + ' personas', (tot / 2) + ' personas'],
        'Diferencia de porcentaje = 45% − 25% = 20%, que corresponde a ' + diff + ' alumnos; total = ' + diff + ' ÷ 20% = ' + tot + ' alumnos!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'libro de cuentos', val: 45, txt: '45%' }, { name: 'Divulgación científica', val: 25, txt: '25%' }, { name: 'Cómics', val: 20, txt: '20%' }, { name: 'Otros', val: 10, txt: '10%' }]), trap: 'Hallar el total a partir de la diferencia entre dos sectores' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'El gráfico circular del colegio A muestra que el 60% son niñas y el del colegio B muestra que el 50% son niñas. ' + H.pick(H.NAMES) + ' afirma que «el colegio A tiene sin duda más niñas que el colegio B». ¿Tiene razón?',
        'Incorrecto, porque no se sabe el número total de alumnos de cada colegio (A y B)',
        ['Correcto, porque 60% es mayor que 50%', 'Correcto, porque ambos gráficos circulares tienen la misma área', 'Incorrecto, el colegio B tiene sin duda más niñas'],
        '¡Trampa conceptual clásica! Si el colegio A tiene 100 alumnos en total (60 niñas) y el colegio B tiene 500 alumnos (250 niñas), ¡el colegio B tiene más niñas! Sin conocer el total no se pueden comparar las cantidades reales.',
        { mode: 'mc', trap: 'Sin el total no se pueden comparar cantidades reales usando porcentajes' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Un gráfico circular está dividido por un diámetro en dos semicírculos iguales: el superior corresponde entero a «Comida» (50%) y el inferior se divide en «Transporte (' + p + '%)» y «Ahorro». ¿Qué porcentaje del total representa el «Ahorro»?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Como el diámetro divide el círculo por la mitad, el semicírculo inferior representa el 50%, así que Ahorro = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Condición oculta del 50% por división mediante diámetro' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Un gráfico circular tiene cuatro partes: A ocupa 1/4, B ocupa el 35%, el ángulo central de C es 72° y D ocupa el resto. ¿Qué porcentaje del total ocupa D?',
        '20%', ['25%', '18%', '30%'],
        'Pasamos todo a porcentajes: A: 1/4 = 25%, C: 72° ÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%.',
        { mode: 'mc', trap: 'Conversión conjunta de fracciones, porcentajes y ángulos centrales' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'En el gráfico circular, «Natación» ocupa el 20% y «Deportes de pelota» el 35%. Se sabe que eligieron «Natación» ' + cntA + ' alumnos. ¿Cuántos alumnos eligieron «Deportes de pelota»?',
        cntB + ' personas', [(cntA * 5) + ' personas', (cntA + 15) + ' personas', (cntB + 10) + ' personas'],
        'Primero hallamos el total: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' alumnos; luego calculamos los de deportes de pelota: ' + (cntA * 5) + ' × 35% = ' + cntB + ' alumnos.',
        { mode: 'word', trap: 'Calcular el sector B a partir del sector A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'El sueldo mensual de papá es de ' + salary + ' €, y en su gráfico circular de gastos: alquiler 40%, comida 30%, gastos varios 15% y el resto se ahorra. ¿Cuánto dinero ahorra papá al mes? ¿Cuántos grados mide el ángulo central del sector de ahorro?',
        saveAmt + ' €, 54°', [(saveAmt * 2) + ' €, 108°', saveAmt + ' €, 15°', (salary * 0.25) + ' €, 90°'],
        'El ahorro es 100% − 40% − 30% − 15% = 15%; cantidad ahorrada = ' + salary + ' × 15% = ' + saveAmt + ' €; ángulo central = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Doble pregunta: cantidad de dinero y ángulo central' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'El colegio A tiene 400 alumnos en total y su gráfico circular muestra que el 35% lleva gafas; el colegio B tiene 500 alumnos y el 30% lleva gafas. ¿Qué colegio tiene más alumnos con gafas? ¿Cuántos más?',
        'El colegio B tiene más, 10 alumnos más', ['El colegio A tiene más, 5 alumnos más', 'El colegio A tiene más, 20 alumnos más', 'Ambos colegios tienen la misma cantidad'],
        'Colegio A: 400 × 35% = 140 alumnos; Colegio B: 500 × 30% = 150 alumnos. Aunque el colegio B tiene un porcentaje menor, su total es mayor, ¡así que en realidad tiene 10 alumnos más!',
        { mode: 'word', trap: 'Comparar cantidades reales entre dos gráficos circulares con totales distintos' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Observa el gráfico de barras de ventas de abajo. La marca A parece mucho más alta que la marca B. ¿En qué resulta «engañoso» este gráfico?',
        'El eje vertical no empieza en 0 (empieza en 90), lo que exagera la diferencia entre ambos',
        ['No tiene etiquetas numéricas', 'Los colores de las barras son demasiado llamativos', 'Hay muy pocas categorías en el eje horizontal'],
        'El eje vertical empieza en 90, lo que hace que 98 y 92 (cuya diferencia real es solo 6) parezcan tener una diferencia de 4 veces.',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [98, 92, 95], 90, 100, 'Satisfacción') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'El colegio quiere comparar el total recaudado para caridad entre cinco clases (6.º A a 6.º E). ¿Qué tipo de gráfico es el más adecuado?',
        'Gráfico de barras', ['Gráfico de líneas', 'Gráfico circular', 'Pictograma (no permite mostrar cantidades exactas)'],
        'El gráfico de barras es el más adecuado para comparar con claridad los valores exactos de distintas categorías independientes.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'El observatorio quiere mostrar la tendencia de la temperatura media de enero a diciembre en Hong Kong durante todo el año. ¿Qué tipo de gráfico es el más adecuado?',
        'Gráfico de líneas', ['Gráfico circular', 'Gráfico de barras compuesto', 'Pictograma'],
        'Para mostrar tendencias de subida o bajada a lo largo del tiempo, la mejor opción es el gráfico de líneas.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Papá quiere ver de un vistazo qué porcentaje de sus ingresos mensuales totales representan el alquiler, la comida, el transporte y el ahorro. ¿Qué tipo de gráfico es el más adecuado?',
        'Gráfico circular', ['Gráfico de líneas', 'Pictograma', 'Histograma'],
        'El gráfico circular se utiliza específicamente para mostrar la distribución proporcional de cada parte respecto al 100% del total.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'El colegio quiere comparar en un mismo gráfico el número de «niños» y «niñas» de 1.º a 6.º de Primaria que participan en actividades extraescolares. ¿Cuál es el más adecuado?',
        'Gráfico de barras compuesto', ['Gráfico de líneas simple', 'Gráfico circular', 'Pictograma simple'],
        'El gráfico de barras compuesto permite mostrar lado a lado los datos de niños y niñas en cada curso, facilitando la comparación entre grupos.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Observa el gráfico de barras de abajo cuyo eje vertical empieza en 100. ¿Cuál es la diferencia real de unidades vendidas entre la tienda A y la tienda B?',
        (v1 - v2) + ' piezas', [v1 + ' piezas', ((v1 - v2) * 3) + ' piezas', '100 unidades'],
        '¡No te dejes engañar por la diferencia de altura de las barras! Lee directamente los valores reales: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' unidades.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Sucursal A', 'Sucursal B', 'Tienda C'], [v1, v2, v2 + 2], 100, 112, 'Ventas (unidades)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'En el pictograma de un anuncio, el dibujo del coche que representa las «ventas de nuestra empresa» se dibuja el doble de grande que el de la «competencia», aunque al lado solo pone «cada coche representa 100 vehículos». ¿Qué problema tiene este gráfico?',
        'Los dibujos no tienen el mismo tamaño, lo que exagera visualmente por área las ventas de la empresa',
        ['Que cada coche represente 100 vehículos es demasiado', 'Debería estar dispuesto en horizontal', 'El dibujo del coche es demasiado complejo'],
        'Todos los símbolos de un pictograma deben tener exactamente el mismo tamaño; de lo contrario, engañan al lector haciéndole creer que el dibujo más grande representa una cantidad mayor.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Un anuncio inclina un gráfico circular con efecto tridimensional (3D) y coloca el sector de su propio producto al frente. ¿Qué engaño visual produce esto?',
        'Amplía visualmente el sector delantero, haciendo que su proporción parezca mayor que la real',
        ['Hace que la suma de porcentajes supere el 100%', 'Impide medir los ángulos centrales', 'No produce ningún engaño'],
        'La perspectiva 3D hace que el sector en primer plano, más cercano al lector, parezca más grueso y de mayor área; se suele usar en publicidad para exagerar la cuota de mercado.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'El eje horizontal de un gráfico de líneas marca a igual distancia «2015, 2020, 2021, 2022». ¿Qué problema tiene esta forma de etiquetar?',
        'Los intervalos de tiempo en el eje horizontal son desiguales (5 años al principio y 1 año después), lo que distorsiona la pendiente de cambio',
        ['Hay muy pocos años para hacer un gráfico de líneas', 'Debería ordenarse al revés, empezando por 2022', 'Es totalmente correcto, no hay ningún problema'],
        'El eje horizontal de un gráfico de líneas debe tener una escala temporal uniforme; si no, la pendiente no refleja con exactitud la rapidez del crecimiento.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Un gráfico de barras compuesto tiene barras azules y rojas, pero no incluye «leyenda» ni unidad en el eje vertical. ¿Qué problema tendrá el lector?',
        'No puede distinguir qué representa cada color ni cuál es la unidad real de los datos',
        ['No puede saber qué barra es más alta', 'El ancho de las barras debe de estar mal', 'No puede usar la calculadora'],
        'Un gráfico estadístico completo debe incluir título, etiquetas de los ejes (con unidades) y leyenda (en gráficos compuestos).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Para mostrar el número anual de visitantes de cinco atracciones principales de Hong Kong (entre 120 000 y 480 000), ¿qué es lo más adecuado?',
        'Un gráfico de barras donde cada división represente 50 000 o 100 000', ['Un pictograma donde cada símbolo represente 1 persona', 'Un gráfico de barras donde cada división represente 10 personas', 'Un gráfico circular sin marcas de escala'],
        'Cuando los datos son muy grandes, conviene usar un gráfico de barras con una escala adecuada (por ejemplo, una división igual a 50 000 personas).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'En un gráfico de barras, el eje vertical marca de abajo arriba a igual distancia «0, 10, 20, 50, 100». ¿Dónde está el error?',
        'El valor que representa cada división del eje vertical no es constante (escala desigual)',
        ['El eje vertical no debería empezar en 0', 'El valor máximo no debería superar 50', 'No se escribió 0 en el eje horizontal'],
        'Cada división igual del eje vertical de un gráfico debe representar el mismo valor (por ejemplo, 20 cada una); de lo contrario, las longitudes de las barras quedan totalmente distorsionadas.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Observa el gráfico de barras de abajo cuyo eje vertical empieza en 80: la barra de la marca A (96 puntos) mide «4 veces» la altura de la marca B (84 puntos), pero en realidad ¿en qué porcentaje supera la marca A a la marca B? (Redondea a la unidad)',
        'Aproximadamente un 14% (en realidad solo 12 puntos más)', ['300% (4 veces)', '400%', '12%'],
        '¡Trampa visual! La altura es de 16 divisiones frente a 4 (parece 4 veces), pero los valores reales son 96 frente a 84: supera en (96 − 84) ÷ 84 × 100% ≈ 14.3%.',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [96, 84, 88], 80, 100, 'Puntuación'), trap: 'Eje vertical truncado: múltiplo visual frente a aumento real' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'El beneficio de una empresa este año es 2 veces el del año pasado. En un cartel se dibuja una bolsa cuadrada grande cuyo lado mide 2 veces el del año pasado para representar el beneficio de este año. ¿En cuántas veces exagera el gráfico el aumento de área?',
        '4 veces', ['2 veces', '3 veces', '8 veces'],
        'Al multiplicar el lado por 2, el área plana se multiplica por 2 × 2 = 4 veces. Ampliar todo el dibujo en lugar de aumentar el número de dibujos exagera gravemente la proporción.',
        { mode: 'mc', trap: 'Duplicar largo y ancho multiplica el área por 4' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Un periódico publica lado a lado los gráficos de líneas de ventas de las tiendas A y B: en el gráfico A cada división del eje vertical representa 10 unidades, y en el gráfico B representa 100 unidades; las inclinaciones de ambas líneas parecen iguales. ¿Qué tienda crece más rápido?',
        'La tienda B crece mucho más rápido (cada división vale 10 veces la de la tienda A)',
        ['Ambas tiendas crecen exactamente al mismo ritmo', 'La tienda A crece más rápido', 'No se pueden comparar'],
        'Al comparar dos gráficos hay que revisar primero la escala del eje vertical. Con la misma inclinación, la tienda B (100 unidades por división) tiene un aumento real 10 veces mayor que la tienda A (10 unidades por división).',
        { mode: 'mc', trap: 'No comparar pendientes directamente si las escalas verticales son distintas' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'El anuncio de un nuevo refresco afirma: «¡Hasta el 80% de los ciudadanos prefiere nuestra marca!», pero en la letra pequeña dice que solo se encuestó a 5 personas (4 de ellas empleados de la empresa). ¿Qué problema grave tiene esta encuesta?',
        'La muestra es demasiado pequeña y está sesgada, por lo que no representa a toda la población',
        ['4 ÷ 5 no es igual al 80%', 'No se deberían expresar los resultados en porcentaje', 'Bastaría con encuestar a 6 personas'],
        'Aunque 4/5 = 80% es aritméticamente correcto, una muestra tan pequeña (solo 5 personas) junto con encuestar a empleados propios carece de representatividad: es una estadística engañosa típica.',
        { mode: 'mc', trap: 'Muestra demasiado pequeña y muestreo sesgado' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Resultados de una encuesta de aficiones de «respuesta múltiple»: lectura 60%, deporte 55%, música 45% (suma 160%). ¿Por qué NO se pueden representar estos datos en un gráfico circular?',
        'Porque al poder elegir varias opciones la suma supera el 100%, y la suma de los sectores de un gráfico circular debe ser exactamente el 100%',
        ['Porque no hay más de 4 categorías', 'Porque los porcentajes no pueden ser mayores del 50%', 'Porque habría que dividir todo entre 2 primero'],
        'El gráfico circular solo sirve para datos de respuesta única mutuamente excluyentes que sumen 100%; para respuestas múltiples debe usarse un gráfico de barras.',
        { mode: 'mc', trap: 'Si la suma en respuesta múltiple supera el 100%, no se usa gráfico circular' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Si queremos corregir un gráfico de barras engañoso cuyo eje vertical empieza en 50 para hacerlo «objetivo y no engañoso», ¿cuál es la forma más directa?',
        'Hacer que el eje vertical empiece en 0 y usar una escala uniforme',
        ['Pintar todas las barras del mismo color', 'Intercambiar el eje horizontal y el eje vertical', 'Eliminar la barra con el valor más pequeño'],
        'Un gráfico de barras debe reflejar con precisión la proporción de los valores mediante la longitud de las barras; el eje vertical debe empezar en 0 y tener intervalos uniformes.',
        { mode: 'mc', trap: 'Cómo corregir gráficos engañosos con eje vertical truncado' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Una academia imprimió el gráfico de barras de abajo para anunciar: «¡Tras usar este material, las notas se triplicaron!». Según los datos reales del gráfico (antes 82 puntos, ahora 88 puntos), explica por qué es engañoso el anuncio y calcula cuántos puntos subió realmente.',
        'El eje vertical empieza en 80, exagerando la altura visual; en realidad solo subió 6 puntos (aprox. 7.3%)',
        ['La escala del eje vertical es totalmente correcta; realmente se triplicó', 'En realidad subió 24 puntos', 'El intervalo de tiempo del eje horizontal es incorrecto; en realidad bajó 6 puntos'],
        'La altura de la barra pasa de 2 a 8 unidades y parece 4 veces mayor, pero es un truco visual al empezar en 80; la subida real es solo 88 − 82 = 6 puntos (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Antes', 'Después', 'Meta'], [82, 88, 90], 80, 92, 'Nota media'), trap: 'Desmontar anuncios exagerados con datos reales' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Empareja en orden el gráfico estadístico más adecuado para estas tres encuestas (solo puntúa si todas son correctas): (A) Tendencia anual de graduados del colegio en los últimos 10 años; (B) Porcentaje de graduados de 6.º curso que pasan a secundaria por distrito este año; (C) Préstamos de libros de niños y niñas en las cuatro clases de 6.º curso.',
        '(A) Gráfico de líneas, (B) Gráfico circular, (C) Gráfico de barras compuestas',
        ['(A) Gráfico de barras, (B) Gráfico de líneas, (C) Gráfico circular', '(A) Gráfico circular, (B) Gráfico de barras, (C) Gráfico de líneas', '(A) Gráfico de líneas, (B) Gráfico de barras compuestas, (C) Gráfico circular'],
        'Tendencia temporal → gráfico de líneas; porcentaje del total → gráfico circular; comparación doble de niños y niñas entre grupos → gráfico de barras compuestas.',
        { mode: 'mc', trap: 'Emparejamiento de los tres gráficos principales (solo puntúa si todas son correctas)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
