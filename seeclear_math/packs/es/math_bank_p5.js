(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
   P5 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG5 = {
    // 1. 平行四邊形（底、垂直高、可選斜邊干擾）
    para: function (base, h, slant, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 260 120" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="62,24 218,24 186,96 30,96" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="62" y1="24" x2="62" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="62" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
        '<text x="77" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
        (slant ? '<text x="216" y="66" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
      '</svg>';
    },

    // 2. 三角形（含銳角、直角、鈍角外部高，可加干擾斜邊）
    tri: function (kind, base, h, slant, unit) {
      var u = unit || 'cm';
      if (kind === 'right') {
        return '<svg viewBox="0 0 230 120" width="215" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<polygon points="48,22 48,96 184,96" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
          '<rect x="48" y="85" width="11" height="11" fill="none" stroke="#1E293B" stroke-width="1.5"/>' +
          '<text x="116" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + base + ' ' + u + '</text>' +
          '<text x="24" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="132" y="52" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      if (kind === 'obtuse') {
        return '<svg viewBox="0 0 260 120" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
          '<polygon points="188,24 134,96 42,96" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>' +
          '<line x1="134" y1="96" x2="188" y2="96" stroke="#64748B" stroke-width="1.4" stroke-dasharray="3,3"/>' +
          '<line x1="188" y1="24" x2="188" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
          '<rect x="178" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base ' + base + ' ' + u + '</text>' +
        '<text x="124" y="66" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
        (slant ? '<text x="176" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
      '</svg>';
    },

    // 3. 梯形（上底、下底、垂直高、可加斜邊干擾）
    trap: function (top, bot, h, slant, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 260 124" width="245" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="74,26 178,26 212,96 40,96" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="74" y1="26" x2="74" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="74" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base menor ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base mayor ' + bot + ' ' + u + '</text>' +
        '<text x="82" y="65" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
        (slant ? '<text x="208" y="64" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
      '</svg>';
    },

    // 4. 立體長方體 / 正方體（寬裕左右邊距，絕不切字）
    cuboid: function (L, W, Hh, unit) {
      var u = unit || 'cm';
      return '<svg viewBox="0 0 270 124" width="250" height="115" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="62,40 172,40 172,98 62,98" fill="#BAE6FD" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polygon points="62,40 94,18 204,18 172,40" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polygon points="172,40 204,18 204,76 172,98" fill="#7DD3FC" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Largo ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Ancho ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Alto ' + Hh + ' ' + u + '</text>' +
      '</svg>';
    },

    // 5. 正方體展開圖（4×3 黑白考卷格網，零劇透同色）
    cubeNet: function (cells) {
      var rects = '';
      cells.forEach(function (c) {
        var x = 20 + c.c * 38, y = 10 + c.r * 38;
        rects += '<rect x="' + x + '" y="' + y + '" width="36" height="36" rx="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
          '<text x="' + (x + 18) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">' + c.t + '</text>';
      });
      return '<svg viewBox="0 0 194 134" width="184" height="126" xmlns="http://www.w3.org/2000/svg">' + rects + '</svg>';
    },

    // 6. 八方向指南針羅盤
    compass8: function (arrowDeg) {
      var cx = 90, cy = 64, r = 42;
      var dirs = [
        [0, 'Norte'], [45, 'Noreste'], [90, 'este'], [135, 'Sureste'],
        [180, 'sur'], [225, 'Suroeste'], [270, 'oeste'], [315, 'Noroeste']
      ];
      var lines = '';
      dirs.forEach(function (d) {
        var rad = ((d[0] - 90) * Math.PI) / 180;
        var x2 = cx + r * Math.cos(rad), y2 = cy + r * Math.sin(rad);
        var lx = cx + (r + 14) * Math.cos(rad), ly = cy + (r + 14) * Math.sin(rad) + 4;
        lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#94A3B8" stroke-width="1.2"/>' +
          '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">' + d[1] + '</text>';
      });
      var arHtml = '';
      if (arrowDeg != null) {
        var arad = ((arrowDeg - 90) * Math.PI) / 180;
        var ax = cx + (r - 6) * Math.cos(arad), ay = cy + (r - 6) * Math.sin(arad);
        arHtml = '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#DC2626" stroke-width="3"/>' +
          '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="3.5" fill="#DC2626"/>';
      }
      return '<svg viewBox="0 0 180 128" width="170" height="120" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.8"/>' +
        lines + arHtml +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#1E293B"/>' +
      '</svg>';
    },

    // 7. 複合棒形圖（純淨無劇透：只有刻度、圖例與並排雙棒）
    compBar: function (cats, n1, v1, n2, v2, yMax, yStep, unit) {
      var x0 = 44, y0 = 104, w = 248, h = 76;
      var grid = '';
      for (var y = 0; y <= yMax; y += yStep) {
        var py = y0 - (y / yMax) * h;
        grid += '<line x1="' + x0 + '" y1="' + py.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + py.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="' + (x0 - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">' + y + '</text>';
      }
      var grpW = w / cats.length;
      var bars = cats.map(function (c, i) {
        var gx = x0 + i * grpW + grpW / 2;
        var h1 = (v1[i] / yMax) * h, h2 = (v2[i] / yMax) * h;
        return '<rect x="' + (gx - 20).toFixed(1) + '" y="' + (y0 - h1).toFixed(1) + '" width="18" height="' + h1.toFixed(1) + '" fill="#0284C7" stroke="#0369A1" stroke-width="1"/>' +
          '<text x="' + (gx - 11).toFixed(1) + '" y="' + (y0 - h1 - 3).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#0369A1">' + v1[i] + '</text>' +
          '<rect x="' + (gx + 2).toFixed(1) + '" y="' + (y0 - h2).toFixed(1) + '" width="18" height="' + h2.toFixed(1) + '" fill="#E11D48" stroke="#BE123C" stroke-width="1"/>' +
          '<text x="' + (gx + 11).toFixed(1) + '" y="' + (y0 - h2 - 3).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#BE123C">' + v2[i] + '</text>' +
          '<text x="' + gx.toFixed(1) + '" y="' + (y0 + 14) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">' + c + '</text>';
      }).join('');
      return '<svg viewBox="0 0 310 128" width="295" height="122" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="166" y="4" width="10" height="10" fill="#0284C7"/><text x="180" y="13" font-size="10" font-weight="800" fill="#1E293B">' + n1 + '</text>' +
        '<rect x="230" y="4" width="10" height="10" fill="#E11D48"/><text x="244" y="13" font-size="10" font-weight="800" fill="#1E293B">' + n2 + '</text>' +
        grid +
        '<line x1="' + x0 + '" y1="22" x2="' + x0 + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="#1E293B" stroke-width="1.8"/>' +
        bars +
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Personas') + '</text>' +
      '</svg>';
    },

    // 8. 天平平衡方程圖
    balance: function (leftTxt, rightTxt) {
      return '<svg viewBox="0 0 260 96" width="245" height="90" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="130,52 114,84 146,84" fill="#CBD5E1" stroke="#334155" stroke-width="1.6"/>' +
        '<line x1="36" y1="52" x2="224" y2="52" stroke="#1E293B" stroke-width="3"/>' +
        '<rect x="34" y="22" width="76" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>' +
        '<text x="72" y="41" text-anchor="middle" font-size="13" font-weight="900" fill="#92400E">' + leftTxt + '</text>' +
        '<rect x="150" y="22" width="76" height="28" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>' +
        '<text x="188" y="41" text-anchor="middle" font-size="13" font-weight="900" fill="#0369A1">' + rightTxt + '</text>' +
      '</svg>';
    }
  };
  H.SVG5 = SVG5;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P5 Topics 01–06（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 01: MATH-P5-01-LARGENUM  多位數與大數估算（萬級與億級）
   - 02: MATH-P5-02-FRACADD   分數（六）：異分母分數加法與減法
   - 03: MATH-P5-03-FRACMUL   分數（七）：分數乘法與交叉約分
   - 04: MATH-P5-04-FRACDIV   分數（八）：分數除法與分數四則混合
   - 05: MATH-P5-05-DEC3      小數（三）：千分位認識與小數、分數互化
   - 06: MATH-P5-06-DECSHIFT  小數（四）：乘以或除以 10、100、1000
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'Tres millones cuatrocientos cinco mil doscientos', 'Tres millones cuatrocientos cincuenta mil doscientos', 'Treinta y cuatro millones cincuenta mil doscientos', 'Tres millones cuatrocientos cero cinco mil doscientos'],
        ['6 080 500', 'Seis millones ochenta mil quinientos', 'Seis millones ochocientos mil quinientos', 'Sesenta millones ochocientos mil quinientos', 'Seis millones ochenta y cinco mil'],
        ['8 500 040', 'Ocho millones quinientos mil cuarenta', 'Ocho millones cincuenta mil cuarenta', 'Ocho millones quinientos mil cuatrocientos', 'Ochenta y cinco millones cuarenta']
      ]);
      return H.mkQ(1, 'Escribe el número de varias cifras « ' + pack[0] + ' » en palabras:',
        pack[1], [pack[2], pack[3], pack[4]], 'Se agrupa en órdenes de unidades (unidades, millares y millones) de tres en tres cifras y se lee cada grupo omitiendo los ceros.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['Veinte millones quinientos mil trescientos', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['Cuarenta y tres millones setenta', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['Setenta millones ochenta y cuatro mil', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » en cifras:',
        pack[1], [pack[2], pack[3], pack[4]], 'Escribe primero los millones, luego completa los millares y las unidades con 3 cifras cada uno (poniendo 0 donde falten), y obtienes ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », ¿en qué posición está la cifra « ' + d + ' »?',
        'Unidades de millón', ['Centenas de millar', 'Decenas de millón', 'Decenas de millar'],
        'Contando desde la derecha, la 7.ª posición corresponde a las unidades de millón, por lo que ' + d + ' representa ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + d + ' », ¿qué valor representa?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' está en las unidades de millón y representa ' + d + ' 000 000(' + d + ' millones).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Descompón ' + num.toLocaleString('en-US') + ' redondeado a las 【decenas de millar】:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Para redondear a las decenas de millar, mira la cifra de los millares « ' + th + ' » (≥ 5, redondea hacia arriba); suma 1 a las decenas de millar y pon 0 en las cifras restantes para obtener ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Descompón ' + num.toLocaleString('en-US') + ' redondeado a las 【centenas de millar】:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Mira la cifra de las decenas de millar « ' + tm + ' » (< 5, redondea hacia abajo); las centenas de millar no cambian y se pone 0 en las últimas cinco cifras para obtener ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'El total de visitantes en Hong Kong en un año fue de ' + num.toLocaleString('en-US') + ' visitantes; redondeado a los 【millones】, ¿cuántos visitantes son aproximadamente?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Mira la cifra de las centenas de millar ' + hm + ' ≥ 5; suma 1 a los millones para obtener ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Descompón ' + (w * 10000).toLocaleString('en-US') + ' expresado en decenas de millar:',
        w + ' decenas de millar', [(w * 10) + ' decenas de millar', H.fmt(w / 10, 1) + ' decenas de millar', (w * 100) + ' decenas de millar'],
        'Quita los últimos 4 ceros para expresarlo en decenas de millar: ' + w + ' decenas de millar.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '¿Cuántas decenas de millar son cien millones? Al escribir « ' + yi + ' centena(s) de millón» en cifras arábigas, después del ' + yi + ' ¿cuántos ceros hay en total?',
        '10000 decenas de millar, con 8 ceros detrás', ['1000 decenas de millar, con 7 ceros detrás', '100 decenas de millar, con 6 ceros detrás', '100000 decenas de millar, con 9 ceros detrás'],
        '1 centena de millón = 100 000 000 = 10000 decenas de millar, con 8 ceros detrás en total.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Ordena los siguientes cuatro números de menor a mayor (solo puntúa si todos son correctos): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Primero compara el número de cifras (6 cifras < 7 cifras); con el mismo número de cifras, compara cifra por cifra empezando por la mayor.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'La biblioteca divide una pared de estanterías en ' + boxes + ' compartimentos de tamaño similar; si uno tiene aproximadamente ' + perBox + ' libros, ¿cuántos libros se estima que hay en toda la pared?',
        'Aprox. ' + est + ' libros', ['Aprox. ' + (perBox + boxes) + ' libros', 'Aprox. ' + (est * 10) + ' libros', 'Aprox. ' + Math.round(est / 2) + ' libros'],
        'Estimación por muestreo de zonas: ' + perBox + ' × ' + boxes + ' = ' + est + ' libros.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Forma el 【mayor】 número de 6 cifras con las tarjetas «0, 2, 5, 7, 8, 9» (usa cada tarjeta solo una vez):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Coloca las cifras de mayor a menor de izquierda a derecha: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Forma el 【menor】 número de 6 cifras con las tarjetas «0, 0, 3, 5, 7, 9» (usa cada tarjeta solo una vez):',
        '300 579', ['003 579', '305 079', '357 900'],
        '¡La primera cifra no puede ser 0! Coloca primero la menor cifra distinta de cero (3) y luego todos los 0 inmediatamente después, obteniendo 300 579.',
        { mode: 'mc', trap: 'La primera cifra del menor número no puede ser 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Descompón ' + num.toLocaleString('en-US') + ' redondeado a las 【decenas de millar】:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        '¡Trampa de acarreo en cadena! Las unidades de millar son 6 (redondea hacia arriba), lo que hace pasar las decenas de millar de 9→10 y luego las centenas de millar de 9→10, llevando hasta los millones para obtener ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Acarreo en cadena con 9 al redondear' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Un número entero redondeado a las 【decenas de millar】 da ' + (k * 10000).toLocaleString('en-US') + '; ¿cuál es el 【mayor】 valor posible del número original?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Para que al redondear hacia abajo dé ' + k + ' decenas de millar, la cifra máxima de los millares es 4 y el resto se llena con 9, así que el mayor es ' + maxOrig.toLocaleString('en-US') + ' (y el menor es ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Hallar el mayor/menor número original a partir del valor aproximado' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, '¿En cuál de los siguientes números no se pronuncia 【ningún «cero»】 al leerlo en voz alta (en chino)?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Lee por períodos de cuatro cifras: 5400 × 10 000 + 3000 (五千四百萬三千: todos los 0 están al final del período de decenas de millar y del período de unidades, ¡no se lee ningún cero!).',
        { mode: 'mc', trap: 'Regla de no leer los 0 finales en cada período de cuatro cifras' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'En el número «12,340,000», ¿qué representa el «12»?',
        'Doce millones (1200 decenas de millar)', ['Ciento veinte mil (12 decenas de millar)', 'Ciento veinte millones', 'Mil doscientos'],
        'La coma agrupa cada 3 cifras; 12,340,000 tiene 8 cifras, que en grupos chinos de 4 cifras son «1234 decenas de millar», así que el 12 representa 12 millones / 1200 decenas de millar (¡no lo confundas por la coma con 12 decenas de millar!).',
        { mode: 'mc', trap: 'Trampa de agrupación de 3 cifras con coma vs. 4 cifras en chino' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'En el número «4 840 000», ¿cuántas veces mayor es el valor del «4» de la izquierda que el del «4» de la derecha?',
        '100 veces', ['10 veces', '1000 veces', '2 veces'],
        'El 4 de la izquierda está en los millones (4 000 000) y el de la derecha en las decenas de millar (40 000); hay 2 posiciones de diferencia, ¡es decir, 100 veces!',
        { mode: 'fill', trap: 'Relación de múltiplo entre cifras iguales en distinta posición' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Un número entero redondeado a las 【decenas de millar】 es aproximadamente ' + base.toLocaleString('en-US') + '; ¿cuál es la diferencia entre su mayor valor posible y su menor valor posible?',
        '9 999', ['10 000', '5 000', '9 000'],
        'El mayor es ' + (base + 4999).toLocaleString('en-US') + ' y el menor es ' + (base - 5000).toLocaleString('en-US') + '; la diferencia es 4999 + 5000 = 9 999.',
        { mode: 'word', trap: 'Diferencia entre el mayor y el menor número original = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Forma el número 【impar】 de 6 cifras más cercano a 700 000 usando «0, 2, 4, 6, 7, 9» (cada tarjeta una sola vez):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Compara los números cercanos a 700 000: 702 469 (diferencia 2 469) vs 697 420 (¡es par, no vale!; el mayor impar que empieza por 6 es 694 207, diferencia 5 793); por tanto, el impar más cercano es 702 469.',
        { mode: 'mc', trap: 'Combinar valor más cercano y condición de par/impar' });
    }
  ];

  // =========================================================================
  // 02. MATH-P5-02-FRACADD：異分母分數加減法（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-02-FRACADD'] = [
    function () { // T01 基本異分母加法（分母成倍數）
      var d1 = H.pick([3, 4, 5]), d2 = d1 * 2;
      var n1 = 1, n2 = H.pick([1, 3]);
      var ans = H.mixedFrac(n1 * 2 + n2, d2);
      return H.mkQ(1, 'Calcula: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (simplifica al máximo)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Reduce a común denominador ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcula: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (simplifica al máximo)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Usa el MCM = ' + den + ' para reducir a común denominador: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcula: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (simplifica al máximo)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Resta con el denominador común y simplifica a fracción irreducible para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Suma los enteros para obtener ' + (w1 + w2) + ', convierte las fracciones a común denominador 3/6 + 2/6 = 5/6; en total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (simplifica al máximo)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12; junto con los enteros (' + w1 + '+' + w2 + '), al reagrupar da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Calcula: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Común denominador 12: 10/12 − 3/12 = 7/12; los enteros ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', dando ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Halla primero el MCM de los tres denominadores para sumarlos a la vez con común denominador y simplifica al máximo para obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' y ' + H.frac(d - n, d);
      return H.mkQ(1, 'Calcula: ' + w + ' − ' + H.frac(n, d) + ' = ? (simplifica al máximo)',
        ans, [w + ' y ' + H.frac(d - n, d), (w - 1) + ' y ' + H.frac(n, d), (w - 1) + ''],
        'Descompón ' + w + ' , pide prestado 1 para escribirlo como ' + (w - 1) + ' y ' + d + '/' + d + ' y luego resta para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Al calcular «1/' + pair[0] + ' + 1/' + pair[1] + ' », ¿qué 【mínimo común denominador】 es más práctico usar?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' y ' + pair[1] + ' tienen como mínimo común múltiplo (MCM) ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Hay una cinta roja de ' + w1 + ' 1/4 m y una cinta azul de ' + w2 + ' 2/3 m; ¿cuántos metros miden las dos cintas juntas?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; en total ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'En la nevera había ' + w + ' 3/4 L de leche fresca; ' + H.pick(H.NAMES) + ' después de beber 2/5 L en el desayuno, ¿cuántos litros de leche quedan?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Común denominador 20: 15/20 − 8/20 = 7/20; quedan ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '¿Cuánto mayor es «5/6» que «3/4»? (Simplifica la respuesta al máximo)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Calcula: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (simplifica al máximo)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        '¡Trampa de resta con llevadas! Como a 3/12 no se le puede restar 8/12, hay que pedir prestado 1 al entero para convertirlo en 15/12 y luego restar (15/12 − 8/12 = 7/12); no inviertas el orden restando el menor al mayor para obtener ' + wrong + '!',
        { mode: 'mc', trap: 'Resta de números mixtos de distinto denominador pidiendo 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Calcula: 4 − (1 1/2 + 3/4) = ? (simplifica al máximo)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Calcula primero el paréntesis: 1 2/4 + 3/4 = 2 1/4; luego 4 − 2 1/4 = 1 3/4 (¡no olvides el paréntesis ni calcules por error 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Prioridad de paréntesis y suma tras signo menos' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' tiene una mochila de 2 3/5 kg, 【más ligera】 que la mochila de ' + p[1] + ' por 3/4 kg. ¿Cuántos kg pesa la mochila de ' + p[1] + '?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        '¡Trampa de comparación inversa! ' + p[0] + ' lleva menos peso, así que ' + p[1] + ' lleva más peso y hay que sumar: 2 12/20 + 15/20 = 3 7/20 kg (¡no restes solo por leer «más ligera»!).',
        { mode: 'word', trap: 'Comparación inversa: A pesa X menos que B, hallar B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Al calcular «2/5 + 1/3», alguien sumó numerador con numerador y denominador con denominador y obtuvo «3/8». ¿La respuesta correcta es mayor o menor que «3/8»? ¿Por cuánto?',
        'Mayor, por 43/120', ['Son iguales', 'Menor, por 1/15', 'Mayor, por 11/15'],
        'Correcto: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120. No se pueden sumar los denominadores directamente.',
        { mode: 'mc', trap: 'Desmontar el error de sumar numeradores y denominadores por separado' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Estudió Lengua 1 1/4 horas y Matemáticas 40 minutos. ¿Cuántas 【horas】 estudió en total? (Exprésalo como número mixto irreducible)',
        '1 11/12 horas', ['1 41/60 horas', '2 1/12 horas', '1 3/4 horas'],
        'Convierte primero 40 minutos a horas: 40/60 = 2/3 horas; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 horas.',
        { mode: 'word', trap: 'Mezcla de unidades entre fracciones de hora y minutos' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Calcula: 5/12 + 1/4 = ? (La fracción debe simplificarse al máximo)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, pero en Primaria (4.º curso en adelante) es obligatorio simplificar al máximo para obtener 2/3 (escribir 8/12 resta puntos o vale 0).',
        { mode: 'mc', trap: 'El resultado fraccionario debe reducirse a fracción irreducible' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Una cinta mide 5 m de largo. La primera vez se cortan 1 5/6 m, y la segunda vez se corta 1/4 m más que la primera. ¿Cuántos metros quedan de cinta? (Debes usar paréntesis en la expresión)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Segunda vez cortada: 1 5/6 + 1/4 = 2 1/12 m; queda = 5 - (1 5/6 + 2 1/12) = 5 - 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Comparación encadenada de varios pasos + expresión con paréntesis' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Cálculo rápido: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 - 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Usa la propiedad conmutativa de la suma para agrupar denominadores iguales: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 - 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Cálculo rápido agrupando fracciones con igual denominador' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Calcula: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Simplifica primero el número entero con el denominador: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', y luego multiplica por el numerador para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (Simplifica en cruz primero y expresa la respuesta como fracción irreducible)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Simplifica en cruz numeradores y denominadores antes de multiplicar; la fracción irreducible es ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Calcula: ' + w + ' y ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Convierte primero el número mixto en fracción impropia ' + (w * d + n) + '/' + d + ', y al simplificar con ' + k + ' se obtiene ' + ans + ' (¡nunca multipliques solo las partes enteras!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Convierte el número mixto en fracción impropia, simplifica en cruz y calcula para obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Debes convertir ambos números mixtos en fracciones impropias antes de simplificar en cruz y multiplicar (¡no multipliques enteros por enteros y fracciones por fracciones!), y se obtiene ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Al multiplicar tres fracciones seguidas, puedes simplificar en cruz los factores iguales de una vez y obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'En el rincón de lectura hay ' + tot + ' libros de cuentos, de los cuales ' + H.frac(num, den) + ' son libros en chino. ¿Cuántos libros en chino hay?',
        ans + ' libros', [(tot - ans) + ' libros', (ans + 4) + ' libros', Math.round(tot / den) + ' libros'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' libros.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' horas, ¿a cuántos minutos equivalen?',
        f[2] + ' minutos', [(f[2] + 10) + ' minutos', (60 - f[2]) + ' minutos', (f[0] * 10) + ' minutos'],
        '1 hora = 60 minutos: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minutos.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Un lienzo rectangular mide 2 1/2 m de largo y 1 1/2 m de ancho. ¿Cuál es su área en m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (¡no calcules por error 2×1 y 1/2×1/2 para obtener 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Sin calcular, decide cuál de las siguientes operaciones tiene un producto «menor que» 3/5.',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Al multiplicar por una fracción propia menor que 1 (4/7), el producto es menor que el número original; al multiplicar por un número mayor que 1, aumenta.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Hay ' + tot + ' euros de paga. Después de gastar 3/8 del total en material escolar, ¿cuántos euros quedan?',
        ans + ' €', [(tot - ans) + ' €', (ans - 5) + ' €', (tot / 8) + ' €'],
        'La parte restante es 1 - 3/8 = 5/8; quedan ' + tot + ' × 5/8 = ' + ans + ' $.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Cada paquete de arroz pesa 3/4 kg. Si hay ' + H.pick(H.ADULTS) + ' Compró ' + bags + ' paquetes, ¿cuántos kg pesan en total?',
        H.mixedFrac(bags * 3, 4) + ' kilogramos', [H.mixedFrac(bags, 4) + ' kilogramos', (bags + 3) + ' kilogramos', (ans + 1) + ' kilogramos'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg. Para', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kilogramos';
      return H.mkQ(2, 'Una caja de fresas pesa ' + tot + ' kg. La familia se comió «1/4 kg» (¡fíjate en la unidad!). ¿Cuántos kg quedan?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 1/4 kg'],
        '¡Trampa de enunciado clásica! «1/4 kg» lleva unidad y representa un peso concreto, así que debes restar: ' + tot + ' − 1/4 = ' + ans + ' (solo si no llevara «kg» se multiplicaría para calcular ' + wrong + '!)。',
        { mode: 'mc', trap: 'Fracciones: «con unidad (resta)» frente a «sin unidad (multiplicación)»' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Al calcular «2 1/2 × 2 1/2», escribió «2×2 + 1/2×1/2 = 4 1/4». ¿Cuánto mayor es la respuesta correcta que su respuesta errónea?',
        '2', ['0 (lo calculó bien)', '1 3/4', '1'],
        'Correcto: 5/2 × 5/2 = 25/4 = 6 1/4; es 2 unidades mayor que 4 1/4 (¡para multiplicar números mixtos hay que pasarlos primero a fracción impropia!).',
        { mode: 'mc', trap: 'En la multiplicación de números mixtos no se multiplican por separado enteros y fracciones' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Hay un cómic de ' + tot + ' páginas. El primer día se leyó 1/3 del libro y el segundo día 1/4 «de lo que quedaba». ¿Cuántas páginas se leyeron el segundo día?',
        day2 + ' páginas', [(tot / 4) + ' páginas', (tot / 3) + ' páginas', (tot / 2) + ' páginas'],
        'Después del primer día quedan ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' páginas; el segundo día se leen ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' páginas (¡nunca calcules directamente con ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Fracción «de lo que queda»' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Cada lata pesa 3/8 kg. Si se compra «una docena» de latas iguales, ¿cuántos kg pesan en total?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Dato oculto «una docena = 12 unidades»: 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Dato oculto: una docena = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Calcula: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Aplica la propiedad distributiva y simplifica cada término: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Propiedad distributiva de la multiplicación de fracciones' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Calcula: 5/6 - 1/6 × 3 = ? (fracción irreducible)',
        '1/3', ['2', '2/3', '1/2'],
        '¡Trampa de jerarquía de operaciones! Multiplica primero 1/6 × 3 = 1/2, y luego resta 5/6 - 3/6 = 2/6 = 1/3 (¡no restes primero para obtener 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Multiplicar antes de restar para evitar operar de izquierda a derecha' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Un depósito tenía ' + tot + ' L de agua. Por la mañana se usó 1/4 del total y por la tarde 1/3 «de lo que quedaba». ¿Cuántos L de agua quedan al final? (Debes usar paréntesis en la expresión)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Operación: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Multiplicación encadenada de fracciones sobre el resto' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Cálculo rápido: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Saca el factor común ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Cálculo rápido sacando factor común con fracciones' });
    }
  ];

  // =========================================================================
  // 04. MATH-P5-04-FRACDIV：分數除法與分數四則混合（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-04-FRACDIV'] = [
    function () { // T01 整數除以真分數（乘倒數）
      var a = H.pick([6, 8, 9, 12]), n = H.pick([2, 3]), d = n + H.pick([1, 2]);
      if (a % n !== 0) a = n * 4;
      var ans = (a * d) / n;
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Dividir entre una fracción equivale a multiplicar por su inversa: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Calcula: ' + n + '/' + d + ' ÷ ' + k + ' = ? (simplifica al máximo)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Dividir entre ' + k + ' equivale a multiplicar por 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Mantén igual el dividendo, cambia «÷» por «×», invierte el divisor y simplifica para obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Convierte primero el número mixto en fracción impropia, multiplica por la inversa del entero y simplifica para obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Calcula: ' + pack[0] + ' = ? (simplifica al máximo)', pack[1], [pack[2], pack[3], pack[4]],
        'Convierte ambos números mixtos en fracciones impropias, multiplica por la inversa y simplifica para obtener ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, '¿Cuál es la fracción inversa del número mixto « ' + pair[0] + ' »?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Convierte primero el número mixto en fracción impropia e intercambia numerador y denominador para obtener la inversa ' + pair[1] + ' (el producto de ambos números siempre es 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Una tienda tiene ' + tot + ' kg de arroz. Si se empaquetan de a ' + cap[0] + '/' + cap[1] + ' kg por bolsa, ¿cuántas bolsas exactas se llenan?',
        bags + ' bolsas', [(bags + 2) + ' bolsas', (bags - 1) + ' bolsas', Math.round(bags / 2) + ' bolsas'],
        'Número de bolsas = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' bolsas.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Calcula: 3/4 × 2/5 ÷ 3/10 = ? (fracción irreducible)',
        '1', ['9/100', '2', '1/2'],
        'Pasa todo a multiplicación: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Calcula: 1/2 + 3/4 ÷ 3/2 = ? (fracción irreducible)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Divide primero 3/4 × 2/3 = 1/2, y luego suma 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Calcula: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Calcula primero el paréntesis 4/6 + 1/6 = 5/6, y al dividir entre 5/6 da 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'El área de un parterre rectangular es 3 3/4 m² y su largo mide 2 1/2 m. ¿Cuántos metros mide su ancho?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Ancho = área ÷ largo = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, '¿Cuál de las siguientes operaciones da un resultado «mayor que» 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Dividir entre una fracción propia menor que 1 (2/3) equivale a multiplicar por una inversa mayor que 1 (3/2): ¡el cociente siempre es mayor que el número original!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' Se reparten 2 L de zumo llenando botellas de 3/5 L cada una. ¿Cuántas botellas llenas se obtienen como máximo y cuántos L de zumo sobran?',
        '3 botellas y sobra 1/5 L', ['3 botellas y sobra 1/3 L', '4 botellas y sobran 0 L', '3 botellas y sobran 2/5 L'],
        '¡Trampa clásica! 2 ÷ 3/5 = 3 1/3 botellas, donde «1/3» significa 1/3 de botella y no 1/3 L. Lo que sobra en realidad es 2 - 3 × 3/5 = 1/5 L (o 1/3 × 3/5 = 1/5 L).',
        { mode: 'mc', trap: 'Trampa del resto al dividir fracciones (1/3 de botella ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Calcula: 3/4 ÷ 1/2 ÷ 3/2 = ? (fracción irreducible)',
        '1', ['2 1/4', '9/16', '1/2'],
        'De izquierda a derecha, convierte ambos divisores multiplicando por sus inversas: 3/4 × 2/1 × 2/3 = 1 (la división no es asociativa, ¡no calcules primero 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'En divisiones seguidas de fracciones no se pueden agrupar los dos últimos términos' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Se han leído 3/5 de un libro de cuentos, que son exactamente ' + part + ' páginas. ¿Cuántas páginas tiene el libro en total?',
        tot + ' páginas', [H.fmt(H.rd(part * 3 / 5, 1)) + ' páginas', (tot - part) + ' páginas', (part + 20) + ' páginas'],
        'Para hallar el total a partir de una parte se usa la división: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' páginas (¡no multipliques directamente por 3/5!).',
        { mode: 'fill', trap: 'Hallar el total a partir de una fracción conocida' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Sobre el concepto de «inverso», ¿cuál de las siguientes afirmaciones es [INCORRECTA]?',
        'El inverso de 0 es 0',
        ['El inverso de 1 es 1', 'El inverso de una fracción propia siempre es mayor que 1', 'Al multiplicar dos números inversos entre sí, el producto siempre es 1'],
        'Ningún número multiplicado por 0 da 1 (y el denominador no puede ser 0), ¡por eso 0 no tiene inverso!',
        { mode: 'mc', trap: 'El 0 no tiene inverso' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Al caminar 3 km se tardan 3/4 de hora. En promedio, ¿cuántas horas se necesitan [por cada 1 km]?',
        '1/4 de hora', ['4 horas', '2 1/4 horas', '3/4 de hora'],
        '¡Lee bien la unidad pedida: son «horas»! Para hallar horas, pon las «horas» como dividendo: 3/4 ÷ 3 = 1/4 de hora (¡3 ÷ 3/4 = 4 son 4 km por hora!).',
        { mode: 'mc', trap: 'Problemas de reducción a la unidad con fracciones: distinguir dividendo y divisor' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Al calcular «2/3 ÷ 4/5», ¿cuál de las siguientes expresiones convertidas es [CORRECTA]?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Regla para dividir fracciones: «el primero no cambia, ÷ pasa a ×, el segundo se invierte»; solo el divisor 4/5 se invierte a 5/4.',
        { mode: 'mc', trap: 'No inviertas nunca el dividendo' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Un equipo de obras construye un carril bici; ya ha completado 3/8 del total y aún quedan ' + left + ' km sin construir. ¿Cuál es la longitud total del carril bici en km? (Debes usar paréntesis en la operación)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Los ' + left + ' km restantes corresponden a (1 − 3/8) = 5/8 del total; longitud total = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Hallar el total a partir de la cantidad restante' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Calcula: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (simplifica a fracción irreducible)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Dentro del paréntesis: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; luego divide: 7/4 × 8/7 = 2; por último suma 1/2 y da 2 1/2.',
        { mode: 'word', trap: 'Operación combinada: resta con llevada de números mixtos + división por inverso + suma' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'En el número decimal «4.18 ' + d + ' », la cifra « ' + d + ' »?',
        'Milésimas', ['Centésimas', 'Décimas', 'Diezmilésimas'],
        'La 1.ª cifra tras el punto decimal son las décimas, la 2.ª las centésimas y la 3.ª las milésimas.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'En «7.05 ' + d + ' », la cifra « ' + d + ' », ¿qué valor representa?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' está en las milésimas y representa ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '¿Cuál es la lectura correcta del número decimal «12.045»?',
        'Doce punto cero cuatro cinco', ['Doce punto cero cuarenta y cinco', 'Doce punto cuatro cinco', 'Uno dos punto cero cuatro cinco'],
        'La parte entera se lee normalmente como «doce» y la parte decimal debe leerse cifra a cifra como «cero cuatro cinco», no «cuarenta y cinco».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Convierte la fracción ' + n + '/8 a número decimal:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (de memoria: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Convierte el número mixto ' + w + ' y ' + pair[0] + '/' + pair[1] + ' a número decimal:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'La parte entera no cambia; convierte la fracción a decimal y únelas para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Convierte el número decimal ' + pair[0] + ' a fracción irreducible:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, y al simplificar a fracción irreducible da ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Convierte el número decimal ' + pair[0] + ' a fracción irreducible:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Divide numerador y denominador entre su MCD para simplificar a fracción irreducible, y da ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Convierte el número decimal ' + (w + pair[0]) + ' a número mixto irreducible:',
        w + ' y ' + pair[1], [w + ' 1/2', (w + 1) + ' y ' + pair[1], pair[1]],
        'La parte entera se escribe como ' + w + ', y la parte decimal ' + pair[0] + ' se convierte en ' + pair[1] + ', que juntos se escriben como ' + w + ' y ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Calcula: 4.325 + 1.875 = ? (omite los ceros innecesarios al final)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200; quitando los ceros finales se escribe 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Descompón ' + ml + ' mL a L (en forma decimal):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Una bolsa de manzanas pesa ' + g + ' g. ¿Cuántos kg pesa? (en forma decimal)',
        ans + ' kilogramos', [H.fmt(g / 100, 2) + ' kilogramos', (g * 1000) + ' kilogramos', H.fmt(g / 10, 1) + ' kilogramos'],
        g + ' ÷ 1000 = ' + ans + ' kg. Para', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Convierte la fracción ' + pair[0] + ' a número decimal (redondea a dos cifras decimales):',
        pair[1], [pair[2], pair[3], pair[4]], 'Divide hasta la tercera cifra decimal y redondea, obteniendo ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Ordena de mayor a menor estos cuatro decimales (todo correcto para puntuar): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Iguala a tres cifras decimales para comparar: 0.405 > 0.400 > 0.399 > 0.049 (¡no creas que tener más cifras significa ser mayor!).',
        { mode: 'mc', trap: 'Más cifras decimales no significa mayor valor' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Ordena de menor a mayor «3/8, 0.38, 2/5, 0.308» (todo correcto para puntuar):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Convierte todos a tres decimales: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Ordenar fracciones y decimales de tres cifras mezclados' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Al redondear «3.996» a las [centésimas] (dos cifras decimales), ¿cuál es la escritura correcta?',
        '4.00', ['4', '3.99', '3.90'],
        'El 6 de las milésimas provoca llevadas en cadena y da 4.00; al redondear a las centésimas, ¡los dos ceros finales indican precisión y deben conservarse como 4.00!',
        { mode: 'mc', trap: 'Al aproximar, conservar los ceros finales significativos' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Calcula: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Completa 10 con ceros como 10.000 y resta con llevadas encadenadas: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Resta de entero menos decimal de tres cifras completando con ceros' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Escribe « ' + kg + ' kg ' + g + ' g» en kg (como decimal):',
        ans + ' kilogramos', [kg + '.' + g + ' kilogramos', (kg * 1000 + g) + ' kilogramos', kg + '.00' + g + ' kilogramos'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, así que en total es ' + ans + ' kg (no olvides el 0 de las décimas escribiendo ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Olvidar el 0 de las décimas al convertir unidades compuestas a tres decimales' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'El número decimal « ' + d + ' » ¿cuántos 0.001 (milésimas) hay en total?',
        cnt + ' manzanas', [Math.round(d * 100) + ' manzanas', Math.round(d * 10) + ' manzanas', '5 números'],
        d + ' ÷ 0.001 = ' + cnt + ' (¡no mires solo la cifra de las milésimas para responder 0 o 5!).',
        { mode: 'fill', trap: 'Total de milésimas que contiene un número' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, '¿Cuál de los siguientes números está entre «3/8» y «2/5»?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 y 2/5 = 0.400; solo 0.385 está entre 0.375 y 0.400.',
        { mode: 'mc', trap: 'Comparar fracciones convirtiéndolas a decimales' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Un decimal de tres cifras redondeado a las centésimas da 2.50. ¿Cuál es la diferencia entre su mayor y su menor valor posible?',
        '0.009', ['0.01', '0.005', '0.004'],
        'El mayor es 2.504 y el menor es 2.495; la diferencia es 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Diferencia entre los límites de un decimal de tres cifras redondeado' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Calcula: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Al multiplicar por 10, el punto decimal se mueve 1 lugar a la derecha y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Calcula: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Al multiplicar por 100, el punto decimal se mueve 2 lugares a la derecha (añadiendo 0 si faltan cifras) y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Calcula: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Al multiplicar por 1000, el punto decimal se mueve 3 lugares a la derecha (añadiendo 0 si faltan) y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Al dividir entre 10, el punto decimal se mueve 1 lugar a la izquierda y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Al dividir entre 100, el punto decimal se mueve 2 lugares a la izquierda (añadiendo 0 delante si faltan) y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Calcula: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Al dividir entre 1000, el punto decimal se mueve 3 lugares a la izquierda y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = ¿cuántos cm?', ans + ' centímetros',
        [H.fmt(m * 10, 2) + ' centímetros', H.fmt(m * 1000, 1) + ' centímetros', H.fmt(m / 100, 4) + ' centímetros'],
        '1 m = 100 cm; de mayor a menor se multiplica por 100: ' + m + ' × 100 = ' + ans + ' centímetros.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = ¿cuántos m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'De menor a mayor se divide entre 100: ' + cm + ' ÷ 100 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Un sendero mide ' + km + ' km. ¿Cuántos m mide?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' metros.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Una pila de 100 hojas de papel iguales mide en total ' + thick + ' cm de grosor. ¿Cuál es el grosor medio de 1 hoja en cm?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Completa con el número adecuado: 0.72 × □ = 720. ¿Qué número representa □?',
        '1000', ['100', '10', '10000'],
        'El punto decimal de 0.72 se mueve 3 lugares a la derecha para convertirse en 720, así que se multiplica por 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Cada carpeta cuesta ' + H.money(p) + '; si el colegio pide 100, ¿cuánto debe pagar en total?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Calcula: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Trampa: multiplicar por 0.01 (es decir, 1/100) hace el valor más pequeño; el punto decimal se mueve 2 lugares a la [IZQUIERDA] y da ' + ans + ' (¡no muevas a la derecha solo por ver el signo ×!).',
        { mode: 'mc', trap: 'Multiplicar por 0.01 mueve el punto decimal 2 lugares a la izquierda' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Trampa: dividir entre 0.01 equivale a multiplicar por 100; el punto decimal se mueve 2 lugares a la [DERECHA] y da ' + ans + '!',
        { mode: 'mc', trap: 'Dividir entre 0.01 mueve el punto decimal 2 lugares a la derecha' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Descompón ' + a + ' multiplicado primero por 100 y luego dividido entre 1000, ¿qué número da al final?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 lugares a la derecha y 3 a la izquierda = desplazamiento neto de 1 lugar a la izquierda, y da ' + ans + '。',
        { mode: 'fill', trap: 'Desplazamiento neto en movimientos sucesivos del punto decimal' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Descompón ' + m + ' m a [milímetros (mm)]:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '¡1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (¡no multipliques solo por 100!).',
        { mode: 'fill', trap: 'Convertir m directamente a mm multiplicando por 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Convierte el área de ' + m2 + ' metros cuadrados (m²) a centímetros cuadrados (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        '¡El factor de conversión de área es 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (¡no multipliques por 100 por error!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (no 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Calcula: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Multiplica numerador y denominador por 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Convertir dividir entre 500 en dividir entre 1000 y mover el punto' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Al mover el punto decimal de un número un lugar a la derecha, el nuevo número es mayor que el original por ' + H.fmt(diff) + '. ¿Cuál era el número original?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '¡Mover el punto decimal 1 lugar a la derecha lo multiplica por 10, así que excede al original en (10 − 1) = 9 veces! Número original = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Problema de diferencia al mover el punto 1 lugar a la derecha (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Al mover el punto decimal de un número un lugar a la izquierda, la suma del nuevo número y el original es ' + H.fmt(sum) + '. ¿Cuál era el número original?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        '¡Si el nuevo número es 1 parte y el original es 10 partes, suman 11 partes! Nuevo número = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', número original = ' + orig + '。',
        { mode: 'word', trap: 'Problema de suma al mover el punto 1 lugar a la izquierda (÷ 11)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P5 Topics 07–12（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 07: MATH-P5-07-DECMUL     小數（五）：小數乘法（積的小數位數鐵律）
   - 08: MATH-P5-08-ALGEXPR    代數符號與代數式（列代數式與求值）
   - 09: MATH-P5-09-EQUATION1  簡易方程（一）：一步方程與天平平衡原理
   - 10: MATH-P5-10-PARAAREA   面積（三）：平行四邊形的面積
   - 11: MATH-P5-11-TRIAREA    面積（四）：三角形的面積（雙拼旋轉法）
   - 12: MATH-P5-12-TRAPAREA   面積（五）：梯形的面積與組合多邊形
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 07. MATH-P5-07-DECMUL：小數乘法（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-07-DECMUL'] = [
    function () { // T01 一位小數 × 整數
      var a = H.ri(12, 48);
      if (a % 10 === 0) a += 3;
      var k = H.ri(3, 8);
      var v = H.rd((a / 10) * k, 1);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Primero calcula con enteros ' + a + ' × ' + k + ' = ' + (a * k) + '; el producto tiene 1 cifra decimal y da ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Calcula: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Calcula primero ' + a + ' × ' + k + ' = ' + (a * k) + ', y luego coloca 2 cifras decimales desde la derecha para obtener ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Calcula: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Cada factor tiene 1 cifra decimal, así que el producto tiene 1 + 1 = 2 cifras decimales: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Sin calcular el resultado exacto, determina cuántas cifras decimales tendrá el producto de « ' + a + ' × ' + b + ' ».',
        '3 cifras decimales', ['2 cifras decimales', '4 cifras decimales', '1 cifra decimal'],
        a + ' tiene 2 cifras decimales, ' + b + ' tiene 1 cifra decimal, y el producto de sus últimas cifras no es 0, por lo que el producto tiene 2 + 1 = 3 cifras decimales.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Sabiendo que ' + a + ' × ' + b + ' = ' + prod + ', sin hacer la operación en vertical, escribe directamente el resultado de ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Entre los dos factores hay 1 + 2 = 3 cifras decimales; mueve el punto decimal de ' + prod + ' 3 lugares a la izquierda para obtener ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Compró ' + qty + ' piezas ' + item + ', cada unidad cuesta ' + price.toFixed(1) + ' dólares. ¿Cuántos dólares debe pagar en total?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' $.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Calcula: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', el producto debe tener 1 + 2 = 3 cifras decimales; como faltan cifras, añade ceros delante para obtener ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Una cartulina rectangular mide ' + L + ' cm de largo y ' + W + ' cm de ancho. ¿Cuál es su área en cm²?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Área del rectángulo = largo × ancho = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Sin calcular, indica cuál de las siguientes expresiones tiene un producto «menor que ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Cuando un número positivo se multiplica por un decimal menor que 1 (' + b + '), el producto es menor que el número original.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Calcula ' + a + ' × ' + b + ', redondeando la respuesta a las «décimas»:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'El producto exacto es ' + exact + '; observando la cifra de las centésimas para redondear a las décimas se obtiene ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, '¿Cuál de los siguientes números se acerca más a la estimación de « ' + a + ' × ' + b + ' »?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Descompón ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', y el producto estimado es aproximadamente ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Usa la propiedad conmutativa de la multiplicación para calcular fácilmente: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Primero agrupa para formar 1 (0.25 × 4 = 1 o 0.125 × 8 = 1), y luego multiplica por ' + mid + ', para obtener ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 cifra decimal'],
        [2.5, 0.4, '1', '0 cifras decimales (número entero)'],
        [0.16, 0.25, '0.04', '2 cifras decimales']
      ]);
      return H.mkQ(2, 'Calcula « ' + pack[0] + ' × ' + pack[1] + ' ». Después de quitar los ceros innecesarios del final, ¿cuál es la respuesta más simple?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' termina en 0; al quitar los ceros finales innecesarios queda ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Cifras decimales tras eliminar ceros finales' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Compró ' + q + ' paquetes ' + s + ', cada paquete cuesta ' + p.toFixed(1) + ' dólares. Pagó con un billete de 50 dólares. ¿Cuánto cambio debe recibir?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Precio total = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' dólares; cambio = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' dólares (no respondas solo el precio total).',
        { mode: 'fill', trap: 'Olvidar restar el total para hallar el cambio' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['tartaleta de huevo', 'pan', 'zumo', 'manzana']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'una docena' : 'media docena';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' compró en la tienda « ' + lbl + '"' + snack + ', cada uno cuesta ' + unitP.toFixed(1) + ' dólares. ¿Cuántos dólares debe pagar en total?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Es decir, ' + cnt + ' unidades; debe pagar ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' $.',
        { mode: 'fill', trap: 'Cantidad implícita (docena / media docena)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Una cinta mide ' + lenM + ' m; para hacer 1 lazo se necesita una cinta. Para hacer ' + n + ' lazos, ¿cuántos «centímetros» de cinta se necesitan en total?',
        cmAns + ' centímetros', [H.fmt(H.rd(lenM * n, 2), 2) + ' centímetros', (cmAns / 10) + ' centímetros', (cmAns * 10) + ' centímetros'],
        'Primero halla la longitud total: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' metros = ' + cmAns + ' cm (¡fíjate en que la pregunta pide centímetros!).',
        { mode: 'fill', trap: 'Conversión de unidades entre metros y centímetros' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Cálculo rápido: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Saca el factor común ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Agrupación con la propiedad distributiva de la multiplicación' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'En la frutería las manzanas cuestan ' + pApple.toFixed(1) + ' dólares por kilogramo, y en la tienda de al lado los chocolates cuestan ' + pChoc.toFixed(1) + ' $. ' + name + ' solo compró ' + kg + ' kg de manzanas. ¿Cuánto debe pagar?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'El precio del chocolate es información sobrante; precio total de las manzanas = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' $.',
        { mode: 'fill', trap: 'Distracción por información sobrante' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema con operación) ' + name + ' compró en la librería ' + n1 + ' libros de cuentos (a ' + p1.toFixed(1) + ' dólares cada uno) y ' + n2 + ' cuadernos de ejercicios (a ' + p2.toFixed(1) + ' dólares cada uno). Si paga 100 dólares, ¿cuánto cambio debe recibir? (Debes escribir la expresión con paréntesis)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Operación: 100 − (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' $.',
        { mode: 'word', trap: 'Multiplicación mixta con decimales y cambio usando paréntesis' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Problema de planteamiento) Un taxi cobra 29 dólares por los primeros 2 km, y 1.9 dólares adicionales por cada 0.2 km siguientes (cualquier fracción menor a 0.2 km se cuenta como 0.2 km). El Sr. García viajó exactamente ' + totalKm + ' km. ¿Cuánto debe pagar en total por el trayecto?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Distancia adicional = ' + totalKm + ' − 2 = ' + extraKm + ' km, que son ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' tramos de cobro; tarifa = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' $.',
        { mode: 'word', trap: 'En tarifas por tramos hay que restar los kilómetros iniciales' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Expresa de la forma algebraica más simple « ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'En las expresiones algebraicas el número se escribe delante de la letra y se omite el signo «×», escribiéndose ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Usa una expresión algebraica para representar «repartir ' + v + ' caramelos se reparten en partes iguales entre ' + k + ' estudiantes, ¿cuántos recibe cada uno?» :',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'En álgebra la división suele escribirse en forma de fracción: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Hay ' + v + ' $, ' + p[1] + ' frente a ' + p[0] + ' más ' + d + ' $. ' + p[1] + ', ¿cuántos dólares tiene?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'Respecto a ' + v + ' , aumentado en ' + d + ', se expresa como ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' tenía ' + tot + ' piezas ' + item + ', y después de comer ' + v + ' unidades, ¿cuántas quedan?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Cantidad restante = inicial - comida = ' + tot + ' − ' + v + ' (no lo escribas al revés como ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Cada ' + item + ' cuesta ' + p + ' dólares; si compras ' + v + ' unidades, ¿cuánto debes pagar en total?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Precio total = precio unitario × cantidad = ' + p + ' × ' + v + ' = ' + p + v + ' $.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' multiplicado por ' + k + ' más ' + b + ' » ¿qué expresión algebraica se obtiene?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Primero multiplica y luego suma: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Si a = ' + x + ', halla el valor de la expresión algebraica ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a significa ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (¡no juntes las cifras para formar un número de dos dígitos!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Si y = ' + x + ', halla el valor de ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Sustituye y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Si m = ' + x + ', halla m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Calcula primero la división: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Simplifica la expresión algebraica: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' veces ' + v + ' más ' + b + ' veces ' + v + ' equivale a ' + (a + b) + ' veces ' + v + ', es decir, ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Simplifica la expresión algebraica: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'El término ' + v + ' equivale a 1 ' + v + ', por lo tanto 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'El lado de un cuadrado mide ' + v + ' centímetros, ¿cuál es su perímetro en centímetros?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Un cuadrado tiene 4 lados iguales; perímetro = ' + v + ' × 4 = 4' + v + ' centímetros.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' tenía ' + v + ' caramelos, y luego compra ' + d + ' caramelos más; después reparte todos los caramelos en partes iguales en ' + n + ' grupos. ¿Cuántos caramelos hay en cada grupo?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Primero debes sumar el total y ponerlo entre paréntesis antes de dividir entre ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Omitir paréntesis causa un orden de operaciones incorrecto' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Compró ' + cnt + ' piezas ' + item + ', cada unidad cuesta ' + v + ' dólares; si paga con ' + paid + ' €. ¿Cuánto cambio debe recibir?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'El gasto total es ' + cnt + v + ' dólares; cambio = pago - gasto total = ' + paid + ' − ' + cnt + v + ' $.',
        { mode: 'mc', trap: 'Orden invertido al calcular el cambio' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'De tres números enteros consecutivos, el número del «medio» es ' + v + '. ¿Cuál es la suma de estos tres enteros consecutivos?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Los tres números son (' + v + ' − 1), ' + v + ', (' + v + ' + 1); al sumarlos, -1 y +1 se cancelan, por lo que la suma = 3 ' + v + '。',
        { mode: 'mc', trap: 'Simplificar números consecutivos usando el número central' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' tiene ' + v + ' años este año, ' + p[1] + ' frente a ' + p[0] + ' es mayor por ' + diff + ' años. ' + yrs + ' años después, ' + p[1] + ' ¿cuántos años tendrá?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' tiene este año (' + v + ' + ' + diff + ') años, ' + yrs + ' años después se suma ' + yrs + ', dando ' + v + ' + ' + (diff + yrs) + ' años.',
        { mode: 'mc', trap: 'Combinación de diferencia de edad y paso del tiempo' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Un rectángulo mide ' + v + ' cm de largo y ' + w + ' cm de ancho. ¿Cuál es su perímetro en cm?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Perímetro del rectángulo = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (¡no multipliques solo el largo por 2 olvidando multiplicar el ancho por 2!).',
        { mode: 'mc', trap: 'Olvidar multiplicar el ancho por 2 en el perímetro del rectángulo' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Si a = ' + x + ', b = ' + y + ', halla el valor de ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Calcula primero dentro del paréntesis: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', y luego multiplica por ' + k + ' para obtener ' + ans + '。',
        { mode: 'fill', trap: 'Olvidar multiplicar el segundo término al distribuir el paréntesis' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Problema de planteamiento) En una caja hay y cuentas azules, y la cantidad de cuentas rojas es ' + k + ' veces la de azules más ' + b + ' cuentas. (1) Expresa mediante una expresión algebraica en su forma más simple cuántas cuentas hay en total en la caja; (2) cuando y = ' + x + ' , ¿cuántas cuentas hay en total? (Responde solo el valor numérico de la parte (2))',
        tot + ' puntos', [(k * x + b) + ' puntos', ((k + 1) * x - b) + ' puntos', (k * (x + b) + x) + ' puntos'],
        '(1) Total = y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' cuentas; (2) sustituyendo y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' puntos.',
        { mode: 'word', trap: 'Olvidar sumar las cuentas azules al reducir términos semejantes' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Problema de planteamiento) Se forman cuadrados conectados con cerillas: 1 cuadrado usa 4 cerillas, 2 usan 7 cerillas, 3 usan 10 cerillas, y así sucesivamente; formar n cuadrados requiere (3n + 1) cerillas. Si se quieren formar ' + n + ' cuadrados conectados, ¿cuántas cerillas se necesitan en total?',
        ans + ' lápices', [(4 * n) + ' lápices', (3 * n) + ' lápices', (3 * n + 4) + ' lápices'],
        'Sustituye n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' cerillas (los cuadrados adyacentes comparten 1 lado, no se puede usar 4n directamente).',
        { mode: 'word', trap: 'Error al usar 4n en el patrón geométrico' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Observa la balanza en equilibrio y resuelve la ecuación: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Resta en ambos lados de la balanza ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Resuelve la ecuación: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'A ambos lados de la ecuación, suma ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Observa la balanza en equilibrio y resuelve la ecuación: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Divide ambos lados de la balanza entre ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Resuelve la ecuación: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Multiplica ambos lados de la ecuación por ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, '¿Cuál de las siguientes expresiones es una «ecuación»?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Una ecuación debe tener una «incógnita» y un «signo igual (=)»; solo ' + a + 'x = ' + b + ' cumple esta condición.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, '¿Cuál de los siguientes valores es la solución de la ecuación « ' + k + 'n = ' + rhs + ' »?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Comprobación por sustitución: lado izquierdo = ' + k + ' × ' + x + ' = ' + rhs + ' = lado derecho, por lo tanto n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Resuelve la ecuación: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'En ambos lados, resta ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Resuelve la ecuación: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'En ambos lados, resta ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Resuelve la ecuación: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (simplifica hasta la fracción irreducible)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'En ambos lados, suma ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'La balanza de la derecha está en equilibrio y cada cubo pesa w gramos. ¿Qué ecuación representa correctamente la relación de la balanza?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'En el platillo izquierdo hay ' + k + ' veces w (es decir, ' + k + ' w), y el platillo derecho pesa ' + tot + ' gramos, por lo tanto la ecuación es ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' veces w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' tenía y euros y su madre le dio ' + a + ' euros más; ahora tiene en total ' + tot + ' euros. Halla el valor de y (plantea una ecuación para responder):',
        x + ' €', [(tot + a) + ' €', (x + 4) + ' €', (x - 4) + ' €'],
        'Ecuación: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' $.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Se reparten n canicas en partes iguales entre ' + k + ' niños. Si cada uno recibe ' + each + ' canicas. ¿Cuántas canicas había al principio? (Plantea una ecuación para responder)',
        tot + ' puntos', [(each + k) + ' puntos', (each - k) + ' puntos', (tot + k) + ' puntos'],
        'Ecuación: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' puntos.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Resuelve la ecuación: ' + a + ' − x = ' + b + ' (¡Fíjate en que la incógnita es el sustraendo!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Sustraendo = minuendo - diferencia: x = ' + a + ' − ' + b + ' = ' + x + ' (No sumes por error ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Uso erróneo de la suma cuando la incógnita es el sustraendo' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Resuelve la ecuación: ' + a + ' ÷ y = ' + b + ' (¡Fíjate en que la incógnita es el divisor!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Divisor = dividendo ÷ cociente: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (No calcules por error ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Uso erróneo de la multiplicación cuando la incógnita es el divisor' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' tiene ' + a + ' pegatinas; en comparación con ' + p[1] + ' tiene "más" en ' + d + ' pegatinas. Si ' + p[1] + ' tiene k pegatinas, ¿qué ecuación permite hallar k y obtener la respuesta correcta?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' frente a ' + p[1] + ' tiene más, es decir, ' + p[1] + ' tiene menos: k + ' + d + ' = ' + a + ' → k = ' + b + ' (¡No por ver «más» uses ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Comparación inversa (restar al ver «más»)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Hay ' + a + ' alumnos de cursos superiores, lo que equivale a ' + k + ' veces el número de alumnos de cursos inferiores. Si hay m alumnos de cursos inferiores, halla el valor de m (plantea una ecuación para responder):',
        b + ' personas', [(a * k) + ' personas', (a - k) + ' personas', (b + k) + ' personas'],
        'Ecuación: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' alumnos.',
        { mode: 'fill', trap: 'Error al multiplicar en problemas inversos de «veces»' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Primero reduce los términos semejantes y luego resuelve la ecuación: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Al reducir los términos semejantes se obtiene ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Olvidar sumar los coeficientes al reducir términos semejantes' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Una cuerda medía originalmente y cm; después de cortar ' + cutCm + ' cm, quedan ' + leftM + ' m. Plantea una ecuación para hallar el valor de y:',
        origCm + ' centímetros', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' centímetros', (leftCm - cutCm) + ' centímetros', (origCm + 10) + ' centímetros'],
        'Primero unifica las unidades: ' + leftM + ' metros = ' + leftCm + ' cm; ecuación: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' centímetros.',
        { mode: 'fill', trap: 'Unidades sin unificar a ambos lados de la ecuación' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Plantea una ecuación para responder) El área de un parterre rectangular es ' + area + ' m² y su ancho es ' + W + ' m. Sea y m el largo del parterre; plantea una ecuación para hallar el largo y escribe la respuesta:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Sea y m el largo del parterre. Ecuación: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Respuesta: El largo del parterre es ' + L + ' metros.',
        { mode: 'word', trap: 'Confusión entre la fórmula del área y la del perímetro' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Plantea una ecuación para responder) ' + name + ' compró en una tienda de deportes ' + item + ', pagó con 200 euros y le devolvieron ' + change + ' euros. Si el precio original de ' + item + ' es p euros, plantea una ecuación para hallar el valor de p:',
        price + ' €', [(paid + change) + ' €', (price + 10) + ' €', (price - 10) + ' €'],
        'Sea p euros el precio original. Ecuación: 200 - p = ' + change + ' (o p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Respuesta: El precio original de ' + item + ' es ' + price + ' $.',
        { mode: 'word', trap: 'Al plantear la ecuación, la incógnita queda como sustraendo' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Observa la figura de la derecha y calcula el área de este paralelogramo:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Área del paralelogramo = base × altura = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Observa la figura adjunta y halla el área del paralelogramo (presta atención para distinguir la altura del lado inclinado):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'La altura debe ser perpendicular a la base, por lo tanto la altura es ' + h + ' cm(' + slant + ' cm es el lado inclinado), área = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Un césped con forma de paralelogramo tiene una base de ' + b + ' m y su altura correspondiente es ' + h + ' m. ¿Cuál es el área del césped en metros cuadrados?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Área = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Se corta un triángulo a lo largo de la altura de un paralelogramo y se traslada al otro lado para formar un rectángulo. ¿A qué equivale el «ancho» de este rectángulo en el paralelogramo original?',
        'Altura', ['Lado inclinado', 'Base', 'La mitad del perímetro'],
        'Tras cortar y recolocar, el largo del rectángulo = la base del paralelogramo, el ancho del rectángulo = la altura del paralelogramo, y el área no cambia.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'El área de un paralelogramo es ' + area + ' centímetros cuadrados y su base es ' + b + ' centímetros. ¿Cuántos centímetros mide la altura correspondiente?',
        h + ' centímetros', [(h * 2) + ' centímetros', (area - b) + ' centímetros', (h + 2) + ' centímetros'],
        'Altura = área ÷ base = ' + area + ' ÷ ' + b + ' = ' + h + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'El área de un paralelogramo es ' + area + ' cm² y su altura es ' + h + ' cm. ¿Cuántos cm mide su base?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Base = área ÷ altura = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'La base de un paralelogramo mide ' + b + ' cm y su altura mide ' + h + ' cm, ¿cuál es su área en cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Área = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'En un paralelogramo, tomando el mismo par de lados opuestos como base, ¿cuántas alturas perpendiculares se pueden trazar?',
        'Infinitos', ['Solo se puede trazar 1', 'Solo se pueden trazar 2', 'Solo se pueden trazar 4'],
        'La distancia perpendicular entre dos lados opuestos paralelos es igual en todo punto, por lo que se pueden trazar infinitas alturas de igual longitud.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Según la clasificación de figuras geométricas de matemáticas de primaria de Hong Kong, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'Todos los rectángulos y cuadrados son paralelogramos',
        ['Los cuadrados no son paralelogramos', 'Todos los paralelogramos son rectángulos', 'El trapecio es un paralelogramo'],
        'Basta con tener dos pares de lados opuestos paralelos para ser un paralelogramo; por lo tanto, los cuadrados, rectángulos y rombos son todos paralelogramos.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'El paralelogramo A y el paralelogramo B tienen ambos una base de ' + b + ' cm y una altura de ' + h + ' cm, pero A está más inclinado que B. ¿Cuál tiene mayor área?',
        'Ambos tienen la misma área', ['El área de A es mayor', 'El área de B es mayor', 'No se pueden comparar'],
        'El área de un paralelogramo solo depende de su base y su altura (igual base e igual altura implican igual área), sin importar su inclinación.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Se unen sin superponerse 2 baldosas idénticas con forma de paralelogramo de base ' + b + ' cm de largo y ' + h + ' cm. ¿Cuál es el área total en cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Área de una baldosa = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; área total de las dos baldosas = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'El área de un paralelogramo es ' + area + ' cm². Si tanto su base como su altura se duplican, ¿cuál es la nueva área en cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nueva área = (base × 2) × (altura × 2) = área original × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Un lado (base) de un paralelogramo mide ' + b1 + ' cm y su altura correspondiente mide ' + h1 + ' cm; el otro par de lados inclinados (como base) mide ' + b2 + ' cm; entonces, para este lado de ' + b2 + ' cm como base, ¿cuántos cm mide su altura correspondiente?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'El área del mismo paralelogramo es igual: área = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; la otra altura = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Confusión al emparejar las dos bases con sus alturas correspondientes' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Un marco articulado rectangular hecho con pajitas se inclina suavemente hasta formar un paralelogramo. ¿Cómo cambian su «perímetro» y su «área»?',
        'El perímetro no cambia y el área disminuye', ['El perímetro no cambia y el área no cambia', 'El perímetro aumenta y el área disminuye', 'El perímetro disminuye y el área disminuye'],
        'La longitud de las 4 pajitas no cambia, por lo que el perímetro se mantiene igual; pero al inclinarlo, la altura vertical disminuye, así que el área se hace menor.',
        { mode: 'mc', trap: 'Creer erróneamente que el área no cambia al inclinar el marco' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Un tablero de madera con forma de paralelogramo tiene una base de ' + bM + ' m y una altura de ' + hCm + ' cm de ancho. ¿Cuál es su área en cm²?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Primero convierte las unidades: ' + bM + ' metros = ' + Math.round(bM * 100) + ' centímetros; área = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Multiplicar directamente metros y centímetros sin convertir unidades' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'El perímetro de un paralelogramo es ' + perim + ' cm, uno de sus lados inclinados mide ' + slant + ' cm y la altura sobre la base mide ' + h + ' cm. Halla su área:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Primero halla la base a partir del perímetro: base = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; área = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Hallar la longitud de la base a partir del perímetro' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Observa la figura adjunta y halla el «perímetro» de este paralelogramo (¡cuidado de no usar la altura por error!).',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'El perímetro es la suma de los cuatro lados exteriores: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (la línea discontinua de ' + h + ' cm es la altura interior y no se cuenta en el perímetro).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Usar por error la altura interior al calcular el perímetro' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'En el parque hay un parterre con forma de paralelogramo de base ' + b + ' m, alto ' + h + ' m. En cada metro cuadrado se pueden plantar ' + rate + ' tulipanes. ¿Cuántos tulipanes se pueden plantar en total en este parterre?',
        cost + ' girasoles', [(area + rate) + ' girasoles', Math.round(cost / 2) + ' girasoles', ((b + h) * 2 * rate) + ' girasoles'],
        'Área del parterre = ' + b + ' × ' + h + ' = ' + area + ' m²; total = ' + area + ' × ' + rate + ' = ' + cost + ' tulipanes.',
        { mode: 'fill', trap: 'Confusión entre área y perímetro en problemas' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Problema con operación) Un césped rectangular mide ' + L + ' m y de ancho ' + W + ' m, y en el centro tiene un camino en forma de paralelogramo de ancho ' + roadW + ' m (que atraviesa de arriba abajo). ¿Cuál es el área total del césped restante en metros cuadrados?',
        grass + ' metros cuadrados', [(L * W) + ' metros cuadrados', ((L - roadW) * (W - roadW)) + ' metros cuadrados', (L * W - roadW) + ' metros cuadrados'],
        'Base del camino = ' + roadW + ' m, altura = ' + W + ' m, área = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; césped restante = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' metros cuadrados.',
        { mode: 'word', trap: 'Problema de camino transversal (método de traslación)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Problema con operación) De una cartulina en forma de paralelogramo de base ' + b1 + ' cm y altura ' + h + ' cm, se recorta un paralelogramo más pequeño de igual altura y base ' + b2 + ' cm. ¿Cuál es el área de la parte restante en centímetros cuadrados? (Debes usar paréntesis en la operación)',
        diff + ' centímetros cuadrados', [(b1 * h) + ' centímetros cuadrados', ((b1 + b2) * h) + ' centímetros cuadrados', Math.round(diff / 2) + ' centímetros cuadrados'],
        'Operación combinada: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' centímetros cuadrados.',
        { mode: 'word', trap: 'Se debe usar paréntesis en la operación para simplificar el cálculo' });
    }
  ];

  // =========================================================================
  // 11. MATH-P5-11-TRIAREA：三角形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-11-TRIAREA'] = [
    function () { // T01 銳角三角形基本求面積（附 SVG 圖）
      var b = H.ri(6, 16) * 1;
      var h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observa la figura y calcula el área de este triángulo acutángulo:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Área del triángulo = base × altura ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (¡recuerda dividir entre 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Observa la figura y halla el área de este triángulo rectángulo:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'En un triángulo rectángulo, los dos catetos son base y altura entre sí (' + t[2] + ' cm es el lado inclinado), área = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observa la figura: la altura de este triángulo obtusángulo está trazada fuera de la figura. Halla su área:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Tanto si la altura está dentro del triángulo como en la prolongación exterior, la fórmula sigue siendo base × altura ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Al unir dos triángulos «idénticos», ¿qué figura se puede formar siempre para deducir la fórmula del área del triángulo?',
        'Paralelogramo', ['Cuadrado', 'Trapecio', 'Círculo'],
        'Al girar y unir dos triángulos congruentes cualesquiera se obtiene un paralelogramo de igual base y altura; por tanto, área del triángulo = área del paralelogramo ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Observa la figura y calcula el área del triángulo (presta atención para elegir la altura perpendicular):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'La altura perpendicular a la base de ' + b + ' cm es ' + h + ' cm, área = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Un triángulo tiene una base de ' + b + ' cm y una altura de ' + h + ' cm de ancho. ¿Cuál es su área en cm²?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Área = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Un pañuelo en forma de triángulo rectángulo isósceles tiene ambos catetos de ' + s + ' cm de ancho. ¿Cuál es su área en cm²?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Área = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'El área de un paralelogramo es ' + pa + ' cm². ¿Cuál es el área en cm² de un triángulo de «igual base y altura»?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'El área de un triángulo de igual base y altura es la mitad de la del paralelogramo: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'El área de un triángulo es ' + ta + ' m². ¿Cuál es el área en m² de un paralelogramo de igual base y altura?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'El área de un paralelogramo de igual base y altura es el doble de la del triángulo: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, '¿Cuántas alturas diferentes tiene en total cada triángulo (correspondientes a sus tres bases distintas)?',
        '3 lados', ['1 lado', '2 lados', 'Infinitos'],
        'Un triángulo tiene 3 lados y cada lado tomado como base tiene 1 altura correspondiente, por lo que tiene 3 alturas en total.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Según la clasificación geométrica de matemáticas de primaria de Hong Kong, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'Todos los triángulos equiláteros pertenecen a los triángulos isósceles',
        ['Los triángulos equiláteros no pertenecen a los triángulos isósceles', 'Un triángulo rectángulo siempre tiene dos alturas en el exterior', 'Un triángulo obtusángulo no tiene altura'],
        'Un triángulo isósceles se define como «con al menos dos lados iguales»; como el triángulo equilátero tiene tres lados iguales, siempre es un triángulo isósceles.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Para el aniversario del colegio se van a confeccionar ' + n + ' banderines triangulares iguales, cada uno con base de ' + b + ' cm de largo y ' + h + ' cm. ¿Cuántos cm² de tela se necesitan en total?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Área de cada uno = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' banderines necesitan en total ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'El área de un triángulo es ' + area + ' cm² y su base mide ' + b + ' cm. ¿Cuánto mide su altura en cm? (¡Cuidado con olvidar multiplicar por 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Altura = área × 2 ÷ base = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (error más común: ¡olvidar multiplicar primero por 2!).',
        { mode: 'fill', trap: 'Olvidar multiplicar por 2 al hallar la altura del triángulo' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Un parterre triangular tiene un área de ' + area + ' m² y una altura de ' + h + ' m. ¿Cuánto mide su base en m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Base = área × 2 ÷ altura = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Olvidar multiplicar por 2 al hallar la base del triángulo' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Entre dos rectas paralelas separadas por ' + h + ' cm se dibujaron dos triángulos cuyas bases miden ambas ' + b + ' cm (uno acutángulo y otro obtusángulo). ¿Cuál es la diferencia entre las áreas de estos dos triángulos en cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'La distancia entre dos rectas paralelas es igual en todas partes; ambos triángulos tienen «igual base e igual altura», y el área de ambos es ' + area + ' cm², ¡así que la diferencia es 0 cm²!',
        { mode: 'mc', trap: 'Igual área con igual base y altura entre rectas paralelas' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'En una lámina rectangular de largo ' + L + ' cm de largo y ' + W + ' cm, se recorta el triángulo de mayor área posible. ¿Cuál es el área de este triángulo en cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'El triángulo más grande toma el largo del rectángulo como base y el ancho como altura; su área es justo la mitad de la del rectángulo: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'El área del mayor triángulo dentro de un rectángulo es la mitad' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Los dos catetos de un triángulo rectángulo miden respectivamente ' + t[0] + ' cm y ' + t[1] + ' cm, y la hipotenusa mide ' + t[2] + ' cm. ¿Cuánto mide en cm la altura perpendicular sobre esta hipotenusa?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Primero halla el área con los dos catetos = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; altura sobre la hipotenusa = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Hallar la altura sobre la hipotenusa usando áreas equivalentes' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'La base de una señal triangular mide ' + bM + ' m y su altura mide ' + hCm + ' cm de ancho. ¿Cuál es su área en cm²?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' metros = ' + Math.round(bM * 100) + ' centímetros; área = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Doble trampa de conversión de unidades y dividir entre 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Problema con operación) De una tela rectangular de largo ' + L + ' cm de largo y ' + W + ' cm, se quieren recortar banderines con catetos ambos de ' + side + ' cm en forma de triángulo rectángulo isósceles (sin poder unir retales). ¿Cuántos banderines se pueden recortar como máximo?',
        maxFlags + ' banderines', [(nx * ny) + ' banderines', Math.floor((L * W) / ((side * side) / 2)) + ' banderines', (maxFlags + 2) + ' banderines'],
        '¡Cada 2 banderines forman 1 cuadrado de lado ' + side + ' cm! A lo largo caben ' + L + ' ÷ ' + side + ' = ' + nx + ' (sobran 10 cm, no alcanza) y a lo ancho caben ' + W + ' ÷ ' + side + ' = ' + ny + ' (sobran 8 cm, no alcanza), en total ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' cuadrados, es decir, ' + (nx * ny) + ' × 2 = ' + maxFlags + ' banderines (¡no dividas las áreas totales!).',
        { mode: 'word', trap: 'Recorte sin unir retales (emparejar cuadrados y tomar enteros por lado)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Problema con operación) De una cartulina cuadrada de lado ' + S + ' cm, se recorta desde una esquina un triángulo rectángulo uniendo los puntos medios de dos lados adyacentes. ¿Cuál es el área de la cartulina restante en centímetros cuadrados?',
        rem + ' centímetros cuadrados', [(S * S - cut * cut) + ' centímetros cuadrados', triArea + ' centímetros cuadrados', (S * S - S) + ' centímetros cuadrados'],
        'Área del cuadrado = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; ambos catetos del triángulo recortado miden ' + S + ' ÷ 2 = ' + cut + ' cm, área = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; restante = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' centímetros cuadrados.',
        { mode: 'word', trap: 'Los catetos del triángulo de la esquina miden la mitad por el punto medio' });
    }
  ];

  // =========================================================================
  // 12. MATH-P5-12-TRAPAREA：梯形的面積與組合多邊形（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-12-TRAPAREA'] = [
    function () { // T01 梯形面積基本計算（附 SVG）
      var top = H.ri(5, 10), bot = top + H.ri(4, 8), h = H.ri(4, 9);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Observa la figura y calcula el área de este trapecio:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Área del trapecio = (base menor + base mayor) × altura ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Observa la figura y calcula el área del trapecio (fíjate bien para distinguir la altura de los lados oblicuos):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'La altura es el segmento perpendicular a las bases de ' + h + ' cm (no el lado oblicuo de ' + slant + ' cm), área = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapecio rectángulo tiene una base menor de ' + top + ' m, una base mayor de ' + bot + ' m y un lado perpendicular de ' + h + ' m. ¿Cuál es su área en metros cuadrados?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'En un trapecio rectángulo, el lado perpendicular a las bases es la altura: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Al unir dos trapecios idénticos invirtiendo uno de ellos, se puede formar un paralelogramo. ¿A qué equivale la «base» de este paralelogramo respecto al trapecio original?',
        'La suma de la base menor y la base mayor', ['La diferencia entre la base mayor y la base menor', 'El producto de la base menor por la base mayor', 'Solo la base mayor'],
        'Tras unirlos invertidos, la base del paralelogramo = base menor + base mayor del trapecio y la altura no cambia; por tanto, el área de un trapecio = (base menor + base mayor) × altura ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'La suma de las dos bases de un trapecio es ' + sum + ' cm y la altura es ' + h + ' cm de ancho. ¿Cuál es su área en cm²?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Sustituye directamente «base menor + base mayor» en conjunto: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Un trapecio tiene base menor ' + top + ' cm, base inferior de ' + bot + ' cm de largo y ' + h + ' cm. ¿Cuál es su área en cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Un letrero en forma de casita está formado por un rectángulo inferior (largo ' + w + ' cm de largo y ' + hRect + ' cm) y un tejado triangular superior (base ' + w + ' cm de largo y ' + hRoof + ' cm). ¿Cuál es el área total en cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Método de descomposición: rectángulo ' + (w * hRect) + ' + triángulo ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'De un papel rectangular de ' + bigL + ' cm de largo y ' + bigW + ' cm se recorta en una esquina un rectángulo pequeño de largo ' + cutL + ' cm de largo y ' + cutW + ' cm. ¿Cuál es el área en cm² de la cartulina restante en forma de L?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Método de completar: rectángulo grande - rectángulo pequeño recortado = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Un cuadrado grande tiene lado de ' + big + ' cm y en el centro se recorta un cuadrado pequeño de lado ' + sm + ' cm. ¿Cuál es el área del marco restante en cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Área del marco = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapecio está colocado horizontalmente; sus dos bases paralelas izquierda y derecha miden ' + top + ' cm y ' + bot + ' cm, y la distancia horizontal entre los dos lados paralelos es ' + h + ' cm. ¿Cuál es su área en cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'El par de lados paralelos son las bases, y la distancia perpendicular entre ellos es la altura: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Un hexágono está formado por dos trapecios iguales unidos por su base mayor; cada trapecio tiene base menor ' + top + ' cm, base inferior de ' + bot + ' cm de largo y ' + h + ' cm. ¿Cuál es el área total del hexágono en cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Suma de las áreas de dos trapecios iguales = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Según la definición del currículo de matemáticas de primaria de Hong Kong, ¿cuál de las siguientes características tiene un trapecio?',
        'Solo tiene un par de lados opuestos paralelos', ['Tiene dos pares de lados opuestos paralelos', 'Sus cuatro lados son siempre iguales', 'Siempre tiene dos ángulos rectos'],
        'En el currículo de Hong Kong, un trapecio es un cuadrilátero que «tiene solo un par de lados opuestos paralelos» (los paralelogramos no son trapecios).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'El área de un trapecio es ' + area + ' cm², su base menor mide ' + top + ' cm y su base mayor mide ' + bot + ' cm. ¿Cuánto mide su altura en cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Altura = área × 2 ÷ (base mayor + base menor) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Olvidar multiplicar por 2 primero al calcular la altura del trapecio' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'El área de un trapecio es ' + area + ' cm² y su altura es ' + h + ' cm y su base mayor mide ' + bot + ' cm, ¿cuántos cm mide su base menor?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Base menor + base mayor = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; base menor = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Olvidar restar la base mayor o multiplicar por 2 al hallar la base menor' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'El señor Martín usa una valla de ' + fence + ' metros para cercar un huerto con forma de trapecio rectángulo junto a una pared (el lado de la pared no necesita valla y el lado perpendicular a la pared, es decir, la altura, mide ' + h + ' metros). ¿Cuál es el área del huerto en metros cuadrados?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Base menor + base mayor = longitud total de la valla - altura = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; área = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Para el trapecio junto a la pared no hace falta saber cada base por separado' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'De un trapecio con base menor de ' + top + ' cm, base inferior de ' + bot + ' cm de largo y ' + h + ' cm, se recorta el paralelogramo más grande posible. ¿Cuál es el área de la parte restante en cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Base del paralelogramo mayor = base menor de ' + top + ' cm; la parte restante es un triángulo (base de ' + (bot - top) + ' cm de largo y ' + h + ' cm), área = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Al recortar el paralelogramo mayor de un trapecio queda un triángulo' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Un aserradero apila troncos formando un trapecio: la fila superior tiene ' + top + ' troncos, cada fila inferior tiene 1 tronco más que la anterior y la fila inferior tiene ' + bot + ' troncos, con un total de ' + layers + ' filas. ¿Cuántos troncos hay en total en la pila?',
        tot + ' lados', [((top + bot) * layers) + ' lados', (((top + bot) * (layers - 1)) / 2) + ' lados', (tot + layers) + ' lados'],
        'Total de troncos = (fila superior + fila inferior) × filas ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' patas.',
        { mode: 'fill', trap: 'Error común al calcular las filas de troncos como base menos cima' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Al juntar lado con lado (sin solapamiento) dos cuadrados de ' + s1 + ' cm y ' + s2 + ' cm se colocan planas y parcialmente superpuestas, con un área superpuesta de ' + ov + ' cm². ¿Qué área total de la mesa cubren en cm²?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Área cubierta = suma de las áreas de ambos cuadrados - área superpuesta (restar solo 1 vez) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Restar de más o no restar el área superpuesta en figuras superpuestas' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Problema con operación) Una flecha indicadora está formada sin superposición por un cuerpo rectangular (largo ' + bodyL + ' cm de largo y ' + bodyW + ' cm) y una punta con forma de triángulo isósceles (base ' + headBase + ' cm de largo y ' + headH + ' cm). Calcula el área total de la flecha:',
        ans + ' centímetros cuadrados', [(bodyL * bodyW + headBase * headH) + ' centímetros cuadrados', (bodyL * headBase) + ' centímetros cuadrados', (ans - bodyW) + ' centímetros cuadrados'],
        'Cuerpo rectangular = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; punta triangular = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; área total = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' centímetros cuadrados.',
        { mode: 'word', trap: 'Olvidar dividir entre 2 el área del triángulo al descomponer un polígono compuesto' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Problema con planteamiento) De una cartulina rectangular de largo ' + L + ' cm de largo y ' + W + ' cm de un póster rectangular, se recorta una figura en forma de trapecio con base menor de ' + top + ' cm, base inferior de ' + bot + ' cm de largo y ' + W + ' cm. Después de recortarlo, ¿cuál es el área total del papel sobrante en centímetros cuadrados?',
        leftA + ' centímetros cuadrados', [trapA + ' centímetros cuadrados', (L * W - (top + bot) * W) + ' centímetros cuadrados', (leftA + 10) + ' centímetros cuadrados'],
        'Área del rectángulo = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; área del trapecio = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; restante = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' centímetros cuadrados.',
        { mode: 'word', trap: 'El problema pide el papel sobrante y no el trapecio recortado' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P5 Topics 13–18（每課 20 種獨立參數化題型 ＝ 120 種題型）
   - 13: MATH-P5-13-VOL1      體積（一）：立方厘米（cm³）、立方米（m³）與分層點數
   - 14: MATH-P5-14-VOL2      體積（二）：長方體與正方體的體積
   - 15: MATH-P5-15-CUBENET   立體圖形（二）：正方體與長方體的性質及展開圖
   - 16: MATH-P5-16-PRISMPYR  立體圖形（三）：角柱與角錐的頂點、棱和面
   - 17: MATH-P5-17-BEARING   方向與位置（三）：八方向角度轉向
   - 18: MATH-P5-18-COMPBAR   複合棒形圖（並排雙棒比較與分析）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, '¿Cuánto mide la arista de un cubo cuyo volumen es exactamente 1 centímetro cúbico (1 cm³)?',
        '1 centímetro', ['1 m', '10 centímetros', '1 milímetro'],
        '1 cm × 1 cm × 1 cm = 1 cm³, por lo tanto la arista mide 1 centímetro.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Un contenedor cúbico grande tiene una arista de 1 metro. ¿Cuál es su volumen?',
        '1 metro cúbico (1 m³)', ['1 metro cuadrado (1 m²)', '100 centímetros cúbicos (100 cm³)', '1000 centímetros cúbicos (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (la unidad de volumen es cúbica, no cuadrada).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['el espacio de un aula', 'metro cúbico (m³)', 'centímetro cúbico (cm³)', 'metros cuadrados (m²)', 'Centímetros (cm)'],
        ['el volumen de una goma de borrar', 'centímetro cúbico (cm³)', 'metro cúbico (m³)', 'centímetros cuadrados (cm²)', 'Milímetros (mm)'],
        ['el volumen de un autobús de dos pisos', 'metro cúbico (m³)', 'centímetro cúbico (cm³)', 'metros cuadrados (m²)', 'Kilómetros (km)'],
        ['el volumen de un cartón de bebida', 'centímetro cúbico (cm³)', 'metro cúbico (m³)', 'centímetros cuadrados (cm²)', 'Metros (m)']
      ]);
      return H.mkQ(1, 'Para medir « ' + pack[0] + ' », ¿cuál de las siguientes unidades es la más adecuada?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Los espacios grandes (aula, autobús, contenedor) usan metros cúbicos (m³); los objetos pequeños (goma de borrar, estuche, cartón de bebida) usan centímetros cúbicos (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Se construye un cuerpo geométrico con cubitos de 1 cm³: la capa inferior tiene ' + l1 + ' cubitos y la capa superior tiene ' + l2 + ' cubitos. ¿Cuál es el volumen de este cuerpo en cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Suma por capas: ' + l1 + ' + ' + l2 + ' = ' + tot + ' cubitos = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Un cuerpo de tres capas hecho con cubitos de 1 cm³ tiene, de abajo arriba, ' + l1 + ' cubitos, ' + l2 + ' cubitos y ' + l3 + ' cubitos. ¿Cuál es el volumen total en cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Volumen total = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' y ' + p[1] + ' usaron cada uno ' + n + ' cubitos de 1 cm³: ' + p[0] + ' construyó un prisma rectangular y ' + p[1] + ' construyó una escalera. ¿De quién es mayor el volumen del cuerpo?',
        'Son iguales, ambos miden ' + n + ' cm³', [p[0] + ' tiene mayor volumen', p[1] + ' tiene mayor volumen', 'No se pueden comparar'],
        'Mientras usen la misma cantidad de cubitos de 1 cm³ sin superponerlos, sin importar cómo se ordenen, el volumen siempre es de ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Se construye un prisma rectangular con cubitos de 1 cm³: se ponen ' + r + ' cubitos en cada fila, se forman ' + c + ' filas por capa y se apilan ' + h + ' capas en total. ¿Cuál es el volumen en cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Cada capa tiene ' + r + ' × ' + c + ' = ' + (r * c) + ' cubitos, en ' + h + ' capas = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'El volumen de cada cubito es de 8 cm³. Si se forma un cuerpo con ' + n + ' de estos cubitos, ¿cuál es el volumen total en cm³?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Volumen total = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Ahora hay ' + cur + ' cubitos de 1 cm³, ¿cuántos cubitos más hay que añadir como mínimo para construir un cubo macizo de ' + side + ' cm de arista?',
        need + ' puntos', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' puntos', full + ' puntos', (need + 2) + ' puntos'],
        'Un cubo de ' + side + ' cm de arista necesita en total ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' cubitos; faltan ' + full + ' − ' + cur + ' = ' + need + ' puntos.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'El cuerpo A está formado por ' + v1 + ' cubitos de 1 cm³, y el cuerpo B está formado por ' + v2 + ' cubitos de 1 cm³. ¿Cuántos cm³ mayor es el volumen de B que el de A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Diferencia = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Cada capa de un prisma macizo tiene ' + layer + ' cubitos de 1 cm³ y hay ' + h + ' capas en total. ¿Cuál es el volumen total en cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Volumen total = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, '¿Cuál de las siguientes opciones describe el «volumen» de un objeto?',
        'La cantidad de espacio que ocupa un libro', ['El tamaño de la portada del libro', 'La longitud total de los cuatro lados de la portada del libro', 'El peso del libro'],
        'La cantidad de espacio que ocupa un objeto se llama «volumen»; el tamaño de la superficie es el área y la longitud del contorno es el perímetro.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' metros cúbicos (' + m3 + ' m³) equivalen a cuántos centímetros cúbicos (cm³)? (¡Cuidado, el factor de conversión no es 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, por lo tanto 1 m³ = 100 × 100 × 100 = 1,000,000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Confundir la conversión de m³ a cm³ multiplicando por 100 o 1000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Un cuerpo macizo de dos capas está formado por cubitos de 1 cm³ (sin cubitos flotantes): la capa superior tiene ' + top + ' cubitos y, mirando desde arriba, en la capa inferior quedan visibles sin cubrir ' + visibleBase + ' cubitos. ¿Cuál es el volumen total de este cuerpo en cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        '¡Debajo de los ' + top + ' cubitos superiores hay escondidos exactamente ' + top + ' cubitos de la capa inferior! Por lo tanto, la capa inferior tiene en total ' + visibleBase + ' + ' + top + ' = ' + base + ' cubitos, y el volumen total = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Olvidar contar los cubitos ocultos de la capa inferior tapados por la capa superior' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'De un bloque prismático de 4×4× ' + Hh + ' (en cm), se extrae de arriba abajo por el centro un hueco pasante de 2×2× ' + Hh + ' cm. ¿Cuál es el volumen restante en cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Bloque completo = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; hueco = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; restante = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Olvidar multiplicar por la altura en un hueco pasante' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Se construye una escalera maciza de 3 escalones con cubitos de 1 cm³: cada escalón tiene un ancho de ' + w + ' cubitos; el 1.er escalón mide 1 cubito de alto, el 2.º mide 2 y el 3.º mide 3. ¿Cuál es el volumen total en cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Cada rebanada lateral tiene 1 + 2 + 3 = 6 cubitos, y hay un ancho de ' + w + ' rebanadas; volumen total = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Olvidar contar los cubitos de apoyo interiores de los escalones' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Compara «0.5 metros cúbicos» con «50,000 centímetros cúbicos». ¿Cuál volumen es mayor?',
        '0.5 metros cúbicos es mayor', ['50,000 centímetros cúbicos es mayor', 'Ambos son iguales', 'No se pueden comparar'],
        '¡0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, que es 10 veces 50,000 cm³!',
        { mode: 'mc', trap: 'Creer erróneamente que 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Con ' + cnt + ' cubitos de «2 cm de arista» forman un cuerpo geométrico. ¿Cuál es el volumen total de este cuerpo en cm³? (¡Cuidado con el volumen de cada cubito!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volumen de cada cubo de 2 cm de arista = 2 × 2 × 2 = 8 cm³; volumen total = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Calcular erróneamente el volumen de un cubo de 2 cm de arista como 2 o 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Problema con operación) Con cubitos de ' + side + ' cm de arista, se apilan hacia arriba sobre una base cuadriculada de 2×2; las cantidades apiladas en las cuatro casillas son ' + a + ' cubitos, ' + b + ' cubitos, ' + c + ' cubitos y ' + d + ' cubitos. ¿Cuál es el volumen total del cuerpo en centímetros cúbicos?',
        ans + ' centímetros cúbicos', [sum + ' centímetros cúbicos', (sum * side) + ' centímetros cúbicos', (ans + unitVol) + ' centímetros cúbicos'],
        'Total de cubitos = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' cubitos; volumen de cada cubito = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; volumen total = ' + sum + ' × ' + unitVol + ' = ' + ans + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Apilamiento en varias casillas multiplicado por el volumen de cada cubito' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Problema con operación) Mateo tiene actualmente ' + have + ' cubitos de madera de 1 cm³ y quiere comprar más para construir un cubo macizo de 3 cm × 3 cm × 3 cm. Si cada cubito cuesta ' + price.toFixed(1) + ' dólares, ¿cuánto debe pagar como mínimo?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'El cubo grande necesita 3 × 3 × 3 = 27 cubitos; hay que comprar 27 - ' + have + ' = ' + need + ' cubitos; costo = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' $.',
        { mode: 'word', trap: 'Completar el cubo calculando la diferencia y multiplicando por el precio unitario' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Observa la figura y calcula el volumen de este prisma rectangular:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Volumen del prisma rectangular = largo × ancho × alto = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'La arista de una caja de regalo cúbica mide ' + s + ' cm, ¿cuál es su volumen en cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Volumen del cubo = arista × arista × arista = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (¡no lo confundas con el área total 6×arista² ni con arista×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'El área de la base de un depósito con forma de prisma rectangular es de ' + baseA + ' cm² y su altura es ' + Hh + ' cm, ¿cuál es su volumen en cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volumen = área de la base × alto = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'El volumen de una caja de madera con forma de prisma rectangular es de ' + vol + ' cm³, su largo es de ' + L + ' cm y su ancho es de ' + W + ' cm. ¿Cuánto mide su altura en cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Alto = volumen ÷ largo ÷ ancho = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'El volumen de un bloque con forma de prisma rectangular es de ' + vol + ' cm³ y el área de su base es de ' + baseA + ' cm², ¿cuál es su altura en cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Alto = volumen ÷ área de la base = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'El volumen de un cubo es de ' + vol + ' cm³, ¿cuánto mide su arista en cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Como ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', así que la arista del cubo mide ' + s + ' cm (¡no dividas el volumen entre 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Un contenedor con forma de prisma rectangular tiene un largo de ' + L + ' m y de ancho ' + W + ' m, alto ' + Hh + ' metros, ¿cuál es su volumen en metros cúbicos?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volumen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Un prisma rectangular tiene un largo de ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, halla su volumen:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volumen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'El área de una de las caras de un cubo es de ' + faceA + ' cm², ¿cuál es su volumen en cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Como ' + s + ' × ' + s + ' = ' + faceA + ', por lo tanto, la arista mide ' + s + ' cm; volumen = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'El cubo A tiene una arista de ' + s + ' cm, y el prisma rectangular B tiene un largo de ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm. ¿Cuál es la diferencia de volumen entre ambos en cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; diferencia = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Al juntar 2 ladrillos iguales de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, ¿cuál es el volumen total en cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volumen de un ladrillo = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; entre los dos suman ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'El perímetro de la base de un cubo es de ' + perim + ' cm, ¿cuál es su volumen en cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Lado = ' + perim + ' ÷ 4 = ' + s + ' cm; volumen = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'El interior de una caja con forma de prisma rectangular tiene un largo de ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, ¿cuántos bloques cúbicos de ' + s + ' cm de arista caben como máximo? (No se pueden cortar los bloques)',
        exact + ' puntos', [wrong + ' puntos', (nx * ny) + ' puntos', (exact + nx) + ' puntos'],
        'Hay que redondear hacia abajo en cada lado: a lo largo caben ' + nx + ' (sobra 1 cm), a lo ancho caben ' + ny + ' y a lo alto caben ' + nz + ' ; en total caben como máximo ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' bloques (¡no se puede dividir el volumen total!).',
        { mode: 'fill', trap: 'Redondear por cada lado al colocar cubos' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Si la arista de un cubo pasa a ser ' + k + ' veces la original, ¿cuántas veces la original será su volumen?',
        mult + ' veces', [k + ' veces', (k * k) + ' veces', (k * 6) + ' veces'],
        'Nuevo volumen = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, es decir, ' + mult + ' veces la original!',
        { mode: 'mc', trap: 'Creer erróneamente que al multiplicar la arista por k el volumen solo se multiplica por k' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'De un bloque de madera con forma de prisma rectangular de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + s + ' cm, se recorta el cubo más grande posible. ¿Cuál es el volumen de la madera restante en cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'La arista del cubo más grande queda limitada por el lado más corto de ' + s + ' cm; volumen = ' + s + '³ = ' + cube + ' cm³; restante = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'La arista del cubo más grande es el lado más corto' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Un poste de madera con forma de prisma rectangular tiene un largo de ' + L_m + ' m y de ancho ' + W_cm + ' cm y altura ' + H_cm + ' centímetros, ¿cuál es su volumen en centímetros cúbicos?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' metros = ' + Math.round(L_m * 100) + ' centímetros; volumen = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Unidades de las tres dimensiones del prisma rectangular sin unificar' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Un trozo de plastilina con forma de prisma rectangular de largo ' + (L1 * scale) + ' cm de largo y ' + W1 + ' cm de largo y ' + H1 + ' cm se vuelve a moldear en un prisma rectangular de largo ' + (L2 * scale) + ' cm de largo y ' + W2 + ' cm, ¿cuál es la altura del nuevo prisma rectangular en cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'El volumen no cambia = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; nueva altura = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Hallar la altura usando la conservación del volumen' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Una caja gruesa de madera «sin tapa» con forma de prisma rectangular mide por fuera de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, y el grosor de la madera es de ' + t + ' cm. ¿Cuál es la capacidad interior de esta caja en cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Largo interior = ' + L + ' − 2 = ' + inL + ' cm, ancho interior = ' + W + ' − 2 = ' + inW + ' cm; como es «sin tapa», a la altura interior solo se le resta 1 grosor (el del fondo): ' + Hh + ' − 1 = ' + inH + ' cm; capacidad = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'En una caja gruesa sin tapa, a la altura solo se le resta 1 vez el grosor' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Problema con planteamiento) Una escultura maciza de piedra en forma de L puede verse como un gran prisma rectangular de largo ' + bigL + ' cm de largo y ' + bigW + ' cm de largo y ' + bigH + ' cm al que se le recorta por un lado superior un prisma rectangular pequeño de largo ' + cutL + ' cm de largo y ' + bigW + ' cm de largo y ' + cutH + ' cm. Halla el volumen de la escultura de piedra:',
        ans + ' centímetros cúbicos', [(bigL * bigW * bigH) + ' centímetros cúbicos', (bigL * bigW * bigH + cutL * bigW * cutH) + ' centímetros cúbicos', (ans - cutL * cutH) + ' centímetros cúbicos'],
        'Método de completar: prisma rectangular grande - prisma rectangular recortado = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Completar y restar en figuras compuestas en 3D' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Problema con planteamiento) Si a un prisma rectangular de base cuadrada se le recorta la altura en ' + dh + ' cm, se convierte exactamente en un cubo de arista ' + s + ' cm. ¿Cuál era el volumen original de este prisma rectangular en centímetros cúbicos?',
        origVol + ' centímetros cúbicos', [(s * s * s) + ' centímetros cúbicos', dVol + ' centímetros cúbicos', (origVol + s * s) + ' centímetros cúbicos'],
        'Los lados de la base del prisma rectangular original miden todos ' + s + ' cm, la altura original = ' + s + ' + ' + dh + ' = ' + origH + ' cm; volumen original = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Hallar primero la altura original antes de calcular el volumen original' });
    }
  ];

  // =========================================================================
  // 15. MATH-P5-15-CUBENET：正方體與長方體的性質及展開圖（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-15-CUBENET'] = [
    function () { // T01 1-4-1 十字形標準展開圖找對面（SVG）
      var letters = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 1, t: letters[0] },
        { r: 1, c: 0, t: letters[1] }, { r: 1, c: 1, t: letters[2] }, { r: 1, c: 2, t: letters[3] }, { r: 1, c: 3, t: letters[4] },
        { r: 2, c: 1, t: letters[5] }
      ];
      return H.mkQ(1, 'Observa el desarrollo plano del cubo en la figura adjunta. Al plegarlo para formar el cubo, ¿qué cara queda opuesta a « ' + letters[2] + ' »?',
        letters[4], [letters[0], letters[1], letters[3]],
        'En una misma fila recta, las caras separadas por un cuadro son opuestas: « ' + letters[2] + ' » y « ' + letters[4] + ' » está separada por « ' + letters[3] + ' », por lo tanto son caras opuestas.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Observa el desarrollo plano del cubo en la figura adjunta. Al plegarlo para formar el cubo, ¿qué cara queda opuesta a « ' + nums[0] + ' »?',
        nums[5], [nums[1], nums[2], nums[4]],
        'En un desarrollo plano de tipo 1-4-1, las dos caras situadas en la fila superior y en la fila inferior (' + nums[0] + ' y ' + nums[5] + ') siempre quedan opuestas (arriba y abajo) al plegarlo.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, '¿Cuántas caras, cuántas aristas y cuántos vértices tiene en total un cubo?',
        '6 caras, 12 aristas, 8 vértices',
        ['6 caras, 8 aristas, 12 vértices', '8 caras, 12 aristas, 6 vértices', '6 caras, 12 aristas, 6 vértices'],
        'Tanto el cubo como el prisma rectangular tienen 6 caras, 12 aristas y 8 vértices.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Sobre las 6 caras de un prisma rectangular, ¿cuál de las siguientes afirmaciones es «correcta»?',
        'Como máximo puede tener 2 caras opuestas cuadradas y las otras 4 caras rectangulares',
        ['Las 6 caras deben ser todas rectángulos diferentes', 'Como máximo solo puede tener 1 cara cuadrada', 'Puede tener exactamente 4 caras cuadradas y 2 caras rectangulares'],
        'Un prisma rectangular puede tener las 6 caras rectangulares, o 2 caras opuestas cuadradas y 4 caras laterales rectangulares iguales; si tuviera 4 caras cuadradas, sería obligatoriamente un cubo (las 6 caras cuadradas).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Para doblar un alambre y formar la estructura de un cubo de arista ' + s + ' centímetros, ¿cuántos centímetros de alambre se necesitan como mínimo?',
        (s * 12) + ' centímetros', [(s * 6) + ' centímetros', (s * 8) + ' centímetros', (s * 4) + ' centímetros'],
        'Un cubo tiene 12 aristas de igual longitud; longitud total = ' + s + ' × 12 = ' + (s * 12) + ' centímetros.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Con pajitas y plastilina se construye el armazón de un prisma rectangular de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, ¿cuál es la longitud total de todas sus aristas en cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Un prisma rectangular tiene 4 aristas de largo, 4 de ancho y 4 de alto: longitud total = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Observa el desarrollo plano de tipo 2-3-1 del cubo en la figura adjunta. Al plegarlo para formar el cubo, ¿qué cara queda opuesta a « ' + ch[2] + ' »?',
        ch[4], [ch[0], ch[1], ch[3]],
        'En la fila horizontal central « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' », las caras separadas por un cuadro « ' + ch[2] + ' » y « ' + ch[4] + ' » son opuestas entre sí.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['este', 'sur', 'oeste', 'Norte', 'Arriba', 'Abajo']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'La figura adjunta es un desarrollo plano en escalera 2-2-2 de un cubo. Al plegarlo para formar el cubo, ¿qué cara queda opuesta a « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'En forma de escalera, por correspondencia de los extremos en Z: « ' + ch[0] + ' » es opuesta a « ' + ch[3] + '", "' + ch[1] + ' » es opuesta a « ' + ch[4] + '", "' + ch[2] + ' » es opuesta a « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Sin contar rotaciones ni simetrías repetidas, ¿cuántos desarrollos planos diferentes tiene en total un cubo?',
        '11 tipos', ['6 formas', '8 tipos', '12 tipos'],
        'Un cubo tiene 11 desarrollos planos en total: tipo 1-4-1 (6), tipo 2-3-1 (3), tipo 2-2-2 (1) y tipo 3-3 (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Una cuerda de ' + tot + ' cm de alambre se doblan exactamente para formar el armazón de un cubo, ¿cuánto mide la arista de este cubo en cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Un cubo tiene 12 aristas; arista = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Sobre la relación entre el cubo y el prisma rectangular, ¿cuál de las siguientes frases es «correcta»?',
        'El cubo es un caso especial de prisma rectangular', ['El prisma rectangular es un caso especial de cubo', 'El cubo tiene más aristas que el prisma rectangular', 'El cubo tiene menos vértices que el prisma rectangular'],
        'El cubo cumple todas las condiciones del prisma rectangular (6 caras cuadriláteras con ángulos rectos y caras opuestas iguales), y además largo = ancho = alto, por lo que el cubo es un caso especial de prisma rectangular.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Para construir con palillos un prisma rectangular de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm, ¿cuántos palillos de cada una de las tres longitudes se necesitan?',
        '4 de cada uno, 12 en total', ['2 de cada uno, 6 en total', '3 de cada uno, 9 en total', '6 de cada uno, 18 en total'],
        'Un prisma rectangular tiene 3 grupos de aristas paralelas entre sí (largo, ancho y alto), con 4 aristas en cada grupo, es decir, 12 aristas en total.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'La figura adjunta está formada por 6 cuadrados iguales. ¿Se puede plegar para formar un cubo completo? ¿Por qué?',
        'No, porque en la figura aparece una cuadrícula 2×2 que se superpone',
        ['Sí, porque tiene exactamente 6 cuadrados', 'No, porque falta una cara', 'Sí, al doblarlo el 1 y el 6 quedan opuestos'],
        '¡Si aparece un bloque de 2×2, una forma de U o 5 cuadrados en fila, al doblarlo siempre habrá caras superpuestas y no podrá formar un cubo!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Identificar desarrollos planos inválidos (bloque 2×2)' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'En un dado estándar, la suma de los puntos de dos caras opuestas siempre es 7. Observa el desarrollo plano de la figura: ¿qué número debe ir en la cara marcada con «?»?',
        '6', ['1', '4', '2'],
        '«?» y «1» están separados por un cuadro en la fila horizontal, así que son opuestos; por lo tanto, «?» = 7 − 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Razonamiento con caras opuestas que suman 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'La figura muestra el desarrollo plano de una caja cúbica «sin tapa» (en forma de cruz de 5 cuadros). Al doblarla, ¿qué cara es la «base» (sin cara opuesta)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' frente a ' + ch[4] + '，' + ch[1] + ' frente a ' + ch[3] + '; la cara situada justo en el centro, « ' + ch[2] + ' », no tiene cara opuesta, ¡así que es la base de la caja sin tapa!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Hallar la base única de un cubo sin tapa' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Con pegatinas rectangulares de ' + tot + ' cm de alambre forman exactamente un armazón de ortoedro; sabiendo que el largo mide ' + L + ' cm de largo y ' + W + ' cm. ¿Cuánto mide su altura en cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Un grupo (largo + ancho + alto) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; alto = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (error más común: ¡olvidar dividir primero entre 4!).',
        { mode: 'fill', trap: 'Hallar el alto desde la suma de aristas olvidando dividir entre 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'A una caja de regalo rectangular de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm se le ata una cinta en forma de cruz (cruz en la base y en la tapa), más ' + bow + ' cm para el lazo. ¿Cuántos cm de cinta se necesitan en total?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        '¡El atado en cruz pasa por 2 largos, 2 anchos y 4 altos! Longitud total = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Cinta en cruz en caja: el alto se recorre 4 veces' });
    },
    function () { // T18 [陷阱] 3-3 型正方體展開圖找相鄰面與對面（SVG）
      var ch = H.shuffle(['P', 'Q', 'R', 'S', 'T', 'U']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] }, { r: 0, c: 2, t: ch[2] },
        { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] }, { r: 1, c: 4 - 1, t: ch[4] }
      ];
      // 精確 3-3 型在 4x3 格內：r0: c0,c1,c2 (0,1,2), r1: c2,c3? 3-3 需 5 欄，改用 2-3-1 變式在 4 欄內更清晰
      var cells2 = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(2, 'Observa el desarrollo plano del cubo de la figura; al doblarlo formando un cubo, ¿cuál es la cara opuesta a « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Primero empareja las caras opuestas en columna: ' + ch[2] + ' frente a ' + ch[4] + '; solapas superior e inferior: ' + ch[1] + ' frente a ' + ch[5] + '; la restante ' + ch[0] + ' queda opuesta a ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Hallar caras opuestas con el giro en Z' });
    },
    function () { // T19 [高階] 用同一條鐵線改摺正方體再求體積（列式應用題）
      var L = 10, W = 7, Hh = 4; // sum=21 -> 4*21=84 -> 84/12=7
      var pack = H.pick([
        [10, 7, 4, 7],
        [11, 8, 5, 8],
        [9, 6, 3, 6],
        [12, 9, 6, 9]
      ]);
      var s = pack[3], tot = 4 * (pack[0] + pack[1] + pack[2]), vol = s * s * s;
      return H.mkQ(3, '(Problema con operación) Se desarma un armazón de alambre en forma de ortoedro de largo ' + pack[0] + ' cm de largo y ' + pack[1] + ' cm de largo y ' + pack[2] + ' cm y se usa todo el alambre para formar un armazón cúbico. ¿Cuál es el volumen de este armazón cúbico en centímetros cúbicos?',
        vol + ' centímetros cúbicos', [(pack[0] * pack[1] * pack[2]) + ' centímetros cúbicos', (tot) + ' centímetros cúbicos', (s * s * 6) + ' centímetros cúbicos'],
        'Longitud total del alambre = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; arista del cubo = ' + tot + ' ÷ 12 = ' + s + ' cm; volumen del cubo = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' centímetros cúbicos.',
        { mode: 'word', trap: 'Conservación de la longitud de aristas (no de volumen) para hallar el nuevo volumen' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Problema con operación) En clase de plástica se hará una caja rectangular con tapa de largo ' + L + ' cm de largo y ' + W + ' cm de largo y ' + Hh + ' cm (sin contar solapas). ¿Cuántos centímetros cuadrados de cartulina se necesitan como mínimo para recortar su desarrollo plano?',
        surf + ' centímetros cuadrados', [(L * W + W * Hh + L * Hh) + ' centímetros cuadrados', (L * W * Hh) + ' centímetros cuadrados', (surf - L * W) + ' centímetros cuadrados'],
        '6 caras iguales dos a dos: área = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' centímetros cuadrados.',
        { mode: 'word', trap: 'Área total del desarrollo plano del ortoedro olvidando multiplicar por 2' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'cuerpo de base triangular', 4: 'cuerpo de base cuadrangular', 5: 'cuerpo de base pentagonal', 6: 'cuerpo de base hexagonal', 7: 'cuerpo de base heptagonal', 8: 'cuerpo de base octogonal', 9: 'cuerpo de base eneagonal', 10: 'cuerpo de base decagonal' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)», ¿cuántos vértices tiene en total?',
        (2 * n) + ' manzanas', [(n + 1) + ' manzanas', (3 * n) + ' manzanas', (n + 2) + ' manzanas'],
        'Un prisma de base de n lados tiene n vértices en cada base, en total 2n = 2 × ' + n + ' = ' + (2 * n) + ' vértices.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)», ¿cuántas aristas tiene en total?',
        (3 * n) + ' lados', [(2 * n) + ' lados', (n + 2) + ' lados', (3 * n + 1) + ' lados'],
        'Un prisma de base de n lados tiene n aristas arriba, n abajo y n aristas laterales, en total 3n = 3 × ' + n + ' = ' + (3 * n) + ' aristas.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)», ¿cuántas caras tiene en total?',
        (n + 2) + ' manzanas', [(n + 1) + ' manzanas', (2 * n) + ' manzanas', n + ' manzanas'],
        'Un prisma de base de n lados tiene 2 bases + n caras laterales = ' + n + ' + 2 = ' + (n + 2) + ' caras.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (pirámide)», ¿cuántos vértices tiene en total?',
        (n + 1) + ' manzanas', [(2 * n) + ' manzanas', n + ' manzanas', (n + 2) + ' manzanas'],
        'Una pirámide de base de n lados tiene n vértices en la base + 1 cúspide superior = ' + n + ' + 1 = ' + (n + 1) + ' vértices.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (pirámide)», ¿cuántas aristas tiene en total?',
        (2 * n) + ' lados', [(3 * n) + ' lados', (n + 1) + ' lados', (2 * n + 1) + ' lados'],
        'Una pirámide de base de n lados tiene n aristas en la base + n aristas laterales = 2 × ' + n + ' = ' + (2 * n) + ' aristas.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (pirámide)», ¿cuántas caras tiene en total?',
        (n + 1) + ' manzanas', [(n + 2) + ' manzanas', (2 * n) + ' manzanas', n + ' manzanas'],
        'Una pirámide de base de n lados tiene 1 base + n caras laterales triangulares = ' + n + ' + 1 = ' + (n + 1) + ' caras.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, '¿Qué forma tienen todas las «caras laterales» de cualquier prisma recto?',
        'Rectángulo (o cuadrado)', ['Triángulo', 'Trapecio', 'Círculo'],
        'Todas las caras laterales de un prisma recto son rectángulos (o cuadrados en casos especiales), mientras que todas las caras laterales de una pirámide son triángulos.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, '¿Qué forma tienen todas las «caras laterales» de cualquier pirámide?',
        'Triángulo', ['Rectángulo', 'Paralelogramo', 'Pentágono'],
        'Las caras laterales de una pirámide se unen todas en un mismo vértice superior (cúspide), por lo que cada cara lateral es siempre un triángulo.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Un prisma tiene ' + (n + 2) + ' caras en total, ¿qué tipo de prisma es?',
        PRISM_NAMES[n] + ' (prisma)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (prisma)', PRISM_NAMES[n - 1] + ' (prisma)', PRISM_NAMES[n] + ' (pirámide)'],
        'Caras del prisma = n + 2, así que el número de lados de la base es n = ' + (n + 2) + ' − 2 = ' + n + '; es un ' + PRISM_NAMES[n] + ' (prisma).', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Una pirámide tiene ' + (2 * n) + ' aristas en total, ¿qué tipo de pirámide es?',
        PRISM_NAMES[n] + ' (pirámide)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (pirámide)', PRISM_NAMES[Math.max(3, n - 1)] + ' (pirámide)', PRISM_NAMES[n] + ' (prisma)'],
        'Aristas de la pirámide = 2n, así que el número de lados de la base es n = ' + (2 * n) + ' ÷ 2 = ' + n + '; es un ' + PRISM_NAMES[n] + ' (pirámide).', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisma tiene ' + (3 * n) + ' aristas en total, ¿qué polígono es la base de este prisma?',
        n + ' lados (polígono)', [(n + 2) + ' lados (polígono)', (n - 1) + ' lados (polígono)', (2 * n) + ' lados (polígono)'],
        'Aristas del prisma = 3n; la base es un polígono de ' + (3 * n) + ' ÷ 3 = ' + n + ', es decir, ' + n + ' lados.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisma tiene ' + (2 * n) + ' vértices en total, ¿cuántas caras tiene?',
        (n + 2) + ' manzanas', [(n + 1) + ' manzanas', (2 * n) + ' manzanas', (3 * n) + ' manzanas'],
        'Vértices = 2n → n = ' + n + '; caras = n + 2 = ' + (n + 2) + ' manzanas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, '¿Cuál de los siguientes cuerpos geométricos tiene «todas sus caras (incluida la base)» en forma de triángulo?',
        'pirámide triangular', ['prisma triangular', 'pirámide cuadrangular', 'prisma cuadrangular'],
        'La pirámide triangular tiene la base y las 3 caras laterales en forma de triángulo (4 caras triangulares en total); la pirámide cuadrangular tiene base cuadrangular y el prisma triangular tiene caras laterales rectangulares.',
        { mode: 'mc', trap: 'Confundir las formas de las caras de prisma y pirámide triangulares' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, '¿Cuál de los siguientes números «no puede» ser el total de aristas de ningún prisma?',
        bad + ' lados', ['12 ejes', '15 aristas', '18 aristas'],
        'El total de aristas de cualquier prisma de n lados es 3n, que siempre es múltiplo de 3, pero ' + bad + ' ¡no es divisible entre 3!',
        { mode: 'mc', trap: 'Las aristas de un prisma siempre son múltiplo de 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Un cuerpo geométrico tiene ' + v + ' caras y ' + v + ' vértices (el número de caras y el de vértices son iguales). ¿Qué cuerpo geométrico es?',
        PRISM_NAMES[v - 1] + ' (pirámide)', [PRISM_NAMES[v] + ' (pirámide)', PRISM_NAMES[v - 2] + ' (prisma)', PRISM_NAMES[v - 1] + ' (prisma)'],
        '¡Solo en las pirámides coinciden el número de caras (n+1) y el de vértices (n+1)! n = ' + v + ' − 1 = ' + (v - 1) + ', así que es un ' + PRISM_NAMES[v - 1] + ' (pirámide).',
        { mode: 'mc', trap: 'En la pirámide, caras = vértices (restar 1 da los lados de la base)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '(prisma)' : '(pirámide)');
      return H.mkQ(2, 'En manualidades se usan bolitas de plastilina como vértices y palillos como aristas para construir un armazón de « ' + name + ' ». ¿Cuántas piezas (bolitas y palillos) se necesitan en total?',
        (balls + sticks) + ' piezas', [sticks + ' piezas', balls + ' piezas', (balls + sticks + n) + ' piezas'],
        name + ' Bolitas de plastilina (vértices): ' + balls + ' + palillos (aristas): ' + sticks + ' = ' + (balls + sticks) + ' unidades.',
        { mode: 'fill', trap: 'Hallar la suma total de bolitas de plastilina y palillos' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Un prisma tiene ' + n + ' aristas más que vértices; ¿cuántas caras tiene en total?',
        (n + 2) + ' manzanas', [(n + 1) + ' manzanas', (2 * n) + ' manzanas', n + ' manzanas'],
        'Aristas del prisma − vértices = 3n − 2n = n, así que n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), caras = ' + n + ' + 2 = ' + (n + 2) + ' frutas!',
        { mode: 'fill', trap: 'Hallar los lados de la base desde (aristas − vértices) y luego las caras' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Un ' + PRISM_NAMES[n] + ' (prisma) y un ' + PRISM_NAMES[n] + ' (pirámide): ¿cuántas aristas de diferencia tienen en su «total de aristas»?',
        n + ' lados', [(n + 1) + ' lados', (2 * n) + ' lados', (n - 1) + ' lados'],
        PRISM_NAMES[n] + ' (prisma) tiene ' + (3 * n) + ' aristas, ' + PRISM_NAMES[n] + ' (pirámide) tiene ' + (2 * n) + ' aristas; la diferencia es ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' patas.',
        { mode: 'fill', trap: 'Confundir las fórmulas de aristas de prisma y pirámide' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Problema con operación) La suma de vértices, aristas y caras de un prisma es ' + tot + '. ¿Qué tipo de prisma es y cuántas aristas tiene en total?',
        PRISM_NAMES[n] + ' (prisma), ' + (3 * n) + ' aristas',
        [PRISM_NAMES[n + 1] + ' (prisma), ' + (3 * (n + 1)) + ' aristas', PRISM_NAMES[n - 1] + ' (prisma), ' + (3 * (n - 1)) + ' aristas', PRISM_NAMES[n] + ' (pirámide), ' + (2 * n) + ' aristas'],
        'En un prisma: vértices + aristas + caras = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), aristas = 3 × ' + n + ' = ' + (3 * n) + ' patas.',
        { mode: 'word', trap: 'Usar 6n + 2 para deducir el prisma' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Problema con operación) Se coloca la base de un ' + PRISM_NAMES[n] + ' (pirámide) completamente pegada sobre la cara superior de un ' + PRISM_NAMES[n] + ' (prisma) de igual base, formando una torre. ¿Cuántas caras exteriores visibles tiene esta torre y cuántas aristas en total?',
        faces + ' caras, ' + edges + ' aristas',
        [(2 * n + 3) + ' caras, ' + (5 * n) + ' aristas', (2 * n + 1) + ' caras, ' + (5 * n) + ' aristas', (2 * n + 2) + ' caras, ' + edges + ' aristas'],
        'Al pegarlos quedan 2 caras ocultas: caras = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' ; las ' + n + ' aristas de la base que coinciden se cuentan una sola vez: aristas = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' patas.',
        { mode: 'word', trap: 'Al unir cuerpos se deben restar las caras ocultas y las aristas coincidentes' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 90° en sentido horario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Entre cada una de las 8 direcciones adyacentes hay 45°; girar 90° en sentido horario equivale a 2 pasos: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 90° en sentido antihorario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Girar 90° en sentido antihorario equivale a 2 pasos atrás: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 45° en sentido horario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Cada giro de 45° equivale a 1 paso; desde ' + DIRS8[start] + ' 1 paso en sentido horario es ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 45° en sentido antihorario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Girar 45° en sentido antihorario equivale a 1 paso atrás: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 135° en sentido horario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 pasos; desde ' + DIRS8[start] + ' contando 3 pasos en sentido horario se llega a ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; tras girar 135° en sentido antihorario, ¿hacia qué dirección apunta ahora?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° equivale a 3 pasos; desde ' + DIRS8[start] + ' contando 3 pasos en sentido antihorario se llega a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'La aguja de la brújula apunta originalmente hacia « ' + DIRS8[start] + ' », ¿hacia qué dirección apuntará después de girar 180° (media vuelta)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Girar 180° equivale a 4 divisiones, por lo que apunta exactamente en sentido opuesto: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '¿Cuál es la dirección opuesta a « ' + DIRS8[start] + ' », ¿cuál es su dirección completamente opuesta?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'El este se opone al oeste y el sur al norte; por lo tanto, ' + DIRS8[start] + ' tiene como dirección opuesta el ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' mirando hacia « ' + DIRS8[start] + ' », después de girar 3 ángulos rectos (270°) en sentido horario, ¿hacia qué dirección mira ahora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Girar 270° (6 divisiones) en sentido horario equivale a girar 90° (2 divisiones) en sentido antihorario; el resultado es mirar hacia ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Empezando desde « ' + DIRS8[start] + ' » en sentido horario hasta « ' + DIRS8[end] + ' », ¿cuántos grados se ha girado en total?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Si empieza el ' + DIRS8[start] + ' contando en sentido horario hasta ' + DIRS8[end] + ' se recorren ' + steps + ' casillas: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' mirando hacia « ' + DIRS8[start] + ' », y escucha la orden «girar a la ' + (right ? 'derecha' : 'izquierda') + ' » (90°), ¿hacia qué dirección mira ahora?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Girar a la derecha = girar 90° en sentido horario; girar a la izquierda = girar 90° en sentido antihorario, por lo tanto gira hacia ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'El robot miraba originalmente hacia « ' + DIRS8[start] + ' »; después de girar 225° en sentido horario, ¿hacia qué dirección mira ahora?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 divisiones; desde ' + DIRS8[start] + ' contando 5 divisiones en sentido horario se llega a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'En el mapa, ' + pl[0] + ' ¿Qué día está entre ' + pl[1] + ' — dirección « ' + DIRS8[d] + ' ». Entonces, ' + pl[1] + ' ¿Qué día está entre ' + pl[0] + ': ¿en qué dirección está?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'el punto de observación cambia de « ' + pl[1] + ' » a « ' + pl[0] + ' », la dirección será exactamente opuesta: ' + DIRS8[d] + ' tiene como opuesto ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Al intercambiar el punto de referencia, la dirección se invierte' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' giró en sentido horario ' + deg + ' ° y ahora mira hacia « ' + DIRS8[end] + ' ». ¿Hacia qué dirección miraba «originalmente»?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Para hallar la dirección original hay que «retroceder en sentido contrario»: desde ' + DIRS8[end] + ' girar en sentido antihorario ' + deg + '°(' + steps + ' divisiones), volviendo a ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Al deducir la dirección original, error al girar de nuevo en el mismo sentido' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Originalmente orientado hacia « ' + DIRS8[start] + ' »; primero gira en sentido horario ' + (s1 * 45) + ' ° y luego en sentido antihorario ' + (s2 * 45) + ' °. ¿Hacia qué dirección mira al final?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Giro neto = en sentido horario ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = en sentido horario ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' divisiones), llegando a ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Error al sumar los giros horario y antihorario en vez de restarlos' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['la parte derecha', 'sur', 'norte', 'oeste', 'este'],
        ['la parte inferior', 'oeste', 'este', 'sur', 'norte']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'la parte derecha'
        ? 'En un mapa con una rosa de los vientos especial, el «Norte» apunta hacia [la parte derecha] de la hoja. Entonces, ¿qué punto cardinal representa [la parte inferior] de la hoja?'
        : 'En un mapa con una rosa de los vientos especial, el «Norte» apunta hacia [la parte inferior] de la hoja. Entonces, ¿qué punto cardinal representa [la parte derecha] de la hoja?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Calcula según el orden horario «Norte → Este → Sur → Oeste»: si el Norte está a la derecha, entonces el Este está abajo, el Sur a la izquierda... ¡un momento! ¡Compruébalo con cuidado!',
        { mode: 'mc', trap: 'Deducción de direcciones en mapas donde el Norte no está arriba' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'La veleta apuntaba originalmente hacia « ' + DIRS8[start] + ' »; tras girar en sentido antihorario ' + deg + ' °, ¿hacia qué dirección apunta?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'girar en sentido antihorario ' + deg + '°(' + steps + ' divisiones) = girar en sentido horario ' + (360 - deg) + '°(' + (8 - steps) + ' divisiones), apuntando hacia ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Giro antihorario de ángulo grande' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Para girar de « ' + DIRS8[start] + ' » a « ' + DIRS8[end] + ' », ¿cuál es la forma de girar la «menor» cantidad de grados?',
        'girar en sentido antihorario ' + deg + '°', ['Girar en sentido horario ' + deg + '°', 'Girar en sentido horario ' + (360 - deg) + '°', 'girar en sentido antihorario ' + (360 - deg) + '°'],
        'Si empieza el ' + DIRS8[start] + ' En sentido antihorario solo se necesitan ' + Math.abs(steps) + ' divisiones (' + deg + ' °), ¡menos que los ' + (360 - deg) + ' ° en sentido horario!',
        { mode: 'mc', trap: 'Se debe elegir el ángulo menor y no el ángulo mayor en sentido horario' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Problema) Mateo sale de ' + pl[0] + ', primero camina hacia el « ' + DIRS8[d1] + ' » hasta ' + pl[1] + ' y luego hacia el « ' + DIRS8[d2] + ' » hasta ' + pl[2] + '. Si regresa por el mismo camino desde ' + pl[2] + ' hasta ' + pl[0] + ', ¿hacia qué dirección debe ir primero para llegar a ' + pl[1] + ' y luego hacia qué dirección para volver a ' + pl[0] + '?',
        'Primero hacia el ' + DIRS8[r2] + ', y luego hacia el ' + DIRS8[r1],
        ['Primero hacia el ' + DIRS8[r1] + ', y luego hacia el ' + DIRS8[r2], 'Primero hacia el ' + DIRS8[d2] + ', y luego hacia el ' + DIRS8[d1], 'Primero hacia el ' + DIRS8[d1] + ', y luego hacia el ' + DIRS8[d2]],
        'Al volver por el mismo camino, no solo se invierte la dirección de cada tramo, sino también el orden: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), y luego ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'En el camino de vuelta, las direcciones se invierten y el orden se revierte' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['avanza 2 cuadros hacia el norte y luego 2 cuadros hacia el este', 'noreste', 'noroeste', 'sureste', 'suroeste'],
        ['avanza 3 cuadros hacia el sur y luego 3 cuadros hacia el oeste', 'suroeste', 'sureste', 'noroeste', 'noreste'],
        ['avanza 2 cuadros hacia el norte y luego 2 cuadros hacia el oeste', 'noroeste', 'noreste', 'suroeste', 'sureste'],
        ['avanza 2 cuadros hacia el sur y luego 2 cuadros hacia el este', 'sureste', 'suroeste', 'noreste', 'noroeste']
      ]);
      return H.mkQ(3, '(Problema) En una hoja cuadriculada, ' + name + ' parte del punto de origen O, primero ' + pack[0] + ' y llega al punto final P. ¿En qué dirección se encuentra el punto P respecto al punto O? (Indica la dirección desde O hacia P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'El número de cuadros hacia el norte/sur y hacia el este/oeste es igual, por lo que forman una dirección diagonal de 45°: el punto P está respecto al origen O al ' + pack[1] + '。',
        { mode: 'mc', trap: 'Distinguir entre «dirección de P respecto a O» y «dirección de O respecto a P»' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['la parte derecha', 'la parte inferior', 'este', 'sur', 'oeste', 'norte'],
      ['la parte derecha', 'la parte izquierda', 'sur', 'este', 'oeste', 'norte'],
      ['la parte inferior', 'la parte derecha', 'oeste', 'este', 'sur', 'norte'],
      ['la parte izquierda', 'la parte superior', 'este', 'oeste', 'sur', 'norte']
    ]);
    return H.mkQ(2, 'En un mapa girado, la rosa de los vientos muestra que el «Norte» apunta hacia [' + pack[0] + '] de la hoja. Siguiendo el orden horario «Norte → Este → Sur → Oeste», [' + pack[1] + '] de la hoja representa ¿qué punto cardinal?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Empareja la brújula en sentido horario (Norte → Este → Sur → Oeste): cuando el Norte apunta hacia ' + pack[0] + ', ' + pack[1] + ' debe ser ' + pack[2] + '!',
      { mode: 'mc', trap: 'Emparejamiento horario en mapas donde el Norte no está arriba' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['coro', 'equipo de baloncesto', 'taller de programación', 'clase de dibujo', 'equipo de atletismo', 'equipo de natación'], 3);
    var v1 = [H.ri(3, 9) * 5, H.ri(3, 9) * 5, H.ri(3, 9) * 5];
    var v2 = [H.ri(3, 9) * 5, H.ri(3, 9) * 5, H.ri(3, 9) * 5];
    // 確保每組男女人數不同，且差距互不相同以便比較最多/最少
    for (var i = 0; i < 3; i++) {
      if (v1[i] === v2[i]) v2[i] = Math.min(50, v2[i] + 5);
    }
    var diffs = [Math.abs(v1[0] - v2[0]), Math.abs(v1[1] - v2[1]), Math.abs(v1[2] - v2[2])];
    if (diffs[0] === diffs[1]) v1[1] = Math.min(50, Math.max(10, v1[1] + (v1[1] >= v2[1] ? 5 : -5)));
    diffs = [Math.abs(v1[0] - v2[0]), Math.abs(v1[1] - v2[1]), Math.abs(v1[2] - v2[2])];
    if (diffs[2] === diffs[0] || diffs[2] === diffs[1]) v2[2] = Math.min(50, Math.max(10, v2[2] + 10));
    var svg = H.SVG5.compBar(cats, 'Niños', v1, 'Niñas', v2, 50, 10, 'Personas');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Según el gráfico de barras compuestas adjunto, en « ' + d.cats[idx] + ' », ¿cuántos niños participan?',
        d.v1[idx] + ' personas', [d.v2[idx] + ' personas', (d.v1[idx] + d.v2[idx]) + ' personas', (d.v1[idx] + 5) + ' personas'],
        'Según la leyenda, la barra azul representa a los niños; ' + d.cats[idx] + ' la altura de la barra azul corresponde a ' + d.v1[idx] + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Según el gráfico de barras compuestas adjunto, en « ' + d.cats[idx] + ' », ¿cuántas niñas participan?',
        d.v2[idx] + ' personas', [d.v1[idx] + ' personas', (d.v1[idx] + d.v2[idx]) + ' personas', (d.v2[idx] + 5) + ' personas'],
        'Según la leyenda, la barra roja representa a las niñas; ' + d.cats[idx] + ' la altura de la barra roja corresponde a ' + d.v2[idx] + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Según el gráfico de barras compuestas adjunto, en « ' + d.cats[idx] + ' », ¿cuántos niños y niñas participan en total?',
        sum + ' personas', [Math.abs(d.v1[idx] - d.v2[idx]) + ' personas', d.v1[idx] + ' personas', (sum + 10) + ' personas'],
        d.cats[idx] + ' Total = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Según el gráfico de barras compuestas adjunto, en « ' + d.cats[idx] + ' », ¿cuál es la diferencia entre el número de niños y de niñas?',
        diff + ' personas', [(d.v1[idx] + d.v2[idx]) + ' personas', (diff + 5) + ' personas', Math.max(d.v1[idx], d.v2[idx]) + ' personas'],
        'Diferencia = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Según la figura, ¿cuántos [niños] hay en total en los tres talleres?',
        s1 + ' personas', [s2 + ' personas', (s1 + s2) + ' personas', (s1 + 10) + ' personas'],
        'Suma de niños de los tres talleres = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Según la figura, ¿cuántas [niñas] hay en total en los tres talleres?',
        s2 + ' personas', [s1 + ' personas', (s1 + s2) + ' personas', (s2 + 10) + ' personas'],
        'Suma de niñas de los tres talleres = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' alumnos.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['lunes', 'martes', 'miércoles'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Observa el gráfico de barras compuestas adjunto: ¿cuántos libros prestados representa cada «1 división grande» del eje vertical?',
        step + ' libros', [(step * 2) + ' libros', (step / 2) + ' libros', (step * 5) + ' libros'],
        'Observa que la marca adyacente del eje vertical pasa de 0 a ' + step + ', por lo que cada división grande representa ' + step + ' libros.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Libros en chino', v1, 'Libros en inglés', v2, step * 5, step, 'N.º de libros') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Según la figura, ¿qué taller tiene el mayor número de [niños]?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Los tres tienen la misma cantidad'],
        'Comparando las tres barras azules, la más alta es ' + cats[bestIdx] + ' (45 personas).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Niños', vals, 'Niñas', v2, 50, 10, 'Personas') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Según la figura, ¿qué taller tiene el mayor [número total de personas]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Los tres tienen la misma cantidad'],
        c2[bestIdx] + ' ¡En total son ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 personas, la mayor cantidad de los tres grupos.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Niños', a2, 'Niñas', b2, 50, 10, 'Personas') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Según la figura, ' + cats[0] + ' tiene más niños que ' + cats[1] + ', ¿por cuántas personas?',
        '20 personas', ['15 personas', '10 alumnos', '70 personas'],
        cats[0] + ' 45 niños - ' + cats[1] + ' 25 niños = 20 personas.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Niños', v1, 'Niñas', v2, 50, 10, 'Personas') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Según la figura, ¿cuántas participaciones [en total] suman los niños y las niñas de los tres talleres?',
        tot + ' participaciones', [s1 + ' participaciones', (tot - s1) + ' participaciones', (tot + 10) + ' participaciones'],
        'Niños en total ' + s1 + ' + niñas en total ' + (tot - s1) + ' = ' + tot + ' participaciones.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'En estadística, ¿qué ventaja principal tiene usar un «gráfico de barras compuestas» (barras dobles paralelas) frente a un gráfico de barras simple?',
        'Permite comparar lado a lado la diferencia entre dos grupos de datos relacionados dentro de una misma categoría',
        ['Permite mostrar la tendencia de variación continua de la temperatura durante un día', 'Permite mostrar con precisión el ángulo central de cada parte respecto al total', 'Permite no dibujar la escala del eje vertical'],
        'El gráfico de barras compuestas es adecuado para comparar dos grupos de datos lado a lado (por ejemplo, niños y niñas, primer y segundo trimestre); para cambios continuos se usa el gráfico de líneas y para proporciones el gráfico circular.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Según la figura, ¿en qué taller hay la [mayor diferencia entre el número de niños y de niñas]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'La diferencia es igual en los tres grupos'],
        c2[bestIdx] + ' 45 niños y 20 niñas, una diferencia de 25 personas, la mayor de los tres grupos (¡no basta con mirar la barra más alta!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Niños', a2, 'Niñas', b2, 50, 10, 'Personas'), trap: 'Error al elegir el de mayor total en lugar del de mayor diferencia' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Según la figura, ¿en qué taller es [más parecido] el número de niños y de niñas?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'No hay diferencia'],
        c2[bestIdx] + ' La diferencia entre niños y niñas es solo de 35 - 30 = 5 personas; las alturas de ambas barras son las más parecidas.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Niños', a2, 'Niñas', b2, 50, 10, 'Personas'), trap: 'Más parecido significa menor diferencia de altura' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Clase 4A', 'Clase 4B', 'Clase 4C'], ['Clase 5A', 'Clase 5B', 'Clase 5C'], ['Grupo A', 'Grupo B', 'Grupo C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Según la figura, ¿en cuántas personas supera el [total de niños] al [total de niñas] en los tres grupos?',
        diff + ' personas', [(diff - 5) + ' personas', (diff + 10) + ' personas', (s1 + s2) + ' personas'],
        'Niños en total ' + v1.join('+') + ' = ' + s1 + ' personas; niñas en total ' + v2.join('+') + ' = ' + s2 + ' personas; superan en ' + s1 + ' − ' + s2 + ' = ' + diff + ' alumnos.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Niños', v1, 'Niñas', v2, 50, 10, 'Personas'), trap: 'Comparar el total del gráfico puede llevar a restar solo un grupo' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['manzana', 'naranja', 'pera'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['manzana', 'Mango', 'sandía'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['uva', 'naranja', 'fresa'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'El gráfico de barras compuesto muestra las ventas de la frutería por la mañana y por la tarde. ¿Qué fracción del total de ventas del día de las tres frutas corresponde a « ' + set[0][idx] + ' » en todo el día? (Simplifica a fracción irreducible)',
        set[4], set[5],
        'Todo el día ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' unidades; total = ' + tot + ' unidades; representan ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Mañana', set[1], 'Tarde', set[2], 40, 10, 'Cantidad'), trap: 'Olvidó sumar mañana y tarde antes de simplificar' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Enero', 'Febrero', 'Marzo'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'El gráfico muestra las ventas de cuadernos (a ' + p1 + ' $ cada uno) y carpetas (a ' + p2 + ' $ cada una) de una papelería de enero a marzo. En ' + cats[mIdx] + ', ¿cuánto se recaudó en total por ambos artículos?',
        rev + ' €', [((v1[mIdx] + v2[mIdx]) * p1) + ' €', ((v1[mIdx] + v2[mIdx]) * p2) + ' €', (rev + 50) + ' €'],
        cats[mIdx] + ' Cuadernos: ' + v1[mIdx] + ' uds. × ' + p1 + ' $ = ' + (v1[mIdx] * p1) + ' $; carpetas: ' + v2[mIdx] + ' uds. × ' + p2 + ' $ = ' + (v2[mIdx] * p2) + ' $; total: ' + rev + ' $ (¡fíjate en que los precios unitarios son distintos!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Cuadernos', v1, 'carpeta', v2, 40, 10, 'Cantidad'), trap: 'Los dos artículos tienen distinto precio; no se suman antes de multiplicar' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Club de Matemáticas', 'Club de Ciencias', 'Club de Arte', 'Club de Música', 'Club de Teatro'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Según el gráfico, ¿en cuántos clubes hay [más niñas que niños]? ¿Cuántas niñas hay en total en esos clubes?',
        '2 clubes, en total ' + sumF + ' personas', ['1 club, en total ' + c + ' personas', '2 clubes, en total ' + (a + b + c) + ' personas', '3 clubes, en total ' + (a + b + c) + ' personas'],
        'Los clubes con más niñas que niños son ' + cats[1] + '(' + b + '＞' + v1[1] + ') y ' + cats[2] + '(' + c + '＞' + v1[2] + '), 2 clubes en total; niñas en total: ' + b + ' + ' + c + ' = ' + sumF + ' alumnos.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Niños', v1, 'Niñas', v2, 50, 10, 'Personas'), trap: 'Tras filtrar por la condición, sumar solo los clubes que la cumplen' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1.er trimestre', '2.º trimestre', '3.er trimestre'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Problema con planteamiento) El gráfico muestra las ventas de bicicletas de las sucursales A y B en los tres primeros trimestres. ¿Cuántas bicicletas más vendió en promedio por trimestre la sucursal B que la sucursal A?',
        dAvg + ' taxis', [(dAvg * 3) + ' taxis', (dAvg * 2) + ' taxis', (baseA + dAvg) + ' taxis'],
        'Ventas totales de la sucursal A = ' + v1.join('+') + ' = ' + s1 + ' bicicletas, promedio: ' + baseA + ' bicicletas; ventas totales de la sucursal B = ' + v2.join('+') + ' = ' + s2 + ' bicicletas, promedio: ' + (baseA + dAvg) + ' bicicletas; diferencia = ' + dAvg + ' autocares.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Sucursal A', v1, 'Sucursal B', v2, 50, 10, 'Ventas (bicicletas)'), trap: 'Olvidó dividir entre 3 trimestres y respondió la diferencia total: ' + (dAvg * 3) + ' taxis' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Problema con planteamiento) El gráfico muestra el número de niños y niñas de los tres cursos superiores que participan en el día deportivo. Incluyendo 3.º de primaria, la escuela prevé un total de ' + target + ' niños participantes. ¿Cuántos niños de 3.º de primaria participan? (¡Cuidado con no sumar por error a las niñas!)',
        need + ' niños', [Math.abs(target - s2) + ' niños', (need + 10) + ' niños', (need + 5) + ' niños'],
        'Total de niños en cursos superiores = ' + v1.join(' + ') + ' = ' + s1 + ' niños; niños de 3.º = ' + target + ' − ' + s1 + ' = ' + need + ' niños.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Niños', v1, 'Niñas', v2, 50, 10, 'Personas'), trap: 'El gráfico incluye datos distractores de niñas' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Escribe \"600 741 000\" con palabras: ______","seiscientos millones setecientos cuarenta y un mil",[],"Agrupa las cifras de tres en tres desde la derecha: 600 | 741 | 000 -> seiscientos millones setecientos cuarenta y un mil (los ceros finales no se leen). | Criterio de corrección: 0 puntos si se omite alguna palabra de valor posicional o si se añaden ceros finales erróneamente.","fill","Lectura de números de varias cifras con múltiples ceros entre los millones y los millares",null],[1,"Escribe \"cuatrocientos millones veintiocho mil trescientos\" en cifras arábigas: ______","400 028 300 (o 400028300)",[],"Periodo de los millones: 400, periodo de los millares: 028, periodo de las unidades: 300; combinados forman 400 028 300. | Criterio de corrección: 0 puntos si se omite algún cero de relleno posicional.","fill","Conversión de números en palabras a cifras arábigas con ceros posicionales",null],[1,"Escribe \"veinte millones sesenta y siete mil cuatro\" en cifras arábigas: ______","20 067 004 (o 20067004)",[],"Periodo de los millones: 20, periodo de los millares: 067, periodo de las unidades: 004; se escribe 20 067 004. | Criterio de corrección: Otorgar el punto por el número correcto.","fill","Ceros intermedios tanto en el periodo de los millares como en el de las unidades",null],[1,"¿Cuál de los siguientes números tiene un 4 en la posición de las decenas de millón y un 3 en la posición de las decenas de millar?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 es un número de 8 cifras con un 4 en las decenas de millón, 5 en las unidades de millón, 0 en las centenas de millar y 3 en las decenas de millar; 4 930 000 y 4 238 000 solo tienen 7 cifras (su orden mayor son las unidades de millón). | Criterio de corrección: Otorgar el punto por elegir 45 039 000.","mc","Doble comprobación de valor posicional en decenas de millón y decenas de millar",null],[1,"(a) Redondea 84 783 324 al millón más cercano: ______; (b) Redondea 217 763 a la decena de millar más cercana: ______.","(a) 85 000 000; (b) 220 000",[],"(a) La cifra de las centenas de millar es 7 >= 5, así que se redondea hacia arriba a 85 000 000; (b) La cifra de las unidades de millar es 7 >= 5, así que se redondea hacia arriba a 220 000. | Criterio de corrección: 1 punto por cada espacio; no omitir los ceros finales.","fill","Redondeo de números de varias cifras a la decena de millar y al millón más cercanos",null],[1,"Completa los espacios según el patrón (todos deben ser correctos para obtener el punto): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Se suma 1000 cada vez, llevando una unidad hacia las decenas de millar al pasar de 389 000 a 390 000 y 391 000. | Criterio de corrección: Todas las respuestas deben ser correctas para obtener puntuación.","fill","Conteo de 1000 en 1000 cruzando un cambio de decena de millar",null],[1,"Escribe con palabras el \"menor número impar de 7 cifras\": ______","un millón uno",[],"El menor número de 7 cifras es 1 000 000 (par); al sumarle 1 se obtiene el menor número impar de 7 cifras, 1 000 001, que se lee \"un millón uno\". | Criterio de corrección: 0 puntos si se responde \"un millón\" (es par).","fill","Escritura con palabras del menor número impar de 7 cifras",null],[2,"Elige 7 tarjetas de entre las siguientes 8 tarjetas numéricas \"5, 8, 4, 7, 1, 3, 2, 9\" para formar el mayor número impar de 7 cifras: ______","9 875 431",[],"Para maximizar el número de 7 cifras, coloca las cifras mayores 9, 8, 7, 5, 4, 3 en las seis primeras posiciones (descartando la cifra par 2) y pon la menor cifra impar 1 en las unidades, obteniendo 9 875 431 (que es mayor que 9 875 423, obtenido si se descarta el 1). | Criterio de corrección: Error habitual: descartar por costumbre la cifra menor 1 y obtener 9 875 423 (sin notar que descartar el 2 permite poner un 3 en las decenas), 0 puntos.","fill","Selección de 7 entre 8 tarjetas para formar el mayor número impar de 7 cifras",null],[2,"¿Cuál es el menor número que se debe sumar a \"9 999 997\" para obtener un número impar de 8 cifras? ______","4",[],"El menor número de 8 cifras es 10 000 000 (par), por lo que el menor número impar de 8 cifras es 10 000 001; 10 000 001 - 9 999 997 = 4. | Criterio de corrección: Es fácil pasar por alto la palabra \"impar\" y responder 3 (obteniendo el par 10 000 000), 0 puntos.","fill","Doble trampa: llevar hasta un número \"impar\" de 8 cifras",null],[2,"Observa atentamente el ábaco de 6 columnas (que muestra 235 904). En este número, el valor que representa la cifra de las decenas de millar es ______ veces el valor que representa la cifra de las unidades de millar.","6",[],"El \"3\" en las decenas de millar vale 30 000, y el \"5\" en las unidades de millar vale 5000; 30 000 ÷ 5000 = 6 veces. | Criterio de corrección: Muchos alumnos memorizan mecánicamente \"órdenes adyacentes difieren en 10 veces\" y responden erróneamente 10, 0 puntos.","fill","Razón entre los valores de las decenas de millar y las unidades de millar (30000 ÷ 5000 = 6, ¡no 10!)",{"kind":"abacus_6col","columns":["CM","DM","UM","C","D","U"],"beads":[2,3,5,9,0,4]}],[2,"El gasto de la Empresa A el año pasado fue de $635 694. Al redondearlo a la \"unidad de millar\" más cercana, la Empresa A y la Empresa B tuvieron exactamente el mismo gasto. ¿Cuál de los siguientes podría ser el gasto real de la Empresa B?","$636 423",["$635 204","$636 647","$634 780"],"Al redondear los $635 694 de la Empresa A a la unidad de millar más cercana se obtiene $636 000. Comprobando cada opción: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Criterio de corrección: Otorgar el punto por elegir $636 423.","mc","Deducción del valor real a partir de un valor idéntico redondeado a la unidad de millar más cercana",null],[3,"Ordena los siguientes cuatro números de mayor a menor (escribe las letras; todos deben ser correctos para obtener el punto):\nA. doscientos cuarenta millones nueve   B. el menor número impar de 9 cifras   C. 231 500 000   D. noventa y ocho millones","A > C > B > D",[],"Convierte a cifras arábigas para comparar: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; por lo tanto, A > C > B > D. | Criterio de corrección: Todos deben estar bien; los alumnos suelen situar erróneamente noventa y ocho millones (8 cifras) antes que el menor número impar de 9 cifras.","fill","Ordenación combinada de números en palabras, cifras arábigas y definiciones verbales (todo o nada)",null],[2,"Sabiendo que un número entero positivo K tiene exactamente 3 divisores, a saber, 1, 5 y K, entonces K = ______.","25",[],"Tener solo un divisor (5) además de 1 y de sí mismo significa que K = 5 × 5 = 25 (sus 3 divisores son 1, 5 y 25). | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Repaso de divisores: un número con exactamente 3 divisores debe ser el cuadrado de un número primo",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Da tu respuesta en su forma más simple)","9 19/36",[],"Busca el denominador común 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Criterio de corrección: La respuesta debe reducirse a un número mixto irreducible.","fill","Suma de números mixtos con distinto denominador y simplificación",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Agrupa primero los dos sustraendos: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Resta consecutiva de dos fracciones heterogéneas a un número entero",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Convierte a denominador 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Operaciones combinadas de suma y resta de números mixtos heterogéneos con reagrupación",null],[1,"Entre 3 9/11, 2 1/2 y 2 3/8, la fracción menor es ______.","2 3/8",[],"Compara primero las partes enteras: 3 9/11 es la mayor; luego compara 1/2 (= 4/8) y 3/8: 3/8 es menor, así que 2 3/8 es la menor. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Comparación del tamaño de tres números mixtos",null],[1,"El hermano mayor participa en un maratón de 42 km. Corre 15 5/6 km hasta el primer puesto de agua y luego corre otros 7 3/4 km hasta el segundo puesto de agua. ¿Cuántos km de carrera quedan?","18 5/12 km",[],"Distancia restante: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nRespuesta: Quedan 18 5/12 km de carrera. | Criterio de corrección: Se requiere la expresión completa, los pasos, la respuesta simplificada y la oración final.","word","Problema verbal para hallar la distancia restante en km mediante resta",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Da tu respuesta en su forma más simple)","8 5/9",[],"Convierte a fracciones impropias: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Criterio de corrección: Error común: multiplicar las partes enteras y las fraccionarias por separado (escribiendo 6×1 + 2/9×3/8), 0 puntos.","fill","Multiplicación de números mixtos convirtiéndolos a fracciones impropias y simplificando en cruz",null],[1,"5/12 × (3 - 1 1/5) = ? (Da tu respuesta en su forma más simple)","3/4",[],"Dentro del paréntesis: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Criterio de corrección: Restar puntos si no se reduce a su forma más simple (escribiendo 9/12).","fill","Cálculo del paréntesis antes de multiplicar fracciones",null],[2,"Una novela consta del Tomo 1 y el Tomo 2. El Tomo 1 tiene 240 páginas y el Tomo 2 tiene 1 1/15 veces la cantidad de páginas del Tomo 1. ¿Cuántas páginas tienen los dos tomos \"en total\"?","496 páginas",[],"Total de páginas: 240 + 240 × 1 1/15 = 240 + 256 = 496 (páginas) (o 240 × (1 + 1 1/15) = 496 páginas)\nRespuesta: Los dos tomos tienen 496 páginas en total. | Criterio de corrección: Hallar solo el Tomo 2 (256 páginas) y olvidar sumar el Tomo 1 (240 páginas) da una expresión incorrecta y 0 puntos.","word","El Tomo 2 es 1 1/15 veces el Tomo 1; hallar el total de páginas de ambos tomos",null],[2,"Cada cartón de té con limón contiene 250 mL. Una botella de té con limón tiene \"9/10 más\" de capacidad que un cartón (es decir, 9/10 de la capacidad de un cartón más). Una botella de té con limón tiene ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (o 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Criterio de corrección: No calcular erróneamente 250 + 9/10 = 250 9/10 mL (olvidando multiplicar por la base de 250 mL).","fill","\"9/10 más\" es una proporción fraccionaria, no una cantidad real en mL",null],[3,"Hacer un lazo de cinta requiere 1 1/6 m de cinta. Mamá tiene 12 1/2 m de cinta y quiere hacer 10 lazos.\n(a) ¿Tiene suficiente cinta? (Sí / No): ______;\n(b) ¿Por qué? (Explica usando una expresión): ______.","(a) Sí; (b) Hacer 10 lazos solo requiere 1 1/6 × 10 = 11 2/3 m, que es menos que 12 1/2 m (sobran 5/6 m)",[],"Cinta necesaria = (7/6) × 10 = 70/6 = 11 2/3 m; como 11 2/3 < 12 1/2, sí tiene suficiente cinta. | Criterio de corrección: La conclusión y la justificación matemática deben coincidir plenamente para obtener la puntuación completa.","fill","Pregunta abierta de justificación al estilo de Hong Kong: \"¿Es suficiente? ¿Por qué?\"",null],[1,"Un cachorro come 1/6 kg de comida para perros cada día. ¿Cuántos kg de comida para perros come en una semana? (Da tu respuesta como número mixto)","1 1/6 kg",[],"Hay 7 días en una semana.\nTotal de comida consumida: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nRespuesta: Come 1 1/6 kg de comida para perros en una semana. | Criterio de corrección: Debe expresarse como el número mixto 1 1/6 (no dejarlo como fracción impropia 7/6).","word","Multiplicación de fracciones combinada con 1 semana (7 días)",null],[1,"Una bolsa de arroz rojo pesa 2 kg, y una bolsa de arroz blanco pesa 4 1/2 veces lo que pesa la bolsa de arroz rojo. La familia del Sr. Chan comió 1/6 de una bolsa de arroz blanco la semana pasada, lo que significa que comieron ______ kg de arroz blanco.","1 1/2 (o 1.5)",[],"Una bolsa de arroz blanco pesa 2 × 4 1/2 = 9 kg; cantidad consumida = 9 × 1/6 = 9/6 = 1 1/2 kg. | Criterio de corrección: Restar puntos si no se simplifica.","fill","Multiplicación de fracciones en dos pasos (hallar el peso del arroz blanco y luego multiplicar por la fracción consumida)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Da tu respuesta en su forma más simple)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Criterio de corrección: Restar puntos si no se reduce a su forma irreducible (escribiendo 9/60).","fill","División de una fracción entre un número entero usando el recíproco y simplificando",null],[1,"24 ÷ 3 3/13 = ? (Da tu respuesta en su forma más simple)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Criterio de corrección: La respuesta debe ser un número mixto en su forma más simple.","fill","División de un número entero entre un número mixto usando el recíproco de la fracción impropia",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Da tu respuesta en su forma más simple)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Criterio de corrección: Otorgar el punto por la respuesta simplificada correcta.","fill","Multiplicación y división combinadas de fracciones (invertir solo el divisor)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Da tu respuesta en su forma más simple)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Criterio de corrección: Los alumnos suelen olvidar tomar también el recíproco del segundo divisor.","fill","División consecutiva de fracciones multiplicando por los recíprocos de todos los divisores",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Da tu respuesta en su forma más simple)","3 1/6",[],"Parte izquierda: (25/12) × (4/5) = 5/3 = 1 2/3; parte derecha: (11/3) × (9/22) = 3/2 = 1 1/2; suma = 1 4/6 + 1 3/6 = 3 1/6. | Criterio de corrección: La respuesta debe ser un número mixto en su forma más simple.","fill","Jerarquía de operaciones: multiplicación y división antes de la suma con fracciones",null],[1,"¿Cuál de las siguientes expresiones es la más adecuada para estimar el valor de \"5 7/10 ÷ 2 3/4\"?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 está cerca de 6 (7/10 > 1/2); 2 3/4 está cerca de 3 (3/4 > 1/2); por lo tanto, 6 ÷ 3 es la estimación más adecuada. | Criterio de corrección: Otorgar el punto por elegir 6 ÷ 3.","mc","Estimación de la división de números mixtos redondeando al entero más cercano",null],[1,"¿Cuántos \"5/7\" sumados entre sí dan una suma de 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Criterio de corrección: Otorgar el punto por elegir 12.","mc","De suma repetida a división: cuántos 5/7 suman 8 4/7",null],[1,"Una caja de fresas pesa 10 1/2 kg. Un tendero divide 1/2 de la caja en 3 porciones iguales. ¿Cuántos kg pesa cada porción? (Da tu respuesta en su forma más simple)","1 3/4 kg",[],"Peso de cada porción: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nRespuesta: Cada porción pesa 1 3/4 kg. | Criterio de corrección: Se requiere la expresión completa, los pasos, la forma más simple y la oración de respuesta.","word","Problema verbal de reparto equitativo usando división de fracciones",null],[2,"Si 6/11 ÷ □ = 1/33, entonces □ = ______.","18",[],"Divisor = Dividendo ÷ Cociente = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Criterio de corrección: Error común: calcular (6/11) × (1/33), 0 puntos.","fill","Hallar el divisor desconocido en una división de fracciones",null],[2,"Una tienda de comestibles tiene 3 cajas de fideos de arroz de igual peso, que pesan 14 2/5 kg en total. Si cada paquete de fideos de arroz pesa 2/5 kg, ¿cuántos paquetes hay en \"una caja\"?","12 paquetes",[],"Paquetes en una caja: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (paquetes)\nRespuesta: Hay 12 paquetes en una caja. | Criterio de corrección: Error común: olvidar dividir entre 3 y obtener 36 paquetes para las 3 cajas (expresión incorrecta, 0 puntos).","word","División en dos pasos: del peso total de 3 cajas a los paquetes en \"1 caja\"",null],[2,"Un camarero vierte 3 4/5 L de salsa de soja en botellas de 3/8 L de capacidad cada una. \"Como máximo\", ¿cuántas botellas se pueden llenar por completo?","10 botellas",["9 botellas","11 botellas","12 botellas"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (botellas); el resto no alcanza para llenar otra botella, así que como máximo se pueden llenar 10 botellas. | Criterio de corrección: Otorgar el punto por elegir 10 botellas.","mc","División de fracciones redondeando hacia abajo (cuántas botellas se pueden llenar como máximo)",null],[2,"La capacidad de una pecera es de 30 L, y cada cubo contiene como máximo 8 1/2 L de agua. Para llenar la pecera vacía usando el cubo, ¿cuántos cubos de agua se necesitan \"como mínimo\"?","4 cubos",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (cubos)\nCon 3 cubos no basta para llenar la pecera, así que se necesitan como mínimo 4 cubos.\nRespuesta: Se necesitan como mínimo 4 cubos de agua. | Criterio de corrección: Escribir 3 9/17 cubos o 3 cubos pierde el punto de la respuesta.","word","División de fracciones redondeando hacia arriba (cuántos cubos se necesitan como mínimo)",null],[3,"Mamá vierte 2 1/2 L de leche de soja en botellas de 4/5 L de capacidad cada una:\n(a) Como máximo se pueden llenar ______ botellas;\n(b) Después de llenar las botellas, quedan ______ L de leche de soja;\n(c) Si Mamá quiere llenar \"una botella más\", necesita añadir al menos ______ L de leche de soja.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 botellas, así que como máximo se pueden llenar 3 botellas;\n(b) Leche de soja restante = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Nota: ¡NO es 1/8 L! 1/8 significa \"1/8 de una botella\");\n(c) Cantidad que falta = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Criterio de corrección: En (b), el error más frecuente en Hong Kong es escribir 1/8 L (confundir fracción de botella con litros), 0 puntos.","fill","Problema clave de examen de secundaria: resto real en litros y cantidad necesaria para llenar una botella más",null],[3,"Ming Hin pasó 1 3/4 horas haciendo los deberes. Si empezó a las `4:00 p.m.`, terminó a las ______. (Da tu respuesta en \"formato de 24 horas\")","17:45",[],"1 3/4 horas = 1 hora y 45 minutos; 4:00 p.m. = 16:00; 16:00 + 1 hora y 45 minutos = 17:45. | Criterio de corrección: Escribir 5:45 p.m. (no formato de 24 horas) obtiene 0 puntos; tratar 3/4 de hora como 34 min o 75 min obtiene 0 puntos.","fill","Conversión de horas fraccionarias a minutos más cambio de formato de 12 horas a 24 horas",null],[1,"Expresa cada cociente como una fracción en su forma más simple: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (como número mixto en su forma más simple).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Criterio de corrección: Restar puntos si no se reduce a su forma irreducible.","fill","Expresión de la división de dos números enteros como fracción irreducible",null],[1,"La clase 5A tiene 14 chicos y 16 chicas.\n(a) El número de chicas es ______ veces el número de chicos (número mixto en su forma más simple);\n(b) Los chicos representan ______ de toda la clase (fracción en su forma más simple).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 veces; (b) Toda la clase = 14 + 16 = 30 alumnos, así que los chicos representan 14/30 = 7/15. | Criterio de corrección: 1 punto por espacio; restar puntos si no se simplifica.","fill","Hallar la fracción respecto al total de la clase (sumar primero todos los alumnos y simplificar)",null],[2,"Mamá reparte 2 5/8 kg de gominolas en 7 partes iguales. El hermano menor toma una parte y se come \"media parte\". El hermano menor se come ______ kg de gominolas. (En su forma más simple)","3/16",[],"Cada parte pesa: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; media parte = (3/8) × (1/2) = 3/16 kg. | Criterio de corrección: Olvidar tomar \"media parte\" (escribir 3/8) obtiene 0 puntos.","fill","División de fracciones en dos pasos: dividir en 7 partes y luego tomar \"media parte\"",null],[2,"El depósito de combustible del coche de Papá tiene 33 1/2 L de gasolina. Ir y volver de la oficina cada día consume 3 3/10 L de gasolina. Como máximo, ¿cuántos viajes de ida y vuelta a la oficina puede cubrir la gasolina del depósito? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (viajes); la gasolina restante no alcanza para otro viaje de ida y vuelta, así que como máximo 10 veces. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Redondeo hacia abajo en división de fracciones para el número máximo de viajes de ida y vuelta",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; los dos números tienen 2 + 1 = 3 cifras decimales en total, lo que da 3.392. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Colocación del punto decimal al multiplicar un decimal de 2 cifras decimales por uno de 1 cifra decimal",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; los dos números tienen 2 + 2 = 4 cifras decimales en total, dando primero 0.0010 y luego eliminando el 0 final para obtener 0.001. | Criterio de corrección: Es muy fácil escribir por error 0.01 o 0.0001 (0 puntos).","fill","Multiplicación decimal que requiere ceros iniciales y eliminación del cero final",null],[1,"24.8 × 25 = ?","620",[],"Descompón 24.8 en 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Criterio de corrección: Eliminar el .0 final y escribir el número entero 620.","fill","Cálculo ingenioso: multiplicar un decimal por 25 factorizando el 4 para formar 100",null],[1,"8.3 × 0.14 = ? (Redondea tu respuesta a la décima más cercana)","1.2",[],"8.3 × 0.14 = 1.162; al redondear a la décima más cercana, la cifra de las centésimas es 6 >= 5, así que se redondea hacia arriba a 1.2. | Criterio de corrección: Restar puntos si no se redondea (escribiendo 1.162).","fill","Redondeo del producto de decimales a la décima más cercana",null],[1,"¿Cuál de las siguientes expresiones es la más adecuada para estimar el valor de \"21.49 × 9.9\"?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 tiene un 4 en las décimas, así que se redondea hacia abajo a aproximadamente 21; 9.9 tiene un 9 en las décimas, así que se redondea hacia arriba a aproximadamente 10; por tanto, 21 × 10 es la más adecuada. | Criterio de corrección: Otorgar el punto por elegir 21 × 10.","mc","Estimación de la multiplicación de decimales",null],[1,"El aula de manualidades tenía originalmente 5 rollos de cinta, cada uno de 4.83 m de largo. Después de usar 13.45 m, ¿cuántos m de cinta quedan?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Criterio de corrección: Otorgar el punto por elegir 10.7 m.","mc","Aplicación de multiplicación y resta de decimales",null],[2,"Una tienda de mariscos secos envasa calamar desmenuzado en bolsas de 0.6 kg cada una. El calamar desmenuzado cuesta $32.4 por kg. Mamá compra 7 bolsas de calamar desmenuzado. ¿Cuánto debe pagar en total? (Redondea tu respuesta a la décima más cercana)","$136.1",[],"Importe total a pagar: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dólares) ≈ 136.1 (dólares)\nRespuesta: Debe pagar aproximadamente $136.1 en total. | Criterio de corrección: Expresión correcta; la respuesta final debe redondearse a la décima más cercana ($136.1).","word","Multiplicación decimal encadenada para hallar el precio total y redondeo a la décima más cercana",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125; colocando dos cifras decimales da 11.25 (o 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Multiplicación de un número con 2 cifras decimales por un entero de 1 cifra",null]],"MATH-P5-06-DECSHIFT":[[1,"¿Cuál de las siguientes expresiones tiene el mismo valor que \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 tiene 2 + 1 = 3 cifras decimales en total; 5.4 × 0.53 también tiene 1 + 2 = 3 cifras decimales con las mismas cifras significativas, por lo que el producto no cambia. | Criterio de corrección: Otorgar el punto por elegir 5.4 × 0.53.","mc","Invariancia del producto ante desplazamientos complementarios del punto decimal",null]],"MATH-P5-05-DEC3":[[1,"¿Cuál de los siguientes números es el menor?","8.523",["8.53","9","8.8"],"Compara en orden unidades, décimas y centésimas: 8.523 < 8.53 < 8.8 < 9. | Criterio de corrección: Otorgar el punto por elegir 8.523.","mc","Comparación de decimales (tener más cifras decimales no significa ser mayor)",null],[2,"El peso del hermano mayor es 59.5997 kg. ¿Cuál es el resultado al redondear su peso a la \"centésima\" más cercana?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Al redondear a la centésima más cercana, la cifra 9 de las milésimas redondea hacia arriba; 9 + 1 = 10 en las centésimas lleva 1 a las décimas formando 6, y el \"0 de las centésimas debe mantenerse\" para indicar la precisión, escribiéndose 59.60 kg. | Criterio de corrección: Elegir 59.6 kg es una trampa clásica de los exámenes de Hong Kong (¡nunca eliminar el 0 final de la posición redondeada!).","mc","Redondeo a la centésima más cercana: regla estricta de mantener el 0 final",null],[2,"En el número \"42.573\", la diferencia entre los valores representados por la cifra \"5\" y la cifra \"3\" es ______.","0.497",[],"El \"5\" en las décimas vale 0.5 y el \"3\" en las milésimas vale 0.003; diferencia = 0.500 - 0.003 = 0.497. | Criterio de corrección: Otorgar el punto por la respuesta correcta; los alumnos suelen calcular mal 0.5 - 0.3 = 0.2 o 5 - 3 = 2.","fill","Diferencia entre dos valores posicionales en un decimal (añadir ceros para restar)",null],[2,"La capacidad de un cubo es de 2.3 L y ya contiene 1.25 L de agua. Se vierte agua de una botella de 1.8 L en el cubo hasta llenarlo por completo. ¿Cuántos L de agua quedan en la botella?","0.75 L",[],"Agua necesaria para llenar el cubo: 2.3 - 1.25 = 1.05 (L)\nAgua que queda en la botella: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nRespuesta: Quedan 0.75 L de agua en la botella. | Criterio de corrección: Usar paréntesis 1.8 - (2.3 - 1.25) o mostrar claramente los dos pasos.","word","Hallar el agua que queda en una botella después de llenar un cubo parcialmente lleno",null],[3,"La hermana mayor usa las tarjetas numéricas \"6, 8, 4, 2\" y un punto decimal para formar el \"mayor número con 2 cifras decimales\", mientras que el hermano menor usa las mismas cuatro tarjetas para formar el \"menor número con 2 cifras decimales\". La diferencia entre sus dos números es ______.","61.56",[],"El mayor número con 2 cifras decimales es 86.42 y el menor número con 2 cifras decimales es 24.86; diferencia = 86.42 - 24.86 = 61.56. | Criterio de corrección: Comprobar con cuidado los préstamos tanto en las centésimas como en las décimas al restar decimales.","fill","Diferencia entre el mayor y el menor número de 2 cifras decimales formados con 4 tarjetas",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Resta de un número de 2 cifras decimales a un número entero con préstamo",null]],"MATH-P5-10-PARAAREA":[[2,"Halla el área del paralelogramo. Su área es ______ cm².","126",[],"Área del paralelogramo = base × altura correspondiente = 14 × 9 = 126 cm² (¡el lado oblicuo de 11 cm no es la altura; es un distractor!). | Criterio de corrección: Multiplicar por el lado oblicuo 14 × 11 = 154 obtiene 0 puntos.","fill","Área del paralelogramo con el lado oblicuo como distractor redundante",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Un paralelogramo tiene un área de 702 m², una altura de 26 m y un lado oblicuo de 30 m. La longitud de su base correspondiente es ______ m.","27",[],"Base = Área ÷ Altura = 702 ÷ 26 = 27 m (el lado oblicuo de 30 m es un distractor). | Criterio de corrección: Restar puntos si falta la unidad o es incorrecta.","fill","Hallar la base de un paralelogramo dados el área y la altura (con distractor de lado oblicuo)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Un paralelogramo tiene una base de 20 cm, un lado oblicuo de 25 cm y un área de 440 cm². ¿Cuál es su altura en cm?","22 cm",["20 cm","25 cm","44 cm"],"Altura = Área ÷ Base = 440 ÷ 20 = 22 cm. | Criterio de corrección: Otorgar el punto por elegir 22 cm.","mc","Hallar la altura de un paralelogramo dados el área y la base",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Dos lados adyacentes de un paralelogramo miden 15 cm y 10 cm respectivamente. Sabiendo que la altura correspondiente al lado de 15 cm es de 8 cm, la altura correspondiente al lado de 10 cm es ______ cm.","12",[],"Primero halla el área del paralelogramo = 15 × 8 = 120 cm²; luego divide la misma área entre la otra base de 10 cm: altura correspondiente = 120 ÷ 10 = 12 cm. | Criterio de corrección: Otorgar el punto por la respuesta correcta; ¡problema clásico de doble conversión base-altura!","fill","Base y altura correspondientes de un paralelogramo: usar la igualdad de área para hallar la otra altura",null],[3,"Atravesando un césped rectangular de 25 m de largo y 16 m de ancho, se construye un sendero inclinado de grava en forma de paralelogramo de 3 m de ancho (que corta desde el borde superior hasta el borde inferior, con base de 3 m y altura perpendicular de 16 m). El área total del césped restante es ______ m².","352",[],"Área del sendero = 3 × 16 = 48 m²; al juntar las partes izquierda y derecha del césped se forma un rectángulo de largo (25 - 3) = 22 m y ancho 16 m, así que el área = 22 × 16 = 352 m². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Área avanzada: quitar un sendero en forma de paralelogramo de un rectángulo (misma base y altura)",null]],"MATH-P5-11-TRIAREA":[[1,"Un triángulo tiene una base de 16 cm y una altura correspondiente de 11 cm. Su área es ______ cm².","88",[],"Área del triángulo = base × altura ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Criterio de corrección: Olvidar dividir entre 2 y escribir 176 obtiene 0 puntos.","fill","Área del triángulo: olvidar dividir entre 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Observa atentamente el triángulo obtusángulo. El área de este triángulo es ______ cm².","300",[],"La base de un triángulo obtusángulo solo cuenta el lado continuo de 25 cm (¡nunca sumes la prolongación punteada de 20 cm!). Área = 25 × 24 ÷ 2 = 300 cm². | Criterio de corrección: Tomar la base como 25 + 20 = 45 cm (dando 540 cm²) obtiene 0 puntos. Trampa superclásica de exámenes de Hong Kong.","fill","Altura exterior de triángulo obtusángulo: ¡no incluir la prolongación punteada de la base!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Los tres lados de un triángulo rectángulo miden 6 cm, 8 cm y 10 cm de largo. Su área es ______ cm².","24",[],"Los dos lados más cortos adyacentes al ángulo recto (6 cm y 8 cm) son perpendiculares y sirven como base y altura; la hipotenusa de 10 cm no se usa. Área = 6 × 8 ÷ 2 = 24 cm². | Criterio de corrección: Usar la hipotenusa de 10 cm obtiene 0 puntos.","fill","Triángulo rectángulo: los dos lados perpendiculares son base y altura (distractor de hipotenusa)",null],[1,"Un triángulo tiene un área de 108 cm² y una base de 18 cm. Su altura es ______ cm.","12",[],"Altura = Área × 2 ÷ Base = 108 × 2 ÷ 18 = 12 cm. | Criterio de corrección: El error más común es olvidar multiplicar por 2 (calculando 108 ÷ 18 = 6 cm), 0 puntos.","fill","Hallar la altura de un triángulo a partir del área y la base (hay que multiplicar por 2 primero)",null],[1,"Dos triángulos se encuentran entre un par de rectas paralelas. Ambos tienen sus bases sobre la misma recta paralela con una longitud igual de 12 cm, y las dos rectas paralelas están separadas por 7 cm. La diferencia de área entre los dos triángulos es ______ cm².","0",[],"Las rectas paralelas son equidistantes en todo punto, por lo que ambos triángulos tienen la misma base (12 cm) y la misma altura (7 cm), cada uno con área de 42 cm²; la diferencia es 0 cm². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Concepto de que los triángulos con igual base e igual altura tienen igual área",null]],"MATH-P5-12-TRAPAREA":[[1,"Un trapecio tiene una base superior de 12 m, una base inferior de 18 m y una altura de 10 m. El área de este trapecio es ______ m².","150",[],"Área del trapecio = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Fórmula del área del trapecio: (base superior + base inferior) × altura ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"La figura de la derecha está formada uniendo un trapecio superior y uno inferior por un lado común de 10 cm: el trapecio superior tiene base superior de 15 cm, base inferior de 10 cm y altura de 6 cm; el trapecio inferior tiene base superior de 10 cm, base inferior de 20 cm y altura de 8 cm. El área de toda la figura es ______ cm².","195",[],"Trapecio superior = (15 + 10) × 6 ÷ 2 = 75 cm²; trapecio inferior = (10 + 20) × 8 ÷ 2 = 120 cm²; área total = 75 + 120 = 195 cm². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Área de una figura compuesta por dos trapecios apilados",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"La figura de la derecha se forma colocando dos cuadrados idénticos lado a lado. El perímetro de toda la figura es 48 cm. ¿Cuál es el área de \"un\" cuadrado en cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Dos cuadrados colocados lado a lado tienen 6 lados exteriores (¡no 8!); cada lado = 48 ÷ 6 = 8 cm; área de un cuadrado = 8 × 8 = 64 cm². | Criterio de corrección: Otorgar el punto por elegir 64 cm²; dividir entre 8 para obtener lado 6 cm lleva a la opción errónea 36 cm².","mc","Dos cuadrados idénticos lado a lado: el perímetro tiene 6 lados (¡no 8!) para deducir el área",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"La figura de la derecha es un trapecio con base superior de 14 cm y base inferior de 38 cm. El triángulo sombreado con base de 38 cm y vértice en la base superior tiene un área de 380 cm².\n(a) La altura de este trapecio es ______ cm;\n(b) El área de todo el trapecio es ______ cm².","(a) 20; (b) 520",[],"(a) El triángulo y el trapecio comparten la \"misma altura\": altura = 380 × 2 ÷ 38 = 20 cm;\n(b) Área del trapecio = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Criterio de corrección: 1 punto por cada espacio; problema geométrico muy frecuente en exámenes de acceso a secundaria de Hong Kong.","fill","Deducción de la altura y el área total del trapecio a partir del área de un triángulo sombreado inscrito",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Del borde inferior de una tarjeta rectangular de 16 cm de largo y 10 cm de ancho se recorta una muesca triangular de 16 cm de base y 6 cm de altura. El área de la parte sombreada restante es ______ cm².","112",[],"Área del rectángulo = 16 × 10 = 160 cm²; muesca triangular = 16 × 6 ÷ 2 = 48 cm²; área restante = 160 - 48 = 112 cm². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Método de completado/resta para el área de una figura compuesta sombreada",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Un trapecio tiene un área de 120 cm², una altura de 10 cm y una base superior de 9 cm. Su base inferior mide ______ cm de largo.","15",[],"Base superior + base inferior = Área × 2 ÷ Altura = 120 × 2 ÷ 10 = 24 cm; base inferior = 24 - 9 = 15 cm. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Hallar la base inferior de un trapecio dados el área, la altura y la base superior",null],[2,"Se dibuja un patrón de flecha en papel cuadriculado (compuesto por un asta rectangular de 8 cm de largo y 4 cm de ancho unida a una punta triangular de 8 cm de base y 5 cm de altura). El área de todo el patrón de flecha es ______ cm².","52",[],"Área del asta = 8 × 4 = 32 cm²; área de la punta = 8 × 5 ÷ 2 = 20 cm²; área total = 32 + 20 = 52 cm². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Descomposición de una figura compuesta en forma de flecha en un rectángulo y un triángulo",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Un agricultor usa 46 m de valla metálica contra un muro recto de piedra para cercar un huerto en forma de trapecio rectángulo (el lado oblicuo queda junto al muro de piedra, mientras que la valla forma la base superior, la base inferior y la altura perpendicular de 14 m). El área de este huerto es ______ m².","224",[],"Base superior + base inferior = 46 - 14 = 32 m (¡no hace falta conocer las longitudes individuales de las dos bases!); área del trapecio = 32 × 14 ÷ 2 = 224 m². | Criterio de corrección: Sustituir \"base superior + base inferior = 32\" directamente como un conjunto.","fill","Trapecio cercado contra un muro (la valla total menos la altura da la suma de las bases)",null],[1,"En la figura de la derecha, el punto O es el centro del círculo, OE es un radio de 8 cm y el segmento CF pasa por el centro O con ambos extremos sobre la circunferencia. La longitud de CF es ______ cm.","16",[],"El segmento CF pasa por el centro y tiene ambos extremos en la circunferencia, así que es un diámetro; diámetro = radio × 2 = 8 × 2 = 16 cm. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","El diámetro equivale a 2 veces el radio",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Respecto a las propiedades de un círculo, ¿cuál de las siguientes afirmaciones es \"incorrecta\"?","Un segmento que une dos puntos de la circunferencia puede ser más largo que el diámetro",["El diámetro es el segmento más largo en un círculo","Se pueden trazar infinitos diámetros en un círculo","La suma de las longitudes de dos radios equivale a un diámetro"],"Ningún segmento que una dos puntos cualesquiera de la circunferencia (cuerda) puede ser más largo que el diámetro, por lo que esa afirmación es incorrecta. | Criterio de corrección: Otorgar el punto por elegir la afirmación incorrecta.","mc","Identificar que el diámetro es el segmento más largo en un círculo",null],[1,"Dos círculos tangentes idénticos encajan exactamente lado a lado dentro del rectángulo ABCD. El ancho BC del rectángulo es 12 cm. El largo AB del rectángulo es ______ cm y el radio de cada círculo es ______ cm.","24, 6",[],"El ancho del rectángulo es igual al diámetro de un círculo (12 cm), así que radio = 12 ÷ 2 = 6 cm; el largo equivale a dos diámetros = 12 × 2 = 24 cm. | Criterio de corrección: 1 punto por cada espacio.","fill","Dos círculos idénticos inscritos lado a lado en un rectángulo (largo = 2 × ancho)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"De una cartulina en forma de trapecio con base superior de 30 cm, base inferior de 60 cm y altura de 30 cm, se recorta el círculo \"más grande\" posible. ¿Cuál es el diámetro de este círculo en cm?","30 cm",["15 cm","45 cm","60 cm"],"El diámetro del círculo no puede superar la altura del trapecio (30 cm), y la base superior es suficientemente ancha para contenerlo, así que el diámetro máximo es 30 cm. | Criterio de corrección: Otorgar el punto por elegir 30 cm.","mc","El círculo más grande recortado de un trapecio o rectángulo está limitado por la altura o anchura menor",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"En el cuadrado de la derecha encajan exactamente 4 círculos idénticos en su interior (2 filas × 2 columnas), cada uno con un radio de 5 cm. ¿Cuál es el área de este cuadrado en cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Diámetro de cada círculo = 5 × 2 = 10 cm; hay 2 círculos a lo largo de cada lado, así que el lado del cuadrado = 10 × 2 = 20 cm; área = 20 × 20 = 400 cm². | Criterio de corrección: Otorgar el punto por elegir 400 cm²; es muy fácil olvidar multiplicar por 2 y confundir diámetro con radio, eligiendo erróneamente 100 cm².","mc","4 círculos idénticos inscritos en un cuadrado (¡longitud del lado = 4 radios!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Un círculo de radio 4 cm está inscrito exactamente dentro de un cuadrado inclinado ABCD (la circunferencia toca los cuatro lados). El área del cuadrado ABCD es ______ cm².","64",[],"Esté inclinado o no el cuadrado, la longitud de su lado es igual al diámetro del círculo = 4 × 2 = 8 cm; área = 8 × 8 = 64 cm². | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Un cuadrado circunscrito a un círculo (incluso inclinado) tiene un lado igual al diámetro",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Tres círculos (grande, mediano y pequeño) son tangentes entre sí exteriormente, con radios de 15 cm, 10 cm y 5 cm respectivamente. X, Y y Z son los centros de los tres círculos, unidos para formar el triángulo XYZ. ¿Cuál es el perímetro del triángulo XYZ en cm?","60 cm",[],"Las tres longitudes de los lados son (15 + 10), (10 + 5) y (15 + 5), así que cada radio se cuenta dos veces:\nPerímetro: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nRespuesta: El perímetro del triángulo XYZ es 60 cm. | Criterio de corrección: Se requiere la expresión, la unidad y la oración de respuesta; olvidar multiplicar por 2 (30 cm) pierde puntos.","word","Perímetro del triángulo de centros de tres círculos mutuamente tangentes = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching quiere usar un compás para trazar un círculo de 9 cm de diámetro sobre una hoja de dibujo. Las dos puntas del compás deben abrirse ______ cm.","4.5 (o 4 1/2)",[],"La distancia entre las dos puntas del compás es igual al radio del círculo: 9 ÷ 2 = 4.5 cm. | Criterio de corrección: Escribir 9 cm (confundir diámetro con radio) obtiene 0 puntos.","fill","La abertura del compás equivale al \"radio\", no al diámetro",null],[3,"La figura de la derecha muestra 4 círculos idénticos dispuestos en fila, donde la circunferencia de cada círculo adyacente pasa exactamente por el centro del círculo vecino. Sabiendo que la longitud total AB desde el punto más a la izquierda A hasta el punto más a la derecha B es 80 cm, ¿cuál es el radio de cada círculo en cm?","16 cm",["10 cm","20 cm","12 cm"],"Los 4 círculos tienen 3 intervalos de centro a centro (cada uno de 1r), más el radio izquierdo del círculo más a la izquierda (1r) y el radio derecho del círculo más a la derecha (1r), así que ¡AB = 3r + 2r = 5r! Por lo tanto r = 80 ÷ 5 = 16 cm. | Criterio de corrección: Otorgar el punto por elegir 16 cm; ¡muchos alumnos suponen erróneamente 4 diámetros (8r) o 4 radios (4r)!","mc","Pregunta avanzada: 4 círculos superpuestos pasando por los centros vecinos tienen longitud total 5r",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Un cuadrado tiene un círculo grande (centro M) inscrito en él; un círculo mediano (centro N) está inscrito en el círculo grande y pasa por M; un círculo pequeño (centro O) está inscrito en el círculo mediano y pasa por N. Sabiendo que el radio del círculo pequeño es 3 cm, el perímetro del cuadrado es ______ cm.","96",[],"Radio del círculo pequeño 3 cm -> diámetro 6 cm = radio del círculo mediano; diámetro del círculo mediano 12 cm = radio del círculo grande; ¡diámetro del círculo grande 24 cm = lado del cuadrado! Perímetro del cuadrado = 24 × 4 = 96 cm. | Criterio de corrección: Duplicación paso a paso (3 -> 6 -> 12 -> 24 -> ×4 = 96), ¡todo un reto clásico!","fill","Tres círculos anidados que se duplican paso a paso (diámetro pequeño = radio mediano, diámetro mediano = radio grande)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Al juntar dos \"trapecios\" exactamente de la misma forma y tamaño siempre se formará un ______.","paralelogramo",["cuadrado","rectángulo","rombo"],"Al girar un trapecio 180° y unirlo por un lado oblicuo se obtienen dos lados horizontales paralelos iguales cada uno a (base superior + base inferior), formando siempre un paralelogramo (que es como se deduce la fórmula del área del trapecio). | Criterio de corrección: Otorgar el punto por elegir paralelogramo.","mc","Dos trapecios idénticos siempre se pueden unir para formar un paralelogramo",null]],"MATH-P5-16-PRISMPYR":[[1,"Una esfera tiene centro O, y los puntos A, B, C, D y E están todos sobre la superficie de la esfera. ¿La distancia entre qué par de puntos \"no es necesariamente\" igual a la de los demás?","D y E",["A y O","B y O","C y O"],"La distancia desde el centro O a cualquier punto de la superficie de la esfera es igual al radio (OA = OB = OC); sin embargo, la distancia entre dos puntos de la superficie D y E depende de sus posiciones y no es necesariamente igual al radio. | Criterio de corrección: Otorgar el punto por elegir D y E.","mc","Las distancias del centro de la esfera a los puntos de la superficie son iguales (pero no necesariamente entre dos puntos de la superficie)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Se corta horizontalmente una esfera para obtener tres secciones circulares X, Y y Z, donde solo la sección Y pasa por el centro O. (a) ¿Qué sección tiene la mayor área? La sección ______; (b) Todas las secciones tienen forma ______.","(a) Y; (b) circular (o de círculo)",[],"Toda sección transversal de una esfera es un círculo, y la que pasa por el centro tiene el mayor radio y, por tanto, la mayor área. | Criterio de corrección: 1 punto por cada espacio.","fill","La sección que pasa por el centro de una esfera tiene la mayor área",{"kind":"sphere_cross_sections","sections":["X (cerca de arriba)","Y (por el centro)","Z (cerca de abajo)"]}],[1,"Un cubo tiene ______ vértices, ______ caras y ______ aristas en total. (Todos deben ser correctos para obtener el punto)","8, 6, 12",[],"Un cubo (un prisma cuadrangular especial) tiene 8 vértices, 6 caras cuadradas y 12 aristas iguales. | Criterio de corrección: Todas las respuestas deben ser correctas para obtener puntuación.","fill","Propiedades básicas de un cubo (vértices, caras, aristas; todo o nada)",null],[1,"Un prisma hexagonal tiene ______ aristas, ______ caras y ______ vértices en total.","18, 8, 12",[],"Para un prisma de base de n lados: aristas = 3n = 18, caras = n + 2 = 8, vértices = 2n = 12. | Criterio de corrección: 1 punto por cada espacio.","fill","Fórmulas del prisma hexagonal para aristas, caras y vértices (3n, n+2, 2n)",null],[1,"Un cuerpo geométrico tiene 12 aristas y 7 vértices. El nombre de este cuerpo geométrico es una ______.","pirámide hexagonal",[],"Comprueba las fórmulas: un prisma cuadrangular tiene 12 aristas pero 8 vértices; una pirámide hexagonal tiene 2 × 6 = 12 aristas y 6 + 1 = 7 vértices, ¡así que es una pirámide hexagonal! | Criterio de corrección: Responder prisma rectangular / cubo (12 aristas pero 8 vértices) obtiene 0 puntos.","fill","Identificación de una pirámide a partir de 12 aristas y 7 vértices",null],[1,"Cuando un cilindro recto se corta una vez \"paralelamente a su base\", ¿qué figura plana se obtiene como sección transversal?","Círculo",["Rectángulo","Cuadrado","Triángulo"],"Cortar un cilindro paralelamente a su base produce una sección transversal idéntica en forma y tamaño a su base, que es un círculo. | Criterio de corrección: Otorgar el punto por elegir Círculo.","mc","Sección transversal horizontal de un cilindro (paralela a la base)",null],[1,"Cuando un cono se corta horizontalmente paralelamente a su base, ¿cuál de las siguientes opciones describe mejor la sección resultante en comparación con la base original?","También es un círculo, pero con menor área",["También es un círculo, con la misma área","Un triángulo","Un óvalo"],"Un cono se estrecha hacia su vértice, por lo que una sección paralela a la base tiene la misma forma que la base (un círculo), pero con un área menor cuanto más cerca está del vértice. | Criterio de corrección: Otorgar el punto por elegir \"También es un círculo, pero con menor área\".","mc","La sección horizontal de un cono tiene la misma forma que la base pero menor área",null],[1,"Una caja de manualidades contiene 5 rectángulos y 2 pentágonos, que son exactamente todas las caras de un cuerpo geométrico. Este cuerpo geométrico es un ______.","prisma pentagonal",[],"2 pentágonos como las dos bases + 5 rectángulos como caras laterales = prisma pentagonal. | Criterio de corrección: Debe indicar claramente \"prisma pentagonal\".","fill","Identificación de un cuerpo geométrico a partir de 7 piezas de caras (5 rectángulos + 2 pentágonos)",null],[1,"Al trazar solo \"una línea recta\" sobre un rectángulo y cortar por ella, ¿cuál de los siguientes pares de figuras es \"imposible\" obtener?","Dos círculos",["Dos triángulos","Dos rectángulos","Un triángulo y un trapecio"],"Cortar un polígono por una línea recta solo produce polígonos de lados rectos y nunca puede producir círculos curvos; dos triángulos (por una diagonal), dos rectángulos (paralelo a un lado) y un triángulo más un trapecio (de un vértice al lado opuesto) son todos posibles. | Criterio de corrección: Otorgar el punto por elegir Dos círculos.","mc","Disección de un polígono con un corte recto",null],[2,"Sobre una mesa hay 10 palitos de plástico idénticos (como aristas) y 6 bolitas de plástico (como vértices). Usando estos materiales (no hace falta usarlos todos), ¿cuál(es) de los siguientes armazones tridimensionales se pueden construir?\nI. Pirámide hexagonal  II. Pirámide cuadrangular  III. Prisma triangular","Solo II y III",["Solo I","Solo II","I, II y III"],"Comprueba los requisitos: I. La pirámide hexagonal necesita 12 palitos y 7 bolitas (¡no alcanza!); II. La pirámide cuadrangular necesita 8 palitos y 5 bolitas (alcanza); III. El prisma triangular necesita 9 palitos y 6 bolitas (alcanza). Por lo tanto, solo II y III. | Criterio de corrección: ¡Enumera siempre las aristas y los vértices necesarios para cada opción al comparar!","mc","Suficiencia de palitos de plástico (aristas) y bolitas (vértices) para armazones 3D (I/II/III)",null],[2,"En una pirámide cuadrangular regular: (a) la sección transversal obtenida al cortar paralelamente a la base es un ______; (b) la sección transversal obtenida al cortar verticalmente pasando por el vértice superior y perpendicular a la base es un ______.","(a) cuadrado (o cuadrilátero); (b) triángulo",[],"La base de una pirámide cuadrangular es un cuadrado, así que cortar paralelamente a la base produce un cuadrado más pequeño; cortar verticalmente por el vértice superior da un triángulo isósceles. | Criterio de corrección: 1 punto por cada espacio.","fill","Diferentes secciones de una pirámide cuadrangular: paralela a la base frente a vertical por el vértice",null]],"MATH-P5-15-CUBENET":[[1,"¿Cuál de los siguientes desarrollos planos formados por 6 cuadrados \"puede\" plegarse para formar un cubo?","Figura A",["Figura B","Figura C","Figura D"],"El patrón 1-4-1 puede plegarse en un cubo; los desarrollos con un bloque de 2×2, caras superpuestas del mismo lado o 5 cuadrados en fila no pueden formar un cubo cerrado. | Criterio de corrección: Otorgar el punto por elegir Figura A.","mc","Desarrollo plano válido de un cubo (1-4-1 válido; bloque 2x2, 4-2 mismo lado y cinco en fila inválidos)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Para hacer un desarrollo plano completo de un \"cilindro\", ¿cuál de los siguientes conjuntos de figuras planas se necesita?","1 rectángulo y 2 círculos idénticos",["1 rectángulo y 1 círculo","1 sector circular y 1 círculo","2 rectángulos y 2 círculos"],"Al desplegar la superficie curva de un cilindro se obtiene 1 rectángulo, y las bases superior e inferior son 2 círculos idénticos. | Criterio de corrección: Otorgar el punto por elegir 1 rectángulo y 2 círculos idénticos.","mc","Partes del desarrollo plano de un cilindro (1 rectángulo + 2 círculos idénticos)",null],[2,"Para construir un armazón de prisma rectangular de 8 cm de largo, 5 cm de ancho y 3 cm de altura, ¿cuál es la longitud total de alambre necesaria?","64 cm",["16 cm","32 cm","120 cm"],"Un prisma rectangular tiene 4 aristas de largo, 4 de ancho y 4 de altura: longitud total = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Criterio de corrección: Otorgar el punto por elegir 64 cm; ¡120 cm es un distractor por hallar erróneamente el volumen!","mc","Longitud total de las 12 aristas del armazón de un prisma rectangular (3 grupos de 4 aristas)",null],[2,"Una caja de cartón con forma de prisma rectangular sin tapa (10 cm de largo, 6 cm de ancho y 4 cm de altura) tiene ______ caras en total; para hacerla se necesita 1 base de 10×6, 2 caras laterales de 10×4 y ______ caras laterales de 6×4.","5, 2",[],"Un prisma rectangular sin tapa no tiene cara superior, lo que da 5 caras en total: 1 base (10×6) + 2 caras frontal/trasera (10×4) + 2 caras izquierda/derecha (6×4). | Criterio de corrección: 1 punto por cada espacio.","fill","Emparejar las dimensiones de caras opuestas en el desarrollo de un prisma rectangular sin tapa",null],[3,"Cuando un desarrollo plano \"1-4-1\" de un cubo (cuadrado superior A; fila central de izquierda a derecha B, C, D, E; cuadrado inferior F) se pliega para formar un cubo:\n(a) La cara opuesta a \"A\" es la cara ______;\n(b) La cara opuesta a \"B\" es la cara ______;\n(c) La cara opuesta a \"C\" es la cara ______.","(a) F; (b) D; (c) E",[],"En un desarrollo 1-4-1, las caras separadas por un cuadrado en la misma fila son opuestas (B opuesta a D, C opuesta a E), y las solapas superior e inferior A y F son opuestas entre sí. | Criterio de corrección: Todas las respuestas deben ser correctas para obtener puntuación.","fill","Hallar caras opuestas en el desarrollo plano de un cubo (saltar un cuadrado para la cara opuesta)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"¿Cuál de las siguientes expresiones algebraicas es la forma simplificada de \"y + y + y\"?","3y",["y + 3","y/3","3 - y"],"Sumar 3 veces y equivale a 3 × y; en álgebra se omite el signo de multiplicación y se escribe 3y. | Criterio de corrección: Otorgar el punto por elegir 3y.","mc","Simplificación de expresión algebraica: y + y + y = 3y (no y + 3)",null],[1,"Responde usando expresiones algebraicas: (a) Había 12 botellas de refresco en la nevera. Papá y Mamá bebieron F botellas en total. Quedan ______ botellas de refresco; (b) La hucha de Ming Ming está vacía. Mete $m cada día. Después de 5 días, tiene $______ en total.","(a) 12 - F; (b) 5m",[],"(a) Original menos bebidas = 12 - F; (b) $m por día × 5 días = 5m. | Criterio de corrección: 1 punto por cada espacio; escribir F - 12 en (a) obtiene 0 puntos; omitir el signo de multiplicación y escribir 5m en (b).","fill","Representación de restas y multiplicaciones cotidianas con expresiones algebraicas",null],[1,"¿Cuál de las siguientes expresiones algebraicas representa \"6 dividido entre y, y luego restar 2\"?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 dividido entre y\" se escribe 6/y, y \"luego restar 2\" resta 2 fuera de la fracción, dando 6/y - 2; 6/(y - 2) significa 6 dividido entre (y - 2). | Criterio de corrección: Otorgar el punto por elegir 6/y - 2.","mc","Dividir primero y luego restar frente a restar primero y luego dividir (efecto de agrupación de la barra de fracción)",null],[1,"Halla el valor de \"m / 5\" según el valor de m: (a) Cuando m = 45, m / 5 = ______; (b) Cuando m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Criterio de corrección: 1 punto por cada espacio.","fill","Sustitución en una expresión algebraica",null],[2,"¿Cuáles de las siguientes son \"ecuaciones\"? (Escribe todas las letras que correspondan; todas deben ser correctas para obtener el punto)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Una ecuación debe contener tanto una incógnita como un signo igual \"=\". A y D son desigualdades; B no tiene incógnita; E no tiene signo igual (es solo una expresión algebraica); ¡solo C y F son ecuaciones! | Criterio de corrección: Todas deben ser correctas; los alumnos suelen pasar por alto F porque la incógnita está en el lado derecho.","fill","Definición de ecuación: debe tener tanto una incógnita como un signo igual (todo o nada)",null],[1,"Un trapecio isósceles tiene una base superior de 8 cm, una base inferior de 12 cm y cada lado oblicuo mide B cm de largo. Expresa su perímetro como una expresión algebraica en su forma más simple: ______ cm.","20 + 2B (o 2B + 20)",[],"Perímetro = 8 + 12 + B + B = 20 + 2B cm. | Criterio de corrección: Restar puntos / 0 puntos si no está simplificada (8 + 12 + B + B) o si falta un lado oblicuo (20 + B).","fill","Expresión algebraica del perímetro de un trapecio isósceles (dos lados oblicuos = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Un paralelogramo tiene una base de 9 m, una altura de Y m y un lado oblicuo de 6 m. Expresa su área como una expresión algebraica: ______ m².","9Y",[],"Área del paralelogramo = base × altura = 9 × Y = 9Y m² (el lado oblicuo de 6 m es redundante). | Criterio de corrección: Escribir 6Y o 54 obtiene 0 puntos.","fill","Expresión algebraica del área de un paralelogramo con distractor de lado oblicuo",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Una profesora reparte un frasco de K estrellas de la suerte por igual entre Tsz Ching y 3 compañeros de clase. Expresa la cantidad de estrellas de la suerte que recibe cada persona como una expresión algebraica: ______.","K / 4",[],"Tsz Ching más 3 compañeros de clase hacen 1 + 3 = 4 personas en total, así que cada persona recibe K / 4 estrellas de la suerte. | Criterio de corrección: ¡Escribir K / 3 (olvidar incluir a Tsz Ching) obtiene 0 puntos!","fill","Número oculto de personas en expresión algebraica: protagonista más 3 compañeros (¡dividir entre 4, no entre 3!)",null],[3,"El índice UV de hoy es P, que es exactamente 2 veces el índice UV de ayer; el índice UV previsto para mañana es 3 más que el de ayer. Expresa el índice UV previsto para mañana como una expresión algebraica: ______.","P / 2 + 3",[],"Hoy es 2 veces ayer, por lo que el índice UV de ayer fue P / 2; mañana es 3 más que ayer, dando P / 2 + 3. | Criterio de corrección: Un error común de múltiplo inverso es escribir 2P + 3 (0 puntos).","fill","Inversión de un múltiplo para expresar algebraicamente la cantidad de ayer (P ÷ 2, no 2P)",null],[1,"Cada caja de lápices contiene Y lápices. La Srta. Lee compra 8 cajas y regala 5 de los lápices a sus alumnos. La Srta. Lee tiene ahora ______ lápices.","8Y - 5",[],"8 cajas contienen 8Y lápices en total; después de regalar 5 lápices, quedan 8Y - 5 lápices. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Expresión algebraica en dos pasos: comprar 8 cajas de Y lápices y regalar 5",null]],"MATH-P5-09-EQUATION1":[[1,"Resuelve las siguientes ecuaciones: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Criterio de corrección: Error común en (b): calcular 24 ÷ 12 = 2 (0 puntos).","fill","Resolución de ecuaciones de multiplicación y división de un paso",null],[1,"Resuelve la ecuación: y / 24 = 1 / 4, y = ______.","6",[],"Multiplica ambos lados por 24: y = (1/4) × 24 = 6. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Resolución de una ecuación de un paso con fracción",null],[1,"Resuelve las siguientes ecuaciones: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Criterio de corrección: 1 punto por cada espacio; error común en (a): ¡ver dos 22 y cancelarlos erróneamente a 0!","fill","Resolución de ecuaciones de dos pasos: pasar primero el término constante y luego dividir entre el coeficiente",null],[1,"El hermano mayor tiene k pegatinas. La hermana menor tiene 5 más que 2 veces el número de pegatinas del hermano mayor. Sabiendo que la hermana menor tiene 31 pegatinas, ¿cuál de las siguientes ecuaciones puede usarse para hallar el número de pegatinas del hermano mayor?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 más que 2 veces las pegatinas del hermano mayor es 2k + 5, que equivale a las 31 pegatinas de la hermana menor, así que la ecuación es 2k + 5 = 31. | Criterio de corrección: Otorgar el punto por elegir 2k + 5 = 31.","mc","Selección de la ecuación correcta a partir de una descripción verbal",null],[1,"El Sr. Wong compra 2 carpetas idénticas y una caja de bolígrafos que cuesta $30, pagando $100 en total. ¿Cuánto cuesta cada carpeta? (Resuelve mediante ecuación)","$35",[],"Sea $y el precio de cada carpeta.\n2y + 30 = 100\n2y = 70\ny = 35\nRespuesta: Cada carpeta cuesta $35. | Criterio de corrección: Regla estricta de evaluación: se debe definir una incógnita y plantear una ecuación; ¡usar aritmética (100 - 30) ÷ 2 obtiene 0 puntos en toda la pregunta!","word","Debe resolverse mediante ecuación (definir incógnita, plantear ecuación, resolver, oración final)",null],[2,"Mamá compra una caja de caramelos y los reparte por igual en dos frascos de vidrio. Después de que la hermana mayor ponga 10 caramelos más en cada frasco de vidrio, cada frasco tiene 38 caramelos. ¿Cuántos caramelos había en la caja originalmente? (Resuelve mediante ecuación)","56 caramelos",[],"Sea x el número original de caramelos en la caja.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nRespuesta: Originalmente había 56 caramelos en la caja. | Criterio de corrección: Debe resolverse mediante ecuación; restar 10 primero antes de multiplicar por 2 (multiplicar por 2 primero sin multiplicar 10 para obtener x + 10 = 76 obtiene 0 puntos).","word","Problema verbal de ecuación de división en dos pasos (x/2 + 10 = 38)",null],[3,"Un rectángulo tiene un largo de y cm, un ancho de 7 cm y un perímetro de 38 cm. Plantea una ecuación para hallar el largo del rectángulo: y = ______ cm.","12",[],"Ecuación: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Criterio de corrección: Otorgar el punto por una ecuación válida y resolver y = 12 correctamente.","fill","Ecuación de dos pasos con paréntesis (2(y + 7) = 38) vinculada al perímetro del rectángulo",null],[1,"Resuelve la ecuación: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Criterio de corrección: Otorgar el punto por la respuesta correcta.","fill","Resolución de una ecuación de suma de dos pasos",null]],"MATH-P5-18-COMPBAR":[[1,"Observa atentamente el gráfico de barras compuestas agrupadas \"Ventas de sopas dulces en la tienda de postres (Ene–Abr)\" (Sopa de frijoles rojos frente a Sopa de frijoles verdes, en tazones): Ene (120, 100), Feb (90, 140), Mar (160, 200), Abr (150, 110).\n(a) El número de tazones de Sopa de frijoles verdes vendidos en marzo es 2 veces los vendidos en ______;\n(b) Los meses en que se vendieron menos tazones de Sopa de frijoles verdes que de Sopa de frijoles rojos son ______ y ______ (todos deben ser correctos para obtener el punto);\n(c) De enero a abril, se vendieron ______ tazones de Sopa de frijoles rojos en total.","(a) enero (o Ene); (b) enero, abril (o Ene, Abr); (c) 520",[],"(a) 200 tazones de Sopa de frijoles verdes en marzo es 2 veces los 100 tazones de enero; (b) enero (100 < 120) y abril (110 < 150); (c) 120 + 90 + 160 + 150 = 520 tazones. | Criterio de corrección: Todas las respuestas de (b) deben ser correctas para obtener puntuación.","fill","Comparación de dos series en un gráfico de barras compuestas agrupadas",{"kind":"compound_bar_chart","style":"side_by_side","title":"Ventas de sopas dulces en la tienda de postres (Ene–Abr)","series":["Sopa de frijoles rojos","Sopa de frijoles verdes"],"items":[{"label":"Ene","v1":120,"v2":100},{"label":"Feb","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Abr","v1":150,"v2":110}]}],[1,"Observa atentamente el gráfico de barras compuestas apiladas \"Producción anual de teléfonos inteligentes (10 000 unidades)\" (1.ª mitad, 2.ª mitad): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) En la 2.ª mitad de ______, la empresa no produjo ningún teléfono inteligente;\n(b) La producción de la 1.ª mitad en 2023 representa ______ de la producción total de ese año (en su forma más simple).","(a) 2022; (b) 9/20",[],"(a) La producción de la 2.ª mitad en 2022 es 0; (b) Producción total en 2023 = 45 + 55 = 100 (diez mil unidades), así que la 1.ª mitad = 45/100 = 9/20. | Criterio de corrección: Restar puntos si (b) no se simplifica (45/100).","fill","Lectura de totales y año sin producción en un gráfico de barras compuestas apiladas",{"kind":"compound_bar_chart","style":"stacked","title":"Producción anual de teléfonos inteligentes (10 000 unidades)","series":["1.ª mitad","2.ª mitad"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Según el gráfico de barras compuestas agrupadas \"Uso de instalaciones escolares el mes pasado (visitas)\": Biblioteca (Chicos 60, Chicas 90), Aula de informática (Chicos 80, Chicas 70), Aula de música (Chicos 40, Chicas 50), Salón de actos (Chicos 75, Chicas 45).\n(a) ¿Qué dos instalaciones tuvieron el mismo \"número total de visitas\"? (Ambas deben ser correctas para obtener el punto) ______ y ______;\n(b) Las chicas hicieron ______ visitas más a la Biblioteca que al Aula de música.","(a) Biblioteca, Aula de informática; (b) 40",[],"(a) Biblioteca: 60 + 90 = 150, Aula de informática: 80 + 70 = 150, que son iguales; (b) 90 - 50 = 40 visitas. | Criterio de corrección: Todas las respuestas de (a) deben ser correctas para obtener puntuación.","fill","Combinación de chicos y chicas en un gráfico de barras compuestas para hallar instalaciones con totales iguales",{"kind":"compound_bar_chart","style":"side_by_side","title":"Uso de instalaciones escolares el mes pasado (visitas)","series":["Chicos","Chicas"],"items":[{"label":"Biblioteca","v1":60,"v2":90},{"label":"Aula de informática","v1":80,"v2":70},{"label":"Aula de música","v1":40,"v2":50},{"label":"Salón de actos","v1":75,"v2":45}]}],[1,"Un restaurante chino vendió dim sum el mes pasado: Pequeño 8588 platos, Mediano 2262 platos, Grande 4896 platos, Especial 6933 platos. Primero \"redondea todos los datos a la unidad de millar más cercana\" y luego dibuja un pictograma usando 1 ● para representar 1000 platos. ¿Cuántos ● deben dibujarse para dim sum Pequeño y Grande en total? ______","14",[],"Pequeño: 8588 -> 9000 (9 ●); Grande: 4896 -> 5000 (5 ●); en total 9 + 5 = 14 ●. | Criterio de corrección: Redondea primero cada categoría antes de contar símbolos (no sumes primero y redondees después).","fill","Redondeo de datos a la unidad de millar más cercana para hacer un pictograma donde 1 símbolo representa 1000",null],[1,"Un dependiente trabajó 8 1/5 horas el lunes, 7 horas el martes y 9 1/10 horas el miércoles. ¿Cuál fue su tiempo medio de trabajo diario durante estos tres días? (Da tu respuesta en su forma más simple)","8 1/10 horas",[],"Media por día: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (horas)\nRespuesta: Su tiempo medio de trabajo fue de 8 1/10 horas por día. | Criterio de corrección: Se requiere la expresión completa, la forma más simple y la oración final.","word","Media de números mixtos (total de horas trabajadas en 3 días dividido entre 3)",null],[2,"En octubre, la Sucursal A de una heladería vendió 4 sabores de helado: Vainilla 240 tarrinas, Chocolate 310 tarrinas, Fresa 190 tarrinas y Mango 260 tarrinas; la Sucursal B vendió 920 tarrinas de los mismos 4 sabores en total.\n(a) La Sucursal A vendió una media de ______ tarrinas por sabor;\n(b) La diferencia en las ventas totales entre las dos sucursales en octubre fue de ______ tarrinas.","(a) 250; (b) 80",[],"(a) Total de la Sucursal A = 240 + 310 + 190 + 260 = 1000 tarrinas, media por sabor = 1000 ÷ 4 = 250 tarrinas; (b) 1000 - 920 = 80 tarrinas. | Criterio de corrección: 1 punto por cada espacio.","fill","Hallar la media de ventas por sabor de la Sucursal A y la diferencia de ventas totales",null],[2,"Calificaciones finales de Siu Mei en cuatro asignaturas (puntuación máxima 100 por asignatura): Chino 82, Inglés 74, Matemáticas 91, Estudios Generales 78. Si 75–84 puntos es Calificación B:\n(a) Siu Mei obtuvo Calificación B en ______ asignaturas;\n(b) Entre las cuatro asignaturas, Siu Mei perdió ______ puntos en total.","(a) 2; (b) 75",[],"(a) Las notas entre 75–84 son Chino (82) y Estudios Generales (78), 2 asignaturas (Inglés 74 está por debajo de 75); (b) Puntuación máxima de 4 asignaturas = 400, total obtenido = 82 + 74 + 91 + 78 = 325, total de puntos perdidos = 400 - 325 = 75. | Criterio de corrección: 1 punto por cada espacio.","fill","Interpretación de bandas de calificación (75-84) y cálculo del total de puntos perdidos en exámenes",null],[3,"La semana pasada, dos sucursales de una pastelería vendieron tartas de queso ($45 cada una) y tartas de mango ($38 cada una): la sucursal de Central vendió 60 tartas de queso y 50 tartas de mango; la sucursal de Causeway Bay vendió 48 tartas de queso y 65 tartas de mango. Los ingresos totales de estos dos tipos de tartas entre las dos sucursales difirieron en $______.","30",[],"Sucursal de Central = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; sucursal de Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; diferencia = 4630 - 4600 = $30. | Criterio de corrección: Calcula con precisión cada suma ponderada antes de restar.","fill","Combinación de datos de ventas con precios unitarios para hallar la diferencia de ingresos entre dos sucursales",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei está de pie mirando hacia el Sureste. Después de girar a la izquierda un ángulo recto, ¿hacia qué dirección mira su \"espalda\" ahora?","Suroeste",["Sureste","Noreste","Noroeste"],"Mirando hacia el Sureste y girando a la izquierda 90° (en sentido antihorario) queda mirando hacia el Noreste; ¡cuando mira hacia el Noreste, su \"espalda\" mira hacia el Suroeste! | Criterio de corrección: Otorgar el punto por elegir Suroeste; pasar por alto \"espalda\" lleva a elegir erróneamente Noreste.","mc","Repaso de los 8 puntos cardinales: girar un ángulo recto y preguntar por la dirección de la espalda",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "es") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
