(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
   P4 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG4 = {
    // 1. 長方形 / 正方形（標示邊長，附直角記號）
    rect: function (L, W, unit) {
      var u = unit || 'cm';
      var isSq = String(L) === String(W);
      var rw = isSq ? 84 : 138, rh = 80;
      var x0 = Math.round((230 - rw) / 2), y0 = 18;
      return '<svg viewBox="0 0 230 122" width="215" height="114" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + x0 + '" y="' + y0 + '" width="' + rw + '" height="' + rh + '" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="' + x0 + '" y="' + (y0 + rh - 10) + '" width="10" height="10" fill="none" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="' + (x0 + rw / 2) + '" y="' + (y0 + rh + 17) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + L + ' ' + u + '</text>' +
        '<text x="' + (x0 - 8) + '" y="' + (y0 + rh / 2 + 4) + '" text-anchor="end" font-size="11.5" font-weight="800" fill="#DC2626">' + W + ' ' + u + '</text>' +
      '</svg>';
    },

    // 2. L 形 / 缺角多邊形（用於平移求周界 & 分割／填補法求面積）
    lShape: function (L, W, topW, rightH, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 260 132" width="245" height="124" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="48,22 132,22 132,58 212,58 212,106 48,106" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="48" y="96" width="10" height="10" fill="none" stroke="#1E293B" stroke-width="1.3"/>' +
        '<rect x="132" y="48" width="10" height="10" fill="none" stroke="#1E293B" stroke-width="1.3"/>' +
        '<text x="130" y="123" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + L + ' ' + u + '</text>' +
        '<text x="41" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        (topW != null ? '<text x="90" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">' + topW + ' ' + u + '</text>' : '') +
        (rightH != null ? '<text x="219" y="86" font-size="11" font-weight="800" fill="#DC2626">' + rightH + ' ' + u + '</text>' : '') +
      '</svg>';
    },

    // 3. 凹字形（頂部中央凹入，周界必加回兩條垂直凹邊！）
    uShape: function (L, W, notchW, notchD, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 260 132" width="245" height="124" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="44,24 98,24 98,58 162,58 162,24 216,24 216,104 44,104" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Largo ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Ancho de la muesca: ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">profundidad: ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Centro', items.E || ''],
        [items.SW || '', items.S || '', items.SE || '']
      ];
      var cells = '';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var x = 18 + c * 74, y = 12 + r * 36;
          var isC = (r === 1 && c === 1);
          cells += '<rect x="' + x + '" y="' + y + '" width="72" height="34" rx="4" fill="' + (isC ? '#FEF3C7' : '#F8FAFC') + '" stroke="#475569" stroke-width="1.3"/>' +
            '<text x="' + (x + 36) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="10.5" font-weight="' + (isC ? '900' : '700') + '" fill="' + (isC ? '#92400E' : '#0F172A') + '">' + order[r][c] + '</text>';
        }
      }
      var north = '<line x1="264" y1="54" x2="264" y2="24" stroke="#DC2626" stroke-width="2.2"/>' +
        '<polygon points="264,18 259,28 269,28" fill="#DC2626"/>' +
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norte</text>';
      return '<svg viewBox="0 0 288 128" width="276" height="122" xmlns="http://www.w3.org/2000/svg">' + cells + north + '</svg>';
    },

    // 5. 四邊形示意圖（rhombus / para / trap / kite / rect / square）
    quadFig: function (kind, sideLbl) {
      var shape = '';
      if (kind === 'rhombus') {
        shape = '<polygon points="110,16 172,58 110,100 48,58" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>' +
          (sideLbl ? '<text x="152" y="34" font-size="11.5" font-weight="800" fill="#5B21B6">' + sideLbl + '</text>' : '');
      } else if (kind === 'para') {
        shape = '<polygon points="62,24 184,24 158,92 36,92" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>';
      } else if (kind === 'trap') {
        shape = '<polygon points="74,24 148,24 180,92 42,92" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>';
      } else if (kind === 'kite') {
        shape = '<polygon points="110,14 156,48 110,104 64,48" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>';
      } else if (kind === 'square') {
        shape = '<rect x="70" y="18" width="80" height="80" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      } else {
        shape = '<rect x="44" y="24" width="132" height="68" fill="#DBEAFE" stroke="#1E293B" stroke-width="2"/>';
      }
      return '<svg viewBox="0 0 220 116" width="205" height="108" xmlns="http://www.w3.org/2000/svg">' + shape + '</svg>';
    },

    // 6. 軸對稱圖形（純輪廓，不畫對稱軸以防劇透！）
    symShape: function (kind) {
      var s = '';
      if (kind === 'equiTri') s = '<polygon points="110,16 164,100 56,100" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'isoTri') s = '<polygon points="110,14 152,102 68,102" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'regHex') s = '<polygon points="82,20 138,20 166,60 138,100 82,100 54,60" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'regPent') s = '<polygon points="110,14 160,50 142,102 78,102 60,50" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'para') s = '<polygon points="68,26 176,26 150,94 42,94" fill="#FEE2E2" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'rhombus') s = '<polygon points="110,14 168,58 110,102 52,58" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'rect') s = '<rect x="46" y="28" width="128" height="62" fill="#DBEAFE" stroke="#1E293B" stroke-width="2"/>';
      else s = '<rect x="68" y="18" width="84" height="84" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      return '<svg viewBox="0 0 220 116" width="200" height="106" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 7. 大數值棒形圖（一格代表 10 / 50 / 100）
    barBig: function (cats, vals, yMax, yStep, unit) {
      var x0 = 48, y0 = 104, w = 244, h = 78;
      var grid = '';
      for (var y = 0; y <= yMax; y += yStep) {
        var py = y0 - (y / yMax) * h;
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">' + y + '</text>';
      }
      var grpW = w / cats.length;
      var cols = ['#0284C7', '#059669', '#D97706', '#7C3AED'];
      var bars = cats.map(function (c, i) {
        var gx = x0 + i * grpW + grpW / 2;
        var bh = (vals[i] / yMax) * h;
        return '<rect x="' + (gx - 15).toFixed(1) + '" y="' + (y0 - bh).toFixed(1) + '" width="30" height="' + bh.toFixed(1) + '" fill="' + cols[i % cols.length] + '" opacity="0.88" stroke="#1E293B" stroke-width="1.2"/>' +
          '<text x="' + gx.toFixed(1) + '" y="' + (y0 - bh - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + vals[i] + '</text>' +
          '<text x="' + gx.toFixed(1) + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">' + c + '</text>';
      }).join('');
      return '<svg viewBox="0 0 310 126" width="295" height="120" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        '<line x1="' + x0 + '" y1="18" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        bars +
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Cantidad') + '</text>' +
      '</svg>';
    },

    // 8. 等分分數條圖（零文字劇透，學生自數分子分母再約簡）
    fracBar: function (total, shaded) {
      var x0 = 20, y0 = 20, w = 220, h = 38;
      var cw = w / total;
      var parts = '';
      for (var i = 0; i < total; i++) {
        parts += '<rect x="' + (x0 + i * cw).toFixed(1) + '" y="' + y0 + '" width="' + cw.toFixed(1) + '" height="' + h + '" fill="' + (i < shaded ? '#38BDF8' : '#FFFFFF') + '" stroke="#1E293B" stroke-width="1.5"/>';
      }
      return '<svg viewBox="0 0 260 78" width="245" height="74" xmlns="http://www.w3.org/2000/svg">' + parts + '</svg>';
    }
  };

  H.SVG4 = SVG4;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P4 Topics 01–06（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 01: MATH-P4-01-MUL2D     乘法（二）：兩位數乘兩／三位數
   - 02: MATH-P4-02-DIV2D     除法（二）：兩位數除兩／三位數
   - 03: MATH-P4-03-FACTORS   倍數與因數
   - 04: MATH-P4-04-HCFLCM    公倍數與公因數（L.C.M. 與 H.C.F.）
   - 05: MATH-P4-05-DISTRIB   四則混合計算（二）與乘法分配性質巧算
   - 06: MATH-P4-06-IMPROPER  分數（三）：真分數、假分數與帶分數互化
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Calcula primero ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', y luego añade un 0 al final del producto para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Descomposición en vertical: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; al sumar se obtiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', más ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', en total da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Como la decena es 0, al multiplicar da 0; recuerda sumar la llevada de las unidades: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Calcula primero ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', y luego añade dos 0 al final para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, '¿Cuál de los siguientes números se acerca más a la estimación de « ' + a + ' × ' + b + ' »?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', la estimación es aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Al calcular en vertical « ' + a + ' × ' + b + ' », al multiplicar por la cifra de las decenas « ' + tens + ' » el número ' + a + ', ¿qué operación se está calculando en realidad?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'El dígito de las decenas del multiplicador ' + tens + ' representa ' + (tens * 10) + ', por lo que el segundo producto parcial es ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Cálculo rápido: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Calcula primero ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', y luego multiplica por ' + pack[2] + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'El colegio encargó ' + q + ' juegos de ' + item + ', y cada juego cuesta ' + p + ' dólares. ¿Cuántos dólares debe pagar en total?',
        tot + ' €', [(tot + p) + ' €', (tot - q) + ' €', (p + q) + ' €'],
        'Precio total = ' + p + ' × ' + q + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'En el salón de actos se colocaron ' + rows + ' filas de sillas, con ' + seats + ' sillas en cada fila. ¿Cuántas sillas hay en total en el salón de actos?',
        tot + ' pegatinas', [(rows + seats) + ' pegatinas', (tot + seats) + ' pegatinas', (tot - rows) + ' pegatinas'],
        'Total = ' + seats + ' × ' + rows + ' = ' + tot + ' pegatinas.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Al multiplicar un «número de dos cifras» cualquiera por otro «número de dos cifras», ¿cuántas cifras puede tener el producto?',
        'Tres o cuatro cifras', ['Siempre tres cifras', 'Siempre cuatro cifras', 'Dos o tres cifras'],
        'Mínimo: 10 × 10 = 100 (3 cifras); máximo: 99 × 99 = 9801 (4 cifras), por lo que solo puede tener tres o cuatro cifras.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Para calcular mediante descomposición en 4 partes ' + a + ' × ' + b + ', se descompone ' + a + ' en (' + a1 + ' + ' + a2 + '), y ' + b + ' en (' + b1 + ' + ' + b2 + '). ¿Cuál es el producto total al sumar las cuatro partes?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Las cuatro partes son ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (¡no olvides sumar las dos partes cruzadas!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4 números', '10000'],
        [250, 40, '4 números', '10000']
      ]);
      return H.mkQ(2, '¿Cuántos «0» hay al final del producto de « ' + pack[0] + ' × ' + pack[1] + ' » cuántos «0» tiene el producto al final en total? (¡Cuidado con los 0 adicionales que aparecen al multiplicar!)',
        pack[2], ['1 moneda', '2 monedas', '5 números'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', por lo que al final hay ' + pack[2] + ' ceros (¡no cuentes solo los ceros originales de ambos factores!).',
        { mode: 'mc', trap: 'Ceros finales adicionales al multiplicar factores' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Si practica escribiendo ' + perDay + ' caracteres chinos al día durante ' + weeks + ' semanas seguidas, ¿cuántos caracteres escribió en total?',
        tot + ' manzanas', [(perDay * weeks) + ' manzanas', (perDay * weeks * 5) + ' manzanas', (tot + perDay) + ' manzanas'],
        '1 semana = 7 días, ' + weeks + ' semanas = ' + days + ' días; en total escribió ' + perDay + ' × ' + days + ' = ' + tot + ' caracteres.',
        { mode: 'fill', trap: 'Cantidad oculta (1 semana = 7 días)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['tartaleta de huevo', 'pan', 'manzana', 'naranja']);
      return H.mkQ(2, 'Un ' + snack + ' cuesta ' + price + ' €. La señora Sofía compró «una docena y media», ¿cuántos euros debe pagar en total?',
        ans + ' €', [(price * 12) + ' €', (price * 6) + ' €', (price * 15) + ' €'],
        '«Una docena y media» = 12 + 6 = 18 unidades; precio total = ' + price + ' × 18 = ' + ans + ' $.',
        { mode: 'fill', trap: 'Cantidad oculta (una docena y media = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'La casa de Hugo está a ' + dist + ' m del colegio y va y vuelve andando cada día («ida y vuelta»). ' + days + ' días lectivos, ¿cuántos metros caminó en total?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Distancia diaria de ida y vuelta = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' días caminó en total ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (¡no olvides multiplicar por 2!).',
        { mode: 'fill', trap: 'Olvidar multiplicar por 2 en ida y vuelta' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'En la librería, cada enciclopedia cuesta ' + pBook + ' € y cada mochila cuesta ' + pBag + ' €. La biblioteca solo compró ' + books + ' enciclopedias, ¿cuántos euros debe pagar en total?',
        ans + ' €', [(ans + pBag) + ' €', (books * pBag) + ' €', (books * (pBook + pBag)) + ' €'],
        'El precio de la mochila es un dato sobrante; precio total = ' + pBook + ' × ' + books + ' = ' + ans + ' $.',
        { mode: 'fill', trap: 'Distracción por información sobrante' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Cuando Sofía calculaba « ' + a + ' × 12», confundió el 12 con el 21 sin querer. ¿Cuánto más que la respuesta correcta obtuvo?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Sumó de más (21 - 12) = 9 veces ' + a + ', por lo que obtuvo de más ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Calcular la diferencia al leer mal el multiplicador' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Problema con operación) La entrada al parque de atracciones cuesta ' + pAdult + ' € por adulto y ' + pKid + ' € por niño. 2 profesores acompañan a ' + name + ' y ' + friends + ' estudiantes de excursión al parque. ¿Cuántos euros deben pagar en total por todas las entradas?',
        tot + ' €', [(friends * pKid + adults * pAdult) + ' €', (kids * pKid) + ' €', ((kids + adults) * pKid) + ' €'],
        'Total de niños = ' + name + ' (1 persona) + ' + friends + ' compañeros = ' + kids + ' personas. Operación: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' $.',
        { mode: 'word', trap: 'Protagonista y N compañeros (olvidar sumar +1 del protagonista)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Problema de ingenio) Con las tarjetas numéricas « ' + pack[0] + ' » usadas una sola vez, forma dos números de dos cifras para multiplicarlos. Para obtener el «producto máximo», ¿cuál es ese producto mayor?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Coloca las dos cifras mayores en las decenas y haz que los dos números estén lo más cerca posible: ' + bestExpr + ' = ' + best + ' (compara los dos pares intercambiando las unidades: ' + pack[2] + ' y ' + pack[3] + ', y elige el mayor: ' + best + ')。',
        { mode: 'word', trap: 'Para el producto máximo, la diferencia entre los dos números debe ser mínima' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Tacha un 0 al final del dividendo y del divisor: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', así que el cociente es ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Descompón ' + d + ' redondeado a la decena exacta para probar el cociente; comprobamos ' + d + ' × ' + q + ' = ' + n + ', el cociente es ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Primero divide las dos primeras cifras entre ' + d + ' para obtener la cifra de las decenas y luego baja las unidades para seguir dividiendo: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escribe el cociente y el resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + ' (el resto debe ser menor que el divisor ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (¡atención: si no alcanza en las unidades, pon 0 en el cociente!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Al poner ' + (q / 10) + ' en las decenas, el resto de las unidades ' + r + ' es menor que el divisor ' + d + ' , así que hay que poner 0 en las unidades y se obtiene ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Sin hacer la división en columna, indica cuántas cifras tiene el cociente de « ' + n + ' ÷ ' + d + ' ».',
        '1 cifra', ['2 cifras', '3 cifras', '4 cifras'],
        'Las dos primeras cifras del dividendo ' + Math.floor(n / 10) + ' es menor que el divisor ' + d + ', no alcanzan para las decenas (ni para 1), así que el cociente tiene una sola cifra.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Al dividir entre « ' + d + ' », solemos redondear hacia abajo ' + d + ' a ' + (Math.floor(d / 10) * 10) + ' para probar el cociente. Si el cociente de prueba por el divisor es mayor que el dividendo, ¿cómo debemos ajustarlo?',
        'Disminuir en 1 el cociente inicial', ['Aumentar en 1 el cociente inicial', 'Sumar el resto al cociente', 'Volver a calcular redondeando hacia arriba'],
        'Al redondear hacia abajo el divisor parece menor y el cociente inicial suele quedar grande; si el producto se pasa, hay que disminuir el cociente en 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Un número dividido entre ' + d + ' y el cociente es ' + q + ', con resto ' + r + '. ¿Cuál es este dividendo?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividendo = divisor × cociente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'En la operación «□ ÷ ' + d + ' = 15 … ★», ¿cuál es el mayor valor posible del resto ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'El resto debe ser menor que el divisor, así que el resto máximo = divisor - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Una fábrica produjo ' + tot + ' pasteles de luna. Si se empaquetan de ' + perBox + ' en cada caja, ¿cuántas cajas completas se pueden llenar exactamente?',
        boxes + ' cajas', [(boxes + 1) + ' cajas', (boxes - 1) + ' cajas', (boxes + 10) + ' cajas'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' cajas.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'El profesor Martín compró ' + qty + ' piezas ' + item + ' y pagó ' + tot + ' € en total; en promedio cada ' + item + '?',
        price + ' €', [(price + 2) + ' €', (price - 2) + ' €', (qty) + ' €'],
        'Precio unitario = ' + tot + ' ÷ ' + qty + ' = ' + price + ' $.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'En la excursión escolar participan ' + people + ' alumnos y profesores. Cada autocar puede llevar como máximo ' + cap + ' personas. ¿Cuántos autocares hay que alquilar como mínimo?',
        need + ' taxis', [full + ' taxis', (need + 1) + ' taxis', rem + ' taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxis) … ' + rem + ' (personas); las ' + rem + ' personas restantes aún necesitan 1 autocar adicional (redondeo por exceso); en total hacen falta ' + full + ' + 1 = ' + need + ' autocares.',
        { mode: 'fill', trap: 'Lógica del resto: redondeo por exceso (mínimo necesario)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Cada ' + item + ' cuesta ' + price + ' €; el presupuesto para la jornada deportiva es de ' + budget + ' €, ¿cuántas unidades se pueden comprar como máximo de ' + item + '?',
        q + ' piezas', [(q + 1) + ' piezas', rem + ' piezas', (q - 1) + ' piezas'],
        budget + ' ÷ ' + price + ' = ' + q + ' (ud.)… ' + rem + ' (€); el dinero sobrante no alcanza para comprar una más (redondeo por defecto), así que como máximo se compran ' + q + ' unidades.',
        { mode: 'fill', trap: 'Lógica del resto: redondeo por defecto (máximo que se puede comprar)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Calcula de forma abreviada « ' + n + ' ÷ ' + d + ' ». ¿Cuáles son el cociente y el resto? (¡Cuidado con el resto!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Al tachar un 0 del dividendo y del divisor el cociente no cambia (sigue siendo ' + q + '), pero el resto se divide entre 10, así que hay que devolverle un 0; por tanto, el resto es ' + r + ' (no ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Olvidar devolver el 0 al resto tras tachar ceros por la propiedad de invariancia del cociente' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Una pastelería horneó ' + tot + ' galletas y las guarda en tarros de ' + box + ' galletas cada uno. ¿Cuántas galletas más hay que hornear como mínimo para llenar un número exacto de tarros sin que sobre ninguna?',
        need + ' galletas', [rem + ' galletas', (full + 1) + ' galletas', (box + rem) + ' galletas'],
        tot + ' ÷ ' + box + ' = ' + full + ' (tarros)… ' + rem + ' (galletas); al último tarro aún le faltan ' + box + ' − ' + rem + ' = ' + need + ' galletas.',
        { mode: 'fill', trap: 'Completar el resto (divisor menos resto)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Para que el número de tres cifras «□ ' + mid + '8 ÷ ' + d + ' » tenga un cociente de [dos cifras], ¿qué cifra mínima debe escribirse en el recuadro □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Para que el cociente tenga dos cifras, las dos primeras cifras «□ ' + mid + ' » deben ser mayores o iguales que ' + d + '. Si se escribe ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' no alcanza para dividir, así que como mínimo debe escribirse ' + minDigit + '!',
        { mode: 'fill', trap: 'Olvidar comparar la cifra al hallar el límite de cifras del cociente' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'En la biblioteca escolar hay ' + a + ' libros de cuentos, que es exactamente ' + k + ' veces la cantidad de libros de consulta. ¿Cuántos libros de consulta hay?',
        b + ' libros', [(a * k) + ' libros', (a - k) + ' libros', (b + 2) + ' libros'],
        'Los libros de cuentos son ' + k + ' veces los libros de consulta; para hallar la cantidad menor (libros de consulta) se divide: ' + a + ' ÷ ' + k + ' = ' + b + ' libros.',
        { mode: 'fill', trap: 'Error al multiplicar en problemas inversos de «veces»' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Problema con planteamiento) Una granja cosechó ' + tot + ' naranjas; si se ponen ' + perBox + ' en cada caja (cada caja se vende a ' + pBox + ' €), y las naranjas sobrantes se venden sueltas (cada una a ' + pOne + ' €). Si se venden todas, ¿cuántos euros se obtienen en total?',
        rev + ' €', [(boxes * pBox) + ' €', ((boxes + 1) * pBox) + ' €', (tot * pOne) + ' €'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (cajas)… ' + rem + ' (naranjas); ingresos totales = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' $.',
        { mode: 'word', trap: 'Cálculo de ingresos totales repartiendo el resto' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Problema con planteamiento) El supermercado A vende ' + n1 + ' cartones de leche por ' + tot1 + ' €, y el supermercado B vende ' + n2 + ' cartones de la misma leche por ' + tot2 + ' €. ¿En qué supermercado sale más barato cada cartón y cuántos euros menos cuesta?',
        'Supermercado B, 2 € más barato cada cartón', ['Supermercado A, 2 € más barato cada cartón', 'Supermercado B, 4 € más barato cada cartón', 'Tienen el mismo precio'],
        'Supermercado A, cada cartón = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' €; supermercado B, cada cartón = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' €; en el supermercado B cada cartón es más barato por ' + p1 + ' − ' + p2 + ' = 2 €.',
        { mode: 'word', trap: 'Comparar precios unitarios y no los precios totales directamente' });
    }
  ];

  // =========================================================================
  // 03. MATH-P4-03-FACTORS：倍數與因數（20 種題型）
  // =========================================================================
  function getFactors(n) {
    var out = [];
    for (var i = 1; i <= n; i++) if (n % i === 0) out.push(i);
    return out;
  }

  B.P4['MATH-P4-03-FACTORS'] = [
    function () { // T01 找一個數的第 k 個倍數
      var n = H.ri(6, 14), k = H.ri(4, 9);
      return H.mkQ(1, n + ' : ¿cuál es su ' + k + ' .º múltiplo?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'El ' + k + ' .º múltiplo = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Enumera todos los «divisores» de ' + pack[0] + ' (solo puntúa si están todos correctos):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Usa parejas en arcoíris para encontrar todos los números que dividen exactamente a ' + pack[0] + ' , sin olvidar el 1 y el mismo número: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'El número ' + n + ' : ¿cuántos divisores distintos tiene?',
        fs.length + ' manzanas', [(fs.length - 1) + ' manzanas', (fs.length + 1) + ' manzanas', (fs.length - 2) + ' manzanas'],
        n + ' : todos sus divisores son ' + fs.join(', ') + ', en total son ' + fs.length + ' manzanas.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, '¿Cuál de los siguientes números es, de ' + n + ' , un múltiplo?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', sin resto, así que ' + good + ' son ' + n + ' , múltiplo de este.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, '¿Cuál de los siguientes números es, de ' + n + ' , un divisor?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (división exacta), así que ' + good + ' son ' + n + ' , divisor de este.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Para el número ' + n + ' , ¿cuáles son su «mayor divisor» y su «menor múltiplo»?',
        'Todos miden ' + n, ['1 y ' + n, n + ' y ' + (2 * n), '1 y ' + (2 * n)],
        'El menor divisor de cualquier entero positivo es 1, y su mayor divisor es él mismo (' + n + '); su menor múltiplo también es él mismo (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Como ' + a + ' × ' + b + ' = ' + prod + ', ¿cuál de las siguientes afirmaciones es «correcta»?',
        prod + ' son ' + a + ' , múltiplo de este; ' + a + ' son ' + prod + ' , divisor de este',
        [a + ' son ' + prod + ' , múltiplo de este; ' + prod + ' son ' + a + ' , divisor de este',
         prod + ' son ' + a + ' y ' + b + ' , divisor de este',
         a + ' son ' + b + ' , múltiplo de este'],
        'Recuerda la regla: «el número mayor es múltiplo del menor, y el menor es divisor del mayor».', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, '¿Cuál de los siguientes números es múltiplo de 2 (número par)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Los números cuya cifra de las unidades es 0, 2, 4, 6 u 8 son múltiplos de 2; solo ' + even + ' cumple esta condición.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, '¿Cuál de los siguientes números «es divisible entre 5»?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Los números que terminan en 0 o 5 son múltiplos de 5, ' + good + ' cumple esta condición.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Sin dividir, usando la suma de sus cifras, ¿cuál de los siguientes números es «múltiplo de 3»?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Si al sumar todas sus cifras el resultado es divisible entre 3, el número es múltiplo de 3: ' + good + ' : la suma de sus cifras es divisible entre 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Entre 1 y ' + limit + ' , ¿cuántos hay que sean, de ' + n + ' , un múltiplo?',
        cnt + ' manzanas', [(cnt - 1) + ' manzanas', (cnt + 1) + ' manzanas', (cnt + 2) + ' manzanas'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', así que hay en total ' + cnt + ' manzanas.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Descompón ' + n + ' tarjetas cuadradas iguales para formar un rectángulo sin huecos (sin contar rotaciones repetidas, como 2×6 y 6×2, que son la misma), ¿cuántas formas distintas hay?',
        pairs + ' formas', [(pairs * 2) + ' formas', (pairs + 1) + ' formas', (pairs - 1) + ' formas'],
        'El número de formas equivale a ' + n + ' y sus parejas de divisores (en total ' + getFactors(n).length + ' divisores, que forman ' + pairs + ' parejas), es decir, ' + pairs + ' formas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Un número misterioso es a la vez divisor de ' + k + ' y múltiplo de ' + k + ' . ¿Cuál es este número misterioso?',
        String(k), ['1', String(2 * k), String(k * k)],
        'El mayor divisor y el menor múltiplo de un número son él mismo, así que el único número que cumple ambas condiciones es ' + k + '!',
        { mode: 'fill', trap: 'El mayor divisor es igual al menor múltiplo' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Para el número ' + n + ' : ¿cuántos divisores distintos tiene? (¡Cuidado con el par repetido ' + s + ' × ' + s + '!)',
        fs.length + ' manzanas', [(fs.length + 1) + ' manzanas', (fs.length - 1) + ' manzanas', (fs.length + 2) + ' manzanas'],
        n + ' : sus divisores son ' + fs.join(', ') + '. Como ' + s + ' × ' + s + ' = ' + n + '，' + s + ' solo se cuenta una vez, tiene una cantidad impar (' + fs.length + ' ) de divisores!',
        { mode: 'fill', trap: 'En un cuadrado perfecto, el divisor repetido solo se cuenta una vez' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, '¿Cuál es el «menor número de ' + (ask3 ? 'Mié' : 'dos') + ' cifras» que es múltiplo de 2, 3 y 5 a la vez?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Si es múltiplo de 2 y de 5 a la vez, la cifra de las unidades debe ser 0; y como también es divisible entre 3, es múltiplo de 30; el menor ' + (ask3 ? 'El número de tres cifras es 120' : 'El número de dos cifras es 30') + '。',
        { mode: 'fill', trap: 'Un múltiplo común de 2, 3 y 5 debe terminar en 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'escribió en ' + lo + ' y ' + hi + ' , ¿cuál es la suma de todos los múltiplos de ' + n + ' ?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Los múltiplos que cumplen la condición son ' + list.join(', ') + ', y la suma es = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Omitir los extremos o responder con la cantidad de múltiplos en el intervalo' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Sobre la cantidad de divisores del número «1», ¿cuál de las siguientes afirmaciones es «correcta»?',
        '1 solo tiene 1 divisor (el propio 1)', ['1 tiene 2 divisores', '1 no tiene ningún divisor', '1 no es divisor de otros números enteros'],
        '1 solo tiene 1 divisor; además, 1 es el menor divisor de todos los números enteros positivos.', { mode: 'mc', trap: 'Creer erróneamente que todos los números tienen al menos 2 divisores' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Escribe todos los números que «son divisores de ' + pack[0] + ' y múltiplo de ' + pack[1] + ' » (solo puntúa si están todos bien):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Primero busca los divisores de ' + pack[0] + ' , y luego selecciona los divisibles por ' + pack[1] + ' : ' + pack[2] + ' (¡no olvides el propio ' + pack[1] + ' y ' + pack[0] + ' !).',
        { mode: 'mc', trap: 'Selección con doble condición (incluyendo los extremos)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Problema de ingenio) El número de tres cifras « ' + d1 + '□' + d2 + ' » es múltiplo de 3. ¿Cuál es la «mayor» cifra que se puede escribir en el recuadro □? ¿Cuántas cifras posibles hay en total?',
        'Mayor cifra: ' + maxX + ', en total son ' + cands.length + ' manzanas',
        ['Mayor cifra: ' + (maxX - 3) + ', en total son ' + (cands.length - 1) + ' manzanas', 'Mayor cifra 9, hay 3 en total', 'Mayor cifra: ' + maxX + ', en total son ' + (cands.length - 1) + ' manzanas'],
        'Suma de las cifras = ' + d1 + ' + ' + d2 + ' + □ debe ser múltiplo de 3; se puede escribir ' + cands.join(', ') + ', el mayor es ' + maxX + ', en total son ' + cands.length + ' en total (¡recuerda que el 0 puede ir en las decenas!).',
        { mode: 'mc', trap: 'Omitir el 0 en el recuadro de las decenas' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Problema con desarrollo) En la clase de educación física hay ' + tot + ' alumnos y el profesor quiere formar grupos iguales de entre 4 y 10 alumnos (ambos inclusive), sin que quede ninguno suelto. ¿De cuántas formas diferentes puede hacerlo?',
        valid.length + ' formas', [(valid.length + 1) + ' formas', (valid.length - 1) + ' formas', getFactors(tot).length + ' formas'],
        'El número de alumnos por grupo debe ser divisor de ' + tot + ' ; los divisores entre 4 y 10 son: ' + valid.join(', ') + ', así que hay en total ' + valid.length + ' formas de agrupar.',
        { mode: 'word', trap: 'Problema de agrupación con divisores en un intervalo limitado' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Dados ' + pack[0] + ' y ' + pack[1] + ' , calcula su máximo común divisor (MCD):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' y ' + pack[1] + ' tienen como mayor divisor común el ' + h + ' (¡no calcules el MCM por error!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Dados ' + pack[0] + ' y ' + pack[1] + ' , calcula su mínimo común múltiplo (MCM):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' y ' + pack[1] + ' tienen como primer múltiplo común el ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Enumera todos los «divisores» de ' + pack[0] + ' y ' + pack[1] + ' , escribe «todos sus divisores comunes» (solo puntúa si están todos bien):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Primero halla el MCD; todos los divisores del MCD son todos los divisores comunes: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Enumera todos los «divisores» de ' + pack[0] + ' y ' + pack[1] + ' , escribe «los tres primeros múltiplos comunes» (solo puntúa si están todos bien):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Todos los múltiplos comunes son múltiplos del MCM (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Sabiendo que ' + bg + ' son ' + sm + ' , entonces para ' + sm + ' y ' + bg + ' , ¿cuáles son respectivamente su MCD y su MCM?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Cuando el número mayor es múltiplo del menor: el menor es el MCD (' + sm + ') y el mayor es el MCM (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' y ' + pack[1] + ' , ¿cuáles son respectivamente su MCD y su MCM?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' y ' + pack[1] + ' no tienen ningún divisor común mayor que 1 (son coprimos), por lo que MCD = 1 y MCM = producto de ambos números = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Entre 1 y 100, para ' + pack[0] + ' y ' + pack[1] + ' , ¿cuál es su mayor múltiplo común?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', y el mayor múltiplo común = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'El mínimo común múltiplo (MCM) de dos números es ' + l + '; ¿cuál es el ' + k + ' .º múltiplo común de estos dos números?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'El ' + k + ' .º múltiplo común = MCM × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'El máximo común divisor (MCD) de dos números A y B es ' + h + '. ¿Cuántos divisores comunes tienen A y B en total?',
        fs.length + ' manzanas', [(fs.length - 1) + ' manzanas', (fs.length + 1) + ' manzanas', '1 moneda'],
        'Todos los divisores comunes de ambos números son los divisores del MCD (' + h + '): ' + fs.join(', ') + ', en total ' + fs.length + ' manzanas.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'El autobús A sale cada ' + pack[0] + ' minutos y el autobús B sale cada ' + pack[1] + ' minutos. Si ambos salen a la vez a las 8:00 de la mañana, ¿dentro de cuántos minutos como mínimo volverán a salir juntos?',
        pack[2] + ' minutos', [H.gcd(pack[0], pack[1]) + ' minutos', (pack[0] + pack[1]) + ' minutos', (pack[2] * 2) + ' minutos'],
        'Para saber cuándo vuelven a coincidir, calculamos el MCM(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutos.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Hay dos cintas, una roja y otra azul, de ' + pack[0] + ' cm y ' + pack[1] + ' cm respectivamente. Se quieren cortar ambas en trozos iguales sin que sobre nada. ¿Cuál es la longitud máxima de cada trozo en cm?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Para hallar la longitud máxima de cada trozo, calculamos el MCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Para dos números enteros positivos cualesquiera, ¿cuál de las siguientes afirmaciones es siempre cierta?',
        'El menor divisor común siempre es 1, y no existe un mayor múltiplo común',
        ['El mayor múltiplo común siempre es el producto de ambos números', 'El mínimo común múltiplo siempre es menor que el máximo común divisor', 'Los dos números nunca tienen al 1 como divisor común'],
        'El 1 es divisor de cualquier número, así que el menor divisor común siempre es 1; los múltiplos son infinitos, por lo que no hay un mayor múltiplo común.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Se cortan dos listones de madera de ' + pack[0] + ' cm y ' + pack[1] + ' cm respectivamente en trozos iguales de la mayor longitud posible (sin que sobre nada). «¿Cuántos trozos se obtienen en total?» (¡Atención, pregunta por el número de trozos!)',
        seg + ' trozos', [pack[2] + ' trozos', (pack[0] / pack[2]) + ' trozos', (pack[1] / pack[2]) + ' trozos'],
        'Longitud máxima de cada trozo = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; número total de trozos = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' trozos (¡no respondas solo el MCD!).',
        { mode: 'fill', trap: 'Error frecuente en problemas de MCD: responder la longitud de cada trozo en lugar del total de trozos' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'El reloj A suena cada ' + pack[0] + ' minutos y el reloj B suena cada ' + pack[1] + ' minutos. Si ambos suenan a la vez a las 8:00 de la mañana, ¿a qué hora volverán a sonar juntos?',
        'Por la mañana: ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00 a. m.'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutos; a las 8:00 a. m. le sumamos ' + pack[2] + ' minutos = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Conversión del MCM a horas y minutos en el reloj' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Con pegatinas rectangulares de ' + pack[1] + ' cm de largo y ' + pack[0] + ' cm se forma el cuadrado más pequeño posible sin superponerlas. ¿Cuántas pegatinas se necesitan como mínimo?',
        blocks + ' pegatinas', [side + ' pegatinas', ((side / pack[0]) + (side / pack[1])) + ' pegatinas', (blocks * 2) + ' pegatinas'],
        'Lado mínimo del cuadrado = MCM(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; en el largo caben ' + (side / pack[1]) + ' y en el ancho caben ' + (side / pack[0]) + ' , así que en total se necesitan ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' pegatinas (no respondas directamente el lado de ' + side + '!)。',
        { mode: 'fill', trap: 'Olvidar multiplicar las filas por las columnas al formar un cuadrado con el MCM' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'El profesor reparte ' + pack[0] + ' caramelos y ' + pack[1] + ' galletas en partes iguales entre el mayor número posible de niños, sin que sobre nada. ¿Cuántos dulces (caramelos y galletas en total) recibe cada niño?',
        each + ' piezas', [kids + ' piezas', (pack[0] / kids) + ' piezas', (pack[1] / kids) + ' piezas'],
        'Número máximo de niños = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' niños; cada uno recibe ' + (pack[0] / kids) + ' caramelos + ' + (pack[1] / kids) + ' galletas = ' + each + ' unidades.',
        { mode: 'fill', trap: 'Pregunta por el total de piezas por persona, no por el número de personas' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Una bolsa tiene más de 10 canicas. Tanto si se reparten en partes iguales entre ' + pack[0] + ' personas como entre ' + pack[1] + ' personas, siempre «sobra 1 canica». ¿Cuántas canicas tiene la bolsa como mínimo?',
        ans + ' puntos', [pack[2] + ' puntos', (pack[2] - 1) + ' puntos', (pack[0] * pack[1] + 1) + ' puntos'],
        'Primero calcula el MCM(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', y súmale la 1 canica que sobra para obtener ' + ans + ' puntos.',
        { mode: 'fill', trap: 'Problema de resto común: calcular MCM + resto' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'El número A es ' + pack[0] + ', el máximo común divisor de A y B es ' + pack[2] + ' y su mínimo común múltiplo es ' + pack[3] + '. ¿Cuál es el número B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Usando la propiedad «A × B = MCD × MCM»: B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Hallar el número desconocido usando producto = MCD × MCM' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Problema con desarrollo) Mateo va a la biblioteca cada ' + pack[0] + ' días y Sofía va cada ' + pack[1] + ' días. Si fueron juntos a la biblioteca el ' + startDay + ' de mayo, ¿qué día de mayo volverán a encontrarse en la biblioteca?',
        'Mayo, día ' + nextDay + ' del mes', ['Mayo, día ' + pack[2] + ' del mes', 'Mayo, día ' + (startDay + pack[0] + pack[1]) + ' del mes', 'Mayo, día ' + (nextDay - 1) + ' del mes'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' días; desde el ' + startDay + ' de mayo sumamos ' + pack[2] + ' días = ' + nextDay + ' de mayo (¡no respondas directamente el día ' + pack[2] + ' olvidando sumar la fecha inicial ' + startDay + '!)。',
        { mode: 'word', trap: 'Olvidar sumar la fecha de inicio al calcular una fecha' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Problema con desarrollo) Se corta una cartulina rectangular de ' + pack[0] + ' cm de largo y ' + pack[1] + ' cm en cuadrados iguales del mayor tamaño posible, sin que sobre papel. ¿Cuántos cuadrados se pueden recortar en total?',
        cnt + ' pegatinas', [side + ' pegatinas', ((pack[0] / side) + (pack[1] / side)) + ' pegatinas', (cnt * 2) + ' pegatinas'],
        'Lado máximo del cuadrado = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; a lo largo salen ' + (pack[0] / side) + ' y a lo ancho salen ' + (pack[1] / side) + ' , en total ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' pegatinas.',
        { mode: 'word', trap: 'Recortar cuadrados máximos de un rectángulo (hallar MCD y luego la cantidad)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Primero multiplicaciones y divisiones, luego sumas y restas: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Primero calcula la división ' + b + ' ÷ ' + d + ' = ' + q + ', y luego calcula ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Primero calcula lo de dentro del paréntesis: ' + a + ' + ' + b + ' = ' + (a + b) + ', y luego multiplica por ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Primero calcula lo de dentro del paréntesis: ' + a + ' − ' + b + ' = ' + (a - b) + ', y luego divide entre ' + d + ' para obtener ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Primero calcula las multiplicaciones de ambos lados: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Según la propiedad distributiva de la multiplicación, (' + a + ' + ' + b + ') × ' + c + ' equivale a cuál de las siguientes expresiones?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Propiedad distributiva: cada término dentro del paréntesis se multiplica por separado por ' + c + ', es decir, ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Calcula de forma rápida usando la propiedad distributiva: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Saca el factor común ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Calcula de forma rápida usando la propiedad distributiva: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Saca el factor común ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Calcula usando la propiedad distributiva de la multiplicación: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Descompón ' + k + ' se descompone en (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Calcula usando la propiedad distributiva de la multiplicación: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Descompón ' + k + ' se escribe como (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Restar dos números seguidos es igual a restar la suma de ambos: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Compró ' + qty + ' juegos de papelería; cada juego incluye un cuaderno de ' + p1 + ' $ y un bolígrafo de ' + p2 + ' $. ¿Cuánto debe pagar en total? (Escribe la expresión con paréntesis)',
        tot + ' €', [(p1 + p2 * qty) + ' €', (p1 * qty + p2) + ' €', (tot + p2) + ' €'],
        'Operación combinada: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Cálculo rápido: ' + a + ' × 99 + ' + a + ' = (fíjate en que el ' + a + ' equivale a ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Término ×1 oculto en la propiedad distributiva' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ ' + b + ' × ' + c + ' = (¡recuerda que multiplicación y división se hacen de izquierda a derecha!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'La multiplicación y la división tienen la misma prioridad y se calculan de izquierda a derecha: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', y luego multiplica por ' + c + ' para obtener ' + ans + ' (¡no multipliques antes de dividir!).',
        { mode: 'fill', trap: 'Error al hacer primero la multiplicación de la derecha en operaciones de igual prioridad' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'La suma y la resta se calculan de izquierda a derecha: ' + a + ' − ' + b + ' = ' + (a - b) + ', y sumamos ' + c + ' para obtener ' + ans + ' (¡no metas el + ' + c + ' dentro del paréntesis tras el signo menos convirtiéndolo en resta!).',
        { mode: 'fill', trap: 'Confundir a - b + c con a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, '¿En cuál de las siguientes operaciones ambos lados NO son iguales? (¡Cuidado: no se puede descomponer el divisor!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, pero 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50; ¡no son iguales!',
        { mode: 'mc', trap: 'Aplicar por error la propiedad distributiva al divisor' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Calcula usando la propiedad de divisiones sucesivas: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Dividir por dos números seguidos equivale a dividir por su producto: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Restar divisores o dividir primero por el segundo en divisiones seguidas' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Mateo tenía ' + tot + ' $, gastó ' + spent + ' $ en libros y repartió el dinero restante en partes iguales para ' + days + ' días de paga. ¿Qué expresión calcula correctamente la paga diaria?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Primero hay que calcular el dinero restante (resta entre paréntesis) y luego dividir entre ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Omitir los paréntesis en la expresión combinada' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Problema con operación combinada: usa paréntesis) ' + name + ' Llevaba 200 $ y compró unos lápices de colores de ' + q + ' cajas de galletas a ' + p + ' $, y repartió el resto en partes iguales entre sus 2 hermanas. ¿Cuántos $ recibió cada hermana?',
        each + ' €', [rem + ' €', (paid - p * q / 2) + ' €', (each + 5) + ' €'],
        'Expresión: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' $.',
        { mode: 'word', trap: 'Es obligatorio usar paréntesis (si no, se divide antes de restar y da error)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Cálculo avanzado) Calcula sin operar a lo bruto, usando la propiedad distributiva: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Descompón ' + (2 * c) + ' × ' + halfB + ' se reescribe como ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; luego se saca factor común ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Convertir múltiplos antes de aplicar la propiedad distributiva' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '¿Cuál de las siguientes fracciones es una «fracción propia»?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'En una fracción propia, el numerador es menor que el denominador (valor < 1); solo ' + n + '/' + d + ' cumple esta condición.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, '¿Cuál de las siguientes fracciones es una «fracción impropia»?',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'En una fracción impropia, el numerador es mayor o igual que el denominador (valor ≥ 1), por lo tanto ' + n + '/' + d + ' es una fracción impropia.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Convierte el número mixto « ' + w + ' y ' + r + '/' + d + ' » en fracción impropia:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Numerador = entero × denominador + numerador original = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + '; el denominador no cambia, obteniendo ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Convierte la fracción impropia « ' + num + '/' + d + ' » en número mixto:',
        w + ' y ' + r + '/' + d, [(w - 1) + ' y ' + (r + d) + '/' + d, r + ' y ' + w + '/' + d, (w + 1) + ' y ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + '; el cociente es la parte entera y el resto es el numerador, obteniendo ' + w + ' y ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Convierte la fracción impropia « ' + num + '/' + d + ' » en número entero:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (sin resto), es exactamente igual al entero ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Escribe el número entero « ' + w + ' » como fracción impropia con denominador ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', por lo tanto ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' y ' + r + '/' + d + ' »: ¿cuántos 1/' + d + '?',
        cnt + ' manzanas', [(w + r) + ' manzanas', (w * d) + ' manzanas', r + ' manzanas'],
        'Primero conviértelo en la fracción impropia ' + cnt + '/' + d + ', es decir, hay un total de ' + cnt + ' partes de 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' y ' + r + '/' + d + ' » equivale a cuál de las siguientes expresiones?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Un número mixto representa la parte entera «más» la fracción propia, es decir, ' + w + ' + ' + r + '/' + d + ' (¡no se multiplican!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'La fracción impropia « ' + num + '/' + d + ' » está entre qué dos números enteros consecutivos?',
        w + ' y ' + (w + 1), [(w - 1) + ' y ' + w, (w + 1) + ' y ' + (w + 2), '0 y 1'],
        num + '/' + d + ' = ' + w + ' y ' + r + '/' + d + ', es mayor que ' + w + ' y menor que ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Compara el tamaño: « ' + w + ' y ' + r + '/' + d + ' » y « ' + rightNum + '/' + d + ' », ¿cuál es mayor?',
        rightNum + '/' + d + ' es mayor', [w + ' y ' + r + '/' + d + ' es mayor', 'Son iguales', 'No se pueden comparar'],
        w + ' y ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Convierte la fracción impropia « ' + num + '/' + d + ' » en número mixto y simplifica hasta la fracción irreducible:',
        w + ' 1/2', [w + ' y ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' y ' + half + '/' + d + '; al simplificar se obtiene ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Descompón ' + a + ' pizzas en partes iguales entre ' + d + ' compañeros. ¿Cuántas pizzas recibe cada uno? (Responde con un número mixto)',
        w + ' y ' + r + '/' + d + ' galletas', [d + '/' + a + ' galletas', (w + 1) + ' galletas', w + ' y ' + d + '/' + r + ' galletas'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' y ' + r + '/' + d + ' galletas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '¿Cómo se lee correctamente la fracción « ' + d + '/' + d + ' » ¿a qué tipo de fracción pertenece?',
        'Fracción impropia', ['Fracción propia', 'Número mixto', 'No es ni fracción propia ni fracción impropia'],
        'Una fracción impropia tiene el numerador mayor o IGUAL que el denominador (valor ≥ 1), por lo que ' + d + '/' + d + ' (= 1) ¡es una fracción impropia!',
        { mode: 'mc', trap: 'Creer que numerador igual al denominador es fracción propia' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Si «a/' + d + ' » es la mayor fracción propia y «b/' + d + ' » es la menor fracción impropia (a y b son enteros positivos), halla el valor de a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Numerador de la mayor fracción propia a = ' + (d - 1) + '; numerador de la menor fracción impropia b = ' + d + ' (¡no lo confundas con ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Creer que el numerador de la menor fracción impropia es d+1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Convierte el entero ' + w + ' pidiendo prestado 1 para escribirlo como número mixto: ' + w + ' = ' + (w - 1) + ' □/' + d + ', ¿qué número va en el recuadro □?',
        String(d), [String(w), '1', String(d - 1)],
        'El 1 prestado = ' + d + '/' + d + ', por lo tanto ' + w + ' = ' + (w - 1) + ' y ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Pedir 1 prestado convirtiéndolo en fracción con numerador igual al denominador' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Reagrupación pidiendo 1 prestado: « ' + w + ' y ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + ' ». ¿Qué número debe ir en el recuadro □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Se pide 1 prestado del entero y se convierte en ' + d + '/' + d + ', más el ' + r + '/' + d + ' para obtener ' + newR + '/' + d + ' original (¡no se suma 10!).',
        { mode: 'fill', trap: 'Creer que pedir 1 prestado en un número mixto suma 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Ordena estos cuatro números de MENOR a MAYOR: 2, 9/5, 1 3/5, 11/5 (todo correcto para puntuar):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Convierte todos a fracciones impropias con igual denominador: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; de menor a mayor es 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Comparar y ordenar fracciones de distintas formas' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Simplifica el número mixto irregular « ' + w + ' y ' + extra + '/' + d + ' » a un número mixto estándar (la parte fraccionaria debe ser propia e irreducible):',
        trueW + ' y ' + trueR + '/' + d,
        [w + ' y ' + trueR + '/' + d, (trueW + 1) + ' y ' + trueR + '/' + d, trueW + ' y ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', sumado al entero ' + w + ' para obtener ' + trueW + ' y ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Llevar la parte de fracción impropia al entero' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Reto) A la fracción impropia « ' + num + '/' + d + ' », ¿cuántos «1/' + d + ' » hay que sumarle como mínimo para obtener el siguiente entero? ¿Cuál es ese entero?',
        'Suma ' + need + ' partes para llegar al entero ' + nextW,
        ['Suma ' + r + ' partes para llegar al entero ' + nextW, 'Suma ' + need + ' partes para llegar al entero ' + w, 'Suma ' + (need + d) + ' partes para llegar al entero ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' y ' + r + '/' + d + ', para llegar al siguiente entero ' + nextW + ' faltan ' + need + '/' + d + ', es decir, ' + need + ' partes de 1/' + d + '。',
        { mode: 'mc', trap: 'Completar hasta el siguiente entero' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Problema con operación) Se ponen ' + kg + ' kg de arroz se reparten en partes iguales en ' + bags + ' bolsas. ¿Cuántos kg pesa cada bolsa? (Responde con un número mixto irreducible)',
        ans + ' kilogramos', [H.frac(bags, kg) + ' kilogramos', Math.floor(kg / bags) + ' kilogramos', (Math.floor(kg / bags) + 1) + ' kilogramos'],
        'Operación: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (¡recuerda simplificar a la fracción irreducible!).',
        { mode: 'word', trap: 'División a número mixto y simplificación' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P4 Topics 07–12（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 07: MATH-P4-07-EQUIV    分數（四）：擴分、約分與最簡等值分數
   - 08: MATH-P4-08-FRACMIX  分數（五）：同分母分數加減混合（含退位減法）
   - 09: MATH-P4-09-DEC1     小數（一）：十分位、百分位位值與末尾零性質
   - 10: MATH-P4-10-DEC2     小數（二）：小數加減直式（小數點對齊與補零退位）
   - 11: MATH-P4-11-PERIM    周界（一）：正方形與長方形周界及凹角平移周界
   - 12: MATH-P4-12-AREA1    面積（一）：cm² 與 m²、長方形及正方形面積與逆算
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'El rectángulo está dividido en partes iguales. ¿Qué fracción del total está sombreada? (Simplifica al máximo)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'La figura se divide en ' + pack[0] + ' partes y están sombreadas ' + pack[1] + ' partes, es decir, ' + pack[1] + '/' + pack[0] + '; simplificada al máximo es ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Amplifica la fracción y completa: ' + n + '/' + d + ' = □/' + (d * k) + ', ¿qué número va en el recuadro □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'El denominador pasa de ' + d + ' multiplicado por ' + k + ' a ' + (d * k) + ', así que el numerador también se multiplica por ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Amplifica la fracción y completa: ' + n + '/' + d + ' = ' + (n * k) + '/□. ¿Qué número va en el recuadro □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'El numerador se multiplicó por ' + k + ', así que el denominador también se multiplica por ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Simplifica la fracción « ' + nn + '/' + dd + ' » a su fracción irreducible:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Divide el numerador y el denominador entre su MCD ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, '¿Cuál de las siguientes fracciones es ya una «fracción irreducible»?',
        base, ['6/9', '8/12', '10/15'],
        base + ' tiene como único divisor común entre numerador y denominador el 1, no se puede simplificar más; las otras tres sí.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, '¿Cuál de las siguientes fracciones es equivalente a « ' + base[0] + '/' + base[1] + ' »?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Multiplica el numerador y el denominador por ' + k + ' para obtener ' + eq + ' (¡nunca sumes el mismo número al numerador y al denominador!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Completa la fracción equivalente: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', ¿qué número debe ir en □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'está formado por ' + n + '/' + d + ' amplificada por ' + k2 + ' veces: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 es mayor', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 es mayor', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 es mayor', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 es mayor', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Compara amplificando « ' + pack[0] + ' » y « ' + pack[1] + ' », ¿cuál es mayor?',
        pack[2], [pack[2] === pack[0] + ' es mayor' ? pack[1] + ' es mayor' : pack[0] + ' es mayor', 'Son iguales', 'No se pueden comparar'],
        'Compara reduciendo a común denominador: ' + pack[3] + ', por lo tanto ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Convierte el número mixto « ' + w + ' y ' + (base[0] * k) + '/' + (base[1] * k) + ' » a su fracción irreducible:',
        w + ' y ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' y ' + base[0] + '/' + base[1], w + ' y ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' y ' + base[0] + '/' + base[1]],
        'Al simplificar, divide solo el numerador y el denominador de la fracción entre ' + k + '; la parte entera ' + w + ' no cambia y se obtiene ' + w + ' y ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Escribe « ' + (base[0] * k) + '/' + (base[1] * k) + ' » simplificada a fracción irreducible:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'El MCD del numerador y el denominador es ' + k + '; divide ambos entre ' + k + ' para obtener ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'En la clase 4.º A hay ' + tot + ' alumnos en total, de los cuales ' + part + ' llevan gafas. ¿Qué fracción de la clase lleva gafas? (Simplifica a fracción irreducible)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' simplificada a fracción irreducible es ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Si al numerador y al denominador de la fracción propia «2/3» 【se les suma 2 a ambos】, convirtiéndose en «4/5», ¿cómo cambia el valor de la fracción?',
        'Se hace más grande', ['No cambia', 'Se hace más pequeño', 'Se convierte en el doble del original'],
        '¡Para amplificar solo se puede «multiplicar» ambos, no «sumar»! 2/3 = 10/15 y 4/5 = 12/15; sumar un número positivo a ambos hace que la fracción propia sea mayor.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Si al numerador de la fracción « ' + n + '/' + d + ' » se le suma ' + addN + ', para que el valor de la fracción no cambie, ¿cuánto se debe 【sumar】 al denominador?',
        String(addD), [String(addN), String(d * k), String(k)],
        'El numerador pasa de ' + n + ' a ' + (n + addN) + ' (se multiplicó por ' + k + ' ), así que el denominador también debe multiplicarse por ' + k + ' a ' + (d * k) + ', es decir, sumarle ' + (d * k) + ' − ' + d + ' = ' + addD + ' (¡no sumes lo mismo: ' + addN + '!)。',
        { mode: 'fill', trap: 'Hallar cuánto sumar al denominador al sumar al numerador (convertir primero a múltiplo)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minutos', '1 hora', '3/4', '45/60', '9/20', '4/5'],
        ['40 minutos', '1 hora', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' » respecto a « ' + pack[1] + ' »: ¿qué fracción es? (Simplifica a fracción irreducible)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Convierte primero a la misma unidad y luego simplifica: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Conversión de unidades y simplificación de fracciones' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, '¿Cuál de las siguientes fracciones está entre « ' + pack[0] + ' » y « ' + pack[1] + ' »?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Amplificando ambos extremos al mismo denominador se ve enseguida que la fracción intermedia es ' + pack[2] + '。',
        { mode: 'mc', trap: 'Hallar una fracción entre dos fracciones amplificando' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Ordena «2/3, 5/8, 7/12» de 【mayor a menor】 (solo puntúa si todo es correcto):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Reduce a denominador común 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, por tanto 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Ordenar tres fracciones de distinto denominador (común denominador)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Observa la figura: ¿qué fracción del total representa la parte 【en blanco (sin colorear)】? (Simplifica a fracción irreducible; ¡fíjate en que pregunta por la parte en blanco!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Hay ' + (pack[0] - pack[1]) + ' partes en blanco, que representan ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (¡no respondas por error la parte coloreada ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Pregunta inversa sobre la parte en blanco sin colorear' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Convierte la fracción impropia « ' + (base[0] * k) + '/' + (base[1] * k) + ' » simplificada a fracción irreducible y convertida a número mixto:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 1/' + base[1]],
        'Divide primero ambos entre ' + k + ' para obtener ' + base[0] + '/' + base[1] + ', y al convertir a número mixto se obtiene ' + base[2] + '。',
        { mode: 'fill', trap: 'Olvidar convertir la fracción impropia a número mixto o simplificar' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Problema de ingenio) Una fracción simplificada a su forma irreducible es « ' + base[0] + '/' + base[1] + ' », y la suma de su numerador y denominador originales es ' + sum + '. ¿Cuál era la fracción original?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'La suma del numerador y el denominador de la fracción irreducible es ' + (base[0] + base[1]) + '; factor de amplificación = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; fracción original = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Recuperar la fracción original según la suma proporcional' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema con planteamiento) Con una pizza del mismo tamaño cada uno, ' + p[0] + ' comió 3/4 de pizza, ' + p[1] + ' comió 9/12 de pizza y Hugo comió 5/6 de pizza. ¿Quién comió más? ¿Qué dos personas comieron lo mismo?',
        'Hugo comió más; ' + p[0] + ' y ' + p[1] + ' comieron lo mismo',
        [p[1] + ' comió más; ' + p[0] + ' y Hugo comieron lo mismo', p[0] + ' comió más; los tres comieron distinto', 'Los tres comieron lo mismo'],
        'Reduce a denominador 12: 3/4 = 9/12 (por tanto, ' + p[0] + ' y ' + p[1] + ' comieron lo mismo), mientras que 5/6 = 10/12 es la mayor, ¡así que Hugo comió más!',
        { mode: 'mc', trap: 'Identificar fracciones equivalentes y comparar tres cantidades' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Calcula: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (simplifica a fracción irreducible)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Suma de igual denominador: el denominador no cambia y se suman los numeradores: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Calcula: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (simplifica a fracción irreducible)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Calcula: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Convierte 1 en ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (responde con un número mixto irreducible)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Sumando los numeradores se obtiene ' + (a + b) + '/' + d + ', que en número mixto irreducible es ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' y ' + a + '/' + d + ' + ' + w2 + ' y ' + b + '/' + d + ' = (simplifica a fracción irreducible)',
        ans, [(w1 + w2) + ' y ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Enteros con enteros y fracciones con fracciones: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' y ' + a + '/' + d + ' + ' + w2 + ' y ' + b + '/' + d + ' = (responde con un número mixto irreducible)',
        ans, [(w1 + w2) + ' y ' + (a + b) + '/' + d, (w1 + w2) + ' y ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'La parte entera da ' + (w1 + w2) + ' y la fracción da ' + (a + b) + '/' + d + ' (¡si llega a 1, lleva una unidad!); ordenando y simplificando se obtiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Calcula: ' + w1 + ' y ' + a + '/' + d + ' − ' + w2 + ' y ' + b + '/' + d + ' = (simplifica a fracción irreducible)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Restando los enteros se obtiene ' + (w1 - w2) + ' y restando los numeradores se obtiene ' + (a - b) + '/' + d + '; al simplificar se obtiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' y ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Calcula: ' + w1 + ' − ' + w2 + ' y ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' y ' + r + '/' + d, (w1 - w2) + ' y ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' y ' + r + '/' + d],
        'Descompón ' + w1 + ' se descompone en ' + (w1 - 1) + ' y ' + d + '/' + d + ', y luego resta ' + w2 + ' y ' + r + '/' + d + ' = ' + ans + ' (¡no olvides restar 1 al pedir prestado!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (responde con un número mixto irreducible)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (simplifica a fracción irreducible)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Calcula de izquierda a derecha: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'La cuerda roja mide ' + w1 + ' y ' + a + '/' + d + ' m y una cuerda azul mide ' + w2 + ' y ' + b + '/' + d + ' m. ¿Cuánto miden las dos cuerdas juntas en metros? (Simplifica a fracción irreducible)',
        ans + ' m', [(w1 + w2) + ' 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'En la botella hay ' + w + ' y ' + r + '/' + d + ' L de zumo de naranja; tras beber ' + drink + '/' + d + ' L, ¿cuántos litros de zumo quedan?',
        w + ' y ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' y ' + (r - drink) + '/' + d + ' L', w + ' y ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' y ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' y ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Calcula: ' + w1 + ' y ' + a + '/' + d + ' − ' + w2 + ' y ' + b + '/' + d + ' = (¡cuidado si el numerador no alcanza y hay que pedir 1 unidad prestada!)',
        ans, [(w1 - w2) + ' y ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'El numerador ' + a + ' ＜ ' + b + ', así que hay que pedir 1 unidad prestada: ' + w1 + ' y ' + a + '/' + d + ' = ' + (w1 - 1) + ' y ' + (a + d) + '/' + d + ', menos ' + w2 + ' y ' + b + '/' + d + ' para obtener ' + ans + ' (¡no inviertas la resta usando ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Invertir por error la resta de numeradores al pedir prestado en números mixtos' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcula: ' + wTot + ' − (' + wSub + ' y ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Calcula primero lo del paréntesis = ' + wSub + ' y ' + (b + c) + '/' + d + ', y luego de ' + wTot + ' resta pidiendo 1 prestado y se obtiene ' + ans + '。',
        { mode: 'fill', trap: 'No cambiar el signo al quitar el paréntesis tras un signo menos' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (¡cuidado, no calcules primero ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'La suma y la resta se calculan de izquierda a derecha: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', y sumamos ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Calcular por error la suma de la derecha antes en sumas y restas del mismo nivel' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' tiene una mochila de ' + w1 + ' y ' + a + '/' + d + ' kg, que es «más pesada» que la de ' + p[1] + ' en 1 ' + b + '/' + d + ' kg. Para ' + p[1] + ', ¿cuántos kg pesa su mochila? (Simplifica a fracción irreducible)',
        ans + ' kilogramos', [H.mixedFrac(w1 * d + a + d + b, d) + ' kilogramos', H.mixedFrac(diffN + d, d) + ' kilogramos', (w1 - 1) + ' 1/4 kg'],
        p[0] + ' pesa más, por lo que ' + p[1] + ' pesa menos; se usa la resta: ' + w1 + ' y ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' kg (¡aunque diga «más pesada», no sumes por error!).',
        { mode: 'fill', trap: 'Comparación inversa: restar pidiendo prestado aunque diga «más pesada»' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Una cuerda de ' + orig + ' m de cinta; primero se cortan ' + u1 + '/' + d + ' m y luego se cortan ' + u2 + '/' + d + ' m. ¿Cuántos metros quedan? (Simplifica a fracción irreducible)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 2/3 m'],
        'En total se cortaron 10/6 = 1 2/3 m; quedan ' + orig + ' - 1 2/3 = ' + ans + ' metros.',
        { mode: 'fill', trap: 'Restar dos fracciones seguidas pidiendo prestado y simplificar' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Cálculo rápido: ' + w1 + ' y ' + a + '/' + d + ' − ' + w2 + ' y ' + b + '/' + d + ' + ' + w3 + ' y ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Reordena con su signo para completar enteros: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Reordenar con signo para completar enteros y restar pidiendo prestado' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Problema con planteamiento) La capacidad de un cubo vacío es de ' + cap + ' L. Mamá vierte primero ' + w1 + ' y ' + a + '/' + d + ' L de agua y luego ' + w2 + ' y ' + b + '/' + d + ' L de agua. ¿Cuántos litros más faltan para llenarlo justo hasta arriba? (Plantea con paréntesis y simplifica a fracción irreducible)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Operación: ' + cap + ' − (' + w1 + ' y ' + a + '/' + d + ' + ' + w2 + ' y ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Suma con paréntesis, resta pidiendo prestado y simplificación' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Problema con planteamiento) Se atan juntas una cuerda de cáñamo de ' + w1 + ' y ' + a + '/' + d + ' m y otra de ' + w2 + ' y ' + b + '/' + d + ' m; en el nudo se usan ' + knot + '/' + d + ' m. ¿Cuál es la longitud total en metros de la cuerda atada? (Simplifica a fracción irreducible)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Operación: ' + w1 + ' y ' + a + '/' + d + ' + ' + w2 + ' y ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (¡recuerda restar la longitud usada en el nudo!).',
        { mode: 'word', trap: 'Unir con nudo requiere restar la longitud consumida' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['cero', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'siete', '八', 'nueve'];
      var wRead = w >= 10 ? ('D ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' punto ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' punto ' + ch[d1] + ' D ' + ch[d2];
      return H.mkQ(1, 'El número decimal « ' + w + '.' + d1 + d2 + ' »?',
        ans, [bad1, wRead + ' punto cero ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' punto ' + wRead],
        'Las cifras después del punto decimal se leen una por una (no como un número entero): se lee « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'En el número decimal « ' + a + '.' + b + c + ' », ¿qué cifra ocupa el lugar de las décimas?',
        String(b), [String(c), String(a), '0'],
        'La 1.ª cifra a la derecha del punto decimal son las décimas, por lo tanto es el ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'En el número decimal « ' + a + '.' + b + c + ' », la cifra « ' + c + ' » ¿qué valor representa?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' está en las centésimas (2.ª cifra después del punto decimal) y representa ' + c + ' unidades de 0.01, es decir, 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'está formado por ' + t + ' decenas, ' + u + ' unidades, ' + d1 + ' unidades de 0.1 y ' + d2 + ' unidades de 0.01, ¿qué número forman?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Escríbelo alineado según el valor posicional: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, '¿Cuál de los siguientes números decimales es igual a « ' + w + '.' + d1 + ' »?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Añadir o quitar «0» al final de un número decimal no cambia su valor (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); ¡pero insertar un 0 en medio sí cambia su valor!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Escribe el número decimal « ' + w + '.' + d1 + ' 00» en su forma decimal más simple:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Al quitar los 0 innecesarios al final del decimal, se obtiene ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Escribe el número decimal « ' + pack[0] + ' » en forma de fracción irreducible:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' se escribe como fracción y al simplificarla hasta ser irreducible da ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Escribe « ' + dollars + ' dólar(es) y ' + cents + ' centavos» expresado como decimal en dólares (con dos decimales):',
        ans + ' €', [dollars + '.' + cents + ' €', (dollars + cents / 10).toFixed(2) + ' €', (dollars * 10 + cents / 10).toFixed(2) + ' €'],
        '1 dólar = 100 centavos, ' + cents + ' centavos = ' + (cents / 100).toFixed(2) + ' dólares, por lo tanto en total son ' + ans + ' $.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Escribe « ' + m + ' metros ' + cm + ' cm» expresado como decimal en metros:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' centímetros = ' + (cm / 100) + ' m, en total son ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Compara « ' + x + ' » y « ' + y + ' », ¿cuál número decimal es mayor?',
        x + ' es mayor', [y + ' es mayor', 'Ambos son iguales', 'No se pueden comparar'],
        'Compara primero las décimas: ' + x + ' = ' + x + ' 0; en las décimas, ' + a + ' ＞ ' + b + ', por lo tanto ' + x + ' es mayor (¡no pienses que tener más cifras significa ser mayor!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'El número decimal « ' + w + '.' + d1 + d2 + ' » contiene cuántas unidades de 0.01 en total?',
        cnt + ' manzanas', [d2 + ' manzanas', (d1 * 10 + d2) + ' manzanas', (cnt * 10) + ' manzanas'],
        '1 = 100 unidades de 0.01, 0.1 = 10 unidades de 0.01, así que en total hay ' + cnt + ' unidades de 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Un número está formado por ' + w + ' unidades y ' + c + ' unidades de 0.01, ¿cómo se escribe como número decimal?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Si no hay cifra en las décimas, se debe poner un 0 para ocupar el lugar: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, '¿En cuál de los siguientes números decimales «cambia» su valor si se quitan todos los «0»?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' tiene el 0 en las décimas (en medio), y si se quita se convierte en ' + w + '.' + d + ', ¡su valor aumenta! En las otras tres opciones los 0 están al final.',
        { mode: 'mc', trap: 'No se pueden quitar los ceros intermedios, solo los ceros finales' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Escribe « ' + c + ', ' + a + ', ' + d + ', ' + b + ' » de menor a mayor (todas deben estar correctas):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Descompón ' + c + ' añadiendo un cero se ve como ' + c + ' 0; comparando cifra por cifra se obtiene ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Creer erróneamente que un decimal de 1 cifra es menor que uno de 2 cifras' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'En la final de los 100 m planos, ' + p[0] + ' corrió en ' + t2 + ' segundos, ' + p[1] + ' corrió en ' + t1 + ' segundos, ' + p[2] + ' corrió en ' + t3 + ' segundos. ¿Quién ganó el primer lugar?',
        p[1], [p[0], p[2], p[0] + ' y ' + p[1] + ' Empate en el primer lugar'],
        '¡En una carrera, menos tiempo es más rápido! 13.85 ＜ 13.90 ＜ 14.02, por lo tanto ' + p[1] + ' ganó el primer lugar (¡no elijas el número más grande por error!).',
        { mode: 'mc', trap: 'En carreras, menor tiempo significa mayor rapidez' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Entre «0.5» y «0.6» (sin incluir 0.5 ni 0.6), ¿cuántos «números decimales de dos cifras» hay en total?',
        '9 números', ['0', '10 números', 'Infinitos'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58 y 0.59: exactamente 9 decimales de dos cifras (si no se limitan las cifras decimales, habría infinitos).',
        { mode: 'mc', trap: 'Cantidad de decimales de dos cifras (9, no responder 0 ni 10 por error)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Escribe « ' + m + ' metros ' + cm + ' cm» escrito como número decimal en metros, ¿cuál es la respuesta correcta?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' centímetros = ' + cm + '/100 m = 0.0 ' + cm + ' m; hay que poner un 0 en las décimas y se obtiene ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m son ' + m + ' metros ' + (cm * 10) + ' centímetros!).',
        { mode: 'mc', trap: 'Olvidar el 0 de las décimas al pasar centímetros de una cifra a metros' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'En el número decimal « ' + d + '.0' + d + ' », el « ' + d + ' » de las unidades equivale a cuántas veces el « ' + d + ' » de las centésimas?',
        '100 veces', ['10 veces', '1000 veces', '1 vez'],
        'Las unidades representan ' + d + ', y las centésimas representan 0.0 ' + d + ', separados por dos posiciones (10 × 10), ¡así que equivale a 100 veces!',
        { mode: 'mc', trap: 'Dos posiciones de diferencia equivalen a 100 veces, no a 10 veces' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Problema de ingenio) Usando las tarjetas de cifras «0, 3, 5, 8» y el punto decimal una sola vez cada uno, forma el «menor número decimal de dos cifras mayor que 3». ¿Cuál es ese número?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Debe ser un «decimal de dos cifras» (exactamente dos cifras después del punto decimal) y usar las cuatro tarjetas, así que la parte entera tiene dos cifras. Para que sea mayor que 3 y lo menor posible, la parte entera es el menor número de dos cifras, 30, y la parte decimal es 58, dando 30.58 (¡3.058 tiene tres cifras decimales y no cumple!).',
        { mode: 'mc', trap: 'Limitado a dos cifras decimales usando las 4 tarjetas' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Problema) En una competencia de salto de longitud sin impulso, ' + p[0] + ' saltó 1.65 m, ' + p[1] + ' saltó 1.7 m, ' + p[2] + ' saltó 1 m 68 cm. Ordena de mayor a menor el 1.º, 2.º y 3.º lugar (solo se puntúa si todo es correcto):',
        p[1] + ' (1.º), ' + p[2] + ' (2.º), ' + p[0] + ' (3.º)',
        [p[2] + ' (1.º), ' + p[0] + ' (2.º), ' + p[1] + ' (3.º)', p[0] + ' (1.º), ' + p[2] + ' (2.º), ' + p[1] + ' (3.º)', p[1] + ' (1.º), ' + p[0] + ' (2.º), ' + p[2] + ' (3.º)'],
        'Convierte todo a metros: ' + p[1] + ' 1.70 m ＞ ' + p[2] + ' 1.68 m ＞ ' + p[0] + ' 1.65 m (¡cuanto mayor es la distancia del salto, mejor es el puesto!).',
        { mode: 'mc', trap: 'Unificar unidades y añadir cero a un decimal de 1 cifra para comparar' });
    }
  ];

  // =========================================================================
  // 10. MATH-P4-10-DEC2：小數（二）：小數加減直式（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-10-DEC2'] = [
    function () { // T01 一位小數加法（進位）
      var a = H.ri(24, 68) / 10, b = H.ri(17, 49) / 10;
      if (Math.round((a + b) * 10) % 10 === 0) b = H.rd(b + 0.3, 1);
      var ans = H.rd(a + b, 1);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Suma alineando los puntos decimales: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Alinea los puntos decimales y suma cifra por cifra; si hay 0 al final se pueden simplificar, y se obtiene ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Alinea los puntos decimales; si no alcanza en las décimas, pide 1 a las unidades: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Alinea los puntos decimales y resta prestando, se obtiene ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' = (¡cuidado con alinear los puntos decimales, no el final!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Descompón ' + a + ' se escribe como ' + a.toFixed(2) + ' alineando los puntos decimales para sumar: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'En un número entero, el punto decimal está a la derecha de las unidades (' + a + '.00); al alinear y sumar se obtiene ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' compró, por ' + p1.toFixed(1) + ' dólares, ' + i1 + ' y, por ' + p2.toFixed(1) + ' dólares, ' + i2 + ', ¿cuántos dólares debe pagar en total?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' $.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Alto ' + h1.toFixed(2) + ' m, ' + p[1] + ' Alto ' + h2.toFixed(2) + ' metros. ' + p[0] + ' frente a ' + p[1] + ': ¿cuántos metros más de altura tiene?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' metros.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Primero agrupa ' + a + ' + ' + c + ' para formar 10, y luego suma ' + b + ' para obtener ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcula: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (quita los 0 innecesarios del final)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + '; al quitar el 0 del final se obtiene ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Restar dos números seguidos = restar la suma de ambos números: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, '¿Qué número entero se acerca más a « ' + a + ' + ' + b + ' »?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', la suma es aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b.toFixed(2) + ' = (¡recuerda añadir .00 y prestar varias veces!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Se debe escribir ' + a + ' completado como ' + a + '.00 antes de restar: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (error muy común: ¡bajar directamente la parte decimal sin pedir prestado!).',
        { mode: 'fill', trap: 'Olvidar añadir .00 y prestar al restar un decimal a un entero' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcula: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (¡recuerda añadir un 0 en las centésimas del minuendo primero!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Descompón ' + a.toFixed(1) + ' se escribe como ' + a.toFixed(2) + ' y luego se resta pidiendo prestado: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Olvidar añadir el 0 en las centésimas al restar 2 cifras decimales a 1 cifra' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Hay ' + a.toFixed(1) + ' dólares, más que ' + p[1] + ' tiene "menos" en ' + diff.toFixed(2) + ' $. ' + p[1] + ', ¿cuántos dólares tiene?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' frente a ' + p[1] + ' menos, es decir, ' + p[1] + ' tiene más, así que usamos la suma: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' dólares (¡al ver «menos», no restes por error!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "menos" y sumar' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Una botella de jugo tenía ' + L + ' L, y mamá añadió ' + ml + ' mL más. ¿Cuántos «litros» de jugo hay ahora en la botella?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Primero unifica las unidades: ' + ml + ' mL = ' + (ml / 1000) + ' L; en total son ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Sumar litros y mililitros directamente sin convertir las unidades' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Calcula: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Calcula primero el paréntesis: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; luego calcula ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'No cambiar el signo al quitar paréntesis y prestar en enteros' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Cuando Sofía calculaba « ' + a + ' + ' + b + ' », leyó por error en ' + b + ' se le corrió el punto decimal un lugar a la derecha por descuido, tratándolo como ' + (b * 10).toFixed(1) + ' al sumar. ¿En cuánto es mayor la respuesta errónea que la respuesta correcta?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Respuesta errónea = ' + wrong + ', respuesta correcta = ' + right + '; es mayor por ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Calcular la diferencia por leer mal el punto decimal' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema con operación) ' + name + ' compró en la librería un libro de cuentos de ' + p1.toFixed(1) + ' dólares y un estuche de ' + p2.toFixed(1) + ' dólares, y al pagar usó un vale de 10 dólares (se descuentan 10 dólares del total). Pagó con un billete de 100 dólares, ¿cuánto cambio debe recibir? (Debe plantear la operación usando paréntesis)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Operación: 100 − (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' $.',
        { mode: 'word', trap: 'Descuento con vale y cálculo del cambio con paréntesis' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Problema de planteamiento) Un bidón de aceite de cacahuete junto con el envase pesa en total ' + full.toFixed(2) + ' kg; después de usar «la mitad» del aceite, junto con el envase pesa en total ' + half.toFixed(2) + ' kg. ¿Cuántos kilogramos de aceite de cacahuete había originalmente en el bidón? ¿Cuánto pesa el bidón vacío?',
        'Aceite de cacahuete: ' + H.fmt(oil, 1) + ' kg, bidón vacío: ' + empty.toFixed(2) + ' kilogramos',
        ['Aceite de cacahuete: ' + H.fmt(oil / 2, 1) + ' kg, bidón vacío: ' + empty.toFixed(2) + ' kilogramos',
         'Aceite de cacahuete: ' + H.fmt(oil, 1) + ' kg, bidón vacío: ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kilogramos',
         'Aceite de cacahuete: ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, bidón vacío: ' + empty.toFixed(2) + ' kilogramos'],
        'Peso de la mitad del aceite = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg; peso total del aceite = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg; bidón vacío = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg. Para',
        { mode: 'word', trap: 'Peso con bidón menos mitad del aceite (el bidón no se resta)' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Observa la figura y calcula el perímetro de este rectángulo:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Perímetro del rectángulo = (largo + ancho) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Observa la figura y calcula el perímetro de este cuadrado:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Perímetro del cuadrado = lado × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'El perímetro de un pañuelo cuadrado es de ' + p + ' cm, ¿cuántos centímetros mide su lado?',
        s + ' centímetros', [(p / 2) + ' centímetros', (p - 4) + ' centímetros', (s * s) + ' centímetros'],
        'Lado del cuadrado = perímetro ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'El perímetro de un marco rectangular es de ' + p + ' cm y su largo es de ' + L + ' cm, ¿cuánto mide su ancho en cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Largo + ancho = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; ancho = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (¡no olvides dividir entre 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Observa el polígono en forma de L de la figura (todos sus ángulos son rectos). Usa el método de traslación de lados para hallar su perímetro:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Al trasladar hacia fuera los lados cortos horizontal y vertical de la esquina entrante, se completa un rectángulo de largo ' + L + ' cm de largo y ' + W + ' cm! Perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Una pista de baloncesto rectangular tiene de largo ' + L + ' m y de ancho ' + W + ' m. Mateo corrió alrededor del borde de la pista ' + laps + ' vueltas, ¿cuántos metros corrió en total?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Perímetro de 1 vuelta = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' vueltas = ' + p + ' × ' + laps + ' = ' + tot + ' metros.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Un rectángulo mide de ancho ' + W + ' cm y su largo es el doble del ancho. ¿Cuál es su perímetro en centímetros?',
        p + ' centímetros', [(L + W) + ' centímetros', (W * 4) + ' centímetros', (L * W) + ' centímetros'],
        'Largo = ' + W + ' × 2 = ' + L + ' cm; perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Los cuatro lados de un cuadrilátero irregular miden respectivamente ' + a + ' cm, ' + b + ' cm, ' + c + ' cm y ' + d + ' cm, ¿cuál es su perímetro en cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Suma las longitudes de los cuatro lados exteriores: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'pentágono regular' : (sides === 6 ? 'hexágono regular' : 'octógono regular');
      return H.mkQ(1, 'Un ' + sName + ' tiene cada lado de ' + len + ' cm, ¿cuál es su perímetro en cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Hay ' + sides + ' lados iguales, perímetro = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Respecto al concepto de «perímetro», ¿cuál de las siguientes afirmaciones es «correcta»?',
        'El perímetro es la longitud total del contorno exterior de una figura plana cerrada y se mide en unidades de longitud (como cm, m)',
        ['El perímetro es el tamaño de la superficie interior de una figura y se mide en cm²', 'Un rectángulo con mayor perímetro siempre tiene también mayor área', 'Las líneas divisorias del interior de una figura también se suman al perímetro'],
        'El perímetro solo calcula la longitud total del «contorno exterior» de la figura; su unidad es cm o m (no cm²), y no se deben incluir líneas interiores.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Un escritorio rectangular tiene de ancho ' + W + ' cm, y el largo mide ' + d + ' cm más que el ancho. ¿Cuál es el perímetro de la superficie del escritorio en cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Largo = ' + W + ' + ' + d + ' = ' + L + ' cm; perímetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Se colocan juntos uno al lado del otro dos cuadrados de lado ' + s + ' cm cada uno para formar un rectángulo grande. ¿Cuál es el perímetro de este rectángulo grande en cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'El nuevo rectángulo tiene de largo ' + (2 * s) + ' cm de largo y ' + s + ' cm; perímetro = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (¡los 2 lados donde se unen quedan en el interior y no cuentan para el perímetro!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Observa el polígono en forma de «U» de la figura (todos sus ángulos son rectos) y halla su perímetro: (¡Cuidado con los dos lados verticales entrantes de la parte superior!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Perímetro del rectángulo exterior = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; al subir el fondo horizontal superior para nivelarlo, aún quedan 2 lados entrantes (izquierdo y derecho) de profundidad ' + nd + ' cm, por lo que el perímetro total = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Olvidar sumar los dos lados entrantes en una figura en U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Un floricultor cerca un jardín rectangular junto a un muro largo, con un largo de ' + L + ' m y de ancho ' + W + ' m (el lado junto al muro no necesita malla). ¿Cuántos metros de malla necesita como mínimo?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Colocando el lado más largo (' + L + ' m) junto al muro se ahorra más malla: como mínimo hay que cercar 1 largo + 2 anchos = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m más corto.',
        { mode: 'fill', trap: 'Cercado junto a un muro: solo 3 lados (el largo contra el muro)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Se deshace un alambre que rodeaba exactamente un rectángulo de largo ' + L + ' cm de largo y ' + W + ' cm, y se vuelve a doblar para formar un cuadrado. ¿Cuánto mide el lado de este cuadrado en cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'La longitud total del alambre (perímetro) no cambia = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; lado del cuadrado = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'El perímetro no cambia al reformar la figura' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'De una hoja cuadrada de lado ' + big + ' cm se recorta en una esquina un cuadrado pequeño de lado ' + cut + ' cm. ¿Cuál es el «perímetro» de la hoja en forma de L restante en cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Al recortar un cuadrado pequeño en la esquina, los dos lados nuevos del hueco miden lo mismo que los dos lados exteriores recortados; al trasladarlos, el perímetro no cambia y sigue siendo ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Creer erróneamente que el perímetro disminuye al cortar una esquina' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Un tablón de anuncios rectangular mide de largo ' + L_m + ' m y de ancho ' + W_cm + ' cm. Se quiere pegar una cenefa alrededor del borde, ¿cuántos «centímetros» de cenefa se necesitan en total?',
        p + ' centímetros', [Math.round(2 * (L_m + W_cm)) + ' centímetros', (L_cm + W_cm) + ' centímetros', (p / 100) + ' centímetros'],
        L_m + ' metros = ' + L_cm + ' cm; perímetro = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' centímetros.',
        { mode: 'fill', trap: 'Calcular el perímetro sin convertir metros a centímetros' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Se tiene una hoja rectangular de largo ' + L + ' cm de largo y ' + W + ' cm, y se corta en dos por la línea media paralela al «ancho», formando dos rectángulos pequeños. ¿En cuántos cm aumenta la suma de los perímetros de estos dos rectángulos respecto al original?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Un corte añade 2 nuevos lados de corte de ' + W + ' cm, por lo que el perímetro total aumenta en ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Al cortar se suman dos nuevos lados de corte' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Problema con planteamiento) De una cartulina rectangular de largo ' + L + ' cm de largo y ' + W + ' cm, se recorta el cuadrado más grande posible. Halla el perímetro del rectángulo pequeño restante en cm.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Lado del cuadrado máximo = ' + W + ' cm; los lados del rectángulo restante son ' + W + ' cm y (' + L + ' − ' + W + ') = ' + remW + ' cm; perímetro = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'El perímetro restante no es perímetro grande menos pequeño' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Problema de ingenio) Con 3 rectángulos pequeños idénticos (de largo ' + L + ' cm de largo y ' + w + ' cm) colocados uno al lado del otro se forma un cuadrado grande. ¿Cuál es la diferencia en cm entre el perímetro de cada rectángulo pequeño y el del cuadrado grande?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Lado del cuadrado grande = ' + L + ' cm; perímetro = ' + L + ' × 4 = ' + bigP + ' cm; perímetro del rectángulo pequeño = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; diferencia = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Relación largo-ancho y comparación de perímetros al unir figuras' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Observa la figura y calcula el área de este rectángulo:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Área del rectángulo = largo × ancho = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Observa la figura y calcula el área de este cuadrado:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Área del cuadrado = lado × lado = ' + s + ' × ' + s + ' = ' + area + ' cm² (¡no multipliques por 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['el área del suelo de un aula', 'metros cuadrados (m²)', 'centímetros cuadrados (cm²)', 'Metros (m)', 'Centímetros (cm)'],
        ['el área de una tarjeta de transporte', 'centímetros cuadrados (cm²)', 'metros cuadrados (m²)', 'Centímetros (cm)', 'Metros (m)'],
        ['el área de una pista de baloncesto', 'metros cuadrados (m²)', 'centímetros cuadrados (cm²)', 'Metros (m)', 'Kilómetros (km)'],
        ['el área de la portada de un cuaderno de matemáticas', 'centímetros cuadrados (cm²)', 'metros cuadrados (m²)', 'Centímetros (cm)', 'Milímetros (mm)']
      ]);
      return H.mkQ(1, 'Para medir « ' + pack[0] + ' », ¿qué unidad es la más adecuada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para superficies grandes como aulas o pistas se usa el metro cuadrado (m²); para tarjetas o portadas de libros, el centímetro cuadrado (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'El área de un póster rectangular es de ' + area + ' cm² y su largo es de ' + L + ' cm, ¿cuánto mide su ancho en cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Ancho = área ÷ largo = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'El área de una baldosa cuadrada es de ' + area + ' centímetros cuadrados. ¿Cuántos centímetros mide su lado?',
        s + ' centímetros', [(area / 4) + ' centímetros', (area / 2) + ' centímetros', (s + 1) + ' centímetros'],
        'Como ' + s + ' × ' + s + ' = ' + area + ', por lo que el lado mide ' + s + ' cm (¡no dividas el área entre 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Un aula de informática rectangular mide de largo ' + L + ' m y de ancho ' + W + ' m. ¿Cuál es el área de su suelo en metros cuadrados?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Área = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'En una hoja cuadriculada donde cada cuadro tiene un área de 1 cm², una figura ocupa ' + cnt + ' cuadros completos y 4 medios cuadros. ¿Cuál es el área de esta figura en cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 medios cuadros forman 2 cuadros completos; área total = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Un rectángulo mide de ancho ' + W + ' cm y su largo es el triple del ancho. ¿Cuál es su área en cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Largo = ' + W + ' × 3 = ' + L + ' cm; área = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Se unen sin solaparse 2 pegatinas rectangulares de largo ' + L + ' cm de largo y ' + W + ' cm. ¿Cuál es el área total en cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Sin solapamiento, las áreas se suman directamente: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Un salón mide de largo ' + L + ' m y de ancho ' + W + ' m, e instalar suelo de madera cuesta por metro cuadrado ' + rate + ' dólares. ¿Cuántos dólares debe pagar en total?',
        cost + ' €', [(2 * (L + W) * rate) + ' €', (area + rate) + ' €', (cost + rate) + ' €'],
        'Área = ' + L + ' × ' + W + ' = ' + area + ' m²; coste = ' + area + ' × ' + rate + ' = ' + cost + ' $.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Un cuadrado de 8 cm de lado y un rectángulo de 10 cm de largo y 6 cm de ancho tienen el mismo perímetro (ambos 32 cm). ¿Cuál tiene mayor área? ¿En cuántos cm²?',
        'El cuadrado es mayor, por 4 cm²', ['El rectángulo es mayor, por 4 cm²', 'Ambos tienen la misma área', 'El cuadrado es mayor, por 8 cm²'],
        'Área del cuadrado = 8 × 8 = 64 cm²; área del rectángulo = 10 × 6 = 60 cm²; con igual perímetro, el cuadrado tiene mayor área (4 cm² más).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Si se amplía el lado de un cuadrado ' + k + ' veces su longitud original, ¿cuántas veces mayor será su área?',
        (k * k) + ' veces', [k + ' veces', (k * 4) + ' veces', (k * 2) + ' veces'],
        'Área nueva = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², es decir, ' + (k * k) + ' veces la original!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' metros cuadrados (' + m2 + ' m²) equivalen a cuántos centímetros cuadrados (cm²)? (¡Cuidado, el factor de conversión no es 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, por lo tanto 1 m² = 100 × 100 = 10,000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Confundir m² a cm² usando 100 en lugar de 10,000' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'El «perímetro» de un jardín cuadrado es de ' + p + ' m. ¿Cuál es su «área» en metros cuadrados?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Primero halla el lado a partir del perímetro = ' + p + ' ÷ 4 = ' + s + ' m; luego calcula el área = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Hallar el área del cuadrado a partir del perímetro' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'El perímetro de un rectángulo es de ' + p + ' cm y su largo es de ' + L + ' cm, ¿cuál es su área en cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Ancho = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; área = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Hallar el ancho desde el perímetro olvidando dividir entre 2 antes de calcular el área' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'El área de una cartulina cuadrada es de ' + area + ' centímetros cuadrados, ¿cuál es su «perímetro» en centímetros?',
        p + ' centímetros', [s + ' centímetros', (area / 2) + ' centímetros', (area) + ' centímetros'],
        'Primero, a partir de ' + s + ' × ' + s + ' = ' + area + ' halla el lado de ' + s + ' cm; perímetro = ' + s + ' × 4 = ' + p + ' centímetros.',
        { mode: 'fill', trap: 'Hallar el perímetro a partir del área' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Una mesa rectangular mide ' + L_m + ' m y de ancho ' + W_cm + ' centímetros, ¿cuál es el área del tablero en centímetros cuadrados?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' metros = ' + Math.round(L_m * 100) + ' centímetros; área = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Calcular el área sin unificar metros y centímetros' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'De un papel rectangular de ' + L + ' cm de largo y ' + W + ' cm se recorta el cuadrado más grande posible, ¿cuál es el área del papel restante en cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Lado del cuadrado máximo = ancho ' + W + ' cm; área restante = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Área restante tras recortar el cuadrado más grande' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Problema con operación) Una cocina rectangular mide ' + L_m + ' m y de ancho ' + W_m + ' m; se cubrirá todo el suelo con baldosas cuadradas de ' + tileCm + ' centímetros de lado. ¿Cuántas baldosas se necesitan en total?',
        tiles + ' galletas', [(L_m * W_m) + ' galletas', (tiles / 100) + ' galletas', Math.round((L_m * W_m * 100) / tileCm) + ' galletas'],
        'Primero unifica las unidades: largo ' + (L_m * 100) + ' cm caben ' + ((L_m * 100) / tileCm) + ' baldosas, ancho ' + (W_m * 100) + ' cm caben ' + ((W_m * 100) / tileCm) + ' baldosas; en total se necesitan ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' galletas.',
        { mode: 'word', trap: 'Conversión de unidades al embaldosar (1 m² = 10,000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Desafío) Un floricultor tiene una valla de ' + len + ' metros de largo y quiere cercar un parterre rectangular (incluido el cuadrado) cuyos lados midan un número entero de metros. ¿Cuál puede ser el área máxima de este parterre en metros cuadrados?',
        maxA + ' metros cuadrados', [(len * len) + ' metros cuadrados', ((s + 1) * (s - 1)) + ' metros cuadrados', ((s + 2) * (s - 2)) + ' metros cuadrados'],
        'El perímetro fijo es de ' + len + ' m, largo + ancho = ' + (len / 2) + ' m; cuanto más cercanos son dos números, mayor es su producto; cuando largo = ancho = ' + s + ' m (cuadrado), el área es máxima: ' + s + ' × ' + s + ' = ' + maxA + ' metros cuadrados!',
        { mode: 'word', trap: 'A igual perímetro, el cuadrado tiene el área máxima' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P4 Topics 13–18（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 13: MATH-P4-13-AREA2     面積（二）：分割法與填補法求多邊形面積
   - 14: MATH-P4-14-COMPASS8  八個主要方向（東北、東南、西北、西南與互逆方位）
   - 15: MATH-P4-15-RHOMBUS   四邊形（三）：菱形的特性與四邊形家族包含關係
   - 16: MATH-P4-16-DISSECT   圖形的分割與拼砌（平面圖形互變）
   - 17: MATH-P4-17-SYMMETRY  對稱圖形（軸對稱、對稱軸數量與平行四邊形防伏）
   - 18: MATH-P4-18-BAR2      棒形圖（二）：一格代表 10/50/100 與四捨五入歸納
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Observa el polígono en forma de L de la figura (todos sus ángulos son rectos) y halla su área:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Método de completar: rectángulo grande ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², menos el hueco superior derecho (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², se obtiene ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Observa la figura en forma de U de la imagen (todos sus ángulos son rectos) y halla su área:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Método de completar: rectángulo exterior ' + L + ' × ' + W + ' - hueco ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Un marco de madera rectangular tiene un largo exterior de ' + L + ' cm y un ancho exterior de ' + W + ' cm; en el centro tiene un hueco rectangular de ' + inL + ' cm de largo y ' + inW + ' cm para colocar una foto. ¿Cuál es el área de la parte de madera del marco en cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Área del marco = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Una señal en forma de «T» está formada sin solapamiento por una barra superior de ' + topL + ' cm de largo y ' + topW + ' cm de alto, y una columna inferior de ' + stemW + ' cm de largo y ' + stemH + ' cm de ancho. ¿Cuál es el área total en cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Método de descomposición: barra superior ' + (topL * topW) + ' + columna ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Una tarima escalonada está formada por un rectángulo inferior de ' + botL + ' m y de ancho ' + botH + ' m, más un cuadrado que sobresale en la parte superior de ' + topS + ' m de lado. ¿Cuál es el área total en metros cuadrados?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Método de descomposición: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Al juntar lado con lado (sin solapamiento) dos cuadrados de ' + s1 + ' cm y ' + s2 + ' cm de lado, ¿cuál es el área total en cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Área total = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Vista lateral de una escalera de tres peldaños; cada peldaño mide ' + w + ' cm de ancho y las alturas de los tres peldaños son, en orden, ' + h1 + ' cm, ' + (2 * h1) + ' cm y ' + (3 * h1) + ' cm. ¿Cuál es su área total en cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Cortar verticalmente en tres rectángulos y sumar: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'De una hoja cuadrada de lado ' + big + ' cm de lado, se recorta en cada una de las cuatro esquinas un cuadradito de ' + cut + ' cm de lado. ¿Cuál es el área de la cartulina en forma de cruz que queda en cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Método de completar: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Un parque rectangular de ' + L + ' m y de ancho ' + W + ' m tiene en el centro un estanque cuadrado de ' + pool + ' m de lado, y el resto está cubierto de césped. ¿Cuál es el área del césped en metros cuadrados?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Área del césped = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Un letrero simétrico en forma de «H» tiene un contorno exterior de ' + L + ' cm de largo y ' + W + ' cm, con un hueco rectangular centrado arriba y abajo de ' + nw + ' cm de ancho y ' + nd + ' cm de profundidad cada uno. ¿Cuál es el área del letrero en cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Método de completar: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Si calculamos el área del mismo polígono en forma de L usando el «método de descomposición» y el «método de completar», ¿qué método da un resultado mayor?',
        'Ambos métodos dan exactamente la misma área', ['El método de descomposición da un área mayor', 'El método de completar da un área mayor', 'Depende del tamaño de la figura'],
        'Ya sea descomponiendo y sumando o completando y restando, se mide el mismo polígono, así que el área final siempre es igual.', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Un símbolo de cruz simétrica está formado por 5 cuadrados de ' + s + ' cm de lado unidos sin solapamiento; ¿cuál es su área total en cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Área total = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Un terreno de césped rectangular de ' + L + ' m y de ancho ' + W + ' m tiene dos caminos cruzados (uno horizontal y otro vertical) de ' + rw + ' m de ancho en el centro. ¿Cuál es el área total del césped restante en metros cuadrados? (¡Cuidado con no restar dos veces el cruce!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Al trasladar los caminos a los bordes, el césped forma exactamente un rectángulo de largo (' + L + '−' + rw + ') m y ancho (' + W + '−' + rw + ') m: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (si restas directamente los dos caminos, restarás el cruce una vez de más).',
        { mode: 'fill', trap: 'No restar dos veces la intersección de caminos cruzados' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Un parque rectangular de ' + inL + ' m y de ancho ' + inW + ' m tiene alrededor de todo su perímetro exterior un sendero de grava de ancho uniforme de ' + d + ' m. ¿Cuál es el área de este sendero de grava en metros cuadrados?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Al añadir por fuera a izquierda, derecha, arriba y abajo ' + d + ' m: largo exterior = ' + inL + '+2×' + d + ' = ' + outL + ' m, ancho exterior = ' + inW + '+2×' + d + ' = ' + outW + ' m; sendero = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (no sumes solo 1 vez ' + d + '!)。',
        { mode: 'fill', trap: 'Al largo y ancho del camino exterior se les suma 2 veces el ancho' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Se colocan parcialmente superpuestas sobre una mesa dos cartulinas rectangulares cuyas áreas son ' + (L1 * W1) + ' cm² y ' + (L2 * W2) + ' cm², siendo el área de la parte superpuesta de ' + ov + ' cm². ¿Cuál es el área total de la mesa cubierta en cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Área cubierta = suma de ambas áreas - área superpuesta = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'El área cubierta solo resta 1 vez la superposición' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Siguiendo el caso anterior: las cartulinas A y B tienen áreas de ' + a1 + ' cm² y ' + a2 + ' cm², y el área de la parte superpuesta es de ' + ov + ' cm². ¿Cuál es el área combinada de las partes de una sola capa «no superpuestas» de ambas cartulinas en cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'A sin superponer = ' + a1 + '−' + ov + ', B sin superponer = ' + a2 + '−' + ov + ', total = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (para partes no superpuestas hay que restar 2 veces).',
        { mode: 'fill', trap: 'Para el área no superpuesta de una capa hay que restar 2 veces la superposición' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Una habitación en forma de L está formada por un rectángulo izquierdo (ancho ' + topW + ' m, alto ' + W + ' m) y un saliente derecho (largo ' + (L - topW) + ' m, alto y m). Sabiendo que el área total de toda la habitación es de ' + area + ' metros cuadrados, halla la altura derecha y:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Área izquierda = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; área derecha = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' metros.',
        { mode: 'fill', trap: 'Hallar el lado que falta a partir del área compuesta' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Una pared rectangular mide ' + wallL + ' m, alto ' + wallH + ' m; en la pared hay una puerta de ' + doorA + ' m² y una ventana de ' + winA + ' m² (la puerta y la ventana no se pintan). ¿Cuál es el área de la pared que hay que pintar en metros cuadrados?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Área a pintar = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Al área a pintar se le deben restar la puerta y la ventana' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Problema con operación) Observa el plano de una sala comunitaria en forma de L (unidades en metros). Se va a colocar suelo antideslizante en toda la sala, a un precio por metro cuadrado de ' + rate + ' dólares. ¿Cuántos dólares debe pagar en total?',
        cost + ' €', [(L * W * rate) + ' €', (2 * (L + W) * rate) + ' €', ((area + 10) * rate) + ' €'],
        'Área de la sala = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 metros cuadrados; coste total = 122 × ' + rate + ' = ' + cost + ' $.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Primero halla el área completando y luego multiplica por el precio unitario' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Problema con operación) En un terreno agrícola rectangular de 22 m de largo y 16 m de ancho se abrieron «2 caminos verticales» y «1 camino horizontal», cada uno de 2 m de ancho (dividiendo el terreno en 6 rectángulos pequeños). ¿Cuál es el área total del terreno restante en metros cuadrados?',
        ans + ' metros cuadrados', [((L - rw) * (W - rw)) + ' metros cuadrados', (L * W - 2 * rw * W - rw * L) + ' metros cuadrados', (L * W) + ' metros cuadrados'],
        'Método de traslación: largo menos 2 caminos verticales = 22 - 2 × 2 = 18 m; ancho menos 1 camino horizontal = 16 - 2 = 14 m; terreno restante = 18 × 14 = ' + ans + ' metros cuadrados!',
        { mode: 'word', trap: 'Método de traslación para varios caminos horizontales y verticales' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'norte', opp: 'sur' },
    { key: 'NE', name: 'noreste', opp: 'suroeste' },
    { key: 'E', name: 'este', opp: 'oeste' },
    { key: 'SE', name: 'sureste', opp: 'noroeste' },
    { key: 'S', name: 'sur', opp: 'norte' },
    { key: 'SW', name: 'suroeste', opp: 'noreste' },
    { key: 'W', name: 'oeste', opp: 'este' },
    { key: 'NW', name: 'noroeste', opp: 'sureste' }
  ];
  function genGridMap() {
    var ps = H.pickN(['colegio', 'biblioteca', 'polideportivo', 'parque', 'estación de metro', 'centro comercial', 'piscina', 'oficina de correos', 'cenador'], 9);
    var items = {
      NW: ps[0], N: ps[1], NE: ps[2],
      W: ps[3], C: ps[4], E: ps[5],
      SW: ps[6], S: ps[7], SE: ps[8]
    };
    return { items: items, svg: H.SVG4.compassGrid(items) };
  }

  B.P4['MATH-P4-14-COMPASS8'] = [
    function () { // T01 讀九宮格地圖：某地標在中心的哪一方（四偶方向，SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var place = m.items[d.key];
      return H.mkQ(1, 'Observa el mapa del barrio de la figura, « ' + place + '", respecto a "' + m.items.C + ' »?',
        d.name, [d.opp, 'norte', 'este'],
        'tomando como centro ' + m.items.C + ' como punto central mirando hacia ' + place + ', está en dirección ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Observa la imagen: ¿qué lugar está respecto a « ' + m.items.C + ' » — ¿qué lugar corresponde a [' + d.name + ']?',
        m.items[d.key], bads,
        'Si empieza el ' + m.items.C + ' hacia el ' + d.name + ' está precisamente ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '¿Cómo se llama en chino la dirección situada justo entre «Este» y «Sur»?',
        'sureste', ['Suroriental', 'suroeste', 'noreste'],
        'En chino, las cuatro direcciones intermedias ponen «primero este/oeste y luego norte/sur»: noreste, sureste, noroeste, suroeste (en inglés es al revés: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '¿Cuál es la dirección opuesta a « ' + d.name + ' », ¿cuál es su dirección completamente opuesta?',
        d.opp, [d.name, 'norte', 'oeste'],
        'El este se opone al oeste y el sur al norte; por lo tanto, ' + d.name + ' tiene como dirección opuesta el ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Entre las ocho direcciones principales, empezando desde « ' + DIR_MAP[idx].name + ' » y avanzando en sentido horario, ¿cuál es la siguiente dirección adyacente?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'En sentido horario: Norte → Noreste → Este → Sureste → Sur → Suroeste → Oeste → Noroeste; el siguiente es ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Observa la figura adjunta. Saliendo de « ' + m.items.C + ' » hacia « ' + m.items[d.key] + ' », ¿en qué dirección hay que ir?',
        d.name, [d.opp, 'noreste', 'suroeste'],
        'Si empieza el ' + m.items.C + ' hacia el ' + d.name + ' Seguir recto para llegar ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Por la mañana el sol sale por el este; si ' + H.pick(H.NAMES) + ' Si está de pie por la mañana dando la espalda al sol, ¿hacia qué dirección mira?',
        isRise ? 'oeste' : 'oeste', ['este', 'sur', 'norte'],
        'El sol sale por el este; dar la espalda al este significa mirar en la dirección opuesta: hacia el oeste.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['norte', 'tu derecha', 'este', 'oeste', 'sur', 'noreste'],
        ['norte', 'tu izquierda', 'oeste', 'este', 'sur', 'noroeste'],
        ['este', 'tu derecha', 'sur', 'norte', 'oeste', 'sureste'],
        ['sur', 'tu derecha', 'oeste', 'este', 'norte', 'suroeste']
      ]);
      return H.mkQ(1, 'Cuando miras hacia « ' + pack[0] + ' », ¿hacia dónde queda 【 ' + pack[1] + ' 】?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Imagina girar según «norte arriba, sur abajo, oeste a la izquierda, este a la derecha»: al mirar hacia el ' + pack[0] + ', ' + pack[1] + ' es el ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '¿Cuál es la dirección que está justo entre el «oeste» y el «norte»?',
        'noroeste', ['Oestenorte', 'noreste', 'suroeste'],
        'La dirección situada entre el oeste y el norte se llama noroeste.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.items.NW + '", respecto a "' + m.items.SW + ' »?',
        'norte', ['sur', 'noroeste', 'suroeste'],
        m.items.NW + ' y ' + m.items.SW + ' están en la misma columna vertical; ' + m.items.NW + ' está justo arriba, por lo tanto está al norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.items.NE + '", respecto a "' + m.items.NW + ' »?',
        'este', ['oeste', 'noreste', 'noroeste'],
        m.items.NE + ' y ' + m.items.NW + ' están en la misma fila horizontal; ' + m.items.NE + ' está justo a la derecha, por lo tanto está al este.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Observa la figura adjunta. Saliendo de « ' + m.items.NW + ' » en diagonal hasta « ' + m.items.SE + ' », ¿hacia qué dirección camina?',
        'sureste', ['noroeste', 'noreste', 'suroeste'],
        'Al caminar en diagonal desde la esquina superior izquierda (noroeste) hacia la esquina inferior derecha (sureste), la dirección es el sureste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Observa la imagen: ¿en qué dirección está « ' + m.items.N + '", respecto a "' + m.items.W + ' »? (Cuidado: el punto de referencia es « ' + m.items.W + '"!)',
        'noreste', ['noroeste', 'norte', 'suroeste'],
        'Coloca el punto de observación en « ' + m.items.W + ' » y mira hacia la esquina superior derecha para ver « ' + m.items.N + ' »; por lo tanto, está al noreste (¡no cometas el error de usar ' + m.items.C + ' como centro!).',
        { mode: 'mc', svg: m.svg, trap: 'Punto de referencia no central (tomar como centro el lugar indicado tras «respecto a»)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' ¿Qué día está entre ' + pl[1] + ' — dirección « ' + d.name + ' ». Entonces, ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ': ¿en qué dirección está?',
        d.opp, [d.name, 'norte', 'este'],
        'Ley de direcciones opuestas: al intercambiar el origen y el destino, la dirección es completamente opuesta; ' + d.name + ' tiene como opuesto ' + d.opp + '。',
        { mode: 'mc', trap: 'Olvidar invertir la dirección en posiciones recíprocas' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Observa la figura: ¿qué lugar está, desde « ' + m.items.E + ' », al 【suroeste】?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Tomando « ' + m.items.E + ' » como centro y mirando hacia la esquina inferior izquierda (suroeste), se encuentra justo « ' + m.items.S + ' » (y no la esquina inferior izquierda de toda la imagen, ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Confundir la esquina de toda la figura con el suroeste de un punto' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Observa la figura: Lucas sale de « ' + m.items.SW + ' » y camina primero hasta « ' + m.items.C + ' » y luego hasta « ' + m.items.N + ' ». ¿Hacia qué direcciones recorre estos dos tramos en orden?',
        'Primero hacia el noreste y luego hacia el norte', ['Primero hacia el suroeste y luego hacia el norte', 'Primero hacia el este y luego hacia el norte', 'Primero hacia el noreste y luego hacia el sur'],
        'Si empieza el ' + m.items.SW + ' En diagonal arriba a la derecha hasta ' + m.items.C + ' es el noreste, y luego subir hasta ' + m.items.N + ' es el norte.',
        { mode: 'mc', svg: m.svg, trap: 'Combinación de direcciones en una ruta de varios tramos' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'En un mapa especial, la brújula indica que el «norte» apunta hacia la 【izquierda】 de la hoja. Entonces, ¿qué dirección queda en la parte 【superior】 de la hoja?',
        'este', ['oeste', 'sur', 'norte'],
        'Gira la hoja para que el norte quede arriba, o deduce en sentido horario «Norte → Este → Sur → Oeste»: Norte a la izquierda → Este arriba → Sur a la derecha → Oeste abajo.',
        { mode: 'mc', trap: 'Deducción en sentido horario en un mapa donde el norte no está arriba' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Al atardecer, cuando el sol está por ponerse en el oeste, ¿hacia qué dirección apuntará la sombra del asta de la bandera en el patio?',
        'este', ['oeste', 'norte', 'sur'],
        'La luz del sol llega desde el oeste, así que la sombra de un objeto siempre se proyecta en la dirección opuesta: ¡hacia el este!',
        { mode: 'mc', trap: 'La dirección de la sombra es opuesta a la fuente de luz' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Problema de lógica) Se sabe que: ' + pl[0] + ' ¿Qué día está entre ' + pl[1] + ', a 100 metros justo al norte, ' + pl[2] + ' ¿Qué día está entre ' + pl[1] + ', a 100 metros justo al este. Pregunta: ' + pl[2] + ' ¿Qué día está entre ' + pl[0] + ': ¿en qué dirección está?',
        'sureste', ['noreste', 'noroeste', 'suroeste'],
        'Haz un esquema: ' + pl[1] + ' está en el ángulo recto inferior izquierdo, ' + pl[0] + ' está arriba (norte), ' + pl[2] + ' está a la derecha (este). Desde ' + pl[0] + ' mirando hacia ' + pl[2] + ' queda abajo a la derecha, es decir, ¡al sureste!',
        { mode: 'mc', trap: 'Deducción de dirección con tres puntos en ángulo recto' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Problema) Observa la figura: Mateo sale de « ' + m.items.SE + ' », avanza primero 1 casilla hacia el norte, luego 1 casilla hacia el noroeste y por último 1 casilla hacia el sur. ¿A qué lugar llega al final?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Seguimiento casilla por casilla: ' + m.items.SE + ' → (al norte) ' + m.items.E + ' → (al noroeste) ' + m.items.N + ' → (hacia el sur) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Ubicación tras tres desplazamientos consecutivos' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Observa el rombo de la figura. ¿Cuál de las siguientes propiedades tiene «siempre» un rombo?',
        'Los cuatro lados tienen la misma longitud y los dos pares de lados opuestos son paralelos entre sí',
        ['Los cuatro ángulos deben ser rectos', 'Solo tiene un par de lados opuestos paralelos', 'Los cuatro lados tienen longitudes diferentes dos a dos'],
        'Un rombo tiene los cuatro lados iguales, dos pares de lados opuestos paralelos y ángulos opuestos iguales; pero sus cuatro ángulos no son necesariamente rectos (solo el cuadrado tiene los cuatro lados iguales y los cuatro ángulos rectos).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Observa la figura: uno de los lados de un rombo mide ' + s + ' cm, ¿cuál es su perímetro en cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Los cuatro lados del rombo tienen la misma longitud, perímetro = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'El perímetro de una cometa con forma de rombo es de ' + p + ' cm. ¿Cuántos centímetros mide cada uno de sus lados?',
        s + ' centímetros', [(p / 2) + ' centímetros', (p - 4) + ' centímetros', (s + 2) + ' centímetros'],
        'Los cuatro lados del rombo son iguales, longitud del lado = ' + p + ' ÷ 4 = ' + s + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Rombo', 'Trapecio', 'Rectángulo', 'Cuadrado'],
        ['trap', 'Trapecio', 'Paralelogramo', 'Rombo', 'Cuadrado'],
        ['para', 'Paralelogramo', 'Trapecio', 'Cuadrado', 'Rectángulo']
      ]);
      return H.mkQ(1, 'Observa las características geométricas de la figura. ¿Qué tipo de cuadrilátero es más probable que sea?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Según el número de pares de lados paralelos y si los cuatro lados son iguales, la figura es un ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, '¿Qué tienen «en común» un cuadrado y un rombo común?',
        'Los cuatro lados son iguales y tienen dos pares de lados opuestos paralelos',
        ['Los cuatro ángulos son siempre rectos', 'Ambos tienen solo 1 eje de simetría', 'Ambos tienen solo un par de lados opuestos paralelos'],
        'Ambos tienen los cuatro lados iguales y dos pares de lados opuestos paralelos; la diferencia es que el cuadrado tiene siempre cuatro ángulos rectos, mientras que un rombo común tiene dos ángulos obtusos y dos ángulos agudos.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Según la definición de clasificación de cuadriláteros en Matemáticas de Primaria, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'Todos los cuadrados son rombos',
        ['Los cuadrados no son rombos', 'Todos los rombos son cuadrados', 'Todos los paralelogramos son rombos'],
        'El rombo se define como «un cuadrilátero con cuatro lados iguales»; como el cuadrado tiene cuatro lados iguales, ¡todos los cuadrados son un tipo especial de rombo!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Según la definición de Matemáticas de Primaria, ¿a cuál de las siguientes familias de cuadriláteros pertenece el rombo?',
        'Paralelogramo', ['Rectángulo', 'Trapecio', 'Cuadrado'],
        'El rombo tiene «dos pares de lados opuestos paralelos», por lo tanto, ¡todos los rombos pertenecen a la familia de los paralelogramos!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, '¿Por qué un paralelogramo «no pertenece» al grupo de los trapecios?',
        'Porque el trapecio solo tiene un par de lados paralelos, mientras que el paralelogramo tiene dos pares de lados paralelos',
        ['Porque el paralelogramo no tiene ángulos rectos', 'Porque los cuatro lados del trapecio son desiguales', 'Porque los lados opuestos del paralelogramo no son iguales'],
        'En Matemáticas de Primaria se aplica la definición estricta: el trapecio tiene «solo» un par de lados paralelos y el paralelogramo tiene dos pares de lados paralelos, por lo que ninguno incluye al otro.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'En un rombo cuyos cuatro ángulos no son rectos, ¿qué tipos de ángulos forman sus cuatro ángulos interiores?',
        'Dos ángulos agudos y dos ángulos obtusos (con los ángulos opuestos iguales)',
        ['Tres ángulos agudos y un ángulo obtuso', 'Dos ángulos rectos y dos ángulos agudos', 'Los cuatro son ángulos obtusos'],
        'En un rombo común, los ángulos opuestos son iguales y los adyacentes son suplementarios, por lo que siempre tiene un par de ángulos agudos iguales y un par de ángulos obtusos iguales.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Una cometa (deltoide) tiene dos pares de «lados adyacentes» iguales; ¿cuál es su mayor diferencia respecto al rombo?',
        'El rombo tiene los cuatro lados iguales y lados opuestos paralelos; una cometa (deltoide) común no tiene los cuatro lados iguales ni lados opuestos paralelos',
        ['La cometa (deltoide) tiene dos pares de lados opuestos paralelos', 'El rombo no tiene ningún lado igual', 'La cometa (deltoide) es siempre un rectángulo'],
        'La cometa (deltoide) solo tiene dos pares de lados adyacentes iguales y, por lo general, no tiene lados paralelos; el rombo, en cambio, tiene los cuatro lados iguales y dos pares de lados opuestos paralelos.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Si trazamos las dos diagonales de un rombo, ¿qué propiedad especial tienen al cruzarse?',
        'Son perpendiculares entre sí y se bisecan mutuamente', ['Siempre tienen exactamente la misma longitud', 'Son paralelas y no se cruzan', 'Nunca se cruzan en el centro'],
        'Las diagonales de un rombo son siempre «perpendiculares entre sí (90°)» y se bisecan mutuamente (aunque por lo general no miden lo mismo; solo son iguales en el cuadrado).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Si unes por los extremos 4 pajitas de exactamente la misma longitud, ¿qué dos cuadriláteros puedes formar?',
        'Cuadrado o rombo', ['Rectángulo o trapecio', 'Paralelogramo común o trapecio', 'Trapecio o cometa (deltoide)'],
        'Con cuatro lados iguales siempre se forma un rombo; si además ajustas los cuatro ángulos a ángulos rectos, ¡se convierte en un cuadrado!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Si un cuadrilátero es a la vez un «rectángulo» y un «rombo», ¿qué figura es siempre?',
        'Cuadrado', ['Paralelogramo común', 'Trapecio', 'Cometa (deltoide)'],
        'Rectángulo (cuatro ángulos rectos) ∩ Rombo (cuatro lados iguales) = ¡Cuadrado! Es una pregunta clásica de diagramas de Venn.',
        { mode: 'mc', trap: 'La intersección entre rectángulo y rombo es el cuadrado' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'De estas cinco figuras: «cuadrado, rectángulo, rombo, trapecio, cometa (deltoide)», ¿cuáles pertenecen «siempre» a los paralelogramos? (Solo puntúa si aciertas todas)',
        'Cuadrado, rectángulo, rombo',
        ['Solo cuadrado y rectángulo', 'Cuadrado, rectángulo, rombo, trapecio', 'Rectángulo, rombo, cometa (deltoide)'],
        'El cuadrado, el rectángulo y el rombo tienen «dos pares de lados opuestos paralelos», así que todos son paralelogramos; el trapecio solo tiene un par y la cometa (deltoide), por lo general, ninguno.',
        { mode: 'mc', trap: 'Inclusión de múltiples categorías en los conjuntos de cuadriláteros' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Decide si la siguiente afirmación es verdadera o falsa: «Todo cuadrilátero con los cuatro lados iguales es siempre un cuadrado».',
        'Falso, también puede ser un rombo común (sin ángulos rectos)',
        ['Verdadero, solo el cuadrado tiene cuatro lados iguales', 'Falso, siempre es un trapecio', 'Verdadero, si los cuatro lados son iguales, los ángulos deben ser rectos'],
        'Tener cuatro lados iguales solo garantiza que sea un «rombo»; ¡para ser siempre un cuadrado debe tener también «cuatro ángulos rectos»!',
        { mode: 'mc', trap: 'Omitir la condición del ángulo recto y clasificar erróneamente como cuadrado' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Si inclinas suavemente un marco articulado con forma de «cuadrado» hecho con pajitas (de modo que sus ángulos interiores ya no midan 90°), ¿en qué cuadrilátero se transforma?',
        'Rombo', ['Rectángulo', 'Trapecio', 'Cometa (deltoide)'],
        'Al inclinarlo, los cuatro lados siguen siendo iguales y los dos pares de lados opuestos siguen siendo paralelos, pero ya no tiene ángulos rectos; por lo tanto, se convierte en un «rombo» (nota: ¡un rectángulo inclinado se convierte en un paralelogramo común!).',
        { mode: 'mc', trap: 'Un cuadrado inclinado se convierte en un rombo (no en un rectángulo)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Si unes dos «triángulos equiláteros» idénticos por uno de sus lados, ¿qué cuadrilátero forman siempre?',
        'Rombo', ['Cuadrado', 'Trapecio', 'Rectángulo'],
        'Los 4 lados exteriores miden lo mismo que el lado del triángulo equilátero (cuatro lados iguales), y sus ángulos interiores miden 60° y 120°, por lo que ¡es siempre un rombo!',
        { mode: 'mc', trap: 'Unir dos triángulos equiláteros forma un rombo' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Si un paralelogramo tiene «un ángulo recto», ¿cómo serán sus otros tres ángulos?',
        'Los otros tres ángulos también serán necesariamente rectos (formando un rectángulo o un cuadrado)',
        ['Solo tendrá un ángulo recto y tres ángulos obtusos', 'Tendrá dos ángulos rectos y dos ángulos agudos', 'No se puede determinar'],
        'En un paralelogramo, los ángulos opuestos son iguales y los ángulos adyacentes suman 180°. Si uno mide 90°, ¡los otros tres también medirán 90°!',
        { mode: 'mc', trap: 'Si un paralelogramo tiene un ángulo de 90°, todos sus ángulos son rectos' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Problema con operación) Se deshace un alambre que forma exactamente un cuadrado de ' + s + ' cm de lado hecho de alambre se deshace para formar un rectángulo de ' + L + ' cm de largo, ¿cuántos cm mide el ancho de este rectángulo?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Longitud total del alambre = perímetro del rombo = ' + s + ' × 4 = ' + p + ' cm; ancho del rectángulo = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Usar los cuatro lados iguales del rombo para hallar el perímetro y calcular el ancho del rectángulo' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Razonamiento avanzado) Adivina el cuadrilátero: ① Tiene dos pares de lados opuestos paralelos; ② Sus cuatro lados tienen la misma longitud; ③ Tiene exactamente 2 ejes de simetría. ¿Qué cuadrilátero es?',
        'Rombo (no cuadrado)', ['Cuadrado', 'Rectángulo', 'Trapecio'],
        'El cuadrado tiene 4 ejes de simetría, así que no cumple la condición ③; el rectángulo no tiene los cuatro lados iguales, así que no cumple la ②; ¡solo un rombo común cumple las tres condiciones!',
        { mode: 'mc', trap: 'Usar el número de ejes de simetría para descartar el cuadrado' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Si cortamos una hoja cuadrada a lo largo de una de sus diagonales, ¿qué dos figuras obtendremos?',
        'Dos triángulos rectángulos isósceles', ['Dos triángulos equiláteros', 'Dos rectángulos', 'Dos paralelogramos'],
        'Un cuadrado tiene lados adyacentes iguales que forman un ángulo recto, por lo que al cortarlo por la diagonal siempre se obtienen dos triángulos rectángulos isósceles idénticos.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Si cortamos en línea recta una hoja rectangular (cuyo largo no es igual al ancho) por su diagonal, ¿qué dos figuras obtendremos?',
        'Dos triángulos rectángulos idénticos', ['Dos triángulos rectángulos isósceles', 'Dos triángulos equiláteros', 'Dos trapecios'],
        'Un rectángulo tiene ángulos rectos, pero su largo y ancho son distintos; por eso, al cortarlo por la diagonal se obtienen dos triángulos rectángulos congruentes no isósceles.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Al juntar dos «triángulos rectángulos isósceles» idénticos, ¿cuál de las siguientes figuras es IMPOSIBLE formar?',
        'Trapecio', ['Cuadrado', 'Un triángulo rectángulo isósceles grande', 'Paralelogramo'],
        'Uniendo las hipotenusas se forma un cuadrado; uniendo los catetos se puede formar un triángulo rectángulo isósceles grande o un paralelogramo, pero con dos piezas no se puede formar un trapecio con un solo par de lados paralelos.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Si cortamos un paralelogramo en línea recta a lo largo de su «altura», obtenemos un triángulo y ¿qué otra figura?',
        'Trapecio rectángulo', ['Cuadrado', 'Rombo', 'Triángulo equilátero'],
        'Al cortar por una altura (que no pase por dos vértices opuestos), a la izquierda queda un triángulo rectángulo y a la derecha un trapecio rectángulo (si pasa justo por el vértice opuesto, se obtienen dos triángulos rectángulos).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Si cortamos una hoja cuadrada por la línea que une los puntos medios de dos lados opuestos, ¿en qué dos figuras se divide?',
        'Dos rectángulos idénticos', ['Dos cuadrados', 'Dos triángulos', 'Dos rombos'],
        'El ancho se reduce a la mitad mientras el largo no cambia, por lo que siempre se obtienen dos rectángulos idénticos cuyo largo es el doble del ancho.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Si unimos dos «trapecios» idénticos colocando uno invertido respecto al otro, ¿qué cuadrilátero formaremos siempre?',
        'Paralelogramo', ['Cuadrado', 'Rombo', 'Pentágono'],
        'Al unir dos trapecios congruentes invertidos entre sí siempre se forma un paralelogramo (y si son trapecios rectángulos, incluso un rectángulo).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Si dividimos un «hexágono regular» uniendo su centro con sus 6 vértices, ¿en cuántos triángulos equiláteros idénticos se divide?',
        '6 números', ['3', '4 números', '8'],
        'Un hexágono regular se divide desde su centro en 6 triángulos equiláteros congruentes (cada ángulo central mide 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Si queremos cortar un cuadrado grande en varios cuadrados pequeños «exactamente del mismo tamaño», ¿cuál es el número mínimo de cuadrados pequeños que podemos obtener?',
        '4 números', ['2 monedas', '3', '6 números'],
        '2 × 2 = 4 cuadrados pequeños iguales (¡con 2 o 3 no se puede formar un cuadrado!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Si unimos dos «trapecios rectángulos» idénticos por su lado oblicuo colocando uno invertido, ¿qué figura se formará siempre?',
        'Rectángulo (o cuadrado)', ['Rombo', 'Triángulo', 'Pentágono'],
        'El trapecio rectángulo ya tiene dos ángulos rectos; al unir los lados oblicuos, los cuatro ángulos quedan rectos, formando siempre un rectángulo (o un cuadrado en un caso especial).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Si cortamos un rombo a lo largo de sus «dos diagonales», ¿cuántos triángulos y de qué tipo obtendremos?',
        '4 triángulos rectángulos idénticos', ['4 triángulos equiláteros', '2 triángulos isósceles', '4 triángulos obtusángulos'],
        'Las diagonales de un rombo son perpendiculares entre sí y se bisecan, por lo que al cortar por ellas siempre se obtienen 4 triángulos rectángulos congruentes.', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Si cortamos un triángulo con un corte recto paralelo a la base, se divide en un triángulo pequeño y ¿qué otra figura?',
        'Trapecio', ['Paralelogramo', 'Rectángulo', 'Rombo'],
        'Como el corte es paralelo a la base, el cuadrilátero inferior tiene solo un par de lados opuestos paralelos, ¡así que es un trapecio!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Un «tangram» tradicional chino está formado por ¿qué tipos de figuras planas?',
        '5 triángulos rectángulos isósceles, 1 cuadrado y 1 paralelogramo',
        ['4 triángulos, 2 cuadrados y 1 trapecio', '5 triángulos equiláteros, 1 rectángulo y 1 rombo', '6 triángulos y 1 cuadrado'],
        'El tangram tiene 7 piezas en total: 2 triángulos rectángulos isósceles grandes, 1 mediano y 2 pequeños + 1 cuadrado + 1 paralelogramo.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Si a una hoja triangular le «cortamos una esquina» con un corte recto, ¿cuántos lados como máximo tendrá la hoja restante (qué polígono es)?',
        'Cuadrilátero (4 lados)', ['Triángulo (3 lados)', 'Pentágono (5 lados)', 'Hexágono (6 lados)'],
        'Al cortar una esquina, 1 vértice original se convierte en 2 vértices nuevos, por lo que pasa de 3 lados a 4 lados (cuadrilátero); si el corte pasa por el vértice opuesto, sigue siendo un triángulo.',
        { mode: 'mc', trap: 'Al cortar una esquina en realidad aumenta un lado' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Si a una hoja rectangular le damos «un solo corte recto» para quitarle una esquina, ¿en un polígono de cuántos lados como máximo puede convertirse la parte restante?',
        'Pentágono', ['Triángulo', 'Cuadrilátero', 'Hexágono'],
        'Al cortar una esquina pasando por el medio de los lados adyacentes, de 4 ángulos quitamos 1 y sumamos 2 = ¡5 ángulos (pentágono)! Según cómo se corte, puede quedar un triángulo, cuadrilátero o pentágono.',
        { mode: 'mc', trap: 'Un rectángulo con un corte recto forma como máximo un pentágono' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, '¿Cuántos «triángulos equiláteros» idénticos se necesitan como mínimo para formar un «trapecio» sin superponerlos?',
        '3', ['2 monedas', '4 números', '6 números'],
        'Con 2 triángulos equiláteros se forma un «rombo» (dos pares de lados paralelos); ¡se necesitan 3 (colocados derecho, invertido y derecho) para formar un trapecio isósceles con un solo par de lados paralelos!',
        { mode: 'mc', trap: 'Con 2 se forma un rombo y no un trapecio; se necesitan 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Si se quieren juntar dos rectángulos idénticos para formar un cuadrado y el ancho de cada rectángulo es de ' + w + ' cm, ¿cuántos cm debe medir el largo de cada rectángulo?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Al colocar dos anchos juntos se forma el lado del nuevo cuadrado (2 × ' + w + ' = ' + (2 * w) + ' cm), por lo tanto el largo original debe ser exactamente el doble del ancho.',
        { mode: 'fill', trap: 'Para que dos rectángulos formen un cuadrado, el largo debe ser 2 × ancho' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Se tiene una hoja rectangular de 18 cm de largo y 12 cm de ancho. Cada vez se recorta el «cuadrado más grande» posible de la hoja restante hasta usarla por completo. ¿Cuántos cuadrados se pueden recortar en total?',
        '3', ['2 monedas', '4 números', '6 números'],
        'En el 1.er corte sale 1 cuadrado de 12×12 (sobra 12×6); en el 2.º y 3.er corte, el trozo de 12×6 se divide justo en 2 cuadrados de 6×6, ¡en total 1 + 2 = 3 cuadrados!',
        { mode: 'fill', trap: 'Seguir paso a paso recortando el cuadrado más grande' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Si cortamos un trapecio de «forma cualquiera» a lo largo de una diagonal, ¿en qué dos figuras se dividirá siempre?',
        'Dos triángulos (por lo general de distinta área)', ['Dos triángulos idénticos', 'Un triángulo y un paralelogramo', 'Dos trapecios pequeños'],
        'Las bases superior e inferior del trapecio tienen distinta longitud; aunque los dos triángulos formados por la diagonal tienen la misma altura, sus bases son distintas, ¡así que son dos triángulos de áreas diferentes!',
        { mode: 'mc', trap: 'Creer erróneamente que la diagonal del trapecio lo divide en dos triángulos congruentes' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Desafío) Con 4 rectángulos idénticos (cada uno de ' + L + ' cm de largo y ' + W + ' cm) unidos en forma de molino se forma un cuadrado grande de lado (' + L + ' + ' + W + ') cm, y en el centro queda un cuadrado hueco pequeño. ¿Cuál es el área de este cuadrado pequeño en cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Lado del cuadrado hueco central = largo - ancho = ' + L + ' − ' + W + ' = ' + holeS + ' cm, área = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (también se puede comprobar con ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'El lado del cuadrado hueco central en el molino es largo menos ancho' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Desafío) Con 12 cuadraditos de 1 cm de lado se forma un rectángulo grande completo (usándolos todos). ¿Qué disposición da el «perímetro más corto» y cuál es ese perímetro mínimo en cm?',
        '3 cm × 4 cm, perímetro 14 cm', ['2 cm × 6 cm, perímetro 16 cm', '1 cm × 12 cm, perímetro 26 cm', '3 cm × 4 cm, perímetro 12 cm'],
        '12 = 1×12 (perímetro 26) = 2×6 (perímetro 16) = 3×4 (perímetro 14); ¡cuanto más se parece a un cuadrado, menor es el perímetro!',
        { mode: 'mc', trap: 'A igual área, cuanto más cercanos el largo y el ancho, menor es el perímetro' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el cuadrado de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '4 lados', ['2 lados', '1 lado', '8 ejes'],
        'Un cuadrado tiene eje horizontal, vertical y dos diagonales: 4 ejes de simetría en total.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el rectángulo de la figura (el largo no es igual al ancho). ¿Cuántos ejes de simetría tiene en total?',
        '2 lados', ['4 lados', '1 lado', '0 lados'],
        'Un rectángulo solo tiene 2 ejes de simetría medios, uno horizontal y uno vertical (¡al doblar por la diagonal no coinciden!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el triángulo equilátero de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '3 lados', ['1 lado', '2 lados', '6 ejes'],
        'Las tres alturas de un triángulo equilátero son ejes de simetría: 3 en total.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el triángulo isósceles común (no equilátero) de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '1 lado', ['2 lados', '3 lados', '0 lados'],
        'Solo la línea que pasa por el vértice superior y cae perpendicularmente al punto medio de la base es eje de simetría (1 eje).',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el rombo común (no cuadrado) de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '2 lados', ['4 lados', '1 lado', '0 lados'],
        'Las 2 diagonales del rombo son sus 2 ejes de simetría.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el pentágono regular de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '5 ejes', ['1 lado', '2 lados', '10 ejes'],
        'Todo polígono regular de n lados tiene exactamente n ejes de simetría; por lo tanto, un pentágono regular tiene 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Observa el hexágono regular de la figura. ¿Cuántos ejes de simetría tiene en total?',
        '6 ejes', ['3 lados', '2 lados', '12 ejes'],
        'Un hexágono regular tiene 3 ejes que unen vértices opuestos + 3 ejes que unen puntos medios de lados opuestos = 6 ejes de simetría.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, '¿Cuántos ejes de simetría tiene un círculo en total?',
        'Infinitos', ['1 lado', '2 lados', '4 lados'],
        'Cualquier recta que pase por el centro del círculo (cualquier diámetro) es un eje de simetría, ¡así que tiene infinitos!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, '¿Cuál de las siguientes letras mayúsculas es una «figura con simetría axial»? (Según la tipografía estándar impresa)',
        good, ['F', 'N', 'Z'],
        'La letra ' + good + ' coincide exactamente al doblarla por su línea central vertical; F, N y Z no tienen ejes de simetría (N y Z solo tienen simetría rotacional).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'días', '大', 'Dom']);
      return H.mkQ(1, '¿Cuál de los siguientes caracteres chinos (impresos de forma simétrica) es una figura con simetría axial?',
        good, ['水', '心', '少'],
        '"' + good + '" coincide exactamente a izquierda y derecha al doblarlo por su línea central vertical, por lo que es un carácter con simetría axial.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, '¿Cuántos ejes de simetría tiene un «semicírculo» en total?',
        '1 lado', ['2 lados', '0 lados', 'Infinitos'],
        'Solo la línea central perpendicular que biseca el diámetro es eje de simetría del semicírculo (¡no lo confundas con el círculo respondiendo infinitos!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, '¿Cuántos ejes de simetría tiene un «trapecio isósceles» en total?',
        '1 lado', ['2 lados', '0 lados', '4 lados'],
        'Un trapecio isósceles solo tiene 1 eje de simetría vertical que une los puntos medios de la base superior y la base inferior.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Observa el paralelogramo común de la figura (lados no todos iguales y sin ángulos rectos). ¿Cuántos ejes de simetría tiene en total? (¡Trampa muy frecuente!)',
        '0 ejes (no es una figura con simetría axial)', ['2 lados', '1 lado', '4 lados'],
        '¡Al doblar un paralelogramo común por cualquier línea recta nunca coincide exactamente! Tiene 0 ejes de simetría (¡no lo confundas con la simetría rotacional ni con el rectángulo!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Creer erróneamente que el paralelogramo tiene 2 ejes de simetría' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Mateo dice: «La diagonal del rectángulo lo divide por la mitad en dos triángulos iguales, así que la diagonal también es un eje de simetría del rectángulo». ¿Tiene razón?',
        'Incorrecto, al doblar por la diagonal los dos triángulos no coinciden exactamente',
        ['Correcto, porque ambos lados tienen la misma área', 'Correcto, el rectángulo tiene 4 ejes de simetría', 'Incorrecto, el rectángulo solo tiene 1 eje de simetría'],
        '¡Tener la misma área no significa que coincidan al doblar! Al doblar un rectángulo por su diagonal los vértices quedan desalineados, así que la diagonal «no» es un eje de simetría (en el cuadrado sí lo es).',
        { mode: 'mc', trap: 'Confundir la diagonal del rectángulo con un eje de simetría' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'En las letras mayúsculas impresas estándar, ¿cuál de las siguientes letras tiene a la vez «2 ejes» de simetría (horizontal y vertical)?',
        good, ['A', 'E', 'S'],
        'La letra ' + good + ' Al doblarla por la mitad arriba-abajo y de izquierda a derecha coincide exactamente (2 ejes de simetría); la A y la E solo tienen 1, ¡y la S tiene 0!',
        { mode: 'mc', trap: 'Es fácil confundir S/N/Z con figuras con eje de simetría' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Después de doblar una hoja cuadrada «1 vez» por la mitad, recortar un semicírculo en el borde del pliegue y desdoblar completamente la hoja, ¿qué forma tendrá el agujero que aparece en el centro?',
        'Círculo', ['Semicírculo', 'Cuadrado', 'Triángulo'],
        'Al doblar 1 vez y desdoblar, los dos semicírculos se unen simétricamente a lo largo del pliegue, ¡formando necesariamente un círculo completo!',
        { mode: 'mc', trap: 'Reconstrucción simétrica al desdoblar papel recortado' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Ordena «paralelogramo común, cuadrado, trapecio isósceles, rectángulo» según su número de ejes de simetría de [mayor a menor] (solo puntúa si está todo correcto):',
        'Cuadrado > Rectángulo > Trapecio isósceles > Paralelogramo común',
        ['Cuadrado > Rectángulo > Paralelogramo común > Trapecio isósceles',
         'Cuadrado > Trapecio isósceles > Rectángulo > Paralelogramo común',
         'Rectángulo > Cuadrado > Trapecio isósceles > Paralelogramo común'],
        'El número de ejes de simetría en orden es: cuadrado (4) > rectángulo (2) > trapecio isósceles (1) > paralelogramo común (0).',
        { mode: 'mc', trap: 'Ordenar cuadriláteros por ejes de simetría (paralelogramo tiene 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'En una figura con eje de simetría, el punto A y el punto B son un par de puntos simétricos. Si la distancia perpendicular del punto A al eje de simetría es ' + d + ' cm, ¿cuál es la distancia en cm entre el punto A y el punto B?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Los dos puntos simétricos están a ambos lados del eje y a igual distancia de él, por lo tanto, la distancia AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'La distancia entre puntos simétricos es el doble de la distancia al eje' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Problema de ingenio) Dobla una hoja cuadrada primero de izquierda a derecha y luego de arriba a abajo (dos dobleces en total), y recorta un triángulo pequeño en «la esquina sin pliegues». Al desdoblar completamente el papel, ¿qué cambio habrá en la hoja?',
        'A cada una de las cuatro esquinas exteriores le falta un triángulo pequeño (se convierte en un octógono)',
        ['Aparece un agujero en forma de rombo justo en el centro', 'Solo a dos esquinas les falta un triángulo', 'Aparecen cuatro agujeros pequeños justo en el centro'],
        'La esquina sin pliegues corresponde a las «cuatro esquinas exteriores» del cuadrado grande al desdoblarlo, por lo que se recortan las cuatro esquinas a la vez; ¡solo si se recorta en «la intersección de los dos pliegues (esquina central)» se formará un agujero en forma de rombo en el centro!',
        { mode: 'mc', trap: 'Doble pliegue: recortar esquina exterior vs. esquina central' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Problema) Un hexágono simétrico se divide por un eje de simetría vertical en dos mitades iguales, izquierda y derecha. Se sabe que las tres longitudes del contorno exterior de la mitad izquierda (sin contar el propio eje de simetría) son ' + top + ' cm, ' + side + ' cm y ' + bot + ' cm. ¿Cuál es el perímetro en cm de toda la figura simétrica completa?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'La izquierda y la derecha son completamente simétricas; la longitud total del contorno derecho es igual a la del izquierdo: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'El propio eje de simetría está en el interior y no cuenta en el perímetro total' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['libro de cuentos', 'Cómics', 'Libros de ciencia', 'Enciclopedias', 'Libros de historia'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'N.º de libros') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Según el gráfico de barras adjunto, ¿cuántos « ' + b.cats[idx] + ' » hay en la biblioteca?',
        b.vals[idx] + ' libros', [(b.vals[idx] / 10) + ' libros', (b.vals[idx] + 10) + ' libros', (b.vals[idx] - 10) + ' libros'],
        'Cada división del eje vertical representa 10 libros, ' + b.cats[idx] + ' ocupa ' + (b.vals[idx] / 10) + ' divisiones = ' + b.vals[idx] + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Según el gráfico de barras adjunto, cada división del eje vertical representa 50 libros, ¿cuántos « ' + b.cats[idx] + ' » hay?',
        b.vals[idx] + ' libros', [(b.vals[idx] / 50) + ' libros', (b.vals[idx] + 50) + ' libros', (b.vals[idx] / 5) + ' libros'],
        b.cats[idx] + ' Alineado con el eje vertical en ' + b.vals[idx] + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Según el gráfico de barras adjunto, ¿cuántos « ' + b.cats[idx] + ' » hay?',
        b.vals[idx] + ' libros', [(b.vals[idx] / 100) + ' libros', (b.vals[idx] / 10) + ' libros', (b.vals[idx] + 100) + ' libros'],
        'Cada división del eje vertical representa 100 libros, por lo tanto son ' + b.vals[idx] + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Observa el gráfico de barras adjunto: ¿cuántos libros representa «1 división grande» del eje vertical?',
        step + ' libros', [(step * 2) + ' libros', (step / 2) + ' libros', (step * 5) + ' libros'],
        'Observa en el eje vertical que la primera marca desde el 0 es ' + step + ', así que cada división representa ' + step + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Según el gráfico adjunto, ¿cuál es la diferencia en libros entre el tipo con [más] cantidad y el de [menos] cantidad?',
        diff + ' libros', [(mx + mn) + ' libros', mx + ' libros', (diff / step) + ' libros'],
        'Máximo ' + mx + ' libros - mínimo ' + mn + ' libros = ' + diff + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Según el gráfico adjunto, ¿cuántos libros hay [en total] entre estos cuatro tipos?',
        sum + ' libros', [(sum - b.vals[0]) + ' libros', (sum + step) + ' libros', (sum / step) + ' libros'],
        'Total = ' + b.vals.join(' + ') + ' = ' + sum + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Antes de hacer un gráfico de barras donde «cada división representa 10», al redondear el dato « ' + n + ' » a las [decenas], ¿cuál es el resultado?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Mira la cifra de las unidades para redondear a las decenas: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Antes de hacer un gráfico de barras donde «cada división representa 100», al redondear el dato « ' + n + ' » a las [centenas], ¿cuál es el resultado?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Mira la cifra de las decenas (si es 5 o más, redondea hacia arriba; si es menor que 5, hacia abajo): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'En un gráfico de barras donde «cada división representa ' + step + ' personas», para representar ' + val + ' personas, ¿cuántos cuadros de alto debe medir la barra?',
        grids + ' espacios', [(grids * 2) + ' espacios', (grids + 1) + ' espacios', (val / 10) + ' espacios'],
        val + ' ÷ ' + step + ' = ' + grids + ' espacios.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Según el gráfico adjunto, ¿cuántos « ' + b.cats[0] + ' » y « ' + b.cats[2] + ' » hay en total?',
        sum + ' libros', [Math.abs(b.vals[0] - b.vals[2]) + ' libros', (sum + 50) + ' libros', (b.vals[1] + b.vals[3]) + ' libros'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' libros.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Si cuatro datos estadísticos son 280, 420, 590 y 710, y el eje vertical del gráfico de barras solo tiene 8 divisiones de alto, ¿qué escala es la más adecuada?',
        'Una división representa 100', ['Una división representa 10', 'Una división representa 20', 'Una división representa 50'],
        'El dato mayor es 710, así que 8 divisiones deben alcanzar al menos hasta 800: 8 × 100 = 800 (¡si cada división representa 50, solo llega hasta 400 y no alcanza!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['lunes', 'martes', 'miércoles', 'jueves'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Según el gráfico de barras de visitantes adjunto, ¿cuántas veces el número de visitantes del lunes es el del jueves?',
        '4 veces', ['3 veces', '2 veces', '300 veces'],
        'Jueves 400 personas ÷ lunes 100 personas = 4 veces.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Personas') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['manzana', 'naranja', 'pera', 'uva'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Según el gráfico adjunto (cada división grande del eje vertical representa 100 unidades), la barra de ventas de « ' + cats[idx] + ' » queda justo en medio de dos líneas horizontales (media división), ¿cuántas unidades representa?',
        vals[idx] + ' manzanas', [(vals[idx] - 45) + ' manzanas', (vals[idx] + 50) + ' manzanas', (vals[idx] - 50) + ' manzanas'],
        'Cada división representa 100 unidades, por lo tanto «media división» representa 50 unidades (¡no 5!), ' + cats[idx] + ' es del mes ' + vals[idx] + ' manzanas.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Cantidad'), trap: 'Leer por error media división de una escala grande como 5 o 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Al hacer un gráfico de barras donde «cada división representa 50», si redondeamos el dato « ' + pack[0] + ' » al múltiplo de [cincuenta] más cercano, ¿qué valor debe representarse?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Compara la distancia de ' + pack[0] + ' a los dos múltiplos de 50 anterior y posterior; el más cercano es ' + pack[1] + '。',
        { mode: 'mc', trap: 'Redondear a múltiplos de cincuenta (no a decenas ni centenas)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Al redondear el dato « ' + n + ' » a las [decenas], ¿cuál es el resultado? (¡Cuidado con el acarreo consecutivo!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Las unidades llegan a 5 y suman 1 a las decenas; en las decenas 9 + 1 = 10, así que hay que llevar 1 a las centenas, obteniendo ' + ans + '!',
        { mode: 'fill', trap: 'Acarreo consecutivo con 9 al redondear' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['minibús', 'autobús', 'Metro', 'A pie'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'El gráfico de barras adjunto muestra los medios de transporte escolar de los alumnos. ¿Qué fracción del total de encuestados viaja en «Metro»? (Expresa como fracción irreducible)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Total de alumnos = 50 + 150 + 200 + 100 = 500 personas; en Metro van 200 personas, que representan 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Personas'), trap: 'Olvidar hallar el total antes de simplificar la fracción tras leer el gráfico' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Clase A', 'Clase B', 'Clase C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'El gráfico adjunto muestra el dinero recaudado por las clases 4.º A, B y C. Se sabe que las cuatro clases A, B, C y D de 4.º recaudaron en total ' + tot + ' euros. ¿Cuántos euros recaudó la clase D que falta en el gráfico?',
        dVal + ' €', [(tot - v[0] - v[1]) + ' €', (dVal + 50) + ' €', (v[0] + v[1] + v[2]) + ' €'],
        'Total de las clases A, B y C = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' euros; clase D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' $.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Cantidad (euros)'), trap: 'Calcular el valor de la barra que falta' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Enero', 'Febrero', 'Marzo', 'Abril'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Según el gráfico adjunto, ¿cuántas unidades se vendieron en total en los meses con ventas [inferiores a 250 unidades]?',
        '350 unidades', ['650 unidades', '1000 unidades', '200 unidades'],
        'Los meses con menos de 250 unidades son enero (150) y marzo (200), en total 150 + 200 = 350 unidades.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Unidades'), trap: 'Sumar solo los meses que cumplen la condición' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['chocolate', 'fresa', 'Matcha', 'Vainilla'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Problema con operación) El gráfico adjunto muestra los vasos de cuatro sabores de helado vendidos en una heladería durante una semana. Cada vaso cuesta ' + price + ' euros. ¿Cuántos euros recaudó en total la heladería por la venta de helados esta semana?',
        tot.toLocaleString('en-US') + ' €',
        [(250 * price).toLocaleString('en-US') + ' €', (700 + price) + ' €', ((700 - 100) * price).toLocaleString('en-US') + ' €'],
        'Total de vasos = 200 + 150 + 100 + 250 = 700 vasos; ingresos totales = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' $.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Vasos'), trap: 'Leer gráfico de barras de números grandes y multiplicar por el precio unitario' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Problema de ingenio) El número de visitantes de un colegio, tras redondearse a las [centenas], se representa en el gráfico de barras como ' + r + ' personas. ¿Cuál pudo ser el número real «máximo» y «mínimo» de visitantes?',
        'Máximo ' + maxOrig + ' personas, mínimo ' + minOrig + ' personas',
        ['Máximo ' + (r + 50) + ' personas, mínimo ' + (r - 50) + ' personas',
         'Máximo ' + (r + 40) + ' personas, mínimo ' + (r - 40) + ' personas',
         'Máximo ' + (r + 49) + ' personas, mínimo ' + (r - 49) + ' personas'],
        'Al redondear a las centenas se mira la cifra de las decenas: el mínimo es ' + minOrig + ' (el 5 en las decenas sube a ' + r + '); el máximo es ' + maxOrig + ' (el 4 en las decenas baja a ' + r + ', no ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Hallar los límites máximo y mínimo al redondear (+49 / -50)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);

/* __LM_HK_EXAM_ADDON_START__ */
/* ============================================================================
   LearnMore HK Primary Math — Universal Real-Exam Vector SVG Renderer (P2–P6)
   Zero-spoiler crisp exam-grade <svg> diagrams for all 105 P2–P6 real-exam SVG specs.
   Supports all 16 LearnMore languages via H.SVG_EXAM.render(spec, lang).
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS = root.LM_MATH_HELPERS || {};
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  var SVG_I18N = {
    'zh-HK': { cols:['百','十','個'], addBeads:'（另加 {n} 粒算珠）', hr:'時', ym:'{y} 年 {m} 月', wds:['日','一','二','三','四','五','六'], north:'北', cup:'量杯', before:'放入前', after:'放入 {n} 個後', pcs:'個', base:'底', height:'高', top:'上底', bottom:'下底', shaded:'陰影', depth:'深', reflex:'反角', inner:'內角', angle:'角', card:'卡紙 1 m × 60 cm（橫 4 格 × 直 3 格）', eachR:'每圓半徑', smallR:'小圓半徑', diag:'📐 試題示意圖' },
    'zh-CN': { cols:['百','十','个'], addBeads:'（另加 {n} 颗算珠）', hr:'时', ym:'{y} 年 {m} 月', wds:['日','一','二','三','四','五','六'], north:'北', cup:'量杯', before:'放入前', after:'放入 {n} 个后', pcs:'个', base:'底', height:'高', top:'上底', bottom:'下底', shaded:'阴影', depth:'深', reflex:'优角', inner:'内角', angle:'角', card:'卡纸 1 m × 60 cm（横 4 格 × 竖 3 格）', eachR:'每圆半径', smallR:'小圆半径', diag:'📐 试题示意图' },
    'en':    { cols:['H','T','U'], addBeads:'(+ {n} beads)', hr:':00', ym:'{m}/{y}', wds:['Su','Mo','Tu','We','Th','Fr','Sa'], north:'N', cup:'Cup', before:'Before', after:'After ({n})', pcs:'×', base:'Base', height:'h', top:'Top', bottom:'Base', shaded:'Shaded', depth:'Depth', reflex:'Reflex', inner:'Inner', angle:'∠', card:'Card 1 m × 60 cm (4 × 3)', eachR:'Radius', smallR:'Small r', diag:'📐 Diagram' },
    'ja':    { cols:['百','十','一'], addBeads:'（＋{n} 玉）', hr:'時', ym:'{y}年{m}月', wds:['日','月','火','水','木','金','土'], north:'北', cup:'カップ', before:'入れる前', after:'{n}個入れた後', pcs:'個', base:'底辺', height:'高さ', top:'上底', bottom:'下底', shaded:'斜線', depth:'深さ', reflex:'優角', inner:'内角', angle:'角', card:'厚紙 1 m × 60 cm（4×3）', eachR:'各半径', smallR:'小円半径', diag:'📐 図' },
    'ko':    { cols:['백','십','일'], addBeads:'(+{n}알)', hr:'시', ym:'{y}년 {m}월', wds:['일','월','화','수','목','금','토'], north:'북', cup:'비커', before:'넣기 전', after:'{n}개 넣은 후', pcs:'개', base:'밑변', height:'높이', top:'윗변', bottom:'아랫변', shaded:'색칠', depth:'깊이', reflex:'우각', inner:'내각', angle:'각', card:'종이 1 m × 60 cm (4×3)', eachR:'반지름', smallR:'작은 반지름', diag:'📐 그림' },
    'es':    { cols:['C','D','U'], addBeads:'(+{n})', hr:'h', ym:'{m}/{y}', wds:['D','L','M','X','J','V','S'], north:'N', cup:'Vaso', before:'Antes', after:'Después ({n})', pcs:'×', base:'Base', height:'h', top:'Base sup.', bottom:'Base inf.', shaded:'Área', depth:'Prof.', reflex:'Cóncavo', inner:'Int.', angle:'∠', card:'Cartón 1 m × 60 cm (4×3)', eachR:'Radio', smallR:'Radio p.', diag:'📐 Diagrama' },
    'it':    { cols:['h','da','u'], addBeads:'(+{n})', hr:':00', ym:'{m}/{y}', wds:['D','L','M','M','G','V','S'], north:'N', cup:'Bicch.', before:'Prima', after:'Dopo ({n})', pcs:'×', base:'Base', height:'h', top:'Base min.', bottom:'Base mag.', shaded:'Area', depth:'Prof.', reflex:'Concavo', inner:'Int.', angle:'∠', card:'Foglio 1 m × 60 cm (4×3)', eachR:'Raggio', smallR:'Raggio p.', diag:'📐 Figura' },
    'fr':    { cols:['C','D','U'], addBeads:'(+{n})', hr:'h', ym:'{m}/{y}', wds:['D','L','M','M','J','V','S'], north:'N', cup:'Verre', before:'Avant', after:'Après ({n})', pcs:'×', base:'Base', height:'h', top:'Petite b.', bottom:'Grande b.', shaded:'Grisé', depth:'Prof.', reflex:'Rent.', inner:'Int.', angle:'∠', card:'Carton 1 m × 60 cm (4×3)', eachR:'Rayon', smallR:'Petit r', diag:'📐 Schéma' },
    'de':    { cols:['H','Z','E'], addBeads:'(+{n})', hr:'Uhr', ym:'{m}/{y}', wds:['So','Mo','Di','Mi','Do','Fr','Sa'], north:'N', cup:'Becher', before:'Vorher', after:'Nachher ({n})', pcs:'×', base:'Basis', height:'h', top:'Oben', bottom:'Unten', shaded:'Fläche', depth:'Tiefe', reflex:'Überst.', inner:'Innen', angle:'∠', card:'Pappe 1 m × 60 cm (4×3)', eachR:'Radius', smallR:'Klein r', diag:'📐 Skizze' },
    'ru':    { cols:['С','Д','Е'], addBeads:'(+{n})', hr:'ч', ym:'{m}.{y}', wds:['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], north:'С', cup:'Сосуд', before:'До', after:'После ({n})', pcs:'×', base:'Осн.', height:'h', top:'Верх', bottom:'Низ', shaded:'Закр.', depth:'Глуб.', reflex:'Вып.', inner:'Внутр.', angle:'∠', card:'Картон 1 м × 60 см (4×3)', eachR:'Радиус', smallR:'Мал. r', diag:'📐 Схема' },
    'pt':    { cols:['C','D','U'], addBeads:'(+{n})', hr:'h', ym:'{m}/{y}', wds:['D','S','T','Q','Q','S','S'], north:'N', cup:'Copo', before:'Antes', after:'Depois ({n})', pcs:'×', base:'Base', height:'h', top:'Base sup.', bottom:'Base inf.', shaded:'Área', depth:'Prof.', reflex:'Côncavo', inner:'Int.', angle:'∠', card:'Cartão 1 m × 60 cm (4×3)', eachR:'Raio', smallR:'Raio p.', diag:'📐 Diagrama' },
    'nl':    { cols:['H','T','E'], addBeads:'(+{n})', hr:'u', ym:'{m}/{y}', wds:['Zo','Ma','Di','Wo','Do','Vr','Za'], north:'N', cup:'Maat', before:'Voor', after:'Na ({n})', pcs:'×', base:'Basis', height:'h', top:'Boven', bottom:'Onder', shaded:'Vlak', depth:'Diepte', reflex:'Inspr.', inner:'Binnen', angle:'∠', card:'Karton 1 m × 60 cm (4×3)', eachR:'Straal', smallR:'Kleine r', diag:'📐 Figuur' },
    'pl':    { cols:['S','D','J'], addBeads:'(+{n})', hr:':00', ym:'{m}.{y}', wds:['Nd','Pn','Wt','Śr','Cz','Pt','So'], north:'N', cup:'Nacz.', before:'Przed', after:'Po ({n})', pcs:'×', base:'Podst.', height:'h', top:'Góra', bottom:'Dół', shaded:'Pole', depth:'Głęb.', reflex:'Wklęsły', inner:'Wewn.', angle:'∠', card:'Karton 1 m × 60 cm (4×3)', eachR:'Promień', smallR:'Mały r', diag:'📐 Rysunek' },
    'el':    { cols:['Ε','Δ','Μ'], addBeads:'(+{n})', hr:':00', ym:'{m}/{y}', wds:['Κ','Δ','Τ','Τ','Π','Π','Σ'], north:'Β', cup:'Δοχ.', before:'Πριν', after:'Μετά ({n})', pcs:'×', base:'Βάση', height:'υ', top:'Άνω β.', bottom:'Κάτω β.', shaded:'Σκιασ.', depth:'Βάθος', reflex:'Μη κυρτή', inner:'Εσωτ.', angle:'∠', card:'Χαρτόνι 1 m × 60 cm (4×3)', eachR:'Ακτίνα', smallR:'Μικρή r', diag:'📐 Σχήμα' },
    'fi':    { cols:['S','K','Y'], addBeads:'(+{n})', hr:':00', ym:'{m}/{y}', wds:['Su','Ma','Ti','Ke','To','Pe','La'], north:'P', cup:'Mitta', before:'Ennen', after:'Jälkeen ({n})', pcs:'×', base:'Kanta', height:'h', top:'Ylä', bottom:'Ala', shaded:'Ala', depth:'Syvyys', reflex:'Kupera', inner:'Sisä', angle:'∠', card:'Pahvi 1 m × 60 cm (4×3)', eachR:'Säde', smallR:'Pieni r', diag:'📐 Kaavio' },
    'tr':    { cols:['Y','O','B'], addBeads:'(+{n})', hr:':00', ym:'{m}/{y}', wds:['Pz','Pt','Sa','Ça','Pe','Cu','Ct'], north:'K', cup:'Kap', before:'Önce', after:'Sonra ({n})', pcs:'×', base:'Taban', height:'h', top:'Üst', bottom:'Alt', shaded:'Taralı', depth:'Derin.', reflex:'Geniş+', inner:'İç', angle:'∠', card:'Karton 1 m × 60 cm (4×3)', eachR:'Yarıçap', smallR:'Küçük r', diag:'📐 Şekil' }
  };

  function getL(lang) {
    return SVG_I18N[lang] || SVG_I18N['zh-HK'];
  }

  function renderExamSvg(spec, lang) {
    if (!spec || !spec.kind) return '';
    var k = spec.kind;
    var L = getL(lang || 'zh-HK');

    // 1. Abacus (3/5/6 columns)
    if (k === 'abacus_3col' || k === 'abacus_5col' || k === 'abacus_6col') {
      var cols = spec.columns || L.cols;
      var beads = spec.beads || [];
      var n = cols.length;
      var gap = n >= 6 ? 40 : (n === 5 ? 44 : 52);
      var w = 36 + n * gap;
      var body = '<rect x="14" y="92" width="' + (w - 28) + '" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>';
      for (var i = 0; i < n; i++) {
        var x = 18 + gap / 2 + i * gap;
        body += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="92" stroke="#475569" stroke-width="2.2"/>' +
          '<text x="' + x + '" y="113" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(cols[i]) + '</text>';
        var cnt = Math.min(9, beads[i] || 0);
        for (var b = 0; b < cnt; b++) {
          var by = 86 - b * 7.6;
          body += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="9.5" ry="3.2" fill="#0284C7" stroke="#0F172A" stroke-width="0.9"/>';
        }
      }
      if (spec.addBeads) {
        body += '<text x="' + (w / 2) + '" y="12" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">' + esc(L.addBeads.replace('{n}', spec.addBeads)) + '</text>';
      }
      return '<svg viewBox="0 0 ' + w + ' 122" width="' + Math.min(310, w) + '" height="118" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
    }

    // 2. Ruler measurement (cm or mm)
    if (k === 'ruler_measure' || k === 'ruler_measure_mm') {
      var maxCm = spec.rulerMaxCm || 15;
      var items = spec.items || [];
      var scale = 280 / maxCm;
      var h = 72 + items.length * 24;
      var s = '<rect x="18" y="' + (h - 38) + '" width="284" height="28" rx="3" fill="#FEF3C7" stroke="#78350F" stroke-width="1.5"/>';
      for (var c = 0; c <= maxCm; c++) {
        var cx = 20 + c * scale;
        s += '<line x1="' + cx.toFixed(1) + '" y1="' + (h - 38) + '" x2="' + cx.toFixed(1) + '" y2="' + (h - 24) + '" stroke="#1E293B" stroke-width="1.3"/>';
        if (maxCm <= 10 || c % 2 === 0 || c === maxCm) {
          s += '<text x="' + cx.toFixed(1) + '" y="' + (h - 13) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + c + '</text>';
        }
        if (c < maxCm) {
          var mx = cx + scale / 2;
          s += '<line x1="' + mx.toFixed(1) + '" y1="' + (h - 38) + '" x2="' + mx.toFixed(1) + '" y2="' + (h - 30) + '" stroke="#64748B" stroke-width="0.9"/>';
        }
      }
      var colors = ['#3B82F6', '#10B981', '#F59E0B'];
      items.forEach(function (it, idx) {
        var st = it.startCm != null ? it.startCm : (it.startMm / 10);
        var en = it.endCm != null ? it.endCm : (it.endMm / 10);
        var x1 = 20 + st * scale, x2 = 20 + en * scale, y = 14 + idx * 24;
        s += '<rect x="' + x1.toFixed(1) + '" y="' + y + '" width="' + Math.max(8, x2 - x1).toFixed(1) + '" height="14" rx="4" fill="' + colors[idx % 3] + '" opacity="0.85" stroke="#1E293B" stroke-width="1.2"/>' +
          '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="' + (y + 10.5) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">' + esc(it.name) + '</text>' +
          '<line x1="' + x1.toFixed(1) + '" y1="' + (y + 14) + '" x2="' + x1.toFixed(1) + '" y2="' + (h - 38) + '" stroke="#DC2626" stroke-width="0.9" stroke-dasharray="2,2"/>' +
          '<line x1="' + x2.toFixed(1) + '" y1="' + (y + 14) + '" x2="' + x2.toFixed(1) + '" y2="' + (h - 38) + '" stroke="#DC2626" stroke-width="0.9" stroke-dasharray="2,2"/>';
      });
      return '<svg viewBox="0 0 320 ' + h + '" width="310" height="' + h + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 3. Analog clock & clock angle MC
    if (k === 'analog_clock' || k === 'clock_angle_mc') {
      function drawClock(cx, cy, r, hr, mn, lbl) {
        var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>';
        for (var n = 1; n <= 12; n++) {
          var ang = (n * 30 - 90) * Math.PI / 180;
          var tx = cx + (r - 11) * Math.cos(ang), ty = cy + (r - 11) * Math.sin(ang) + 3.5;
          out += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-size="' + (r < 36 ? 7.5 : 10) + '" font-weight="800" fill="#1E293B">' + n + '</text>';
        }
        var hAng = (((hr % 12) + mn / 60) * 30 - 90) * Math.PI / 180;
        var mAng = (mn * 6 - 90) * Math.PI / 180;
        out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r * 0.52 * Math.cos(hAng)).toFixed(1) + '" y2="' + (cy + r * 0.52 * Math.sin(hAng)).toFixed(1) + '" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>';
        out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r * 0.76 * Math.cos(mAng)).toFixed(1) + '" y2="' + (cy + r * 0.76 * Math.sin(mAng)).toFixed(1) + '" stroke="#DC2626" stroke-width="2" stroke-linecap="round"/>';
        out += '<circle cx="' + cx + '" cy="' + cy + '" r="2.6" fill="#0F172A"/>';
        if (lbl) out += '<text x="' + cx + '" y="' + (cy + r + 14) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">' + esc(lbl) + '</text>';
        return out;
      }
      if (k === 'analog_clock') {
        return '<svg viewBox="0 0 150 130" width="142" height="124" xmlns="http://www.w3.org/2000/svg">' + drawClock(75, 64, 52, spec.hour || 4, spec.minute || 0, '') + '</svg>';
      }
      var clks = spec.clocks || ['2:00', '3:00', '5:00', '6:00'];
      var letters = ['A', 'B', 'C', 'D'];
      var allC = clks.map(function (t, i) {
        var ps = String(t).split(':');
        return drawClock(42 + i * 78, 44, 32, parseInt(ps[0], 10) || 12, parseInt(ps[1], 10) || 0, letters[i] + '. ' + ps[0] + L.hr);
      }).join('');
      return '<svg viewBox="0 0 320 96" width="312" height="94" xmlns="http://www.w3.org/2000/svg">' + allC + '</svg>';
    }

    // 4. Monthly calendar
    if (k === 'calendar_month') {
      var days = spec.days || 31, fw = spec.firstWeekday || 0;
      var wds = L.wds;
      var ymTxt = L.ym.replace('{y}', spec.year || 2026).replace('{m}', spec.month || 5);
      var s = '<rect x="10" y="6" width="238" height="22" rx="4" fill="#7C583B"/>' +
        '<text x="129" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">' + esc(ymTxt) + '</text>';
      for (var i = 0; i < 7; i++) {
        s += '<text x="' + (27 + i * 34) + '" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="' + (i === 0 ? '#DC2626' : '#334155') + '">' + esc(wds[i]) + '</text>';
      }
      var row = 0, col = fw;
      for (var d = 1; d <= days; d++) {
        s += '<text x="' + (27 + col * 34) + '" y="' + (60 + row * 19) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (col === 0 ? '#DC2626' : '#0F172A') + '">' + d + '</text>';
        col++;
        if (col === 7) { col = 0; row++; }
      }
      var ch = 66 + (row + 1) * 19;
      return '<svg viewBox="0 0 258 ' + ch + '" width="248" height="' + ch + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 5. Compass 4-dir / 8-dir grid map & bus route
    if (k === 'grid_map_4dir' || k === 'grid_map_8dir' || k === 'bus_route_8dir') {
      var grid = spec.grid || [['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I']];
      var arrow = spec.northArrow || 'up';
      var rot = arrow === 'left' ? -90 : (arrow === 'up_left' ? -45 : (arrow === 'right' ? 90 : (arrow === 'down' ? 180 : 0)));
      var s = '<g transform="translate(278,34) rotate(' + rot + ')"><circle cx="0" cy="0" r="18" fill="#FEF3C7" stroke="#92400E" stroke-width="1.4"/><path d="M0 -13 L5 2 L0 -1 L-5 2 Z" fill="#DC2626"/><text x="0" y="13" text-anchor="middle" font-size="9.5" font-weight="900" fill="#92400E">' + esc(L.north) + '</text></g>';
      if (k === 'bus_route_8dir' && Array.isArray(spec.stops)) {
        var pts = spec.stops.map(function (st) { return [40 + st.pos[0] * 85, 28 + st.pos[1] * 42, st.name]; });
        for (var i = 0; i < pts.length - 1; i++) {
          s += '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[i + 1][0] + '" y2="' + pts[i + 1][1] + '" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="4,2"/>';
        }
        pts.forEach(function (p) {
          s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#0284C7"/><text x="' + p[0] + '" y="' + (p[1] - 10) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + esc(p[2]) + '</text>';
        });
        return '<svg viewBox="0 0 310 135" width="300" height="130" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      for (var r = 0; r < grid.length; r++) {
        for (var c = 0; c < grid[r].length; c++) {
          var gx = 12 + c * 80, gy = 10 + r * 38;
          var txt = String(grid[r][c] || '');
          var fsz = txt.length > 9 ? 8 : (txt.length > 6 ? 9 : 10.5);
          s += '<rect x="' + gx + '" y="' + gy + '" width="74" height="32" rx="6" fill="#FFFDF9" stroke="#94A3B8" stroke-width="1.3"/>' +
            '<text x="' + (gx + 37) + '" y="' + (gy + 20) + '" text-anchor="middle" font-size="' + fsz + '" font-weight="800" fill="#0F172A">' + esc(txt) + '</text>';
        }
      }
      return '<svg viewBox="0 0 310 132" width="304" height="128" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 6. Bar chart / Compound bar chart / Pictogram
    if (k === 'bar_chart' || k === 'compound_bar_chart' || k === 'pictogram_1to1') {
      var items = spec.items || [];
      var title = spec.title || '';
      var s = '<text x="160" y="15" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(title) + '</text>';
      if (k === 'pictogram_1to1') {
        var ph = 32 + items.length * 22;
        items.forEach(function (it, idx) {
          var y = 34 + idx * 22;
          var lb = String(it.label || '');
          s += '<text x="74" y="' + y + '" text-anchor="end" font-size="' + (lb.length > 8 ? 8.5 : 10) + '" font-weight="800" fill="#334155">' + esc(lb) + '</text>';
          for (var j = 0; j < Math.min(12, it.count || 0); j++) {
            s += '<circle cx="' + (88 + j * 17) + '" cy="' + (y - 3.5) + '" r="5.8" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>';
          }
        });
        return '<svg viewBox="0 0 310 ' + ph + '" width="302" height="' + ph + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      if (k === 'compound_bar_chart') {
        var maxV = 10;
        items.forEach(function (it) { maxV = Math.max(maxV, it.v1 || 0, it.v2 || 0, spec.style === 'stacked' ? (it.v1 + it.v2) : 0); });
        var ser = spec.series || ['A', 'B'];
        s += '<rect x="175" y="20" width="9" height="9" fill="#2563EB"/><text x="187" y="28" font-size="8.5" font-weight="700" fill="#1E293B">' + esc(ser[0]) + '</text>' +
          '<rect x="245" y="20" width="9" height="9" fill="#F59E0B"/><text x="257" y="28" font-size="8.5" font-weight="700" fill="#1E293B">' + esc(ser[1]) + '</text>' +
          '<line x1="36" y1="32" x2="36" y2="112" stroke="#334155" stroke-width="1.4"/><line x1="36" y1="112" x2="302" y2="112" stroke="#334155" stroke-width="1.4"/>';
        var bw = 250 / Math.max(1, items.length);
        items.forEach(function (it, i) {
          var bx = 46 + i * bw;
          var h1 = Math.round(((it.v1 || 0) / maxV) * 72);
          var h2 = Math.round(((it.v2 || 0) / maxV) * 72);
          if (spec.style === 'stacked') {
            s += '<rect x="' + bx + '" y="' + (112 - h1) + '" width="24" height="' + h1 + '" fill="#2563EB"/>' +
              '<rect x="' + bx + '" y="' + (112 - h1 - h2) + '" width="24" height="' + h2 + '" fill="#F59E0B"/>';
          } else {
            s += '<rect x="' + bx + '" y="' + (112 - h1) + '" width="14" height="' + h1 + '" fill="#2563EB"/>' +
              '<rect x="' + (bx + 16) + '" y="' + (112 - h2) + '" width="14" height="' + h2 + '" fill="#F59E0B"/>';
          }
          s += '<text x="' + (bx + 14) + '" y="125" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">' + esc(it.label) + '</text>';
        });
        return '<svg viewBox="0 0 320 134" width="310" height="130" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      var mx = 1;
      items.forEach(function (it) { mx = Math.max(mx, it.value || 0); });
      s += '<line x1="38" y1="24" x2="38" y2="108" stroke="#334155" stroke-width="1.4"/><line x1="38" y1="108" x2="304" y2="108" stroke="#334155" stroke-width="1.4"/>';
      var stepX = 256 / Math.max(1, items.length);
      items.forEach(function (it, i) {
        var x = 48 + i * stepX, bh = Math.round(((it.value || 0) / mx) * 74);
        var lb = String(it.label || '');
        s += '<rect x="' + x + '" y="' + (108 - bh) + '" width="' + Math.min(28, stepX - 14) + '" height="' + bh + '" rx="2" fill="#0284C7"/>' +
          '<text x="' + (x + Math.min(28, stepX - 14) / 2) + '" y="' + (104 - bh) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#0F172A">' + it.value + '</text>' +
          '<text x="' + (x + Math.min(28, stepX - 14) / 2) + '" y="122" text-anchor="middle" font-size="' + (lb.length > 7 ? 8 : 9) + '" font-weight="800" fill="#334155">' + esc(lb) + '</text>';
      });
      return '<svg viewBox="0 0 320 132" width="310" height="128" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 7. Line chart & Travel graph
    if (k === 'line_chart' || k === 'travel_graph') {
      var pts = k === 'travel_graph'
        ? (spec.points || []).map(function (p) { return { label: p[0], value: p[1] }; })
        : (spec.items || []);
      var mx = 1;
      pts.forEach(function (p) { mx = Math.max(mx, p.value || 0); });
      var s = '<text x="160" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(spec.title || '') + '</text>' +
        '<line x1="36" y1="24" x2="36" y2="108" stroke="#334155" stroke-width="1.4"/><line x1="36" y1="108" x2="302" y2="108" stroke="#334155" stroke-width="1.4"/>';
      var coords = pts.map(function (p, i) {
        var x = 44 + (pts.length > 1 ? i * (248 / (pts.length - 1)) : 0);
        var y = 108 - ((p.value || 0) / mx) * 76;
        return [x, y, p.label, p.value];
      });
      s += '<polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="' + coords.map(function (c) { return c[0].toFixed(1) + ',' + c[1].toFixed(1); }).join(' ') + '"/>';
      coords.forEach(function (c) {
        s += '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="3.4" fill="#DC2626"/>' +
          '<text x="' + c[0].toFixed(1) + '" y="' + (c[1] - 6).toFixed(1) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F172A">' + c[3] + '</text>' +
          '<text x="' + c[0].toFixed(1) + '" y="122" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">' + esc(c[2]) + '</text>';
      });
      return '<svg viewBox="0 0 320 132" width="310" height="128" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 8. Pie chart (pct or angles)
    if (k === 'pie_chart' || k === 'pie_chart_angles') {
      var slices = spec.slices || [];
      var cols = ['#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6'];
      var cx = 74, cy = 66, r = 46, cur = -90;
      var s = '<text x="155" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(spec.title || '') + '</text>';
      slices.forEach(function (sl, idx) {
        var sweep = sl.deg != null ? sl.deg : (sl.pct * 3.6);
        var a1 = cur * Math.PI / 180, a2 = (cur + sweep) * Math.PI / 180;
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var large = sweep > 180 ? 1 : 0;
        s += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + cols[idx % cols.length] + '" stroke="#FFF" stroke-width="1.4"/>';
        var ly = 32 + idx * 18;
        s += '<rect x="142" y="' + (ly - 8) + '" width="10" height="10" rx="2" fill="' + cols[idx % cols.length] + '"/>' +
          '<text x="157" y="' + ly + '" font-size="10" font-weight="800" fill="#1E293B">' + esc(sl.label) + ' ' + (sl.deg != null ? (sl.deg + '°') : (sl.pct + '%')) + '</text>';
        cur += sweep;
      });
      return '<svg viewBox="0 0 310 124" width="300" height="120" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 9. Measuring cups & Displacement
    if (k === 'measuring_cup' || k === 'measuring_cup_compare' || k === 'measuring_cup_multi' || k === 'displacement_cup') {
      function cup(x, maxMl, wMl, lbl) {
        var h = Math.round(Math.min(1, wMl / maxMl) * 66);
        return '<rect x="' + x + '" y="24" width="58" height="72" rx="3" fill="#FFF" stroke="#1E293B" stroke-width="1.8"/>' +
          '<rect x="' + (x + 1.5) + '" y="' + (95 - h) + '" width="55" height="' + h + '" fill="#7DD3FC" opacity="0.85"/>' +
          '<text x="' + (x + 29) + '" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">' + esc(lbl || (maxMl + ' mL')) + '</text>' +
          '<text x="' + (x + 29) + '" y="' + (92 - h) + '" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369A1">' + wMl + ' mL</text>';
      }
      if (k === 'measuring_cup') {
        return '<svg viewBox="0 0 140 108" width="136" height="104" xmlns="http://www.w3.org/2000/svg">' + cup(41, spec.maxMl || 500, spec.waterMl || 350, (spec.maxMl || 500) + ' mL ' + L.cup) + '</svg>';
      }
      if (k === 'displacement_cup') {
        return '<svg viewBox="0 0 230 112" width="224" height="108" xmlns="http://www.w3.org/2000/svg">' +
          cup(22, spec.maxMl || 1000, spec.beforeMl || 450, L.before) +
          '<text x="115" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#64748B">→</text>' +
          cup(142, spec.maxMl || 1000, spec.afterMl || 790, L.after.replace('{n}', spec.itemCount || 1)) + '</svg>';
      }
      if (k === 'measuring_cup_compare') {
        return '<svg viewBox="0 0 230 110" width="224" height="106" xmlns="http://www.w3.org/2000/svg">' +
          cup(26, spec.cupA.maxMl, spec.cupA.waterMl, spec.cupA.name) +
          cup(136, spec.cupB.maxMl, spec.cupB.waterMl, spec.cupB.name) + '</svg>';
      }
      var cs = (spec.cups || []).map(function (c, i) { return cup(28 + i * 86, c.maxMl, c.waterMl, L.cup + ' ' + (i + 1)); }).join('');
      return '<svg viewBox="0 0 210 108" width="204" height="104" xmlns="http://www.w3.org/2000/svg">' + cs + '</svg>';
    }

    // 10. Circles, Semicircles, Quarter-circles, Annulus, Square-minus-circle
    if (k === 'semicircle_perimeter' && H.SVG) return H.SVG.semiOrTrack('semi_d', spec.diameterM || 28, 0, 'm');
    if (k === 'quarter_circle_perimeter' && H.SVG) return H.SVG.semiOrTrack('quarter', spec.radiusCm || 10, 0, 'cm');
    if (k === 'concentric_ring_area' && H.SVG) return H.SVG.ringOrSquare('ring', spec.outerRCm || 10, spec.innerRCm || 6, 'm');
    if (k === 'square_minus_circle_corners' && H.SVG) return H.SVG.ringOrSquare('sq_minus_c', spec.squareSideCm || 20, 0, 'cm');
    if (k === 'circle_parts' && H.SVG) return H.SVG.circle(spec.radiusCm || 8, false, 'cm');

    // 11. Balance scale / symbols
    if (k === 'balance_scale' || k === 'balance_symbols') {
      var lTxt = k === 'balance_scale'
        ? (spec.left[0].count + ' × ' + spec.left[0].item)
        : (spec.left.count + ' ' + L.pcs + ' ' + spec.left.symbol);
      var rTxt = k === 'balance_scale'
        ? (spec.rightWeightsG || []).map(function (w) { return w + 'g'; }).join(' + ')
        : (spec.right.count + ' ' + L.pcs + ' ' + spec.right.symbol);
      return '<svg viewBox="0 0 280 94" width="272" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="140,48 124,84 156,84" fill="#94A3B8" stroke="#1E293B" stroke-width="1.5"/>' +
        '<line x1="36" y1="48" x2="244" y2="48" stroke="#1E293B" stroke-width="3"/>' +
        '<rect x="20" y="20" width="96" height="26" rx="6" fill="#FEF3C7" stroke="#92400E" stroke-width="1.4"/>' +
        '<text x="68" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#78350F">' + esc(lTxt) + '</text>' +
        '<rect x="156" y="20" width="112" height="26" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.4"/>' +
        '<text x="212" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#1E3A8A">' + esc(rTxt) + '</text>' +
      '</svg>';
    }

    // 12. Fraction grids & Decimal hundred grid
    if (k === 'fraction_grid' || k === 'equivalent_fraction_bars' || k === 'decimal_hundred_grid' || k === 'fraction_grid_diagonal') {
      if (k === 'fraction_grid') {
        var r = spec.rows || 2, c = spec.cols || 5, sh = spec.shaded || 3, cells = '';
        for (var i = 0; i < r * c; i++) {
          var rx = 20 + (i % c) * 34, ry = 14 + Math.floor(i / c) * 34;
          cells += '<rect x="' + rx + '" y="' + ry + '" width="34" height="34" fill="' + (i < sh ? '#60A5FA' : '#FFFFFF') + '" stroke="#1E293B" stroke-width="1.5"/>';
        }
        return '<svg viewBox="0 0 ' + (40 + c * 34) + ' ' + (28 + r * 34) + '" width="205" height="94" xmlns="http://www.w3.org/2000/svg">' + cells + '</svg>';
      }
      if (k === 'equivalent_fraction_bars') {
        var s = '';
        [spec.bar1, spec.bar2].forEach(function (b, row) {
          var bw = 200 / b.parts;
          for (var i = 0; i < b.parts; i++) {
            s += '<rect x="' + (24 + i * bw).toFixed(1) + '" y="' + (14 + row * 36) + '" width="' + bw.toFixed(1) + '" height="24" fill="' + (i < b.shaded ? '#38BDF8' : '#FFF') + '" stroke="#1E293B" stroke-width="1.4"/>';
          }
        });
        return '<svg viewBox="0 0 248 84" width="242" height="82" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      if (k === 'decimal_hundred_grid') {
        var wg = spec.wholeGrids || 2, shH = spec.shadedHundredths || 6, s = '';
        for (var g = 0; g < wg; g++) {
          s += '<rect x="' + (14 + g * 72) + '" y="14" width="60" height="60" fill="#2563EB" stroke="#1E293B" stroke-width="1.6"/>' +
            '<text x="' + (44 + g * 72) + '" y="48" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">1</text>';
        }
        var gx = 14 + wg * 72;
        s += '<rect x="' + gx + '" y="14" width="60" height="60" fill="#FFF" stroke="#1E293B" stroke-width="1.6"/>';
        for (var i = 0; i < shH; i++) {
          s += '<rect x="' + (gx + (i % 10) * 6) + '" y="' + (14 + Math.floor(i / 10) * 6) + '" width="6" height="6" fill="#2563EB"/>';
        }
        for (var l = 1; l < 10; l++) {
          s += '<line x1="' + (gx + l * 6) + '" y1="14" x2="' + (gx + l * 6) + '" y2="74" stroke="#CBD5E1" stroke-width="0.6"/>' +
               '<line x1="' + gx + '" y1="' + (14 + l * 6) + '" x2="' + (gx + 60) + '" y2="' + (14 + l * 6) + '" stroke="#CBD5E1" stroke-width="0.6"/>';
        }
        return '<svg viewBox="0 0 ' + (gx + 76) + ' 88" width="230" height="86" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      var s3 = '';
      for (var i = 0; i < 9; i++) {
        var cx = 24 + (i % 3) * 32, cy = 10 + Math.floor(i / 3) * 32;
        s3 += '<rect x="' + cx + '" y="' + cy + '" width="32" height="32" fill="' + (i < (spec.fullCells || 3) ? '#60A5FA' : '#FFF') + '" stroke="#1E293B" stroke-width="1.4"/>';
      }
      s3 += '<polygon points="24,42 56,42 24,74" fill="#60A5FA" stroke="#1E293B" stroke-width="1.2"/>' +
        '<polygon points="56,42 88,42 56,74" fill="#60A5FA" stroke="#1E293B" stroke-width="1.2"/>';
      return '<svg viewBox="0 0 144 114" width="138" height="110" xmlns="http://www.w3.org/2000/svg">' + s3 + '</svg>';
    }

    // 13. Polygons & Area
    if (k === 'parallelogram_area' || k === 'parallelogram_find_base' || k === 'parallelogram_find_h' || k === 'parallelogram_alg_area' || k === 'parallelogram_sides') {
      var bLbl = spec.baseCm ? (spec.baseCm + ' cm') : (spec.baseM ? (spec.baseM + ' m') : (spec.ab ? ('AB=' + spec.ab + ' cm') : (L.base + ' = ?')));
      var hLbl = spec.heightCm ? (spec.heightCm + ' cm') : (spec.heightM ? (spec.heightM + ' m') : (spec.heightExpr ? (spec.heightExpr + ' m') : ''));
      var sLbl = spec.slantCm ? (spec.slantCm + ' cm') : (spec.slantM ? (spec.slantM + ' m') : (spec.bc ? ('BC=' + spec.bc + ' cm') : ''));
      return '<svg viewBox="0 0 240 112" width="232" height="108" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="54,22 204,22 174,88 24,88" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
        (hLbl ? '<line x1="54" y1="22" x2="54" y2="88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/><rect x="54" y="78" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/><text x="72" y="60" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(L.height) + ' ' + esc(hLbl) + '</text>' : '') +
        '<text x="100" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + esc(bLbl) + '</text>' +
        (sLbl ? '<text x="200" y="62" font-size="10.5" font-weight="800" fill="#475569">' + esc(sLbl) + '</text>' : '') +
      '</svg>';
    }
    if (k === 'obtuse_triangle_ext_height' || k === 'triangle_area_basic') {
      var bT = (spec.baseCm || 25) + ' cm', hT = (spec.heightCm || 24) + ' cm';
      if (k === 'obtuse_triangle_ext_height') {
        return '<svg viewBox="0 0 260 114" width="250" height="110" xmlns="http://www.w3.org/2000/svg">' +
          '<polygon points="44,20 130,86 236,86" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
          '<line x1="44" y1="86" x2="130" y2="86" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4,3"/>' +
          '<line x1="44" y1="20" x2="44" y2="86" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>' +
          '<rect x="44" y="76" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.3"/>' +
          '<text x="22" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(hT) + '</text>' +
          '<text x="87" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">' + (spec.extCm || 20) + ' cm</text>' +
          '<text x="183" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(L.base) + ' ' + esc(bT) + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 220 110" width="212" height="106" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="104,18 28,88 192,88" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="104" y1="18" x2="104" y2="88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>' +
        '<text x="128" y="60" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(L.height) + ' ' + esc(hT) + '</text>' +
        '<text x="110" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(L.base) + ' ' + esc(bT) + '</text>' +
      '</svg>';
    }
    if (k === 'trapezium_area' || k === 'trapezium_shaded_tri_height' || k === 'isosceles_trapezium' || k === 'isosceles_trapezium_alg') {
      var u = spec.topM ? 'm' : 'cm';
      var topV = (spec.topM || spec.topCm || 12) + ' ' + u;
      var botV = (spec.bottomM || spec.bottomCm || (spec.topCm && spec.bottomRatio ? '?' : 18)) + (spec.bottomRatio ? '' : (' ' + u));
      var hV = spec.heightM ? (spec.heightM + ' m') : (spec.heightCm ? (spec.heightCm + ' cm') : '');
      return '<svg viewBox="0 0 240 114" width="232" height="110" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="62,24 178,24 212,88 28,88" fill="#ECFDF5" stroke="#1E293B" stroke-width="2"/>' +
        (k === 'trapezium_shaded_tri_height' ? '<polygon points="62,24 212,88 28,88" fill="#93C5FD" opacity="0.65" stroke="#1D4ED8" stroke-width="1.4"/><text x="112" y="74" text-anchor="middle" font-size="10" font-weight="900" fill="#1E3A8A">' + esc(L.shaded) + ' ' + spec.triAreaCm2 + ' cm²</text>' : '') +
        (hV ? '<line x1="62" y1="24" x2="62" y2="88" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,2"/><text x="82" y="60" font-size="10" font-weight="800" fill="#DC2626">' + esc(L.height) + ' ' + esc(hV) + '</text>' : '') +
        '<text x="120" y="18" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(L.top) + ' ' + esc(topV) + '</text>' +
        '<text x="120" y="105" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(L.bottom) + ' ' + esc(botV) + '</text>' +
        (spec.legExpr ? '<text x="34" y="58" font-size="11" font-weight="800" fill="#DC2626">' + esc(spec.legExpr) + ' cm</text>' : '') +
      '</svg>';
    }
    if (k === 'staircase_perimeter' || k === 'concaved_u_perimeter' || k === 'composite_l_area' || k === 'hollow_frame_area' || k === 'overlapping_rects_cross') {
      if (k === 'staircase_perimeter') {
        return '<svg viewBox="0 0 210 116" width="202" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M 48 16 L 106 16 L 106 44 L 146 44 L 146 68 L 178 68 L 178 96 L 48 96 Z" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
          '<text x="24" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + (spec.totalH || 24) + ' cm</text>' +
          '<text x="113" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + (spec.totalW || 18) + ' cm</text>' +
        '</svg>';
      }
      if (k === 'concaved_u_perimeter') {
        return '<svg viewBox="0 0 220 116" width="212" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M 38 18 L 86 18 L 86 48 L 134 48 L 134 18 L 182 18 L 182 96 L 38 96 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
          '<text x="18" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + (spec.outerW || 14) + ' cm</text>' +
          '<text x="110" y="111" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + (spec.outerL || 20) + ' cm</text>' +
          '<text x="110" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="#DC2626">' + esc(L.depth) + ' ' + (spec.cutDepth || 5) + ' cm</text>' +
        '</svg>';
      }
      if (k === 'overlapping_rects_cross') {
        return '<svg viewBox="0 0 180 116" width="174" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="26" y="44" width="128" height="28" fill="#93C5FD" opacity="0.75" stroke="#1E293B" stroke-width="1.8"/>' +
          '<rect x="76" y="10" width="28" height="96" fill="#FDE68A" opacity="0.75" stroke="#1E293B" stroke-width="1.8"/>' +
          '<rect x="76" y="44" width="28" height="28" fill="#86EFAC" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="164" y="62" font-size="10" font-weight="800" fill="#0F172A">' + (spec.rectWid || 2) + '</text>' +
        '</svg>';
      }
      if (k === 'hollow_frame_area') {
        return '<svg viewBox="0 0 210 114" width="202" height="110" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="35" y="16" width="140" height="80" fill="#BFDBFE" stroke="#1E293B" stroke-width="2"/>' +
          '<rect x="65" y="34" width="80" height="44" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="105" y="12" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + spec.outerL + ' × ' + spec.outerW + ' cm</text>' +
          '<text x="105" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">' + spec.innerL + ' × ' + spec.innerW + ' cm</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 210 110" width="202" height="106" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="36" y="18" width="84" height="60" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="120" y="30" width="48" height="48" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/>' +
        '<text x="78" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + spec.rectA[0] + '×' + spec.rectA[1] + '</text>' +
        '<text x="144" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + spec.rectB[0] + '×' + spec.rectB[1] + '</text>' +
      '</svg>';
    }

    // 14. Reflex angle / Angle compare
    if (k === 'reflex_angle_measure' || k === 'angle_compare') {
      if (k === 'reflex_angle_measure') {
        return '<svg viewBox="0 0 200 112" width="194" height="108" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="100" y1="60" x2="166" y2="60" stroke="#1E293B" stroke-width="2.2"/>' +
          '<line x1="100" y1="60" x2="64" y2="18" stroke="#1E293B" stroke-width="2.2"/>' +
          '<path d="M 128 60 A 28 28 0 1 1 82 38" fill="none" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="100" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#DC2626">' + esc(L.reflex) + ' ' + esc(spec.label || 'PQR') + ' (' + esc(L.inner) + ' ' + (spec.innerDeg || 115) + '°)</text>' +
        '</svg>';
      }
      var angs = spec.angles || [{ label: 'A', deg: 55 }, { label: 'B', deg: 125 }, { label: 'C', deg: 90 }];
      var s = angs.map(function (a, i) {
        var x = 44 + i * 96, y = 74, rad = a.deg * Math.PI / 180, len = i === 0 ? 44 : 34;
        return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + len) + '" y2="' + y + '" stroke="#1E293B" stroke-width="2"/>' +
          '<line x1="' + x + '" y1="' + y + '" x2="' + (x + len * Math.cos(rad)).toFixed(1) + '" y2="' + (y - len * Math.sin(rad)).toFixed(1) + '" stroke="#1E293B" stroke-width="2"/>' +
          '<text x="' + (x + 12) + '" y="94" font-size="11" font-weight="800" fill="#0F172A">' + esc(L.angle) + ' ' + esc(a.label) + '</text>';
      }).join('');
      return '<svg viewBox="0 0 300 104" width="292" height="100" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 15. Cube net / Circles
    if (k === 'cube_net_opposite_face' || k === 'paper_cut_cube_net') {
      var sz = 28, ox = 60, oy = 14;
      var lb = spec.labels || { top: 'A', row: ['B', 'C', 'D', 'E'], bottom: 'F' };
      var cells = [[1, 0, lb.top], [0, 1, lb.row[0]], [1, 1, lb.row[1]], [2, 1, lb.row[2]], [3, 1, lb.row[3]], [1, 2, lb.bottom]];
      var s = cells.map(function (c) {
        var x = ox + c[0] * sz, y = oy + c[1] * sz;
        return '<rect x="' + x + '" y="' + y + '" width="' + sz + '" height="' + sz + '" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="' + (x + sz / 2) + '" y="' + (y + 18) + '" text-anchor="middle" font-size="12" font-weight="900" fill="#0F172A">' + esc(k === 'paper_cut_cube_net' ? '' : c[2]) + '</text>';
      }).join('');
      if (k === 'paper_cut_cube_net') {
        s = '<rect x="44" y="8" width="150" height="96" fill="#FFFDF9" stroke="#92400E" stroke-width="1.6" stroke-dasharray="4,2"/>' + s +
          '<text x="119" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#78350F">' + esc(L.card) + '</text>';
        return '<svg viewBox="0 0 240 124" width="234" height="120" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      return '<svg viewBox="0 0 230 112" width="224" height="108" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }
    if (k === 'four_overlapping_circles_line' || k === 'square_four_circles' || k === 'rect_two_circles' || k === 'three_tangent_circles_triangle' || k === 'nested_3_circles_in_square') {
      if (k === 'four_overlapping_circles_line') {
        var s = '';
        for (var i = 0; i < 4; i++) {
          var cx = 56 + i * 38;
          s += '<circle cx="' + cx + '" cy="52" r="38" fill="none" stroke="#0284C7" stroke-width="2"/><circle cx="' + cx + '" cy="52" r="2.5" fill="#DC2626"/>';
        }
        s += '<line x1="18" y1="98" x2="208" y2="98" stroke="#1E293B" stroke-width="1.6"/><text x="113" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">AB = ' + (spec.totalLenCm || 80) + ' cm</text>';
        return '<svg viewBox="0 0 226 118" width="220" height="114" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      if (k === 'square_four_circles') {
        return '<svg viewBox="0 0 140 124" width="136" height="120" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="26" y="10" width="88" height="88" fill="#FFF" stroke="#1E293B" stroke-width="2"/>' +
          '<circle cx="48" cy="32" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<circle cx="92" cy="32" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<circle cx="48" cy="76" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<circle cx="92" cy="76" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<text x="70" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">' + esc(L.eachR) + ' ' + (spec.radiusCm || 5) + ' cm</text>' +
        '</svg>';
      }
      if (k === 'rect_two_circles') {
        return '<svg viewBox="0 0 200 108" width="194" height="104" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="24" y="14" width="144" height="72" fill="#FFF" stroke="#1E293B" stroke-width="2"/>' +
          '<circle cx="60" cy="50" r="36" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<circle cx="132" cy="50" r="36" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
          '<text x="184" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#DC2626">' + (spec.rectWidthBC || 12) + ' cm</text>' +
        '</svg>';
      }
      if (k === 'three_tangent_circles_triangle') {
        return '<svg viewBox="0 0 220 120" width="212" height="116" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="64" cy="64" r="42" fill="#E0F2FE" opacity="0.65" stroke="#0284C7" stroke-width="1.6"/>' +
          '<circle cx="134" cy="64" r="28" fill="#FEF3C7" opacity="0.7" stroke="#D97706" stroke-width="1.6"/>' +
          '<circle cx="116" cy="24" r="16" fill="#DCFCE7" opacity="0.75" stroke="#16A34A" stroke-width="1.6"/>' +
          '<polygon points="64,64 134,64 116,24" fill="none" stroke="#DC2626" stroke-width="2"/>' +
          '<text x="64" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#0F172A">X</text>' +
          '<text x="134" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#0F172A">Y</text>' +
          '<text x="116" y="28" text-anchor="middle" font-size="10" font-weight="900" fill="#0F172A">Z</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 140 120" width="136" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="24" y="10" width="92" height="92" fill="#FFF" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="70" cy="56" r="46" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>' +
        '<circle cx="93" cy="56" r="23" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
        '<circle cx="104.5" cy="56" r="11.5" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>' +
        '<text x="70" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">' + esc(L.smallR) + ' ' + (spec.smallRadiusCm || 3) + ' cm</text>' +
      '</svg>';
    }

    // 16. Clean schematic fallback
    var labelParts = [];
    Object.keys(spec).forEach(function (key) {
      if (key === 'kind') return;
      var v = spec[key];
      if (typeof v === 'string' || typeof v === 'number') labelParts.push(key + ': ' + v);
    });
    return '<svg viewBox="0 0 280 54" width="272" height="52" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="272" height="46" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
      '<text x="140" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">' + esc(L.diag) + ' (' + esc(k) + ')</text>' +
      '<text x="140" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">' + esc(labelParts.slice(0, 4).join(' | ')) + '</text>' +
    '</svg>';
  }

  H.SVG_EXAM = { render: renderExamSvg };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {};
  var B = root.LM_MATH_BANKS_BY_LANG["es"] = root.LM_MATH_BANKS_BY_LANG["es"] || {};
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Multiplicación de 2 cifras por 2 cifras con llevadas",null],[1,"70 × 136 = ?","9520",[],"Primero calcula 7 × 136 = 952 y luego añade un 0 al final para obtener 9520. | Criterio de calificación: Omitir el 0 final obtiene 0 puntos.","fill","Multiplicación de un número de 3 cifras por un múltiplo de 10 (cero final)",null],[2,"Usa un método de multiplicación inteligente para completar los espacios: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Descompón 32 en 4 × 8, primero calcula 8 × 125 = 1000 y luego multiplica por 4 para obtener 4000. | Criterio de calificación: 1 punto por cada espacio.","fill","Propiedad asociativa de la multiplicación (formar 1000)",null],[1,"Chi Chung ahorra $45 cada mes. Usa todos sus ahorros de un año para comprar un coche teledirigido. ¿Cuánto cuesta el coche teledirigido?","$540",[],"Hay 12 meses en un año.\nCosto del coche teledirigido: 45 × 12 = 540 (dólares)\nRespuesta: El coche teledirigido cuesta $540. | Criterio de calificación: Se requiere expresión horizontal, respuesta y oración conclusiva.","word","Dato implícito: 1 año = 12 meses",null],[1,"Una tienda de conveniencia abierta las 24 horas tiene un ingreso promedio de $265 por hora. ¿Cuál es el ingreso total de esta tienda en «medio día»?","$3180",[],"Hay 24 horas en un día, así que medio día son 12 horas.\nIngreso en medio día: 265 × 12 = 3180 (dólares)\nRespuesta: El ingreso total en medio día es $3180. | Criterio de calificación: Multiplicar por 24 (leer mal «medio día») obtiene 0 puntos en toda la pregunta.","word","Dato implícito: medio día = 12 horas",null],[1,"Un ayudante de cafetería gana $55 por hora y trabaja 8 horas al día. El mes pasado trabajó 22 días. ¿Cuánto ganó en total?","$9680",[],"Salario total: 55 × 8 × 22 = 440 × 22 = 9680 (dólares)\nRespuesta: El ayudante ganó $9680 en total. | Criterio de calificación: Otorgar puntos por la expresión horizontal correcta.","word","Multiplicación encadenada de 3 números para calcular salario",null],[1,"Cada caja de leche fresca contiene 25 envases, y cada envase contiene 236 mL de leche. ¿Cuántos mL de leche fresca hay en 4 cajas en total?","23600 mL",[],"Volumen total de leche: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nRespuesta: Hay 23600 mL de leche fresca en 4 cajas en total. | Criterio de calificación: Otorgar puntos por la expresión horizontal correcta; calcular primero 25 × 4 = 100 minimiza errores.","word","Multiplicación de 3 números (agrupando 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; por lo tanto, el cociente es 27. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","División exacta entre un divisor de 2 cifras",null],[1,"943 ÷ 26 = ? (Escribe el cociente y el resto)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, así que la respuesta es 36 … 7. | Criterio de calificación: Tanto el cociente como el resto deben ser correctos.","fill","División entre un divisor de 2 cifras con resto",null],[1,"689 ÷ 34 = ? (Escribe el cociente y el resto)","20 … 9",[],"34 × 20 = 680 con resto 9. Después de obtener 2 en las decenas, 9 no se puede dividir entre 34, así que debe colocarse un 0 en las unidades, dando 20 … 9. | Criterio de calificación: Omitir el 0 en las unidades (escribir 2 … 9) obtiene 0 puntos.","fill","Dividendo de 3 cifras entre divisor de 2 cifras con 0 en las unidades del cociente",null],[2,"Mamá usa 4 billetes de $50 para comprar toallas que cuestan $18 cada una. Como máximo, ¿cuántas toallas puede comprar? (Muestra tu expresión horizontal, pasos, respuesta y oración conclusiva)","11 toallas",[],"Número máximo de toallas: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (toallas) … 2 (dólares)\nLos $2 restantes no alcanzan para comprar otra toalla.\nRespuesta: Puede comprar como máximo 11 toallas. | Criterio de calificación: Redondear hacia abajo da 11 toallas; redondear incorrectamente hacia arriba a 12 descuenta el punto de la respuesta.","word","Lógica del resto: redondear hacia abajo («como máximo»), total implícito (4 × $50)",null],[3,"Divide 490 entre el «mayor número par de 2 cifras». El cociente es ______.","5",[],"El mayor número de 2 cifras es 99 (impar), así que el mayor número par de 2 cifras es 98; 490 ÷ 98 = 5. | Criterio de calificación: Dividir entre 99 o 90 obtiene 0 puntos.","fill","Conocimiento implícito: el mayor número par de 2 cifras = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Divide primero: 864 ÷ 18 = 48; luego resta: 520 - 48 = 472. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Jerarquía de operaciones: división antes que resta",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Calcula primero dentro del paréntesis: 12 × 3 = 36; luego divide: 216 ÷ 36 = 6; finalmente 315 - 6 = 309. | Criterio de calificación: Ignorar los paréntesis y obtener 216 ÷ 12 × 3 = 54 obtiene 0 puntos.","fill","Operaciones combinadas de varios pasos con paréntesis",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Dentro del paréntesis: 14 × 9 = 126, 126 ÷ 21 = 6; luego 175 + 6 - 46 = 135. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Multiplicación y división entre paréntesis seguidas de suma y resta",null],[2,"Cada caja de mangos tiene 16 mangos y cada caja de kiwis tiene 28 kiwis. La tía reparte 1 caja de mangos y 2 cajas de kiwis en partes iguales entre 4 familias. ¿Cuántas piezas de fruta recibe cada familia? (Debes escribir una sola expresión con paréntesis)","18 piezas",[],"Fruta por familia: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (piezas)\nRespuesta: Cada familia recibe 18 piezas de fruta. | Criterio de calificación: Omitir los paréntesis (escribir 16 + 28 × 2 ÷ 4) hace incorrecta la expresión horizontal y obtiene 0 puntos en toda la pregunta.","word","Paréntesis obligatorios en expresión combinada (sumar primero y luego repartir en partes iguales)",null],[2,"El precio original de una lonchera es $38, y Yan Yee tiene el dinero justo para comprar 3 loncheras. Hoy, las loncheras están en oferta a $29 cada una. Después de comprar 2 loncheras al precio de oferta, a Yan Yee le quedan $______.","56",[],"Dinero que tenía Yan Yee al principio: 38 × 3 = $114; gastado en 2 loncheras en oferta: 29 × 2 = $58; dinero restante: 114 - 58 = $56. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar el presupuesto inicial con el precio original y luego calcular lo que sobra al precio de oferta",null],[2,"El hermano menor tiene un frasco con 320 caramelos de frutas. Después de comerse 264 caramelos, termina el resto en exactamente dos semanas. Durante esas dos semanas, come un promedio de ______ caramelos al día.","4",[],"Dos semanas = 14 días; caramelos restantes = 320 - 264 = 56; promedio diario = 56 ÷ 14 = 4 caramelos. | Criterio de calificación: Dividir entre 2 o 7 obtiene 0 puntos.","fill","Restar primero y luego dividir entre dos semanas (14 días)",null],[3,"Sabiendo que 2008 fue un año bisiesto, ¿cuántos días hay en total en los cinco años «2008, 2012, 2016, 2020, 2024»? ______","1830",[],"Los cinco años son múltiplos de 4 (todos son años bisiestos), cada uno con 366 días; total de días = 366 × 5 = 1830 días. | Criterio de calificación: Usar 365 × 5 = 1825 obtiene 0 puntos.","fill","Trampa del total de días en cinco años bisiestos consecutivos",null],[1,"El precio original de una colección de enciclopedias es $420, y el precio promocional de la Feria del Libro es $355. El hermano mayor y el hermano menor comparten el costo a partes iguales para comprar una colección al precio promocional. En promedio, cada persona paga ______ dólares ______ centavos.","177, 50",[],"El precio original de $420 es información extra. 355 ÷ 2 = $177.5, que equivale a 177 dólares y 50 centavos. | Criterio de calificación: Puntaje completo solo si ambos espacios son correctos; escribir $0.5 como 5 centavos obtiene 0 puntos.","fill","Repartir una compra promocional a partes iguales en dólares y centavos (precio original como distractor)",null],[2,"El choy sum cuesta $16 por kg, y el pak choi cuesta la mitad por kg que el choy sum. Mamá compra «2 kg de cada uno» de choy sum y pak choi. ¿Cuánto tiene que pagar en total?","$48",[],"Precio del pak choi por kg: 16 ÷ 2 = $8; Pago total: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dólares)\nRespuesta: Tiene que pagar $48 en total. | Criterio de calificación: Pasar por alto «2 kg de cada uno» y responder $24 obtiene 0 puntos en toda la pregunta.","word","Comprar 2 kg de cada producto + mitad del precio unitario (cálculo en dos pasos)",null]],"MATH-P4-03-FACTORS":[[1,"¿Cuáles de los siguientes números son divisibles entre 3? (Escribe todas las letras correctas; todas deben ser correctas para obtener puntos)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (sí); B: 2+4+6+8=20 (no); C: 5+0+7+0=12 (sí); D: 6+2+1+4=13 (no). | Criterio de calificación: Todas deben ser correctas para obtener puntos.","fill","Divisibilidad entre 3 (la suma de las cifras es múltiplo de 3); todo o nada",null],[1,"(a) ¿Cuál es el menor número que debe sumarse a 782 para que sea divisible entre 5? ______; (b) ¿Cuál es el menor número que debe restarse de 3067 para que sea divisible entre 10? ______.","(a) 3; (b) 7",[],"(a) Sumar 3 a la cifra de las unidades 2 da 5 (785), que es divisible entre 5; (b) Restar 7 de la cifra de las unidades da 0 (3060), que es divisible entre 10. | Criterio de calificación: 1 punto por cada espacio.","fill","Menor número para sumar o restar y lograr divisibilidad entre 5 y 10",null],[2,"Escribe el menor número impar de 4 cifras que sea «divisible entre 5»: ______","1005",[],"Un número divisible entre 5 termina en 0 o 5. Como debe ser impar, la cifra de las unidades debe ser 5. Para formar el menor número de 4 cifras, pon 1 en las unidades de millar y 0 en las centenas y decenas, obteniendo 1005. | Criterio de calificación: Escribir 1000 (par) o 1025 obtiene 0 puntos.","fill","Menor número impar de 4 cifras divisible entre 5",null],[2,"El número de 3 cifras «★52» es divisible entre 3. El mayor valor posible de ★ es ______.","8",[],"La suma de las cifras ★ + 5 + 2 = ★ + 7 debe ser múltiplo de 3. ★ puede ser 2, 5 u 8, así que el mayor es 8 (852 ÷ 3 = 284). | Criterio de calificación: Responder 2 o 5 (no el mayor) obtiene 0 puntos.","fill","Cifra faltante en número de 3 cifras divisible entre 3 (hallar el máximo)",null],[3,"El número de 4 cifras «2 □ 4 △» es divisible tanto entre 2 como entre 3. Completa las cifras adecuadas para que este número de 4 cifras sea lo mayor posible: 2 ______ 4 ______","2946",[],"Para maximizar el valor, primero fija la cifra de las centenas □ en la mayor cifra, 9. La suma de cifras es 2 + 9 + 4 + △ = 15 + △. Para ser divisible entre 2 (par) y entre 3, △ debe ser par y hacer que 15 + △ sea múltiplo de 3, por lo que △ puede ser 0 o 6. Tomando el mayor da 6, es decir, 2946. | Criterio de calificación: Escribir 2848 (no divisible entre 3) o 2940 (no el mayor) obtiene 0 puntos.","fill","Mayor número de 4 cifras divisible entre 2 y entre 3",null],[2,"¿Cuál es la diferencia entre el mayor número de 2 cifras y el menor número de 2 cifras que son divisibles entre 3? ______","87",[],"El mayor número de 2 cifras divisible entre 3 es 99, y el menor número de 2 cifras divisible entre 3 es 12; la diferencia es 99 - 12 = 87. | Criterio de calificación: Confundir 3 como el menor número de 2 cifras (99 - 3 = 96) obtiene 0 puntos.","fill","Diferencia entre el mayor y el menor múltiplo de 3 de 2 cifras",null],[1,"Enumera todos los factores de 24 (todos deben ser correctos para obtener puntos): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Pares de factores: 1×24, 2×12, 3×8, 4×6 — 8 factores en total. | Criterio de calificación: Omitir cualquier factor (especialmente 1 o 24) obtiene 0 puntos en toda la pregunta.","fill","Enumerar todos los factores sin olvidar 1 ni el propio número; todo o nada",null],[1,"El 7.º múltiplo de cierto número es 63. Entre todos los factores de ese número, el menor es ______ y el mayor es ______.","1, 9",[],"Ese número es 63 ÷ 7 = 9. Para cualquier número entero positivo, el factor menor siempre es 1 y el factor mayor siempre es el propio número (9). | Criterio de calificación: 1 punto por cada espacio.","fill","Hallar un número a partir de su k-ésimo múltiplo y luego sus factores menor y mayor",null],[1,"Enumera todos los números primos entre 10 y 25 (todos deben ser correctos para obtener puntos): ______","11, 13, 17, 19, 23",[],"Comprueba uno por uno: 11, 13, 17, 19 y 23 tienen solo dos factores (1 y ellos mismos); 15 = 3×5 y 21 = 3×7 son números compuestos. | Criterio de calificación: Todos deben ser correctos para obtener puntos; los estudiantes suelen confundir 21 con un número primo.","fill","Enumerar números primos en un rango (evitando la trampa de 15/21/27); todo o nada",null],[2,"Si P es un número primo, ¿cuál de las siguientes afirmaciones es «INCORRECTA»?","P debe ser un número impar",["P tiene solo dos factores","1 es factor de P","El doble de P es un número compuesto"],"2 es un número primo, pero 2 es un número par, así que «P debe ser un número impar» es incorrecta. Todas las demás afirmaciones son correctas. | Criterio de calificación: Otorgar punto por elegir «P debe ser un número impar».","mc","2 es el único número primo par (rompiendo el mito de que «todos los primos son impares»)",null],[1,"Al multiplicar dos números primos cualesquiera entre sí, ¿qué tipo de número debe ser el producto?","Número compuesto",["Número primo","Número par","Número impar"],"Sean los dos números primos p y q. Su producto p×q tiene al menos los factores 1, p, q y p×q (o si p = q, aun así tiene 3 factores: 1, p, p²), por lo que debe ser un número compuesto. | Criterio de calificación: Otorgar punto por elegir «Número compuesto».","mc","El producto de dos números primos siempre es un número compuesto",null]],"MATH-P4-04-HCFLCM":[[1,"Usa el método de enumeración para hallar el máximo común divisor (m.c.d.) de 18 y 24:\n(a) Todos los factores de 18: ______; (b) Todos los factores de 24: ______; (c) El m.c.d. de 18 y 24 es ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Sus factores comunes son 1, 2, 3 y 6, por lo que el máximo común divisor (m.c.d.) es 6. | Criterio de calificación: Todos los factores en (a) y (b) deben ser correctos para puntuar en esas partes.","fill","Hallar el m.c.d. por enumeración",null],[1,"Usa la división corta para hallar el m.c.d. de 24 y 36: ______","12",[],"Divide 24 y 36 entre 2 para obtener 12 y 18; divide entre 2 otra vez para obtener 6 y 9; divide entre 3 para obtener 2 y 3 (primos entre sí). m.c.d. = 2 × 2 × 3 = 12. | Criterio de calificación: Otorgar punto por la respuesta correcta; los estudiantes suelen olvidar dividir entre el último factor común 3 y responden 4.","fill","Hallar el m.c.d. mediante división corta",null],[1,"Halla el mínimo común múltiplo (m.c.m.) de 12 y 18: ______","36",[],"El m.c.d. de 12 y 18 es 6, con cocientes restantes 2 y 3, así que m.c.m. = 6 × 2 × 3 = 36. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar el m.c.m. mediante división corta",null],[1,"Sabiendo que 45 es múltiplo de 9: (a) El m.c.d. de 9 y 45 es ______; (b) El m.c.m. de 9 y 45 es ______.","(a) 9; (b) 45",[],"Cuando el número mayor es múltiplo del número menor, m.c.d. = número menor (9) y m.c.m. = número mayor (45). | Criterio de calificación: 1 punto por cada espacio.","fill","Atajo para m.c.d. y m.c.m. cuando un número es múltiplo del otro",null],[1,"(a) El m.c.d. de 8 y 9 es ______; (b) El m.c.m. de 8 y 9 es ______.","(a) 1; (b) 72",[],"Dos números enteros positivos consecutivos (8 y 9) son primos entre sí (coprimos): su m.c.d. es 1 y su m.c.m. es su producto 8 × 9 = 72. | Criterio de calificación: 1 punto por cada espacio; los estudiantes suelen escribir 0 para el m.c.d. de números coprimos.","fill","Números coprimos: m.c.d. = 1 y m.c.m. = producto",null],[1,"El primer múltiplo común (m.c.m.) de 14 y 9 es 126. Su tercer múltiplo común es ______.","378",[],"Todos los múltiplos comunes son múltiplos del m.c.m., así que el tercer múltiplo común = 126 × 3 = 378. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar el k-ésimo múltiplo común a partir del m.c.m.",null],[2,"La línea de autobús A sale cada 12 minutos, y la línea de autobús B sale cada 15 minutos. Ambas líneas salen juntas a las 8:00 a.m. Volverán a salir juntas a las ______ : ______ a.m.","9:00 a.m. (9 h 0 min)",[],"El m.c.m. de 12 y 15 es 60 minutos (es decir, 1 hora); 8:00 a.m. + 1 hora = 9:00 a.m. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Aplicación real del m.c.m.: autobuses que salen juntos",null],[2,"Una maestra tiene 30 lápices y 45 gomas de borrar. Quiere repartir todo el material escolar en partes iguales en varios paquetes de regalo idénticos sin que sobre nada. Como máximo, ¿cuántos paquetes de regalo puede hacer? ______","15",[],"El número máximo de paquetes de regalo es el m.c.d. de 30 y 45 = 15 paquetes (cada uno con 2 lápices y 3 gomas de borrar). | Criterio de calificación: Confundir m.c.d. con m.c.m. y responder 90 obtiene 0 puntos.","fill","Aplicación real del m.c.d.: número máximo de paquetes de regalo idénticos",null],[3,"El m.c.d. de dos números es 6 y su m.c.m. es 36. Sabiendo que uno de los números es 12, el otro número es ______.","18",[],"Usando la propiedad «Primer número × Segundo número = m.c.d. × m.c.m.»: 6 × 36 = 216, así que el otro número = 216 ÷ 12 = 18. Comprobación: m.c.d.(12, 18) = 6, m.c.m.(12, 18) = 36. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar el número desconocido a partir del m.c.d. y el m.c.m.",null]],"MATH-P4-06-IMPROPER":[[1,"¿Cuál de las siguientes fracciones «NO» es una fracción impropia?","7/8",["8/8","19/7","15/6"],"Una fracción impropia tiene un numerador mayor o igual que su denominador (así que 8/8 también es una fracción impropia). Solo 7/8 tiene un numerador menor que su denominador, por lo que es una fracción propia. | Criterio de calificación: Otorgar punto por elegir 7/8; los estudiantes suelen confundir 8/8 con una fracción propia.","mc","La fracción con numerador igual al denominador (8/8) es una fracción impropia",null],[1,"Convierte 12 5/8 en una fracción impropia: ______","101/8",[],"Numerador = 12 × 8 + 5 = 96 + 5 = 101; el denominador sigue siendo 8, dando 101/8. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Convertir un número mixto en fracción impropia",null],[1,"Convierte 42/8 en un número mixto en su forma más simple: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, que es 5 2/8. Divide numerador y denominador entre 2 para simplificar a su forma más simple: 5 1/4. | Criterio de calificación: No simplificar a la forma más simple (escribir 5 2/8) descuenta puntos o obtiene 0 (regla estricta de 4.º de primaria+).","fill","Convertir una fracción impropia en número mixto en su forma más simple",null],[1,"Compara y escribe «>», «<» o «=»: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, así que son iguales; (b) 13/13 = 1, que es mayor que la fracción propia 5/6. | Criterio de calificación: 1 punto por cada espacio.","fill","Reconocer la equivalencia entre números enteros y fracciones impropias",null],[3,"Ordena 7/8, 9/10 y 5/6 en orden descendente (todas deben ser correctas para obtener puntos): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"A cada fracción le falta 1 parte para llegar a 1: a 9/10 le falta 1/10 (la menor diferencia), a 7/8 le falta 1/8 y a 5/6 le falta 1/6 (la mayor diferencia). Cuanto más cerca de 1, mayor es la fracción, así que 9/10 > 7/8 > 5/6. | Criterio de calificación: Todas deben ser correctas para obtener puntos; pregunta clásica de alto nivel sobre sentido numérico.","fill","Comparar fracciones con distinto denominador por su distancia a 1",null]],"MATH-P4-07-EQUIV":[[1,"Completa los espacios con números adecuados: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Multiplica numerador y denominador por 2 para obtener 10/18, y por 6 para obtener 30/54; (b) 7 × 4 = 28, es decir, 28/4. | Criterio de calificación: 1 punto por cada espacio.","fill","Fracciones equivalentes por amplificación; número entero como fracción impropia",null],[1,"Reduce 36/48 a su forma más simple: ______","3/4",[],"El m.c.d. de 36 y 48 es 12; dividiendo numerador y denominador entre 12 se obtiene 3/4. | Criterio de calificación: No reducir a la forma más simple (por ejemplo, 6/8 o 9/12) obtiene 0 puntos.","fill","Simplificar una fracción a su forma más simple (irreducible)",null],[2,"Ordena 0.28, 1.105 y 1 2/10 en orden descendente (todos deben ser correctos para obtener puntos): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Convierte 1 2/10 al decimal 1.2 (es decir, 1.200). Comparando la cifra de las décimas: 1.200 > 1.105 > 0.28. | Criterio de calificación: Todos deben ser correctos para obtener puntos; un error común es pensar que 1.105 es mayor porque tiene más cifras decimales.","fill","Ordenar números mixtos y decimales; todo o nada",null],[2,"Febrero de este año tiene 28 días, de los cuales 1/4 son días festivos y vacaciones escolares, y los días restantes son días lectivos. ¿Cuántos días lectivos hay en febrero de este año? ______","21",[],"Número de días festivos: 28 ÷ 4 = 7 días; días lectivos: 28 - 7 = 21 días (o los días lectivos representan 3/4: 28 ÷ 4 × 3 = 21 días). | Criterio de calificación: Responder 7 días (sin leer «días lectivos») obtiene 0 puntos.","fill","Hallar la fracción complementaria (días lectivos cuando los festivos son 1/4)",null],[3,"La figura de la derecha es una cuadrícula cuadrada de 3×3 (9 cuadrados pequeños idénticos en total), con 3 cuadrados pequeños completos y 2 medios cuadrados divididos por una diagonal sombreados. ¿Qué fracción de toda la figura está sombreada?","4/9",[],"2 medios cuadrados se combinan para formar 1 cuadrado pequeño completo; área sombreada total = 3 + 1 = 4 cuadrados, lo que equivale a 4/9 de toda la figura. | Criterio de calificación: Contar los medios cuadrados como cuadrados completos (responder 5/9) obtiene 0 puntos.","fill","Combinar medios cuadrados diagonales en una cuadrícula para hallar la fracción más simple",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Si 4/7 = 8/14 = y/21, entonces y = ______.","12",[],"El denominador aumenta de 7 a 21 (× 3), así que multiplica el numerador 4 por 3 para obtener y = 12. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar un numerador desconocido usando fracciones equivalentes",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Expresa la respuesta en su forma más simple)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Criterio de calificación: Responder 20/16 o 1 4/16 (sin simplificar) descuenta puntos.","fill","Sumar fracciones con igual denominador, convertir a número mixto y simplificar",null],[1,"5 5/9 + 4 7/9 = ? (Expresa la respuesta en su forma más simple)","10 1/3",[],"Números enteros: 5 + 4 = 9; fracciones: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; total = 9 + 1 1/3 = 10 1/3. | Criterio de calificación: Responder 9 12/9 o 10 3/9 (sin simplificar) descuenta puntos.","fill","Sumar números mixtos con llevada y simplificar",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Reescribe 8 como 7 10/10; 7 - 2 = 5 y 10/10 - 3/10 = 7/10, dando 5 7/10. | Criterio de calificación: Error común: hacer 8 - 2 = 6 sin pedir prestado 1 y escribir 6 3/10 (obtiene 0 puntos).","fill","Restar un número mixto de un número entero pidiendo prestado",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Expresa la respuesta en su forma más simple)","3 4/7",[],"Parte fraccionaria: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; sumando el número entero 3 da 3 4/7. | Criterio de calificación: Dejar como 3 8/14 sin simplificar descuenta puntos.","fill","Suma y resta combinada de fracciones homogéneas con simplificación",null],[2,"6 1/12 - 2 7/12 = ? (Expresa la respuesta en su forma más simple)","3 1/2",[],"1/12 es menor que 7/12, así que pide prestado 1 de 6 para reescribirlo como 5 13/12; 5 - 2 = 3 y 13/12 - 7/12 = 6/12 = 1/2, dando 3 1/2. | Criterio de calificación: Escribir 3 6/12 (sin simplificar) descuenta puntos.","fill","Restar números mixtos pidiendo prestado y simplificar",null],[1,"La hermana menor pesa 34 3/8 kg y la hermana mayor pesa 41 3/8 kg. ¿Cuál es su peso total en kg? (Expresa la respuesta en su forma más simple)","75 3/4 kg",[],"Peso total: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nRespuesta: Su peso total es 75 3/4 kg. | Criterio de calificación: No simplificar (75 6/8) descuenta el punto de la respuesta.","word","Problema de suma de números mixtos con igual denominador",null],[2,"Una cinta verde mide 5 3/10 m de largo. Una cinta naranja es 3 7/10 m más corta que la cinta verde. ¿Cuál es la longitud total de las dos cintas en m? (Muestra el procedimiento; expresa la respuesta en su forma más simple)","6 9/10 m",[],"Longitud de la cinta naranja: 5 3/10 - 3 7/10 = 1 6/10 (m)\nLongitud total: 5 3/10 + 1 6/10 = 6 9/10 (m)\nRespuesta: La longitud total de las dos cintas es 6 9/10 m. | Criterio de calificación: Error común: detenerse tras hallar la cinta naranja y olvidar sumar la cinta verde.","word","Problema de números mixtos en dos pasos (restar y luego sumar); forma más simple",null],[2,"Un equipo de ingeniería está reparando una carretera de 40 m. Repararon 18 5/8 m por la mañana y 19 7/8 m por la tarde. ¿Cuántos metros de carretera siguen sin reparar? (Expresa la respuesta en su forma más simple)","1 1/2 m",[],"Longitud sin reparar: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nRespuesta: Quedan 1 1/2 m de carretera sin reparar. | Criterio de calificación: No simplificar (1 4/8) descuenta puntos.","word","Número entero menos la suma de dos números mixtos; debe simplificarse",null]],"MATH-P4-09-DEC1":[[1,"Cada cuadrícula grande representa 1.\n(a) Expresa la parte sombreada como decimal: ______; (b) Escribe este decimal con palabras: ______.","(a) 2.06; (b) dos punto cero seis",[],"2 cuadrados completos representan 2, y 6 de 100 cuadrados pequeños representan 0.06, lo que da 2.06, que se lee «dos punto cero seis». | Criterio de calificación: Escribir 2.6 obtiene 0 puntos; las cifras después del punto decimal deben leerse una por una.","fill","Representación en cuadrícula de cien de un número con 2 cifras decimales y cero intermedio",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"En el número «364.287»: (a) la cifra «8» está en el lugar de las ______; (b) la cifra «2» representa ______.","(a) centésimas; (b) 0.2 (o 2/10)",[],"Las posiciones después del punto decimal son décimas, centésimas y milésimas. El «8» está en las centésimas; el «2» está en las décimas y representa 0.2. | Criterio de calificación: 1 punto por cada espacio; escribir «centenas» en (a) obtiene 0 puntos.","fill","Valor posicional decimal y valor de una cifra",null],[1,"Expresa las siguientes fracciones como decimales: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"El denominador 100 ocupa 2 cifras decimales (5/100 = 0.05); el denominador 1000 ocupa 3 cifras decimales (24/1000 = 0.024). | Criterio de calificación: 1 punto por cada espacio; escribir 7.5 en (b) o 3.24 en (c) obtiene 0 puntos.","fill","Convertir fracciones decimales en decimales con ceros de relleno",null],[2,"Convierte las unidades usando decimales o números enteros: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, así que 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, así que 7.005 km. | Criterio de calificación: 1 punto por cada espacio; trampas comunes: escribir 6007 o 670 en (b), o 7.05 en (c).","fill","Conversión de unidades compuestas a una sola unidad decimal con ceros",null],[1,"Usa las tarjetas numéricas «5, 0, 3» y la tarjeta del punto decimal «.» una vez cada una para formar el menor número posible con 2 cifras decimales: ______","0.35",[],"Coloca el 0 en el lugar de las unidades para minimizar la parte entera, pon la cifra menor 3 en las décimas y 5 en las centésimas, obteniendo 0.35. | Criterio de calificación: Escribir 3.05 obtiene 0 puntos (el 0 sí puede ir en las unidades de un decimal).","fill","Formar el menor número de 2 cifras decimales a partir de tarjetas de dígitos",null],[1,"Redondea los siguientes números: (a) Redondea 96 a la decena más cercana: ______; (b) Redondea 581 a la centena más cercana: ______.","(a) 100; (b) 600",[],"(a) La cifra de las unidades 6 ≥ 5 redondea hacia arriba, así que 90 + 10 = 100; (b) La cifra de las decenas 8 ≥ 5 redondea hacia arriba a 600. | Criterio de calificación: 1 punto por cada espacio.","fill","Redondeo a la decena y a la centena más cercana",null],[2,"¿Cuál de los siguientes números da 35000 al redondearse a la «centena más cercana»?","34991",["35711","34063","35528"],"Observa la cifra de las decenas al redondear a la centena más cercana: 35711 → 35700; 34063 → 34100; 35528 → 35500; en 34991, la cifra de las decenas 9 redondea hacia arriba y lleva 1 a las centenas (9 + 1 = 10) pasando a las unidades de millar para dar 35000. | Criterio de calificación: Otorgar punto por elegir 34991.","mc","Trampa de redondeo con llevadas consecutivas (34991 → 35000)",null],[3,"El registro de una tienda muestra que se vendieron unas 60 unidades de un artículo (redondeado a la decena más cercana). ¿Cuál es la diferencia entre las ventas reales «mayor» y «menor» posibles?","9 unidades",["5 unidades","10 unidades","11 unidades"],"Los números enteros que se redondean a 60 a la decena más cercana van de 55 a 64. La diferencia entre el mayor (64) y el menor (55) es 64 - 55 = 9 unidades. | Criterio de calificación: Otorgar punto por elegir 9 unidades; muchos estudiantes incluyen erróneamente el 65 y responden 10 unidades.","mc","Hallar cotas superior e inferior de un número redondeado a la decena más cercana",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Considera 8 como 8.00 y alinea los puntos decimales: 8.00 + 7.65 = 15.65. | Criterio de calificación: Alinear el 8 con las centésimas (escribir 7.73) obtiene 0 puntos.","fill","Sumar un número entero y un decimal (alineando los puntos decimales)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; elimina el 0 final innecesario para escribir 14.2. | Criterio de calificación: La corrección exige eliminar los ceros finales sin valor en los decimales (salvo que se pida una cantidad específica de cifras decimales).","fill","Sumar números de 2 cifras decimales y eliminar el cero final",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Criterio de calificación: Error común: bajar .78 directamente y responder 8.78 (obtiene 0 puntos).","fill","Restar un número de 2 cifras decimales de un número entero pidiendo prestado",null],[2,"En el número «15.56», ¿cuál es la diferencia entre los valores representados por los dos «5»? ______","4.5",[],"El «5» en el lugar de las unidades representa 5, y el «5» en el lugar de las décimas representa 0.5; su diferencia es 5 - 0.5 = 4.5. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Diferencia entre los valores de una misma cifra en distintas posiciones decimales",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Suma primero antes de restar para evitar números negativos: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Reordenar términos de suma y resta decimal para evitar números negativos",null],[3,"Si 20.54 - 15.7 + ▲ = 24.1, entonces ▲ = ______.","19.26",[],"Primero calcula la parte conocida de la izquierda: 20.54 - 15.7 = 4.84; así 4.84 + ▲ = 24.1, por lo que ▲ = 24.1 - 4.84 = 19.26. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Cálculo inverso para hallar una incógnita en operaciones decimales combinadas",null],[2,"El Sr. Chan recorrió en bicicleta 2400 m desde el Pueblo A hasta el Pueblo B, y luego recorrió 2 km 850 m hasta el Pueblo C. Recorrió ______ km en total (da tu respuesta como decimal).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Criterio de calificación: Da la respuesta como decimal en km (elimina cualquier cero final).","fill","Conversión de unidades decimales y suma (m y km)",null]],"MATH-P4-12-AREA1":[[1,"El área de un billete de $20 de Hong Kong es de aproximadamente 98 ______.","centímetros cuadrados",["centímetros","metros","metros cuadrados"],"El área debe medirse en unidades «cuadradas»; un billete mide unos 14 cm × 7 cm ≈ 98 centímetros cuadrados. | Criterio de calificación: Otorgar punto por elegir centímetros cuadrados.","mc","Distinguir unidades de longitud de unidades de área",null],[1,"Un tablero cuadrado de madera tiene un lado de 8 m de longitud. ¿Cuál es su área en m²?","64 m²",["16 m²","32 m²","80 m²"],"Área del cuadrado = lado × lado = 8 × 8 = 64 m² (32 m es el perímetro, no el área). | Criterio de calificación: Otorgar punto por elegir 64 m².","mc","Confundir área y perímetro de un cuadrado (8×8 frente a 8×4)",null],[1,"Una cartulina rectangular tiene un área de 96 cm² y un ancho de 8 cm. Su largo es ______ cm.","12",[],"Largo = Área ÷ Ancho = 96 ÷ 8 = 12 cm. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar el largo de un rectángulo a partir del área y el ancho",null],[1,"Un césped rectangular mide 36 m de largo, y su ancho es la mitad de su largo. ¿Cuál es el área de este césped en m²?","648 m²",[],"Ancho = 36 ÷ 2 = 18 (m)\nÁrea del césped: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nRespuesta: El área de este césped es 648 m². | Criterio de calificación: Se requiere expresión horizontal, unidades y oración conclusiva.","word","El ancho es la mitad del largo y luego calcular el área",null],[1,"Observa la figura sombreada en el papel cuadriculado (cada cuadrado pequeño tiene 1 cm de lado y 1 cm² de área): hay 11 cuadrados completos y 4 triángulos de medio cuadrado. El área de la parte sombreada es ______ cm².","13",[],"4 medios cuadrados forman 2 cuadrados completos; área total = 11 + 2 = 13 cm². | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Contar cuadrados en papel cuadriculado (2 medios cuadrados = 1 cuadrado completo)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Una maestra corta una hoja grande de papel de dibujo en 4 partes iguales, y cada parte es un cuadrado de 9 cm de lado. ¿Cuál era el área original de la hoja grande de papel de dibujo en cm²?","324 cm²",[],"Área original del papel de dibujo: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nRespuesta: El área original de la hoja grande de papel de dibujo era 324 cm². | Criterio de calificación: Error común: calcular 9 × 4 = 36 (hallando el perímetro por error).","word","Hallar el área original de un papel cortado en 4 cuadrados iguales",null],[2,"Una alfombrilla rectangular mide 4 m de largo y 200 cm de ancho. El área de esta alfombrilla es ______ m².","8",[],"Primero unifica las unidades a metros: 200 cm = 2 m; Área = 4 × 2 = 8 m². | Criterio de calificación: Calcular directamente 4 × 200 = 800 obtiene 0 puntos.","fill","Unidades de longitud mixtas en cálculo de área (convertir cm a m primero)",null],[2,"Un alambre de 1 m de largo se dobla exactamente para formar un cuadrado. El área de este cuadrado es ______ cm².","625",[],"1 m = 100 cm; longitud del lado del cuadrado = 100 ÷ 4 = 25 cm; Área = 25 × 25 = 625 cm². | Criterio de calificación: Otorgar punto por la respuesta correcta; doble trampa (convertir a 100 cm, dividir entre 4 para el lado y luego elevar al cuadrado).","fill","Alambre de 1 m doblado en cuadrado: conversión de unidades + perímetro a área",null],[2,"Un césped rectangular tiene un perímetro de 256 m y un ancho de 58 m. ¿Cuál es el área de este césped en m²? (Muestra tu expresión horizontal, pasos, respuesta y oración conclusiva)","4060 m²",[],"Largo del rectángulo = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nÁrea del césped: 70 × 58 = 4060 (m²)\nRespuesta: El área de este césped es 4060 m². | Criterio de calificación: Hallar el largo (2 puntos), hallar el área (2 puntos), unidades y oración conclusiva (2 puntos).","word","Hallar el área a partir del perímetro (clásico de examen)",null],[2,"De una cartulina rectangular de 18 cm de largo y 11 cm de ancho se recorta el cuadrado «más grande» posible. El área de la parte restante es ______ cm².","77",[],"El lado del cuadrado más grande es igual al ancho del rectángulo (11 cm). La parte restante mide 11 cm de largo y 18 - 11 = 7 cm de ancho, por lo que su área = 11 × 7 = 77 cm² (o 18×11 - 11×11 = 77). | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Recortar el cuadrado más grande de un rectángulo y hallar el área restante",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Criterio de calificación: 1 punto por cada espacio.","fill","Repaso de conversiones de unidades de capacidad y longitud",null],[1,"El vuelo HX101 sale de Hong Kong a las `10:20`, y el vuelo HX102 sale a las `16:55`. La diferencia entre las horas de salida de ambos vuelos es ______ horas ______ minutos.","6, 35",[],"16:55 menos 10:20 = 6 horas y 35 minutos. | Criterio de calificación: Ambos espacios deben ser correctos para obtener puntos.","fill","Calcular el intervalo de tiempo entre salidas de vuelos",null],[2,"Las vacaciones escolares de Navidad y Año Nuevo comienzan el 23 de diciembre y terminan el 3 de enero del año siguiente (ambos días inclusive). ¿Cuántos días duran todas las vacaciones? ______","12",[],"Diciembre tiene 31 días: días en diciembre = 31 - 23 + 1 = 9 días; días en enero = 3 días; total = 9 + 3 = 12 días. | Criterio de calificación: Olvidar sumar 1 (calcular 31 - 23 = 8) u olvidar que diciembre tiene 31 días obtiene 0 puntos.","fill","Conteo inclusivo de fechas entre años (diciembre tiene 31 días)",null]],"MATH-P4-11-PERIM":[[1,"Halla el perímetro de las siguientes figuras:\n(a) Un cuadrado con un lado de 7 cm tiene un perímetro de ______ cm;\n(b) Un rectángulo con un largo de 23 m y un ancho de 11 m tiene un perímetro de ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Criterio de calificación: 1 punto por cada espacio; un error común en (b) es olvidar multiplicar por 2 y escribir 34 m.","fill","Perímetro de cuadrado y rectángulo",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Un parterre rectangular tiene un perímetro de 72 m y un largo de 22 m. ¿Cuál es su ancho en m?","14 m",["28 m","36 m","50 m"],"Largo + Ancho = 72 ÷ 2 = 36 m; Ancho = 36 - 22 = 14 m. | Criterio de calificación: Otorgar punto por elegir 14 m; el distractor 50 m = 72 - 22 (olvidar dividir entre 2).","mc","Hallar el ancho de un rectángulo a partir del perímetro y el largo",null],[2,"Halla el perímetro de la figura en escalera de la derecha (todas las esquinas son ángulos rectos). El perímetro de esta figura es ______ cm.","84",[],"Usando el método de traslación, desplaza los peldaños horizontales superiores hacia arriba y los verticales hacia la derecha para formar un rectángulo completo de 24 cm por 18 cm. Perímetro = (24 + 18) × 2 = 84 cm. | Criterio de calificación: Otorgar punto por la respuesta correcta; los estudiantes suelen rendirse porque no se dan las longitudes de cada peldaño por separado.","fill","Método de traslación para el perímetro de una figura en escalera",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Se recorta una muesca rectangular de 6 cm de ancho y 5 cm de profundidad en el centro del borde superior de una hoja rectangular de 20 cm de largo por 14 cm de ancho (formando una U). El perímetro de la figura restante es ______ cm.","78",[],"Al desplazar hacia arriba el borde inferior de la muesca (6 cm) se reconstruye el borde superior original, ¡pero los dos bordes verticales interiores de 5 cm cada uno no se cancelan y deben sumarse! Perímetro = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Criterio de calificación: Aplicar ciegamente el atajo de la escalera y responder 68 cm (olvidando los dos bordes interiores de 5 cm) obtiene 0 puntos.","fill","Perímetro cóncavo en forma de U (debe incluir los dos bordes verticales interiores)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"Se colocan 3 cuadrados idénticos, cada uno de 6 cm de lado, uno al lado del otro en fila para formar un rectángulo grande. El perímetro de este rectángulo grande es ______ cm.","48",[],"Largo del rectángulo grande = 6 × 3 = 18 cm, ancho = 6 cm; Perímetro = (18 + 6) × 2 = 48 cm (no se puede hacer 24 × 3 = 72 cm porque 4 lados en contacto quedan ocultos en el interior). | Criterio de calificación: Sumar los perímetros de los 3 cuadrados (72 cm) obtiene 0 puntos.","fill","Cambio de perímetro al unir cuadrados lado a lado (lados interiores ocultos)",null]],"MATH-P4-13-AREA2":[[1,"La figura de la derecha se forma colocando un rectángulo de 7 cm por 5 cm y un cuadrado de 4 cm de lado uno junto al otro (sin superponerse). El área total de la figura es ______ cm².","51",[],"Área del rectángulo = 7 × 5 = 35 cm²; Área del cuadrado = 4 × 4 = 16 cm²; Área total = 35 + 16 = 51 cm². | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Método de disección para área compuesta en forma de L",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Dos tarjetas rectangulares idénticas (cada una de 8 cm de largo y 2 cm de ancho) se superponen parcialmente en ángulo recto para formar una cruz. ¿Cuál es el área total cubierta por toda la figura en cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Suma de las áreas de las dos tarjetas = 8 × 2 × 2 = 32 cm²; la región superpuesta en el centro es un cuadrado de 2 cm de lado (área = 2 × 2 = 4 cm²); área neta cubierta = 32 - 4 = 28 cm². | Criterio de calificación: Otorgar punto por elegir 28 cm²; el distractor 32 cm² evalúa olvidar restar el área superpuesta.","mc","Área de figuras superpuestas (debe restarse el cuadrado superpuesto)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Un marco de fotos rectangular mide 14 cm de largo y 10 cm de ancho, con una abertura rectangular interior de 8 cm de largo y 6 cm de ancho para la foto. El área del borde de madera (parte sombreada) es ______ cm².","92",[],"Área del rectángulo grande = 14 × 10 = 140 cm²; Área de la abertura interior vacía = 8 × 6 = 48 cm²; Área sombreada = 140 - 48 = 92 cm². | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Método de resta (exterior menos interior) para el área de un marco hueco",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Según la clasificación inclusiva de los cuadriláteros, ¿cuál de los siguientes cuadriláteros es un «tipo de rectángulo»?","Cuadrado",["Rombo","Trapecio","Paralelogramo general"],"Un cuadrado tiene cuatro ángulos rectos y lados opuestos iguales y paralelos, cumpliendo totalmente la definición de rectángulo. Por lo tanto, un cuadrado es un tipo de rectángulo (así como un rombo y un paralelogramo). | Criterio de calificación: Otorgar punto por elegir Cuadrado.","mc","Jerarquía inclusiva de cuadriláteros: un cuadrado es un tipo de rectángulo",null],[1,"¿Cuáles de las siguientes son propiedades «comunes» de un paralelogramo general y un rombo?\nI. Dos pares de lados opuestos tienen igual longitud  II. Dos pares de lados opuestos son paralelos  III. Los cuatro lados tienen igual longitud","Solo I y II",["Solo I y III","Solo II y III","I, II y III"],"Ambos tienen dos pares de lados opuestos paralelos y de igual longitud (I y II); sin embargo, solo un rombo tiene necesariamente los cuatro lados iguales (III no se aplica a un paralelogramo general). | Criterio de calificación: Otorgar punto por elegir «Solo I y II».","mc","Propiedades comunes del paralelogramo y el rombo (selección múltiple I/II/III)",null],[1,"Tsz Lok tiene 3 varillas de bambú que miden 5 cm, 5 cm y 8 cm. Para formar un paralelogramo, necesita una varilla de bambú más de ______ cm de longitud.","8",[],"Los lados opuestos de un paralelogramo tienen igual longitud. Ya tiene dos varillas de 5 cm y una de 8 cm, así que necesita una varilla más de 8 cm. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar la varilla del lado faltante para formar un paralelogramo",null],[1,"En una cuadrícula de 5×5, unir los cuatro vértices (2, 4), (4, 2), (2, 0) y (0, 2) en orden forma un cuadrado. Si en su lugar los vértices izquierdo y derecho se mueven hacia adentro a (3, 2) y (1, 2), la figura resultante tiene cuatro lados iguales y ningún ángulo recto. Es un ______.","rombo",[],"Las diagonales se bisecan en ángulo recto pero tienen distinta longitud (4 unidades en vertical, 2 unidades en horizontal). Los cuatro lados inclinados son iguales y no hay ángulos rectos, así que debe ser un rombo. | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Dibujar un rombo en geoplano/cuadrícula (4 lados iguales, sin ángulos rectos)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin tiene dos varillas de madera que miden 5 cm y 8 cm. ¿Cuál de las siguientes varillas debe añadir para poder formar un triángulo?","8 cm",["3 cm","13 cm","15 cm"],"El tercer lado debe ser mayor que la diferencia de los otros dos lados (8 - 5 = 3 cm) y menor que su suma (8 + 5 = 13 cm), es decir, entre 4 cm y 12 cm, así que 8 cm es correcto. | Criterio de calificación: Otorgar punto por elegir 8 cm; 3 cm (3+5=8) y 13 cm (5+8=13) están en el límite y no pueden formar un triángulo.","mc","Desigualdad triangular: rango de longitud válido para el tercer lado",null]],"MATH-P4-16-DISSECT":[[2,"Al unir dos «triángulos rectángulos isósceles» idénticos por lados iguales, ¿cuál de las siguientes figuras «NO» se puede formar?","Trapecio",["Cuadrado","Paralelogramo","Triángulo rectángulo isósceles más grande"],"Al unirlos por la hipotenusa se obtiene un cuadrado; al unirlos por los catetos se obtiene un triángulo rectángulo isósceles más grande o un paralelogramo; ninguna disposición puede formar un trapecio con un solo par de lados paralelos. | Criterio de calificación: Otorgar punto por elegir Trapecio.","mc","Unir dos triángulos rectángulos isósceles idénticos (no puede formar un trapecio)",null],[1,"Cuando dos rombos idénticos (que no son cuadrados) se unen por un lado, definitivamente formarán un ______.","Paralelogramo",["Cuadrado","Rectángulo","Trapecio"],"Un rombo tiene lados opuestos paralelos y cuatro lados iguales; colocar dos rombos idénticos lado a lado mantiene paralelos los bordes superior e inferior y los bordes izquierdo y derecho, formando un paralelogramo. | Criterio de calificación: Otorgar punto por elegir Paralelogramo.","mc","Unir dos rombos idénticos",null],[1,"(a) 4 triángulos equiláteros idénticos se pueden ensamblar para formar una ______; (b) 2 triángulos y 3 rectángulos se pueden ensamblar para formar un ______.","(a) pirámide triangular; (b) prisma triangular",[],"(a) 1 base triangular + 3 caras laterales triangulares = pirámide triangular; (b) 2 bases triangulares + 3 caras laterales rectangulares = prisma triangular. | Criterio de calificación: 1 punto por cada espacio.","fill","Identificar cuerpos geométricos 3D a partir de sus caras 2D",null],[3,"La figura de la derecha está formada por 4 triángulos equiláteros pequeños idénticos que componen un triángulo equilátero grande (1 arriba, 3 en la fila inferior: derecho-izquierda, invertido-centro, derecho-derecha). ¿Cuántos «rombos» se pueden contar en total en esta figura?","3",[],"El triángulo equilátero invertido del centro puede emparejarse por separado con el «triángulo superior», el «triángulo inferior izquierdo» y el «triángulo inferior derecho», formando 3 rombos en distintas orientaciones. | Criterio de calificación: Pasar por alto los rombos inclinados y responder 1 o 2 obtiene 0 puntos.","fill","Contar todos los rombos en una figura triangular compuesta sin omisiones",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"¿Cuál de las siguientes figuras 2D «NO» tiene simetría axial (es decir, tiene 0 ejes de simetría)?","Paralelogramo general (que no es ni rectángulo ni rombo)",["Rectángulo","Rombo","Trapecio isósceles"],"Un rectángulo tiene 2 ejes de simetría, un rombo tiene 2 y un trapecio isósceles tiene 1. Un paralelogramo general no puede doblarse por ninguna línea recta de modo que ambas mitades coincidan por completo, ¡así que tiene 0 ejes de simetría! | Criterio de calificación: Otorgar punto por elegir Paralelogramo general; la trampa de simetría n.º 1 en exámenes de primaria.","mc","El paralelogramo general tiene 0 ejes de simetría",null],[1,"Escribe el número de ejes de simetría de cada figura 2D: (a) Un cuadrado tiene ______; (b) Un triángulo equilátero tiene ______; (c) Un rectángulo (que no es cuadrado) tiene ______.","(a) 4; (b) 3; (c) 2",[],"Un cuadrado tiene 4 (2 líneas medias y 2 diagonales); un triángulo equilátero tiene 3; un rectángulo tiene solo 2 (doblar por una diagonal no coincide). | Criterio de calificación: 1 punto por cada espacio; en (c) suelen responder erróneamente 4.","fill","Número de ejes de simetría de polígonos comunes",null],[1,"¿Cuáles de las siguientes letras tienen simetría axial? (Todas deben ser correctas para obtener puntos) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M y T tienen cada una 1 eje de simetría vertical; H tiene 2 ejes de simetría; F, N y S no tienen ejes de simetría (nota: N y S solo tienen simetría rotacional, no simetría axial). | Criterio de calificación: Todas deben ser correctas para obtener puntos; los estudiantes suelen confundir la simetría rotacional (N, S) con la simetría axial.","fill","Identificar letras con simetría axial; todo o nada",null]],"MATH-P4-14-COMPASS8":[[1,"Si Sze Ki está mirando actualmente hacia el «Sureste (SE)», ¿qué dirección queda detrás de ella?","Noroeste (NO)",["Suroeste (SO)","Noreste (NE)","Oeste (O)"],"El Este es opuesto al Oeste y el Sur es opuesto al Norte, así que la dirección opuesta al Sureste (SE) es el Noroeste (NO). | Criterio de calificación: Otorgar punto por elegir Noroeste (NO).","mc","Direcciones opuestas entre los 8 puntos cardinales",null],[1,"Tsz Lok está mirando hacia el Noreste (NE). (a) Después de girar a la derecha un ángulo recto, mirará hacia el ______; (b) Si en cambio gira a la izquierda dos ángulos rectos, mirará hacia el ______.","(a) Sureste (SE); (b) Suroeste (SO)",[],"8 puntos cardinales en sentido horario: N → NE → E → SE → S → SO → O → NO. Cada ángulo recto (90°) avanza 2 pasos: girar 90° a la derecha desde NE llega a SE; girar 180° llega a la dirección opuesta SO. | Criterio de calificación: 1 punto por cada espacio.","fill","Giros de ángulos rectos (90°/180° en sentido horario/antihorario) en brújula de 8 direcciones",null],[1,"Consulta el mapa del Parque de Animales (el Norte está arriba; cuadrícula 3×3: fila superior «Escuela, Pabellón de Tiburones, Teatro» | fila central «Pabellón de Pandas, Terminal de Autobuses, Baños» | fila inferior «Quiosco, Pabellón de Pingüinos, Oficina de Correos»):\n(a) La Oficina de Correos está al ______ de la Terminal de Autobuses;\n(b) La Escuela está al ______ de la Terminal de Autobuses;\n(c) El ______ está al Suroeste (SO) de la Terminal de Autobuses.","(a) Sureste (SE); (b) Noroeste (NO); (c) Quiosco",[],"Tomando la Terminal de Autobuses como centro de referencia: la Oficina de Correos (abajo a la derecha) está al SE; la Escuela (arriba a la izquierda) está al NO; el Quiosco (abajo a la izquierda) está al SO. | Criterio de calificación: 1 punto por cada espacio.","fill","Posición relativa en un mapa en cuadrícula con brújula de 8 direcciones",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Escuela","Pabellón de Tiburones","Teatro"],["Pabellón de Pandas","Terminal de Autobuses","Baños"],["Quiosco","Pabellón de Pingüinos","Oficina de Correos"]]}],[2,"En el mapa en cuadrícula de 3×3 del patio (el Norte está arriba: fila superior «Quiosco, Jardín de Flores, Invernadero» | fila central «Punto A, Punto B, Punto C» | fila inferior «Entrada, Punto D, Salón»), Summer está «al Sureste (SE) del Quiosco» y también «al Suroeste (SO) del Invernadero». ¿En qué punto está parada Summer? ______","Punto B",[],"La diagonal SE desde el Quiosco (arriba a la izquierda) pasa por «Punto B, Salón»; la diagonal SO desde el Invernadero (arriba a la derecha) pasa por «Punto B, Entrada»; su intersección es el «Punto B». | Criterio de calificación: Otorgar punto por la respuesta correcta.","fill","Hallar un punto de intersección a partir de dos pistas de dirección cardinal",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Quiosco","Jardín de Flores","Invernadero"],["Punto A","Punto B","Punto C"],["Entrada","Punto D","Salón"]]}],[2,"Observa el plano del centro comercial (Nota: ¡la flecha del Norte N apunta «45° hacia arriba a la izquierda»! Cuadrícula 3×3: fila superior «Joyería, Restaurante, Boutique» | fila central «Información, Atrio, Tienda de Ropa» | fila inferior «Librería, Baños, Cafetería»):\n(a) La Joyería está al ______ del Atrio;\n(b) El Restaurante está al ______ del Atrio;\n(c) La Tienda de Ropa está al ______ del Atrio.","(a) Norte (N); (b) Noreste (NE); (c) Sureste (SE)",[],"Como N apunta arriba a la izquierda: arriba-izquierda = N, arriba = NE, arriba-derecha = E, derecha = SE, abajo-derecha = S, abajo = SO, abajo-izquierda = O, izquierda = NO. Por lo tanto, la Joyería (arriba-izquierda) está al N, el Restaurante (arriba) está al NE y la Tienda de Ropa (derecha) está al SE. | Criterio de calificación: 1 punto por cada espacio; ¡clásica trampa de flecha del Norte inclinada!","fill","Reorientar las 8 direcciones cardinales con una flecha del Norte inclinada (45° arriba-izquierda)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Joyería","Restaurante","Boutique"],["Información","Atrio","Tienda de Ropa"],["Librería","Baños","Cafetería"]]}],[2,"En un mapa en cuadrícula de 3×3 del vecindario (el Norte está arriba: fila superior «Oficina de Correos, Parque, Escuela» | fila central «Librería, Plaza, Mercado» | fila inferior «Clínica, Estación, Banco»):\n(a) La Librería está al Suroeste (SO) de ______;\n(b) La Clínica está al Sur (S) de ______.","(a) Parque; (b) Librería (u Oficina de Correos)",[],"(a) «La Librería está al SO de X» significa que X está al NE de la Librería — ¡al NE de la Librería (centro-izquierda) está el Parque (arriba-centro)!\n(b) La Clínica (abajo-izquierda) está al sur de la Librería (centro-izquierda) y de la Oficina de Correos (arriba-izquierda). | Criterio de calificación: 1 punto por cada espacio; un error común en (a) es mirar al SO desde la Librería (dirección invertida).","fill","Redacción cardinal inversa: «A está al SO de ___»",null],[1,"El autobús 45A sale de la Terminal de Autobuses (0, 2), primero viaja hacia el Noreste (NE) hasta el Parque (1, 1), luego hacia el Este (E) hasta el Centro Comercial (2, 1), y finalmente hacia el Norte (N) hasta la Piscina (2, 0). En su «viaje de regreso» por la misma ruta desde la Piscina hasta la Terminal de Autobuses, viaja primero hacia el ______, luego hacia el ______ y finalmente hacia el ______.","Sur (S), Oeste (O), Suroeste (SO)",[],"Cada tramo del viaje de regreso es la dirección exactamente opuesta: N → S, E → O, NE → SO. | Criterio de calificación: Las tres direcciones deben ser correctas para obtener puntos.","fill","Direcciones de regreso de una ruta de autobús de varios tramos",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Terminal de Autobuses","pos":[0,2]},{"name":"Parque","pos":[1,1]},{"name":"Centro Comercial","pos":[2,1]},{"name":"Piscina","pos":[2,0]}]}],[3,"No hay flecha del Norte en un mapa, pero el Punto A está directamente arriba del Punto B, y se nos dice que «el Punto A está al Sureste (SE) del Punto B». Si el Punto C está directamente a la derecha del Punto B, entonces el Punto C está al ______ del Punto B.","Suroeste (SO)",[],"Si directamente hacia arriba es SE, entonces girar 90° en sentido horario (directamente a la derecha) corresponde a 90° en sentido horario desde SE: SE → S → SO. Por lo tanto, el Punto C está al Suroeste (SO) del Punto B. | Criterio de calificación: Otorgar punto por la respuesta correcta; razonamiento espacial de rotación de orden superior.","fill","Deducir la dirección de un tercer punto sin flecha del Norte",null]],"MATH-P4-18-BAR2":[[1,"Observa el gráfico de barras horizontal «Snacks vendidos hoy en el quiosco» (cada división representa 10 raciones): Sándwich 30, Salchicha 20, Alitas 60, Siu Mai 70, Bolas de pescado 100.\n(a) La cantidad de Alitas vendidas es ______ veces la de Sándwiches;\n(b) El Siu Mai representa ______ de todos los snacks vendidos (expresa en su forma más simple).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 veces; (b) Total = 30 + 20 + 60 + 70 + 100 = 280 raciones; Siu Mai = 70/280 = 1/4. | Criterio de calificación: No simplificar (b) (escribir 70/280) descuenta puntos.","fill","Lectura de gráfico de barras horizontal + simplificación de fracción",{"kind":"bar_chart","orientation":"horizontal","title":"Snacks vendidos hoy en el quiosco","unitPerGrid":10,"items":[{"label":"Sándwich","value":30},{"label":"Salchicha","value":20},{"label":"Alitas","value":60},{"label":"Siu Mai","value":70},{"label":"Bolas de pescado","value":100}]}],[1,"Consulta el gráfico de barras «Asignaturas favoritas de los estudiantes» (1 división representa 50 estudiantes): Chino 100, Inglés 50, Matemáticas 150, Estudios Generales 150, Informática 250.\n(a) ¿Cuántos estudiantes votaron en total? ______;\n(b) El número de estudiantes a los que les gusta Informática es ______ veces el de Inglés.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 estudiantes; (b) 250 ÷ 50 = 5 veces. | Criterio de calificación: 1 punto por cada espacio.","fill","Gráfico de barras de gran escala (1 división = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Asignaturas favoritas de los estudiantes","unitPerGrid":50,"items":[{"label":"Chino","value":100},{"label":"Inglés","value":50},{"label":"Matemáticas","value":150},{"label":"Estudios Generales","value":150},{"label":"Informática","value":250}]}],[2,"Una escuela registra el número de estudiantes inscritos en actividades extraescolares: Baile Latino 118, Banda Sinfónica 104, Tenis de Mesa 135, Fútbol 109. Si todas las cifras se «redondean a la decena más cercana» antes de dibujar un gráfico de barras donde 1 división representa 10 estudiantes:\n(a) Tenis de Mesa debe dibujarse con ______ divisiones; (b) Banda Sinfónica debe dibujarse con ______ divisiones.","(a) 14; (b) 10",[],"135 se redondea a 140 (140 ÷ 10 = 14 divisiones); 104 se redondea a 100 (100 ÷ 10 = 10 divisiones). | Criterio de calificación: 1 punto por cada espacio; 135 tiene 5 en las unidades y debe redondearse hacia arriba a 140.","fill","Redondear datos a la decena más cercana antes de trazar un gráfico de barras",null],[2,"Una tienda de ropa redondea las ventas de diferentes prendas superiores «a la decena más cercana» para hacer un gráfico de barras, que muestra unas 60 prendas superiores de mujer vendidas. ¿Cuál de las siguientes podría ser la venta «real» de prendas superiores de mujer?","64 prendas",["54 prendas","65 prendas","49 prendas"],"Los números que se redondean a 60 a la decena más cercana van de 55 a 64: 54 → 50, 65 → 70, 49 → 50; solo 64 prendas se redondea a 60. | Criterio de calificación: Otorgar punto por elegir 64 prendas.","mc","Deducir valores reales posibles a partir de una lectura redondeada en gráfico de barras (60)",null],[1,"Bebidas vendidas por una máquina expendedora en la última hora: Jugo de manzana 5 envases, Jugo de naranja 6 envases, Té de crisantemo 3 envases, Jugo de uva 4 envases, Té verde 2 envases.\n(a) ¿Cuántos envases de «jugo» se vendieron en la última hora? ______;\n(b) El jugo representó ______ de todas las bebidas vendidas (expresa en su forma más simple).","(a) 15; (b) 3/4",[],"(a) Los jugos incluyen Jugo de manzana, Jugo de naranja y Jugo de uva: 5 + 6 + 4 = 15 envases (excluye los tés); (b) Total de bebidas = 20 envases, así que 15/20 = 3/4. | Criterio de calificación: Incluir Té de crisantemo o Té verde como jugo es incorrecto; no simplificar (b) descuenta puntos.","fill","Filtrar categorías antes de sumar (contar solo jugos, excluir tés)",{"kind":"bar_chart","orientation":"vertical","title":"Bebidas vendidas por la máquina expendedora (última hora)","unitPerGrid":1,"items":[{"label":"Jugo de manzana","value":5},{"label":"Jugo de naranja","value":6},{"label":"Té de crisantemo","value":3},{"label":"Jugo de uva","value":4},{"label":"Té verde","value":2}]}],[1,"Observa el gráfico de barras «Ahorros mensuales de cuatro estudiantes» (1 división representa $20): Alex $120, Chloe $160, Ryan $90 (4.5 divisiones), Sonia $140.\n(a) Alex y Chloe ahorraron $______ en total;\n(b) Ryan ahorró $______ menos que Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Criterio de calificación: 1 punto por cada espacio.","fill","Gráfico de barras con 1 división = $20 y lectura de media división ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Ahorros mensuales de cuatro estudiantes","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Continuando con los datos del gráfico de barras de la tienda de ropa: las ventas reales fueron 68 prendas superiores de hombre y 54 prendas superiores de mujer. Cada caja de cartón puede contener como máximo 8 prendas. Para empaquetar todas las prendas superiores de hombre para su envío, se necesitan al menos ______ cajas de cartón.","9",[],"Empaqueta solo las prendas superiores de hombre (54 prendas superiores de mujer es información extra): 68 ÷ 8 = 8 (cajas) … 4 (prendas). Las 4 prendas restantes requieren 1 caja más, así que se necesitan al menos 8 + 1 = 9 cajas. | Criterio de calificación: Sumar las prendas superiores de mujer u olvidar redondear hacia arriba (responder 8) obtiene 0 puntos.","fill","Datos de gráfico de barras con información extra + lógica de resto redondeando hacia arriba",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "es") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
