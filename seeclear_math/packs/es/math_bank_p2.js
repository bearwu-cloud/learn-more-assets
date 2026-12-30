(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P2 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG2 = {
    // 1. 3 柱 / 4 柱算柱圖（零數字劇透）
    abacus: function (digits, labels) {
      var n = digits.length;
      var w = n === 3 ? 190 : 230;
      var rods = '';
      for (var i = 0; i < n; i++) {
        var x = 44 + i * 48;
        rods += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="90" stroke="#475569" stroke-width="2.4"/>' +
          '<text x="' + x + '" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + labels[i] + '</text>';
        var cnt = digits[i] || 0;
        for (var b = 0; b < cnt; b++) {
          var by = 84 - b * 7.6;
          rods += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="10" ry="3.4" fill="#0284C7" stroke="#0F172A" stroke-width="1"/>';
        }
      }
      return '<svg viewBox="0 0 ' + w + ' 122" width="' + (w - 8) + '" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="16" y="90" width="' + (w - 32) + '" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>' +
        rods +
      '</svg>';
    },

    // 2. 傳統指針鐘面（精準時針分針位置，零文字答案劇透）
    clockFace: function (h, m) {
      var cx = 64, cy = 62, r = 48;
      var marks = '';
      for (var i = 1; i <= 12; i++) {
        var ang = ((i * 30 - 90) * Math.PI) / 180;
        var x1 = cx + (r - 6) * Math.cos(ang), y1 = cy + (r - 6) * Math.sin(ang);
        var x2 = cx + r * Math.cos(ang), y2 = cy + r * Math.sin(ang);
        var lx = cx + (r - 14) * Math.cos(ang), ly = cy + (r - 14) * Math.sin(ang) + 3.5;
        marks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + i + '</text>';
      }
      var mAng = ((m * 6 - 90) * Math.PI) / 180;
      var hAng = ((((h % 12) + m / 60) * 30 - 90) * Math.PI) / 180;
      var mx = cx + (r - 13) * Math.cos(mAng), my = cy + (r - 13) * Math.sin(mAng);
      var hx = cx + (r - 23) * Math.cos(hAng), hy = cy + (r - 23) * Math.sin(hAng);
      return '<svg viewBox="0 0 128 124" width="124" height="120" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        marks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#1E293B"/>' +
      '</svg>';
    },

    // 3. 角示意圖（銳角／直角／鈍角，不標度數防劇透）
    angleShow: function (deg, markRight) {
      var cx = 64, cy = 84, r = 58;
      var rad = (deg * Math.PI) / 180;
      var ex = cx + r * Math.cos(-rad), ey = cy + r * Math.sin(-rad);
      var ar = 18;
      var ax = cx + ar * Math.cos(-rad), ay = cy + ar * Math.sin(-rad);
      var arc = markRight
        ? '<rect x="' + cx + '" y="' + (cy - 12) + '" width="12" height="12" fill="none" stroke="#DC2626" stroke-width="1.6"/>'
        : '<path d="M ' + (cx + ar) + ' ' + cy + ' A ' + ar + ' ' + ar + ' 0 0 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="#DC2626" stroke-width="2"/>';
      return '<svg viewBox="0 0 176 106" width="168" height="100" xmlns="http://www.w3.org/2000/svg">' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' +
        arc +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#1E293B"/>' +
      '</svg>';
    },

    // 4. 垂直線與相交線圖
    perpFig: function (kind) {
      var s = '';
      if (kind === 'perp') {
        s = '<line x1="28" y1="74" x2="176" y2="74" stroke="#1E293B" stroke-width="2.4"/>' +
            '<line x1="102" y1="16" x2="102" y2="88" stroke="#0284C7" stroke-width="2.4"/>' +
            '<rect x="102" y="62" width="12" height="12" fill="none" stroke="#DC2626" stroke-width="1.6"/>';
      } else if (kind === 'slanted') {
        s = '<line x1="28" y1="74" x2="176" y2="74" stroke="#1E293B" stroke-width="2.4"/>' +
            '<line x1="72" y1="18" x2="136" y2="88" stroke="#059669" stroke-width="2.4"/>';
      } else {
        // 傾斜互相垂直（旋轉 35° 的垂直線！）
        s = '<line x1="44" y1="86" x2="156" y2="26" stroke="#1E293B" stroke-width="2.4"/>' +
            '<line x1="76" y1="18" x2="124" y2="92" stroke="#0284C7" stroke-width="2.4"/>' +
            '<polygon points="100,56 111,50 117,61 106,67" fill="none" stroke="#DC2626" stroke-width="1.5"/>';
      }
      return '<svg viewBox="0 0 204 104" width="194" height="98" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 5. 天平輕重比較圖（tilt: -1 左重下沉, 0 平衡, 1 右重下沉）
    balanceCompare: function (leftLbl, rightLbl, tilt) {
      var yL = tilt < 0 ? 64 : (tilt > 0 ? 40 : 52);
      var yR = tilt > 0 ? 64 : (tilt < 0 ? 40 : 52);
      return '<svg viewBox="0 0 246 102" width="234" height="96" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="123,54 108,88 138,88" fill="#CBD5E1" stroke="#334155" stroke-width="1.6"/>' +
        '<line x1="46" y1="' + yL + '" x2="200" y2="' + yR + '" stroke="#1E293B" stroke-width="3"/>' +
        '<rect x="24" y="' + (yL - 26) + '" width="64" height="24" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="56" y="' + (yL - 10) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400E">' + leftLbl + '</text>' +
        '<rect x="158" y="' + (yR - 26) + '" width="64" height="24" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>' +
        '<text x="190" y="' + (yR - 10) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">' + rightLbl + '</text>' +
      '</svg>';
    },

    // 6. 1000 g 磅秤（每大格 100 g）
    scale1kg: function (valG) {
      var cx = 74, cy = 66, r = 46;
      var ticks = '';
      for (var i = 0; i < 20; i++) {
        var ang = -Math.PI / 2 + (i / 20) * Math.PI * 2;
        var isMajor = (i % 2 === 0);
        var rIn = isMajor ? (r - 10) : (r - 6);
        ticks += '<line x1="' + (cx + rIn * Math.cos(ang)).toFixed(1) + '" y1="' + (cy + rIn * Math.sin(ang)).toFixed(1) + '" x2="' + (cx + r * Math.cos(ang)).toFixed(1) + '" y2="' + (cy + r * Math.sin(ang)).toFixed(1) + '" stroke="#1E293B" stroke-width="' + (isMajor ? '1.6' : '1') + '"/>';
        if (isMajor && i % 4 === 0) {
          var lx = cx + (r - 19) * Math.cos(ang), ly = cy + (r - 19) * Math.sin(ang) + 3.5;
          ticks += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F172A">' + (i * 50) + '</text>';
        }
      }
      var pAng = -Math.PI / 2 + (valG / 1000) * Math.PI * 2;
      var px = cx + (r - 12) * Math.cos(pAng), py = cy + (r - 12) * Math.sin(pAng);
      return '<svg viewBox="0 0 154 126" width="146" height="120" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        ticks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#DC2626" stroke-width="2.5"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#1E293B"/>' +
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (máx. 1kg)</text>' +
      '</svg>';
    },

    // 7. 十字四方向地圖（北、南、東、西、中心）
    compass4: function (N, S, E, W, C) {
      return '<svg viewBox="0 0 264 126" width="252" height="120" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="86" y="8" width="68" height="28" rx="6" fill="#F8FAFC" stroke="#475569" stroke-width="1.4"/><text x="120" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + N + '</text>' +
        '<rect x="86" y="48" width="68" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="120" y="66" text-anchor="middle" font-size="11" font-weight="900" fill="#92400E">' + C + '</text>' +
        '<rect x="86" y="88" width="68" height="28" rx="6" fill="#F8FAFC" stroke="#475569" stroke-width="1.4"/><text x="120" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + S + '</text>' +
        '<rect x="8" y="48" width="68" height="28" rx="6" fill="#F8FAFC" stroke="#475569" stroke-width="1.4"/><text x="42" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + W + '</text>' +
        '<rect x="164" y="48" width="68" height="28" rx="6" fill="#F8FAFC" stroke="#475569" stroke-width="1.4"/><text x="198" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + E + '</text>' +
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Norte</text>' +
      '</svg>';
    },

    // 8. 象形圖（1 個圖示代表 1 個單位，零數字劇透，學生親手點數！）
    pictoChart: function (cats, vals, legendTxt) {
      var rows = '';
      var cols = ['#0284C7', '#059669', '#D97706', '#E11D48'];
      for (var i = 0; i < cats.length; i++) {
        var y = 24 + i * 24;
        rows += '<text x="58" y="' + (y + 5) + '" text-anchor="end" font-size="11" font-weight="800" fill="#0F172A">' + cats[i] + '</text>' +
          '<line x1="64" y1="' + (y - 12) + '" x2="64" y2="' + (y + 12) + '" stroke="#475569" stroke-width="1.4"/>';
        for (var k = 0; k < vals[i]; k++) {
          var cx = 78 + k * 21;
          rows += '<circle cx="' + cx + '" cy="' + y + '" r="7.5" fill="' + cols[i % cols.length] + '" stroke="#1E293B" stroke-width="1.2"/>';
        }
      }
      return '<svg viewBox="0 0 288 126" width="276" height="120" xmlns="http://www.w3.org/2000/svg">' +
        rows +
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Cada ● representa 1 ' + (legendTxt || 'persona') + '</text>' +
      '</svg>';
    }
  };

  H.SVG2 = SVG2;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P2 Topics 01–06（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 01: MATH-P2-01-NUM3D     三位數的認識（100 至 999 位值與讀寫比較）
   - 02: MATH-P2-02-ADDSUB3D  三位數加減法（進位與跨位退位直式）
   - 03: MATH-P2-03-MIXEDAS   加減混合計算（由左至右順序與連加連減）
   - 04: MATH-P2-04-MULT      基本乘法與乘法表（連加變倍數、交換律與 0/1）
   - 05: MATH-P2-05-DIV1      基本除法（一）：均分與包含（整除與乘除互逆）
   - 06: MATH-P2-06-DIV2      基本除法（二）：有餘數的除法（餘數必小於除數）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Observa las cuentas del ábaco en la imagen adjunta y escribe el número de tres cifras que representa:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Centenas ' + d[0] + ' cuentas, en las decenas ' + d[1] + ' cuentas y en las unidades ' + d[2] + ' cuentas; en total forman ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['centena', 'D', 'U']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'trescientos cinco', 'trescientos y cinco', 'trescientos cincuenta', 'treinta y cinco'],
        ['608', 'seiscientos ocho', 'seiscientos y ocho', 'seiscientos ochenta', 'sesenta y ocho'],
        ['409', 'cuatrocientos nueve', 'cuatrocientos y nueve', 'cuatrocientos noventa', 'cuarenta y nueve'],
        ['702', 'setecientos dos', 'setecientos y dos', 'setecientos veinte', 'setenta y dos']
      ]);
      return H.mkQ(1, 'Escribe el número de tres cifras « ' + pack[0] + ' » con palabras (en letras):',
        pack[1], [pack[2], pack[3], pack[4]],
        'La cifra de las decenas es 0 (no se añade «y»), así que se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['quinientos siete', '507', '570', '57', '5007'],
        ['ochocientos cuarenta', '840', '804', '84', '480'],
        ['novecientos doce', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » en cifras:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alinea centenas, decenas y unidades y coloca un 0 en la posición vacía para obtener ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + a + ' » ¿qué posición ocupa?',
        'Centenas', ['Decenas', 'Unidades', 'Unidades de millar'],
        'Contando desde la derecha, la 3.ª posición son las centenas, así que ' + a + ' representa ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + b + ' » ¿qué valor representa?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' está en las decenas, por lo que representa ' + b + ' decenas, es decir, ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'está formado por ' + h + ' centenas, ' + t + ' decenas y ' + u + ' unidades, ¿qué número se forma?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Compara « ' + a + ' » y « ' + b + ' », ¿qué número es mayor?',
        String(b), [String(a), 'Son iguales', 'No se pueden comparar'],
        'Las centenas son iguales, ambas son ' + h + '; comparamos las decenas: 5 > 4, por lo tanto ' + b + ' es mayor.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Completa la serie siguiendo la regla: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □, ¿qué número debe ir en □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Sumamos 50 cada vez: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Cuenta hacia atrás siguiendo la regla: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □, ¿qué número debe ir en □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Restamos 100 cada vez, así que la centena disminuye en 1 y obtenemos ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '¿Cuánto suman 10 grupos de «100»?',
        '1 000', ['100', '110', '10 000'],
        '10 centenas forman exactamente mil (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, '¿Cuál de los siguientes números de tres cifras es «par»?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Fíjate en la cifra de las unidades: son pares los que terminan en 0, 2, 4, 6 u 8; solo ' + even + ' cumple esta condición.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '¿Cuáles son el «mayor número de tres cifras» y el «menor número de tres cifras», respectivamente?',
        '999 y 100', ['999 y 101', '998 y 100', '1000 y 100'],
        'El menor número de tres cifras es 100 y el mayor es 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Usando las tarjetas de cifras «0, 4, 7» una vez cada una, forma el [menor número de tres cifras]. ¿Cuál es la respuesta? (¡Cuidado: no puedes poner el 0 en las centenas!)',
        '407', ['047', '470', '704'],
        'Las centenas no pueden ser 0; hay que poner la menor cifra distinta de cero, que es 4, y luego el 0 en las decenas: ¡407!',
        { mode: 'fill', trap: 'Al formar el menor número de 3 cifras, el 0 no va en las centenas' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Usando las tarjetas de cifras «2, 5, 8» una vez cada una, forma el [mayor número impar de tres cifras]. ¿Cuál es la respuesta?',
        '825', ['852', '582', '285'],
        'Para que sea impar, en las unidades debe ir el 5; con el 8 y el 2 ordenados de mayor a menor en las posiciones altas se obtiene 825 (¡852 es par, no sirve!).',
        { mode: 'fill', trap: 'Para el mayor número impar hay que fijar una cifra impar en las unidades' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Empezando desde « ' + start + ' », si cuentas hacia atrás de 1 en 1 cuatro veces, ¿a qué número llegas?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Al contar hacia atrás cruzando una centena es fácil equivocarse en las decenas' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'En un ábaco de tres varillas (centenas, decenas y unidades), si colocas todas las [4 cuentas], ¿cuál es el «menor número de tres cifras» que puedes representar?',
        '103', ['400', '130', '004'],
        'Un número de tres cifras necesita al menos 1 cuenta en las centenas; las 3 restantes van todas en las unidades para que sea el menor posible: ¡103!',
        { mode: 'fill', trap: 'En el ábaco, el menor número de 3 cifras deja al menos 1 cuenta en las centenas' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordena «508, 580, 805, 850» de [mayor a menor] (solo puntúa si está todo correcto):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Fíjate en que el enunciado pide ordenar de «mayor a menor»: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Ordenar de mayor a menor, sin confundirlo con menor a mayor' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Respecto a "' + num + ' » ¿cuántos «10» hay [en total] dentro? (¡Recuerda descomponer también las centenas en decenas!)',
        tens + ' manzanas', [(tens % 10) + ' manzanas', Math.floor(tens / 10) + ' manzanas', num + ' manzanas'],
        'Cada 100 tiene 10 decenas, así que ' + num + ' tiene en total ' + tens + ' grupos de 10 (no mires solo la cifra de las decenas ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Mirar solo las decenas y olvidar las decenas contenidas en las centenas' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Problema) Cada paquete de cartulina trae 50 hojas. La maestra necesita 320 hojas para repartir a los alumnos. ¿Cuántos paquetes debe comprar como mínimo? ¿Cuántas hojas le sobrarán?',
        'Mínimo 7 paquetes, sobran 30 hojas', ['Mínimo 6 paquetes, sobran 20 hojas', 'Mínimo 7 paquetes, sobran 20 hojas', 'Mínimo 8 paquetes, sobran 80 hojas'],
        '6 paquetes son solo 300 hojas, no alcanzan; 7 paquetes son 350 hojas, suficientes, ¡y sobran 350 - 320 = 30 hojas!',
        { mode: 'mc', trap: 'Al comprar por paquetes completos, si falta hay que comprar 1 paquete más' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Acertijo) Adivina un número de tres cifras: ① Es par; ② la cifra de las centenas es la mayor cifra de un dígito; ③ la cifra de las decenas es 2 mayor que la de las unidades; ④ la suma de sus cifras es igual a 15. ¿Cuál es este número?',
        '942', ['924', '951', '960'],
        'Las centenas son 9; decenas + unidades = 15 - 9 = 6. Como las decenas superan en 2 a las unidades, las decenas son 4 y las unidades 2 (par). ¡Respuesta: 942!',
        { mode: 'mc', trap: 'Razonamiento de cifras con múltiples condiciones' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Alinea desde las unidades, suma y lleva: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Al llegar a 10 en las unidades se lleva 1 a las decenas, y al llegar a 10 en las decenas se lleva 1 a las centenas, obteniendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Alinea las posiciones y resta con llevadas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' = (¡fíjate en alinear unidades con unidades!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Unidades con unidades y decenas con decenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' centenas más ' + (b / 100) + ' centenas = ' + ((a + b) / 100) + ' centenas = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Sabiendo que ' + a + ' + ' + b + ' = ' + sum + ', entonces ' + sum + ' − ' + b + ' ¿a cuánto es igual?',
        String(a), [String(b), String(sum), String(a + 10)],
        'La suma y la resta son operaciones inversas; al restar un sumando a la suma total se obtiene el otro sumando: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Un coche de juguete cuesta ' + p1 + ' dólares y una caja de bloques cuesta ' + p2 + ' dólares. ¿Cuánto hay que pagar en total por los dos juguetes?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 100) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'En el estante superior hay ' + a + ' libros de cuentos y en el estante inferior hay ' + b + ' libros. ¿Cuántos libros más hay en el estante superior que en el inferior?',
        diff + ' libros', [(a + b) + ' libros', (diff + 10) + ' libros', (diff - 10) + ' libros'],
        a + ' − ' + b + ' = ' + diff + ' libros.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Completa el espacio: □ + ' + a + ' = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Al llevar sucesivamente en las unidades y las decenas, se completa exactamente 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Al restar las centenas queda 0 y no hace falta escribirlo; la respuesta es el número de dos cifras ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Calcula: ' + h + ' − ' + b + ' = (¡cuidado: como las decenas son 0, hay que pedir 1 a las centenas y pasan a ser 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' no tiene suficientes unidades para restar; al pedir 1 a las centenas, las decenas pasan a 9 y las unidades a 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Al restar desde centenas exactas, olvidar que las decenas pasan a 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' = (¡cuidado con el 0 en las decenas al pedir prestado!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Las unidades no alcanzan para restar y piden 1 a las decenas (el 0 de las decenas pide 1 a las centenas y pasa a 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Pedir prestado saltando un cero intermedio' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' tiene ahorrados ' + a + ' dólares, más que ' + p[1] + ' tiene "más" en ' + diff + ' $. ' + p[1] + ' ¿cuántos dólares tiene ahorrados?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' tiene más, es decir, ' + p[1] + ' tiene menos; usamos la resta: ' + a + ' − ' + diff + ' = ' + b + ' dólares (¡no sumes solo por ver la palabra «más»!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "más" y restar' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Hay ' + a + ' niños, ' + diff + ' «menos» que niñas. ¿Cuántas niñas hay?',
        b + ' personas', [(a - diff) + ' personas', (b - 10) + ' personas', (a + b) + ' personas'],
        'Hay menos niños, es decir, hay más niñas; usamos la suma: ' + a + ' + ' + diff + ' = ' + b + ' niñas (¡no restes solo por ver la palabra «menos»!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "menos" y sumar' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Sustraendo = Minuendo - Diferencia = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Sumar por error cuando el sustraendo es desconocido' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'En la tienda hay ' + apples + ' manzanas, ' + oranges + ' naranjas y ' + chocs + ' cajas de chocolate. ¿Cuántas [frutas] hay en total en la tienda?',
        tot + ' manzanas', [(tot + chocs) + ' manzanas', (apples + chocs) + ' manzanas', (oranges + chocs) + ' manzanas'],
        'El chocolate no es una fruta (dato distractor); total de frutas = ' + apples + ' + ' + oranges + ' = ' + tot + ' frutas!',
        { mode: 'fill', trap: 'Dato distractor (el chocolate no es fruta)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Problema con operación) Papá llevó 500 dólares y compró unas zapatillas de ' + p1 + ' dólares y una mochila de ' + p2 + ' dólares. ¿Cuánto dinero deben devolverle?',
        change + ' €', [tot + ' €', (500 - p1) + ' €', (change + 10) + ' €'],
        'Operación: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' $.',
        { mode: 'word', trap: 'Compra en dos pasos con restas sucesivas para hallar el cambio' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Acertijo) Cuando Mateo calculaba « ' + a + ' + ' + b + ' », leyó por error en ' + b + ' la cifra «5» de las decenas por un «8». ¿En cuánto es mayor su resultado erróneo que la respuesta correcta?',
        '30', ['3', '300', '80'],
        'En las decenas contó 8 - 5 = 3 decenas de más, ¡así que el resultado fue 30 mayor!',
        { mode: 'mc', trap: 'Al confundir la cifra de las decenas, la diferencia es de decenas y no de unidades' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', y sumamos ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Resta de izquierda a derecha: ' + a + ' − ' + b + ' = ' + (a - b) + ', y luego resta ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'De izquierda a derecha: ' + a + ' + ' + b + ' = ' + (a + b) + ', y luego resta ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'De izquierda a derecha: ' + a + ' − ' + b + ' = ' + (a - b) + ', y sumamos ' + c + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'En el autobús había ' + start + ' pasajeros; en la parada bajaron ' + off + ' pasajeros y luego subieron ' + on + ' pasajeros. ¿Cuántos pasajeros hay ahora en el autobús?',
        ans + ' niños', [(start - off - on > 0 ? start - off - on : start) + ' niños', (start + off + on) + ' niños', (ans + 2) + ' niños'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' estudiantes.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Cálculo rápido: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Primero completamos la decena: ' + a + ' + ' + c + ' = 100, y luego suma ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'La biblioteca tenía inicialmente ' + orig + ' libros. Por la mañana se prestaron ' + out + ' libros y por la tarde los alumnos devolvieron ' + ret + ' libros. ¿Cuántos libros hay ahora en total?',
        ans + ' libros', [(orig - out - ret) + ' libros', (orig + out + ret) + ' libros', (ans + 10) + ' libros'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' libros.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Mamá llevó 300 $, gastó en verduras ' + p1 + ' $ y en fruta ' + p2 + ' $. ¿Cuánto dinero le queda?',
        ans + ' €', [(p1 + p2) + ' €', (tot - p1 + p2) + ' €', (ans + 10) + ' €'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' $.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'En la clase 2A hay ' + c1 + ' alumnos, en 2B hay ' + c2 + ' alumnos y en 2C hay ' + c3 + ' alumnos. ¿Cuántos alumnos hay en total en las tres clases de 2.º?',
        ans + ' personas', [(c1 + c2) + ' personas', (ans + 10) + ' personas', (ans - 10) + ' personas'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' alumnos.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Al calcular «120 - 40 + 30», ¿cuál es el orden correcto de las operaciones?',
        'De izquierda a derecha: primero 120 - 40 = 80 y luego 80 + 30 = 110',
        ['Primero 40 + 30 = 70 y luego 120 - 70 = 50', 'Primero 120 + 30 = 150 y luego cambiar restar 40 por restar 70', 'Calcular primero lo de atrás si es más fácil'],
        'Las sumas y restas combinadas sin paréntesis deben calcularse «de izquierda a derecha» en orden. Si calculas primero 40 + 30, obtendrás la respuesta incorrecta 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Una floristería tenía 400 rosas. Por la mañana vendió ' + sold + ' rosas y al mediodía llegaron ' + restock + ' rosas nuevas. ¿Cuántas rosas tiene ahora la floristería?',
        ans + ' lápices', [(start - sold) + ' lápices', (start + sold - restock) + ' lápices', (ans + 10) + ' lápices'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' lápices.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Hay ' + a + ' $, ' + p[1] + ' Hay ' + b + ' $. Entre los dos compran un regalo de cumpleaños de ' + price + ' $. ¿Cuánto dinero les queda?',
        ans + ' €', [(a + b) + ' €', (a + b + price) + ' €', (ans + 10) + ' €'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' $.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' = (trampa muy común: nunca calcules primero ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Calcula de izquierda a derecha: ' + a + ' − ' + b + ' = ' + (a - b) + ', y sumamos ' + c + ' para obtener ' + ans + ' (sumar primero por error ' + b + '+' + c + ' da por error ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'En a - b + c, agrupar por error b + c primero' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' + ' + c + ' = (pista: puedes mover «+ ' + c + ' » con su signo más adelante para calcularlo primero)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Mover con su signo: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ajustar el orden moviendo cada número con su signo' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Al llegar a la parada, bajaron del autobús ' + off + ' pasajeros y subieron ' + on + ' pasajeros. Ahora hay ' + now + ' pasajeros en el autobús. ¿Cuántos pasajeros había [al principio]?',
        orig + ' niños', [(now - off + on) + ' niños', (now + off + on) + ' niños', (orig + 2) + ' niños'],
        'Cálculo hacia atrás: resta los que subieron y vuelve a sumar los que bajaron: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' niños!',
        { mode: 'fill', trap: 'Invertir los signos de suma y resta al calcular hacia atrás' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Cálculo rápido: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Restar dos números seguidos = restar su suma: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Diferencia entre restas seguidas agrupadas y a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'La caja B tiene ' + b + ' canicas, la caja A tiene ' + d1 + ' canicas más que la caja B, y la caja C tiene ' + d2 + ' canicas menos que la caja A. ¿Cuántas canicas tiene la caja C?',
        c + ' puntos', [(b - d2) + ' puntos', (b + d1 + d2) + ' puntos', a + ' puntos'],
        'Primero halla la caja A = ' + b + ' + ' + d1 + ' = ' + a + ' canicas; luego halla la caja C = ' + a + ' − ' + d2 + ' = ' + c + ' puntos.',
        { mode: 'fill', trap: 'Comparación en dos pasos: identifica bien la referencia' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Calcula: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', y luego resta ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Restas sucesivas prestando de centenas exactas' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Problema con operación) En 1.º hay ' + a + ' alumnos, en 2.º hay ' + b + ' alumnos y en 3.º hay ' + c + ' alumnos. ¿Cuántos alumnos más hay en 1.º y 2.º juntos que en 3.º?',
        diff + ' personas', [(a + b) + ' personas', (a + b + c) + ' personas', (diff + 10) + ' personas'],
        'Operación: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' alumnos.',
        { mode: 'word', trap: 'Suma de dos grupos y diferencia con el tercero' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Problema de ingenio) La cesta A tenía originalmente más manzanas que la cesta B. Mamá pasó de la cesta A a la cesta B ' + move + ' manzanas y entonces ambas cestas quedaron con la misma cantidad. ¿Cuántas manzanas más que la cesta B tenía [al principio] la cesta A?',
        diff + ' manzanas', [move + ' manzanas', (move + 10) + ' manzanas', (move * 4) + ' manzanas'],
        'La A pierde ' + move + ' y la B gana ' + move + ' , así que la diferencia se reduce en ' + move + ' + ' + move + ' = ' + diff + ' ; por tanto, al principio la diferencia era de ' + diff + ' frutas!',
        { mode: 'mc', trap: 'Al igualar cantidades, la diferencia inicial es el doble de lo trasladado' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Escribe la suma repetida « ' + expr + ' » como una multiplicación y calcula el resultado:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Hay ' + times + ' veces ' + n + ' sumado se escribe ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Calcula: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Completa el espacio: □ × ' + a + ' = ' + prod + ', ¿qué número va en el recuadro □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Repasa la tabla del ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, '¿Cuál de las siguientes operaciones da el mismo resultado que « ' + a + ' × ' + b + ' »?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Propiedad conmutativa de la multiplicación: cambiar el orden de los factores no altera el producto (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 veces ' + a + ' da 0; cualquier número multiplicado por 0 es 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcula: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '¿Cuánto suman 1 moneda de ' + a + ' es ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Cada caja de tartaletas de huevo tiene ' + per + ' unidades. Mamá compró ' + boxes + ' cajas. ¿Cuántas tartaletas de huevo hay en total?',
        tot + ' manzanas', [(per + boxes) + ' manzanas', (tot + per) + ' manzanas', (tot - boxes) + ' manzanas'],
        per + ' × ' + boxes + ' = ' + tot + ' manzanas.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'hormigas (6 patas cada una)' : 'perritos (4 patas cada uno)';
      return H.mkQ(1, 'En el césped hay ' + n + ' huevos ' + ani + '. ¿Cuántas patas tienen en total?',
        (legs * n) + ' lados', [(legs + n) + ' lados', (legs * (n + 1)) + ' lados', (legs * (n - 1)) + ' lados'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' patas.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' semanas, ¿cuántos días son en total?',
        days + ' días', [(weeks * 5) + ' días', (weeks + 7) + ' días', (days + 7) + ' días'],
        '1 semana = 7 días, ' + weeks + ' × 7 = ' + days + ' días.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'En cada álbum caben 10 pegatinas. ' + n + ' álbumes, ¿cuántas pegatinas caben en total?',
        (n * 10) + ' pegatinas', [(n + 10) + ' pegatinas', (n * 5) + ' pegatinas', (n * 10 + 10) + ' pegatinas'],
        '10 × ' + n + ' = ' + (n * 10) + ' pegatinas.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Hay ' + base + ' cuentas rojas. La cantidad de cuentas azules es ' + k + ' veces la de cuentas rojas. ¿Cuántas cuentas azules hay?',
        ans + ' puntos', [(base + k) + ' puntos', (ans + base) + ' puntos', (ans - k) + ' puntos'],
        base + ' × ' + k + ' = ' + ans + ' puntos.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'En la asamblea, los alumnos se forman en ' + r + ' filas, con ' + c + ' alumnos en cada fila. ¿Cuántos alumnos hay en total?',
        tot + ' personas', [(r + c) + ' personas', (tot + r) + ' personas', (tot - c) + ' personas'],
        c + ' × ' + r + ' = ' + tot + ' alumnos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » es igual a « ' + a + ' × □», ¿qué número debe ir en el recuadro □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' veces ' + a + ' más 1 vez ' + a + ', en total son ' + (b + 1) + ' veces ' + a + ', es decir, ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Sentido de la multiplicación: sumar 1 grupo más aumenta el factor en 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Compara «0 × ' + n + ' » y «0 + ' + n + ' », ¿cuál da un resultado mayor?',
        '0 + ' + n + ' es mayor', ['0 × ' + n + ' es mayor', 'Son iguales', 'Ambos son 0'],
        '0 × ' + n + ' = 0, pero 0 + ' + n + ' = ' + n + ', por lo que 0 + ' + n + ' es mayor.',
        { mode: 'mc', trap: '0 por cualquier número es 0; 0 más cualquier número no cambia el número' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' y ' + friends + ' amigos compraron cada uno ' + each + ' bolitas de pescado. ¿Cuántas bolitas de pescado compraron en total?',
        tot + ' puntos', [(friends * each) + ' puntos', (each + friends) + ' puntos', (tot + each) + ' puntos'],
        'Total de personas = ' + name + ' (1 persona) + ' + friends + ' amigos = ' + people + ' personas. En total compraron ' + each + ' × ' + people + ' = ' + tot + ' puntos.',
        { mode: 'fill', trap: 'Protagonista y N amigos (olvidar contar al protagonista)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'En el zapatero hay ' + pairs + ' pares de zapatillas. ¿Cuántas zapatillas [sueltas] hay en total en el zapatero?',
        tot + ' huevos', [pairs + ' huevos', (pairs + 2) + ' huevos', (pairs * 4) + ' huevos'],
        '1 par = 2 zapatillas, ' + pairs + ' pares = 2 × ' + pairs + ' = ' + tot + ' huevos!',
        { mode: 'fill', trap: 'Cantidad oculta (1 par = 2 unidades)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Cada bolígrafo cuesta ' + p + ' $. Lucas compró ' + q + ' bolígrafos y pagó con 60 $. ¿Cuánto cambio le deben devolver?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + p) + ' €'],
        'Precio total = ' + p + ' × ' + q + ' = ' + (p * q) + ' $; cambio = 60 - ' + (p * q) + ' = ' + change + ' $ (¡no respondas directamente con el precio total!).',
        { mode: 'fill', trap: 'Olvidar restar del dinero pagado después de multiplicar' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Cada bollo de piña cuesta ' + p + ' $. Papá compró «media docena» de bollos de piña. ¿Cuánto tiene que pagar en total?',
        tot + ' €', [(p * 12) + ' €', (p * 5) + ' €', (p + 6) + ' €'],
        'Media docena = 6 unidades; en total debe pagar ' + p + ' × 6 = ' + tot + ' $.',
        { mode: 'fill', trap: 'Cantidad oculta (media docena = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Problema de ingenio) En el camino recto frente a la escuela hay plantados ' + trees + ' árboles, y la distancia entre cada dos árboles vecinos es de ' + gap + ' m. ¿Qué distancia hay desde el 1.er árbol hasta el último (el ' + trees + ' .º árbol)? (¡Cuenta bien los espacios!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' árboles tienen solo (' + trees + ' − 1) = ' + (trees - 1) + ' espacios. Distancia = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (¡no multipliques directamente por ' + trees + '!)。',
        { mode: 'word', trap: 'Espacios entre árboles = número de árboles menos 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 y 3 × 4', '2 × 5 y 3 × 4', '2 × 6 y 3 × 5', '2 × 7 y 3 × 4'],
        [18, '2 × 9 y 3 × 6', '2 × 8 y 3 × 6', '2 × 9 y 4 × 5', '3 × 5 y 2 × 9'],
        [24, '3 × 8 y 4 × 6', '3 × 7 y 4 × 6', '3 × 8 y 4 × 5', '4 × 7 y 3 × 8']
      ]);
      return H.mkQ(3, '(Para pensar) ¿En cuál de los siguientes pares de multiplicaciones ambos productos son exactamente iguales a « ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' tienen ambos un producto igual a ' + pack[0] + '。',
        { mode: 'mc', trap: 'Emparejar multiplicaciones distintas con el mismo producto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Piensa en la tabla de multiplicar: ' + d + ' × ' + q + ' = ' + n + ', así que el cociente es ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Descompón ' + n + ' caramelos se reparten en partes iguales entre ' + d + ' niños. ¿Cuántos caramelos recibe cada uno?',
        q + ' puntos', [(q + 1) + ' puntos', (n - d) + ' puntos', (q - 1) + ' puntos'],
        n + ' ÷ ' + d + ' = ' + q + ' puntos.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Hay ' + tot + ' manzanas se guardan poniendo ' + per + ' en cada bolsa. ¿Cuántas bolsas exactas se pueden llenar?',
        bags + ' bolsas', [per + ' bolsas', (bags + 1) + ' bolsas', (tot - per) + ' bolsas'],
        tot + ' ÷ ' + per + ' = ' + bags + ' bolsas.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Según la multiplicación « ' + a + ' × ' + b + ' = ' + prod + ' », ¿qué división se puede escribir?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'El producto dividido entre uno de los factores es igual al otro factor: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'En la división « ' + n + ' ÷ ' + d + ' = ' + q + ' », ¿cuáles son el divisor y el cociente respectivamente?',
        'El divisor es ' + d + ' y el cociente es ' + q,
        ['El divisor es ' + n + ' y el cociente es ' + d, 'El divisor es ' + q + ' y el cociente es ' + d, 'El divisor es ' + d + ' y el cociente es ' + n],
        n + ' es el dividendo, ' + d + ' es el divisor y ' + q + ' es el cociente.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Descompón ' + a + ' objetos se reparten en partes iguales entre ' + a + ' personas, ¡cada una recibe 1 objeto!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Cualquier número dividido entre 1 sigue dando el mismo número: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcula: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'En un plato vacío hay 0 caramelos; al repartirlos entre ' + d + ' personas, cada una recibe 0 caramelos.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Al comprar ' + q + ' bolígrafos iguales se pagan ' + tot + ' euros en total, ¿cuánto cuesta cada bolígrafo?',
        p + ' €', [(p + 1) + ' €', (tot - q) + ' €', (p - 1) + ' €'],
        tot + ' ÷ ' + q + ' = ' + p + ' $.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Si a ' + n + ' le restas sucesivamente ' + d + ', ¿cuántas veces hay que restar para llegar exactamente a 0?',
        q + ' veces', [d + ' veces', (q + 1) + ' veces', (n - d) + ' veces'],
        'La división es una forma abreviada de restar sucesivamente: ' + n + ' ÷ ' + d + ' = ' + q + ' veces.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'En la cesta hay ' + a + ' naranjas y ' + b + ' manzanas, ¿cuántas veces es la cantidad de naranjas respecto a la de manzanas?',
        k + ' veces', [(a - b) + ' veces', (k + 1) + ' veces', b + ' veces'],
        a + ' ÷ ' + b + ' = ' + k + ' veces.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' días, ¿a cuántas semanas equivalen?',
        w + ' semanas', [(w + 1) + ' semanas', (days - 7) + ' semanas', (w - 1) + ' semanas'],
        days + ' ÷ 7 = ' + w + ' semanas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Completa el espacio: □ ÷ ' + a + ' = ' + b + ', ¿qué número debe ir en el recuadro □? (¡Cuidado, no uses la división!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividendo = divisor × cociente = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Para hallar el dividendo hay que usar la multiplicación' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Completa: ' + a + ' ÷ □ = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Divisor = dividendo ÷ cociente = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Error al usar resta o multiplicación para hallar el divisor desconocido' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' y ' + friends + ' amigos se reparten en partes iguales ' + tot + ' pegatinas. ¿Cuántas pegatinas recibe cada uno?',
        each + ' pegatinas', [Math.round(tot / friends) + ' pegatinas', (each + 1) + ' pegatinas', (tot - friends) + ' pegatinas'],
        '¡En total son ' + name + ' (1 persona) + ' + friends + ' amigos = ' + people + ' personas! Cada uno recibe ' + tot + ' ÷ ' + people + ' = ' + each + ' pegatinas.',
        { mode: 'fill', trap: 'Reparto entre el protagonista y N amigos (el divisor es N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Hay ' + a + ' libros de cuentos, y la cantidad de libros de cuentos es ' + k + ' veces la de cómics. ¿Cuántos cómics hay?',
        b + ' libros', [(a - k) + ' libros', (a + k) + ' libros', (b + 1) + ' libros'],
        'Hay más libros de cuentos y menos cómics; para hallar los cómics hay que dividir: ' + a + ' ÷ ' + k + ' = ' + b + ' cómics (¡al ver «veces», no multipliques por error!).',
        { mode: 'fill', trap: 'Error al multiplicar en problemas inversos de «veces»' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, '¿Cuál de las siguientes operaciones tiene sentido y da como resultado 0?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        'El 0 puede ser dividendo (0 ÷ 6 = 0), ¡pero el 0 nunca puede ser divisor (6 ÷ 0 no tiene sentido)!',
        { mode: 'mc', trap: 'El 0 no puede ser divisor' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Una cinta de ' + len + ' centímetros de largo se dobla por la mitad una vez y luego otra vez (dos veces en total). Al cortarla, ¿cuántos centímetros mide cada trozo?',
        ans + ' centímetros', [(len / 2) + ' centímetros', (len - 2) + ' centímetros', (ans + 2) + ' centímetros'],
        'Al doblarla 1 vez se obtienen 2 trozos, y al doblarla 2 veces se obtienen 2 × 2 = 4 trozos. Cada trozo mide ' + len + ' ÷ 4 = ' + ans + ' centímetros (¡no se divide entre 2!).',
        { mode: 'fill', trap: 'Doblar dos veces produce 4 trozos y no 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Problema con operación) El profesor tiene ' + a + ' manzanas rojas y ' + b + ' manzanas verdes. Reparte todas las manzanas en partes iguales en ' + d + ' platos. ¿Cuántas manzanas hay en cada plato?',
        each + ' manzanas', [tot + ' manzanas', (each + 1) + ' manzanas', (each - 1) + ' manzanas'],
        'Total = ' + a + ' + ' + b + ' = ' + tot + ' manzanas; en cada plato = ' + tot + ' ÷ ' + d + ' = ' + each + ' manzanas.',
        { mode: 'word', trap: 'Problema de dos pasos: primero sumar y luego repartir' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Para pensar) Un listón de madera de ' + tot + ' centímetros se sierra en partes iguales haciendo ' + cuts + ' cortes. ¿Cuántos centímetros mide cada trozo? (Cuidado: al hacer ' + cuts + ' cortes, ¿en cuántos trozos queda dividido?)',
        each + ' centímetros', [Math.round(tot / cuts) + ' centímetros', (each + 1) + ' centímetros', (tot - cuts) + ' centímetros'],
        'Al hacer ' + cuts + ' cortes se obtienen ' + cuts + ' + 1 = ' + segs + ' trozos. Cada trozo mide ' + tot + ' ÷ ' + segs + ' = ' + each + ' centímetros (¡no dividas directamente entre ' + cuts + '!)。',
        { mode: 'word', trap: 'Número de trozos = número de cortes más 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcula: ' + n + ' ÷ ' + d + ' = (escribe el cociente y el resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'En la división con resto «□ ÷ ' + d + ' = 6 … ★», ¿cuál es el mayor valor posible del resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'El resto debe ser menor que el divisor, así que el resto máximo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, '¿Cuál de las siguientes divisiones con resto es INCORRECTA?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'En 31 ÷ 6 = 4 … 7, el resto 7 es mayor que el divisor 6, lo que indica que el cociente es demasiado pequeño (debe ser cociente 5 y resto 1).', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Descompón ' + n + ' canicas se reparten en partes iguales entre ' + d + ' niños. Si cada uno recibe ' + q + ' canicas, ¿cuántas canicas sobran?',
        r + ' puntos', [q + ' puntos', (d - r) + ' puntos', (r + 1) + ' puntos'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', y sobran ' + r + ' puntos.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Hay ' + n + ' naranjas; si se ponen ' + per + ' en cada bolsa, ¿cuántas bolsas completas se pueden llenar como máximo y cuántas naranjas sobran?',
        q + ' bolsas, sobran ' + r + ' manzanas', [r + ' bolsas, sobran ' + q + ' manzanas', (q + 1) + ' bolsas, sobran 0', (q - 1) + ' bolsas, sobran ' + (r + per) + ' manzanas'],
        n + ' ÷ ' + per + ' = ' + q + ' (bolsas) … ' + r + ' (naranjas).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un número dividido entre ' + d + ' y el cociente es ' + q + ', con resto ' + r + '. ¿Cuál es este número?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividendo = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' días, ¿cuántas semanas y cuántos días son?',
        w + ' semanas y ' + r + ' días', [(w + 1) + ' semanas y ' + r + ' días', r + ' semanas y ' + w + ' días', w + ' semanas y ' + (7 - r) + ' días'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, '¿Cuál de los siguientes números, al dividirlo entre ' + d + ' , da «resto 0» (división exacta)?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', es una división exacta sin resto.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'En «□ ÷ ▲ = 5 … ' + r + ' », ¿cuál es el menor valor posible del divisor ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'El divisor debe ser mayor que el resto ' + r + ', por lo tanto el divisor es como mínimo ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Si divides cualquier «número impar» (por ejemplo, ' + odd + ') entre 2, ¿cuál será siempre el resto?',
        '1', ['0', '2', '3'],
        'Al dividir un número par entre 2 el resto es 0; al dividir un número impar entre 2 el resto siempre es 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, '¿Cuál es el mayor número entero que se puede escribir en el recuadro □ para que se cumpla «□ × ' + d + ' ＜ ' + n + ' »?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', mientras que ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', por lo tanto el número máximo es ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Cada pegatina cuesta ' + p + ' euros. Sofía tiene ' + money + ' euros. ¿Cuántas puede comprar como máximo y cuántos euros le sobran?',
        q + ' pegatinas, sobran ' + r + ' €', [(q + 1) + ' pegatinas, sobran 0 euros', r + ' pegatinas, sobran ' + q + ' €', q + ' pegatinas, sobran ' + (p - r) + ' €'],
        money + ' ÷ ' + p + ' = ' + q + ' (pegatinas) … ' + r + ' (euros).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Hay ' + people + ' niños van en taxi al parque. En cada taxi caben como máximo ' + cap + ' personas. ¿Cuántos taxis se necesitan como mínimo?',
        (full + 1) + ' taxis', [full + ' taxis', (full + 2) + ' taxis', r + ' taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxis) … ' + r + ' (personas); las ' + r + ' personas restantes también necesitan 1 taxi más (redondeo por exceso), así que se necesitan como mínimo ' + (full + 1) + ' taxis.',
        { mode: 'fill', trap: 'Redondeo por exceso con resto (mínimo necesario)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Con ' + need + ' flores se hace un ramo. Una floristería tiene ' + tot + ' flores. ¿Cuántos ramos completos puede hacer como máximo?',
        q + ' ramos', [(q + 1) + ' ramos', r + ' ramos', (q - 1) + ' ramos'],
        tot + ' ÷ ' + need + ' = ' + q + ' (ramos) … ' + r + ' (flores); las ' + r + ' flores restantes no alcanzan para 1 ramo (redondeo por defecto), así que como máximo se hacen ' + q + ' ramos.',
        { mode: 'fill', trap: 'Redondeo por defecto con resto (máximo posible)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'El profesor tiene ' + tot + ' caramelos y quiere repartirlos en partes iguales entre ' + d + ' estudiantes sin que sobre ninguno. ¿Cuántos caramelos más debe «comprar» como mínimo?',
        add + ' puntos', [r + ' puntos', d + ' puntos', (add + d) + ' puntos'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; ya hay un resto de ' + r + ' caramelos; si compra ' + d + ' − ' + r + ' = ' + add + ' caramelos más, ¡alcanzará justo para repartir una ronda más!',
        { mode: 'fill', trap: 'Completar el resto (divisor menos resto)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'En una caja hay ' + tot + ' galletas, y se empaquetan de ' + d + ' en cada paquete. ¿Cuántas galletas hay que «quitar» como mínimo para que las restantes llenen exactamente paquetes completos?',
        r + ' galletas', [(d - r) + ' galletas', q + ' galletas', d + ' galletas'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; al quitar el resto sobrante de ' + r + ' galletas, ¡la división es exacta!',
        { mode: 'fill', trap: 'Distinguir entre quitar (resto) y añadir (divisor menos resto)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'En «□ ÷ ' + d + ' = ' + q + ' … ★», ¿cuál es el valor 【máximo】 que puede tener el dividendo □?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Para que el dividendo sea máximo, el resto debe tomar su valor máximo (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'El dividendo máximo requiere el resto máximo d − 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Rojo', 'Amarillo', 'Azul', 'Verde'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Los banderines del salón se colocan repitiendo en orden 4 colores: «rojo, amarillo, azul, verde, rojo, amarillo, azul, verde…». ¿De qué color es el banderín número ' + n + ' ?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'En grupos de 4: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' grupos y sobran ' + r + ' banderines; resto ' + r + ' corresponde al color n.º ' + (r || 4) + ' de cada grupo: ' + ans + '!',
        { mode: 'mc', trap: 'Usar el resto para hallar la posición en problemas periódicos' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Cuenta roja', 'Cuenta amarilla', 'Cuenta azul', 'Cuenta blanca', 'Cuenta verde'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Reto) Una pulsera se ensarta repitiendo grupos de 5 cuentas: «roja, amarilla, azul, blanca, verde». ¿De qué color es la cuenta número ' + n + ' ? (¡Cuidado cuando no hay resto!)',
        'Cuenta verde', ['Cuenta roja', 'Cuenta amarilla', 'Cuenta blanca'],
        n + ' ÷ 5 = ' + (n / 5) + ' grupos exactos sin resto; esto indica que del grupo n.º ' + (n / 5) + ' es la 【última cuenta】: cuenta verde (¡no respondas por error la 1.ª cuenta roja!).',
        { mode: 'mc', trap: 'División exacta en ciclos (resto 0) corresponde al último elemento del grupo' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Problema con planteamiento) En la clase 2A hay ' + boys + ' niños y ' + girls + ' niñas que van a remar; cada bote lleva como máximo ' + cap + ' personas. ¿Cuántos botes necesita alquilar toda la clase como mínimo?',
        boats + ' botes', [Math.floor(tot / cap) + ' botes', (boats + 1) + ' botes', (tot % cap) + ' botes'],
        'Total de personas = ' + boys + ' + ' + girls + ' = ' + tot + ' personas; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (botes)… ' + (tot % cap) + ' (personas); redondeando hacia arriba se necesitan al menos ' + boats + ' botes.',
        { mode: 'word', trap: 'Sumar primero el total de personas y redondear hacia arriba para alquilar botes' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P2 Topics 07–12（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 07: MATH-P2-07-NUM4D   四位數的認識（1000 至 9999 的位值與零的讀寫）
   - 08: MATH-P2-08-METER   長度與距離（二）：米（m）與厘米（cm）換算
   - 09: MATH-P2-09-TIME3   時間（三）：時分秒與跨小時經過時間
   - 10: MATH-P2-10-AMPM    時間（四）：上午（a.m.）、下午（p.m.）與一天 24 小時
   - 11: MATH-P2-11-NOTES   香港貨幣（二）：紙幣認識、小數價錢牌與找贖
   - 12: MATH-P2-12-WEIGHT  重量：天平比較與克（g）、公斤（kg）讀磅
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Observa las cuentas en el ábaco de la figura y escribe el número de cuatro cifras que representa:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Unidades de millar ' + d[0] + ', centenas ' + d[1] + ', decenas ' + d[2] + ', unidades ' + d[3] + ', se escribe ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['mil', 'centena', 'D', 'U']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'tres mil cuarenta y cinco', 'tres mil cuatro cinco', 'tres mil cero cuarenta y cinco', 'trescientos cuarenta y cinco'],
        ['5 208', 'cinco mil doscientos ocho', 'cinco mil dos ocho', 'cinco mil cero doscientos ocho', 'cinco mil doscientos ochenta'],
        ['7 060', 'siete mil sesenta', 'siete mil seis cero', 'siete mil seis', 'siete mil seiscientos']
      ]);
      return H.mkQ(1, 'Escribe el número de cuatro cifras « ' + pack[0] + ' » con palabras (en letras):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Los ceros intermedios indican posiciones vacías y los ceros finales no se pronuncian; se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'cuatro mil seis', 'cuatro mil cero seis', 'cuatro mil sesenta', 'cuatro mil seiscientos'],
        ['6 009', 'seis mil nueve', 'seis mil cero nueve', 'seis mil noventa', 'seiscientos nueve'],
        ['8 003', 'ocho mil tres', 'ocho mil cero tres', 'ocho mil treinta', 'ocho mil trescientos']
      ]);
      return H.mkQ(1, 'Escribe el número de cuatro cifras « ' + pack[0] + ' » con palabras (en letras):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Dos ceros seguidos en el medio indican posiciones vacías y no se leen por separado; se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['dos mil cincuenta', '2 050', '2 500', '2 005', '250'],
        ['cinco mil trescientos cuatro', '5 304', '5 340', '5 034', '534'],
        ['nueve mil ocho', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » en cifras:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Alineando las cuatro posiciones (millares, centenas, decenas, unidades) y completando con 0, se obtiene ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + a + ' » ¿qué posición ocupa?',
        'Unidades de millar', ['Centenas', 'Decenas', 'Decenas de millar'],
        'La 4.ª cifra desde la derecha son las unidades de millar; ' + a + ' representa ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + b + ' » ¿qué valor representa?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' está en las centenas y representa ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Calcula: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'No hay cifra en las centenas, así que se completa con 0; en total da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Compara « ' + a + ' » y « ' + b + ' », ¿cuál es mayor?',
        String(b), [String(a), 'Son iguales', 'No se pueden comparar'],
        'Las unidades de millar son iguales; en las centenas 9 ＞ 8, por lo tanto ' + b + ' es mayor.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Cuenta hacia adelante siguiendo la regla: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □, ¿qué número debe ir en □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Suma 500 cada vez: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, '¿Cuántos « ' + unit + ' » juntos equivalen exactamente a 1 000?',
        cnt + ' manzanas', [(cnt * 2) + ' manzanas', (cnt + 1) + ' manzanas', (cnt === 10 ? 100 : 10) + ' manzanas'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '¿Cuánto mayor es «el menor número de cuatro cifras» que «el mayor número de tres cifras»?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'está formado por ' + th + ' millares y ' + t + ' decenas: ¿qué número forman?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (se completa con 0 en centenas y unidades).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, '¿Cuál de los siguientes números de cuatro cifras 【no requiere leer ningún «cero»】 al expresarlo en palabras (no tiene ceros intermedios)?',
        '3 400', ['3 040', '3 404', '3 004'],
        'En 3 400, los dos 0 están al final y no se leen («tres mil cuatrocientos»); ¡los otros tres números tienen 0 intermedio!',
        { mode: 'mc', trap: 'Ceros finales no se leen; ceros intermedios sí' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Usando cada una de las tarjetas «0, 3, 6, 8» una vez, forma 【el menor número de cuatro cifras】. ¿Cuál es la respuesta?',
        '3 068', ['0 368', '3 608', '3 680'],
        'No se puede poner 0 en los millares: se coloca primero la menor cifra distinta de cero (3), luego 0 en las centenas y el resto de menor a mayor: ¡3 068!',
        { mode: 'fill', trap: 'Al formar el menor número de 4 cifras, el millar no puede ser 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Usando cada tarjeta «1, 4, 7, 9» una vez, forma 【el mayor número par de cuatro cifras】. ¿Cuál es la respuesta?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Un número par debe terminar en la cifra par 4 en las unidades; las demás (9, 7, 1) se colocan de mayor a menor: 9 714 (¡9 741 es impar!).',
        { mode: 'fill', trap: 'El mayor número par exige fijar las unidades como cifra par' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Empezando desde « ' + start + ' », si cuentas hacia atrás restando 1 cuatro veces, ¿a qué número llegarás?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Contar hacia atrás cruzando el millar con llevadas sucesivas' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Ordena «4 080, 4 008, 4 800, 4 088» de 【menor a mayor】 (solo puntúa si todo es correcto):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Compara primero las centenas y luego las decenas y unidades: 4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800.',
        { mode: 'mc', trap: 'Ordenar números de cuatro cifras con varios ceros' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Respecto a "' + num + ' », ¿cuántos «100» contiene 【en total】?',
        h + ' manzanas', [(h % 10) + ' manzanas', Math.floor(h / 10) + ' manzanas', (h * 10) + ' manzanas'],
        'Cada 1 000 tiene 10 grupos de 100, por lo tanto ' + num + ' contiene en total ' + h + ' grupos de 100 (¡no mires solo la cifra de las centenas!).',
        { mode: 'fill', trap: 'Mirar solo las centenas y olvidar las centenas dentro de los millares' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Reto) En un ábaco de cuatro varillas (millares, centenas, decenas, unidades), colocando todas las 【5 cuentas】, ¿cuáles son respectivamente el «mayor número de cuatro cifras» y el «menor número de cuatro cifras» que se pueden representar?',
        'Máximo 5 000, mínimo 1 004', ['Máximo 5 000, mínimo 1 040', 'Máximo 5 555, mínimo 1 004', 'Máximo 4 100, mínimo 1 004'],
        'Poniendo todas en los millares se obtiene el máximo 5 000; dejando 1 en los millares y las 4 restantes en las unidades se obtiene el mínimo 1 004!',
        { mode: 'mc', trap: 'Formar el mayor y menor número de 4 cifras con un número fijo de cuentas' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Reto) Usando cada tarjeta «1, 5, 8, 9» una vez, forma el número de cuatro cifras 【más cercano a 6 000】. ¿Cuál es la respuesta?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 solo se diferencia de 6 000 en 19; ¡es el más cercano a 6 000 de todas las combinaciones!',
        { mode: 'mc', trap: 'Para acercarse más a 6000, usar 59XX haciéndolo lo mayor posible' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' metros (m), ¿cuántos centímetros (cm) son?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 metro = 100 centímetros, por lo tanto ' + m + ' metros = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' centímetros, ¿cuántos metros son?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Cada 100 centímetros equivalen a 1 metro, por lo tanto ' + (m * 100) + ' centímetros = ' + m + ' metros.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' metros ' + cm + ' centímetros», ¿cuántos centímetros son?',
        tot + ' centímetros', [(m * 10 + cm) + ' centímetros', (m + cm) + ' centímetros', (tot + 10) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' centímetros, más ' + cm + ' centímetros = ' + tot + ' centímetros.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' centímetros, ¿cuántos metros y cuántos centímetros son?',
        m + ' metros ' + cm + ' centímetros', [cm + ' metros ' + m + ' centímetros', (m * 10) + ' metros ' + cm + ' centímetros', (m + 1) + ' metros ' + cm + ' centímetros'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' metros ' + cm + ' centímetros.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['La longitud de un lápiz (aprox. 16 unidades)', 'Centímetros (cm)', 'Metros (m)', 'Gramos (g)', 'Litros (L)'],
        ['La longitud de la pizarra del aula (aprox. 4 unidades)', 'Metros (m)', 'Centímetros (cm)', 'Kilogramos (kg)', 'Mililitros (mL)'],
        ['La altura de un autobús de dos pisos (aprox. 4 unidades)', 'Metros (m)', 'Centímetros (cm)', 'Gramos (g)', 'Minutos'],
        ['El ancho de un libro de cuentos (aprox. 18 unidades)', 'Centímetros (cm)', 'Metros (m)', 'Kilogramos (kg)', 'horas']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ¿qué unidad de longitud es la más adecuada para completar el paréntesis?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Los objetos más cortos se miden en centímetros (cm); la pizarra, el autobús, el asta de la bandera y la piscina se miden en metros (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '¿A cuántos centímetros equivale «medio metro»?',
        '50 centímetros', ['5 centímetros', '500 centímetros', '10 centímetros'],
        '1 metro = 100 centímetros; medio metro = 100 ÷ 2 = 50 centímetros.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'La cuerda roja mide ' + a + ' cm y la cuerda azul mide ' + b + ' cm. ¿Cuántos metros y cuántos centímetros miden las dos cuerdas juntas?',
        '1 m ' + (tot - 100) + ' centímetros', ['1 m ' + tot + ' centímetros', '2 m ' + (tot - 100) + ' centímetros', (tot - 100) + ' centímetros'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' centímetros.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'De una cinta de 1 metro de largo se cortan ' + cut + ' centímetros. ¿Cuántos centímetros quedan?',
        rem + ' centímetros', [(cut - 1) + ' centímetros', (rem + 10) + ' centímetros', (100 + cut) + ' centímetros'],
        '1 metro = 100 centímetros; 100 - ' + cut + ' = ' + rem + ' centímetros.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' mide 1 m 35 cm y ' + p[1] + ' mide 128 centímetros. ¿Quién mide más? ¿Cuántos centímetros más?',
        p[0] + ' mide más, por ' + diff + ' centímetros', [p[1] + ' mide más, por ' + diff + ' centímetros', p[0] + ' mide más, por 17 centímetros', 'Los dos miden lo mismo'],
        '1 m 35 cm = 135 cm > 128 cm; la diferencia es 135 - 128 = ' + diff + ' centímetros.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Para medir la longitud de la pista del patio del colegio, ¿qué instrumento de medida resulta más práctico?',
        'Rueda de medición (o cinta métrica larga)', ['Regla corta de 15 cm', 'Escuadra', 'Báscula'],
        'Las distancias largas se miden mejor con una rueda de medición o una cinta métrica larga.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'La cuerda A mide ' + a + ' cm y la cuerda B mide ' + b + ' cm. ¿Cuántos cm debe medir una cuerda C para que las tres juntas midan exactamente 2 metros?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 metros = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Cada paso de Mateo mide 50 centímetros. ¿Cuántos pasos debe dar para recorrer exactamente ' + m + ' metros?',
        steps + ' pasos', [m + ' pasos', (steps * 2) + ' pasos', (steps + 1) + ' pasos'],
        m + ' metros = ' + (m * 100) + ' centímetros; ' + (m * 100) + ' ÷ 50 = ' + steps + ' pasos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' metros ' + cm + ' centímetros» equivale a cuántos centímetros? (¡Cuidado: hay que poner un 0 en las decenas!)',
        tot + ' centímetros', [(m * 10 + cm) + ' centímetros', (m * 100 + cm * 10) + ' centímetros', (m + cm) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' centímetros, más ' + cm + ' centímetros = ' + tot + ' centímetros (¡no ' + (m * 10 + cm) + ' ni ' + (m * 100 + cm * 10) + ' centímetros!).',
        { mode: 'fill', trap: 'Olvidar poner el 0 en las decenas al pasar de metros a centímetros' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Compara « ' + m + ' metros ' + cm + ' centímetros» y « ' + v2 + ' centímetros», ¿cuál es más largo?',
        v2 + ' centímetros es más largo', ['Ambos miden lo mismo', m + ' metros ' + cm + ' centímetros es más largo', 'No se pueden comparar'],
        m + ' metros ' + cm + ' centímetros = ' + v1 + ' centímetros < ' + v2 + ' centímetros!',
        { mode: 'mc', trap: 'Confundir X m Y cm con XY0 cm' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Ordena «2 m 5 cm, 250 cm, 198 cm, 3 m» de [menor a mayor] (solo puntúa si todo está correcto):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Todo en centímetros: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Ordenación combinada de metros y centímetros' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Una tela mide ' + m + ' metros y se cortan ' + cut + ' centímetros para hacer manualidades. ¿Cuántos «centímetros» quedan?',
        rem + ' centímetros', [(cut - m) + ' centímetros', (rem + 100) + ' centímetros', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' centímetros'],
        m + ' metros = ' + (m * 100) + ' centímetros; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' centímetros.',
        { mode: 'fill', trap: 'Restar metros y centímetros directamente sin convertir las unidades' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Alto ' + a + ' centímetros; comparado con ' + p[1] + ', es «más bajo» por ' + diff + ' centímetros. ' + p[1] + ', ¿cuántos centímetros mide?',
        b + ' centímetros', [(a - diff) + ' centímetros', (b + 10) + ' centímetros', (a + 100) + ' centímetros'],
        p[0] + ' mide menos, es decir, ' + p[1] + ' mide más, así que se suma: ' + a + ' + ' + diff + ' = ' + b + ' centímetros!',
        { mode: 'fill', trap: 'Comparación inversa: al ver «más bajo», hay que sumar' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Tras doblar una cuerda por la mitad en dos partes iguales, su longitud mide ' + half + ' centímetros. ¿Cuántos metros y cuántos centímetros medía originalmente la cuerda?',
        '1 m ' + (full - 100) + ' centímetros', [half + ' centímetros', '2 m ' + (full - 100) + ' centímetros', '1 m ' + half + ' centímetros'],
        'Longitud original = ' + half + ' + ' + half + ' = ' + full + ' centímetros = 1 m ' + (full - 100) + ' centímetros.',
        { mode: 'mc', trap: 'Hallar la longitud original tras doblar por la mitad y convertirla a metros y centímetros' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Problema con planteamiento) Hugo saltó 1 m 28 cm en el primer salto y 1 m 35 cm en el segundo. ¿Cuántos centímetros le faltan entre los dos saltos para llegar a 3 metros?',
        rem + ' centímetros', [tot + ' centímetros', (rem + 100) + ' centímetros', (300 - j1) + ' centímetros'],
        'Suma de los dos saltos = 128 + 135 = 263 cm; para llegar a 300 cm faltan 300 - 263 = ' + rem + ' centímetros.',
        { mode: 'word', trap: 'Convertir medidas complejas a centímetros antes de restar sucesivamente' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Problema con planteamiento) Se atan juntas una caña de bambú de 1 m 20 cm y otra de 1 m 10 cm, con una parte superpuesta de 15 cm en el centro. ¿Cuál es la longitud total en centímetros de la caña resultante?',
        ans + ' centímetros', [(a + b) + ' centímetros', (a + b + ov) + ' centímetros', (a + b - 2 * ov) + ' centímetros'],
        '120 + 110 − 15 = ' + ans + ' centímetros (¡la parte superpuesta solo se resta una vez!).',
        { mode: 'word', trap: 'Al unir con superposición, restar una vez la longitud superpuesta' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Observa el reloj de la imagen. ¿Qué hora es?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m / 5) + ' min', Math.round(m / 5) + ' h ' + (h * 5) + ' min'],
        'La aguja corta (horaria) acaba de pasar el ' + h + ', y la aguja larga (minutero) señala el número ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' min); la hora es ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Observa el reloj de la imagen. ¿Qué hora marca?',
        h + ' h 30 min', [h + ' h 6 min', (h + 1) + ' h 30 min', '6 h ' + (h * 5) + ' min'],
        'La aguja horaria está entre ' + h + ' y ' + (h === 12 ? 1 : h + 1) + ' (justo en el centro), y el minutero señala el 6, así que marca ' + h + ' h 30 min (' + h + ' y media).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' horas, ¿a cuántos minutos equivalen?',
        (hrs * 60) + ' minutos', [(hrs * 100) + ' minutos', (hrs * 30) + ' minutos', (hrs + 60) + ' minutos'],
        '1 hora = 60 minutos, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minutos.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '«1 hora y ' + m + ' minutos», ¿a cuántos minutos equivale?',
        tot + ' minutos', [(100 + m) + ' minutos', (m + 1) + ' minutos', (tot + 10) + ' minutos'],
        '60 + ' + m + ' = ' + tot + ' minutos.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' minutos, ¿a cuántas horas y cuántos minutos equivalen?',
        '1 hora y ' + m + ' minutos', ['1 hora y ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minutos', '2 horas y ' + m + ' minutos', '1 hora y ' + (60 - m) + ' minutos'],
        tot + ' − 60 = ' + m + ', así que son 1 hora y ' + m + ' minutos.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'El minutero gira en sentido horario desde el número 12 hasta el número ' + g + '. ¿Cuántos minutos han pasado en total?',
        (g * 5) + ' minutos', [g + ' minutos', (g * 10) + ' minutos', (g * 60) + ' minutos'],
        'Cada división grande que avanza el minutero son 5 minutos; al avanzar ' + g + ' divisiones grandes = ' + g + ' × 5 = ' + (g * 5) + ' minutos.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'En la clase de Lengua, el reloj marca ' + h + ' h ' + m1 + ' min al empezar y ' + h + ' h ' + m2 + ' min al terminar. ¿Cuántos minutos dura esta clase?',
        (m2 - m1) + ' minutos', [(m2 + m1) + ' minutos', m2 + ' minutos', (m2 - m1 + 10) + ' minutos'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minutos.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Son las ' + h + ' h ' + m + ' min. ¿Qué hora será 1 hora después?',
        (h + 1) + ' h ' + m + ' min', [h + ' h ' + (m + 1) + ' min', (h + 2) + ' h ' + m + ' min', (h + 1) + ' h ' + (m + 10) + ' min'],
        'Al pasar 1 hora, la aguja horaria avanza 1 número y los minutos no cambian: ' + (h + 1) + ' h ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '¿A cuántos minutos equivalen «media hora» y «una hora», respectivamente?',
        '30 minutos y 60 minutos', ['50 minutos y 100 minutos', '15 minutos y 30 minutos', '20 minutos y 60 minutos'],
        '1 hora = 60 minutos; media hora = 30 minutos.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Los dibujos animados empiezan cuando el reloj marca ' + h + ' h ' + m1 + ' min y duran ' + dur + ' minutos. ¿A qué hora terminan?',
        h + ' h ' + (m1 + dur) + ' min', [(h + 1) + ' h ' + (m1 + dur) + ' min', h + ' h ' + dur + ' min', h + ' h ' + (m1 + dur - 10) + ' min'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' min, así que la hora es ' + h + ' h ' + (m1 + dur) + ' min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Cuando el minutero da «1 vuelta completa» en sentido horario en el reloj, ¿cuántas divisiones grandes avanza la aguja horaria?',
        '1 división grande (1 hora)', ['5 divisiones grandes', '12 divisiones grandes', '60 divisiones grandes'],
        '1 vuelta del minutero = 60 minutos = 1 hora; la aguja horaria avanza exactamente 1 división grande.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Observa el reloj de la imagen. ¿Cuál de las siguientes horas es la más exacta?',
        h + ' h ' + m + ' min', [(h + 1) + ' h ' + m + ' min', h + ' h ' + (m + 5) + ' min', h + ' h ' + (m - 5) + ' min'],
        'La aguja horaria acaba de pasar el ' + h + ', y el minutero pasa de los ' + (Math.floor(m / 5) * 5) + ' min por ' + (m % 5) + ' divisiones pequeñas más, es decir, ' + h + ' h ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Observa el reloj de la imagen. ¿Qué hora marca? (Trampa muy frecuente: cuidado, la aguja corta todavía no ha llegado al ' + (h + 1) + '!)',
        h + ' h 55 min', [(h + 1) + ' h 55 min', (h + 1) + ' h 11 min', h + ' h 11 min'],
        'El minutero señala el 11 (55 min) y está casi en la hora en punto; aunque la aguja corta está muy cerca del ' + (h + 1) + ' , todavía no ha pasado el ' + (h + 1) + ', así que sigue marcando ' + h + ' h 55 min!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'A los 55 minutos la aguja horaria está cerca del número siguiente y es fácil leer 1 hora de más' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'La hora del cuento va de ' + h + ' h 40 min a ' + (h + 1) + ' h 15 min. ¿Cuántos minutos dura en total? (¡Pasa por la hora en punto!)',
        '35 minutos', ['25 minutos', '55 minutos', '75 minutos'],
        'Calcular por tramos pasando por la hora en punto: ' + h + ':40 → ' + (h + 1) + ':00 son 20 minutos; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 son 15 minutos; en total, 20 + 15 = 35 minutos.',
        { mode: 'fill', trap: 'Cuando el tiempo transcurrido cruza una hora en punto, no se pueden restar los minutos directamente' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'En la clase de arte, el reloj marca ' + h + ' :45 y la clase dura 35 minutos, ¿a qué hora terminará?',
        (h + 1) + ' :20', [h + ' :80', (h + 1) + ' :10', (h + 1) + ' :35'],
        '45 + 35 = 80 min = 1 h 20 min; al pasar 60 min a 1 hora, obtenemos ' + (h + 1) + ' :20!',
        { mode: 'mc', trap: '60 minutos forman 1 hora (no 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'El autobús llega a su destino a las ' + h + ' :10 después de un trayecto de 30 minutos. ¿A qué hora salió el autobús?',
        (h - 1) + ' :40', [h + ' :40', (h - 1) + ' :20', (h - 1) + ' :80'],
        'Como a 10 min no se le pueden restar 30 min, tomamos 1 hora = 60 min: ' + (h - 1) + ' h 70 min − 30 min = ' + (h - 1) + ' h 40 min!',
        { mode: 'mc', trap: 'Calcular la hora de inicio hacia atrás tomando prestados 60 min al cruzar la hora en punto' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'El reloj de pared de la imagen va [10 minutos adelantado] respecto a la hora correcta. ¿Qué hora es en realidad?',
        h + ' :15', [h + ' :35', (h - 1) + ' :15', h + ' :25'],
        'El reloj marca las ' + h + ' :25. Como el reloj va «adelantado» 10 minutos, debemos restar 10 minutos para hallar la hora correcta: ' + h + ' :15 (¡cuidado de no sumar!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Si el reloj está adelantado, hay que restar para hallar la hora correcta' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' repasó durante 1 hora y 10 minutos, y ' + p[1] + ' repasó durante 75 minutos. ¿Quién repasó más tiempo? ¿Cuántos minutos más?',
        p[1] + ' repasó más tiempo, 5 minutos más', [p[0] + ' repasó más tiempo, 35 minutos más', p[1] + ' repasó más tiempo, 65 minutos más', 'Los dos repasaron el mismo tiempo'],
        '1 hora y 10 min = 60 + 10 = 70 minutos < 75 minutos, así que ' + p[1] + ' repasó 75 − 70 = 5 minutos más.',
        { mode: 'mc', trap: 'Confundir 1 hora y 10 minutos con 110 minutos' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Problema) La primera clase empieza a las 8:30 de la mañana (35 minutos), luego hay un recreo de 15 minutos y después la segunda clase (35 minutos). ¿A qué hora termina la segunda clase?',
        '9:55', ['9:40', '10:05', '9:15'],
        'Duración total = 35 + 15 + 35 = 85 minutos = 1 hora y 25 minutos; 8:30 + 1 hora y 25 minutos = ¡9:55!',
        { mode: 'word', trap: 'Sumar tres intervalos de tiempo y convertir minutos en horas' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Problema) Una visita al museo de ciencias comienza a las 8:45 a.m. y termina a las 11:20 a.m. ¿Cuántas horas y minutos duró la visita?',
        '2 horas y 35 minutos', ['3 horas y 25 minutos', '2 horas y 25 minutos', '3 horas y 35 minutos'],
        '8:45 → 10:45 son 2 horas; 10:45 → 11:20 son 35 minutos; ¡en total son 2 horas y 35 minutos!',
        { mode: 'word', trap: 'Duración de más de dos horas con resta de minutos con llevada' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '¿Qué parte del día representan las abreviaturas «a.m.» y «p.m.» respectivamente?',
        'a.m. representa la mañana y p.m. representa la tarde/noche',
        ['a.m. representa la tarde/noche y p.m. representa la mañana', 'Ambas representan la mañana', 'a.m. representa la noche y p.m. representa el mediodía'],
        'Para la mañana (desde las 12:00 de la medianoche hasta antes del mediodía) se usa a.m.; para la tarde y la noche (desde las 12:00 del mediodía hasta antes de la medianoche) se usa p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Mateo desayuna cada día a las 7:30 de la mañana antes de ir al colegio. ¿Cómo debe escribirse esta hora?',
        '7:30 a.m. (7:30 de la mañana)', ['7:30 p.m. (7:30 de la tarde)', '19:30 a.m.', '7:30 de la tarde'],
        'Por la mañana corresponde a a.m.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Una familia cena a las 7:00 de la noche. ¿Cómo se escribe en el formato de 12 horas?',
        '7:00 p.m. (7:00 de la noche)', ['7:00 a.m. (7:00 de la mañana)', '7:00 de la mañana', '7:00 noon'],
        'Desde después de las 12:00 del mediodía hasta antes de la medianoche corresponde a p.m.; las 7:00 de la noche se escribe 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, '¿Cuántas horas tiene un día en total? ¿Cuántas vueltas da la aguja horaria en la esfera del reloj?',
        '24 horas, da 2 vueltas', ['12 horas, da 1 vuelta', '24 horas, da 1 vuelta', '60 horas, da 2 vueltas'],
        '12 horas (a.m.) + 12 horas (p.m.) = 24 horas; la aguja horaria da 2 vueltas completas.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' días: ¿cuántas horas son en total?',
        (d * 24) + ' horas', [(d * 12) + ' horas', (d * 60) + ' horas', (d + 24) + ' horas'],
        '1 día = 24 horas, así que ' + d + ' días = ' + d + ' × 24 = ' + (d * 24) + ' horas.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'En un mismo día, ¿cuál de las siguientes horas es la más «temprana»?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'La mañana (a.m.) es anterior a la tarde/noche (p.m.), por lo que las 8:15 a.m. es la hora más temprana.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'En un mismo día, ¿cuál de las siguientes horas es la más «tardía»?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Las 10:20 p.m. es la hora más cercana a la medianoche, por lo que es la más tardía.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Después de clase, Sofía mira el reloj de pared de la imagen para empezar a hacer los deberes. ¿Cómo se debe escribir esta hora?',
        '3:45 p.m. (3:45 de la tarde)', ['3:45 a.m. (3:45 de la madrugada)', '4:45 p.m.', '3:09 p.m.'],
        'La salida del colegio es por la tarde (p.m.) y el reloj marca las 3:45, es decir, 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'La biblioteca abre a las ' + h + ' :00 de la mañana. ' + add + ' horas después, ¿qué hora es?',
        'Por la mañana: ' + (h + add) + ' :00', ['Por la tarde: ' + (h + add) + ' :00', 'Por la mañana: ' + (h + add + 1) + ' :00', 'Por la mañana: ' + (h - add) + ' :00'],
        h + ' + ' + add + ' = ' + (h + add) + ', todavía no han pasado las 12:00 del mediodía, así que son las ' + (h + add) + ' :00.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'Por la tarde: ' + h + ' :00 en punto empieza el entrenamiento de natación; ' + add + ' horas después, ¿qué hora es?',
        'Por la tarde: ' + (h + add) + ' en punto', ['Por la mañana: ' + (h + add) + ' en punto', 'Por la tarde: ' + (h + add + 1) + ' en punto', 'Por la tarde: ' + (h + 1) + ' en punto'],
        'Por la tarde: ' + (h + add) + ' en punto.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '¿A cuántas horas equivale «medio día»?',
        '12 horas', ['6 horas', '24 horas', '30 horas'],
        '1 día = 24 horas; medio día = 24 ÷ 2 = 12 horas.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, '¿Qué hora es en el instante en que comienza el día?',
        '12:00 de la noche (medianoche)', ['12:00 del mediodía', '6:00 de la mañana (amanecer)', '6:00 de la tarde (atardecer)'],
        'Cada día comienza a las 12:00 de la medianoche y termina a las 12:00 de la medianoche siguiente (24 horas en total).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Al mediodía, a la hora de comer, el reloj marca las 12:30. ¿Debe escribirse con «a.m.» o con «p.m.»?',
        '12:30 p.m. (12:30 del mediodía/tarde)', ['12:30 a.m. (12:30 de la madrugada)', 'No es ni a.m. ni p.m.', '1:30 de la tarde'],
        '¡En cuanto pasan las 12:00 del mediodía ya es p.m.! Las 12:30 del mediodía se escriben 12:30 p.m.; ¡las 12:30 a.m. son de madrugada!',
        { mode: 'mc', trap: 'Escribir por error a.m. para las 12:30 del mediodía' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'En plena noche, cuando todos duermen, han pasado 15 minutos desde la medianoche (12:15). ¿Debe escribirse «a.m.» o «p.m.»?',
        '12:15 a.m. (12:15 de la madrugada)', ['12:15 p.m. (12:15 del mediodía)', '1:15 p.m.', '12:15 noon'],
        'Las 12:00 de la medianoche marcan el inicio del nuevo día, así que 15 minutos después de medianoche son las 12:15 a.m. (12:15 de la madrugada).',
        { mode: 'mc', trap: 'Escribir por error p.m. para las 12:15 de la madrugada' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Ahora son las ' + h + ' :00 a.m. Dentro de ' + add + ' horas, ¿qué hora será? (¡Atención al paso por el mediodía!)',
        'Por la tarde: ' + end + ' en punto', ['Por la mañana: ' + end + ' en punto', 'Por la tarde: ' + (h + add) + ' en punto', 'Por la mañana: ' + (h + add) + ' en punto'],
        'Desde las ' + h + ' :00 a.m. hasta las 12:00 del mediodía pasan ' + (12 - h) + ' horas; quedan ' + end + ' horas ya por la tarde (p.m.), así que serán las ' + end + ' en punto!',
        { mode: 'mc', trap: 'Olvidar cambiar de a.m. a p.m. al pasar el mediodía' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Una tienda abre desde las ' + h1 + ' :00 a.m. hasta las ' + h2 + ' :00 p.m. ¿Cuántas horas está abierta en total?',
        diff + ' horas', [Math.abs(h1 - h2) + ' horas', (diff + 1) + ' horas', (diff - 1) + ' horas'],
        'Por la mañana: ' + h1 + ' :00 a.m. hasta las 12:00 del mediodía hay ' + (12 - h1) + ' horas, y desde las 12:00 del mediodía hasta las ' + h2 + ' :00 hay ' + h2 + ' horas; en total son ' + diff + ' horas (no se puede hacer ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'No restar directamente las dos horas al calcular una duración que pasa por el mediodía' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Ordena las cuatro horas del mismo día «12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.» de la más temprana a la más tardía (deben estar todas bien para puntuar):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '¡Las 12:30 a.m. de la madrugada es la más temprana! Luego vienen las 9:00 a.m., las 12:30 p.m. del mediodía y, por último, las 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. es la hora más temprana del día' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Si desde las « ' + h + ' :00 a.m.» pasan exactamente 12 horas, ¿qué hora será?',
        'Por la tarde: ' + h + ' en punto', ['Por la mañana: ' + h + ' en punto', 'La madrugada del día siguiente, ' + h + ' en punto', '12:00 p.m. (mediodía)'],
        'Al pasar 12 horas cambia de a.m. a la misma hora en p.m.: ' + h + ' en punto!',
        { mode: 'mc', trap: 'Al pasar 12 horas el número de la hora no cambia, pero se intercambian a.m. y p.m.' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Problema) Lucía se acuesta por la noche a las ' + bed + ' :00 (' + bed + ':00 p.m.) y se levanta a la mañana siguiente a las ' + wake + ' :00 (' + wake + ':00 a.m.). ¿Cuántas horas durmió en total?',
        hrs + ' horas', [Math.abs(bed - wake) + ' horas', (hrs + 2) + ' horas', (hrs - 1) + ' horas'],
        'Por la noche, de las ' + bed + ' :00 a las 12:00 de la medianoche hay ' + (12 - bed) + ' horas, y de la medianoche a las ' + wake + ' :00 hay ' + wake + ' horas; en total son ' + hrs + ' horas!',
        { mode: 'word', trap: 'Sumar por tramos las horas de sueño al cruzar la medianoche' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Problema) Una exposición está abierta desde las 10:30 a.m. hasta las 2:00 p.m. ¿Cuántas horas y minutos permanece abierta en total?',
        '3 horas y 30 minutos', ['4 horas y 30 minutos', '8 horas y 30 minutos', '2 horas y 30 minutos'],
        '10:30 a.m. → 12:00 del mediodía = 1 hora y 30 minutos; más 12:00 → 2:00 p.m. = 2 horas; ¡en total 3 horas y 30 minutos!',
        { mode: 'word', trap: 'Tiempo total de apertura pasando el mediodía con media hora' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, '¿Cuál de los siguientes es un valor de «billete» de curso legal en circulación en Hong Kong?',
        '50 dólares', ['5 dólares', '2 dólares', '30 dólares'],
        'Los valores de los billetes de Hong Kong son 10, 20, 50, 100, 500 y 1000 dólares; 5 dólares y 2 dólares son monedas, y no existe un billete de 30 dólares.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 billete de ' + pack[0] + ' dólares, ¿por cuántos billetes de ' + pack[1] + ' dólares se puede cambiar exactamente?',
        pack[2] + ' pegatinas', [(pack[2] * 2) + ' pegatinas', (pack[2] + 1) + ' pegatinas', (pack[2] - 1 || 10) + ' pegatinas'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' pegatinas.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Dentro del sobre rojo hay ' + n100 + ' billetes de 100 dólares, ' + n50 + ' billetes de 50 dólares y ' + n20 + ' billetes de 20 dólares, ¿cuántos dólares hay en total?',
        tot + ' €', [(tot + 20) + ' €', (tot - 50) + ' €', (n100 + n50 + n20) + ' €'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'La etiqueta de precio del estante de juguetes dice «$' + d + '.' + c + ' 0», ¿cuántos dólares y cuántos décimos representa?',
        d + ' dólar(es) y ' + c + ' décimos', [d + ' dólar(es) y ' + (c * 10) + ' décimos', c + ' dólar(es) y ' + d + ' décimos', (d + c) + ' €'],
        'Antes del punto decimal están los dólares (' + d + ' dólares), y el primer dígito después del punto decimal son los décimos (' + c + ' décimos).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Una caja de lápices de colores cuesta « ' + d + ' dólar(es) y ' + c + ' décimos», ¿cómo debe escribirse en la etiqueta de precio?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dólar(es) y ' + c + ' décimos escrito en una etiqueta de precio es $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Al comprar un estuche que cuesta ' + price + ' dólares y pagar con 1 billete de 100 dólares, ¿cuántos dólares deben devolverte?',
        change + ' €', [(change + 10) + ' €', (change - 10) + ' €', price + ' €'],
        '100 − ' + price + ' = ' + change + ' $.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Un libro cuesta ' + p1 + ' dólares y una caja de rompecabezas cuesta ' + p2 + ' dólares, ¿cuántos dólares hay que pagar en total por estos dos artículos?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Sofía compró por $' + price.toFixed(2) + ' una caja de sushi y pagó con 1 billete de 50 dólares, ¿cuántos dólares deben devolverle?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'A 50 dólares primero se le restan ' + d + ' dólares y quedan ' + (50 - d) + ' dólares, luego se le restan 5 décimos y se obtiene $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'En la cartera hay 1 billete de 50 dólares, ' + n10 + ' monedas de 10 dólares y ' + n5 + ' monedas de 5 dólares, ¿cuántos dólares hay en total?',
        tot + ' €', [(tot + 5) + ' €', (tot - 10) + ' €', (50 + n10 + n5) + ' €'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'De los billetes actualmente en circulación en Hong Kong, ¿cuál es el de 【mayor】 valor?',
        '1 000 dólares', ['500 dólares', '100 dólares', '2 000 dólares'],
        'El billete de mayor valor de Hong Kong es el de 1 000 dólares (conocido popularmente como «buey dorado»).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Un pan cuesta $' + d1 + '.30 y la leche cuesta $' + d2 + '.50, ¿cuántos dólares cuestan en total?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Sumando los dólares se obtienen ' + (d1 + d2) + ' dólares, 3 décimos más 5 décimos son 8 décimos, en total $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, '¿Cuál de los siguientes productos tiene el precio más «barato»?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Primero compara los dólares (19 < 20), luego compara los décimos (8 décimos < 9 décimos), por lo tanto $19.80 es el más barato.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Al comparar los dos precios «$' + d + '.50» y «$' + d + '.05», ¿cuál de las siguientes afirmaciones es «correcta»?',
        '$' + d + '.50 son ' + d + ' dólares y 5 décimos, y es más caro que $' + d + '.05(' + d + ' dólares y 5 centavos)',
        ['Ambos precios son igual de caros, los dos son ' + d + ' dólares y 5 décimos', '$' + d + '.05 es más caro', '$' + d + '.50 son ' + d + ' dólares y 5 centavos'],
        'El 1.er dígito después del punto decimal son los décimos (50 centavos = 5 décimos), el 2.º dígito son los centavos (05 centavos); ¡la diferencia entre ambos es de 4 décimos y 5 centavos!',
        { mode: 'mc', trap: 'Confundir .50 (5 décimos) con .05 (5 centavos)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Al comprar un juguete que cuesta $' + price.toFixed(2) + ' y pagar con un billete de 50 dólares, ¿cuántos dólares deben devolverte? (¡Cuidado: desagrupa 1 dólar en 10 décimos!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (no calcules por error $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Olvidar pedir prestado 1 dólar al restar dólares y décimos de dólares enteros' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Hugo solo lleva billetes de «20 dólares». Quiere comprar un juguete que cuesta ' + price + ' dólares, ¿cuántos billetes de 20 dólares debe pagar como mínimo?',
        notes + ' pegatinas', [(notes - 1) + ' pegatinas', (notes + 1) + ' pegatinas', price + ' pegatinas'],
        (notes - 1) + ' billetes solo son ' + ((notes - 1) * 20) + ' dólares y no alcanza; como mínimo debe pagar ' + notes + ' billetes (en total ' + (notes * 20) + ' dólares)!',
        { mode: 'fill', trap: 'Redondeo hacia arriba en la cantidad de billetes para pagar' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Una mochila cuesta ' + p + ' dólares y mamá pagó con 【2 billetes de 50 dólares】, ¿cuántos dólares deben devolverle?',
        change + ' €', [(p - 50) + ' €', (change + 10) + ' €', (50 + change) + ' €'],
        '2 billetes de 50 dólares = 100 dólares; cambio = 100 - ' + p + ' = ' + change + ' $.',
        { mode: 'fill', trap: 'Calcular primero el total pagado cuando se usan varios billetes' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Un jugo cuesta $' + d1 + '.50 y un pastel cuesta $' + d2 + '.50, ¿cuántos dólares hay que pagar en total por estas dos cosas?',
        tot + ' €', [(d1 + d2) + ' €', '$' + (d1 + d2) + '.50', (tot + 1) + ' €'],
        '5 décimos + 5 décimos = 1 dólar, por lo tanto ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dólares!',
        { mode: 'fill', trap: 'Dos partes de 5 décimos llevan 1 dólar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Lucas solo tiene 1 billete de 50 dólares; quiere comprar un libro de cuentos de ' + p1 + ' dólares y una caja de bloques de construcción de ' + p2 + ' dólares. ¿Le alcanza el dinero que lleva? ¿Cuántos dólares le faltan?',
        'No alcanza, faltan ' + need + ' €', ['Sí alcanza, sobran ' + need + ' €', 'No alcanza, faltan 22 dólares', 'Justo'],
        'Precio total = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dólares > 50 dólares, faltan ' + (p1 + p2) + ' − 50 = ' + need + ' $.',
        { mode: 'mc', trap: 'Determinar si alcanza el dinero y hallar la diferencia' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Problema con planteamiento) Cada caja de plastilina de colores cuesta ' + p + ' dólares, la tía Elena compró 3 cajas y pagó con 1 billete de 100 dólares, ¿cuántos dólares deben devolverle?',
        change + ' €', [tot + ' €', (100 - p) + ' €', (change + 10) + ' €'],
        'Precio total de 3 cajas = ' + p + ' × 3 = ' + tot + ' dólares; cambio = 100 - ' + tot + ' = ' + change + ' $.',
        { mode: 'word', trap: 'Multiplicar primero para hallar el precio total y luego calcular el cambio de 100 dólares' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Problema de razonamiento) Usando billetes actualmente en circulación en Hong Kong (10, 20, 50 y 100 dólares) para reunir exactamente «80 dólares», ¿cuántos billetes se necesitan 【como mínimo】? ¿Cuáles son?',
        '3 billetes (1 de 50 dólares, 1 de 20 dólares y 1 de 10 dólares)',
        ['4 billetes (4 de 20 dólares)', '2 billetes (50 dólares y 30 dólares)', '8 billetes (8 de 10 dólares)'],
        '¡No existe billete de 30 dólares! Como mínimo se necesitan 1 billete de 50 dólares + 1 billete de 20 dólares + 1 billete de 10 dólares = 3 billetes.',
        { mode: 'mc', trap: 'Reunir la menor cantidad de billetes (no hay billete de 30 dólares)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Observa la balanza de la figura adjunta, ¿cuál es «más pesado», la manzana o la pera?',
        leftHeavy ? 'La manzana es más pesada' : 'La pera es más pesada',
        [leftHeavy ? 'La pera es más pesada' : 'La manzana es más pesada', 'Ambos pesan lo mismo', 'No se pueden comparar'],
        'El lado que «baja» en la balanza es más pesado y el lado que sube es más ligero, por lo tanto ' + (leftHeavy ? 'manzana' : 'pera') + ' pesa más.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('manzana', 'pera', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Observa la báscula de la figura adjunta (cada división grande representa 100 g), ¿cuántos gramos (g) pesa esta bolsa de galletas?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'La aguja apunta exactamente a ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '¿A cuántos gramos (g) equivale 1 kilogramo (kg)?',
        '1 000 gramos', ['100 gramos', '10 gramos', '500 gramos'],
        '1 kilogramo = 1 000 gramos.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kilogramos, ¿a cuántos gramos equivalen?',
        (kg * 1000) + ' gramos', [(kg * 100) + ' gramos', (kg * 10) + ' gramos', (kg + 1000) + ' gramos'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' gramos.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Una bolsa de papas fritas (aprox. 60 unidades)', 'Gramos (g)', 'Kilogramos (kg)', 'Centímetros (cm)', 'Metros (m)'],
        ['Una sandía grande (aprox. 4 unidades)', 'Kilogramos (kg)', 'Gramos (g)', 'Centímetros (cm)', 'horas'],
        ['Una moneda (aprox. 5 unidades)', 'Gramos (g)', 'Kilogramos (kg)', 'Metros (m)', 'Litros (L)'],
        ['El peso de un estudiante de primaria (aprox. 25 unidades)', 'Kilogramos (kg)', 'Gramos (g)', 'Centímetros (cm)', 'Mililitros (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ¿qué unidad de peso es la más adecuada para el paréntesis?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Para objetos más ligeros se usan gramos (g); para objetos más pesados o el peso de una persona se usan kilogramos (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Observa la figura adjunta: los dos platillos de la balanza se mantienen en equilibrio horizontal; en el platillo izquierdo hay 1 naranja y en el platillo derecho hay una pesa de 200 g. ¿Cuántos gramos pesa esta naranja?',
        '200 gramos', ['100 gramos', '400 gramos', '0 gramos'],
        'Que la balanza se mantenga horizontal significa que ambos lados pesan lo mismo, por lo tanto la naranja pesa 200 gramos.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 naranja', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '¿A cuántos gramos equivale «medio kilogramo»?',
        '500 gramos', ['50 gramos', '5 gramos', '250 gramos'],
        'La mitad de 1 000 gramos es 500 gramos.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Un paquete de galletas pesa ' + a + ' gramos y una bolsa de cacahuetes pesa ' + b + ' gramos, ¿cuántos gramos pesan ambos paquetes juntos?',
        tot + ' gramos', [Math.abs(a - b) + ' gramos', (tot + 100) + ' gramos', (tot - 100) + ' gramos'],
        a + ' + ' + b + ' = ' + tot + ' gramos.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Cada caja de mantequilla pesa ' + g + ' gramos, ¿cuántas cajas de mantequilla pesan juntas exactamente 1 kilogramo?',
        cnt + ' cajas', [(cnt * 2) + ' cajas', (cnt + 1) + ' cajas', '10 cajas'],
        '1 kilogramo = 1 000 gramos, ' + cnt + ' × ' + g + ' = 1 000 gramos.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'De un paquete de 1 kilogramo de azúcar, al usar ' + use + ' gramos para hacer un pastel, ¿cuántos gramos quedan?',
        rem + ' gramos', [(use - 100) + ' gramos', (rem + 100) + ' gramos', (1000 + use) + ' gramos'],
        '1 000 − ' + use + ' = ' + rem + ' gramos.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'En la mochila, un libro de cuentos pesa ' + a + ' gramos y un cuaderno de ejercicios pesa ' + b + ' gramos. ¿Cuántos gramos más pesa el libro de cuentos que el cuaderno de ejercicios?',
        diff + ' gramos', [(a + b) + ' gramos', (diff + 100) + ' gramos', (diff - 10) + ' gramos'],
        a + ' − ' + b + ' = ' + diff + ' gramos.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Compara «1 kilogramo» y «950 gramos», ¿cuál es más pesado? ¿Cuántos gramos más pesa?',
        '1 kilogramo pesa más, 50 gramos más', ['950 gramos pesa más, 949 gramos más', 'Ambos pesan lo mismo', '1 kilogramo pesa más, 150 gramos más'],
        '1 kilogramo = 1 000 gramos > 950 gramos; pesa 1 000 - 950 = 50 gramos más.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Observa la báscula de la imagen (cada división grande representa 100 g y cada división pequeña 50 g). La aguja está justo en medio de dos divisiones grandes, ¿cuántos gramos pesa este racimo de plátanos?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Cada división pequeña representa 50 g; la aguja señala ' + g + ' g (¡cuidado, no son 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Lectura de media división en la báscula (la mitad de 100 g es 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Si colocamos «1 kilogramo de algodón» y «1 000 gramos de hierro» en los dos platillos de una balanza, ¿qué ocurrirá?',
        'Se mantiene en equilibrio horizontal (ambos pesan lo mismo)', ['El lado del hierro baja', 'El lado del algodón baja', 'El algodón saldrá volando'],
        '1 kilogramo = 1 000 gramos; ambos pesan exactamente lo mismo, ¡no importa el tamaño ni el material!',
        { mode: 'mc', trap: 'Juzgar el peso erróneamente por el material o el volumen' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Pesamos frutas en una balanza: la manzana pesa más que la naranja, y la pera pesa más que la manzana. ¿Qué fruta es la 【más ligera】? (¡Fíjate en que pregunta por la más ligera!)',
        'naranja', ['manzana', 'pera', 'No se pueden comparar'],
        'De mayor a menor peso: pera > manzana > naranja; por tanto, la «naranja» es la más ligera (¡no respondas por error la pera, que es la más pesada!).',
        { mode: 'mc', trap: 'Comparación transitiva de tres objetos preguntando por el más ligero' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Observa la balanza en equilibrio de la imagen: el peso de 1 piña equivale al peso de 3 limones iguales. Si cada limón pesa ' + sm + ' gramos, ¿cuántos gramos pesa 1 piña?',
        big + ' gramos', [sm + ' gramos', (sm * 2) + ' gramos', (sm + 3) + ' gramos'],
        sm + ' × 3 = ' + big + ' gramos.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 piña', '3 limones', 0), trap: 'Sustitución de pesos iguales en la balanza' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Un tazón con uvas pesa en la báscula ' + tot + ' gramos en total. Si el tazón vacío pesa ' + bowl + ' gramos, ¿cuál es el peso neto de las uvas en gramos?',
        net + ' gramos', [(tot + bowl) + ' gramos', tot + ' gramos', (net - bowl) + ' gramos'],
        'Peso neto = ' + tot + ' − ' + bowl + ' = ' + net + ' gramos.',
        { mode: 'fill', trap: 'Pesar con el recipiente y olvidar restar el recipiente vacío' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'La bolsa A de fruta pesa ' + a + ' gramos y pesa ' + diff + ' gramos «más» que la bolsa B. ¿Cuántos gramos pesa la bolsa B?',
        b + ' gramos', [(a + diff) + ' gramos', (b + 100) + ' gramos', (a - 100) + ' gramos'],
        'La bolsa A pesa más, así que la B pesa menos; usamos la resta: ' + a + ' − ' + diff + ' = ' + b + ' gramos.',
        { mode: 'fill', trap: 'Comparación inversa: al decir «más pesado», restar' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Problema con operación) Se ponen ' + n + ' naranjas del mismo peso en la báscula y pesan en total ' + tot + ' gramos. ¿Cuántos gramos pesa cada naranja?',
        each + ' gramos', [(tot * n) + ' gramos', (tot - n) + ' gramos', (each + 50) + ' gramos'],
        'Peso de cada naranja = ' + tot + ' ÷ ' + n + ' = ' + each + ' gramos.',
        { mode: 'word', trap: 'Repartir el peso total en partes iguales para hallar el peso unitario' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Problema de ingenio) La balanza muestra que 1 melón pesa lo mismo que 2 peras, y que 1 pera pesa lo mismo que 3 melocotones. ¿Cuántos melocotones pesan lo mismo que 1 melón?',
        '6 números', ['5 números', '3', '4 números'],
        '2 peras = 2 × 3 = 6 melocotones, así que 1 melón pesa lo mismo que 6 melocotones (¡no sumes 2 + 3 = 5!).',
        { mode: 'mc', trap: 'La doble sustitución en balanza requiere multiplicar en lugar de sumar' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P2 Topics 13–17（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 13: MATH-P2-13-ANGLES   角（一）：角的大小比較、直角、銳角與鈍角
   - 14: MATH-P2-14-PERP     垂直線（相交成直角的直線）
   - 15: MATH-P2-15-QUADS    四邊形（一）：正方形與長方形的邊角特性
   - 16: MATH-P2-16-COMPASS  四個主要方向（東、南、西、北）
   - 17: MATH-P2-17-PICTO    象形圖（一格代表 1 個單位的閱讀與比較）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Observa la imagen, ¿qué tipo de ángulo es este?',
        'Ángulo recto', ['Ángulo agudo', 'Ángulo obtuso', 'Ángulo llano'],
        'Los dos lados son perpendiculares entre sí (coinciden exactamente con el ángulo recto de una escuadra); es un ángulo recto.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Observa la imagen: este ángulo es menor que un ángulo recto, ¿cómo se llama?',
        'Ángulo agudo', ['Ángulo recto', 'Ángulo obtuso', 'Línea curva'],
        'Un ángulo con una abertura menor que la de un ángulo recto se llama «ángulo agudo».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Observa la imagen: este ángulo es mayor que un ángulo recto, ¿cómo se llama?',
        'Ángulo obtuso', ['Ángulo agudo', 'Ángulo recto', 'Ángulo llano'],
        'Un ángulo con una abertura mayor que la de un ángulo recto (pero menor que una línea recta) se llama «ángulo obtuso».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, '¿Por qué elementos está formado un «ángulo»?',
        '1 vértice y 2 lados rectos', ['2 vértices y 1 lado recto', '1 vértice y 2 líneas curvas', '3 vértices y 3 lados rectos'],
        'Todo ángulo tiene 1 vértice en punta y 2 lados rectos que parten de él.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Ordena «ángulo obtuso, ángulo agudo, ángulo recto» de 【menor a mayor】 (solo puntúa si está todo bien):',
        'Ángulo agudo < Ángulo recto < Ángulo obtuso', ['Ángulo recto < Ángulo agudo < Ángulo obtuso', 'Ángulo obtuso < Ángulo recto < Ángulo agudo', 'Ángulo agudo < Ángulo obtuso < Ángulo recto'],
        'El ángulo agudo es menor que el recto y el obtuso es mayor que el recto; por tanto, ángulo agudo < ángulo recto < ángulo obtuso.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Observa la esfera del reloj en la imagen (' + h + ' en punto), ¿qué tipo de ángulo es el ángulo menor que forman la aguja horaria y el minutero?',
        'Ángulo recto', ['Ángulo agudo', 'Ángulo obtuso', 'No es un ángulo'],
        'A las 3 en punto y a las 9 en punto, la aguja horaria y el minutero son perpendiculares y forman exactamente un ángulo recto.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Observa la esfera del reloj en la imagen (' + h + ' en punto), ¿qué tipo de ángulo es el ángulo menor entre la aguja horaria y el minutero?',
        'Ángulo agudo', ['Ángulo recto', 'Ángulo obtuso', 'Círculo'],
        'La abertura es menor que el ángulo recto de las 3 en punto, por lo que es un ángulo agudo.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Observa la esfera del reloj en la imagen (' + h + ' en punto), ¿qué tipo de ángulo es el ángulo menor entre la aguja horaria y el minutero?',
        'Ángulo obtuso', ['Ángulo agudo', 'Ángulo recto', 'No hay ángulo'],
        'La abertura es mayor que el ángulo recto de las 3 en punto, por lo que es un ángulo obtuso.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, '¿Cuántos ángulos rectos tiene en total la portada rectangular de un libro de matemáticas?',
        '4 números', ['2 monedas', '3', '1 moneda'],
        'Los cuatro ángulos de un rectángulo son todos ángulos rectos.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, '¿Qué tipo de ángulos son los tres ángulos de la escuadra de nuestro estuche?',
        '1 ángulo recto y 2 ángulos agudos', ['Los 3 son ángulos rectos', '1 ángulo recto, 1 ángulo agudo y 1 ángulo obtuso', '2 ángulos rectos y 1 ángulo agudo'],
        'Una escuadra siempre tiene 1 ángulo recto y 2 ángulos agudos.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Si no tienes un transportador a mano, ¿cuál es la forma más precisa de comprobar si un ángulo es un «ángulo recto»?',
        'Compararlo haciéndolo coincidir con el ángulo recto de una escuadra (o la esquina de una hoja de papel)',
        ['Medir la longitud de los dos lados con una regla', 'Adivinarlo solo a simple vista', 'Pesar cuánto pesa el ángulo'],
        'Alinea el vértice y los dos lados con el ángulo recto de la escuadra; si coinciden por completo, es un ángulo recto.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Al abrir cada vez más las dos hojas de unas tijeras, ¿qué ocurre con el ángulo que se forma entre ellas?',
        'Se hace cada vez más grande', ['Se hace cada vez más pequeño', 'No cambia en absoluto', 'Se convierte en una línea curva'],
        'La amplitud de un ángulo depende de la «abertura» entre sus dos lados: cuanto más se abren, mayor es el ángulo.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Si alargamos 5 cm cada uno de los dos lados rectos de un ángulo agudo con una regla, ¿qué cambia en la medida de este ángulo?',
        'No cambia en absoluto', ['Se hace más grande', 'Se hace más pequeño', 'Se convierte en un ángulo recto'],
        'La medida de un ángulo solo depende de la «abertura entre sus lados», ¡no tiene nada que ver con lo largos o cortos que sean!',
        { mode: 'mc', trap: 'Creer erróneamente que cuanto más largos son los lados, mayor es el ángulo' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Mateo observa un ángulo recto de un libro con una «lupa de 5 aumentos». ¿Qué tipo de ángulo ve a través de la lupa?',
        'Sigue siendo un ángulo recto', ['Se convierte en un ángulo obtuso', 'Se convierte en 5 ángulos rectos', 'Se convierte en un ángulo agudo'],
        'La lupa solo hace que las líneas se vean más gruesas y largas, pero no cambia la abertura entre los lados; por tanto, ¡sigue siendo un ángulo recto!',
        { mode: 'mc', trap: 'Creer erróneamente que un ángulo aumenta al mirarlo con una lupa' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Al comparar el «ángulo recto de la pizarra grande del aula» con el «ángulo recto de una escuadra pequeña», ¿cuál es mayor?',
        'Los dos ángulos rectos son iguales', ['El ángulo recto de la pizarra grande es mayor', 'El ángulo recto de la escuadra pequeña es mayor', 'No se pueden comparar'],
        'Todos los ángulos rectos tienen exactamente la misma abertura: ¡son todos iguales!',
        { mode: 'mc', trap: 'Todos los ángulos rectos son iguales' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Entre los 3 ángulos interiores de un triángulo obtusángulo, ¿cuántos ángulos obtusos puede haber como máximo y qué tipo de ángulos son los demás?',
        'Solo 1 ángulo obtuso, y los otros 2 son ángulos agudos', ['Puede haber 2 ángulos obtusos', 'Hay 1 ángulo obtuso, 1 ángulo recto y 1 ángulo agudo', 'Los 3 son ángulos obtusos'],
        'Un triángulo solo puede tener como máximo 1 ángulo obtuso (o 1 ángulo recto); ¡los otros 2 son necesariamente agudos!',
        { mode: 'mc', trap: 'Un triángulo tiene como máximo 1 ángulo obtuso' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Observa el reloj de la imagen marcando las «3:30». El ángulo entre la aguja horaria y el minutero, ¿es recto, agudo u obtuso? (¡Cuidado, la aguja horaria ya ha pasado del 3!)',
        'Ángulo agudo', ['Ángulo recto', 'Ángulo obtuso', 'Ángulo llano'],
        'A las 3:30, la aguja horaria ya está justo en medio entre el 3 y el 4, así que respecto al minutero en el 6 solo hay 2.5 divisiones grandes (menos que las 3 divisiones de un ángulo recto); ¡por tanto, es un ángulo agudo!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Confundir las 3 y media con un ángulo recto (en realidad es agudo)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, '¿Cuál de las siguientes figuras «no» tiene ningún ángulo en sentido matemático?',
        'Círculo', ['Cuadrado', 'Triángulo', 'Rectángulo'],
        'Los dos lados de un ángulo deben ser «líneas rectas»; el círculo solo tiene una línea curva y no tiene lados rectos, por lo que no tiene ángulos.',
        { mode: 'mc', trap: 'Los lados de un ángulo deben ser rectos' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Problema de ingenio) Desde un mismo vértice O se trazan 3 semirrectas en direcciones distintas (como un abanico abierto con tres varillas). ¿Cuántos ángulos en total se pueden contar en la figura? (¡Recuerda contar también el ángulo grande que forman juntas!)',
        '3', ['2 monedas', '1 moneda', '6 números'],
        '1 ángulo pequeño a la izquierda + 1 ángulo pequeño a la derecha + 1 ángulo grande formado por ambos = 2 + 1 = ¡3 ángulos!',
        { mode: 'mc', trap: 'Olvidar contar el ángulo grande combinado al contar ángulos' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Problema de ingenio) Si cortamos en línea recta una esquina de una hoja de papel rectangular (sin que el corte pase por otros vértices), ¿cuántos «ángulos rectos» quedan en el pentágono resultante?',
        '3 ángulos rectos (y además aparecen 2 ángulos obtusos)', ['4 ángulos rectos', '2 ángulos rectos', '5 ángulos rectos'],
        'De los 4 ángulos rectos originales se corta 1 y quedan 3 ángulos rectos, mientras que en el nuevo corte se forman 2 ángulos obtusos.',
        { mode: 'mc', trap: 'Quedan 3 ángulos rectos tras cortar una esquina de un rectángulo' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Observa la imagen: ¿cómo se llaman estas dos rectas que se cortan formando un ángulo recto?',
        'Rectas perpendiculares (perpendiculares entre sí)', ['Rectas paralelas', 'Línea curva', 'Rectas oblicuas'],
        'Cuando dos rectas se cortan formando un ángulo recto, son rectas perpendiculares entre sí.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Observa las dos rectas que se cortan en la imagen, ¿son perpendiculares entre sí?',
        'No, porque al cortarse no forman un ángulo recto', ['Sí, siempre que se cortan son perpendiculares', 'Sí, porque ambas son líneas rectas', 'No se puede saber'],
        'Se cortan formando ángulos agudos y obtusos en lugar de un ángulo recto, ¡así que no son rectas perpendiculares!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Dos bordes rectos adyacentes de un libro de matemáticas', 'El borde horizontal y el borde vertical adyacentes de la pizarra', 'La intersección del travesaño horizontal y el palo vertical de una cruz', 'Dos lados adyacentes de una baldosa cuadrada']);
      return H.mkQ(1, '¿Cuál de las siguientes opciones representa mejor «rectas perpendiculares entre sí»?',
        good, ['Los dos raíles paralelos de una vía de tren recta', 'Los dos trazos de la letra «V»', 'Las dos barandillas del tobogán inclinado'],
        good + ' se cruzan en ángulo recto y forman un par de rectas perpendiculares.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, '¿Cuántos pares de lados adyacentes perpendiculares (es decir, cuántas esquinas con ángulo recto) tiene un rectángulo?',
        '4 pares', ['2 pares', '1 par', '8 pares'],
        'Un rectángulo tiene 4 ángulos rectos; cada ángulo recto corresponde a 1 par de lados adyacentes perpendiculares, así que son 4 pares en total.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Entre las siguientes letras mayúsculas estándar de imprenta, ¿cuál contiene «segmentos perpendiculares»?',
        good, ['V', 'W', 'Z'],
        'La letra ' + good + ' tiene un trazo horizontal y un trazo vertical perpendiculares en ángulo recto; V, W y Z solo tienen ángulos agudos oblicuos.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['D', '工', '土', '王', '田']);
      return H.mkQ(1, '¿Cuál de los siguientes caracteres chinos (en tipografía de imprenta estándar) contiene trazos perpendiculares?',
        good, ['persona', '八', '入'],
        '"' + good + ' », el trazo horizontal y el trazo vertical se cruzan en ángulo recto y son perpendiculares.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Si quieres trazar una recta perpendicular exacta desde un punto a una recta, ¿qué herramienta es la más adecuada?',
        'Escuadra', ['Compás', 'Goma de borrar', 'Cuerda de algodón'],
        'Apoya uno de los lados del ángulo recto de la escuadra sobre la recta dada y traza la línea a lo largo del otro lado del ángulo recto para obtener una recta perpendicular.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'En las figuras geométricas, ¿qué símbolo solemos dibujar en la intersección de dos rectas perpendiculares para indicar que lo son?',
        'Un pequeño cuadrado (símbolo de ángulo recto)', ['Un círculo', 'Una línea ondulada', 'Un asterisco'],
        'Dibujar el símbolo de ángulo recto con forma de pequeño cuadrado en la esquina indica que las dos rectas forman un ángulo recto y son perpendiculares.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Dos rectas se cruzan perpendicularmente formando una cruz «+». ¿Cuántos ángulos rectos se forman en total alrededor del punto de intersección?',
        '4 números', ['1 moneda', '2 monedas', '3'],
        '¡Los cuatro ángulos de una intersección en forma de cruz son todos ángulos rectos, 4 en total!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'El trazo horizontal y el trazo vertical de la letra «T» son perpendiculares. ¿Cuántos ángulos rectos hay en la intersección?',
        '2 monedas', ['1 moneda', '4 números', '0'],
        'En la intersección de la letra «T» hay 1 ángulo recto a la izquierda y 1 a la derecha, es decir, 2 ángulos rectos en total.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'El trazo vertical y el trazo horizontal inferior de la letra «L» son perpendiculares. ¿Cuántos ángulos rectos hay en la esquina?',
        '1 moneda', ['2 monedas', '4 números', '0'],
        'La letra «L» solo tiene 1 ángulo recto en su interior.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'En los tres lados de un «triángulo equilátero», ¿hay lados perpendiculares entre sí?',
        'No (porque los tres ángulos son agudos)', ['Hay 1 par', 'Hay 2 pares', 'Hay 3 pares'],
        'Un triángulo equilátero no tiene ángulos rectos, por lo tanto no tiene ningún lado perpendicular.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Observa la figura: estas dos rectas inclinadas se cruzan formando un ángulo recto. ¿Son «rectas perpendiculares»?',
        'Sí, basta con que se crucen en ángulo recto para ser perpendiculares; no tienen que ser una horizontal y otra vertical',
        ['No, las rectas perpendiculares deben ser una horizontal y otra vertical', 'No, porque las líneas están inclinadas', 'Solo cuentan como líneas de ángulo agudo'],
        '«Perpendiculares» significa que el ángulo entre dos rectas es recto (90°). ¡Incluso si toda la figura gira o está inclinada, siguen siendo perpendiculares!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Confundir rectas perpendiculares inclinadas con no perpendiculares' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Un cuadrado se divide en cuatro partes mediante sus dos diagonales que se cruzan. ¿Qué relación hay entre las «dos diagonales» del cuadrado?',
        'Son perpendiculares entre sí (se cruzan formando 4 ángulos rectos)', ['Son paralelas entre sí', 'No se cruzan', 'Se cruzan formando ángulos obtusos'],
        '¡Las dos diagonales de un cuadrado son perpendiculares en el centro!',
        { mode: 'mc', trap: 'Las diagonales del cuadrado son perpendiculares' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Sofía está de pie a 3 m fuera del borde de una piscina recta. Si quiere llegar al borde por el «camino más corto», ¿qué ruta debe seguir?',
        'Caminar en línea recta perpendicular al borde de la piscina', ['Caminar en diagonal hacia la izquierda', 'Caminar en diagonal hacia la derecha', 'Caminar por un camino curvo'],
        'Entre todos los segmentos que unen un punto con una recta, ¡«el segmento perpendicular es el más corto»!',
        { mode: 'mc', trap: 'El segmento perpendicular desde un punto a una recta es el más corto' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'En la letra mayúscula de imprenta «H», el trazo horizontal del medio es perpendicular tanto al trazo vertical izquierdo como al derecho. ¿Cuántos ángulos rectos se forman en total?',
        '4 números', ['2 monedas', '1 moneda', '8'],
        'En la intersección izquierda hay 1 ángulo recto arriba y 1 abajo (2), y en la derecha hay 1 arriba y 1 abajo (2). ¡Son 4 ángulos rectos en total!',
        { mode: 'fill', trap: 'Es fácil olvidar contar tanto la parte superior como la inferior al contar los ángulos rectos de la letra H' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Pasando por un punto P exterior a una recta, ¿cuántas rectas perpendiculares a esa recta se pueden trazar como máximo?',
        'Solo se puede trazar 1', ['Se pueden trazar 2', 'Se pueden trazar infinitas', 'No se puede trazar ninguna'],
        'Por un punto exterior a una recta, ¡existe una única recta perpendicular a la recta dada!',
        { mode: 'mc', trap: 'Solo hay 1 perpendicular desde un punto exterior a una recta' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'La recta A y la recta B se cruzan formando un ángulo recto. ¿Cuál de las siguientes afirmaciones es la más correcta?',
        'La recta A es perpendicular a la recta B, y la recta B también es perpendicular a la recta A (son perpendiculares entre sí)',
        ['Solo la recta A es perpendicular, la recta B no', 'Solo la línea horizontal se llama perpendicular', 'Las dos rectas son paralelas entre sí'],
        'La perpendicularidad es una relación «mutua» entre dos rectas; no se puede decir que una sola recta sea perpendicular por sí misma.',
        { mode: 'mc', trap: 'La relación de perpendicularidad es simétrica y mutua' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Pregunta para pensar) Dibuja con regla una cuadrícula «田» formada por 4 cuadrados pequeños. ¿Cuántos ángulos rectos de 90° contienen en total los 4 cuadrados pequeños? (Cada cuadrado pequeño tiene 4 ángulos)',
        '16', ['4 números', '8', '12 números'],
        'Cada cuadrado pequeño tiene 4 ángulos rectos en su interior: ¡4 × 4 = 16 ángulos rectos!',
        { mode: 'fill', trap: '4 × 4 = 16 ángulos rectos interiores en la cuadrícula «田»' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Pregunta para pensar) Dibuja primero en un papel dos segmentos perpendiculares AB y BC (que se cruzan en el punto B) y luego une el punto A y el punto C con una línea recta. ¿Qué figura se forma?',
        'Triángulo rectángulo', ['Cuadrado', 'Rectángulo', 'Triángulo equilátero'],
        'Tres lados rectos forman un triángulo, y como el ángulo B es recto, ¡sin duda se forma un triángulo rectángulo!',
        { mode: 'mc', trap: 'Unir los extremos de dos segmentos perpendiculares siempre forma un triángulo rectángulo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Respecto al «cuadrado», ¿cuál de las siguientes descripciones es completamente correcta?',
        'Los cuatro lados tienen la misma longitud y los cuatro ángulos son rectos',
        ['Solo dos pares de lados opuestos son iguales y los cuatro ángulos son rectos', 'Los cuatro lados son iguales, pero no tiene ángulos rectos', 'Solo tres ángulos son rectos'],
        'Un cuadrado cumple a la vez: 4 lados iguales + 4 ángulos rectos.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Respecto al «rectángulo», ¿cuál de las siguientes descripciones es «correcta»?',
        'Los lados opuestos tienen la misma longitud y los cuatro ángulos son rectos',
        ['Los cuatro lados son siempre iguales', 'Solo tiene dos ángulos rectos', 'No tiene lados paralelos'],
        'Un rectángulo tiene sus dos pares de lados opuestos iguales y sus cuatro ángulos rectos.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Si un lado de un cuadrado mide ' + s + ' cm, ¿cuántos cm mide cada uno de los otros tres lados?',
        'Todos miden ' + s + ' cm', ['Todos miden ' + (s * 2) + ' cm', 'No se puede saber', 'Miden respectivamente ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Los cuatro lados de un cuadrado tienen la misma longitud, por lo que cada uno mide ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'El lado superior de un rectángulo mide ' + L + ' cm y el lado izquierdo mide ' + W + ' cm. ¿Cuántos cm miden el lado inferior y el lado derecho?',
        'Lado inferior: ' + L + ' cm, lado derecho: ' + W + ' cm',
        ['Lado inferior: ' + W + ' cm, lado derecho: ' + L + ' cm', 'Ambos miden ' + L + ' cm', 'Ambos miden ' + W + ' cm'],
        'En un rectángulo los lados opuestos son iguales: lado inferior = lado superior = ' + L + ' cm, lado derecho = lado izquierdo = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, '¿Qué tienen en «común» el cuadrado y el rectángulo?',
        'Ambos tienen 4 lados rectos, lados opuestos iguales y 4 ángulos rectos',
        ['Los 4 lados son siempre iguales', 'Ambos tienen solo 2 ángulos rectos', 'Ninguno es un cuadrilátero'],
        'Ambos son cuadriláteros, tienen 4 ángulos rectos y lados opuestos iguales y paralelos.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Para formar un «rectángulo» con 4 pajitas, ¿qué grupo de pajitas se debe elegir?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'En un rectángulo los lados opuestos son iguales, así que debe haber dos pares de pajitas de igual longitud (5, 5 y 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Para construir un cuadrado con 4 pajitas, ¿cómo deben ser las longitudes de las 4 pajitas?',
        'Las 4 pajitas deben tener exactamente la misma longitud', ['2 largas y 2 cortas', '3 iguales y 1 diferente', 'Las 4 de distinta longitud'],
        'Los cuatro lados de un cuadrado deben tener exactamente la misma longitud.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Para formar con alambre un cuadrado de ' + s + ' cm de lado, ¿cuántos cm de alambre se necesitan en total?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Los cuatro lados son iguales: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Una tarjeta rectangular mide ' + L + ' cm de largo y ' + W + ' cm de ancho. ¿Cuál es la longitud total en cm de sus cuatro lados?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'En un geoplano cuadrado, si el lado superior de un cuadrado ocupa ' + g + ' espacios, ¿cuántos espacios debe ocupar el lado izquierdo?',
        g + ' espacios', [(g * 2) + ' espacios', (g - 1) + ' espacios', (g + 1) + ' espacios'],
        'Los cuatro lados de un cuadrado miden lo mismo, así que cada lado ocupa ' + g + ' espacios.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, '¿Cuántos lados rectos y cuántos vértices tienen siempre todos los cuadriláteros?',
        '4 lados rectos y 4 vértices', ['3 lados rectos y 3 vértices', '4 lados rectos y 2 vértices', '5 lados rectos y 5 vértices'],
        'Un cuadrilátero, como indica su nombre, tiene 4 lados rectos y 4 ángulos (vértices).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Si juntas dos cuadrados exactamente iguales uno al lado del otro, ¿qué figura formas?',
        'Rectángulo', ['Cuadrado', 'Triángulo', 'Círculo'],
        'Al juntarlos lado a lado, el largo se duplica mientras el ancho no cambia y los cuatro ángulos siguen siendo rectos, ¡así que se forma un rectángulo!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Según la clasificación de cuadriláteros de matemáticas de primaria de Hong Kong, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'El cuadrado es un rectángulo especial (el cuadrado pertenece a los rectángulos)',
        ['El cuadrado no pertenece a los rectángulos', 'Todos los rectángulos son cuadrados', 'El rectángulo no es un cuadrilátero'],
        'La definición de rectángulo es «cuatro ángulos rectos y lados opuestos iguales»; el cuadrado cumple totalmente esta condición, por eso ¡el cuadrado es un rectángulo especial!',
        { mode: 'mc', trap: 'Inclusión de conjuntos: el cuadrado es un tipo de rectángulo' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Si se gira un papel cuadrado 45° poniendo una esquina hacia arriba (como un diamante), ¿sigue siendo un cuadrado?',
        'Sigue siendo un cuadrado (al girar una figura su forma no cambia)',
        ['No, ya se ha convertido en un triángulo', 'No, un cuadrado debe estar apoyado en horizontal', 'Se convierte en una figura sin ángulos rectos'],
        '¡Girar no cambia la longitud de los lados ni los ángulos rectos! Sigue teniendo cuatro lados iguales y cuatro ángulos rectos, así que ¡sigue siendo un cuadrado!',
        { mode: 'mc', trap: 'Un cuadrado girado 45° sigue siendo un cuadrado' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'De un papel rectangular de ' + L + ' cm de largo y ' + W + ' cm se recorta el «cuadrado más grande». ¿Cuánto mide el lado de este cuadrado en cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Un cuadrado tiene cuatro lados iguales; como máximo solo se puede tomar el «ancho» más corto como lado: ' + W + ' cm (si se toma ' + L + ' cm, ¡el ancho del papel no alcanza!).',
        { mode: 'fill', trap: 'Cuadrado máximo de un rectángulo: el lado es el ancho' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'De un papel rectangular de ' + L + ' cm de largo y ' + W + ' cm se recorta el cuadrado más grande (lado de ' + W + ' cm). ¿Cuál es el largo y el ancho del rectángulo pequeño que queda en cm?',
        W + ' cm y ' + (L - W) + ' cm',
        [L + ' cm y ' + (L - W) + ' cm', (L - W) + ' cm y ' + (L - W) + ' cm', W + ' cm y ' + W + ' cm'],
        'Al largo original de ' + L + ' cm se le restan ' + W + ' cm y quedan ' + (L - W) + ' cm; el otro lado sigue midiendo ' + W + ' cm!',
        { mode: 'mc', trap: 'Medidas del rectángulo restante al recortar el cuadrado máximo' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, '¿Cuántas cartulinas cuadradas pequeñas del mismo tamaño se necesitan como mínimo para formar un «cuadrado más grande» sin superponerlas?',
        '4 cartulinas (2 × 2)', ['2 cartulinas', '3 cartulinas', '6 cartulinas'],
        'Con 2 se forma un rectángulo y con 3 una forma de L o una tira; ¡se necesitan como mínimo 2 × 2 = 4 para formar un cuadrado más grande!',
        { mode: 'mc', trap: 'Formar un cuadrado grande requiere al menos 4 (no 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Una cuerda de ' + tot + ' centímetros de largo forma justo un cuadrado. ¿Cuántos centímetros mide el lado de este cuadrado?',
        s + ' centímetros', [(tot / 2) + ' centímetros', (tot - 4) + ' centímetros', (s + 2) + ' centímetros'],
        'Un cuadrado tiene cuatro lados iguales: ' + tot + ' ÷ 4 = ' + s + ' centímetros.',
        { mode: 'fill', trap: 'Hallar el lado del cuadrado a partir del perímetro' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Problema de lógica) Al unir 4 cuadrados pequeños iguales formando una cuadrícula de 2 × 2, ¿cuántos cuadrados en total se pueden contar en la figura? (¡No olvides el cuadrado grande exterior!)',
        '5 números', ['4 números', '6 números', '8'],
        '4 cuadrados pequeños + 1 cuadrado grande exterior = 5 cuadrados!',
        { mode: 'fill', trap: 'Al contar figuras compuestas, olvidar el cuadrado grande exterior' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Problema de lógica) Al colocar 3 rectángulos pequeños en fila horizontal formando una tira larga (como tres vagones unidos), ¿cuántos rectángulos de cualquier tamaño se pueden contar en total?',
        '6 números', ['3', '4 números', '5 números'],
        '3 individuales + 2 de dos vagones + 1 rectángulo grande de tres vagones = 3 + 2 + 1 = 6 rectángulos!',
        { mode: 'fill', trap: 'Al contar rectángulos, olvidar los formados por 2 o 3 partes unidas' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['colegio', 'parque', 'centro comercial', 'piscina', 'biblioteca', 'estación', 'oficina de correos', 'cenador'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.N + '", respecto a "' + m.C + ' »?',
        'norte', ['sur', 'este', 'oeste'],
        'La brújula indica que arriba es el norte; ' + m.N + ' ¿Qué día está entre ' + m.C + ' está arriba, es decir, al norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.S + '", respecto a "' + m.C + ' »?',
        'sur', ['norte', 'este', 'oeste'],
        'Arriba es norte y abajo es sur; ' + m.S + ' ¿Qué día está entre ' + m.C + ' está abajo, es decir, al sur.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.E + '", respecto a "' + m.C + ' »?',
        'este', ['oeste', 'norte', 'sur'],
        'Izquierda es oeste y derecha es este; ' + m.E + ' ¿Qué día está entre ' + m.C + ' está a la derecha, es decir, al este.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa la imagen: ¿en qué dirección está « ' + m.W + '", respecto a "' + m.C + ' »?',
        'oeste', ['este', 'norte', 'sur'],
        'Izquierda es oeste y derecha es este; ' + m.W + ' ¿Qué día está entre ' + m.C + ' está a la izquierda, es decir, al oeste.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['norte', m.N], ['sur', m.S], ['este', m.E], ['oeste', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Observa la imagen: ¿qué lugar está respecto a « ' + m.C + '"【' + pack[0] + ' 】?',
        pack[1], bads,
        'Desde ' + m.C + ' hacia el ' + pack[0] + ' está precisamente ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Cada mañana, ¿por qué dirección sale el sol? ¿Y por qué dirección se pone al atardecer?',
        'Sale por el este y se pone por el oeste', ['Sale por el oeste y se pone por el este', 'Sale por el norte y se pone por el sur', 'Sale por el sur y se pone por el norte'],
        'El sol sale por el este y se pone por el oeste.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['este', 'oeste'], ['oeste', 'este'], ['norte', 'sur'], ['sur', 'norte']]);
      return H.mkQ(1, '¿Cuál es la dirección opuesta a « ' + pack[0] + ' »?',
        pack[1], [pack[0], pack[0] === 'este' || pack[0] === 'oeste' ? 'norte' : 'este', pack[0] === 'este' || pack[0] === 'oeste' ? 'sur' : 'oeste'],
        'El este es opuesto al oeste, y el sur es opuesto al norte.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Cuando estás de pie mirando hacia el «norte», ¿qué direcciones quedan detrás de ti, a tu izquierda y a tu derecha?',
        'Detrás el sur, a la izquierda el oeste y a la derecha el este',
        ['Detrás el sur, a la izquierda el este y a la derecha el oeste', 'Detrás el este, a la izquierda el oeste y a la derecha el sur', 'Detrás el oeste, a la izquierda el sur y a la derecha el este'],
        'Al mirar hacia el norte: delante norte, detrás sur, izquierda oeste, derecha este.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Por la mañana, Mateo está de pie mirando al sol naciente (este). ¿Qué dirección queda detrás de él?',
        'oeste', ['este', 'norte', 'sur'],
        'Al mirar hacia el este, detrás queda justo la dirección opuesta: el oeste.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'En una brújula, empezando desde el «norte» en el sentido de las agujas del reloj, ¿por qué direcciones se pasa en orden?',
        'Norte → Este → Sur → Oeste', ['Norte → Oeste → Sur → Este', 'Norte → Sur → Este → Oeste', 'Este → Norte → Oeste → Sur'],
        'Recuerda el orden en el sentido de las agujas del reloj: «Norte, Este, Sur, Oeste».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Si te pierdes haciendo senderismo, ¿qué instrumento nos ayuda a identificar el norte, sur, este y oeste?',
        'Brújula', ['Regla', 'Báscula', 'Vaso medidor'],
        'La brújula usa el campo magnético terrestre para señalar el norte y el sur.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Observa la imagen: Sofía sale de « ' + m.S + ' », pasa por « ' + m.C + ' » y llega hasta « ' + m.N + ' ». ¿Hacia qué dirección ha caminado todo el tiempo?',
        'norte', ['sur', 'este', 'oeste'],
        'Al ir recto desde abajo hacia arriba, la dirección es el norte.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' ¿Qué día está entre ' + pl[1] + ', al este. Entonces, ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ': ¿en qué dirección está?',
        'oeste', ['este', 'norte', 'sur'],
        'Al intercambiar el punto de referencia, la dirección siempre se invierte: ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ': ¡al oeste!',
        { mode: 'mc', trap: 'Al intercambiar el punto de referencia se invierte la dirección' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Lucía está de pie mirando hacia el «sur». ¿Qué dirección está a su 【derecha】? (¡Cuidado con decir este de memoria!)',
        'oeste', ['este', 'norte', 'sur'],
        'Al mirar hacia el sur el cuerpo dio media vuelta: la izquierda es el este y la derecha pasa a ser el ¡oeste!',
        { mode: 'mc', trap: 'Al mirar al sur se invierten izquierda y derecha' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Al atardecer, Lucas está de pie mirando hacia la puesta de sol (oeste). ¿Qué dirección está a su 【derecha】?',
        'norte', ['sur', 'este', 'oeste'],
        'Al mirar hacia el oeste, siguiendo el reloj Oeste → Norte, ¡la derecha es el norte!',
        { mode: 'mc', trap: 'Al mirar al oeste, la derecha es el norte' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Observa la imagen: ¿en qué dirección está « ' + m.C + '", respecto a "' + m.E + ' »? (¡Ten cuidado y toma « ' + m.E + ' » como centro!)',
        'oeste', ['este', 'norte', 'sur'],
        'De pie en ' + m.E + ' mirando hacia ' + m.C + ' queda a la izquierda, es decir, ¡al oeste!',
        { mode: 'mc', svg: m.svg, trap: 'El punto de referencia no está en el centro del mapa' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Observa la imagen: Mateo va primero desde « ' + m.E + ' » hasta « ' + m.C + ' » y luego hasta « ' + m.S + ' ». ¿En qué dos direcciones caminó en orden?',
        'Primero al oeste y luego al sur', ['Primero al este y luego al sur', 'Primero al oeste y luego al norte', 'Primero al sur y luego al oeste'],
        m.E + ' → ' + m.C + ' es hacia la izquierda (oeste) y ' + m.C + ' → ' + m.S + ' es hacia abajo (sur).',
        { mode: 'mc', svg: m.svg, trap: 'Determinar dos direcciones consecutivas' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'En invierno sopla «viento del norte» (el viento viene desde el norte). ¿Hacia qué dirección ondeará la bandera del patio?',
        'sur', ['norte', 'este', 'oeste'],
        'El viento del norte sopla desde el norte hacia el sur, así que ¡la bandera ondeará hacia el sur!',
        { mode: 'mc', trap: 'El viento indica de dónde viene; la bandera ondea en sentido contrario' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Problema de lógica) Cuatro tiendas están en fila de oeste a este: la panadería está al oeste de la librería, la juguetería está al este de la librería y la floristería está al oeste de la panadería. ¿Qué tienda está más al 【oeste】?',
        'Floristería', ['panadería', 'librería', 'juguetería'],
        'De oeste a este: floristería → panadería → librería → juguetería; ¡la que está más al oeste es la floristería!',
        { mode: 'mc', trap: 'Razonamiento con varias condiciones de oeste a este' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Problema de lógica) Mateo miraba primero hacia el «norte». Primero giró a la «derecha» y después dio «media vuelta» (hacia atrás). ¿Hacia qué dirección mira al final?',
        'oeste', ['este', 'sur', 'norte'],
        'Mirando al norte → gira a la derecha y mira al «este» → da media vuelta (dirección opuesta) y queda mirando al «oeste»!',
        { mode: 'mc', trap: 'Giro a la derecha seguido de media vuelta' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['manzana', 'naranja', 'plátano', 'uva', 'sandía', 'fresa'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'persona') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Observa el pictograma (cada ● representa 1 persona). ¿A cuántas personas les gusta comer « ' + p.cats[idx] + ' »?',
        p.vals[idx] + ' personas', [(p.vals[idx] + 1) + ' personas', (p.vals[idx] - 1) + ' personas', (p.vals[idx] + 2) + ' personas'],
        'Cuenta los puntos de la fila de « ' + p.cats[idx] + ' »: hay en total ' + p.vals[idx] + ' puntos = ' + p.vals[idx] + ' alumnos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Observa el pictograma: ¿cuál es la fruta más popular entre los compañeros?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' tiene ' + mx + ' ●, siendo la mayor cantidad de las cuatro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Observa el pictograma: ¿cuál es la fruta que les gusta a menos compañeros?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' solo tiene ' + mn + ' ●, siendo la menor cantidad de las cuatro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Según el gráfico, ¿cuál es la diferencia de personas entre la fruta más popular y la menos popular?',
        (mx - mn) + ' personas', [(mx + mn) + ' personas', mx + ' personas', mn + ' personas'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alumnos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Según el gráfico, ¿a cuántos compañeros se encuestó 【en total】?',
        tot + ' niños', [(tot - 2) + ' niños', (tot + 2) + ' niños', (tot - p.vals[0]) + ' niños'],
        p.vals.join(' + ') + ' = ' + tot + ' estudiantes.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Según el gráfico, ¿cuántos compañeros en total prefieren « ' + p.cats[0] + ' » y « ' + p.cats[1] + ' »?',
        sum + ' personas', [Math.abs(p.vals[0] - p.vals[1]) + ' personas', (sum + 1) + ' personas', (p.vals[2] + p.vals[3]) + ' personas'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' alumnos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Según el gráfico, ¿cuántos compañeros en total prefieren « ' + p.cats[1] + ' » y « ' + p.cats[2] + ' »?',
        diff + ' personas', [(p.vals[1] + p.vals[2]) + ' personas', (diff + 1) + ' personas', Math.max(p.vals[1], p.vals[2]) + ' personas'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' alumnos.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Según el gráfico, ¿qué fruta ocupa el «2.º lugar» en popularidad?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'De mayor a menor son 8, 6, 5 y 3; el 2.º lugar, con 6 personas, es ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Al dibujar un «pictograma», ¿por qué todos los símbolos deben tener el mismo tamaño y la misma separación entre sí?',
        'Para poder comparar directamente la longitud de cada fila sin causar confusión visual',
        ['Porque cuantos más haya, más grande debe dibujarse el símbolo', 'Es solo para que quede bonito; en realidad no hace falta alinearlos', 'Dibujarlos de diferentes tamaños hace que sea más fácil contarlos'],
        'Los símbolos deben tener el mismo tamaño y estar alineados con la misma separación para comparar correctamente las cantidades según la longitud de cada fila.', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['perrito', 'gatito', 'Hámster', 'Pez dorado'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'El gráfico muestra el número de mascotas que tienen los alumnos de 2.º B (cada ● representa 1 mascota). ¿Cuántos « ' + cats[idx] + '"?',
        vals[idx] + ' huevos', [(vals[idx] + 1) + ' huevos', (vals[idx] - 1) + ' huevos', (vals[idx] + 2) + ' huevos'],
        'Respecto a "' + cats[idx] + ' » tiene en total ' + vals[idx] + ' mascotas.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'mascotas') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Rojo', 'Azul', 'Amarillo', 'Verde'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Observa el pictograma. ¿Qué dos colores tienen la «misma cantidad» de preferencias?',
        'Rojo y amarillo', ['Rojo y azul', 'Azul y verde', 'Amarillo y verde'],
        'Tanto el rojo como el amarillo tienen 5 ● (5 personas).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persona') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['balón de fútbol', 'Pelota de baloncesto', 'Natación', 'Correr'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Observa el gráfico. ¿Cuántas veces mayor es el número de personas a las que les gusta el «fútbol» que el de las que les gusta el «baloncesto»?',
        '2 veces', ['4 veces', '3 veces', '12 veces'],
        'Fútbol: 8 personas ÷ Baloncesto: 4 personas = 2 veces.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['manzana', 'naranja', 'plátano', 'uva'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Observa el gráfico. Si hoy llegan 3 alumnos nuevos a los que les gusta la «manzana», ¿qué fruta es ahora la más popular y a cuántas personas les gusta?',
        'Manzana, 9 personas', ['Naranja, 7 personas', 'Manzana, 6 personas', 'Naranja, 10 personas'],
        'Manzana: antes 6 + 3 = 9 personas, ¡superando a la naranja (7 personas) como la más popular!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Sumar nuevos datos cambia la clasificación' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['autobús', 'Metro', 'Autobús escolar', 'A pie'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Observa el gráfico. ¿Cuántos alumnos más tendrían que ir en «autobús» para igualar al medio de transporte más usado?',
        '4 personas', ['5 personas', '9 personas', '14 personas'],
        'El más usado es el metro con 9 personas; el autobús tiene 5 personas, así que faltan 9 - 5 = 4 personas.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Completar la diferencia hasta el grupo mayor' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Dibujo', 'Baile', 'Canto', 'Ajedrez'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Observa el gráfico. ¿Cuántas personas hay en total en los talleres con 【más de 5 personas】 (sin incluir exactamente 5)?',
        '13 personas', ['18 personas', '22 personas', '7 personas'],
        '«Más de 5 personas» no incluye el ajedrez, que tiene exactamente 5. Solo dibujo (7) y canto (6), en total 7 + 6 = 13 personas.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: '«Más de 5» no incluye el 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Soleado', 'Nublado', 'Lluvioso', 'Tormenta'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'El gráfico registra el tiempo de los últimos 16 días. ¿Cuántos días hubo «tormenta» en esos 16 días? ¿Cuántos días soleados más que lluviosos hubo?',
        'Tormenta: 0 días; 5 días soleados más que lluviosos',
        ['Tormenta: 1 día; 5 días soleados más que lluviosos', 'Tormenta: 0 días; 3 días soleados más que lluviosos', 'Tormenta: 0 días; 11 días soleados más que lluviosos'],
        'La fila de tormenta no tiene símbolos, lo que representa 0 días; 8 días soleados - 3 días lluviosos = 5 días más.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'días'), trap: 'Una fila vacía representa 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['tartaleta de huevo', 'pan', 'Pastel', 'galleta'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Observa el gráfico. ¿Cuántas personas más compraron «tarta de huevo» y «pan» en total que «pastel»?',
        '3 personas', ['11 personas', '19 personas', '2 personas'],
        'Tarta de huevo 6 + pan 5 = 11 personas; 11 - 8 = 3 personas más que pastel (8 personas).',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Sumar dos grupos y hallar la diferencia con el tercero' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Primavera', 'Verano', 'Otoño', 'Invierno'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'En la clase 2.º A hay 26 alumnos en total. El gráfico muestra la estación favorita de los alumnos que asistieron hoy a clase (cada uno eligió solo 1). ¿Cuántos alumnos estuvieron 【ausentes】 hoy y no votaron?',
        '4 niños', ['22 alumnos', '5 niños', '6 alumnos'],
        'Votaron = 5 + 7 + 4 + 6 = 22 alumnos; ausentes = 26 - 22 = 4 alumnos.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Restar el total del gráfico al total de la clase para hallar los ausentes' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['bolígrafo', 'Lápiz', 'regla', 'goma de borrar'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Problema con planteamiento) El gráfico muestra la cantidad de cuatro artículos de papelería vendidos por la mañana (cada ● representa 1 unidad). Si cada artículo cuesta en oferta ' + p + ' dólares, ¿cuánto dinero se recaudó en total por la mañana?',
        tot + ' €', ['18 dólares', (6 * p) + ' €', (tot + p) + ' €'],
        'Total de artículos = 4 + 6 + 3 + 5 = 18 artículos; ingreso total = ' + p + ' × 18 = ' + tot + ' $.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'artículos'), trap: 'Contar el total de artículos y multiplicar por el precio unitario' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['libro de cuentos', 'Cómics', 'Libros de ciencia'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Problema con planteamiento) Sofía tiene 25 libros en total, divididos en cuatro tipos: cuentos, cómics, libros de ciencia y enciclopedias. El gráfico muestra los tres primeros tipos (cada ● representa 1 libro). ¿Cuántas «enciclopedias» tiene Sofía?',
        fourth + ' libros', ['18 libros', (fourth + 1) + ' libros', (fourth - 1) + ' libros'],
        'Los tres primeros tipos suman = 7 + 6 + 5 = 18 libros; enciclopedias = 25 - 18 = ' + fourth + ' libros.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'libros'), trap: 'Restar tres grupos al total para hallar el cuarto grupo' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
