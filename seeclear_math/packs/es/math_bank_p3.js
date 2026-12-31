(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['DM', 'mil', 'centena', 'D', 'U'];
      var rods = '';
      for (var i = 0; i < 5; i++) {
        var x = 36 + i * 44;
        rods += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="92" stroke="#475569" stroke-width="2.4"/>';
        rods += '<text x="' + x + '" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + labels[i] + '</text>';
        var cnt = digits[i] || 0;
        for (var b = 0; b < cnt; b++) {
          var by = 86 - b * 7.6;
          rods += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="10" ry="3.4" fill="#0284C7" stroke="#0F172A" stroke-width="1"/>';
        }
      }
      return '<svg viewBox="0 0 248 124" width="236" height="118" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="14" y="92" width="220" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>' +
        rods +
      '</svg>';
    },

    // 2. 等分圓形分數圖（零文字劇透）
    fracPie: function (total, shaded) {
      var cx = 66, cy = 60, r = 46;
      var paths = '';
      for (var i = 0; i < total; i++) {
        var a1 = -Math.PI / 2 + (i / total) * Math.PI * 2;
        var a2 = -Math.PI / 2 + ((i + 1) / total) * Math.PI * 2;
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var lg = (a2 - a1) > Math.PI ? 1 : 0;
        paths += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + lg + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + (i < shaded ? '#38BDF8' : '#FFFFFF') + '" stroke="#1E293B" stroke-width="1.6"/>';
      }
      return '<svg viewBox="0 0 132 120" width="126" height="114" xmlns="http://www.w3.org/2000/svg">' + paths + '</svg>';
    },

    // 3. 毫米直尺量度圖（支援正常 0 cm 起量或斷尺 startCm 起量）
    ruler: function (startMm, lenMm, objName) {
      var endMm = startMm + lenMm;
      var maxCm = Math.max(7, Math.ceil(endMm / 10) + 1);
      var x0 = 24, pxPerMm = 220 / (maxCm * 10);
      var ticks = '';
      for (var mm = 0; mm <= maxCm * 10; mm++) {
        var x = x0 + mm * pxPerMm;
        var isCm = (mm % 10 === 0), isHalf = (mm % 5 === 0 && !isCm);
        var h = isCm ? 16 : (isHalf ? 11 : 6);
        ticks += '<line x1="' + x.toFixed(1) + '" y1="54" x2="' + x.toFixed(1) + '" y2="' + (54 + h) + '" stroke="#1E293B" stroke-width="' + (isCm ? '1.5' : '0.9') + '"/>';
        if (isCm) {
          ticks += '<text x="' + x.toFixed(1) + '" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + (mm / 10) + '</text>';
        }
      }
      var bx = x0 + startMm * pxPerMm, bw = lenMm * pxPerMm;
      return '<svg viewBox="0 0 272 96" width="260" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + bx.toFixed(1) + '" y="24" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'goma de borrar') + '</text>' +
        '<line x1="' + bx.toFixed(1) + '" y1="46" x2="' + bx.toFixed(1) + '" y2="54" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="2,2"/>' +
        '<line x1="' + (bx + bw).toFixed(1) + '" y1="46" x2="' + (bx + bw).toFixed(1) + '" y2="54" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="2,2"/>' +
        '<rect x="16" y="54" width="244" height="36" rx="3" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.6"/>' +
        ticks +
        '<text x="252" y="84" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">cm</text>' +
      '</svg>';
    },

    // 4. 24 小時電子鐘面
    clockDigital: function (timeStr) {
      return '<svg viewBox="0 0 180 70" width="168" height="66" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="14" y="10" width="152" height="50" rx="10" fill="#0F172A" stroke="#334155" stroke-width="2.5"/>' +
        '<text x="90" y="45" text-anchor="middle" font-size="26" font-weight="900" font-family="monospace" fill="#38BDF8">' + timeStr + '</text>' +
      '</svg>';
    },

    // 5. 量杯刻度圖（顯示液面高度，零數字答案劇透）
    beaker: function (maxMl, stepMl, valMl) {
      var x0 = 66, yBot = 104, h = 76, w = 88;
      var waterH = (valMl / maxMl) * h;
      var ticks = '';
      for (var v = stepMl; v <= maxMl; v += stepMl) {
        var py = yBot - (v / maxMl) * h;
        ticks += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + 14) + '" y2="' + py.toFixed(1) + '" stroke="#1E293B" stroke-width="1.4"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="800" fill="#334155">' + (v === 1000 ? '1 L' : (v + ' mL')) + '</text>';
      }
      return '<svg viewBox="0 0 200 120" width="188" height="114" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + x0 + '" y="' + (yBot - waterH).toFixed(1) + '" width="' + w + '" height="' + waterH.toFixed(1) + '" fill="#7DD3FC" opacity="0.82"/>' +
        '<line x1="' + x0 + '" y1="' + (yBot - waterH).toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + (yBot - waterH).toFixed(1) + '" stroke="#0284C7" stroke-width="2"/>' +
        '<path d="M ' + (x0 - 4) + ' 20 L ' + x0 + ' 26 L ' + x0 + ' ' + yBot + ' L ' + (x0 + w) + ' ' + yBot + ' L ' + (x0 + w) + ' 20" fill="none" stroke="#1E293B" stroke-width="2.2"/>' +
        ticks +
      '</svg>';
    },

    // 6. 圓形指針磅秤讀數圖（maxKg 通常為 2 kg 或 5 kg）
    scaleDial: function (maxKg, valG) {
      var cx = 74, cy = 66, r = 46;
      var ticks = '';
      var totalSub = maxKg * 10; // 每大格 1 kg，每小格 100 g
      for (var i = 0; i < totalSub; i++) {
        var ang = -Math.PI / 2 + (i / totalSub) * Math.PI * 2;
        var isMajor = (i % 10 === 0);
        var isHalf = (i % 5 === 0 && !isMajor);
        var rIn = isMajor ? (r - 11) : (isHalf ? (r - 8) : (r - 5));
        ticks += '<line x1="' + (cx + rIn * Math.cos(ang)).toFixed(1) + '" y1="' + (cy + rIn * Math.sin(ang)).toFixed(1) + '" x2="' + (cx + r * Math.cos(ang)).toFixed(1) + '" y2="' + (cy + r * Math.sin(ang)).toFixed(1) + '" stroke="#1E293B" stroke-width="' + (isMajor ? '1.8' : '1') + '"/>';
        if (isMajor) {
          var lx = cx + (r - 19) * Math.cos(ang), ly = cy + (r - 19) * Math.sin(ang) + 3.5;
          ticks += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">' + (i / 10) + '</text>';
        }
      }
      var pAng = -Math.PI / 2 + (valG / (maxKg * 1000)) * Math.PI * 2;
      var px = cx + (r - 12) * Math.cos(pAng), py = cy + (r - 12) * Math.sin(pAng);
      return '<svg viewBox="0 0 156 126" width="148" height="120" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        ticks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#DC2626" stroke-width="2.6"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1E293B"/>' +
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">kg</text>' +
      '</svg>';
    },

    // 7. 平行線與垂直線示意圖
    parallelLines: function (kind) {
      var s = '';
      if (kind === 'parallel') {
        s = '<line x1="30" y1="34" x2="180" y2="34" stroke="#0284C7" stroke-width="2.6"/>' +
            '<line x1="30" y1="74" x2="180" y2="74" stroke="#0284C7" stroke-width="2.6"/>' +
            '<text x="190" y="38" font-size="11" font-weight="800" fill="#0F172A">A</text>' +
            '<text x="190" y="78" font-size="11" font-weight="800" fill="#0F172A">B</text>';
      } else if (kind === 'perp') {
        s = '<line x1="36" y1="76" x2="180" y2="76" stroke="#1E293B" stroke-width="2.4"/>' +
            '<line x1="108" y1="18" x2="108" y2="90" stroke="#DC2626" stroke-width="2.4"/>' +
            '<rect x="108" y="64" width="12" height="12" fill="none" stroke="#1E293B" stroke-width="1.5"/>';
      } else if (kind === 'converge') {
        s = '<line x1="30" y1="26" x2="180" y2="44" stroke="#059669" stroke-width="2.5"/>' +
            '<line x1="30" y1="84" x2="180" y2="62" stroke="#059669" stroke-width="2.5"/>';
      } else {
        // 梯形標四條邊 A,B,C,D
        s = '<polygon points="70,22 146,22 178,86 38,86" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Arriba A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Abajo C</text>' +
            '<text x="44" y="54" text-anchor="end" font-size="10.5" font-weight="800" fill="#475569">B</text>' +
            '<text x="172" y="54" font-size="10.5" font-weight="800" fill="#475569">D</text>';
      }
      return '<svg viewBox="0 0 212 108" width="200" height="102" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 8. 三角形邊長與直角圖（equi / iso / right / isoRight / scalene）
    triFig: function (kind, a, b, c) {
      var s = '';
      if (kind === 'right' || kind === 'isoRight') {
        s = '<polygon points="56,20 56,92 164,92" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
            '<rect x="56" y="81" width="11" height="11" fill="none" stroke="#1E293B" stroke-width="1.5"/>' +
            '<text x="48" y="60" text-anchor="end" font-size="11" font-weight="800" fill="#0F172A">' + a + ' cm</text>' +
            '<text x="110" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + b + ' cm</text>' +
            (c ? '<text x="122" y="50" font-size="11" font-weight="800" fill="#475569">' + c + ' cm</text>' : '');
      } else {
        s = '<polygon points="108,18 172,94 44,94" fill="' + (kind === 'equi' ? '#DCFCE7' : '#FEF3C7') + '" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="66" y="54" text-anchor="end" font-size="11" font-weight="800" fill="#0F172A">' + a + ' cm</text>' +
            '<text x="150" y="54" font-size="11" font-weight="800" fill="#0F172A">' + b + ' cm</text>' +
            '<text x="108" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">' + c + ' cm</text>';
      }
      return '<svg viewBox="0 0 218 118" width="206" height="112" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 9. 3x3 地圖網格（上北下南）
    gridMap: function (items) {
      var order = [
        [items[0], items[1], items[2]],
        [items[3], items[4], items[5]],
        [items[6], items[7], items[8]]
      ];
      var cells = '';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var x = 16 + c * 74, y = 12 + r * 36;
          cells += '<rect x="' + x + '" y="' + y + '" width="72" height="34" rx="4" fill="' + (r === 1 && c === 1 ? '#FEF3C7' : '#F8FAFC') + '" stroke="#475569" stroke-width="1.3"/>' +
            '<text x="' + (x + 36) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + order[r][c] + '</text>';
        }
      }
      var north = '<line x1="262" y1="54" x2="262" y2="24" stroke="#DC2626" stroke-width="2.2"/>' +
        '<polygon points="262,18 257,28 267,28" fill="#DC2626"/>' +
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norte</text>';
      return '<svg viewBox="0 0 286 126" width="274" height="120" xmlns="http://www.w3.org/2000/svg">' + cells + north + '</svg>';
    },

    // 10. 小數值棒形圖（一格代表 1 / 2 / 5，支援半格！柱頂可選擇不顯示數字考刻度讀圖）
    barSmall: function (cats, vals, yMax, yStep, unit, hideNums) {
      var x0 = 44, y0 = 104, w = 248, h = 78;
      var grid = '';
      for (var y = 0; y <= yMax; y += yStep) {
        var py = y0 - (y / yMax) * h;
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#CBD5E1" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">' + y + '</text>';
      }
      var grpW = w / cats.length;
      var cols = ['#0284C7', '#059669', '#D97706', '#7C3AED'];
      var bars = cats.map(function (c, i) {
        var gx = x0 + i * grpW + grpW / 2;
        var bh = (vals[i] / yMax) * h;
        return '<rect x="' + (gx - 15).toFixed(1) + '" y="' + (y0 - bh).toFixed(1) + '" width="30" height="' + bh.toFixed(1) + '" fill="' + cols[i % cols.length] + '" opacity="0.88" stroke="#1E293B" stroke-width="1.2"/>' +
          (hideNums ? '' : '<text x="' + gx.toFixed(1) + '" y="' + (y0 - bh - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + vals[i] + '</text>') +
          '<text x="' + gx.toFixed(1) + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">' + c + '</text>';
      }).join('');
      return '<svg viewBox="0 0 306 126" width="292" height="120" xmlns="http://www.w3.org/2000/svg">' +
        grid +
        '<line x1="' + x0 + '" y1="18" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        bars +
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Personas') + '</text>' +
      '</svg>';
    }
  };

  H.SVG3 = SVG3;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P3 Topics 01–06（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 01: MATH-P3-01-NUM5D     五位數的認識（10000 至 99999 的位值與讀寫）
   - 02: MATH-P3-02-EST4D     四位數加減與估算（跨位進退位與整百／整千估算）
   - 03: MATH-P3-03-MUL1      乘法（一）：一位數乘兩位數／三位數
   - 04: MATH-P3-04-DIV1      除法（一）：兩位數／三位數除以一位數（含商中間補 0）
   - 05: MATH-P3-05-MIXEDOPS  四則混合計算（一）：先乘除後加減與圓括號
   - 06: MATH-P3-06-FRAC1     分數（一）：整體的部分、同分母／同分子分數比較
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Observa las cuentas del ábaco en la imagen y escribe el número de cinco cifras que representa (en cifras):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Cuenta de izquierda a derecha las cuentas en las varillas de DM, UM, C, D y U (pon 0 en las vacías) y se obtiene ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'Treinta mil cuatrocientos cinco', 'Tres mil cuatrocientos cinco', 'Treinta mil cuatrocientos cincuenta', 'Treinta y cuatro mil cinco'],
        ['50 082', 'Cincuenta mil ochenta y dos', 'Cincuenta mil cero ochenta y dos', 'Cincuenta mil ochocientos dos', 'Cincuenta y ocho mil dos'],
        ['74 006', 'Setenta y cuatro mil seis', 'Setenta y cuatro mil cero seis', 'Setenta mil cuatrocientos seis', 'Siete mil cuatrocientos seis'],
        ['80 310', 'Ochenta mil trescientos diez', 'Ocho mil trescientos diez', 'Ochenta mil trescientos uno', 'Ochenta y tres mil diez']
      ]);
      return H.mkQ(1, 'Lee el número de cinco cifras « ' + pack[0] + ' » con palabras (en letras):',
        pack[1], [pack[2], pack[3], pack[4]],
        'En la lectura de números, los ceros seguidos o al final no se pronuncian aparte, así que se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['Cuarenta mil sesenta', '40 060', '40 600', '4 060', '40 006'],
        ['Sesenta y cinco mil tres', '65 003', '65 030', '60 503', '6 503'],
        ['Noventa mil ochocientos uno', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » en cifras:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alinea las cinco posiciones (DM, UM, C, D, U) y pon 0 en las vacías para obtener ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + d1 + ' » ¿qué posición ocupa?',
        'Decenas de millar', ['Unidades de millar', 'Centenas', 'Centenas de millar'],
        'La 5.ª cifra desde la derecha son las decenas de millar, así que el ' + d1 + ' está en las decenas de millar.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + a + ' », ¿qué valor representa?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' está en las decenas de millar y representa ' + a + ' decenas de millar, es decir, ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Calcula: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'No hay cifras en las unidades de millar ni en las decenas, así que se pone 0 y se obtiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 equivale a ¿cuántos « ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 monedas' : '10 números', isHun ? ['10 números', '1 000', '10 000'] : ['100 monedas', '1 000', '1 moneda'],
        isHun ? '100 × 100 = 10 000, así que hay 100 grupos de 100.' : '10 × 1 000 = 10 000, así que hay 10 grupos de 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Cuenta hacia delante sumando 1 000 cada vez según el patrón: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. ¿Qué número debe ir en el recuadro?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Suma 1 a las unidades de millar y se obtiene ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Compara « ' + a + ' » y « ' + b + ' », ¿qué número es mayor?',
        String(b), [String(a), 'Ambos números son iguales', 'No se pueden comparar'],
        'Las decenas de millar son iguales; compara las unidades de millar: ' + b + ' tiene un 1 en las unidades de millar, que es mayor que ' + a + ' que tiene un 0 en las unidades de millar, así que ' + b + ' es mayor.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '¿Cuánto mayor es «el menor número de cinco cifras» que «el mayor número de cuatro cifras»?',
        '1', ['10', '100', '1 000'],
        'El menor número de cinco cifras es 10 000 y el mayor de cuatro cifras es 9 999; la diferencia es 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, '¿Cuál es el mayor número par de cinco cifras?',
        '99 998', ['99 999', '98 764', '10 000'],
        'El mayor número de cinco cifras es 99 999 (impar); al restar 1 se obtiene el mayor número par de cinco cifras: 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Un número está formado por ' + w + ' decenas de millar y ' + h + ' centenas. ¿Qué número es?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' decenas de millar son ' + (w * 10000) + '，' + h + ' centenas son ' + (h * 100) + ', en total son ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, '¿Al leer cuál de los siguientes números de cinco cifras [no hace falta decir ningún «cero»]?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Solo los 0 finales no se leen: 45 000 se lee «cuarenta y cinco mil»; los otros tres números tienen ceros intermedios y hay que leer «cero».',
        { mode: 'mc', trap: 'Leer ceros intermedios, omitir ceros finales' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Usa las tarjetas con los dígitos «0, 2, 5, 7, 9» una sola vez cada una para formar el [menor número de cinco cifras]. ¿Cuál es la respuesta? (¡Cuidado: la primera cifra no puede ser 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'En las decenas de millar no puede ir el 0, así que ponemos primero el menor dígito distinto de cero (2), inmediatamente el 0 en las unidades de millar, y ordenamos el resto de menor a mayor: ¡20 579!',
        { mode: 'fill', trap: 'La primera cifra del menor número de 5 cifras no puede ser 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Usa las tarjetas con los dígitos «0, 3, 4, 7, 8» una sola vez cada una para formar el [mayor número impar de cinco cifras]. ¿Cuál es la respuesta?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Primero ordenamos de mayor a menor para obtener 87 430 (par), pero el problema pide un número «impar», así que movemos el menor dígito impar (3) a las unidades: ¡87 403!',
        { mode: 'fill', trap: 'Ajustar las unidades al formar el mayor impar de 5 cifras' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'En un ábaco de cinco varillas (DM, UM, C, D, U), si colocas las [5 cuentas] en total, ¿cuál es el «menor número de cinco cifras» que puedes representar?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Las decenas de millar de un número de cinco cifras deben tener al menos 1 cuenta, y las 4 restantes van todas en las unidades para que sea el menor: ¡10 004!',
        { mode: 'fill', trap: 'Menor número de 5 cifras en ábaco (dejar 1 cuenta en DM)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordena «60 509, 65 009, 60 590, 65 090» de [mayor a menor] (solo puntúa si todo es correcto):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Compara primero las unidades de millar (5 > 0) y luego las decenas y unidades: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Ordenar números de 5 cifras con dígitos similares' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'De los cuatro números « ' + num + ' », ¿cuál es la [diferencia] entre el valor del « ' + d + ' » en las decenas de millar y el « ' + d + ' » en las centenas?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'En las decenas de millar: ' + d + ' representa ' + (d * 10000) + ', y en las centenas: ' + d + ' representa ' + (d * 100) + ', y la diferencia es ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Diferencia de valor posicional del mismo dígito (¡no es 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Reto) Empezando desde « ' + n + ' », si cuentas hacia atrás de 1 en 1 un total de ' + back + ' veces (es decir, ' + n + ' − ' + back + '), ¿a qué número de cinco cifras llegarás?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Resta con llevadas sucesivas cruzando la decena de millar: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Resta con llevadas sucesivas cruzando la decena de millar (completar 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Reto) Usa las tarjetas con los dígitos «1, 4, 6, 8, 9» una sola vez cada una para formar un número de cinco cifras [lo más cercano posible a 50 000]. ¿Cuál es la respuesta?',
        '49 861', ['61 489', '48 961', '49 681'],
        'El menor más cercano a 50 000 es 49 861 (diferencia de solo 139); el mayor más cercano es 61 489 (diferencia de 11 489), ¡así que 49 861 es el más cercano!',
        { mode: 'mc', trap: 'Comparar candidatos por encima y por debajo del número objetivo' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Alinea desde las unidades y suma con llevadas: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Alinea las cifras y resta con llevadas desde las unidades: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', y sumamos ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'De izquierda a derecha: ' + a + ' − ' + b + ' = ' + (a - b) + ', y sumamos ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, '¿Cuál de los siguientes millares exactos está más cerca del resultado de « ' + a + ' + ' + b + ' »?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Estima « ' + a + ' − ' + b + ' », ¿a qué número se acerca más el resultado?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', la resta es aproximadamente ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' = (¡fíjate en alinear unidades con unidades!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Alinea las centenas del número de tres cifras con las del de cuatro cifras y suma: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Suma primero considerando 998 como 1000, y luego resta los 2 que sumaste de más: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Papá gastó ' + p1 + ' € en una tableta y ' + p2 + ' € en una impresora. ¿Cuánto debe pagar en total?',
        tot + ' €', [(tot - 100) + ' €', (tot + 100) + ' €', Math.abs(p1 - p2) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'A la feria del libro entraron el sábado ' + sat + ' personas y el domingo ' + sun + ' personas. ¿Cuántas personas más entraron el sábado que el domingo?',
        diff + ' personas', [(sat + sun) + ' personas', (diff + 100) + ' personas', (diff - 100) + ' personas'],
        sat + ' − ' + sun + ' = ' + diff + ' alumnos.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Completa el espacio: □ + ' + a + ' = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Mamá lleva 4 000 € y quiere gastar ' + p1 + ' € en un escritorio y ' + p2 + ' € en una estantería. Estima: ¿tiene suficiente dinero? ¿Cuánto le sobra o le falta?',
        'Suficiente, sobran 60 €', ['Insuficiente, faltan 60 €', 'Suficiente, sobran 160 €', 'Insuficiente, faltan 140 €'],
        '1 890 + 2 050 = 3 940 € < 4 000 €; es suficiente y sobran 4 000 - 3 940 = 60 €.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Calcula: ' + th + ' − ' + sub + ' = (¡Cuidado con las llevadas sucesivas entre varios ceros!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Pide prestado 1 a las unidades de millar para formar 990 + 10 (9 centenas, 9 decenas, 10 unidades) y resta cifra a cifra: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Olvidar cambiar los ceros intermedios a 9 al restar a un millar exacto' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Si no alcanza en las unidades, pide 1 a las unidades de millar; las centenas y decenas pasan de 0 a 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Pedir prestado saltando dos ceros intermedios' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'El huerto cosechó este año ' + a + ' manzanas, que son ' + diff + ' «más» que el año pasado. ¿Cuántas manzanas cosechó el año pasado?',
        b + ' manzanas', [(a + diff) + ' manzanas', (b + 100) + ' manzanas', (b - 100) + ' manzanas'],
        'Este año hay más que el pasado, así que el año pasado hubo menos; se usa la resta: ' + a + ' − ' + diff + ' = ' + b + ' manzanas (¡no sumes solo por ver la palabra «más»!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "más" y restar' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Calcula: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Calcula primero lo de dentro del paréntesis: ' + b + ' + ' + c + ' = ' + (b + c) + ', y luego calcula ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'No cambiar el signo al quitar el paréntesis tras un signo menos' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Sustraendo = Minuendo - Diferencia: ' + a + ' − ' + b + ' = ' + x + ' (¡no uses la suma por error!).',
        { mode: 'fill', trap: 'Usar la suma por error al buscar el sustraendo desconocido' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Un coche de juguete cuesta 1 820 € y un barco a escala cuesta 2 140 €. Si quieres asegurarte rápidamente de que con 4 000 € «te alcanzará seguro», ¿cómo conviene estimar ambos precios?',
        'Redondear ambos al alza (1 900 + 2 200 = 4 100, o sumar exactamente hasta las decenas: 1 820 + 2 140 = 3 960)',
        ['Redondear ambos a la baja a 1 000 + 2 000 = 3 000 para asegurar que alcanza', 'Basta con estimar cualquier número al azar', 'Sumar solo las cifras de las unidades de millar'],
        'Para saber si «el dinero alcanzará seguro», redondear a la baja subestima el precio total y puede hacer que falte dinero; ¡es más seguro redondear al alza (o calcular exacto)!',
        { mode: 'mc', trap: 'Dirección de estimación del presupuesto (redondear a la baja induce a error)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Problema con operación combinada) En una tienda de electrodomésticos descuentan ' + disc + ' € por compras de 2 500 € o más. El Sr. López gastó ' + p1 + ' € en una aspiradora y ' + p2 + ' € en un ventilador, y pagó con 4 000 €. ¿Cuánto cambio debe recibir? (Debes escribir una operación con paréntesis)',
        change + ' €', [net + ' €', (paid - p1 - p2) + ' €', (change - disc) + ' €'],
        'Operación: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' $.',
        { mode: 'word', trap: 'Descuento por compra mínima y cambio con paréntesis' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Problema con operación combinada) En una caminata benéfica, el colegio A recaudó ' + a + ' €, el colegio B recaudó ' + d1 + ' € menos que el colegio A, y el colegio C recaudó ' + d2 + ' € más que el colegio B. ¿Cuánto recaudaron los tres colegios en total?',
        tot + ' €', [(a + b) + ' €', (a + (a - d1) + (a + d2)) + ' €', (tot - d1) + ' €'],
        'Colegio B = ' + a + ' − ' + d1 + ' = ' + b + ' €; Colegio C = ' + b + ' + ' + d2 + ' = ' + c + ' €; total de los tres colegios = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' € (¡fíjate en que el colegio C recaudó más que el «colegio B», no que el A!).',
        { mode: 'word', trap: 'Identificar bien el término de comparación en comparaciones encadenadas' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Cálculo vertical por descomposición: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Multiplica cifra a cifra desde las unidades y suma las llevadas: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Calcula: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Calcula primero ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', y añade 2 ceros al final para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' = (¡cuidado: la decena es 0 y debe sumar la llevada de las unidades!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Unidades: ' + u + ' × ' + k + ' = ' + (u * k) + ' (llevas ' + Math.floor(u * k / 10) + '), decenas 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', centenas ' + h + ' × ' + k + ' = ' + (h * k) + ', dando ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Calcula primero ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', añade 0 al final para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Calcula: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Cualquier número multiplicado por 0 es 0, y multiplicado por 1 da el mismo número; por tanto, 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Calcula primero ' + a + ' × ' + b + ' = ' + (a * b) + ', y luego multiplica por ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Estima « ' + a + ' × ' + k + ' », ¿a qué número se acerca más el resultado?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', la estimación es aproximadamente ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'El departamento de Educación Física compró ' + q + ' piezas ' + item + ', cada unidad cuesta ' + p + ' dólares. ¿Cuántos dólares debe pagar en total?',
        tot + ' €', [(tot + p) + ' €', (tot - 10) + ' €', (p + q) + ' €'],
        p + ' × ' + q + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Si lees cada día ' + pages + ' páginas de un libro de cuentos, ¿cuántas páginas lees en una semana (7 días)?',
        tot + ' páginas', [(pages * 5) + ' páginas', (tot + pages) + ' páginas', (pages + 7) + ' páginas'],
        pages + ' × 7 = ' + tot + ' páginas.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Usa la descomposición para calcular « ' + a + ' × ' + k + ' »; ¿en qué dos multiplicaciones sumadas se puede descomponer?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Descompón ' + a + ' se descompone en ' + tens + ' + ' + ones + ', multiplicando cada parte por ' + k + ' y luego sumando.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'La caja pequeña tiene ' + a + ' bloques, y la caja grande tiene ' + k + ' veces esa cantidad. ¿Cuántos bloques tiene la caja grande?',
        b + ' puntos', [(a + k) + ' puntos', (b + a) + ' puntos', (b - a) + ' puntos'],
        a + ' × ' + k + ' = ' + b + ' puntos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2 monedas', '900'], [450, 2, '2 monedas', '900']]);
      return H.mkQ(2, '¿Cuántos «0» hay al final del producto de « ' + pack[0] + ' × ' + pack[1] + ' »?',
        pack[2], ['1 moneda', pack[2] === '3' ? '2 monedas' : '3', '4 números'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', por lo que al final hay ' + pack[2] + ' ceros (¡no mires solo el 0 original del factor!).',
        { mode: 'mc', trap: 'Cero adicional al final por multiplicación de últimas cifras' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Compara «0 × 999» y «0 + 999». ¿Cuál da un resultado mayor y por cuánto?',
        '0 + 999 es mayor por 999', ['Son iguales', '0 × 999 es mayor por 999', '0 + 999 es mayor por 1'],
        '0 × 999 = 0, pero 0 + 999 = 999; ¡la diferencia es 999!', { mode: 'mc', trap: 'Confundir la multiplicación y la suma con 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' y ' + friends + ' amigos compran juntos vales de bufé; cada vale cuesta ' + price + ' €. ¿Cuánto deben pagar todos en total?',
        tot + ' €', [(friends * price) + ' €', (tot + price) + ' €', (price * 2) + ' €'],
        'Total de personas = ' + name + ' (1 persona) + ' + friends + ' amigos = ' + people + ' personas; pagan en total ' + price + ' × ' + people + ' = ' + tot + ' dólares!',
        { mode: 'fill', trap: 'Protagonista y N amigos (olvidar contar al protagonista)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'En la cesta hay ' + a + ' manzanas, y el número de naranjas es ' + k + ' veces el de manzanas. ¿Cuántas frutas hay [en total entre manzanas y naranjas] en la cesta?',
        tot + ' manzanas', [(a * k) + ' manzanas', (a * (k - 1)) + ' manzanas', (a + k) + ' manzanas'],
        'Naranjas = ' + a + ' × ' + k + ' = ' + (a * k) + ' ; en total = ' + a + ' + ' + (a * k) + ' = ' + tot + ' frutas (¡no respondas solo el número de naranjas!).',
        { mode: 'fill', trap: 'Olvidar sumar la cantidad original en problemas de suma y múltiplos' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Para que el producto de «□35 × 3» sea un [número de cuatro cifras], ¿cuál es el menor dígito que debe ir en el recuadro □?',
        '4', ['3', '5', '2'],
        'Si pones 3: 335 × 3 = 1 005 (¡cuatro cifras! ¡Un momento! ¡335 × 3 = 1005 ya tiene cuatro cifras!). ¡Comprueba con cuidado!',
        { mode: 'fill', trap: 'La llevada a las centenas supera justo el millar' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Una piscina olímpica mide 50 m de largo. Mateo nadó ' + roundTrips + ' recorridos de «ida y vuelta». ¿Cuántos metros nadó en total?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 ida y vuelta = 50 × 2 = 100 m; ' + roundTrips + ' idas y vueltas = 100 × ' + roundTrips + ' = ' + ans + ' metros.',
        { mode: 'fill', trap: 'Olvidar multiplicar por 2 en trayectos de ida y vuelta' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Problema con operación combinada) Papá lleva 500 € para comprar ' + q + ' piezas ' + item + ', cada unidad cuesta ' + p + ' €. ¿Cuánto cambio debe recibir?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + 10) + ' €'],
        'Operación: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' $.',
        { mode: 'word', trap: 'Multiplicación combinada con cálculo del cambio' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Reto) Usa las tarjetas con los dígitos «2, 5, 7, 9» una sola vez cada una para formar una multiplicación de «número de tres cifras × número de una cifra» cuyo producto sea [el mayor posible]. ¿Cuál es ese producto máximo?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Pon la mayor cifra (9) como multiplicador de una cifra y ordena el resto de mayor a menor: 752 × 9 = 6 768; comparado con 952 × 7 = 6 664, ¡el mayor producto es 752 × 9 = 6 768!',
        { mode: 'mc', trap: 'Coloca la cifra mayor como multiplicador de 1 cifra para obtener el mayor producto' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Para que el producto de «□25 × 3» sea un 【número de 4 cifras】, ¿qué cifra mínima debe ir en □?',
      '4', ['3', '5', '2'],
      'Con 3: 325 × 3 = 975 (sigue siendo de 3 cifras); con 4: 425 × 3 = 1 275 (4 cifras), ¡así que el mínimo es 4!',
      { mode: 'fill', trap: 'Comprobación del límite entre 3 y 4 cifras' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Comprobación: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Prueba el cociente cifra a cifra empezando por las centenas: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Las centenas no alcanzan; toma las dos primeras cifras y divide entre ' + d + ', escribe el cociente en las decenas: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escribe el cociente y el resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Calcula primero ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', el 0 de las unidades entre ' + d + ' da 0 en el cociente, se obtiene ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcula: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Sin solución'],
        'Reparte 0 en partes iguales en ' + d + ' partes: cada parte es 0 (atención: 0 no puede ser divisor, pero sí dividendo).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Sin hacer la división en columna, indica cuántas cifras tiene el cociente de « ' + n + ' ÷ ' + d + ' ».',
        '2 cifras', ['3 cifras', '1 cifra', '4 cifras'],
        'La cifra de las centenas del dividendo ' + Math.floor(n / 100) + ' es menor que el divisor ' + d + ', por lo que el cociente tiene 2 cifras.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un número dividido entre ' + d + ' y el cociente es ' + q + ', con resto ' + r + '. ¿Cuál es este número?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividendo = divisor × cociente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'En «□ ÷ ' + d + ' = 48 … ★», ¿cuál es el mayor valor posible del resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'El resto debe ser menor que el divisor, así que el resto máximo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Descompón ' + tot + ' lápices se reparten en partes iguales entre ' + boxes + ' clases. ¿Cuántos lápices recibe cada clase?',
        each + ' lápices', [(each + 10) + ' lápices', (each - 1) + ' lápices', (tot - boxes) + ' lápices'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' lápices.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Al comprar ' + n + ' unidades iguales de ' + item + ' cuestan en total ' + tot + ' euros. ¿Cuántos euros cuesta cada unidad de ' + item + '?',
        p + ' €', [(p + 2) + ' €', (p - 2) + ' €', (tot + n) + ' €'],
        tot + ' ÷ ' + n + ' = ' + p + ' $.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' En una semana (7 días) leyó un total de ' + tot + ' páginas de un libro. ¿Cuántas páginas leyó de media cada día?',
        perDay + ' páginas', [(perDay + 2) + ' páginas', (perDay - 2) + ' páginas', (tot - 7) + ' páginas'],
        tot + ' ÷ 7 = ' + perDay + ' páginas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Calcula: ' + n + ' ÷ ' + d + ' = (Trampa muy frecuente: ¡cuidado con poner 0 si las decenas no alcanzan!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Cociente en las centenas: ' + h + ' ; después, la cifra de las decenas es menor que ' + d + ' y no alcanza para 1; hay que escribir «0» en las decenas y bajar las unidades para obtener ' + q + ' (¡no olvides el 0 y escribas ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Olvidar el 0 intermedio en el cociente cuando no alcanza' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Calcula: ' + n + ' ÷ ' + d + ' = (Escribe el cociente y el resto; ¡cuidado con las unidades del cociente!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'El resto en las unidades ' + r + ' no alcanza para dividir; hay que poner «0» en las unidades del cociente y se obtiene ' + q + ' … ' + r + ' (¡no escribas ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Olvidar el 0 final en el cociente cuando no alcanza' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'A la fiesta asisten ' + people + ' padres y madres en total, y en cada mesa larga caben como máximo ' + cap + ' personas. ¿Cuántas mesas largas hacen falta como mínimo?',
        (full + 1) + ' pegatinas', [full + ' pegatinas', (full + 2) + ' pegatinas', r + ' pegatinas'],
        people + ' ÷ ' + cap + ' = ' + full + ' (pegatinas) … ' + r + ' (personas); las ' + r + ' personas sobrantes aún necesitan 1 mesa más (redondeo por exceso), en total hacen falta ' + (full + 1) + ' pegatinas.',
        { mode: 'fill', trap: 'Lógica del resto: redondeo por exceso (mínimo necesario)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Con ' + need + ' cm de cinta sirven para hacer 1 lazo. Si hay una cinta de ' + tot + ' cm de largo, ¿cuántos lazos completos se pueden hacer como máximo?',
        q + ' manzanas', [(q + 1) + ' manzanas', r + ' manzanas', (q - 1) + ' manzanas'],
        tot + ' ÷ ' + need + ' = ' + q + ' (lazos) … ' + r + ' (cm); sobran ' + r + ' cm, que no alcanzan para 1 lazo (truncamiento); como máximo se hacen ' + q + ' manzanas.',
        { mode: 'fill', trap: 'Lógica del resto: truncamiento (máximo posible)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Para que el cociente de «□45 ÷ ' + d + ' » sea un 【número de 3 cifras】, ¿qué cifra mínima debe ir en □?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Para que el cociente tenga 3 cifras, las centenas deben ser mayores o iguales que el divisor ' + d + ', así que el mínimo es ' + d + '。',
        { mode: 'fill', trap: 'Si las centenas igualan al divisor, ya alcanza para cociente 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'En una granja hay ' + a + ' gallinas, y el número de gallinas es ' + k + ' veces el de patos. ¿Cuántos patos hay en la granja?',
        b + ' huevos', [(a * k) + ' huevos', (a - k) + ' huevos', (b + k) + ' huevos'],
        'Hay más gallinas que patos; para hallar los patos se divide: ' + a + ' ÷ ' + k + ' = ' + b + ' patos (¡no multipliques solo por ver «veces»!).',
        { mode: 'fill', trap: 'Error al multiplicar en problemas inversos de «veces»' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Problema con operación) Una panadería horneó ' + tot + ' tartaletas de huevo y las empaqueta de ' + box + ' en una caja. (1) ¿Cuántas cajas se pueden llenar como máximo? (2) Para llenar una caja más con las tartaletas sobrantes, ¿cuántas más hay que hornear? (Responde a la pregunta (2))',
        need + ' manzanas', [r + ' manzanas', (full + 1) + ' manzanas', (box + r) + ' manzanas'],
        tot + ' ÷ ' + box + ' = ' + full + ' (cajas) … ' + r + ' (uds.); sobran ' + r + ' tartaletas, así que faltan ' + box + ' − ' + r + ' = ' + need + ' más para llenar otra caja.',
        { mode: 'word', trap: 'Completar el resto (divisor menos resto)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Problema con operación) ' + p[0] + ' escribió en ' + t1 + ' minutos ' + w1 + ' palabras, y ' + p[1] + ' escribió en ' + t2 + ' minutos ' + w2 + ' palabras. ¿Quién escribe más rápido? ¿Cuántas palabras más escribe de media por minuto?',
        p[1] + ' es más rápido/a, con 6 palabras más por minuto', [p[0] + ' es más rápido/a, con 6 palabras más por minuto', p[1] + ' es más rápido/a, con ' + (w2 - w1) + ' palabras más por minuto', 'Los dos igual de rápido'],
        p[0] + ' por minuto: ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' palabras; ' + p[1] + ' por minuto: ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' palabras; ' + p[1] + ' diferencia por minuto: ' + r2 + ' − ' + r1 + ' = 6 palabras.',
        { mode: 'word', trap: 'Para comparar ritmos, primero divide entre el tiempo para hallar la cantidad por minuto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Primero multiplica y luego suma: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Primero calcula la multiplicación ' + b + ' × ' + c + ' = ' + (b * c) + ', y luego calcula ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Primero divide y luego suma: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Primero divide y luego resta: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Primero calcula lo que está entre paréntesis: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Primero calcula lo de dentro del paréntesis: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Calcula: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Primero calcula lo de dentro del paréntesis: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Calcula: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Primero calcula lo de dentro del paréntesis: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Primero multiplica y luego suma: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Primero calcula las dos multiplicaciones: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Al calcular la operación combinada «80 − (12 + 8) × 3», ¿qué parte se debe calcular primero?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Regla de operaciones combinadas: «primero los paréntesis, luego multiplicaciones y divisiones, después sumas y restas», así que el primer paso es calcular 12 + 8 dentro del paréntesis.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Tiene 150 euros y compró ' + q + ' cajas de galletas a ' + p + ' euros cada caja. ¿Cuántos euros le quedan?',
        ans + ' €', [(p * q) + ' €', ((paid - p) * q) + ' €', (ans + p) + ' €'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' $.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Calcula: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (¡recuerda que dentro del paréntesis también se multiplica antes de sumar!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Dentro del paréntesis, primero multiplica y luego suma: ' + a + ' + ' + (b * c) + ' = ' + inner + '; luego calcula ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Olvidar multiplicar y dividir antes de sumar y restar dentro del paréntesis' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ ' + b + ' × ' + c + ' = (¡cuidado: multiplicación y división tienen la misma prioridad y se hacen de izquierda a derecha!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', y luego multiplica por ' + c + ' para obtener ' + ans + ' (¡no multipliques primero ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Error al hacer primero la multiplicación de la derecha en operaciones de igual prioridad' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Al combinar «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » y «② ' + (a + b) + ' ÷ ' + c + ' » en una sola operación combinada, ¿cuál de las siguientes opciones es correcta?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Para sumar antes de dividir, hay que poner la suma entre paréntesis: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Olvidar poner paréntesis al combinar en una operación combinada' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Compara « ' + a + ' + ' + b + ' × ' + c + ' » y «(' + a + ' + ' + b + ') × ' + c + ' », ¿cuál es la diferencia entre los dos resultados?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Sin paréntesis = ' + (a + b * c) + '; con paréntesis = ' + target + '; diferencia: ' + (target - (a + b * c)) + ' (¡así se ve que nunca hay que olvidar los paréntesis!).',
        { mode: 'fill', trap: 'Diferencia en el resultado con o sin paréntesis' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, '¿En cuál de las siguientes operaciones «no cambia» el resultado si se quitan los paréntesis?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'En «8 × 6 + 25» ya se multiplica antes de sumar, por lo que los paréntesis de (8 × 6) sobran y el resultado no cambia. En las otras tres opciones, quitar los paréntesis cambia el orden de las operaciones.',
        { mode: 'mc', trap: 'Distinguir paréntesis necesarios de paréntesis innecesarios' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Un paquete de pañuelos suelto cuesta ' + pSingle + ' euros, y un pack oferta de 4 paquetes cuesta en total ' + packP + ' euros. Al comprar el pack oferta, ¿cuántos euros sale más barato cada paquete de media?',
        savePerOne + ' €', ['12 euros', (packP / packN) + ' €', (savePerOne + 2) + ' €'],
        'Operación: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' euros (¡no respondas que ahorras 12 euros en total!).',
        { mode: 'fill', trap: 'Pregunta el ahorro medio por unidad, no el ahorro total' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Problema con operación combinada: usa paréntesis) ' + name + ' tiene ' + a + ' caramelos de fresa y ' + b + ' caramelos de limón. Mezcla todos los caramelos y los reparte en partes iguales entre ' + kids + ' compañeros. ¿Cuántos caramelos recibe cada compañero?',
        each + ' puntos', [Math.round(a + b / kids) + ' puntos', (a + b) + ' puntos', (each + 2) + ' puntos'],
        'Operación combinada: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' puntos.',
        { mode: 'word', trap: 'Es obligatorio usar paréntesis en la operación (si la expresión está mal, 0 puntos)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Problema con operación) La entrada de adulto a la exposición cuesta ' + pAdult + ' euros y la de niño cuesta ' + pKid + ' euros. El señor y la señora García entran con sus 3 hijos y pagan con 300 euros. ¿Cuántos euros les tienen que devolver?',
        change + ' €', [tot + ' €', (paid - pAdult - pKid * 3) + ' €', (change + pAdult) + ' €'],
        'Hay 2 adultos (¡el señor y la señora García!): 300 − (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' $.',
        { mode: 'word', trap: 'Número oculto de personas (señor y señora = 2 adultos)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'El círculo de la figura está dividido en partes iguales. ¿Qué fracción del total representa la parte coloreada?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'El círculo está dividido en ' + d + ' partes iguales (denominador) y hay ' + n + ' partes coloreadas (numerador), es decir, ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'tres séptimos', 'siete tercios', 'tres sieteavos', 'tres siete'], ['5/8', 'cinco octavos', 'ocho quintos', 'cinco ochoavos', 'cinco octavos'], ['4/9', 'cuatro novenos', 'nueve cuartos', 'cuatro nueveavos', 'nueve de cuatro']]);
      return H.mkQ(1, '¿Cómo se lee correctamente la fracción « ' + pack[0] + ' »?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Al leer una fracción, primero se lee el numerador y luego el denominador: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'En la fracción « ' + n + '/' + d + ' », ¿cuáles son el numerador y el denominador?',
        'El numerador es ' + n + ' y el denominador es ' + d,
        ['El numerador es ' + d + ' y el denominador es ' + n, 'El numerador es ' + (d - n) + ' y el denominador es ' + d, 'El numerador es 1 y el denominador es ' + d],
        'El número sobre la raya de fracción es el numerador (' + n + ') y el de abajo es el denominador (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Compara « ' + a + '/' + d + ' » y « ' + b + '/' + d + ' », ¿qué fracción es mayor?',
        b + '/' + d, [a + '/' + d, 'Son iguales', 'No se pueden comparar'],
        'Con el mismo denominador, cuanto mayor es el numerador, mayor es la fracción: ' + b + ' ＞ ' + a + ', por lo tanto ' + b + '/' + d + ' es mayor.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Compara « ' + n + '/' + d1 + ' » y « ' + n + '/' + d2 + ' », ¿qué fracción es mayor?',
        n + '/' + d1, [n + '/' + d2, 'Son iguales', 'No se pueden comparar'],
        '¡Cuanto menos partes se corte un pastel, más grande es cada parte! Con el mismo numerador, cuanto menor es el denominador, mayor es la fracción; por lo tanto, ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Una caja de chocolates tiene ' + tot + ' chocolates en total. ¿Cuántos chocolates son «1/' + d + ' » de la caja?',
        each + ' puntos', [d + ' puntos', (tot - d) + ' puntos', (each * 2) + ' puntos'],
        'Descompón ' + tot + ' chocolates repartidos en ' + d + ' partes iguales: cada parte tiene ' + tot + ' ÷ ' + d + ' = ' + each + ' puntos.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'En una cesta hay ' + tot + ' naranjas. ¿Cuántas naranjas son « ' + n + '/' + d + ' » de la cesta?',
        ans + ' manzanas', [each + ' manzanas', (tot - ans) + ' manzanas', (n * d) + ' manzanas'],
        'Primero halla 1 parte: ' + tot + ' ÷ ' + d + ' = ' + each + ' naranjas; tomando ' + n + ' partes: ' + each + ' × ' + n + ' = ' + ans + ' manzanas.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' », ¿cuántos «1/' + d + '"?',
        n + ' manzanas', [d + ' manzanas', (d - n) + ' manzanas', '1 moneda'],
        'El numerador es ' + n + ', lo que indica que está formada por ' + n + ' partes de 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, '¿Cuál de las siguientes fracciones es exactamente igual a «1»?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Se divide el entero en ' + d + ' partes iguales y se toman todas las ' + d + ' partes, es decir, ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Ordena «5/' + d + ', 2/' + d + ', 8/' + d + ' » de menor a mayor (todas deben estar correctas):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Con igual denominador se comparan directamente los numeradores: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Una semana tiene 7 días. ¿Qué fracción de la semana representan ' + days + ' días?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'El total es de 7 días; tomar ' + days + ' días, de 7 partes tomamos ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'En una docena (12) de huevos hay ' + k + ' huevos marrones. ¿Qué fracción de la docena representan los huevos marrones?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Una docena tiene 12 huevos, así que representan ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Mateo parte una galleta grande en dos trozos desiguales, uno grande y otro pequeño, y se come el más pequeño. ¿Puede decir que se comió exactamente «1/2» de la galleta?',
        'No, porque no la dividió en 2 partes iguales',
        ['Sí, porque la dividió en 2 trozos y se comió 1, así que es 1/2', 'Sí, basta con que sean 2 partes', 'No, se comió 2/1'],
        '¡La condición de una fracción es dividir en partes iguales (cada parte debe tener exactamente el mismo tamaño)! Partirla en dos trozos desiguales no se puede escribir como 1/2.',
        { mode: 'mc', trap: 'Ignorar la condición de partes iguales' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Escribe « ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4» de mayor a menor (todas deben estar correctas):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Con igual numerador, cuanto menor es el denominador, mayor es la fracción: 4 < 5 < 7 < 9, por lo tanto, ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Creer que con igual numerador, mayor denominador implica mayor fracción' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Observa la figura: ¿qué fracción del total representa la parte EN BLANCO (sin colorear)? (¡Fíjate bien en que pregunta por la parte en blanco!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'La figura está dividida en ' + d + ' partes iguales y hay ' + blank + ' partes en blanco, por lo tanto representa ' + blank + '/' + d + ' (no respondas por error la parte coloreada ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Preguntar por la parte en blanco sin colorear' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' bebió 1/2 de una botella de 500 mL de jugo y ' + p[1] + ' bebió 1/2 de una botella de 1 L de jugo. ¿Quién bebió más jugo?',
        p[1] + ' bebió más', ['Ambos bebieron la misma cantidad', p[0] + ' bebió más', 'No se pueden comparar'],
        '¡Los enteros son de distinto tamaño, así que 1/2 de cada uno es diferente! ' + p[0] + ' bebió 250 mL y ' + p[1] + ' bebió 500 mL; por lo tanto, ' + p[1] + ' bebió más!',
        { mode: 'mc', trap: '1/2 de enteros distintos no son iguales' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Cada uno tiene un pastel del mismo tamaño: ' + p[0] + ' comió 1/4 del pastel y ' + p[1] + ' comió 1/6 del pastel. ¿A quién le QUEDÓ más pastel?',
        p[1] + ' conserva más pastel', [p[0] + ' conserva más pastel', 'A ambos les quedó la misma cantidad', 'No se pueden comparar'],
        p[0] + ' comió 1/4 > ' + p[1] + ' comió 1/6; cuanto menos se come, más queda, por lo tanto, ' + p[1] + ' conserva más pastel!',
        { mode: 'mc', trap: 'Cuanto menos se come, más queda' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Si «1/6 < 1/□ < 1/3», ¿qué dos números enteros pueden ir en el recuadro □? (Todas deben estar correctas)',
        '4 y 5', ['2 y 3', '7 y 8', '3 y 6'],
        'Cuando todos los numeradores son 1, el denominador debe estar entre 3 y 6 (a mayor denominador, menor valor), por lo que solo se pueden escribir 4 y 5.',
        { mode: 'mc', trap: 'Desigualdad con igual numerador: el orden de los denominadores se invierte' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Problema de cálculo) Una caja tiene ' + tot + ' peras en total. Mamá regaló ' + eatenN + '/' + d + ' de ellas a los vecinos. ¿Cuántas peras QUEDAN en la caja?',
        left + ' manzanas', [eaten + ' manzanas', (tot / d) + ' manzanas', (left - eatenN) + ' manzanas'],
        'Regaladas = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' peras; quedan = ' + tot + ' − ' + eaten + ' = ' + left + ' peras (¡no respondas directamente las regaladas, ' + eaten + ' peras!).',
        { mode: 'word', trap: 'Calcular la cantidad restante en lugar de la retirada' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema de cálculo) En una caja hay 24 caramelos; ' + p[0] + ' tomó 1/3 de la caja y ' + p[1] + ' tomó 1/4 de la caja. ¿Cuántos caramelos quedan al final en la caja?',
        rem + ' puntos', [(a + b) + ' puntos', a + ' puntos', (rem + 2) + ' puntos'],
        p[0] + ' tomó 24 ÷ 3 = 8 caramelos y ' + p[1] + ' tomó 24 ÷ 4 = 6 caramelos; quedan 24 - 8 - 6 = ' + rem + ' puntos.',
        { mode: 'word', trap: 'Resta de dos fracciones de distinto denominador sobre una cantidad' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P3 Topics 07–12（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 07: MATH-P3-07-FRAC2     分數（二）：同分母分數加減及與 1 的互化
   - 08: MATH-P3-08-MMKM      長度與距離（三）：毫米（mm）與公里（km）
   - 09: MATH-P3-09-TIME24    時間（五）：秒的認識與 24 小時報時制
   - 10: MATH-P3-10-CAPACITY  容量：升（L）與毫升（mL）的認識與量杯讀數
   - 11: MATH-P3-11-WEIGHT2   重量（二）：公斤（kg）與克（g）複合換算
   - 12: MATH-P3-12-MONEY3    香港貨幣（三）：元與毫小數對齊加減應用
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'En la suma de fracciones con igual denominador, el denominador no cambia y se suman los numeradores: ' + a + ' + ' + b + ' = ' + (a + b) + ', dando ' + (a + b) + '/' + d + ' (¡no sumes los denominadores!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'El denominador no cambia y se restan los numeradores: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (convierte a número entero)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Calcula: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Primero escribe 1 como ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Completa: ' + a + '/' + d + ' + □/' + d + ' = 1, ¿qué número debe ir en el recuadro □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', por lo tanto □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'El denominador no cambia y se suman los numeradores: 1 + 2 + 4 = 7, dando ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Calcula: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Convierte 1 en ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Calcula: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Calcula los numeradores de izquierda a derecha: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', dando ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Una pizza se divide en ' + d + ' porciones iguales; ' + p[0] + ' comió ' + a + '/' + d + ' de pizza y ' + p[1] + ' comió ' + b + '/' + d + ' de pizza. ¿Cuánto comieron entre los dos?',
        (a + b) + '/' + d + ' manzanas', [(a + b) + '/' + (2 * d) + ' manzanas', (d - a - b) + '/' + d + ' manzanas', Math.abs(a - b) + '/' + d + ' manzanas'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' manzanas.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Una cuerda mide ' + a + '/' + d + ' metros y se cortan ' + b + '/' + d + ' m, ¿cuántos metros quedan?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' metros.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, '¿Cuál de las siguientes operaciones da exactamente «1»?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; en las otras tres opciones, la suma de los numeradores no es igual al denominador.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Hugo calculó « ' + a + '/' + d + ' + ' + b + '/' + d + ' » y escribió como respuesta « ' + (a + b) + '/' + (2 * d) + ' ». ¿Cuál es su error y cuál es la respuesta correcta?',
        'En la suma de igual denominador no se suman los denominadores; la respuesta correcta es ' + (a + b) + '/' + d,
        ['Lo calculó bien, la respuesta es precisamente ' + (a + b) + '/' + (2 * d), 'No se deben sumar los numeradores; la respuesta correcta es ' + a + '/' + (2 * d), 'La respuesta correcta es 1'],
        'Sumar fracciones de igual denominador significa mantener las partes totales (denominador) y sumar solo las partes tomadas (numeradores), por lo tanto es ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Sumar los denominadores por error al sumar o restar fracciones homogéneas' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'De un pastel, ' + p[0] + ' comió ' + a + '/' + d + ' de pizza y ' + p[1] + ' comió ' + b + '/' + d + ' del pastel. ¿Qué fracción del pastel QUEDA?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Entre los dos comieron ' + (a + b) + '/' + d + ', por lo que queda 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (¡no respondas por error cuánto comieron en total!).',
        { mode: 'fill', trap: 'Preguntar cuánto queda después de comer una parte' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Calcula: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Al restar dos números iguales siempre da 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Escribir 1 o 0/0 por error al restar fracciones iguales' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Calcula: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Primero calcula lo del paréntesis: ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + '; luego réstalo de 1 (' + d + '/' + d + ') para obtener ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'No cambiar el signo al quitar el paréntesis tras un signo menos' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Completa: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Resta los numeradores: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Hallar el sustraendo desconocido en una resta de fracciones' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'La tira roja mide ' + a + '/' + d + ' m, y es más LARGA que la cinta amarilla por ' + diff + '/' + d + ' m. ¿Cuánto mide la cinta amarilla?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'La cinta roja es más larga, es decir, la amarilla es más corta; usa la resta: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' metros.',
        { mode: 'fill', trap: 'Comparación inversa: ver «más larga» y restar' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Problema con operación) De toda la clase, los que van andando al colegio representan ' + w + '/' + d + ', los que van en autobús representan ' + bus + '/' + d + ' y el resto va en metro. ¿Qué fracción de la clase va en metro? (Debes escribir la operación con paréntesis)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Operación: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Tomar toda la clase como la unidad 1 y restar usando paréntesis' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Problema con operación) Una cantimplora tenía inicialmente ' + start + '/' + d + ' L de agua, en clase de Educación Física se bebieron ' + drink + '/' + d + ' L y en el recreo se añadieron ' + add + '/' + d + ' L. ¿Cuántos litros de agua hay ahora en la cantimplora? ¿Cuánto falta para llenar 1 L?',
        'Ahora hay ' + ans + '/' + d + ' L, faltan ' + (d - ans) + '/' + d + ' L',
        ['Ahora hay ' + (start - drink) + '/' + d + ' L, faltan ' + (d - start + drink) + '/' + d + ' L',
         'Ahora hay 1 L, faltan 0 L',
         'Ahora hay ' + (ans - 1) + '/' + d + ' L, faltan ' + (d - ans + 1) + '/' + d + ' L'],
        'Ahora hay = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; para llegar a 1 L faltan 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Suma y resta de fracciones con dos preguntas y completar hasta 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Observa la regla de la imagen, ¿cuántos milímetros (mm) mide esta goma de borrar?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Alineado desde 0 cm hasta ' + Math.floor(mm / 10) + ' cm y ' + (mm % 10) + ' divisiones pequeñas más, es decir, ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'goma de borrar') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' centímetros (cm), ¿a cuántos milímetros (mm) equivalen?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, por tanto ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm», ¿a cuántos milímetros equivalen?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' centímetros = ' + (cm * 10) + ' mm, más ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm, ¿cuántos centímetros y milímetros son?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm y ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' kilómetros (km), ¿a cuántos metros (m) equivalen?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, por tanto ' + km + ' km = ' + (km * 1000) + ' metros.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m», ¿a cuántos metros equivalen?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, más ' + m + ' metros = ' + tot + ' metros.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m, ¿cuántos kilómetros y metros son?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Cada 1 000 m son 1 km, por tanto ' + tot + ' metros = ' + km + ' km ' + m + ' metros.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['el grosor de una moneda de 1 euro', 'Milímetros (mm)', 'Centímetros (cm)', 'Metros (m)', 'Kilómetros (km)'],
        ['la longitud del túnel submarino de Hung Hom', 'Kilómetros (km)', 'Centímetros (cm)', 'Milímetros (mm)', 'Decímetros'],
        ['el grosor de un libro de Matemáticas', 'Milímetros (mm)', 'Metros (m)', 'Kilómetros (km)', 'Litros (L)'],
        ['la distancia total de una maratón', 'Kilómetros (km)', 'Milímetros (mm)', 'Centímetros (cm)', 'Gramos (g)']
      ]);
      return H.mkQ(1, 'Para medir « ' + pack[0] + ' », ¿qué unidad de longitud es la más adecuada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para objetos muy finos o pequeños se usan milímetros (mm); para trayectos largos, túneles o maratones se usan kilómetros (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m, ¿a cuántos milímetros equivalen?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, por tanto ' + m + ' metros = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Una vuelta a la pista de atletismo mide 400 m. Para recorrer ' + km + ' km, ¿cuántas vueltas hay que dar?',
        laps + ' vueltas', [(laps * 2) + ' vueltas', (laps - 1) + ' vueltas', (km * 4) + ' vueltas'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' vueltas.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Una cinta roja mide ' + a + ' mm y una cinta azul mide ' + b + ' mm, ¿cuántos milímetros miden las dos juntas?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '¿A cuántos metros equivale «medio kilómetro»?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, medio kilómetro = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Observa la imagen: ¡el clip no está alineado con la marca de 0 cm! Empieza a medirse desde 2 cm. ¿Cuál es su longitud real en milímetros (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Hay que restar la marca inicial a la marca final: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (no leas directamente la marca final ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'clip'), trap: 'Medir con regla rota olvidando restar la marca inicial' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m», ¿a cuántos metros equivalen? (¡Cuidado con poner el 0 en las centenas!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, más ' + m + ' metros = ' + tot + ' m (¡no ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Olvidar el 0 de las centenas al pasar de km a m' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Ordena «800 mm, 2 m, 150 cm, 1 km» de [menor a mayor] (solo puntúa si está todo correcto):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Pasa todo a centímetros para comparar: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Al ordenar unidades mixtas de longitud, no mires solo los números' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Un lápiz medía originalmente ' + cm + ' cm; tras gastar ' + mm + ' mm, ¿cuántos «milímetros» quedan?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' centímetros = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Restar centímetros y milímetros directamente sin unificar unidades' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Compara « ' + km + ' km ' + m + ' m» y « ' + v2 + ' m», ¿cuál es más largo? ¿Cuál es la diferencia en metros?',
        v2 + ' m es más largo, con una diferencia de ' + (v2 - v1) + ' m',
        ['Ambos miden lo mismo', km + ' km ' + m + ' m es más largo, con una diferencia de ' + (v2 - v1) + ' m', v2 + ' m es más largo, con una diferencia de ' + m + ' m'],
        km + ' km ' + m + ' metros = ' + v1 + ' m; comparado con ' + v2 + ' m es ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m más corto.',
        { mode: 'mc', trap: 'Confundir 3 km 80 m con 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Cada cómic tiene un grosor de ' + mm + ' mm. Si apilamos ' + n + ' cómics iguales uno encima de otro, ¿cuál es el grosor total en «centímetros»?',
        totCm + ' centímetros', [totMm + ' centímetros', (totMm * 10) + ' centímetros', (totCm + 1) + ' centímetros'],
        'Grosor total = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (¡atención, la pregunta pide centímetros!).',
        { mode: 'fill', trap: 'Olvidar convertir el resultado de milímetros a centímetros' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Problema con operación) Un sendero de excursión mide en total ' + targetKm + ' km. Mateo ya ha caminado ' + walked + ' m, ¿cuántos metros más necesita caminar para llegar al final?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; faltan ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' metros.',
        { mode: 'word', trap: 'Convertir kilómetros a metros y restar con llevadas' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Problema con operación) Se pegan dos tiras de papel de colores de ' + len + ' mm de largo cada una para formar una tira larga; la zona superpuesta mide ' + ov + ' mm. ¿Cuál es la longitud total en milímetros de la tira pegada?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Operación: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (¡la superposición solo se resta 1 vez!).',
        { mode: 'word', trap: 'Al pegar con superposición hay que restar 1 vez la longitud superpuesta' });
    }
  ];

  // =========================================================================
  // 09. MATH-P3-09-TIME24：秒的認識與 24 小時報時制（20 種題型，附電子鐘 SVG！）
  // =========================================================================
  function pad2(n) { return n < 10 ? ('0' + n) : String(n); }

  B.P3['MATH-P3-09-TIME24'] = [
    function () { // T01 下午 12 小時制轉 24 小時制（全對才給分）
      var h = H.ri(1, 11), m = H.pick([5, 15, 20, 35, 45, 50]);
      var ans = pad2(h + 12) + ':' + pad2(m);
      return H.mkQ(1, 'Convierte «por la tarde: ' + h + ':' + pad2(m) + ' » al formato de 24 horas (solo puntúa si está todo correcto):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'Por la tarde: ' + ans],
        'Suma 12 a las horas de la tarde y quita «por la tarde»: ' + h + ' + 12 = ' + (h + 12) + ', dando ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Convierte «por la mañana: ' + h + ':' + pad2(m) + ' » al formato de 24 horas (solo puntúa si está todo correcto):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Por la mañana: ' + ans, h + ':' + pad2(m) + '0'],
        'De 1 a 11 de la mañana se mantiene la hora (poniendo un 0 delante si tiene una cifra) y se quita «por la mañana», escribiéndose ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Observa el reloj digital de 24 horas de la imagen y escríbelo en formato de 12 horas (debes indicar por la mañana / por la tarde, solo puntúa si está todo correcto):',
        'Por la tarde: ' + h12 + ':' + pad2(m),
        ['Por la mañana: ' + h12 + ':' + pad2(m), 'Por la tarde: ' + h24 + ':' + pad2(m), 'Por la tarde: ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, al restar 12 obtenemos por la tarde ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minutos, ¿cuántos segundos son?',
        (min * 60) + ' segundos', [(min * 100) + ' segundos', (min * 10) + ' segundos', (min + 60) + ' segundos'],
        '1 minuto = 60 segundos, por tanto ' + min + ' × 60 = ' + (min * 60) + ' segundos.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s», ¿cuántos segundos son en total?',
        tot + ' segundos', [(min * 100 + sec) + ' segundos', (min + sec) + ' segundos', (tot + 60) + ' segundos'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' segundos.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' segundos, ¿cuántos minutos y segundos son?',
        min + ' min ' + sec + ' segundos', [(min - 1) + ' min ' + (sec + 60) + ' segundos', (min + 1) + ' min ' + sec + ' segundos', '1 min ' + (tot - 100) + ' segundos'],
        tot + ' ÷ 60 = ' + min + ' min y ' + sec + ' segundos.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'El segundero del reloj avanza en sentido horario desde el número 12 hasta el número ' + big + ', ¿cuántos segundos han pasado en total?',
        (big * 5) + ' segundos', [big + ' segundos', (big * 10) + ' segundos', (big * 60) + ' segundos'],
        'Cada marca grande del segundero equivale a 5 segundos; al avanzar ' + big + ' divisiones grandes = ' + big + ' × 5 = ' + (big * 5) + ' segundos.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'La película empezó a las ' + pad2(h1) + ':' + pad2(m1) + ' y terminó a las ' + pad2(h2) + ':' + pad2(m2) + ' . ¿Cuánto duró la película?',
        dh + ' h ' + dm + ' minutos', [(dh + 1) + ' h ' + dm + ' minutos', dh + ' h ' + (dm + 15) + ' minutos', (dh - 1) + ' h ' + dm + ' minutos'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' h ' + dm + ' minutos.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'El concierto empieza a las ' + pad2(h1) + ':' + pad2(m1) + ' y dura ' + dh + ' h ' + dm + ' minutos. ¿A qué hora termina el concierto? (Responde en formato de 24 horas)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Suma horas con horas y minutos con minutos: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['correr una carrera de 100 m', 'Segundos', 'Minutos', 'horas', 'días'],
        ['dar una palmada', 'Segundos', 'Minutos', 'horas', 'Semanas'],
        ['dar una clase de Matemáticas', 'Minutos', 'Segundos', 'horas', 'días']
      ]);
      return H.mkQ(1, 'Para medir « ' + pack[0] + ' », ¿qué unidad es la más adecuada para medir el tiempo necesario?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para acciones muy breves o carreras cortas se usan «segundos»; para una clase de unos 35 minutos se usan «minutos».', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'En un mismo día, ¿cuál de las siguientes horas es la más «temprana»?',
        '08:45', ['13:10', '09:05', '18:00'],
        'En formato de 24 horas se comparan directamente los números: 08:45 es el menor, es decir, el más temprano.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Si la aguja horaria da exactamente «2 vueltas» completas al reloj, ¿cuánto tiempo ha pasado?',
        '1 día (24 horas)', ['12 horas', '2 horas', '60 minutos'],
        '1 vuelta de la aguja horaria son 12 horas; 2 vueltas = 24 horas = 1 día.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Convierte la hora de madrugada «12: ' + pad2(m) + ' » al formato de 24 horas (solo puntúa si todo es correcto; ¡cuidado con la medianoche!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '¡Las 12 de la medianoche son el inicio del día y en el formato de 24 horas se escriben «00» h! Por tanto, las 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' es mediodía!).',
        { mode: 'mc', trap: 'Las 12 a. m. (medianoche) pasan a las 00 h en formato de 24 horas' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Convierte la hora del mediodía «12: ' + pad2(m) + ' » al formato de 24 horas (solo puntúa si está todo correcto):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'Tarde (p. m.) 12: ' + pad2(m)],
        'De 12:00 a 12:59 del mediodía, en el formato de 24 horas se mantiene el «12» sin sumar 12, es decir, 12: ' + pad2(m) + ' (no existen las 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Error al sumar 12 a las 12 p. m. del mediodía convirtiéndolas en 24 h' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Observa el reloj digital de la imagen y escribe esta hora en formato de 12 horas (solo puntúa si todo es correcto):',
        'Mañana (a. m.) 12: ' + pad2(m), ['Tarde (p. m.) 12: ' + pad2(m), 'Mañana (a. m.) 00: ' + pad2(m), 'Noche (p. m.) 00: ' + pad2(m)],
        '00:' + pad2(m) + ' es justo después de medianoche; en formato de 12 horas se escribe «Mañana (a. m.) 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX en formato de 12 horas es 12:XX a. m.' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'La exposición abre de « ' + h1 + ':30 a. m.» a « ' + h2 + ':30 p. m.». ¿Cuántas horas permanece abierta en total?',
        diffH + ' horas', [Math.abs(h1 - h2) + ' horas', (diffH - 1) + ' horas', (diffH + 1) + ' horas'],
        'Primero pasa al formato de 24 horas: ' + h1 + ':30 = ' + pad2(h1) + ':30 a. m., ' + h2 + ':30 = ' + (h2 + 12) + ':30 p. m.; al restar se obtiene ' + diffH + ' horas (no uses ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Olvidar pasar primero a formato de 24 horas al calcular el tiempo transcurrido pasando por el mediodía' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Un concurso de matemáticas empieza a las 14:45 y termina a las 16:20. ¿Cuánto tiempo duró el concurso? (¡Recuerda que 1 hora = 60 minutos!)',
        '1 hora y 35 minutos', ['2 horas y 25 minutos', '1 hora y 75 minutos', '1 hora y 25 minutos'],
        'Como a 20 min no se le pueden restar 45 min, pedimos 1 hora prestada (= 60 min): 15:80 - 14:45 = 1 hora y 35 minutos (¡no se puede pedir 100 prestado!).',
        { mode: 'mc', trap: 'Confundir la resta de horas con el sistema decimal (de base 100) al pedir prestado' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'En una carrera de 400 m, ' + p[0] + ' tardó 1 min y 15 s, y ' + p[1] + ' tardó 80 s. ¿Quién corrió más rápido? ¿Por cuántos segundos?',
        p[0] + ' fue más rápido, por 5 segundos', [p[1] + ' fue más rápido, por 5 segundos', p[0] + ' fue más rápido, por 35 segundos', 'Los dos igual de rápido'],
        '1 min 15 s = 60 + 15 = 75 s < 80 s; cuanto menor es el tiempo, más rápido es, por lo que ' + p[0] + ' fue 80 - 75 = 5 s más rápido.',
        { mode: 'mc', trap: 'Conversión de minutos y segundos a segundos y comprensión de que menor tiempo en carrera significa mayor rapidez' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Problema) Una obra de teatro dura 1 hora y 45 minutos y termina a las 20:15. ¿A qué hora empezó? (Responde en formato de 24 horas)',
        '18:30', ['19:30', '18:70', '22:00'],
        'De 20:15 pedimos 1 hora prestada y pasa a 19:75; restamos 1 hora y 45 minutos = empezó a las 18:30.',
        { mode: 'word', trap: 'Cálculo hacia atrás de la hora de inicio con llevada en base 60' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Problema) Lucas se acostó por la noche a las 22:30 y se levantó a las 06:15 de la mañana siguiente. ¿Cuánto tiempo durmió en total?',
        '7 horas y 45 minutos', ['8 horas y 15 minutos', '16 horas y 15 minutos', '8 horas y 45 minutos'],
        'Cálculo por tramos: de 22:30 a 24:00 (medianoche) = 1 hora y 30 minutos; más de 00:00 a 06:15 = 6 horas y 15 minutos; en total 7 horas y 45 minutos.',
        { mode: 'word', trap: 'Cálculo por tramos del tiempo que cruza la medianoche' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Observa el vaso medidor de la imagen. ¿Cuántos mililitros (mL) de agua hay en el vaso?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'El nivel del líquido coincide exactamente con la marca de ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litros (L), ¿a cuántos mililitros (mL) equivalen?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 L = 1 000 mL, por lo tanto ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L ' + ml + ' mL», ¿a cuántos mililitros equivale?',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L + ml) + ' mL', (tot + 100) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, más ' + ml + ' mL = ' + tot + ' mL.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL, ¿cuántos litros y mililitros son?',
        L + ' L ' + ml + ' mL', [(L * 10) + ' L ' + ml + ' mL', L + ' L ' + (ml / 10) + ' mL', (L + 1) + ' L ' + ml + ' mL'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L ' + ml + ' mL.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Un tetrabrik de té con limón (250 unidades)', 'Mililitros (mL)', 'Litros (L)', 'Gramos (g)', 'Milímetros (mm)'],
        ['El agua de una pecera (40 unidades)', 'Litros (L)', 'Mililitros (mL)', 'Kilogramos (kg)', 'Metros (m)'],
        ['Un frasco de colirio (15 unidades)', 'Mililitros (mL)', 'Litros (L)', 'Centímetros (cm)', 'Kilogramos (kg)'],
        ['La capacidad de una bañera (180 unidades)', 'Litros (L)', 'Mililitros (mL)', 'Kilómetros (km)', 'Milímetros (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ¿qué unidad de capacidad es la más adecuada para rellenar el paréntesis?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para bebidas pequeñas y gotas se usan mililitros (mL); para peceras, cubos y bañeras se usan litros (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Observa el vaso medidor de 500 mL de la imagen. ¿Cuántos mililitros de líquido contiene?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'El nivel del líquido señala exactamente la marca de ' + val + ' mL.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Con 1 litro de leche fresca, ¿cuántos vasos de ' + cup + ' mL de capacidad se pueden llenar exactamente?',
        cnt + ' manzanas', [(cnt * 2) + ' manzanas', (cnt + 1) + ' manzanas', '10 números'],
        '1 L = 1 000 mL; 1 000 ÷ ' + cup + ' = ' + cnt + ' manzanas.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Cada lata de refresco tiene ' + each + ' mL. Si compras ' + n + ' latas, ¿cuántos mL de refresco hay en total?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'El vaso medidor tenía al principio ' + a + ' mL de agua. ¿Cuántos mL de agua hay que añadir para completar exactamente 1 L?',
        need + ' mL', [(100 - a > 0 ? 100 - a : need + 100) + ' mL', (need - 100) + ' mL', (1000 + a) + ' mL'],
        '1 L = 1 000 mL; 1 000 - ' + a + ' = ' + need + ' mL.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'La capacidad de la jarra A es de 2 500 mL y la de la jarra B es de 3 L. ¿Qué jarra tiene mayor capacidad? ¿Cuántos mililitros más?',
        'La jarra B es mayor, por 500 mL', ['La jarra A es mayor, por 500 mL', 'Ambas tienen la misma capacidad', 'La jarra B es mayor, por 1 500 mL'],
        '3 L = 3 000 mL > 2 500 mL; es mayor por 3 000 - 2 500 = 500 mL.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '«Medio litro» de zumo, ¿a cuántos mililitros equivale?',
        '500 mL', ['50 mL', '5 mL', '250 mL'],
        '1 L = 1 000 mL, medio litro = 1 000 ÷ 2 = 500 mL.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Al verter por completo 500 mL de agua en una jarra vacía, la jarra se llena justo hasta arriba. Si luego se vierte toda esa agua en un barreño grande, el barreño solo se llena hasta la mitad. ¿Cuál es la 【capacidad】 de este barreño grande?',
        '1 L (1 000 mL)', ['500 mL', '250 mL', '2 L'],
        '500 mL ocupan solo la mitad del barreño grande, así que lleno puede contener 500 × 2 = 1 000 mL = 1 L.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Observa el vaso medidor de la imagen (cada división grande representa 200 mL). La superficie del agua está justo en el centro entre dos marcas. ¿Cuántos mL de agua hay en el vaso?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Cada división grande representa 200 mL y media división representa 100 mL, así que la superficie del agua señala ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Lectura de media división en vaso medidor (la mitad de 200 es 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L ' + ml + ' mL», ¿a cuántos mililitros equivale? (¡Cuidado con poner el 0 en las centenas!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, más ' + ml + ' mL = ' + tot + ' mL (no ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Olvidar el 0 en las centenas al convertir litros a mililitros' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Un bidón de agua mineral tenía inicialmente ' + L + ' L; después de sacar ' + drink + ' mL, ¿cuántos mililitros quedan en el bidón?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Al restar mililitros de litros hay que convertir primero y hacer llevada en los millares' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Observa el vaso medidor de 500 mL de la imagen (cada división grande es de 100 mL). Ahora contiene ' + val + ' mL de agua. ¿Cuántos mL 【hay que añadir】 para llenarlo justo hasta los 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (¡fíjate en que la marca máxima del vaso es 500 mL, no 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Confundir un vaso medidor de 500 mL con uno de 1 L al calcular' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Mamá quiere repartir 1 litro de sopa en cuencos de 300 mL de capacidad. ¿Cuántos cuencos necesita preparar como mínimo para que quepa toda la sopa?',
        '4 números', ['3', '5 números', '10 números'],
        '1 000 ÷ 300 = 3 (cuencos) y resto 100 (mL); para los 100 mL que sobran se necesita 1 cuenco más (redondeo por exceso), ¡en total 4!',
        { mode: 'fill', trap: 'Reparto de capacidad con resto redondeado por exceso' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Ordena de 【mayor a menor】 «1 L 80 mL, 1 800 mL, 2 L, 950 mL» (solo puntúa si todo es correcto):',
        '2 L > 1 800 mL > 1 L 80 mL > 950 mL',
        ['2 L > 1 L 80 mL > 1 800 mL > 950 mL', '1 800 mL > 950 mL > 2 L > 1 L 80 mL', '950 mL > 1 L 80 mL > 1 800 mL > 2 L'],
        'Todo en mililitros: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 L 80 mL (1080 mL) es menor que 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Problema con planteamiento) Mamá mezcló 1 L de zumo de naranja y ' + apple + ' mL de zumo de manzana para hacer ponche de frutas, y lo repartió entre ' + n + ' niños; cada uno bebió ' + cup + ' mL. ¿Cuántos mililitros de ponche de frutas quedan?',
        rem + ' mL', [(cup * n) + ' mL', tot + ' mL', (rem + 250) + ' mL'],
        'Total = 1 000 + ' + apple + ' = ' + tot + ' mL; bebido ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; queda ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mL.',
        { mode: 'word', trap: 'Convertir litros a mililitros y luego sumar, multiplicar y restar' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Problema de ingenio) El cubo A tiene 2 L 400 mL de agua y el cubo B tiene 1 L 200 mL. ¿Cuántos mililitros de agua hay que pasar del cubo A al cubo B para que ambos tengan la misma cantidad?',
        move + ' mL', ['1 200 mL', '1 800 mL', '400 mL'],
        'A tiene 2 400 - 1 200 = 1 200 mL más que B; pasando la mitad de esa diferencia a B quedan iguales: 1 200 ÷ 2 = 600 mL (¡no pases 1 200 mL!).',
        { mode: 'word', trap: 'Para igualar cantidades solo se pasa la mitad de la diferencia' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Observa la báscula de la imagen (cada división grande representa 1 kg y cada división pequeña representa 100 g). ¿Cuántos gramos (g) pesa el objeto?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'La aguja señala ' + Math.floor(g / 1000) + ' kg y ' + ((g % 1000) / 100) + ' divisiones pequeñas = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kilogramos (kg), ¿a cuántos gramos (g) equivalen?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kg = 1 000 g, por lo tanto ' + kg + ' kg = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kg ' + g + ' g», ¿a cuántos gramos equivale?',
        tot + ' gramos', [(kg * 100 + g) + ' gramos', (kg + g) + ' gramos', (tot + 100) + ' gramos'],
        kg + ' kg = ' + (kg * 1000) + ' g, más ' + g + ' g = ' + tot + ' gramos.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' g, ¿cuántos kilogramos y gramos son?',
        kg + ' kg ' + g + ' gramos', [(kg * 10) + ' kg ' + g + ' gramos', kg + ' kg ' + (g / 10) + ' gramos', (kg + 1) + ' kg ' + g + ' gramos'],
        tot + ' g = ' + (kg * 1000) + ' g + ' + g + ' g = ' + kg + ' kg ' + g + ' gramos.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['El peso de un alumno de 3.º de primaria (aprox. 30 unidades)', 'Kilogramos (kg)', 'Gramos (g)', 'Milímetros (mm)', 'Mililitros (mL)'],
        ['El peso de una fresa (aprox. 20 unidades)', 'Gramos (g)', 'Kilogramos (kg)', 'Litros (L)', 'Metros (m)'],
        ['Un paquete familiar de arroz blanco (5 unidades)', 'Kilogramos (kg)', 'Gramos (g)', 'Centímetros (cm)', 'Mililitros (mL)'],
        ['El peso de un lápiz (aprox. 8 unidades)', 'Gramos (g)', 'Kilogramos (kg)', 'Litros (L)', 'Kilómetros (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ¿qué unidad de peso es la más adecuada para el paréntesis?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para objetos ligeros (fresas, lápices, galletas) se usan gramos (g); para objetos pesados (peso corporal, sacos de arroz, sandías) se usan kilogramos (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kilogramos') : (Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' gramos');
      return H.mkQ(1, 'Observa la báscula de 5 kg de la imagen (cada división pequeña representa 100 g), ¿cuánto pesa esta bolsa de fruta?',
        lbl, [(g / 100) + ' kilogramos', (Math.floor(g / 1000) + 1) + ' kilogramos', g + ' kilogramos'],
        'La aguja señala ' + lbl + ' (es decir, ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Cada paquete de harina pesa ' + packG + ' gramos, ¿cuántos paquetes de harina iguales pesan exactamente 1 kilogramo en total?',
        cnt + ' paquetes', [(cnt * 2) + ' paquetes', (cnt + 1) + ' paquetes', '10 paquetes'],
        '1 kilogramo = 1 000 gramos; 1 000 ÷ ' + packG + ' = ' + cnt + ' paquetes.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Cada manzana pesa ' + g + ' gramos; ¿cuánto pesan en total ' + n + ' manzanas del mismo peso (en gramos)?',
        tot + ' gramos', [(tot + g) + ' gramos', (g + n) + ' gramos', (tot - g) + ' gramos'],
        g + ' × ' + n + ' = ' + tot + ' gramos.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Un paquete de azúcar pesa ' + a + ' gramos y un paquete de sal pesa ' + b + ' gramos, ¿cuántos kilogramos y cuántos gramos pesan los dos paquetes juntos?',
        '1 kilogramo ' + (tot - 1000) + ' gramos', ['1 kilogramo ' + tot + ' gramos', '2 kilogramos ' + (tot - 1000) + ' gramos', (tot - 1000) + ' gramos'],
        a + ' + ' + b + ' = ' + tot + ' gramos = 1 kilogramo ' + (tot - 1000) + ' gramos.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'De un paquete de 1 kilogramo de judías rojas se usan ' + sub + ' gramos para preparar sopa dulce, ¿cuántos gramos quedan?',
        rem + ' gramos', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' gramos', (rem - 100) + ' gramos', (1000 + sub) + ' gramos'],
        '1 000 − ' + sub + ' = ' + rem + ' gramos.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Compara «1 kilogramo de hierro» y «1 000 gramos de algodón», ¿cuál pesa más?',
        'Ambos pesan lo mismo', ['1 kilogramo de hierro pesa más', '1 000 gramos de algodón pesan más', 'No se pueden comparar'],
        '1 kilogramo = 1 000 gramos; sea hierro o algodón, ¡el peso es exactamente igual!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '¿A cuántos gramos equivale «medio kilogramo» de carne de cerdo?',
        '500 gramos', ['50 gramos', '5 gramos', '250 gramos'],
        '1 kilogramo = 1 000 gramos, medio kilogramo = 500 gramos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' gramos» a cuántos gramos equivale? (¡Cuidado con poner el 0 en las centenas!)',
        tot + ' gramos', [(kg * 100 + g) + ' gramos', (kg * 1000 + g * 10) + ' gramos', (kg + g) + ' gramos'],
        kg + ' kg = ' + (kg * 1000) + ' gramos, más ' + g + ' g = ' + tot + ' gramos (¡no olvides el 0 de las centenas ni escribas ' + (kg * 100 + g) + ' gramos!).',
        { mode: 'fill', trap: 'Olvidar el 0 de las centenas al convertir kilogramos a gramos' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Una cesta de naranjas pesa, junto con la cesta, ' + tot + ' gramos. Sabiendo que la cesta vacía pesa ' + basket + ' gramos, ¿cuál es el peso neto de las naranjas en gramos?',
        net + ' gramos', [(tot + basket) + ' gramos', tot + ' gramos', (net - basket) + ' gramos'],
        'Peso neto = peso total con cesta - peso de la cesta vacía = ' + tot + ' − ' + basket + ' = ' + net + ' gramos.',
        { mode: 'fill', trap: 'Calcular el peso neto al pesar con recipiente' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Se colocan una sandía de ' + known + ' g y un racimo de uvas juntos en la báscula de la imagen (cada división pequeña son 100 g), y la báscula muestra el peso total. ¿Cuántos gramos pesa el racimo de uvas?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Peso total leído en la báscula = ' + totG + ' g; peso de las uvas = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Leer la báscula y restar el objeto conocido' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Ordena «2 kg 40 g, 2 400 g, 3 kg, 980 g» de [menor a mayor peso] (solo puntúa si todo es correcto):',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Convertir todo a gramos para comparar: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) es menor que 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Una bolsa reutilizable puede soportar como máximo ' + limitKg + ' kilogramos. Si se meten ' + n + ' cajas de galletas de ' + boxG + ' gramos cada una, ¿se pasará del peso máximo? ¿Por cuántos gramos se pasa o cuántos gramos más caben?',
        'Se pasa de peso, por ' + (totG - limitKg * 1000) + ' gramos',
        ['No se pasa de peso, aún caben 250 gramos más', 'Es exactamente igual a 2 kilogramos', 'Se pasa de peso, por 450 gramos'],
        '5 × 450 = 2 250 gramos > 2 000 gramos (2 kilogramos), ¡se pasa por 2 250 - 2 000 = 250 gramos!',
        { mode: 'mc', trap: 'Unificar en gramos al comparar el límite de peso' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'El paquete A pesa 1 kilogramo 250 gramos, y es más «ligero» que el paquete B por ' + diff + ' gramos. ¿Cuántos gramos pesa el paquete B?',
        b + ' gramos', [(a - diff) + ' gramos', (b + 100) + ' gramos', (a + 1000) + ' gramos'],
        'A es más ligero, así que B es más pesado; se suma: 1 250 + ' + diff + ' = ' + b + ' gramos (¡al ver «ligero», no restes por error!).',
        { mode: 'fill', trap: 'Comparación inversa: sumar al ver «más ligero»' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Problema con operación combinada) Una caja regalo contiene ' + n + ' manzanas del mismo tamaño y pesa en total con la caja ' + tot + ' gramos. Sabiendo que la caja vacía pesa ' + box + ' gramos, ¿cuántos gramos pesa cada manzana en promedio? (Es obligatorio escribir la expresión con paréntesis)',
        each + ' gramos', [Math.round(tot / n) + ' gramos', (tot - box) + ' gramos', (each + 20) + ' gramos'],
        'Operación combinada: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' gramos (¡no olvides restar la caja vacía antes de dividir!).',
        { mode: 'word', trap: 'Restar primero la caja vacía y luego repartir (con paréntesis)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Problema de ingenio) Una balanza muestra que el peso de 1 sandía equivale exactamente al de 4 manzanas iguales. Si cada manzana pesa ' + apple + ' gramos, ¿cuántos gramos pesan en total 1 sandía y 2 manzanas?',
        tot + ' gramos', [melon + ' gramos', (apple * 5) + ' gramos', (apple * 8) + ' gramos'],
        '1 sandía + 2 manzanas = el peso de 4 + 2 = 6 manzanas: ' + apple + ' × 6 = ' + tot + ' gramos!',
        { mode: 'word', trap: 'Sustitución de equivalencias para hallar el peso total' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Escribe « ' + d + ' dólar(es) y ' + c + ' décimas» en el formato habitual de precios de las tiendas de Hong Kong (dos decimales):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 décima = 10 céntimos = $0.10, por lo que ' + d + ' dólar(es) y ' + c + ' décimas se escribe ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'La etiqueta de precio de papelería dice «$' + d + '.' + c + ' 0», ¿cuántos dólares y cuántas décimas son?',
        d + ' dólar(es) y ' + c + ' décimos', [d + ' dólar(es) y ' + (c * 10) + ' décimos', c + ' dólar(es) y ' + d + ' décimos', d + ' dólar(es) y ' + c + ' céntimos'],
        'La primera cifra después del punto decimal representa las «décimas», así que son ' + d + ' dólar(es) y ' + c + ' décimas.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Un bolígrafo cuesta ' + d1 + ' dólar(es) y ' + c1 + ' décimas y un cuaderno cuesta ' + d2 + ' dólar(es) y ' + c2 + ' décimas, ¿cuántos dólares hay que pagar en total?',
        tot.toFixed(1) + ' €', [H.rd(tot + 1, 1).toFixed(1) + ' €', H.rd(tot - 1, 1).toFixed(1) + ' €', H.rd(tot + 0.2, 1).toFixed(1) + ' €'],
        'Sumar dólares con dólares y décimas con décimas: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' $.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Cálculo: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' décimas + ' + c2 + ' décimos = ' + (c1 + c2) + ' décimas (llevamos 1 dólar y quedan ' + (c1 + c2 - 10) + ' décimas), en total $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Cálculo: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' décimas no alcanzan para restar ' + c2 + ' décimas; tomamos 1 dólar como 10 décimas: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, '¿Cuántas monedas de «50 céntimos ($0.50)» equivalen exactamente a ' + dollars + ' dólares?',
        (dollars * 2) + ' manzanas', [dollars + ' manzanas', (dollars * 5) + ' manzanas', (dollars * 10) + ' manzanas'],
        '2 monedas de 50 céntimos = 1 dólar, por lo que ' + dollars + ' dólares necesitan ' + dollars + ' × 2 = ' + (dollars * 2) + ' monedas de 50 céntimos.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Un billete de ' + note + ' dólares de Hong Kong se puede cambiar exactamente por cuántos billetes de ' + small + ' dólares se puede cambiar exactamente?',
        cnt + ' pegatinas', [(cnt * 2) + ' pegatinas', (cnt + 1) + ' pegatinas', (cnt - 1) + ' pegatinas'],
        note + ' ÷ ' + small + ' = ' + cnt + ' pegatinas.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'En el monedero hay ' + n5 + ' monedas de 5 dólares, ' + n2 + ' monedas de 2 dólares y ' + n50c + ' monedas de 50 céntimos, ¿cuántos dólares hay en total?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Se compra un libro de cuentos que cuesta $' + price.toFixed(2) + ' y se paga con un billete de 50 dólares, ¿cuántos dólares deben devolver de cambio?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'La misma botella de agua cuesta en la tienda A $' + p1.toFixed(2) + ', y en la tienda B cuesta $' + p2.toFixed(2) + '. ¿Cuántos dólares más barata es la tienda B que la tienda A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Entre las monedas de curso legal actuales en Hong Kong, ¿cuál de estos valores [NO] existe?',
        '3 dólares', ['2 dólares', '5 décimos', '10 euros'],
        'Las monedas en circulación en Hong Kong son de 10, 20 y 50 céntimos, y de 1, 2, 5 y 10 dólares; no existe la moneda de 3 dólares.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Sofía compró una tartaleta de huevo por $' + a.toFixed(2) + ', zumo por $' + b.toFixed(2) + ' y pan por $' + c.toFixed(2) + ', ¿cuántos dólares debe pagar en total?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Se compra una mochila que cuesta $' + price.toFixed(2) + ' y se paga con un billete de 100 dólares, ¿cuántos dólares deben devolver de cambio? (¡Cuidado al reagrupar dólares en décimas!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Escribe $100 como $100.00 y toma 1 de los dólares: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (no calcules por error $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Olvidar restar 1 dólar al restar décimas de un entero' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Un álbum de dibujo cuesta ' + a + ' dólares y una caja de lápices de colores cuesta $' + b.toFixed(2) + ', ¿cuántos dólares cuestan ambos juntos?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dólares son $' + a + '.00; alinea el punto decimal para sumar: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'No alinear el punto decimal entre enteros y decimales' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Una maqueta de juguete cuesta $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' ahora solo tiene $' + have.toFixed(2) + ', ¿cuántos dólares le faltan para poder comprarlo?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Falta = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Calcular lo que falta reagrupando dólares y décimas' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Lista de precios de la cantina: sándwich $12.80, chocolate caliente $9.50, ensalada $25.00. Lucas solo compró un sándwich y un chocolate caliente, ¿cuántos dólares debe pagar en total?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'El precio de la ensalada es un dato sobrante; precio total = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Datos distractores en la lista de precios' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Escribe « ' + d + ' dólar(es) y ' + c + ' décimas» como precio, Mateo escribió «$' + d + '.0' + c + ' », ¿está bien escrito? ¿Cómo debería escribirse correctamente?',
        'Incorrecto, debe escribirse $' + d + '.' + c + '0',
        ['Correcto, es $' + d + '.0' + c, 'Incorrecto, debe escribirse $' + d + '.00' + c, 'Incorrecto, debe escribirse $0. ' + d + c],
        c + ' décimos = ' + (c * 10) + ' céntimos, debe escribirse en el lugar de las décimas como $' + d + '.' + c + '0($' + d + '.0' + c + ' son ' + c + ' céntimos!).',
        { mode: 'mc', trap: 'Confundir décimas con céntimos ($X.0Y frente a $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Comprar material de papelería cuesta en total $' + price.toFixed(2) + ', Lucía pagó con [dos billetes de 20 dólares], ¿cuántos dólares deben devolverle de cambio?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Con dos billetes de 20 dólares paga $40.00; cambio = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Calcular el pago total con varios billetes' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema con operación combinada) Oferta del supermercado: «$5 de descuento por compras de $50 o más». Mamá compró fruta por $28.50 y leche fresca por $26.80, y pagó con un billete de 100 dólares. ¿Cuántos dólares deben devolverle de cambio? (Es obligatorio escribir la expresión con paréntesis)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Expresión: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Descuento por compra mínima y cambio decimal de 100 dólares' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema con operación combinada) Cada caja de chocolates cuesta $' + p.toFixed(2) + ', papá compró 2 cajas y pagó con un billete de $50. ¿Cuánto dinero le deben devolver?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 cajas cuestan en total $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; cambio: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Sumar dos artículos del mismo precio y calcular el cambio' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P3 Topics 13–17（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 13: MATH-P3-13-PARALLEL  平行線（永不相交且距離處處相等的直線）
   - 14: MATH-P3-14-QUADS2    四邊形（二）：平行四邊形與梯形的特性
   - 15: MATH-P3-15-TRIS      三角形（直角、等腰、等邊三角形分類與重疊身分）
   - 16: MATH-P3-16-GRIDMAP   地圖與位置進階（多步方向路線追蹤）
   - 17: MATH-P3-17-BARCHART  棒形圖（一）：一格代表 1、2 或 5 個單位及半格讀數
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Observa las dos rectas A y B de la figura. ¿Qué relación hay entre ellas?',
        'Son paralelas entre sí (forman un par de rectas paralelas)', ['Son perpendiculares entre sí', 'Se cortan formando un ángulo agudo', 'Son líneas curvas'],
        'Por mucho que se prolonguen las rectas A y B por ambos extremos, nunca se cortan y la distancia perpendicular entre ellas es siempre igual; son un par de rectas paralelas.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'En la figura, las dos rectas se cortan formando un ángulo recto (90°). ¿Cómo se llaman estas dos rectas?',
        'Rectas perpendiculares (perpendiculares entre sí)', ['Rectas paralelas (paralelas entre sí)', 'Línea curva', 'Arcos'],
        'Dos rectas que se cortan formando un ángulo recto se llaman «rectas perpendiculares»; las que nunca se cortan se llaman «rectas paralelas».',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'En un mismo plano, ¿cuál de las siguientes definiciones describe con mayor precisión «un par de rectas paralelas»?',
        'Dos rectas que nunca se cortan y cuya distancia perpendicular entre sí es siempre la misma',
        ['Dos segmentos son paralelos con solo no tocarse por ahora', 'Dos segmentos que deben tener exactamente la misma longitud', 'Dos rectas que deben estar colocadas en posición horizontal'],
        'La clave de las rectas paralelas es que «si se prolongan infinitamente nunca se cortan» y «su distancia perpendicular es siempre igual», sin importar su longitud ni que sean horizontales.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Los dos raíles rectos de una vía de metro', 'Los dos bordes rectos, superior e inferior, de una regla', 'Las franjas blancas rectas de un paso de peatones', 'Los bordes superior e inferior de una pizarra rectangular']);
      return H.mkQ(1, '¿Cuál de los siguientes ejemplos de la vida diaria representa mejor unas «rectas paralelas»?',
        good, ['Las dos hojas abiertas de unas tijeras', 'Las agujas de las horas y de los minutos de un reloj a las 3 en punto', 'Los dos trazos de la letra «V»'],
        good + ' mantienen siempre la misma distancia entre sí y no se cortan; son un ejemplo de rectas paralelas.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, '¿Cuántos pares de lados opuestos paralelos entre sí tiene un rectángulo en total?',
        '2 pares', ['1 par', '4 pares', '0 pares'],
        'Un rectángulo tiene 1 par «arriba y abajo» y 1 par «a la izquierda y a la derecha», lo que suma 2 pares de lados opuestos paralelos.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Observa el trapecio de la figura. ¿Cuántos pares de lados paralelos entre sí tiene y cuáles son?',
        'Solo 1 par (el lado superior A y el lado inferior C)', ['Tiene 2 pares (A con C, y B con D)', 'Tiene 4 pares', 'No tiene lados paralelos'],
        'Un trapecio solo tiene un par de lados opuestos paralelos (A // C); los lados no paralelos B y D se acabarán cortando si se prolongan hacia arriba.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, '¿Cuántos pares de lados paralelos entre sí puede tener como máximo un triángulo?',
        '0 pares (no tiene lados paralelos)', ['1 par', '2 pares', '3 pares'],
        'En un triángulo, dos lados cualesquiera siempre se cortan en un vértice, ¡así que es imposible que tenga lados paralelos!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, '¿Cuántos pares de lados opuestos paralelos entre sí tiene un «hexágono regular» en total?',
        '3 pares', ['2 pares', '6 pares', '1 par'],
        'En un hexágono regular, sus 6 lados son paralelos dos a dos, es decir, 6 ÷ 2 = 3 pares de rectas paralelas.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'La recta A y la recta B son paralelas entre sí. Si en el extremo izquierdo la distancia perpendicular entre ambas rectas mide ' + d + ' cm, entonces, al desplazarse 20 cm hacia la derecha, ¿cuántos cm mide la distancia perpendicular entre las dos rectas?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'La distancia entre rectas paralelas es igual en todas partes; por mucho que te desplaces hacia la derecha, la distancia perpendicular sigue siendo de ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Para trazar con precisión una recta paralela a otra dada, ¿qué par de instrumentos geométricos se suele deslizar conjuntamente?',
        'Una regla y una escuadra', ['Solo un compás', 'Solo una goma de borrar', 'Solo un transportador de ángulos'],
        'Apoyando un cateto de la escuadra contra la regla y deslizándola, se pueden trazar rectas paralelas con precisión.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Entre las siguientes letras mayúsculas estándar de imprenta, ¿cuál contiene un par de «rectas paralelas»?',
        good, ['L', 'T', 'V'],
        'La letra ' + good + ' contiene trazos paralelos entre sí; L y T solo tienen rectas perpendiculares, y los dos lados de V se cortan.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Dos rectas inclinadas 45° hacia arriba a la derecha mantienen siempre la misma distancia entre sí. ¿Son rectas paralelas?',
        'Sí, las rectas paralelas pueden ser horizontales, verticales o tener cualquier inclinación',
        ['No, las rectas paralelas deben ser horizontales', 'No, las rectas inclinadas nunca pueden ser paralelas', 'Solo las rectas verticales se consideran paralelas'],
        '¡Mientras estén en el mismo plano y nunca se corten, pueden ser paralelas en cualquier dirección (horizontal, vertical o inclinada)!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Observa los dos segmentos verdes de la figura. Ahora mismo no se cortan; ¿son paralelos? ¿Por qué?',
        'No, porque la distancia entre ambos se va estrechando y, si se prolongan hacia la derecha, acabarán cortándose',
        ['Sí, porque en el dibujo las dos líneas no se tocan', 'Sí, porque ambas son líneas rectas', 'No se puede saber'],
        '¡Para saber si son paralelas hay que comprobar si se cortan al «prolongarlas infinitamente»! En la figura son más anchas a la izquierda y más estrechas a la derecha: al prolongarlas se cortarán, así que no son paralelas.',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Confundir segmentos cortos que aún no se cortan con rectas paralelas' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'El segmento A mide 3 cm y el segmento B mide 10 cm; ambos están en posición horizontal y separados por 4 cm en toda su extensión. ¿Son paralelos entre sí?',
        'Son paralelos entre sí (el paralelismo no depende de la longitud de los segmentos)', ['No son paralelos, porque no tienen la misma longitud', 'No son paralelos, porque uno es demasiado corto', 'Solo pueden considerarse perpendiculares'],
        '¡El paralelismo solo depende de si tienen la misma dirección y nunca se cortan al prolongarlos; no tiene nada que ver con la longitud de los segmentos!',
        { mode: 'mc', trap: 'Creer erróneamente que los segmentos paralelos deben tener la misma longitud' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'En un mismo plano, la recta A es perpendicular a la recta C y la recta B también es perpendicular a la recta C (A y B son rectas distintas). ¿Qué relación hay entre la recta A y la recta B?',
        'Son paralelas entre sí', ['Son perpendiculares entre sí', 'Se cortan formando un ángulo agudo', 'No tienen ninguna relación'],
        'En un mismo plano, dos rectas perpendiculares a una misma recta son necesariamente «paralelas entre sí» (por ejemplo, los dos largueros de una escalera son perpendiculares a los peldaños).',
        { mode: 'mc', trap: 'Dos rectas perpendiculares a una tercera son siempre paralelas entre sí' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'La distancia perpendicular entre dos rectas paralelas es de ' + d + ' cm. Si se traza un «segmento oblicuo» entre las dos rectas paralelas para unirlas, ¿cómo será siempre la longitud de ese segmento oblicuo?',
        'Mayor que ' + d + ' cm', ['Igual a ' + d + ' cm', 'Menor que ' + d + ' cm', 'Tiene que ser ' + (d * 2) + ' cm'],
        'Entre dos rectas paralelas, «el segmento perpendicular es el más corto»; cualquier segmento oblicuo que las una mide siempre más que la distancia perpendicular de ' + d + ' cm.',
        { mode: 'mc', trap: 'El segmento perpendicular entre rectas paralelas es el más corto' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'En la letra mayúscula «E», los tres segmentos horizontales (superior, medio e inferior) son paralelos entre sí. ¿Cuántos pares de rectas paralelas forman en total?',
        '3 pares (superior con medio, medio con inferior, superior con inferior)', ['1 par', '2 pares', '6 pares'],
        '3 rectas paralelas entre sí se emparejan de dos en dos: la 1.ª con la 2.ª, la 2.ª con la 3.ª y la 1.ª con la 3.ª; ¡en total son 3 pares!',
        { mode: 'mc', trap: '3 rectas paralelas forman 3 pares y no 2 pares' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Entre dos rectas paralelas horizontales se trazan 3 segmentos perpendiculares que unen la recta superior con la inferior. ¿Cómo son las longitudes y la relación de posición de estos 3 segmentos perpendiculares?',
        'Tienen exactamente la misma longitud y son paralelos entre sí',
        ['Tienen longitudes distintas, pero son paralelos entre sí', 'Tienen la misma longitud, pero se cortan entre sí', 'Solo el segmento del centro es el más largo'],
        'La distancia entre rectas paralelas es igual en todas partes, y los segmentos perpendiculares a una misma recta son paralelos entre sí; por lo tanto, ¡los 3 segmentos perpendiculares tienen la misma longitud y son paralelos entre sí!',
        { mode: 'mc', trap: 'Todos los segmentos perpendiculares entre rectas paralelas son iguales en longitud y paralelos' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Para pensar) En un mismo plano, si se cruzan «dos pares de rectas paralelas en direcciones distintas», ¿qué tipo de figura es «necesariamente» el cuadrilátero que forman en el centro?',
        'Paralelogramo', ['Trapecio', 'Cuadrado', 'Triángulo'],
        'El cuadrilátero formado tiene justamente «dos pares de lados opuestos paralelos», por lo que es necesariamente un paralelogramo (si ambos pares son perpendiculares será un rectángulo o un cuadrado, pero sigue siendo un paralelogramo).',
        { mode: 'mc', trap: 'Dos pares de rectas paralelas que se cruzan siempre forman un paralelogramo' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Para pensar) En un pentágono regular, ¿cuántos pares de lados paralelos entre sí hay en total? (¡Cuidado con los polígonos regulares de número impar de lados!)',
        '0 pares (no tiene lados paralelos entre sí)', ['1 par', '2 pares', '5 pares'],
        'Solo los polígonos regulares con un número «par» de lados (cuadrado, hexágono regular, octógono regular…) tienen lados opuestos paralelos; ¡en un pentágono regular no hay ningún par de lados paralelos!',
        { mode: 'mc', trap: 'Los polígonos regulares de número impar de lados no tienen lados opuestos paralelos' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Respecto al «paralelogramo», ¿cuál de las siguientes propiedades cumple siempre?',
        'Tiene dos pares de lados opuestos paralelos, y los lados opuestos tienen la misma longitud',
        ['Solo tiene un par de lados opuestos paralelos', 'Los cuatro lados deben ser todos iguales', 'Los cuatro ángulos deben ser rectos'],
        'Un paralelogramo tiene dos pares de lados opuestos paralelos e iguales, y ángulos opuestos iguales; pero no tiene por qué tener ángulos rectos ni los cuatro lados iguales.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Si un cuadrilátero «solo tiene un par de lados opuestos paralelos», ¿cómo se llama esa figura?',
        'Trapecio', ['Paralelogramo', 'Rectángulo', 'Cuadrado'],
        'Un cuadrilátero que solo tiene un par de lados opuestos paralelos es un trapecio.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Dos lados contiguos de un paralelogramo miden ' + a + ' cm y ' + b + ' cm respectivamente. ¿Cuántos cm miden los otros dos lados?',
        a + ' cm y ' + b + ' cm', [a + ' cm y ' + a + ' cm', b + ' cm y ' + b + ' cm', (a + b) + ' cm y ' + b + ' cm'],
        'En un paralelogramo los lados opuestos son iguales, por lo que los otros dos lados opuestos siguen midiendo ' + a + ' cm y ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Dos lados contiguos de un paralelogramo miden ' + a + ' centímetros y ' + b + ' centímetros. ¿Cuál es la longitud total de sus cuatro lados (perímetro) en centímetros?',
        p + ' centímetros', [(a + b) + ' centímetros', (a * b) + ' centímetros', (2 * a + b) + ' centímetros'],
        'Los lados opuestos son iguales; longitud total = (' + a + ' + ' + b + ') × 2 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, '¿Cuántos ángulos rectos tiene en total un «trapecio rectángulo»?',
        '2 monedas', ['1 moneda', '3', '4 números'],
        'Las bases superior e inferior de un trapecio son paralelas; si un lado no paralelo es perpendicular a una base, forma un ángulo recto tanto con la base superior como con la inferior, ¡2 ángulos rectos en total!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Además de tener solo un par de lados opuestos paralelos, ¿qué otra propiedad especial tiene el «trapecio isósceles»?',
        'Sus dos lados no paralelos tienen la misma longitud', ['La base superior y la base inferior tienen la misma longitud', 'Los cuatro lados son todos iguales', 'Los cuatro ángulos son rectos'],
        'Los dos lados oblicuos de un trapecio isósceles tienen la misma longitud (pero las bases superior e inferior no pueden ser iguales, ¡o se convertiría en un paralelogramo!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Según la clasificación de matemáticas de primaria de Hong Kong, ¿cuál de los siguientes cuadriláteros PERTENECE a los paralelogramos?',
        'Tanto el rectángulo como el cuadrado son paralelogramos',
        ['Solo las figuras inclinadas son paralelogramos; el rectángulo no cuenta', 'El trapecio es un paralelogramo', 'Solo el cuadrado cuenta; el rectángulo no'],
        '¡Tanto el rectángulo como el cuadrado tienen dos pares de lados opuestos paralelos, así que cumplen perfectamente la definición de paralelogramo!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Mateo quiere usar 4 pajitas para construir un paralelogramo. ¿Con cuál de los siguientes grupos de longitudes de pajitas PUEDE formar un paralelogramo?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Los lados opuestos de un paralelogramo deben ser iguales, por lo que las 4 pajitas deben formar dos pares de igual longitud (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Si se quiere construir un «trapecio isósceles», ¿cuál de los siguientes grupos de longitudes de lados es el más adecuado?',
        'Base superior 5 cm, base inferior 9 cm, y los dos lados no paralelos de 6 cm cada uno',
        ['Base superior 7 cm, base inferior 7 cm, y los dos lados no paralelos de 6 cm cada uno', 'Los cuatro lados de 6 cm', 'Base superior 5 cm, base inferior 9 cm, y los dos lados no paralelos de 4 cm y 7 cm'],
        'Un trapecio isósceles debe tener «los dos lados no paralelos iguales» y «las bases de distinta longitud» (si ambas bases midieran 7 cm, ¡sería un paralelogramo!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'En un trapecio, ¿cómo se llama el par de lados opuestos que son paralelos entre sí?',
        'Base superior y base inferior', ['Los dos lados laterales', 'Diagonales', 'Altura e hipotenusa'],
        'En un trapecio, el par de lados paralelos entre sí son la «base superior» y la «base inferior» (¡aunque el trapecio esté girado de lado, los lados opuestos paralelos siguen siendo las bases!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Las rejas extensibles y los percheros plegables suelen diseñarse con una red en forma de «paralelogramo». ¿Qué propiedad del paralelogramo aprovechan?',
        'Se deforma fácilmente al tirar o empujar (no tiene rigidez)', ['Nunca se deforma (tiene rigidez)', 'Solo tiene un par de lados paralelos', 'Sus cuatro ángulos son siempre rectos'],
        'El triángulo tiene rigidez y no se deforma fácilmente; el paralelogramo se mueve, se estira y se deforma con facilidad, por lo que es ideal para rejas extensibles.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, '¿Cuántos lados y cuántos ángulos tienen tanto el paralelogramo como el trapecio?',
        '4 lados y 4 ángulos', ['3 lados y 3 ángulos', '4 lados y 2 ángulos', '5 lados y 5 ángulos'],
        'Ambos pertenecen a los cuadriláteros, por lo que cada uno tiene 4 lados rectos y 4 ángulos.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'En un geoplano se ha formado un rectángulo (base superior de 5 cuadros y base inferior de 5 cuadros). Si solo se estira la goma de la esquina superior derecha 2 cuadros hacia la derecha (quedando la base superior de 7 cuadros y la base inferior de 5 cuadros), ¿en qué cuadrilátero se convierte?',
        'Trapecio rectángulo', ['Paralelogramo', 'Cuadrado', 'Rombo'],
        'Las bases superior e inferior siguen siendo paralelas pero ya no tienen la misma longitud (7 ≠ 5), y en el lado izquierdo se conservan dos ángulos rectos, ¡así que se convierte en un «trapecio rectángulo»!',
        { mode: 'mc', trap: 'Mover un solo vértice en el geoplano convierte un paralelogramo en trapecio' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, '¿Cuántos ángulos rectos puede tener «como máximo» un trapecio?',
        '2 monedas', ['1 moneda', '3', '4 números'],
        'Si un cuadrilátero tiene 3 ángulos rectos, el 4.º ángulo también será necesariamente recto, convirtiéndose en un rectángulo (dos pares de lados paralelos, ¡ya no es un trapecio!). ¡Por eso un trapecio solo puede tener como máximo 2 ángulos rectos!',
        { mode: 'mc', trap: 'Un trapecio no puede tener 3 ni 4 ángulos rectos' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, '¿Cuántos lados de igual longitud puede tener «como máximo» un trapecio?',
        '3 lados', ['2 lados', '4 lados', '0 lados'],
        'Si los 4 lados fueran iguales, sería un rombo o un cuadrado (dos pares de lados paralelos, no un trapecio); pero un trapecio isósceles con «base superior = lado izquierdo = lado derecho» sí puede tener 3 lados iguales.',
        { mode: 'mc', trap: 'Un trapecio tiene como máximo 3 lados iguales (con 4 se vuelve rombo)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Si giramos un trapecio 90° de lado, de modo que los lados opuestos paralelos queden a la izquierda y a la derecha, ¿sigue siendo un trapecio?',
        'Sí, la forma de una figura no cambia al girarla', ['No, los lados paralelos de un trapecio deben estar arriba y abajo', 'Se convierte en un paralelogramo', 'Se convierte en un rectángulo'],
        'Mientras siga teniendo «solo un par de lados opuestos paralelos», ¡sin importar en qué ángulo se gire, sigue siendo un trapecio!',
        { mode: 'mc', trap: 'La forma de una figura no cambia tras girarla' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Al inclinar un marco rectangular para convertirlo en un paralelogramo común, ¿qué cambia en las longitudes de sus cuatro lados y en sus cuatro ángulos?',
        'La longitud de los cuatro lados no cambia; los cuatro ángulos rectos se convierten en dos ángulos agudos y dos ángulos obtusos',
        ['Los cuatro lados se acortan; los cuatro ángulos siguen siendo rectos', 'Los lados opuestos dejan de ser iguales; se convierte en trapecio', 'Los cuatro lados se alargan; aparecen dos ángulos rectos'],
        'La longitud de los lados del marco no cambia, por lo que los lados opuestos siguen siendo iguales y paralelos; pero los 4 ángulos de 90° pasan a ser 2 ángulos agudos y 2 ángulos obtusos.',
        { mode: 'mc', trap: 'Al inclinar el marco, los lados no cambian pero los ángulos sí' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Entre «cuadrado, rectángulo, paralelogramo común, trapecio rectángulo y trapecio isósceles», ¿cuántas figuras tienen «dos pares de lados opuestos paralelos»? (Solo puntúa si todas son correctas)',
        '3 tipos (cuadrado, rectángulo, paralelogramo común)', ['1 tipo (solo el paralelogramo común)', '2 tipos (rectángulo y cuadrado)', 'Todos los 5 tipos los tienen'],
        'Ambos tipos de trapecio solo tienen un par de lados paralelos; el cuadrado, el rectángulo y el paralelogramo común suman 3 tipos con dos pares de lados paralelos.',
        { mode: 'mc', trap: 'Al clasificar la familia de cuadriláteros se suele olvidar contar el cuadrado y el rectángulo' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Problema) La base superior de un trapecio isósceles mide ' + top + ' cm, la base inferior mide ' + bot + ' cm y uno de sus lados laterales mide ' + leg + ' cm. Si se rodea todo el contorno de este trapecio isósceles con una cinta de 30 cm, ¿alcanza la cinta? ¿Cuántos cm sobran o faltan?',
        'Sí alcanza, sobran ' + (30 - p) + ' cm', ['No alcanza, faltan ' + (30 - p) + ' cm', 'Sí alcanza, sobran ' + (30 - top - bot - leg) + ' cm', 'Se gasta exactamente toda'],
        'En un trapecio isósceles, ambos lados laterales miden ' + leg + ' cm; perímetro = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, sobran 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Para el perímetro del trapecio isósceles hay que sumar los dos lados laterales' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Reto) De un trapecio con base superior de ' + top + ' cm, base inferior de ' + bot + ' cm y lado izquierdo de ' + leg + ' cm, se hace un corte paralelo al lado izquierdo para dividirlo en un paralelogramo y un triángulo. ¿Cuántos cm mide la base de este triángulo?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Las bases superior e inferior del paralelogramo formado miden ambas ' + top + ' cm, por lo que la parte restante de la base inferior original (la base del triángulo) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Relación entre las bases al dividir un trapecio en paralelogramo y triángulo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Observa las longitudes de los tres lados del triángulo en la figura. ¿Qué tipo de triángulo es?',
        'Triángulo equilátero', ['Triángulo escaleno', 'Triángulo rectángulo', 'Triángulo obtusángulo'],
        'Los tres lados miden ' + s + ' cm (los tres lados son iguales), por lo tanto es un triángulo equilátero.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Observa las longitudes de los lados del triángulo en la figura. ¿Qué tipo de triángulo es?',
        'Triángulo isósceles', ['Triángulo equilátero', 'Triángulo escaleno', 'Triángulo rectángulo'],
        'Tiene dos lados de igual longitud (cada uno de ' + leg + ' cm) y otro distinto; es un triángulo isósceles.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Observa la figura: este triángulo tiene un ángulo recto y sus tres lados tienen longitudes diferentes (6 cm, 8 cm, 10 cm). ¿Cómo se llama este triángulo?',
        'Triángulo rectángulo', ['Triángulo equilátero', 'Triángulo isósceles', 'Triángulo rectángulo isósceles'],
        'Tiene un ángulo recto y sus tres lados son desiguales, por lo que es un triángulo rectángulo (no isósceles).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Observa la figura: este triángulo tiene un ángulo recto y los dos lados que forman el ángulo recto miden ambos ' + s + ' cm. ¿Qué dos clasificaciones de triángulo cumple a la vez?',
        'Triángulo rectángulo isósceles (es a la vez isósceles y rectángulo)',
        ['Triángulo rectángulo equilátero', 'Triángulo rectángulo escaleno', 'Solo es triángulo isósceles, no triángulo rectángulo'],
        'Como tiene dos lados iguales y un ángulo recto, se llama «triángulo rectángulo isósceles».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Un lado de un triángulo equilátero mide ' + s + ' centímetros, ¿cuál es su perímetro en centímetros?',
        p + ' centímetros', [(s * 4) + ' centímetros', (s * 2) + ' centímetros', (s + 3) + ' centímetros'],
        'Un triángulo equilátero tiene sus tres lados iguales: ' + s + ' × 3 = ' + p + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Con un alambre de ' + p + ' cm de largo se forma exactamente un triángulo equilátero. ¿Cuánto mide su lado en cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Lado = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'La base de un triángulo isósceles mide ' + base + ' cm y uno de sus lados laterales mide ' + leg + ' cm, ¿cuál es su perímetro en cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Los dos lados iguales miden ' + leg + ' cm; perímetro = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'El perímetro de un triángulo isósceles es de ' + p + ' cm y la base mide ' + base + ' cm, ¿cuánto mide cada lado igual en cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Lado igual = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Los cuadros de bicicleta y las estructuras de acero de los puentes suelen construirse en forma de «triángulo». ¿Qué propiedad del triángulo aprovechan?',
        'Es firme y no se deforma fácilmente (tiene rigidez)', ['Se alarga y se acorta con facilidad', 'Sus tres lados siempre tienen la misma longitud', 'Siempre tiene un ángulo recto'],
        'Cuando se fijan las longitudes de los tres lados de un triángulo, su forma no puede cambiar; tiene una estabilidad muy alta.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, '¿Qué propiedad tienen los tres ángulos interiores de un triángulo equilátero?',
        'Los tres ángulos son iguales entre sí (todos son ángulos agudos)', ['Tiene un ángulo recto y dos ángulos agudos', 'Tiene un ángulo obtuso y dos ángulos agudos', 'Los tres ángulos tienen distinto tamaño'],
        'En un triángulo equilátero, los tres lados son iguales y los tres ángulos también son totalmente iguales (todos son ángulos agudos de 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, '¿Cuál de los siguientes grupos de longitudes forma un «triángulo escaleno»?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7 y 9 tienen los tres lados de distinta longitud, por lo que es un triángulo escaleno.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'En la mesa hay cuatro pajitas de 4 cm, 7 cm, 7 cm y 10 cm. Si hay que elegir 3 pajitas para formar un triángulo isósceles, ¿cómo se pueden elegir?',
        'Elegir 7 cm, 7 cm y 4 cm (o 7 cm, 7 cm y 10 cm)',
        ['Elegir 4 cm, 7 cm y 10 cm', 'Solo se pueden usar las 4 pajitas juntas', 'No se puede formar un triángulo isósceles'],
        'Debe incluir las dos pajitas iguales de 7 cm como lados iguales, y sirve cualquiera de las otras, 4 cm o 10 cm, como base (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Según la definición de clasificación de matemáticas de primaria de Hong Kong, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'Todos los triángulos equiláteros pertenecen a los triángulos isósceles',
        ['Los triángulos equiláteros no pertenecen a los triángulos isósceles', 'Todos los triángulos isósceles son triángulos equiláteros', 'Un triángulo equilátero puede ser un triángulo rectángulo'],
        'El triángulo isósceles se define como aquel que tiene «al menos dos lados iguales»; como el triángulo equilátero tiene tres lados iguales, cumple «al menos dos lados iguales», ¡así que pertenece sin duda a los triángulos isósceles!',
        { mode: 'mc', trap: 'Definición de inclusión de conjuntos en Hong Kong: equilátero pertenece a isósceles' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, '¿Cuántos ángulos rectos puede tener «como máximo» un triángulo?',
        '1 moneda', ['2 monedas', '3', '0'],
        'Si tuviera 2 ángulos rectos, dos lados serían paralelos entre sí y no podrían cruzarse para formar el tercer vértice (además la suma de ángulos superaría 180°), ¡así que solo puede tener como máximo 1 ángulo recto!',
        { mode: 'mc', trap: 'Un triángulo tiene como máximo 1 ángulo recto' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Sofía dice: «Puedo dibujar un [triángulo rectángulo equilátero]». ¿Estás de acuerdo? ¿Por qué?',
        'No estoy de acuerdo; los tres ángulos de un triángulo equilátero son iguales (todos agudos), no puede tener un ángulo recto',
        ['Estoy de acuerdo; enderezando un triángulo equilátero tendrá un ángulo recto', 'Estoy de acuerdo; al cortar un cuadrado por la mitad se obtiene un triángulo rectángulo equilátero', 'No estoy de acuerdo; un triángulo equilátero tiene un ángulo obtuso'],
        'Al cortar un cuadrado por la mitad se obtiene un triángulo rectángulo «isósceles» (la hipotenusa es más larga que los catetos), ¡de ningún modo un triángulo rectángulo equilátero! ¡Un triángulo equilátero siempre tiene tres ángulos agudos de 60°!',
        { mode: 'mc', trap: 'Confundir rectángulo isósceles con rectángulo equilátero' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, '¿Cuál de los siguientes grupos de longitudes de pajitas «no puede» formar un triángulo? (¡Atención a la suma de los dos lados más cortos!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8; la suma de los dos lados más cortos ni siquiera alcanza la longitud del lado más largo, ¡no pueden cerrarse para formar un triángulo!',
        { mode: 'mc', trap: 'La suma de los dos lados más cortos debe ser mayor que el tercer lado' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Con tres pajitas de 4 cm, 5 cm y 9 cm unidas por sus extremos, ¿se puede formar un triángulo?',
        'No se puede, porque 4 + 5 = 9 y solo quedarían superpuestas en una línea recta',
        ['Sí, forman un triángulo escaleno', 'Sí, forman un triángulo rectángulo', 'Sí, forman un triángulo isósceles'],
        'La suma de los dos lados más cortos debe ser «estrictamente mayor» que el tercer lado (con 4 + 5 = 9 solo se estiran y se superponen en línea recta, ¡no forman triángulo!).',
        { mode: 'mc', trap: 'Si la suma de los dos lados cortos es igual al tercer lado tampoco forma triángulo' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Dos de los lados de un triángulo isósceles miden 3 cm y 7 cm respectivamente. ¿Cuál es el perímetro de este triángulo isósceles en cm? (¡Comprueba con cuidado si se puede formar!)',
        '17 cm', ['13 cm', 'Tanto 13 cm como 17 cm son posibles', '10 cm'],
        'Si los lados iguales fueran de 3 cm: 3 + 3 = 6 < 7, ¡no forman un triángulo! Por eso los lados iguales deben ser de 7 cm; los tres lados son 7, 7 y 3, ¡y el perímetro = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Al hallar el perímetro con dos lados de un triángulo isósceles, usa la desigualdad triangular para descartar soluciones imposibles' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Problema con operación) Se deshace un alambre que forma exactamente un cuadrado de ' + sqS + ' cm de lado y se vuelve a doblar para formar un triángulo equilátero. ¿Cuánto mide cada lado del triángulo equilátero en cm?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Longitud total del alambre = ' + sqS + ' × 4 = ' + p + ' cm; lado del triángulo equilátero = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Conservación del perímetro al transformar figuras' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Problema de ingenio) Dentro de un sobre hay un triángulo y solo se ve «un ángulo agudo». ¿Qué tipo de triángulo puede ser?',
        'Puede ser acutángulo, rectángulo u obtusángulo',
        ['Seguro que es un triángulo acutángulo', 'Seguro que es un triángulo equilátero', 'Seguro que no es un triángulo obtusángulo'],
        '¡Todo triángulo tiene al menos 2 ángulos agudos! Por eso, viendo solo 1 ángulo agudo no se pueden saber los otros dos; ¡los tres tipos son posibles!',
        { mode: 'mc', trap: 'Todo triángulo tiene al menos dos ángulos agudos' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Puerta del colegio', 'Patio', 'biblioteca', 'Aula de música', 'cenador', 'Comedor', 'Aula de plástica', 'Salón de actos', 'Jardín'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'norte'], [7, 'sur'], [5, 'este'], [3, 'oeste']]);
      return H.mkQ(1, 'Observa el plano del colegio adjunto: « ' + m.items[pack[0]] + '", respecto a "' + m.items[4] + ' »?',
        pack[1], ['norte', 'sur', 'este', 'oeste'].filter(function (x) { return x !== pack[1]; }),
        'tomando como centro ' + m.items[4] + ', ' + m.items[pack[0]] + ' situado al ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'norte'], [7, 'sur'], [5, 'este'], [3, 'oeste']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Observa la imagen: ¿qué lugar está respecto a « ' + m.items[4] + ' » — ¿qué lugar corresponde a [' + pack[1] + ']?',
        m.items[pack[0]], bads,
        'Si empieza el ' + m.items[4] + ' mirando hacia ' + pack[1] + ' es exactamente ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'En un mapa estándar, si arriba está el «norte», ¿qué direcciones están justo a la izquierda y a la derecha?',
        'A la izquierda está el oeste y a la derecha el este', ['A la izquierda está el este y a la derecha el oeste', 'A la izquierda está el sur y a la derecha el norte', 'A la izquierda está el norte y a la derecha el sur'],
        'Regla básica de los mapas: «arriba norte, abajo sur, izquierda oeste, derecha este».', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['este', 'oeste'], ['oeste', 'este'], ['norte', 'sur'], ['sur', 'norte']]);
      return H.mkQ(1, '¿Cuál es la dirección opuesta a « ' + pack[0] + ' », ¿cuál es la dirección completamente opuesta?',
        pack[1], [pack[0], pack[0] === 'este' || pack[0] === 'oeste' ? 'norte' : 'este', pack[0] === 'este' || pack[0] === 'oeste' ? 'sur' : 'oeste'],
        'El este se opone al oeste y el sur al norte, así que la dirección opuesta es el ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Observa la imagen: Mateo va primero desde « ' + m.items[0] + ' », camina primero 1 casilla hacia el este y luego 1 casilla hacia el sur. ¿A qué lugar llegará?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (hacia el este) ' + m.items[1] + ' → (hacia el sur) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Observa la imagen: Sofía sale de « ' + m.items[6] + ' », camina primero 2 casillas hacia el norte y luego 1 casilla hacia el este. ¿A qué lugar llega?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' avanza 2 casillas al norte hasta ' + m.items[0] + ', y luego 1 casilla al este hasta ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa la figura adjunta. Saliendo de « ' + m.items[6] + ' » por los bordes de la cuadrícula (sin ir en diagonal) para llegar a « ' + m.items[2] + ' », ¿cuál de las siguientes rutas es correcta?',
        'Ir 2 casillas al este y luego 2 casillas al norte',
        ['Ir 2 casillas al oeste y luego 2 casillas al norte', 'Ir 2 casillas al este y luego 2 casillas al sur', 'Ir 1 casilla al este y luego 2 casillas al norte'],
        m.items[6] + ' está en la esquina inferior izquierda, ' + m.items[2] + ' está en la esquina superior derecha; hay que ir 2 casillas al este y 2 casillas al norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Al usar una brújula al aire libre para orientarse, ¿hacia qué dirección apunta siempre el extremo de la aguja marcado con «N»?',
        'norte', ['sur', 'este', 'oeste'],
        'La letra N viene de North (norte), S de South (sur), E de East (este) y W de West (oeste).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'En el mapa cuadriculado, cada casilla recorrida representa una distancia real de ' + stepM + ' metros. Lucía camina primero 2 casillas hacia el norte y luego ' + (steps - 2) + ' casillas hacia el este. ¿Cuántos metros ha caminado en total?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Ha caminado en total ' + steps + ' casillas: ' + stepM + ' × ' + steps + ' = ' + dist + ' metros.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Norte', 'este'], ['este', 'sur'], ['sur', 'oeste'], ['oeste', 'Norte']]);
      return H.mkQ(1, 'Si miras hacia el « ' + pack[0] + ' » y giras un ángulo recto a la derecha, ¿hacia qué dirección miras ahora?',
        pack[1] + ' cuadrado', [pack[0] + ' cuadrado', pack[1] === 'este' || pack[1] === 'oeste' ? 'sur' : 'oeste', pack[1] === 'este' ? 'oeste' : 'este'],
        'Girar a la derecha = girar 90° en sentido horario (norte → este → sur → oeste → norte); del ' + pack[0] + ' pasas a mirar hacia el ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.items[8] + '", respecto a "' + m.items[2] + ' »?',
        'sur', ['norte', 'este', 'oeste'],
        m.items[8] + ' ¿Qué día está entre ' + m.items[2] + ' está justo debajo, por lo que está al sur.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.items[3] + '", respecto a "' + m.items[5] + ' »?',
        'oeste', ['este', 'norte', 'sur'],
        m.items[3] + ' ¿Qué día está entre ' + m.items[5] + ' está justo a la izquierda, por lo que está al oeste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Observa la figura adjunta. Hugo sale de « ' + m.items[0] + ' », camina primero 2 casillas hacia el este, luego 2 casillas hacia el sur y finalmente 1 casilla hacia el oeste. ¿En qué lugar se detiene?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (2 al este) ' + m.items[2] + ' → (2 al sur) ' + m.items[8] + ' → (1 al oeste) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Seguir un recorrido de tres giros para ubicar la posición' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Observa la figura adjunta. Lucas sale de un lugar, camina primero 1 casilla hacia el este, luego 1 casilla hacia el sur y finalmente llega a « ' + m.items[5] + ' ». ¿De qué lugar salió [al principio]?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Para retroceder hay que ir en orden y sentido inversos: desde ' + m.items[5] + ' avanza 1 casilla al norte hasta ' + m.items[2] + ', y luego 1 casilla al oeste para volver al punto de partida ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Retroceder hasta el punto de partida invirtiendo el orden y el sentido' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Para ir al colegio, Mateo sale de casa, camina primero 300 metros hacia el [norte] y luego 200 metros hacia el [este] hasta llegar al colegio. Al salir de clase, vuelve a casa por el mismo camino. ¿Qué recorrido debe hacer?',
        'Primero 200 metros al oeste y luego 300 metros al sur',
        ['Primero 300 metros al sur y luego 200 metros al oeste', 'Primero 200 metros al este y luego 300 metros al norte', 'Primero 300 metros al oeste y luego 200 metros al sur'],
        'Para volver por el mismo camino hay que «hacer primero el último tramo y luego el primero» y «en sentido opuesto en cada tramo»: ¡primero 200 metros al oeste y luego 300 metros al sur!',
        { mode: 'mc', trap: 'Olvidar invertir el orden de los tramos en el camino de vuelta' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' ¿Qué día está entre ' + pl[1] + ', a 400 metros justo al sur. Entonces, ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ': ¿en qué dirección está?',
        'Justo al norte', ['Justo al sur', 'Justo al este', 'Justo al oeste'],
        'Al intercambiar la referencia, la dirección se invierte: ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ', justo al norte.',
        { mode: 'mc', trap: 'Al cambiar el punto de referencia, la dirección se invierte' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Cuando estás mirando hacia el «sur», ¿qué dirección queda a tu [izquierda]? (¡Cuidado con repetir de memoria «izquierda oeste, derecha este»!)',
        'este', ['oeste', 'norte', 'sur'],
        '«Izquierda oeste, derecha este» ¡solo sirve cuando miras al norte! Al mirar al sur, tu cuerpo gira 180°: ¡tu izquierda pasa a ser el este y tu derecha el oeste!',
        { mode: 'mc', trap: 'Aplicar por error «izquierda oeste, derecha este» mirando al sur' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Un robot parte del punto de inicio, avanza primero 4 casillas al norte, luego 3 casillas al este y después 4 casillas al sur. Para volver directamente al punto de inicio, ¿cómo debe moverse al final?',
        '3 casillas hacia el oeste', ['3 casillas hacia el este', '4 casillas hacia el sur', '4 casillas hacia el norte'],
        '4 casillas al norte y 4 casillas al sur se anulan entre sí; ahora está 3 casillas justo al este del inicio, ¡así que avanzando 3 casillas hacia el oeste vuelve al punto de inicio!',
        { mode: 'mc', trap: 'Hallar el desplazamiento de vuelta al inicio tras anularse norte y sur' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Problema) En un paseo marítimo recto en dirección este-oeste, Diego sale del muelle y corre primero ' + e + ' metros hacia el este y luego da la vuelta y corre ' + w + ' metros hacia el oeste. ¿A cuántos metros está ahora del muelle? ¿En qué dirección respecto al muelle?',
        'A ' + net + ' metros del muelle, al este del muelle',
        ['A ' + (e + w) + ' metros del muelle, al este del muelle', 'A ' + net + ' metros del muelle, al oeste del muelle', 'A 200 metros del muelle, al oeste del muelle'],
        'Primero ' + e + ' metros al este y luego de vuelta ' + w + ' metros al oeste; desplazamiento neto = ' + e + ' − ' + w + ' = ' + net + ' metros, aún al este del muelle (¡fíjate en que pregunta «a qué distancia del muelle», no cuántos metros corrió en total, que serían 700 metros!).',
        { mode: 'mc', trap: 'Distinguir entre «distancia al punto de partida» y «distancia total recorrida»' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Problema) Observa la figura adjunta: cada casilla adyacente recorrida representa 40 metros (sin ir en diagonal). Sofía quiere ir de « ' + m.items[0] + ' » y llega hasta « ' + m.items[8] + ' », pasando primero por « ' + m.items[4] + ' » para recoger algo. ¿Cuántas casillas debe caminar como mínimo? ¿Cuántos metros son en total?',
        'Mínimo 4 casillas, 160 metros en total', ['Mínimo 2 casillas, 80 metros en total', 'Mínimo 3 casillas, 120 metros en total', 'Mínimo 5 casillas, 200 metros en total'],
        'De arriba a la izquierda al centro son mínimo 2 casillas (1 este, 1 sur), y del centro abajo a la derecha mínimo 2 casillas (1 este, 1 sur); en total 4 casillas = 4 × 40 = 160 metros.',
        { mode: 'word', svg: m.svg, trap: 'Convertir el menor número de pasos en la cuadrícula a metros' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['manzana', 'naranja', 'plátano', 'uva', 'sandía', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Personas', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa el gráfico de barras adjunto (cada división representa 1 alumno). ¿Cuántos alumnos prefieren « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' personas', [(b.vals[idx] + 1) + ' personas', (b.vals[idx] - 1) + ' personas', (b.vals[idx] * 2) + ' personas'],
        b.cats[idx] + ' tiene su barra a la altura de ' + b.vals[idx] + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa el gráfico de barras adjunto (cada división representa 2 alumnos). ¿Cuántos alumnos prefieren « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' personas', [(b.vals[idx] / 2) + ' personas', (b.vals[idx] + 2) + ' personas', (b.vals[idx] - 2) + ' personas'],
        'Cada división del eje vertical representa 2 alumnos; ' + b.cats[idx] + ' ocupa ' + (b.vals[idx] / 2) + ' divisiones = ' + b.vals[idx] + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa el gráfico de barras adjunto (cada división representa 5 alumnos). ¿Cuántos alumnos prefieren « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' personas', [(b.vals[idx] / 5) + ' personas', (b.vals[idx] + 5) + ' personas', (b.vals[idx] - 5) + ' personas'],
        'Cada división representa 5 alumnos, así que ' + b.cats[idx] + ' tiene ' + b.vals[idx] + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Observa el gráfico de barras adjunto: ¿cuántos alumnos representa cada «1 división» del eje vertical?',
        step + ' personas', [step === 1 ? '2 personas' : '1 alumno', step === 5 ? '10 alumnos' : '5 personas', (step * 4) + ' personas'],
        'En el eje vertical, el salto de 0 a la primera línea es ' + step + ', así que cada división representa ' + step + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Según el gráfico adjunto, ¿qué fruta es la favorita de los alumnos?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' tiene la barra más alta (' + mx + ' alumnos), así que es la favorita.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Según el gráfico adjunto, ¿qué fruta eligieron menos alumnos?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' tiene la barra más baja (' + mn + ' alumnos).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Según el gráfico adjunto, ¿a cuántos alumnos se encuestó en total?',
        tot + ' niños', [(tot - b.vals[0]) + ' niños', (tot + step) + ' niños', (tot / step) + ' niños'],
        'Suma la cantidad de alumnos de los cuatro grupos: ' + b.vals.join(' + ') + ' = ' + tot + ' estudiantes.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Según el gráfico, ¿cuál es la diferencia de personas entre la fruta más popular y la menos popular?',
        (mx - mn) + ' personas', [(mx + mn) + ' personas', mx + ' personas', ((mx - mn) / step) + ' personas'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'En un gráfico de barras donde «1 cuadro representa 5 libros», para representar ' + val + ' libros de cuentos, ¿cuántos cuadros debe medir la barra?',
        grids + ' espacios', [val + ' espacios', (grids + 1) + ' espacios', (grids * 2) + ' espacios'],
        val + ' ÷ 5 = ' + grids + ' espacios.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Según el gráfico, ¿cuántos compañeros en total prefieren « ' + b.cats[0] + ' » y « ' + b.cats[1] + ' »?',
        sum + ' personas', [Math.abs(b.vals[0] - b.vals[1]) + ' personas', (sum + 5) + ' personas', (b.vals[2] + b.vals[3]) + ' personas'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' alumnos.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Para hacer un gráfico de barras completo, debe incluir título, nombres de categorías y escala del eje vertical, pero ¿cómo debe ser el «ancho» de las barras?',
        'Todas las barras deben tener el mismo ancho y la misma separación entre ellas',
        ['La barra con más personas debe dibujarse más ancha', 'Se pueden dibujar con diferentes anchos libremente', 'El gráfico de barras no necesita título'],
        'En un gráfico de barras solo la «longitud (altura)» representa el valor; el ancho y la separación de las barras deben ser iguales para no confundir al lector.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Pelota de baloncesto', 'balón de fútbol', 'Natación', 'Atletismo'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Observa el gráfico: ¿cuántas veces es el número de participantes en «Fútbol» respecto al de «Baloncesto»?',
        '2 veces', ['10 veces', '3 veces', '4 veces'],
        'Fútbol 20 personas ÷ Baloncesto 10 personas = 2 veces.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Personas', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['lunes', 'martes', 'miércoles', 'jueves'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Observa el gráfico de barras (cada cuadro del eje vertical representa 2 libros, sin números encima de las barras). La barra de « ' + cats[idx] + ' » termina justo en medio de dos líneas (medio cuadro). ¿Cuántos libros prestados representa?',
        vals[idx] + ' libros', [(vals[idx] - 1) + ' libros', (vals[idx] + 1) + ' libros', ((vals[idx] - 1) / 2) + ' libros'],
        'Un cuadro representa 2 libros, así que «medio cuadro» representa 1 libro. ' + cats[idx] + ' Alto ' + ((vals[idx] - 1) / 2) + ' cuadros y medio = ' + vals[idx] + ' libros.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'N.º de libros', true), trap: 'Lectura de medio cuadro cuando 1 cuadro representa 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'En un gráfico de barras donde «1 cuadro representa 2 personas», para representar a ' + val + ' personas, ¿cuántos cuadros de alto debe medir la barra?',
        whole + ' cuadros y medio', [val + ' espacios', (whole + 1) + ' espacios', whole + ' espacios'],
        val + ' ÷ 2 = ' + whole + ' cuadros y sobra 1 persona; 1 persona ocupa medio cuadro, por lo que hay que dibujar ' + whole + ' cuadros y medio.',
        { mode: 'mc', trap: 'Los números impares requieren medio cuadro cuando 1 cuadro representa 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Dibujo', 'Caligrafía', 'Go', 'Canto'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Según el gráfico, ¿cuántas personas más necesita el taller de «Dibujo» para tener la misma cantidad que el taller con más participantes?',
        '15 personas', ['10 alumnos', '25 personas', '35 personas'],
        'El máximo es Caligrafía con 25 personas; Dibujo tiene 10, así que faltan 25 - 10 = 15 personas.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Personas', false), trap: 'Completar la diferencia hasta el grupo mayor' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Rojo', 'Azul', 'Amarillo', 'Verde'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Según el gráfico, ¿cuántas personas más prefieren el «rojo y el azul» en total que el «amarillo»?',
        '5 personas', ['25 personas', '10 alumnos', '15 personas'],
        'Rojo + azul = 15 + 10 = 25 personas; son 25 - 20 = 5 personas más que las 20 del amarillo.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Personas', false), trap: 'Lectura en dos pasos: sumar y luego restar' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['autobús', 'Metro', 'minibús', 'A pie'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Observa el gráfico de barras (cada cuadro del eje vertical representa 2 personas). ¿Cuántos estudiantes se contaron 【en total】 entre los cuatro medios de transporte? (¡Cuidado: cada cuadro representa 2 personas!)',
        '28 estudiantes', ['14 estudiantes', '24 estudiantes', '30 estudiantes'],
        'Cada grupo tiene 6 + 10 + 4 + 8 = 28 estudiantes (¡no cuentes solo los cuadros: 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Personas', true), trap: 'Contar los cuadros directamente olvidando que cada cuadro representa 2' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Según el gráfico, ¿cuántos libros prestaron en total las clases que superaron 【los 12 libros】?',
        '35 libros', ['55 libros', '20 libros', '25 libros'],
        'Las clases con más de 12 libros son 3B (15) y 3C (20), en total 15 + 20 = 35 libros.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'N.º de libros', false), trap: 'Sumar tras filtrar por condición' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['tartaleta de huevo', 'Bollo de piña', 'Bollo de coco', 'Bollo de salchicha'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Problema con operación) El gráfico muestra la cantidad de cuatro tipos de bollos vendidos en una panadería en una hora. Cada bollo cuesta ' + p + ' €. ¿Cuánto dinero recaudó la panadería en esa hora?',
        tot + ' €', [(20 * p) + ' €', (60 + p) + ' €', ((60 - 10) * p) + ' €'],
        'Cantidad total = 20 + 15 + 10 + 15 = 60 bollos; ingreso total = 60 × ' + p + ' = ' + tot + ' $.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Cantidad', false), trap: 'Leer el gráfico, sumar el total y multiplicar por el precio unitario' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Primavera', 'Verano', 'Otoño'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Problema con operación) En la clase 3A hay ' + totalClass + ' estudiantes en total y cada uno elige su estación favorita. El gráfico ya muestra las cantidades de primavera, verano y otoño (1 cuadro representa 2 personas). ¿Cuántas personas eligieron «Invierno» y cuántos cuadros de alto debe medir su barra?',
        winter + ' personas, dibujar ' + (winter / 2) + ' espacios',
        [winter + ' personas, dibujar ' + winter + ' espacios', '8 personas, 4 cuadros', '12 personas, 6 cuadros'],
        'Primavera + verano + otoño = 6 + 10 + 8 = 24 personas; invierno = ' + totalClass + ' − 24 = ' + winter + ' personas; como 1 cuadro representa 2 personas, hay que dibujar ' + winter + ' ÷ 2 = ' + (winter / 2) + ' cuadros.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Personas', false), trap: 'Calcular el grupo faltante y convertirlo a cuadros' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Escribe \"60028\" con palabras: ______","sesenta mil veintiocho",[],"La cifra de las decenas de millar es 6 (sesenta mil), las cifras de las unidades de millar y de las centenas son ambas 0, y las cifras de las decenas y unidades forman veintiocho, por lo que se lee «sesenta mil veintiocho». | Nota de evaluación: Los errores ortográficos o una escritura incorrecta reciben 0 puntos.","fill","Lectura y escritura de números con ceros intermedios consecutivos",null],[1,"Escribe \"noventa y tres mil cuarenta\" en cifras: ______","93040",[],"9 en las decenas de millar, 3 en las unidades de millar, 0 en las centenas, 4 en las decenas y 0 en las unidades da 93040. | Nota de evaluación: 0 puntos si alguna cifra es incorrecta.","fill","Ceros intermedios y finales al escribir números en cifras",null],[1,"En el número \"74815\": (a) la cifra \"4\" está en la posición de las ______; (b) la cifra \"7\" representa ______.","(a) unidades de millar; (b) 70000",[],"De derecha a izquierda, las posiciones son unidades, decenas, centenas, unidades de millar y decenas de millar. El «4» está en las unidades de millar; el «7» está en las decenas de millar y representa 70000. | Nota de evaluación: En (b), escribir «decenas de millar» en lugar de «70000» recibe 0 puntos.","fill","Distinguir entre el nombre de la posición y el valor posicional",null],[1,"¿Cuál de los siguientes números tiene un \"8\" en las decenas de millar y un \"0\" en las centenas?","83045",["80345","38045","83405"],"83045 tiene un 8 en las decenas de millar y un 0 en las centenas; 80345 tiene un 0 en las unidades de millar; 38045 tiene un 3 en las decenas de millar; 83405 tiene un 0 en las decenas. | Nota de evaluación: Otorgar puntos por 83045.","mc","Filtrar números según dos condiciones de valor posicional",null],[1,"Ordena los siguientes números de menor a mayor (todos deben ser correctos): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Primero compara el número de cifras: el número de 4 cifras 9986 es el menor. Luego compara las unidades de millar y las centenas de los tres números de 5 cifras: 76240 < 76420 < 78015. | Nota de evaluación: Todos deben estar correctos; un error frecuente es fijarse solo en la primera cifra «9» y colocar 9986 como el mayor.","fill","Distractor de 4 cifras al ordenar números de 5 cifras; todo o nada",null],[1,"Lee el ábaco y escribe el número representado:\n(a) En cifras: ______; (b) Con palabras: ______.","(a) 40520; (b) cuarenta mil quinientos veinte",[],"Decenas de millar: 4, unidades de millar: 0, centenas: 5, decenas: 2, unidades: 0, lo que da 40520, y se lee «cuarenta mil quinientos veinte». | Nota de evaluación: (a) y (b) valen la mitad de los puntos cada uno.","fill","Ceros como marcadores de posición en un ábaco de 5 columnas",{"kind":"abacus_5col","columns":["DM","UM","C","D","U"],"beads":[4,0,5,2,0]}],[2,"Cuenta hacia atrás según la pauta y completa los espacios: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Resta 1 cada vez; al restar 1 a 50000 se cruza la posición de las decenas de millar hasta 49999, seguido de 49998 y 49997. | Nota de evaluación: Todos deben ser correctos; errores frecuentes incluyen 59999 o 4999.","fill","Contar hacia atrás cruzando decenas de millar / unidades de millar con llevadas",null],[2,"Usa las tarjetas numéricas \"0, 3, 5, 7, 8\" una vez cada una para formar el menor número par de 5 cifras: ______","30578",[],"La cifra de las decenas de millar no puede ser 0, así que elige la menor cifra distinta de cero, 3. La cifra de las unidades debe ser par: poner 0 en las unidades da 35780, que es mayor que poner 8 en las unidades y 0 en las unidades de millar para obtener 30578. | Nota de evaluación: Escribir 35780 o 03578 recibe 0 puntos.","fill","El 0 no puede ir en las decenas de millar; restricción de cifra par en las unidades",null],[2,"Usa las tarjetas numéricas \"0, 2, 4, 6, 9\" para formar un número impar de 5 cifras mayor que 60000 y menor que 62000: ______","60249 (o 60429)",[],"Para ser mayor que 60000 y menor que 62000, la cifra de las decenas de millar debe ser 6 y la de las unidades de millar debe ser 0. Para que sea un número impar de 5 cifras, la cifra de las unidades debe ser la única cifra impar, 9. Las cifras restantes, 2 y 4, van en las centenas y decenas, dando 60249 o 60429. | Nota de evaluación: Otorgar puntos tanto por 60249 como por 60429.","fill","Restricción de intervalo combinada con la condición de número impar",null],[3,"Se forman triángulos equiláteros conectados con cerillas: la Figura 1 usa 3 cerillas, la Figura 2 usa 5 cerillas, la Figura 3 usa 7 cerillas y la Figura 4 usa 9 cerillas. Siguiendo esta pauta, la Figura 8 necesita ______ cerillas en total.","17",[],"Cada triángulo adicional solo necesita 2 cerillas más (comparte 1 lado). La Figura n necesita 2 × n + 1 cerillas, así que la Figura 8 necesita 2 × 8 + 1 = 17 cerillas. | Nota de evaluación: Responder 3 × 8 = 24 recibe 0 puntos.","fill","Razonamiento de patrones numéricos con lados compartidos",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Completa los espacios con los números adecuados: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 está formado por 4 decenas de millar, 2 unidades de millar, 5 decenas y 9 unidades, por lo que los números que faltan son 2000 y 9. | Nota de evaluación: 1 punto por cada espacio.","fill","Forma desarrollada de un número de 5 cifras",null],[2,"Usa las tarjetas numéricas \"0, 2, 4, 7, 9\" una vez cada una para formar el mayor número impar de 5 cifras: ______","94207",[],"Para que el número sea lo mayor posible, coloca la cifra mayor 9 en las decenas de millar. Como la cifra de las unidades debe ser impar, reserva la cifra impar menor 7 para las unidades y ordena 4, 2, 0 de mayor a menor en las unidades de millar, centenas y decenas para obtener 94207. | Nota de evaluación: Escribir 74209 o ignorar la condición de impar (97420) recibe 0 puntos.","fill","Formar el mayor número impar de 5 cifras con cinco tarjetas",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Suma columna por columna desde las unidades con llevadas: 3867 + 2594 = 6461. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Suma de 4 cifras con llevadas consecutivas",null],[1,"5003 - 1768 = ?","3235",[],"Resta pidiendo prestado de forma consecutiva a través de ceros: 5003 - 1768 = 3235. | Nota de evaluación: Otorgar puntos por la respuesta correcta; los alumnos suelen olvidar reducir las centenas y decenas tras prestar.","fill","Resta a través de ceros intermedios consecutivos",null],[1,"1425 - 678 - 349 = ?","398",[],"Calcula de izquierda a derecha: 1425 - 678 = 747; 747 - 349 = 398. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Restas sucesivas con llevadas",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Unidades: 8 × 7 = 56 (llevo 5); decenas: 0 × 7 + 5 = 5; centenas: 4 × 7 = 28, dando 2856. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Multiplicación de 3 cifras por 1 cifra con cero intermedio",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, y luego añade 3 ceros para obtener 42000. | Nota de evaluación: Faltar ceros o poner de más recibe 0 puntos.","fill","Multiplicar un múltiplo de 1000 por un número de 1 cifra",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Centenas: 8 ÷ 8 = 1; decenas: 5 no se puede dividir entre 8, así que escribe 0; 56 ÷ 8 = 7. El cociente es 107. | Nota de evaluación: El error frecuente 17 (omitir el 0 en las decenas) recibe 0 puntos.","fill","Olvidar el cero intermedio en el cociente",null],[1,"619 ÷ 6 = ? (Da el cociente y el resto)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 y resto 1, así que 619 ÷ 6 = 103 … 1. | Nota de evaluación: Tanto el cociente como el resto deben ser correctos; omitir el 0 en el cociente (13 … 1) recibe 0 puntos.","fill","Formato de la división con resto",null],[2,"¿Cuál de las siguientes divisiones no tiene \"resto\" (es exacta)?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (división exacta); 314 ÷ 5 tiene resto 4; 429 ÷ 4 tiene resto 1; 265 ÷ 3 tiene resto 1. | Nota de evaluación: Otorgar puntos por 512 ÷ 8.","mc","Comprobar divisibilidad y resto cero",null],[3,"En la división \"★ ÷ 7 = 28 … ▲\", si el resto ▲ es el mayor número entero posible, entonces el dividendo ★ = ______.","202",[],"El resto debe ser menor que el divisor 7, por lo que el mayor resto posible es ▲ = 6. El dividendo es ★ = 28 × 7 + 6 = 196 + 6 = 202. | Nota de evaluación: Usar 7 como resto para obtener 203 recibe 0 puntos.","fill","Hallar el mayor dividendo usando resto < divisor",null],[2,"Cada página de un álbum de sellos puede contener como máximo 8 sellos. Anson quiere colocar los 139 sellos en el álbum. ¿Cuántas páginas necesita como mínimo? (Muestra la operación en línea, la respuesta y la frase final)","18 páginas",[],"139 ÷ 8 = 17 (páginas) … 3 (sellos)\nLos 3 sellos restantes siguen necesitando 1 página más: 17 + 1 = 18 (páginas)\nNecesita al menos 18 páginas. | Nota de evaluación: Operación en línea 139 ÷ 8 = 17 … 3 (1 punto), sumar 1 página y frase final para 18 páginas (2 puntos); responder solo 17 páginas pierde los puntos de la respuesta.","word","Lógica del resto: redondear hacia arriba (como mínimo necesario)",null],[2,"Una profesora de manualidades corta una cinta de 1 m en trozos cortos de 8 cm cada uno. Se pueden cortar como máximo ______ trozos y sobran ______ cm de cinta.","12, 4",[],"Primero convierte a la misma unidad: 1 m = 100 cm; 100 ÷ 8 = 12 (trozos) … 4 (cm). Los 4 cm restantes no alcanzan para otro trozo. | Nota de evaluación: Todos deben ser correctos; olvidar convertir 1 m a 100 cm es un error frecuente.","fill","Lógica del resto: redondear hacia abajo con conversión de unidades (m a cm)",null],[3,"La profesora de Educación Artística tiene 189 lápices de colores. Después de repartirlos en partes iguales entre 8 grupos, da todos los lápices sobrantes al Grupo 1. ¿Cuántos lápices de colores tiene el Grupo 1 en total? ______","28",[],"189 ÷ 8 = 23 (lápices) … 5 (lápices). El Grupo 1 recibe 23 lápices más los 5 lápices sobrantes: 23 + 5 = 28 lápices. | Nota de evaluación: Dar solo el cociente 23 o el resto 5 recibe 0 puntos.","fill","Lógica del resto: entregar todos los elementos sobrantes a un grupo",null],[1,"Un fruticultor empaqueta 144 peras en bolsas de 6 peras cada una y luego mete cada 4 bolsas en una caja. ¿Cuántas cajas necesita en total? (Muestra la operación en línea, la respuesta y la frase final)","6 cajas",[],"Número de cajas necesarias: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (cajas)\nEl fruticultor necesita 6 cajas en total. | Nota de evaluación: Se aceptan tanto 144 ÷ 6 ÷ 4 como 144 ÷ (6 × 4); una operación en línea incorrecta recibe 0 puntos.","word","Empaquetado en dos pasos con división sucesiva",null],[2,"Un puesto de juegos de feria ofrece una \"Promoción de grupo de 4 por $76\". Jayden y 3 compañeros juegan juntos. De media, cada persona tiene que pagar $______.","19",[],"Jayden y 3 compañeros suman 1 + 3 = 4 personas en total, lo que coincide con la oferta de grupo de 4: 76 ÷ 4 = $19. | Nota de evaluación: Dividir entre 3 recibe 0 puntos.","fill","Cantidad oculta: el protagonista más 3 amigos",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Multiplica antes de restar: 48 × 9 = 432; 620 - 432 = 188. | Nota de evaluación: Calcular de izquierda a derecha como (620 - 48) × 9 recibe 0 puntos.","fill","Orden de las operaciones: multiplicación antes que resta",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Calcula primero dentro del paréntesis: 134 - 58 = 76; luego multiplica: 7 × 76 = 532; por último resta: 850 - 532 = 318. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Primero los paréntesis, luego la multiplicación",null],[2,"2348 - 3000 + 852 = ?","200",[],"Reordena los términos con sus signos para sumar antes de restar: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Nota de evaluación: En 3.º de primaria no se enseñan los números negativos; combina los dos sumandos antes de restar 3000.","fill","Reordenar términos con signos para evitar valores intermedios negativos",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Saca factor común el multiplicador 7: (36 + 64) × 7 = 100 × 7 = 700. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Usar la propiedad distributiva para formar un número redondo",null],[1,"Una tableta cuesta $4280. Kelvin ha ahorrado $1895 y su hermana menor ha ahorrado $1460. Si juntan sus ahorros para comprar esta tableta, ¿cuánto dinero más necesitan? (Debes usar paréntesis para escribir una expresión combinada)","$925",[],"Cantidad que aún falta: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dólares)\nNecesitan $925 más. | Nota de evaluación: El enunciado exige paréntesis; escribir restas sucesivas sin paréntesis pierde puntos de procedimiento según los criterios de evaluación.","word","Uso obligatorio de paréntesis; hallar lo que falta tras juntar ahorros",null],[2,"Unas zapatillas deportivas costaban originalmente $385 el par y ahora están rebajadas a $298 el par. El equipo de baloncesto compra 6 pares de zapatillas deportivas. ¿Cuánto más barato resulta en total? (Debes usar paréntesis para escribir la expresión)","$522",[],"Importe total ahorrado: (385 - 298) × 6 = 87 × 6 = 522 (dólares)\nResulta $522 más barato en total. | Nota de evaluación: Expresión (385 - 298) × 6 (1 punto), cálculo y frase final (2 puntos); hallar el precio total rebajado 298 × 6 recibe 0 puntos.","word","Diferencia de precio por cantidad (cuánto más barato); paréntesis obligatorios",null],[1,"Una taza de cerámica cuesta $58. Un hervidor eléctrico cuesta $45 menos que 4 tazas de cerámica. ¿Cuánto cuesta el hervidor eléctrico?","$187",[],"Precio del hervidor eléctrico: 58 × 4 - 45 = 232 - 45 = 187 (dólares)\nEl hervidor eléctrico cuesta $187. | Nota de evaluación: Otorgar puntos por la expresión y la respuesta correctas.","word","Multiplicación y resta combinadas (múltiplo menos diferencia)",null],[2,"Una caja de naranjas tiene 54 naranjas, lo que son 38 más que una caja de melones. Una frutería compra 7 cajas de melones. ¿Cuántos melones hay en total?","112",["266","378","644"],"Una caja de naranjas tiene 38 más que una caja de melones, por lo que una caja de melones tiene menos: 54 - 38 = 16 melones. 7 cajas tienen 16 × 7 = 112 melones. | Nota de evaluación: Otorgar puntos por 112; el distractor 644 = (54 + 38) × 7 pone a prueba la trampa de «ver 'más', sumar enseguida».","mc","Comparación inversa combinada con multiplicación",null],[1,"El salón de actos de un colegio está dividido en 5 secciones, con 125 asientos en cada sección. Durante el Día de Padres quedan 48 asientos vacíos en el salón. ¿Cuántos padres hay en el salón?","577 padres",[],"Número de padres: 125 × 5 - 48 = 625 - 48 = 577 (padres)\nHay 577 padres en el salón. | Nota de evaluación: Otorgar puntos por la expresión, respuesta y unidad correctas.","word","Multiplicar y luego restar para hallar los asientos ocupados",null],[2,"Un coche de juguete cuesta $95, que es $25 más barato que un peluche. Una tienda de regalos vende una media de 5 peluches al día. ¿Cuánto ingresa la tienda por vender peluches en una semana? $______","4200",[],"Un coche de juguete es $25 más barato que un peluche, así que un peluche cuesta más: 95 + 25 = $120. Hay 7 días en una semana, por lo que el ingreso total es 120 × 5 × 7 = $4200. | Nota de evaluación: Errores frecuentes incluyen calcular 95 - 25 u olvidar que una semana tiene 7 días.","fill","Comparación inversa más cantidad oculta (7 días en una semana)",null],[3,"Si ♥ - 18 + 35 = 82, ¿cuál es el valor de ♥?","65",["47","99","135"],"Trabaja hacia atrás: 82 - 35 = 47; 47 + 18 = 65. Comprobación: 65 - 18 + 35 = 47 + 35 = 82. | Nota de evaluación: Otorgar puntos por 65.","mc","Trabajar hacia atrás para resolver una ecuación con símbolo",null],[3,"Los refrescos cuestan $9 por lata en una tienda de conveniencia, con una promoción de \"Compra 3 y llévate 1 gratis\". Papá quiere conseguir 12 latas de refresco. ¿Cuál es la menor cantidad que tiene que pagar? $______","81",[],"Cada lote de «Compra 3 y llévate 1 gratis» da 4 latas. 12 ÷ 4 = 3 lotes, y papá solo paga 3 latas por lote, por lo que paga 3 × 3 = 9 latas: 9 × 9 = $81. | Nota de evaluación: Responder 9 × 12 = 108 o restar solo 1 lata (99) recibe 0 puntos.","fill","Lógica de agrupación para promociones de «Compra N y llévate 1 gratis»",null],[1,"(145 + 55) × 6 = ?","1200",[],"Calcula primero dentro del paréntesis: 145 + 55 = 200; luego multiplica por 6: 200 × 6 = 1200. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Suma dentro del paréntesis seguida de multiplicación por 1 cifra",null],[1,"1800 - (1120 + 295) = ?","385",[],"Calcula primero dentro del paréntesis: 1120 + 295 = 1415; luego resta: 1800 - 1415 = 385. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Resta evaluando primero los paréntesis",null],[1,"Cada caja grande de galletas contiene 8 cajas pequeñas, y cada caja pequeña contiene 15 galletas. Un supermercado compra 5 cajas grandes de galletas. ¿Cuántas galletas hay en total?","600 galletas",[],"Número total de galletas: 15 × 8 × 5 = 15 × 40 = 600 (galletas)\nHay 600 galletas en total. | Nota de evaluación: Otorgar puntos por la expresión correcta; agrupar 8 × 5 = 40 simplifica el cálculo mental.","word","Multiplicación sucesiva para hallar el total",null],[2,"En un supermercado, 6 latas de carne en conserva cuestan $138 en total. Mamá compra 4 latas de la misma carne en conserva. ¿Cuánto tiene que pagar en total?","$92",[],"Importe total a pagar: 138 ÷ 6 × 4 = 23 × 4 = 92 (dólares)\nTiene que pagar $92 en total. | Nota de evaluación: Expresión 138 ÷ 6 × 4 (1 punto), cálculo y frase final (2 puntos).","word","Reducción a la unidad: hallar primero el precio unitario y luego multiplicar",null]],"MATH-P3-12-MONEY3":[[2,"Un menú de merienda en un restaurante de comida rápida cuesta $42. Hay una oferta especial: \"Compra un menú y consigue el segundo menú a mitad de precio\". Sonia y su prima compran 2 menús de merienda juntas. ¿Cuánto tienen que pagar en total? $______","63",[],"El primer menú cuesta $42 y el segundo menú a mitad de precio cuesta 42 ÷ 2 = $21. Coste total = 42 + 21 = $63. | Nota de evaluación: Responder solo la mitad de precio ($21) o 42 × 2 = $84 recibe 0 puntos.","fill","Lógica de la promoción «segundo artículo a mitad de precio»",null],[1,"(a) 2 billetes de $50 se pueden cambiar por ______ monedas de $5; (b) 1 billete de $1000 se puede cambiar por ______ billetes de $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, y 100 ÷ 5 = 20 monedas; (b) 1000 ÷ 20 = 50 billetes. | Nota de evaluación: 1 punto por cada espacio.","fill","Cambio de billetes de alta denominación",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 son ______ veces 1/12; (b) 9 veces 1/9 equivalen al número entero ______.","(a) 7; (b) 1",[],"7/12 está formado por 7 partes de 1/12; una fracción cuyo numerador es igual a su denominador, 9/9, equivale a 1. | Nota de evaluación: 1 punto por cada espacio.","fill","Concepto de fracciones unitarias",null],[2,"El rectángulo de la derecha está dividido en 10 partes iguales, de las cuales 3 partes están sombreadas. ¿Qué fracción de toda la figura está \"sin sombrear (blanca)\"? ______ (Da tu respuesta en forma de fracción)","7/10",[],"Hay 10 partes iguales en total y 3 partes están sombreadas. La pregunta pide la parte blanca (sin sombrear): 10 - 3 = 7 partes, que es 7/10 de toda la figura. | Nota de evaluación: Leer mal el enunciado y escribir la fracción sombreada 3/10 recibe 0 puntos.","fill","Pedir la parte sin sombrear en lugar de la parte sombreada",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"¿En cuál de las siguientes figuras la parte sombreada representa 1/3 de toda la figura?","Figura B",["Figura A","Figura C","Figura D"],"Una fracción requiere que la unidad esté dividida en partes iguales. Solo la Figura B está dividida en 3 partes iguales con 1 parte sombreada. | Nota de evaluación: Otorgar puntos por Figura B.","mc","Requisito de partes iguales para una fracción válida",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"En un cajón hay 5 pegatinas de estrella y 8 pegatinas de luna. ¿Qué fracción de todas las pegatinas son pegatinas de estrella? ______ (Da tu respuesta en forma de fracción)","5/13",[],"Hay 5 + 8 = 13 pegatinas en total, así que las pegatinas de estrella representan 5/13 del total. | Nota de evaluación: Usar 8 como denominador (5/8) recibe 0 puntos.","fill","Parte de un conjunto total (hay que sumar para hallar el denominador)",null],[1,"¿Cuál de las siguientes comparaciones de fracciones es correcta?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Para fracciones con el mismo numerador, cuanto menor es el denominador, mayor es la fracción, por lo que 3/5 > 3/11 es correcta. Los signos de desigualdad en las otras tres opciones están invertidos. | Nota de evaluación: Otorgar puntos por 3/5 > 3/11.","mc","Mismo numerador: mayor denominador significa fracción menor",null],[1,"Ordena las siguientes fracciones de menor a mayor (todas deben ser correctas): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Todos los numeradores son iguales (4). Cuanto mayor es el denominador, menor es la fracción, así que 4/11 < 4/7 < 4/5. | Nota de evaluación: Todas deben ser correctas.","fill","Ordenar fracciones con el mismo numerador; todo o nada",null],[2,"Escribe un número entero adecuado en el paréntesis para que \"5 / ( ___ ) > 5 / 9\" sea cierto (debe ser una fracción propia): ______","6, 7 u 8 (cualquiera de ellos)",[],"Con el mismo numerador 5, para que la fracción sea mayor que 5/9, el denominador debe ser menor que 9. Para seguir siendo una fracción propia, el denominador debe ser mayor que 5, por lo que 6, 7 u 8 son válidos. | Nota de evaluación: Otorgar puntos por 6, 7 u 8; los números >= 9 reciben 0 puntos.","fill","Hallar un denominador válido para fracciones propias con el mismo numerador",null],[1,"Las dos tiras de papel de igual longitud de abajo representan el mismo entero. Escribe la fracción equivalente según las partes sombreadas: 4/6 = ( ___ ) / 3.","2",[],"Las longitudes sombreadas de ambas tiras son idénticas: la tira superior muestra 4/6 y la inferior muestra 2/3, por lo que 4/6 = 2/3. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Identificar fracciones equivalentes a partir de diagramas de barras",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Una floristería tiene 24 tulipanes, de los cuales 5/8 son rojos. ¿Cuántos tulipanes rojos hay? ______","15",[],"Divide los 24 tulipanes en 8 grupos iguales: 24 ÷ 8 = 3 tulipanes por grupo. Los tulipanes rojos forman 5 grupos: 3 × 5 = 15 tulipanes. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Hallar la fracción de un conjunto de objetos",null],[3,"Una caja de bombones tiene 20 unidades. Los bombones de chocolate negro son 2/5 de toda la caja y los de chocolate blanco son 3/4 \"del resto\". ¿Cuántos bombones de chocolate blanco hay? ______","9",[],"Bombones de chocolate negro: 20 ÷ 5 × 2 = 8 unidades. Bombones restantes: 20 - 8 = 12 unidades. Los de chocolate blanco son 3/4 del resto: 12 ÷ 4 × 3 = 9 unidades. | Nota de evaluación: Calcular 3/4 de 20 (15 unidades) pasando por alto «del resto» recibe 0 puntos.","fill","Trampa de dos pasos: «fracción del resto»",null],[3,"Marcus se comió 1/2 de su pizza y Chloe también se comió 1/2 de la suya. ¿Deben ser iguales las cantidades de pizza que comieron?","No necesariamente; depende de si las dos pizzas originales eran del mismo tamaño",["Sí, deben ser iguales porque 1/2 = 1/2","Marcus comió más","Chloe comió más"],"Una fracción representa una parte de un entero. Si las dos pizzas originales (los enteros) son de distinto tamaño, 1/2 de cada pizza tendrá un tamaño real diferente. | Nota de evaluación: Pregunta conceptual clave sobre fracciones de distintos enteros.","mc","La misma fracción de distintos enteros no se puede comparar directamente en tamaño",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Al sumar fracciones con el mismo denominador, mantén el denominador 11 sin cambios y suma los numeradores: 3 + 2 + 4 = 9, dando 9/11. | Nota de evaluación: Sumar los denominadores para obtener 9/33 recibe 0 puntos.","fill","Sumar fracciones con el mismo denominador (nunca sumar denominadores)",null],[2,"Un hermano mayor compró una pizza para compartir con su hermana menor. \"Cada uno comió\" 2/7 de la pizza. ¿Qué fracción de la pizza queda?","3/7 de una pizza",[],"«Cada uno comió 2/7» significa restar 2/7 dos veces.\nPizza que queda: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (de una pizza)\nQuedan 3/7 de la pizza. | Nota de evaluación: Restar 2/7 solo una vez (pasando por alto «cada uno comió») recibe 0 puntos.","word","Restar fracciones homogéneas de 1 entero; «cada uno comió» oculto (dos raciones)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Mantén el denominador común 15 sin cambios y resta los numeradores: 13 - 6 = 7, dando 7/15. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Resta de fracciones con el mismo denominador",null],[1,"Hayden pasó 5/12 de hora trotando y luego 7/12 de hora saltando a la comba. ¿Cuántas horas pasó haciendo ejercicio en total?","1 hora",[],"Tiempo total invertido: 5/12 + 7/12 = 12/12 = 1 (hora)\nPasó 1 hora haciendo ejercicio en total. | Nota de evaluación: 12/12 debe simplificarse a 1 hora para obtener la puntuación completa.","word","Suma de fracciones igual a 1 hora completa",null]],"MATH-P3-08-MMKM":[[2,"Conversión de unidades: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, así que 6000 + 35 = 6035 m; 1 kg = 1000 g, así que 4000 + 8 = 4008 g; 1 cm = 10 mm, así que 70 ÷ 10 = 7 cm. | Nota de evaluación: 1 punto por cada espacio; escribir 635 en (a) o 408 / 48 en (b) recibe 0 puntos.","fill","Trampa del cero intermedio en conversiones de unidades en base 1000",null],[1,"Rellena los espacios con las unidades de medida adecuadas (mm / cm / m / km / g / kg):\n(a) El grosor de una moneda de $10 es de unos 3 ______;\n(b) La longitud total del puente Hong Kong-Zhuhai-Macao es de unos 55 ______;\n(c) El peso de un alumno de 3.º de primaria es de unos 28 ______.","(a) mm; (b) km; (c) kg",[],"El grosor de una moneda es muy pequeño y se mide en milímetros (mm); la longitud de un puente marítimo se mide en kilómetros (km); el peso de un alumno se mide en kilogramos (kg). | Nota de evaluación: 1 punto por cada espacio; deben usarse las unidades métricas estándar.","fill","Sentido de las unidades de medida cotidianas",null],[2,"¿Cuál de las siguientes longitudes es la mayor?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Convierte todo a metros para comparar: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Por lo tanto, 3 km 450 m es la mayor. | Nota de evaluación: Otorgar puntos por 3 km 450 m.","mc","Comparar longitudes dadas en unidades compuestas",null],[2,"Observa el diagrama de la regla (cada división grande es 1 cm; cada división pequeña es 1 mm):\n(a) El subrayador mide ______ mm de largo; (b) El clip es ______ mm más corto que el subrayador.","(a) 72; (b) 45",[],"Longitud del subrayador = 82 - 10 = 72 mm; longitud del clip = 82 - 55 = 27 mm; diferencia = 72 - 27 = 45 mm. | Nota de evaluación: 1 punto por cada espacio; olvidar restar la marca inicial o responder en cm recibe 0 puntos.","fill","Punto de inicio distinto de cero en la regla; convertir la lectura en cm a mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Subrayador","startMm":10,"endMm":82},{"name":"Clip","startMm":55,"endMm":82}]}],[1,"¿Qué instrumento de medida es el más adecuado para medir con precisión el grosor de una goma de borrar?","Regla de centímetros",["Rueda medidora (odómetro)","Cinta métrica","Regla de un metro"],"Una goma de borrar solo mide de varios milímetros a algo más de diez milímetros de grosor. Una regla de centímetros tiene marcas finas de milímetros y es la más adecuada. | Nota de evaluación: Otorgar puntos por Regla de centímetros.","mc","Elegir el instrumento de medida adecuado para grosores pequeños",null],[1,"Observa el mapa de distancias de rutas (en km): Hay dos rutas desde la Urbanización hasta la Piscina — pasando por la Parada de autobús (4 km + 5 km), o pasando por el Parque (6 km + 4 km). Papá conduce desde la Urbanización hasta la Piscina. La distancia más corta es ______ km.","9",[],"Por la Parada de autobús: 4 + 5 = 9 km; por el Parque: 6 + 4 = 10 km; la distancia más corta es 9 km. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Comparar distancias de varias rutas para hallar el camino más corto",{"kind":"route_distance_map","nodes":["Urbanización","Parada de autobús","Parque","Piscina"],"edges":[["Urbanización","Parada de autobús",4],["Parada de autobús","Piscina",5],["Urbanización","Parque",6],["Parque","Piscina",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, así que 800 + 60 = 860 cm; 1 km = 1000 m, así que 35 × 1000 = 35000 m. | Nota de evaluación: 1 punto por cada espacio.","fill","Convertir unidades compuestas (m y cm) y km a unidades simples",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (todos deben ser correctos)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Nota de evaluación: Todos deben ser correctos.","fill","Convertir una unidad simple de peso a unidades compuestas",null],[1,"Una papaya pesa 1680 g. Pesa 1450 g menos que una sandía. ¿Cuántos gramos pesa la sandía?","3130 g",[],"La papaya pesa menos que la sandía, por lo que la sandía pesa más.\nPeso de la sandía: 1680 + 1450 = 3130 (g)\nLa sandía pesa 3130 g. | Nota de evaluación: Restar al ver las palabras «pesa ... menos» recibe 0 puntos.","word","Comparación inversa de peso (pesa menos que)",null],[3,"Observa el diagrama de la balanza en equilibrio. Cada pera pesa ______ g.","120",[],"Masa total de las pesas = 200 + 100 + 50 + 10 = 360 g; cada pera pesa 360 ÷ 3 = 120 g. | Nota de evaluación: Dar el peso total 360 g sin dividir entre 3 recibe 0 puntos.","fill","Sumar las pesas de la balanza y dividir para hallar el peso unitario",{"kind":"balance_scale","left":[{"item":"Pera","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Según el diagrama de la balanza en equilibrio, el peso de 1 ▲ equivale al peso de ______ ■.","4",[],"2 ▲ = 8 ■, por lo que 1 ▲ = 8 ÷ 2 = 4 ■. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Sustitución de pesos equivalentes con símbolos en una balanza",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Una lata de pasteles de luna (incluida la lata) pesa 1 kg 250 g en una báscula. Sabiendo que la lata vacía pesa 380 g, el peso neto de los pasteles de luna del interior es de ______ g.","870",[],"1 kg 250 g = 1250 g; peso neto de los pasteles de luna = 1250 - 380 = 870 g. | Nota de evaluación: Convierte primero las unidades compuestas a gramos antes de restar.","fill","Peso bruto menos peso del envase vacío",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Nota de evaluación: Cada apartado debe estar completamente correcto; escribir 805 o 85 en (a) recibe 0 puntos.","fill","Doble cero intermedio al convertir L a mL",null],[1,"Rellena los espacios con las unidades de capacidad adecuadas (L / mL):\n(a) Un envase de té con limón contiene unos 250 ______;\n(b) La capacidad de una olla doméstica es de unos 4 ______;\n(c) La capacidad de un hervidor eléctrico es de unos 2000 ______.","(a) mL; (b) L; (c) mL",[],"Una bebida en cartón se mide en mL; una olla contiene unos 4 L; 2000 mL equivalen a 2 L, lo que corresponde a un hervidor eléctrico (2000 L sería muchísimo más grande). | Nota de evaluación: 1 punto por cada espacio; (c) usa intencionadamente 2000 para evaluar la relación entre el tamaño del número y la unidad.","fill","Unidades estándar de capacidad (L / mL) con sentido numérico-unidad",null],[1,"¿Cuál de los siguientes recipientes cotidianos tiene una capacidad mayor que 1 L?","Cubo de baño",["Taza de café","Lata de refresco","Cuenco de arroz"],"Una taza de café, una lata de refresco (unos 330 mL) y un cuenco de arroz contienen menos de 1 L; un cubo de baño contiene unos 8–10 L, que es mayor que 1 L. | Nota de evaluación: Otorgar puntos por Cubo de baño.","mc","Sentido cotidiano de comparación de capacidad con 1 L",null],[1,"Observa el diagrama del vaso medidor de 500 mL (cada división grande es de 100 mL, dividida en 2 divisiones pequeñas de 50 mL cada una). Hay ______ mL de agua en el vaso medidor.","350",[],"300 mL más 1 división pequeña (50 mL) = 350 mL. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Lectura de divisiones menores de escala en un vaso medidor",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Una jarra y un termo se llenan hasta el borde con agua y toda el agua se vierte en vasos medidores. La diferencia de capacidad entre la jarra y el termo es de ______ mL.","750",[],"Capacidad de la jarra = 1400 mL; capacidad del termo = 650 mL; diferencia = 1400 - 650 = 750 mL. | Nota de evaluación: Presta atención a las diferentes escalas máximas e intervalos de división de ambos vasos medidores.","fill","Restar lecturas de dos vasos medidores con escalas diferentes",{"kind":"measuring_cup_compare","cupA":{"name":"Jarra","maxMl":2000,"waterMl":1400},"cupB":{"name":"Termo","maxMl":1000,"waterMl":650}}],[1,"Un cubo grande se llena hasta el borde con agua y toda el agua se vierte en dos vasos medidores de 2 L. El primer vaso medidor queda completamente lleno y el nivel del agua en el segundo vaso alcanza la marca de 800 mL. La capacidad del cubo grande es de ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Nota de evaluación: Responder «2 L 800 mL» en lugar de convertir a la unidad simple «mL» solicitada pierde puntos.","fill","Capacidad total repartida en más de un vaso medidor",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L de zumo de fruta puede llenar por completo 4 vasos idénticos. La capacidad de cada vaso es de ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","División en partes iguales de una capacidad de 1 L",null],[3,"La taza P, que tiene una capacidad \"menor que 1 L\", se llena de agua y toda el agua se vierte en una jarra vacía Q. La jarra Q sigue sin llenarse. ¿Cuál de las siguientes conclusiones \"debe ser correcta\"?","La capacidad de la taza P es menor que la de la jarra Q",["La capacidad de la jarra Q es mayor que 1 L","La capacidad de la jarra Q es menor que 1 L","La taza P y la jarra Q tienen la misma capacidad"],"Como toda el agua de P no logra llenar Q, la capacidad de Q debe ser mayor que la de P (así que P es menor). Sin embargo, Q podría ser de 800 mL (menor que 1 L) o de 1500 mL (mayor que 1 L), por lo que ninguna comparación con 1 L está garantizada. | Nota de evaluación: Trampa clásica de razonamiento lógico de nivel avanzado.","mc","Inferencia lógica cuando un recipiente no llega a llenarse",null],[1,"Una botella de zumo de naranja contiene 2 L. Ethan se bebió 450 mL. ¿Cuántos mililitros de zumo de naranja quedan en la botella?","1550 mL",[],"2 L = 2000 mL.\nZumo de naranja que queda: 2000 - 450 = 1550 (mL)\nQuedan 1550 mL de zumo de naranja en la botella. | Nota de evaluación: No convertir 2 L a 2000 mL y calcular 450 - 2 recibe 0 puntos.","word","Unificar L y mL antes de restar",null]],"MATH-P3-09-TIME24":[[1,"Cuando la aguja segundera de un reloj avanza 60 divisiones pequeñas (1 vuelta completa), ¿cuánto tiempo ha pasado?","1 minuto",["1 segundo","1 hora","60 minutos"],"1 división pequeña de la aguja segundera es 1 segundo, por lo que 60 divisiones pequeñas son 60 segundos = 1 minuto. | Nota de evaluación: Otorgar puntos por 1 minuto.","mc","La aguja segundera dando 1 vuelta completa equivale a 1 minuto",null],[1,"Cyrus empezó a atarse los cordones cuando el cronómetro marcaba `00:14` y terminó cuando marcaba `00:41`. Tardó ______ segundos en atarse los cordones.","27",[],"41 - 14 = 27 segundos. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Segundos transcurridos en un cronómetro",null],[1,"¿Cuál de las siguientes horas equivale a `21:08` en formato de 24 horas?","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9, que es por la tarde/noche (p.m.), así que son las 9:08 p.m. | Nota de evaluación: Otorgar puntos por 9:08 p.m.","mc","Convertir del formato de 24 horas al de 12 horas",null],[2,"Escribe las siguientes horas en \"formato de 24 horas\" (todas deben ser correctas):\n(a) 4:05 p.m. = ______;\n(b) 12:25 a.m. (después de medianoche) = ______;\n(c) 12:30 p.m. = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Suma 12 a las 4 p.m. para obtener 16:05; las 12:25 a.m. después de medianoche se escriben 00:25 en formato de 24 horas; las 12:30 p.m. después del mediodía se quedan en 12:30 sin sumar 12. | Nota de evaluación: Todas deben ser correctas; escribir 12:25 en (b), o 24:30 / 00:30 en (c), recibe 0 puntos.","fill","Conversiones de medianoche 00:xx y mediodía 12:xx; todo o nada",null],[1,"Una biblioteca comunitaria abre de `09:30` a `20:30`. ¿Cuántas horas está abierta la biblioteca al día? ______ horas","11",[],"20:30 menos 09:30 = 11 horas. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Total de horas de apertura pasando el mediodía",null],[1,"Las horas de salida del ferri desde Central hacia la isla Lamma son: `07:15, 07:45, 08:15, 08:45`. Sale un ferri cada ______ minutos. El próximo ferri saldrá a las ______ (da tu respuesta en formato de 24 horas).","30, 09:15",[],"Los ferris consecutivos salen con 30 minutos de diferencia; 08:45 más 30 minutos es 09:15. | Nota de evaluación: 1 punto por cada espacio; el formato de 24 horas debe escribirse con 4 dígitos (09:15).","fill","Horario de ferri con intervalo fijo",null],[2,"El horario del autobús del aeropuerto es: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) El intervalo entre los autobuses de las `21:18` y las `22:05` es de ______ minutos;\n(b) Papá llega a la parada a las 9:25 p.m. Tiene que esperar al menos ______ minutos para el próximo autobús.","(a) 47; (b) 40",[],"(a) De las 21:18 a las 22:00 hay 42 minutos, más 5 minutos da 47 minutos; (b) las 9:25 p.m. son las 21:25, así que papá perdió el autobús de las 21:18 y debe esperar al de las 22:05: 35 + 5 = 40 minutos. | Nota de evaluación: 1 punto por cada espacio; en (b), convierte al formato de 24 horas y ten en cuenta que el autobús de las 21:18 ya ha salido.","fill","Intervalo de horario de autobús cruzando la hora y cálculo del tiempo de espera",null],[2,"Una película dura 1 hora y 50 minutos y termina a las `15:20`. ¿A qué hora empezó la película en formato de 12 horas (incluye a.m. o p.m.)? ______ (Todo debe ser correcto)","1:30 p.m.",[],"15:20 menos 1 hora 50 minutos = 13:30, que en formato de 12 horas es 1:30 p.m. | Nota de evaluación: Todo debe ser correcto; omitir «p.m.» o no convertir al formato de 12 horas recibe 0 puntos.","fill","Trabajar hacia atrás para hallar la hora de inicio en formato de 12 horas",null],[3,"Un autobús nocturno sale de la ciudad a las `23:35` y el trayecto dura 50 minutos. ¿A qué hora llega el autobús a la terminal? ______ (Da tu respuesta en formato de 24 horas)","00:25",[],"23:35 más 25 minutos llega a la medianoche 00:00, y con los 25 minutos restantes da 00:25. | Nota de evaluación: Escribir 24:25 recibe 0 puntos según la convención de 24 horas (00:00–23:59).","fill","Cálculo en formato de 24 horas cruzando la medianoche",null],[1,"(a) 2026 es un año común (no bisiesto). Febrero de este año tiene ______ días; (b) El primer día de cada semana es ______.","(a) 28; (b) domingo",[],"Febrero tiene 28 días en un año común; en el currículo de Hong Kong, el primer día de la semana es el domingo. | Nota de evaluación: 1 punto por cada espacio.","fill","Año común frente a año bisiesto y primer día de la semana",null]],"MATH-P3-13-PARALLEL":[[1,"Entre las letras mayúsculas `E  H  K  M  V  Z`, ¿qué letras contienen \"líneas paralelas\"? ______ (Todas deben ser correctas)","E, H, M, Z",[],"La E tiene tres líneas horizontales paralelas; la H tiene dos líneas verticales paralelas; la M tiene dos lados exteriores paralelos; la Z tiene las líneas superior e inferior paralelas; la K y la V no tienen líneas paralelas. | Nota de evaluación: Todas deben ser correctas.","fill","Identificar líneas paralelas en letras; todo o nada",null]],"MATH-P3-15-TRIS":[[1,"Un trozo de lana de 24 cm se corta en tres partes iguales. Al unir estas tres partes por sus extremos, ¿qué tipo de triángulo se forma?","Triángulo equilátero",["Triángulo rectángulo","Triángulo escaleno","Triángulo rectángulo isósceles"],"Al cortarlo en 3 partes iguales se obtienen tres lados de 8 cm cada uno. Un triángulo con tres lados iguales es un triángulo equilátero. | Nota de evaluación: Otorgar puntos por Triángulo equilátero.","mc","Cortar una cuerda en tres partes iguales para formar un triángulo",null],[1,"Observa los cuatro triángulos.\n(a) Triángulo rectángulo isósceles: ______; (b) Triángulo escaleno: ______; (c) Triángulo equilátero: ______.","(a) B; (b) C; (c) A",[],"B tiene dos lados iguales y un ángulo recto; C tiene tres lados de longitudes todas distintas; A tiene tres lados iguales. | Nota de evaluación: 1 punto por cada espacio.","fill","Clasificar triángulos incluyendo el triángulo rectángulo isósceles y las definiciones inclusivas",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"¿Cuál de los siguientes conjuntos de pajitas \"no puede\" formar un triángulo?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"La suma de los dos lados más cortos de un triángulo debe ser mayor que el lado más largo. Para 3 cm, 4 cm, 8 cm, 3 + 4 = 7 < 8, así que no pueden formar un triángulo. | Nota de evaluación: Otorgar puntos por 3 cm, 4 cm, 8 cm.","mc","Desigualdad triangular: suma de dos lados cualesquiera > tercer lado",null],[3,"Al cortar un cuadrado por una de sus diagonales, ¿qué tipo de triángulos se obtienen?","Triángulos rectángulos isósceles",["Triángulos equiláteros","Triángulos rectángulos escalenos","Triángulos obtusángulos"],"Un cuadrado tiene cuatro lados iguales y cuatro ángulos rectos. Al cortarlo por una diagonal se obtienen dos triángulos, cada uno con dos lados iguales que forman un ángulo recto, es decir, triángulos rectángulos isósceles. | Nota de evaluación: Otorgar puntos por Triángulos rectángulos isósceles; cortar un rectángulo por una diagonal da triángulos rectángulos escalenos.","mc","Cortar un cuadrilátero por su diagonal en dos triángulos congruentes",null]],"MATH-P3-14-QUADS2":[[1,"La figura de la derecha es un paralelogramo ABCD con AB = 7 cm y BC = 5 cm (no está dibujada a escala). Sin usar una regla, la longitud de AD es ______ cm y la longitud de CD es ______ cm.","5, 7",[],"Los lados opuestos de un paralelogramo tienen la misma longitud, así que AD = BC = 5 cm y CD = AB = 7 cm. | Nota de evaluación: 1 punto por cada espacio.","fill","Los lados opuestos de un paralelogramo son iguales",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Observa los siguientes cuadriláteros (todos deben ser correctos):\n(a) Todos los paralelogramos: ______;\n(b) Paralelogramos sin ángulos rectos: ______;\n(c) Cuadrilátero con solo un par de lados opuestos paralelos (trapecio): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Según la clasificación inclusiva de la EDB de HK, los cuadrados, rectángulos y rombos tienen todos dos pares de lados opuestos paralelos y, por tanto, son paralelogramos. Entre ellos, C y E no tienen ángulos rectos; el trapecio D solo tiene un par de lados opuestos paralelos. | Nota de evaluación: Cada apartado debe estar completamente correcto; omitir el cuadrado A, el rectángulo B o el rombo E en (a) recibe 0 puntos.","fill","Jerarquía inclusiva de HK: cuadrados, rectángulos y rombos son paralelogramos",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Un trapecio isósceles tiene una base menor (superior) de 4 cm, un lado no paralelo de 5 cm y una base mayor (inferior) que mide el triple que su base menor. Su otro lado no paralelo mide ______ cm y su base mayor mide ______ cm.","5, 12",[],"Los dos lados no paralelos de un trapecio isósceles son iguales, así que el otro lado mide 5 cm; base mayor = 4 × 3 = 12 cm. | Nota de evaluación: 1 punto por cada espacio.","fill","Lados no paralelos iguales de un trapecio isósceles más múltiplo para la base mayor",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"La profesora da a Kylie dos tiras geométricas de 8 cm y dos tiras geométricas de 5 cm. ¿Qué cuadrilátero \"no puede\" construir uniendo estas cuatro tiras por sus extremos?","Rombo",["Rectángulo","Paralelogramo","Cometa"],"Los cuatro lados de un rombo deben tener la misma longitud, mientras que estas tiras tienen dos longitudes distintas (8 cm y 5 cm), por lo que no se puede formar un rombo. | Nota de evaluación: Otorgar puntos por Rombo.","mc","Formar cuadriláteros a partir de 4 tiras geométricas",null],[2,"En un geoplano de 5×5, se unen tres vértices A(1,3), B(3,3) y C(2,1) para formar dos lados AB y AC. Para añadir dos líneas rectas y completar un paralelogramo ABDC, ¿en qué punto de la cuadrícula debe colocarse el cuarto vértice D? (Desplaza horizontalmente el mismo número de unidades)","(4, 1) (2 unidades a la derecha de C)",[],"El lado AB va 2 unidades a la derecha desde (1,3) hasta (3,3). El lado opuesto CD debe ser paralelo e igual a AB, así que al moverse 2 unidades a la derecha desde C(2,1) se obtiene D(4,1). | Nota de evaluación: Otorgar puntos por situar D(4,1) y unir las líneas con regla en el geoplano/ficha.","fill","Completar un vértice de un paralelogramo en un geoplano / cuadrícula",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Un cuerpo geométrico en 3D tiene 7 caras en total. ¿Cuál de los siguientes \"podría ser\" su nombre?","Prisma pentagonal",["Pirámide cuadrangular","Pirámide pentagonal","Prisma hexagonal"],"Un prisma pentagonal tiene 5 + 2 = 7 caras (una pirámide hexagonal también tiene 6 + 1 = 7 caras). Una pirámide cuadrangular tiene 5 caras, una pirámide pentagonal tiene 6 caras y un prisma hexagonal tiene 8 caras. | Nota de evaluación: Otorgar puntos por Prisma pentagonal.","mc","Identificar un prisma o una pirámide a partir de su número total de caras",null],[1,"Un cuerpo geométrico en 3D tiene 8 caras en total: (a) si es una pirámide, es una pirámide ______; (b) si es un prisma, es un prisma ______.","(a) heptagonal; (b) hexagonal",[],"Número de lados de la base de una pirámide = caras - 1 = 7 (pirámide heptagonal); número de lados de la base de un prisma = caras - 2 = 6 (prisma hexagonal). | Nota de evaluación: 1 punto por cada espacio.","fill","Distinguir las reglas del número de caras para prismas y pirámides",null],[1,"¿Cuál de los siguientes cuerpos geométricos en 3D \"no tiene ninguna superficie curva\"?","Prisma triangular",["Cilindro","Cono","Esfera"],"Un cilindro, un cono y una esfera tienen todos superficies curvas; un prisma triangular consta de 2 triángulos y 3 rectángulos, todos ellos caras planas. | Nota de evaluación: Otorgar puntos por Prisma triangular.","mc","Distinguir superficies curvas de caras planas en cuerpos en 3D",null],[1,"La base de una pirámide heptagonal es un ______, y tiene ______ caras laterales triangulares.","heptágono, 7",[],"Una pirámide de n lados tiene un polígono de n lados como base y n caras laterales triangulares, así que una pirámide heptagonal tiene un heptágono de base y 7 caras laterales triangulares. | Nota de evaluación: 1 punto por cada espacio.","fill","Identificar la forma de la base y las caras laterales de una pirámide",null],[1,"Un cuadrado tiene ______ pares de lados opuestos paralelos, ______ lados iguales y ______ ángulos rectos.","2, 4, 4",[],"Un cuadrado tiene 2 pares de lados opuestos paralelos, 4 lados iguales y 4 ángulos rectos. | Nota de evaluación: 1 punto por cada espacio.","fill","Propiedades de cuadrados y rectángulos",null],[2,"Una lata de refresco \"cilíndrica\" se coloca de pie sobre un papel blanco y se traza el contorno de su base. ¿Qué figura plana en 2D se dibujará?","Círculo",["Cuadrado","Rectángulo","Óvalo"],"Ambas bases de un cilindro son círculos idénticos, por lo que al trazar el borde inferior se obtiene un círculo. | Nota de evaluación: Otorgar puntos por Círculo.","mc","Deducir una figura plana en 2D trazada a partir de la base de un cuerpo en 3D",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie miraba originalmente hacia el Este. Tras girar a la izquierda dos ángulos rectos, ¿qué punto cardinal queda \"detrás de ella\"?","Este",["Sur","Oeste","Norte"],"Mirando al Este y girando a la izquierda 1 ángulo recto se mira al Norte; girando a la izquierda 2 ángulos rectos (180°) se mira al Oeste. La pregunta pide la dirección que queda detrás de ella: al mirar al Oeste, ¡el Este queda detrás de ella! | Nota de evaluación: Otorgar puntos por Este; muchos alumnos pasan por alto «detrás de ella» y eligen Oeste por error.","mc","Doble trampa: girar a la izquierda dos ángulos rectos y luego pedir la dirección de detrás",null],[2,"Observa el mapa del barrio (¡Atención: la flecha del Norte apunta hacia la \"izquierda\"!):\n[Fila superior: Muelle, Fuente, Parada de minibús | Fila central: Tienda, Parque, Aseos | Fila inferior: Parada de taxis, Colegio, Oficina de correos]\n(a) La Fuente está al ______ del Parque;\n(b) La Tienda está al ______ del Parque;\n(c) Los Aseos están al ______ del Parque.","(a) Este; (b) Norte; (c) Sur",[],"Como la flecha del Norte apunta a la izquierda (Izquierda = Norte, Derecha = Sur, Arriba = Este, Abajo = Oeste): la Fuente está arriba del Parque (Este); la Tienda está a la izquierda del Parque (Norte); los Aseos están a la derecha del Parque (Sur). | Nota de evaluación: 1 punto por cada espacio; ¡suponer que «arriba es el Norte» hace que todas las respuestas estén mal!","fill","Reorientar los puntos cardinales cuando el Norte apunta a la izquierda",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Muelle","Fuente","Parada de minibús"],["Tienda","Parque","Aseos"],["Parada de taxis","Colegio","Oficina de correos"]]}],[1,"Hillary está mirando hacia el Sur y su prima menor está a su izquierda. Su prima está al ______ de Hillary.","Este",[],"Al mirar hacia el Sur, el Este está a la izquierda, el Oeste está a la derecha y el Norte queda detrás. | Nota de evaluación: Otorgar puntos por la respuesta correcta.","fill","Determinar los puntos cardinales izquierda/derecha al mirar hacia el Sur",null]],"MATH-P3-17-BARCHART":[[1,"Observa el gráfico de barras horizontales \"Actividades favoritas de la Jornada de Puertas Abiertas de los alumnos de 3.º de Primaria\" (cada división representa 2 alumnos): Canto 12, Teatro 24, Magia 18, Baile 16.\n(a) El número de alumnos a los que les gusta el Teatro es ______ veces el de los que les gusta el Canto;\n(b) A ______ alumnos más les gusta la Magia que el Baile;\n(c) Votaron ______ alumnos de 3.º de Primaria en total.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 veces; (b) 18 - 16 = 2 alumnos; (c) 12 + 24 + 18 + 16 = 70 alumnos. | Nota de evaluación: 1 punto por cada espacio.","fill","Gráfico de barras horizontales con 1 división = 2 alumnos y comparación múltiple",{"kind":"bar_chart","orientation":"horizontal","title":"Actividades favoritas de la Jornada de Puertas Abiertas de los alumnos de 3.º de Primaria","unitPerGrid":2,"items":[{"label":"Canto","value":12},{"label":"Teatro","value":24},{"label":"Magia","value":18},{"label":"Baile","value":16}]}],[2,"Según el gráfico de barras \"Destinos de viaje favoritos de los alumnos de la clase 3C\" (1 voto por alumno: Japón 10, Corea del Sur 5, Taiwán 6, Singapur 5):\n(a) ¿Qué dos destinos tienen el mismo número de votos? (Todos deben ser correctos) ______ y ______;\n(b) Sabiendo que la clase 3C tiene 30 alumnos en total, ______ alumnos no votaron ese día.","(a) Corea del Sur, Singapur; (b) 4",[],"(a) Corea del Sur y Singapur tienen ambos 5 votos; (b) Total de votos = 10 + 5 + 6 + 5 = 26 alumnos, así que 30 - 26 = 4 alumnos no votaron. | Nota de evaluación: (a) Todos deben ser correctos; (b) suma las 4 barras y luego resta de 30.","fill","Hallar ausentes a partir del total de la clase menos votos; valores empatados (todo o nada)",{"kind":"bar_chart","orientation":"vertical","title":"Destinos de viaje favoritos de los alumnos de la clase 3C","unitPerGrid":1,"items":[{"label":"Japón","value":10},{"label":"Corea del Sur","value":5},{"label":"Taiwán","value":6},{"label":"Singapur","value":5}]}],[1,"Observa el gráfico de barras \"Bebidas vendidas ayer en la cantina escolar\" (cada división representa 5 envases): Leche fresca 25, Leche de soja 35, Zumo de naranja 15, Agua 40.\n(a) La suma de envases vendidos de ______ y ______ equivale a las ventas de Agua (todos deben ser correctos);\n(b) La diferencia entre la bebida más vendida y la menos vendida es de ______ envases.","(a) Leche fresca, Zumo de naranja; (b) 25",[],"(a) Leche fresca (25) + Zumo de naranja (15) = 40 envases, lo que coincide con Agua (40 envases); (b) 40 - 15 = 25 envases. | Nota de evaluación: (a) Todos deben ser correctos.","fill","Gráfico de barras con 1 división = 5 unidades y suma de dos barras igual a otra",{"kind":"bar_chart","orientation":"vertical","title":"Bebidas vendidas ayer en la cantina escolar","unitPerGrid":5,"items":[{"label":"Leche fresca","value":25},{"label":"Leche de soja","value":35},{"label":"Zumo de naranja","value":15},{"label":"Agua","value":40}]}],[2,"Las normas del colegio establecen que una clase de actividad extraescolar abrirá un grupo adicional solo si la inscripción es de \"más de 15 alumnos\". Según el gráfico de barras (cada división representa 2 alumnos): Coro 14, Olimpiada Matemática 18, Natación 15 (7 divisiones y media), Baile 22. ¿Qué clases abrirán un grupo adicional? (Todas deben ser correctas)","Olimpiada Matemática, Baile",[],"«Más de 15 alumnos» no incluye a Natación, que tiene exactamente 15 alumnos. Por lo tanto, solo Olimpiada Matemática (18) y Baile (22) cumplen el requisito. | Nota de evaluación: Todas deben ser correctas; incluir Natación (15 alumnos) recibe 0 puntos.","fill","«Más de 15» excluye el 15; lectura de medias divisiones (1 división = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Inscripción en clases de actividades extraescolares","unitPerGrid":2,"items":[{"label":"Coro","value":14},{"label":"Olimpiada Matemática","value":18},{"label":"Natación","value":15},{"label":"Baile","value":22}]}],[1,"Encuesta sobre cómo van al colegio los alumnos de la clase 3B: Autobús escolar 9, Metro (MTR) 7, Autobús 6, A pie 5.\n(a) Si 1 icono representa 1 alumno, se deben dibujar ______ iconos para Autobús escolar;\n(b) ______ alumnos toman el transporte público (Metro (MTR) y Autobús) en total;\n(c) Un título adecuado para este pictograma es: \"______\".","(a) 9; (b) 13; (c) Formas en que los alumnos de la clase 3B van al colegio (cualquier título equivalente)",[],"(a) 9 alumnos en Autobús escolar significan 9 iconos; (b) 7 + 6 = 13 alumnos; (c) El título debe especificar el grupo objetivo (alumnos de la clase 3B) y el tema de la encuesta (formas de ir al colegio). | Nota de evaluación: Corrección exacta para (a) y (b); restar puntos en (c) si falta el grupo objetivo o el tema.","fill","Construir un pictograma 1 a 1 y redactar un título adecuado para el gráfico",{"kind":"pictogram_1to1","title":"Formas en que los alumnos de la clase 3B van al colegio","unitPerIcon":1,"items":[{"label":"Autobús escolar","count":9},{"label":"Metro (MTR)","count":7},{"label":"Autobús","count":6},{"label":"A pie","count":5}]}],[1,"Observa el gráfico de barras \"Libros prestados de la biblioteca en una semana\" (cada división representa 10 libros): Libros de cuentos 60, Libros de ciencia 40, Cómics 80, Libros de consulta 20.\n(a) El tipo más prestado es ______, con ______ libros;\n(b) El número de Cómics prestados es ______ veces el de Libros de consulta.","(a) Cómics, 80; (b) 4",[],"(a) Cómics tiene la barra más alta con 80 libros; (b) 80 ÷ 20 = 4 veces. | Nota de evaluación: 1 punto por cada espacio.","fill","Gráfico de barras con 1 división = 10 libros y comparación múltiple",{"kind":"bar_chart","orientation":"vertical","title":"Libros prestados de la biblioteca en una semana","unitPerGrid":10,"items":[{"label":"Libros de cuentos","value":60},{"label":"Libros de ciencia","value":40},{"label":"Cómics","value":80},{"label":"Libros de consulta","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "es") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
