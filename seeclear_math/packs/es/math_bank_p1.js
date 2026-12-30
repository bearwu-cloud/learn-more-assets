(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['es']=r.LM_MATH_BANKS_BY_LANG['es']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
   P1 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG1 = {
    // 1. 雙層十格盒（1–20 粒圓點，零文字答案劇透）
    tenFrame: function (n) {
      var boxes = '', dots = '';
      var frames = n > 10 ? 2 : 1;
      for (var f = 0; f < frames; f++) {
        var ox = 16 + f * 124, oy = 18;
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 5; c++) {
            var x = ox + c * 22, y = oy + r * 22;
            boxes += '<rect x="' + x + '" y="' + y + '" width="22" height="22" fill="#FFFFFF" stroke="#334155" stroke-width="1.4"/>';
            var idx = f * 10 + r * 5 + c;
            if (idx < n) {
              dots += '<circle cx="' + (x + 11) + '" cy="' + (y + 11) + '" r="7" fill="' + (f === 0 ? '#0284C7' : '#E11D48') + '"/>';
            }
          }
        }
      }
      var w = frames === 2 ? 258 : 142;
      return '<svg viewBox="0 0 ' + w + ' 78" width="' + (w - 6) + '" height="74" xmlns="http://www.w3.org/2000/svg">' + boxes + dots + '</svg>';
    },

    // 2. 兩柱算柱（十位、個位）
    abacus2: function (tens, ones) {
      var rods = '';
      var vals = [tens, ones], lbls = ['D', 'U'];
      for (var i = 0; i < 2; i++) {
        var x = 48 + i * 64;
        rods += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="90" stroke="#475569" stroke-width="2.4"/>' +
          '<text x="' + x + '" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">' + lbls[i] + '</text>';
        for (var b = 0; b < vals[i]; b++) {
          var by = 84 - b * 7.6;
          rods += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="11" ry="3.5" fill="#0284C7" stroke="#0F172A" stroke-width="1"/>';
        }
      }
      return '<svg viewBox="0 0 160 122" width="152" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="18" y="90" width="124" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>' +
        rods +
      '</svg>';
    },

    // 3. 厘米直尺量度圖（支援 0 cm 或斷尺 startCm）
    rulerCm: function (startCm, lenCm, objName) {
      var endCm = startCm + lenCm;
      var maxCm = Math.max(9, endCm + 1);
      var x0 = 24, pxPerCm = 216 / maxCm;
      var ticks = '';
      for (var cm = 0; cm <= maxCm; cm++) {
        var x = x0 + cm * pxPerCm;
        ticks += '<line x1="' + x.toFixed(1) + '" y1="52" x2="' + x.toFixed(1) + '" y2="68" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="' + x.toFixed(1) + '" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + cm + '</text>';
      }
      var bx = x0 + startCm * pxPerCm, bw = lenCm * pxPerCm;
      return '<svg viewBox="0 0 266 96" width="254" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + bx.toFixed(1) + '" y="22" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'cera') + '</text>' +
        '<line x1="' + bx.toFixed(1) + '" y1="44" x2="' + bx.toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<line x1="' + (bx + bw).toFixed(1) + '" y1="44" x2="' + (bx + bw).toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<rect x="16" y="52" width="236" height="38" rx="3" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.6"/>' +
        ticks +
        '<text x="248" y="83" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">cm</text>' +
      '</svg>';
    },

    // 4. 幾時正／幾時半鐘面
    clockHalf: function (h, isHalf) {
      var m = isHalf ? 30 : 0;
      var cx = 64, cy = 62, r = 48;
      var marks = '';
      for (var i = 1; i <= 12; i++) {
        var ang = ((i * 30 - 90) * Math.PI) / 180;
        var lx = cx + (r - 13) * Math.cos(ang), ly = cy + (r - 13) * Math.sin(ang) + 3.5;
        marks += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + i + '</text>';
      }
      var mAng = ((m * 6 - 90) * Math.PI) / 180;
      var hAng = ((((h % 12) + m / 60) * 30 - 90) * Math.PI) / 180;
      var mx = cx + (r - 12) * Math.cos(mAng), my = cy + (r - 12) * Math.sin(mAng);
      var hx = cx + (r - 24) * Math.cos(hAng), hy = cy + (r - 24) * Math.sin(hAng);
      return '<svg viewBox="0 0 128 124" width="122" height="118" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        marks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#1E293B"/>' +
      '</svg>';
    },

    // 5. 立體圖形示意圖（prism / cylinder / pyramid / cone / sphere）
    solidFig: function (kind) {
      var s = '';
      if (kind === 'prism') {
        s = '<polygon points="48,38 118,38 118,92 48,92" fill="#BAE6FD" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="48,38 72,20 142,20 118,38" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="118,38 142,20 142,74 118,92" fill="#7DD3FC" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cylinder') {
        s = '<path d="M 56 30 L 56 86 A 38 12 0 0 0 132 86 L 132 30 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="30" rx="38" ry="12" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'pyramid') {
        s = '<polygon points="94,16 46,88 112,96" fill="#DDD6FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="94,16 112,96 144,74" fill="#C4B5FD" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cone') {
        s = '<path d="M 94 16 L 52 84 A 42 12 0 0 0 136 84 Z" fill="#FECDD3" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="84" rx="42" ry="12" fill="none" stroke="#1E293B" stroke-width="1.4" stroke-dasharray="3,2"/>';
      } else {
        s = '<circle cx="94" cy="58" r="38" fill="#BBF7D0" stroke="#1E293B" stroke-width="2"/>' +
            '<ellipse cx="94" cy="58" rx="38" ry="12" fill="none" stroke="#15803D" stroke-width="1.3" stroke-dasharray="3,2"/>';
      }
      return '<svg viewBox="0 0 188 112" width="178" height="106" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 6. 平面圖形（circle / tri / quad / pent / hex）
    shape2D: function (kind) {
      var s = '';
      if (kind === 'circle') s = '<circle cx="94" cy="54" r="38" fill="#DBEAFE" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'tri') s = '<polygon points="94,16 140,92 48,92" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'quad') s = '<polygon points="56,24 138,24 128,88 46,88" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'pent') s = '<polygon points="94,14 140,46 122,94 66,94 48,46" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>';
      else s = '<polygon points="70,18 118,18 142,54 118,90 70,90 46,54" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>';
      return '<svg viewBox="0 0 188 108" width="176" height="102" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 7. 直線與曲線示意圖
    lineFig: function (kind) {
      var s = '';
      if (kind === 'straight') s = '<line x1="28" y1="54" x2="176" y2="30" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>';
      else if (kind === 'curve') s = '<path d="M 28 60 Q 70 12 106 54 T 178 44" fill="none" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>';
      else s = '<path d="M 52 72 A 48 48 0 0 1 148 72 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.2"/>';
      return '<svg viewBox="0 0 204 92" width="194" height="88" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 8. 5 格橫排位置圖（由左至右）
    posRow: function (items) {
      var cells = '';
      for (var i = 0; i < items.length; i++) {
        var x = 14 + i * 52;
        cells += '<rect x="' + x + '" y="20" width="48" height="44" rx="8" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>' +
          '<text x="' + (x + 24) + '" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">' + items[i] + '</text>';
      }
      return '<svg viewBox="0 0 284 82" width="272" height="78" xmlns="http://www.w3.org/2000/svg">' +
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Izquierda</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Derecha →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
      var html = '<rect x="10" y="6" width="252" height="114" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>' +
        '<rect x="10" y="6" width="252" height="22" rx="5" fill="#0284C7"/>' +
        '<text x="136" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">' + title + '</text>';
      for (var c = 0; c < 7; c++) {
        html += '<text x="' + (28 + c * 36) + '" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (c === 0 ? '#DC2626' : '#334155') + '">' + dows[c] + '</text>';
      }
      var day = 1;
      for (var r = 0; r < 3; r++) {
        for (var c2 = 0; c2 < 7; c2++) {
          if (r === 0 && c2 < startDow) continue;
          if (day > 15) break;
          html += '<text x="' + (28 + c2 * 36) + '" y="' + (65 + r * 22) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (c2 === 0 ? '#DC2626' : '#0F172A') + '">' + day + '</text>';
          day++;
        }
      }
      return '<svg viewBox="0 0 272 126" width="262" height="122" xmlns="http://www.w3.org/2000/svg">' + html + '</svg>';
    }
  };

  H.SVG1 = SVG1;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 01–05（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 01: MATH-P1-01-NUM20   1 至 20 的認識（順倒數與單雙數）
   - 02: MATH-P1-02-BONDS   數的組合與分解（2 至 18 基本拆數）
   - 03: MATH-P1-03-ADD20   18 以內的加法與減法（湊十法與破十法）
   - 04: MATH-P1-04-ZERO    0 的認識（沒有與直尺起點）
   - 05: MATH-P1-05-NUM100  100 以內的數（十位與個位位值）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Observa el marco de diez de la imagen. ¿Cuántos puntos hay en total?',
        n + ' puntos', [(n + 1) + ' puntos', (n - 1) + ' puntos', (n - 10) + ' puntos'],
        'El marco izquierdo tiene 10 puntos completos y el derecho tiene ' + (n - 10) + ' puntos; en total hay ' + n + ' puntos.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Completa siguiendo el conteo ascendente: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', ¿qué número debe ir en □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Contando hacia adelante de 1 en 1: ' + (start + 1) + ' va seguido de ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Completa siguiendo el conteo descendente: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □, ¿qué número debe ir en □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Contando hacia atrás de 1 en 1, se obtiene ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, '¿Cuál de los siguientes números es «impar»?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Un número impar es aquel al que le sobra 1 al agrupar de dos en dos (termina en 1, 3, 5, 7 o 9); por lo tanto, ' + odd + ' es impar.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, '¿Cuál de los siguientes números es «par»?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Un número par es aquel al que no le sobra ninguno al agrupar de dos en dos (termina en 0, 2, 4, 6 u 8); por lo tanto, ' + even + ' es par.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Cuenta de dos en dos hacia adelante: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, ¿qué número debe ir en □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Sumando 2 cada vez: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Completa según el patrón de números impares: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, ¿qué número debe ir en □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Cada número impar consecutivo suma 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'De los cuatro números « ' + a + ', ' + b + ', 9, ' + (a - 2) + ' », ¿cuál es el MAYOR?',
        String(b), [String(a), '9', String(a - 2)],
        'Al contar hacia adelante, cuanto más atrás está un número, mayor es; por eso ' + b + ' es el mayor.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '¿Cuáles son los números inmediatamente anterior y posterior a « ' + n + ' »?',
        (n - 1) + ' y ' + (n + 1), [(n - 2) + ' y ' + (n + 2), n + ' y ' + (n + 1), (n - 1) + ' y ' + (n + 2)],
        'El número anterior es ' + n + ' − 1 = ' + (n - 1) + ' y el posterior es ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 decena y ' + u + ' unidades, ¿qué número forman?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '¿Por cuántas «decenas» está formado el número «20»?',
        '2 decenas', ['20 decenas', '1 decena', '10 decenas'],
        '10 + 10 = 20, por lo tanto el 20 está formado por 2 decenas.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'catorce', 'cuarenta', 'uno cuatro', 'once'], ['17', 'diecisiete', 'setenta', 'uno siete', 'once'], ['19', 'diecinueve', 'noventa', 'uno nueve', 'doce']]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » con palabras (en letras):',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Entre el 1 y el 10 (incluidos el 1 y el 10), ¿cuántos «números pares» hay en total?',
        '5 números', ['4 números', '6 números', '10 números'],
        'Los números pares son 2, 4, 6, 8 y 10, ¡justo 5 números!',
        { mode: 'fill', trap: 'Omitir el último número par (10) del intervalo' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Hay un número mayor que 15 pero menor que 19, y es un «número impar». ¿Qué número es?',
        '17', ['16', '18', '15'],
        'Entre 15 y 19 están el 16, el 17 y el 18; ¡de ellos, solo el 17 es impar!',
        { mode: 'fill', trap: 'Filtrar números pares/impares dentro de un intervalo con múltiples condiciones' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 niños hacen fila para comprar helado y Mateo está en el «5.º lugar». ¿Cuántos niños hay DELANTE de Mateo?',
        '4 niños', ['5 niños', '3 niños', '8 niños'],
        '¡Estar en el 5.º lugar significa que hay 5 - 1 = 4 niños delante (el 1.º, 2.º, 3.º y 4.º)!',
        { mode: 'fill', trap: 'Si estás en el lugar N, hay N - 1 personas delante' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' niños hacen fila y Sofía, contando desde adelante, está en el lugar ' + pos + ' . ¿Cuántos niños hay DETRÁS de Sofía?',
        behind + ' niños', [(behind + 1) + ' niños', (pos - 1) + ' niños', pos + ' niños'],
        'Resta a Sofía y a los ' + pos + ' niños que están delante: ' + tot + ' − ' + pos + ' = ' + behind + ' niños!',
        { mode: 'fill', trap: 'Personas detrás en la fila = total menos posición' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Cuenta HACIA ATRÁS de 2 en 2: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □, ¿qué número debe ir en □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Al contar hacia atrás se resta 2 cada vez: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (¡cuidado de no sumar 2 como al contar hacia adelante!).',
        { mode: 'fill', trap: 'Confundir conteo regresivo de salto con conteo hacia adelante' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Ordena «13, 9, 20, 16» de MAYOR a MENOR (debe estar todo correcto para puntuar):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'De mayor a menor: 20 > 16 > 13 > 9 (¡fíjate en que el enunciado pide de mayor a menor!).',
        { mode: 'mc', trap: 'No fijarse en el orden de mayor a menor' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Reto) Unos niños hacen fila para recoger un premio. Delante de Lucas hay ' + front + ' compañeros y detrás hay ' + back + ' compañeros. ¿Cuántos compañeros hay EN TOTAL en esta fila? (¡No olvides contar a Lucas!)',
        tot + ' niños', [(front + back) + ' niños', (front + back - 1) + ' niños', (tot + 1) + ' niños'],
        front + ' + ' + back + ' + 1 (el propio Lucas) = ' + tot + ' niños!',
        { mode: 'word', trap: 'Olvidar sumar al protagonista al calcular el total de la fila' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Reto) Los alumnos se forman en una fila horizontal para una foto. Contando desde la izquierda, Lucía está en el lugar ' + L + ' , y contando desde la derecha, Lucía está en el lugar ' + R + ' . ¿Cuántos alumnos hay en total en esta fila? (¡Cuidado, Lucía se ha contado dos veces!)',
        tot + ' niños', [(L + R) + ' niños', (L + R + 1) + ' niños', (tot - 1) + ' niños'],
        L + ' + ' + R + ' − 1 = ' + tot + ' alumnos (¡Lucía se contó una vez de más, así que hay que restar 1!).',
        { mode: 'word', trap: 'Al sumar posiciones desde izquierda y derecha hay que restar 1 por el protagonista repetido' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Descompón el 10 en dos partes: 10 se puede descomponer en ' + a + ' y □, ¿cuánto vale □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' y ' + b + ' forman 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' y ' + b + ' juntos, ¿cuánto forman?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' se puede descomponer en ' + a + ' y ¿qué número?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' se puede descomponer en ' + a + ' y ¿qué número?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', así que se descompone en ' + a + ' y ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' se puede repartir en dos números iguales: ' + tot + ' = □ + □, ¿cuánto vale □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 y ' + u + ' juntos, ¿cuánto forman?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Hay ' + tot + ' manzanas repartidas en dos cestas, roja y amarilla. En la cesta roja hay ' + a + ' , ¿cuántas hay en la cesta amarilla?',
        b + ' manzanas', [(b + 1) + ' manzanas', (b - 1) + ' manzanas', (tot + a) + ' manzanas'],
        tot + ' se descompone en ' + a + ' y ' + b + ', así que en la cesta amarilla hay ' + b + ' manzanas.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, '¿Cuál de los siguientes pares de números suma exactamente « ' + tot + '"?',
        a + ' y ' + b, [a + ' y ' + (b + 1), (a - 1) + ' y ' + b, (a + 1) + ' y ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Mira el marco de diez de la imagen: ya hay ' + n + ' puntos, ¿cuántos más hay que añadir para completar exactamente 10?',
        need + ' puntos', [n + ' puntos', (need + 1) + ' puntos', (need - 1) + ' puntos'],
        'Cuenta los cuadros vacíos (o calcula 10 - ' + n + ')= ' + need + ' puntos.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' y ' + b + ' juntos, ¿cuánto suman?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Se reparten 15 caramelos entre dos hermanos: el hermano mayor recibe ' + a + ' caramelos, ¿cuántos recibe la hermana menor?',
        b + ' puntos', [(b + 1) + ' puntos', (b - 1) + ' puntos', (tot + a) + ' puntos'],
        '15 se descompone en ' + a + ' y ' + b + ', así que la hermana menor recibe ' + b + ' puntos.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, '¿Cuál de los siguientes pares de números NO puede formar 10?',
        '4 y 7', ['3 y 7', '2 y 8', '4 y 6'],
        '4 + 7 = 11 ≠ 10; los otros tres pares sí forman 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Descompón ' + tot + ' en tres partes: ' + a + ', ' + b + ' y □, ¿qué número debe ir en el recuadro □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Primero suma las dos partes conocidas: ' + a + ' + ' + b + ' = ' + (a + b) + '; la tercera parte = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Olvidar restar la segunda parte al descomponer en tres números' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'Se reparten 6 caramelos entre dos hermanos (cada uno recibe al menos 1 caramelo). ¿Cuántas formas distintas hay de repartirlos?',
        '5 formas (1 y 5, 2 y 4, 3 y 3, 4 y 2, 5 y 1)', ['3 formas', '6 formas', '4 formas'],
        'El hermano mayor puede recibir 1, 2, 3, 4 o 5 caramelos: ¡son 5 formas en total!',
        { mode: 'mc', trap: 'Distinguir todas las combinaciones ordenadas al repartir entre dos personas' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, '¿Se pueden repartir ' + odd + ' canicas en partes iguales entre dos personas (sin partirlas) de modo que ambas tengan exactamente la misma cantidad?',
        'No se puede, porque ' + odd + ' es impar y al repartirlo en partes iguales siempre sobra 1 canica',
        ['Sí se puede, cada uno recibe ' + Math.floor(odd / 2) + ' canicas sin que sobre ninguna', 'Sí se puede, porque cualquier número mayor que 10 se puede repartir en partes iguales', 'Sí se puede, cada uno recibe 5 canicas'],
        '¡Solo los números pares se pueden dividir en dos enteros iguales; los impares siempre dejan 1 de resto!',
        { mode: 'mc', trap: 'Un número impar no se puede dividir en dos partes enteras iguales' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Un número se puede descomponer en ' + a + ' y ' + b + '. Si se vuelve a descomponer en 10 y □, ¿cuánto vale el recuadro □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Originalmente este número es ' + a + ' + ' + b + ' = ' + tot + ', y al descomponerlo en 10 y ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Primero formar el número original y luego descomponerlo de nuevo' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'En una caja hay ' + n + ' lápices, repartidos entre una bolsa roja y una bolsa azul. Si en la bolsa roja hay ' + n + ' , ¿cuántos lápices hay en la bolsa azul?',
        '0 lápices', ['1 lápiz', n + ' lápices', (n - 1) + ' lápices'],
        n + ' se puede descomponer en ' + n + ' y 0; la bolsa azul está vacía (0 lápices).',
        { mode: 'fill', trap: 'Descomposición numérica que incluye el 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Se reparten 10 caramelos entre Mateo y Sofía de modo que Mateo tenga «2 caramelos más» que Sofía. ¿Cuántos caramelos recibe cada uno?',
        'Mateo 6 caramelos, Sofía 4 caramelos', ['Mateo 7 caramelos, Sofía 3 caramelos', 'Mateo 5 caramelos, Sofía 5 caramelos', 'Mateo 8 caramelos, Sofía 2 caramelos'],
        '6 + 4 = 10 y 6 - 4 = 2, ¡cumple todas las condiciones!',
        { mode: 'mc', trap: 'Descomposición con condiciones (suma 10 y diferencia 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Reto) Con « ' + pack[0] + '" en la suma de tres "números enteros consecutivos" (que se diferencian en 1). ¿Cuáles son esos tres números?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' son consecutivos de 1 en 1 y suman exactamente ' + pack[0] + '!',
        { mode: 'mc', trap: 'Descomposición en tres enteros consecutivos' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Problema de lógica) Se sabe que ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', y ● = ' + b + '. ¿Cuánto es ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Sustitución simbólica en dos pasos' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Calcula: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Completa a 10: descompón ' + b + ' en 1 y ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Completa a 10: ' + a + ' + ' + (10 - a) + ' = 10, y suma ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Calcula: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Resta desde 10: descompón ' + a + ' en 10 y ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Resta desde 10: 10 - ' + b + ' = ' + (10 - b) + ', y suma las unidades ' + (a - 10) + ' para obtener ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Suma las unidades: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', más 10 da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Resta las unidades y conserva 1 decena: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Calcula primero ' + a + ' + ' + c + ' = 10, y suma ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Calcula primero ' + a + ' − ' + b + ' = 10, y luego calcula 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Al calcular 8 + ' + b + ' con la estrategia de "completar a 10", ¿en qué dos números debes descomponer ' + b + ' primero para que 8 forme 10?',
        '2 y ' + (b - 2), ['1 y ' + (b - 1), '3 y ' + (b - 3), '8 y ' + b],
        'A 8 hay que sumarle 2 para llegar a 10, así que descompón ' + b + ' en 2 y ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' tenía ' + a + ' caramelos y su mamá le dio ' + b + ' más. ¿Cuántos caramelos tiene ahora?',
        tot + ' puntos', [(tot - 1) + ' puntos', (tot + 1) + ' puntos', Math.abs(a - b) + ' puntos'],
        a + ' + ' + b + ' = ' + tot + ' puntos.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'En el plato hay ' + a + ' galletas; el perrito se comió a escondidas ' + b + ' . ¿Cuántas galletas quedan en el plato?',
        rem + ' galletas', [(rem + 1) + ' galletas', (rem - 1) + ' galletas', (a + b) + ' galletas'],
        a + ' − ' + b + ' = ' + rem + ' galletas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Completa: ' + a + ' + □ = ' + tot + ', ¿qué número va en el recuadro □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Hallar el sumando desconocido usando la resta' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', ¿qué número va en el recuadro □? (¡Cuidado, no uses la suma por error!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Sustraendo = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Usar la suma por error al buscar el sustraendo desconocido' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Hay ' + a + ' pegatinas; respecto a ' + p[1] + ' tiene "más" en ' + diff + ' pegatinas. ' + p[1] + ' ¿cuántas pegatinas tiene?',
        b + ' pegatinas', [(a + diff) + ' pegatinas', (b + 1) + ' pegatinas', (b - 1) + ' pegatinas'],
        p[0] + ' tiene más, es decir, ' + p[1] + ' tiene menos: ' + a + ' − ' + diff + ' = ' + b + ' pegatinas (¡al ver "más", no sumes sin pensar!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "más" y restar' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Hay ' + a + ' lápices de colores; respecto a ' + p[1] + ' tiene "menos" en ' + diff + ' lápices. ' + p[1] + ' ¿cuántos lápices de colores tiene?',
        b + ' lápices', [Math.abs(a - diff) + ' lápices', (b - 1) + ' lápices', (b + 1) + ' lápices'],
        p[0] + ' tiene menos, es decir, ' + p[1] + ' tiene más: ' + a + ' + ' + diff + ' = ' + b + ' lápices (¡al ver "menos", no restes sin pensar!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "menos" y sumar' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'En la mesa hay ' + a + ' manzanas, ' + b + ' naranjas y ' + c + ' carritos de juguete. ¿Cuántas 【frutas】 hay en total en la mesa?',
        tot + ' manzanas', [(tot + c) + ' manzanas', (a + c) + ' manzanas', (b + c) + ' manzanas'],
        '¡Los carritos de juguete no son frutas! Las frutas en total son ' + a + ' + ' + b + ' = ' + tot + ' manzanas.',
        { mode: 'fill', trap: 'Distracción por información sobrante' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Haz que ambos lados sean iguales: ' + a + ' + ' + b + ' = ' + c + ' + □, ¿qué número va en el recuadro □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Lado izquierdo = ' + sum + ', lado derecho ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (¡no pongas directamente la suma ' + sum + ' en el recuadro □!).',
        { mode: 'fill', trap: 'Equilibrio de igualdad: poner la suma izquierda directo en la derecha' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Problema) En el autobús escolar había ' + start + ' estudiantes; en la parada ' + off + ' bajaron y ' + on + ' subieron. ¿Cuántos estudiantes hay ahora en el autobús escolar?',
        ans + ' niños', [(start - off) + ' niños', (start + off + on) + ' niños', (ans + 1) + ' niños'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' estudiantes.',
        { mode: 'word', trap: 'Problema de dos pasos: primero restar y luego sumar' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Problema de lógica) Mateo se comió ' + eaten + ' fresas y todavía quedaron en el plato ' + left + ' . ¿Cuántas fresas había 【originalmente】 en el plato?',
        orig + ' puntos', [Math.abs(eaten - left) + ' puntos', (orig - 1) + ' puntos', (orig + 1) + ' puntos'],
        'Junta las que se comió y las que quedaron: ' + eaten + ' + ' + left + ' = ' + orig + ' fresas (¡al ver "se comió", no restes sin pensar!).',
        { mode: 'word', trap: 'Calcular la cantidad inicial hacia atrás (sumar al ver "se comió")' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'En el plato había 5 galletas y se las comieron todas. ¿Cuántas galletas quedan ahora en el plato?',
        '0 galletas', ['1 galleta', '5 galletas', '10 galletas'],
        'Comérselo todo significa "nada", lo que se representa con el número 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcula: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Cualquier número más 0 sigue siendo el mismo número ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Calcula: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcula: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Restar 0 significa no quitar nada, así que el resultado sigue siendo ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Al restar dos números iguales, el resultado siempre es 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, '¿Qué representa la marca "0" en el extremo izquierdo de una regla?',
        'El "punto de partida" para medir la longitud', ['Esta regla está rota', 'La longitud es de 10 centímetros', 'Un lugar que no hace falta alinear'],
        'Además de indicar "nada", en una regla el 0 representa el "punto de partida" para medir.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Entre los cuatro números "0, 3, 1, 5", ¿cuál es el 【menor】?',
        '0', ['1', '3', '5'],
        '0 es incluso menor que 1, por lo tanto 0 es el menor.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Calcula: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 más 0 menos 0 sigue siendo 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Completa en orden ascendente: 0, □, 2, 3, 4. ¿Qué número va en el recuadro □?',
        '1', ['0', '5', '10'],
        'El número que sigue al 0 es el 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'En el número "20", ¿qué función tiene el "0" en la posición de las unidades?',
        'Indica que no hay unidades sueltas y ocupa el lugar de las unidades (¡si se quita, se convierte en 2!)',
        ['No sirve para nada y se puede quitar', 'Indica que hay 20 unidades', 'Indica que falta 1'],
        'El 0 de las unidades cumple la función de "guardar el lugar", manteniendo el 2 en las decenas para representar 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'En matemáticas, ¿el número "0" es impar o par?',
        'Par', ['Impar', 'Es tanto impar como par', 'Un número mayor que 1'],
        'El 0 es divisible entre 2 y está separado de 2, 4 y 6 de 2 en 2, ¡así que el 0 es par!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Un bolígrafo cuesta ' + p + ' euros y Mateo pagó exactamente ' + p + ' euros. ¿Cuánto cambio debe devolverle el dependiente?',
        '0 euros', ['1 euro', p + ' €', '10 euros'],
        p + ' − ' + p + ' = 0 euros.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Completa: ' + a + ' - □ = 0, ¿qué número va en el recuadro □?',
        String(a), ['0', '1', String(a - 1)],
        'Al restar un número por sí mismo da 0: ' + a + ' − ' + a + ' = 0 (¡no pongas 0 por error!).',
        { mode: 'fill', trap: 'Error al poner 0 en a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + a + ', ¿qué número va en el recuadro □?',
        '0', [String(a), '1', String(a - 1)],
        'Al restar 0 el valor no cambia: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Error al poner a en a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'En invierno, la temperatura en una montaña nevada marca "0°C". ¿Qué significa esto?',
        'La temperatura alcanza exactamente los cero grados, cuando el agua se congela (hace mucho frío)',
        ['No hay ninguna temperatura', 'Hace muchísimo calor', 'El termómetro está estropeado'],
        'En el termómetro, 0°C es el punto de congelación (escala de referencia), ¡no significa "sin temperatura"!',
        { mode: 'mc', trap: 'El 0 en el termómetro es una marca de referencia, no ausencia de temperatura' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Compara "9 - 9" y "0 + 1". ¿Qué operación tiene un resultado mayor?',
        '0 + 1 es mayor', ['9 - 9 es mayor', 'Son iguales', 'Ambos son 0'],
        '9 - 9 = 0 y 0 + 1 = 1, por lo tanto 0 + 1 es mayor.',
        { mode: 'mc', trap: 'Comparar resultados de operaciones con 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Completa: ' + a + ' − ' + b + ' - □ = 0, ¿qué número va en el recuadro □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', y luego resta ' + c + ' ¡para que dé justo 0!',
        { mode: 'fill', trap: 'Error al restar hasta 0 (escribir 0 por error)' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Si cuentas desde «0» hasta «10» (incluyendo el 0 y el 10), ¿cuántos números enteros cuentas en total?',
        '11 números', ['10 números', '9 números', '12 números'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10: se incluye el 0, ¡así que hay 11 números en total!',
        { mode: 'fill', trap: 'Olvidar contar el 0 al contar de 0 a 10' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Desafío) Con las tarjetas «0» y «6» para formar un número de dos cifras, ¿qué único número de dos cifras se puede formar? ¿Por qué no se puede escribir «06»?',
        'Solo se puede formar 60, porque las decenas (primera cifra) de un número de dos cifras no pueden ser 0',
        ['Se pueden formar dos números de dos cifras: 60 y 06', 'Solo se puede formar 06', 'No se puede formar ningún número de dos cifras'],
        'Un «06» que empieza por 0 en realidad es solo el número de una cifra 6, no de dos cifras, ¡así que solo se puede formar 60!',
        { mode: 'mc', trap: 'Las decenas de un número de dos cifras no pueden ser 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Problema) En una caja había ' + a + ' pelotas rojas y ' + b + ' pelotas amarillas. El profesor de educación física se llevó todas las pelotas para la clase y devolvió 0 pelotas. ¿Cuántas pelotas quedaron al final en la caja? ¿Cuántas pelotas se llevó el profesor en total?',
        'Quedan 0, se llevó ' + tot + ' manzanas', ['Quedan ' + tot + ' , se llevó 0', 'Quedan 0, se llevó ' + a + ' manzanas', 'Queda 1, se llevó ' + (tot - 1) + ' manzanas'],
        'Total de pelotas = ' + a + ' + ' + b + ' = ' + tot + ' en total; se las llevó todas y quedaron 0.',
        { mode: 'mc', trap: 'Doble pregunta: cuántas quedan y cuántas se llevó' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Observa las cuentas del ábaco en la imagen y escribe el número de dos cifras que representa:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'En las decenas hay ' + t + ' cuentas y en las unidades hay ' + u + ' cuentas, lo que representa ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' decenas y ' + u + ' unidades, ¿qué número forman?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'En el número de dos cifras « ' + num + ' », ¿cuál es la cifra de las decenas y cuál la de las unidades?',
        'Decenas: ' + t + ', unidades: ' + u, ['Decenas: ' + u + ', unidades: ' + t, 'Decenas: ' + (t * 10) + ', unidades: ' + u, 'Decenas: 1, unidades: ' + u],
        'A la izquierda están las decenas (' + t + '), y a la derecha las unidades (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'De los cuatro números « ' + num + ' », la cifra « ' + t + ' », ¿qué valor representa?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' está en las decenas, por lo que representa ' + t + ' decenas, es decir, ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Contar de 10 en 10: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □, ¿qué número debe ir en □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Sumando 10 cada vez: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Contar de 5 en 5: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □, ¿qué número debe ir en □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Sumando 5 cada vez: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '¿Cuánto suman 10 «decenas» juntas?',
        '100', ['10', '20', '1 000'],
        '10 decenas = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Compara « ' + a + ' » y « ' + b + ' », ¿qué número es mayor?',
        String(b), [String(a), 'Son iguales', 'No se pueden comparar'],
        'Compara primero las decenas: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', por lo tanto ' + b + ' es mayor (¡no mires solo el 9 de las unidades!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '¿Cuál es el número siguiente justo después del «99»?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (el menor número de tres cifras).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, '¿Cuál de los siguientes números es «impar»?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Los números terminados en 1, 3, 5, 7 o 9 son impares, por lo tanto ' + odd + ' es impar.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'cuarenta y siete', 'setenta y cuatro', 'cuatro siete', 'cuatrocientos siete'], ['80', 'ochenta', 'cero ocho', 'ocho cero', 'ochocientos'], ['93', 'noventa y tres', 'treinta y nueve', 'nueve tres', 'novecientos tres']]);
      return H.mkQ(1, 'Escribe « ' + pack[0] + ' » escrito en letras:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' se lee « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '¿Cuáles son el «mayor número de dos cifras» y el «menor número de dos cifras»?',
        '99 y 10', ['100 y 10', '99 y 11', '98 y 10'],
        'El menor número de dos cifras es 10 y el mayor número de dos cifras es 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '¿Cuáles son los números inmediatamente anterior y posterior a « ' + tens + ' », ¿cuál es el número entero que va justo [antes]? (¡Cuidado al cambiar de decena!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (¡no respondas por error ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Restar 10 por error al buscar el número anterior a una decena exacta' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Con las tarjetas de dígitos « ' + a + ' » y « ' + b + ' » para formar números de dos cifras, ¿cuánto mayor es el «mayor número de dos cifras» que el «menor número de dos cifras»?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'El mayor es ' + (b * 10 + a) + ', el menor es ' + (a * 10 + b) + ', y la diferencia es ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Formar el mayor y el menor número de dos cifras y hallar su diferencia' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'En el número de dos cifras « ' + d + '' + d + ' », ¿cuánto mayor es el valor que representa el « ' + d + ' » de la izquierda que el « ' + d + ' » de la derecha?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'El ' + d + ' de la izquierda está en las decenas y representa ' + (d * 10) + ', y el ' + d + ' de la derecha está en las unidades y representa ' + d + ', así que es mayor por ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'La misma cifra tiene distinto valor en las decenas y en las unidades' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Si colocas todas las [5 cuentas] en las varillas de decenas y unidades del ábaco, ¿cuál es el «menor número de dos cifras» que puedes representar?',
        '14', ['50', '05', '23'],
        'Las decenas de un número de dos cifras deben tener al menos 1 cuenta y las 4 restantes van a las unidades, obteniendo el menor número de dos cifras: 14 (¡05 no es de dos cifras!).',
        { mode: 'fill', trap: 'Dejar al menos 1 cuenta en las decenas al formar el menor número de dos cifras en el ábaco' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, '¿Cuál de los siguientes números está [más cerca de 70]?',
        '68', ['62', '75', '80'],
        '68 solo se diferencia de 70 en 2 (¡está más cerca que 75, que se diferencia en 5, y que 62, en 8!).',
        { mode: 'mc', trap: 'Calcular la diferencia exacta para hallar el número más cercano' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Ordena «58, 85, 50, 80» de [menor a mayor] (debe estar todo correcto):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Compara primero las decenas y luego las unidades: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Ordenar números de dos cifras con cifras invertidas' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Desafío) En la «tabla del 100 (del 1 al 100)» con 10 números por fila, el número que está justo debajo del ' + n + ' es ' + (n + 10) + '. En esa tabla, respecto al número ' + n + ' , ¿qué número hay en la casilla en «diagonal abajo a la derecha»?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Bajar 1 casilla suma 10 (' + (n + 10) + '), y moverse 1 casilla a la derecha suma 1, dando ' + (n + 11) + '!',
        { mode: 'fill', trap: 'En la tabla del 100, bajar suma 10 e ir a la derecha suma 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Desafío) En un número de dos cifras, «la cifra de las unidades es 3 mayor que la de las decenas». ¿Cuál es el [mayor] número de dos cifras que cumple esta condición?',
        '69', ['96', '58', '79'],
        'La cifra máxima de las unidades es 9, así que las decenas = 9 - 3 = 6; por lo tanto, el mayor es 69 (en 96 las decenas son 3 mayores que las unidades, ¡al revés!).',
        { mode: 'mc', trap: 'Unidades 3 mayores que decenas: no invertir a 96' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 06–10（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 06: MATH-P1-06-ADD2D   兩位數加法（不進位與滿十進一直式）
   - 07: MATH-P1-07-SUB2D   兩位數減法（不退位與拆十借位直式）
   - 08: MATH-P1-08-LENGTH  長度與距離（厘米 cm 與斷尺量度）
   - 09: MATH-P1-09-COINS   香港貨幣（硬幣辨識、兌換與付款）
   - 10: MATH-P1-10-CLOCK   時間（一）：幾時正與幾時半
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Suma unidades con unidades y decenas con decenas: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Alinea las unidades y súmalas: ' + a + ' + ' + b + ' = ' + ans + ' (¡no lo sumes a las decenas!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Suma solo las decenas y mantén las unidades iguales: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Unidades: ' + u + ' + ' + b + ' = ' + (u + b) + ' (llevamos 1 a las decenas), y da ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Las unidades llegan a 10, llevamos 1 a las decenas: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unidades: ' + u1 + ' + ' + u2 + ' = 10; escribimos 0 en las unidades y llevamos 1 a las decenas, dando ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Sin calcular, « ' + a + ' + ' + b + ' » da el mismo resultado que ¿cuál de las siguientes operaciones?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Propiedad conmutativa de la suma: al cambiar el orden de los sumandos, la suma no varía.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Primero completamos la decena: ' + a + ' + ' + c + ' = 40, y luego sumamos ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Un libro cuesta ' + p1 + ' $ y un estuche cuesta ' + p2 + ' $, ¿cuánto cuestan en total?',
        tot + ' €', [(tot - 10) + ' €', Math.abs(p1 - p2) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'En la clase 1A hay ' + c1 + ' alumnos y en la clase 1B hay ' + c2 + ' alumnos. ¿Cuántos alumnos hay entre las dos clases?',
        tot + ' niños', [(tot - 10) + ' niños', (tot + 10) + ' niños', (tot - 1) + ' niños'],
        c1 + ' + ' + c2 + ' = ' + tot + ' estudiantes.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Una caja de galletas tiene ' + a + ' galletas. Si compras 2 cajas, ¿cuántas galletas habrá en total?',
        ans + ' galletas', [(a + 2) + ' galletas', (ans - 10) + ' galletas', (ans + 2) + ' galletas'],
        a + ' + ' + a + ' = ' + ans + ' galletas.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Calcula: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Al llevar 1 en las unidades y luego en las decenas, da justo 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Mateo calculó « ' + a + ' + ' + b + ' » pero se equivocó y calculó « ' + wrong + ' », porque sumó el ' + b + ' en las decenas por error. ¿Cuál es la respuesta correcta?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' es una cifra de las unidades que debe alinearse con las unidades, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Alinear por error un número de una cifra con las decenas al sumar' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Calcula: ' + a + ' + ' + b + ' = (¡recuerda sumar a las decenas el 1 que te llevas de las unidades!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unidades: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' y llevamos 1; decenas: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', dando ' + ans + '。',
        { mode: 'fill', trap: 'Olvidar sumar la llevada de 1 en las decenas' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Hay ' + a + ' pegatinas de estrella; respecto a ' + p[1] + ' tiene "menos" en ' + diff + ' puntos. ' + p[1] + ' ¿cuántas tiene?',
        b + ' puntos', [(a - diff) + ' puntos', (b - 10) + ' puntos', (b + 10) + ' puntos'],
        p[0] + ' tiene menos, es decir, ' + p[1] + ' tiene más, así que usamos la suma: ' + a + ' + ' + diff + ' = ' + b + ' unidades (¡al ver «menos» no restes!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "menos" y sumar' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Una floristería vendió ' + out + ' girasoles y le quedaron ' + left + ' girasoles. ¿Cuántos girasoles tenía 【al principio】 la floristería?',
        orig + ' girasoles', [Math.abs(left - out) + ' girasoles', (orig - 10) + ' girasoles', (orig + 10) + ' girasoles'],
        'Suma los vendidos y los que quedan: ' + out + ' + ' + left + ' = ' + orig + ' girasoles!',
        { mode: 'fill', trap: 'Restar al ver «vendió» (para hallar el total inicial se suma)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Completa: □ − ' + a + ' = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Minuendo = Diferencia + Sustraendo = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Para hallar el minuendo se debe sumar' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Mamá tenía ' + a + ' huevos y hoy compró «una docena» más. ¿Cuántos huevos tiene ahora en total?',
        tot + ' huevos', [(a + 6) + ' huevos', (a + 10) + ' huevos', (tot - 10) + ' huevos'],
        'Una docena = 12 huevos; ' + a + ' + 12 = ' + tot + ' huevos!',
        { mode: 'fill', trap: 'Cantidad implícita (una docena = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Problema) Mateo compró una caja de ceras de ' + a + ' dólares, un bloc de dibujo de ' + b + ' dólares y una goma de borrar de ' + c + ' dólares. ¿Cuánto debe pagar en total?',
        tot + ' €', [(a + b) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' $.',
        { mode: 'word', trap: 'Suma de tres números de dos cifras con varias llevadas' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Desafío) En la suma «3★ + ▲7 = 85» (donde ★ y ▲ representan una cifra cada uno), ¿cuánto valen ★ y ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Mira las unidades: ★ + 7 termina en 5, así que ★ = 8 (8 + 7 = 15, llevo 1). Mira las decenas: 3 + ▲ + 1 = 8 → ▲ = 4 (comprobación: 38 + 47 = 85).',
        { mode: 'mc', trap: 'Olvidar sumar la llevada 1 en las decenas en un criptograma vertical' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Resta unidades con unidades y decenas con decenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Alinea y resta las unidades; las decenas no cambian: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Resta solo las decenas y conserva las unidades: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Si las unidades no alcanzan, pide 1 decena (10 unidades) a las decenas: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Las unidades toman 1 decena y pasan a ser ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', y las decenas bajan 1 y quedan en ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', dando ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Calcula: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Al tomar 1 decena queda 10 − ' + b + ' = ' + (10 - b) + ', las decenas bajan 1 y resulta ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Calcula: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Hay ' + a + ' globos rojos y ' + b + ' globos azules. ¿Cuántos globos rojos hay más que azules?',
        diff + ' manzanas', [(a + b) + ' manzanas', (diff + 10) + ' manzanas', (diff - 10) + ' manzanas'],
        a + ' − ' + b + ' = ' + diff + ' manzanas.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Un libro ilustrado cuesta ' + p + ' dólares. Si pagas con 50 dólares, ¿cuánto te deben devolver?',
        change + ' €', [(change + 10) + ' €', p + ' €', (change - 1) + ' €'],
        '50 − ' + p + ' = ' + change + ' $.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Tras restar 1 a las decenas, su resta da 0 y no se escribe; la respuesta es de una cifra: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Calcula: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', y luego resta ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Un libro de cuentos tiene ' + tot + ' páginas en total. Mateo ya ha leído ' + read + ' páginas. ¿Cuántas páginas le faltan por leer?',
        rem + ' páginas', [(rem + 10) + ' páginas', (tot + read) + ' páginas', (rem - 1) + ' páginas'],
        tot + ' − ' + read + ' = ' + rem + ' páginas.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Calcula: ' + a + ' − ' + b + ' = (Trampa muy común: si las unidades no alcanzan, pide una decena; no restes al revés usando ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Unidades: ' + u1 + ' no alcanza para restar ' + u2 + ', hay que pedir 1 a las decenas: ' + a + ' − ' + b + ' = ' + ans + ' (restar al revés daría el resultado erróneo ' + wrong + '!)。',
        { mode: 'fill', trap: 'En resta con llevada, invertir y restar el menor al mayor' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Calcula: 100 − ' + b + ' = (¡Cuidado: tras pedir prestado, las decenas pasan a ser 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 se descompone en 90 + 10; en las unidades 10 − ' + (b % 10) + ', en las decenas 9 − ' + Math.floor(b / 10) + ', dando ' + ans + '。',
        { mode: 'fill', trap: 'Al restar un número de dos cifras a 100, olvidar cambiar las decenas a 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Hay ' + a + ' dólares, más que ' + p[1] + ' tiene "más" en ' + diff + ' $. ' + p[1] + ', ¿cuántos dólares tiene?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' tiene más, es decir, ' + p[1] + ' tiene menos: ' + a + ' − ' + diff + ' = ' + b + ' dólares (¡no sumes solo porque diga «más»!).',
        { mode: 'fill', trap: 'Comparación inversa: ver "más" y restar' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', ¿qué número va en el recuadro □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Sumar por error cuando el sustraendo es desconocido' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Mamá tiene ahora ' + mom + ' años y Sofía tiene ahora ' + kid + ' años. ¿Cuántos años mayor será mamá que Sofía 【dentro de 5 años】?',
        diff + ' años', [(diff + 5) + ' años', (diff - 5) + ' años', (diff + 10) + ' años'],
        'Ambas crecen 5 años a la vez, ¡la diferencia de edad nunca cambia! ' + mom + ' − ' + kid + ' = ' + diff + ' años (¡no vuelvas a sumar 5!).',
        { mode: 'fill', trap: 'La diferencia de edad no cambia con los años' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Papá pagó con 50 dólares un café de ' + p1 + ' dólares y un sándwich de ' + p2 + ' dólares. ¿Cuánto dinero le deben devolver?',
        rem + ' €', [(p1 + p2) + ' €', (50 - p1) + ' €', (rem + 10) + ' €'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' $.',
        { mode: 'fill', trap: 'Restar dos compras seguidas para hallar el cambio' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Problema) En la papelería una mochila cuesta ' + p1 + ' dólares y una cantimplora cuesta ' + p2 + ' dólares. Si mamá lleva 100 dólares para comprar ambos artículos, ¿cuánto le deben devolver?',
        rem + ' €', [(p1 + p2) + ' €', (100 - p1) + ' €', (rem + 10) + ' €'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' $.',
        { mode: 'word', trap: 'Restar dos artículos a un billete de 100' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Desafío) En la resta «7★ − 28 = ▲5», ¿qué cifras representan ★ y ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Mira las unidades: ★ − 8 da 5, así que debe pedir 1 a las decenas para hacer 13 − 8 = 5, por tanto ★ = 3. En las decenas, 7 baja a 6 y 6 − 2 = 4, así que ▲ = 4 (comprobación: 73 − 28 = 45).',
        { mode: 'mc', trap: 'Olvidar restar la llevada 1 en las decenas en un criptograma de resta' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Observa la regla de la imagen: ¿cuántos centímetros (cm) mide esta cera?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'El extremo izquierdo coincide con 0 cm y el derecho con ' + len + ' cm, así que mide ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'cera') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, '¿Cuál es la abreviatura de la unidad de longitud «centímetro»?',
        'cm', ['kg', 'mL', 'km'],
        'La abreviatura de centímetro es cm.', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, '¿Cuál de los siguientes objetos mide aproximadamente «1 centímetro (1 cm)»?',
        'El ancho de la uña de un escolar', ['La longitud de un autobús', 'La longitud de la pizarra del aula', 'La altura de un pupitre'],
        'El ancho de una uña mide aproximadamente 1 centímetro, ¡es una buena referencia para 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Observa la regla de la imagen: ¿cuántos centímetros mide este lápiz?',
        len + ' centímetros', [(len + 1) + ' centímetros', (len - 1) + ' centímetros', '9 centímetros'],
        'Se mide desde 0 cm hasta ' + len + ' cm, es decir, ' + len + ' centímetros.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Lápiz') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'La tira roja mide ' + a + ' cm y la tira amarilla mide ' + b + ' cm. Si se unen extremo con extremo (sin superponerse), ¿cuántos cm miden en total?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'La cinta A mide ' + a + ' centímetros y la cinta B mide ' + b + ' centímetros. ¿Cuántos centímetros es más larga la cinta A que la cinta B?',
        diff + ' centímetros', [(a + b) + ' centímetros', (diff + 1) + ' centímetros', (diff - 1) + ' centímetros'],
        a + ' − ' + b + ' = ' + diff + ' centímetros.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Una cinta medía ' + a + ' cm. Si se cortan ' + cut + ' cm, ¿cuántos cm quedan?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Al medir un lápiz con una regla, ¿dónde conviene alinear un extremo para leer la medida directamente?',
        'En la marca del «0» (con la regla recta y pegada al lápiz)',
        ['En la marca del «1» y leer directamente el número del otro extremo', 'Colocando la regla inclinada', 'En el borde de plástico sin marcas de la regla'],
        'Por lo general, alinea un extremo del objeto con la marca del «0» y mantén la regla recta.', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'El lápiz rojo mide 12 cm, el azul 9 cm y el verde 15 cm. ¿Cuál es el más largo y cuál es el más corto?',
        'El verde es el más largo y el azul el más corto', ['El verde es el más largo y el rojo el más corto', 'El rojo es el más largo y el azul el más corto', 'El azul es el más largo y el verde el más corto'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Mateo midió el pupitre con su «palmo» y obtuvo 5 palmos; su papá midió el mismo pupitre y obtuvo 3 palmos. ¿Por qué el resultado es diferente?',
        'Porque el tamaño de la mano varía según la persona; hace falta una unidad estándar (como el centímetro)',
        ['Porque el pupitre encogió', 'Porque papá contó mal', 'Porque Mateo midió mal'],
        'Las unidades no convencionales varían de una persona a otra, por eso hay que usar unidades estándar como el «centímetro (cm)».', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Cada clip mide 3 cm. Una fila de ' + n + ' clips mide exactamente lo mismo que un cepillo de dientes. ¿Cuántos cm mide el cepillo?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' veces 3 cm sumados = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, '¿Cuántos centímetros mide aproximadamente una goma de borrar pequeña normal?',
        '4 centímetros', ['40 centímetros', '100 centímetros', '0 centímetros'],
        'Una goma de borrar normal mide entre 3 y 5 centímetros.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Observa la imagen: ¡esta regla está rota por la izquierda! La goma empieza en « ' + start + ' cm» y su extremo derecho coincide con « ' + end + ' cm». ¿Cuántos cm mide realmente la goma?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Con una regla rota hay que restar «final menos inicio»: ' + end + ' − ' + start + ' = ' + len + ' cm (¡no leas directamente el número del extremo derecho ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'goma de borrar'), trap: 'Leer la marca final directamente en una regla rota' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Observa la imagen: Lucas alineó el «1 cm» de la regla con el extremo izquierdo del lápiz y el derecho llegó hasta « ' + end + ' cm». ¿Cuántos cm mide realmente el lápiz?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        '¡Se midió desde 1 cm y no desde 0! Longitud real = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Lápiz'), trap: 'Olvidar restar 1 al medir desde 1 cm' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Dos cuerdas tienen ambos extremos alineados entre 0 cm y 8 cm, pero la cuerda A está «estirada» y la cuerda B está «ondulada». ¿Cuál de las dos cuerdas es realmente más larga?',
        'La cuerda B (la ondulada) es más larga', ['Ambas miden lo mismo', 'La cuerda A (la estirada) es más larga', 'No se puede saber'],
        'Si la cuerda B ondulada se estirara, mediría más de 8 cm; por tanto, la cuerda B es más larga.',
        { mode: 'mc', trap: 'Una cuerda ondulada con los mismos extremos alineados es más larga' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Para ir del colegio al parque hay 3 caminos: el camino A es recto, y los caminos B y C son curvos. ¿Qué camino tiene la distancia más corta?',
        'El camino A (el camino recto)', ['El camino B', 'Camino C', 'Los tres son igual de cortos'],
        '¡La distancia en «línea recta» entre dos puntos es la más corta!',
        { mode: 'mc', trap: 'Línea recta más corta entre dos puntos' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'La cuerda roja mide ' + a + ' cm y es «más corta» que la azul por ' + diff + ' cm. ¿Cuánto mide la cuerda azul en cm?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Si la cuerda roja es más corta, la azul es más larga: ' + a + ' + ' + diff + ' = ' + b + ' cm (¡al ver «más corta», no restes!).',
        { mode: 'fill', trap: 'Comparación inversa: sumar al ver «más corta»' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'El lápiz es más largo que la goma de borrar, y la regla es más larga que el lápiz. De estos tres útiles, ¿cuál es el 【más corto】?',
        'goma de borrar', ['Lápiz', 'regla', 'Igual de largos'],
        'Regla > lápiz > goma de borrar, por lo tanto la goma de borrar es la más corta.',
        { mode: 'mc', trap: 'Comparación transitiva inversa de tres objetos' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Problema) Un clip mide desde los 2 cm hasta los 6 cm, y una cera mide desde los 3 cm hasta los 9 cm. ¿Cuántos cm más larga es la cera que el clip?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'El clip mide 6 - 2 = 4 cm; la cera mide 9 - 3 = 6 cm; ¡la cera es 6 - 4 = 2 cm más larga!',
        { mode: 'word', trap: 'Restar por separado en reglas rotas y comparar' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Desafío) Después de doblar una cinta por la mitad en dos partes iguales, se mide con una regla y resulta ' + half + ' centímetros. ¿Cuántos centímetros medía originalmente esta cinta al desdoblarla?',
        full + ' centímetros', [half + ' centímetros', (half + 2) + ' centímetros', (half - 2) + ' centímetros'],
        'Doblada por la mitad, cada parte mide ' + half + ' centímetros; al desdoblarla, la longitud original = ' + half + ' + ' + half + ' = ' + full + ' centímetros!',
        { mode: 'word', trap: 'Cinta doblada: duplicar para hallar la longitud original' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '¿Por cuántas monedas de «1 décimo» se puede cambiar 1 moneda de «1 dólar»?',
        '10 números', ['2 monedas', '5 números', '100 monedas'],
        '1 dólar = 10 décimos, así que se puede cambiar por 10 monedas de 1 décimo.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '¿1 moneda de «1 dólar» se cambia exactamente por cuántas monedas de « ' + (is5 ? '5 décimos' : '2 décimos') + ' »?',
        is5 ? '2 monedas' : '5 números', is5 ? ['5 números', '10 números', '1 moneda'] : ['2 monedas', '10 números', '4 números'],
        is5 ? '5 décimos + 5 décimos = 10 décimos = 1 dólar (2 monedas).' : '5 monedas de 2 décimos = 10 décimos = 1 dólar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Entre las monedas en circulación en Hong Kong, ¿qué valor tiene un borde especial «ondulado (de doce lados)»?',
        '2 dólares', ['1 euro', '5 dólares', '10 euros'],
        '¡Las monedas de 2 dólares de Hong Kong (y las de 2 décimos) tienen borde ondulado para distinguirlas fácilmente!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, '¿Qué moneda de Hong Kong es una «moneda bimetálica» con aro exterior plateado y centro dorado, y tiene el mayor valor?',
        '10 euros', ['5 dólares', '2 dólares', '1 euro'],
        'La moneda de 10 dólares es la moneda bimetálica (oro y plata) de mayor valor de Hong Kong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '¿1 moneda de «10 dólares» se cambia por cuántas monedas de « ' + (is5 ? '5 dólares' : '2 dólares') + ' »?',
        is5 ? '2 monedas' : '5 números', is5 ? ['5 números', '10 números', '4 números'] : ['2 monedas', '10 números', '4 números'],
        is5 ? '5 + 5 = 10 dólares, se cambia por 2 monedas.' : '5 monedas de 2 dólares = 10 dólares, se cambia por 5 monedas.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'En la hucha hay ' + n5 + ' monedas de 5 dólares, ' + n2 + ' monedas de 2 dólares y ' + n1 + ' monedas de 1 dólar. ¿Cuántos dólares hay en total?',
        tot + ' €', [(n5 + n2 + n1) + ' €', (tot + 2) + ' €', (tot - 1) + ' €'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Sobre la mesa hay 1 moneda de 5 décimos, 1 moneda de 2 décimos y 1 moneda de 1 décimo. ¿Cuántos décimos hay en total?',
        totC + ' décimos', ['3 décimos', '10 décimos', '7 décimos'],
        '5 + 2 + 1 = 8 décimos.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Una goma de borrar cuesta ' + p + ' dólares. Mateo paga con 1 moneda de 10 dólares; ¿cuántos dólares deben devolverle?',
        change + ' €', [p + ' €', (change + 1) + ' €', (10 + p) + ' €'],
        '10 − ' + p + ' = ' + change + ' $.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Un panecillo cuesta ' + p1 + ' dólares y un cartón de leche cuesta ' + p2 + ' dólares. ¿Cuántos dólares debe pagar en total?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot + 1) + ' €', (tot - 1) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' $.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, '¿Cuál de los siguientes valores de moneda 【NO】 existe en Hong Kong?',
        '3 dólares', ['2 dólares', '5 décimos', '2 décimos'],
        'Las monedas de Hong Kong son de 1 décimo, 2 décimos, 5 décimos, 1 dólar, 2 dólares, 5 dólares y 10 dólares; no hay moneda de 3 dólares.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '¿Cuánto suman 1 moneda de ' + d + ' dólar(es) y 1 moneda de ' + c + ' décimo(s)?',
        d + ' dólar(es) y ' + c + ' décimos', [(d + c) + ' €', (d + c) + ' décimos', c + ' dólar(es) y ' + d + ' décimos'],
        'Los dólares y los décimos se leen y escriben por separado; en total son ' + d + ' dólar(es) y ' + c + ' décimo(s) (¡no sumes ' + d + ' + ' + c + ' directamente!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' monedas de «5 dólares», ¿a cuántos dólares equivalen en total?',
        (n * 5) + ' €', [(n + 5) + ' €', (n * 2) + ' €', (n * 10) + ' €'],
        n + ' veces 5 sumados = ' + (n * 5) + ' $.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Mateo tiene «5 monedas de 1 décimo» y Sofía tiene «1 moneda de 1 dólar». ¿Quién tiene más dinero y cuántos décimos más?',
        'Sofía tiene más, 5 décimos más', ['Mateo tiene más, porque tiene 5 monedas', 'Los dos tienen la misma cantidad', 'Sofía tiene más, 1 décimo más'],
        'Mateo tiene 5 décimos y Sofía tiene 1 dólar = 10 décimos; Sofía tiene 10 - 5 = 5 décimos más que Mateo (¡no cuentes solo el número de monedas!).',
        { mode: 'mc', trap: 'Confundir la cantidad de monedas con el valor total' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '¿Cuántos dólares y cuántos décimos suman en total 3 monedas de «5 décimos»?',
        '1 dólar y 5 décimos', ['15 dólares', '3 dólares y 5 décimos', '8 décimos'],
        '5 décimos + 5 décimos + 5 décimos = 15 décimos = ¡1 dólar y 5 décimos!',
        { mode: 'mc', trap: '15 décimos se convierten en 1 dólar y 5 décimos' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Un caramelo cuesta ' + c + ' décimos. Lucía pagó con 1 moneda de «1 dólar»; ¿cuántos décimos deben devolverle?',
        ch + ' décimos', [(c - 1) + ' décimos', '1 dólar ' + c + ' décimos', (10 + c) + ' décimos'],
        'Cambia 1 dólar por 10 décimos: 10 décimos - ' + c + ' décimos = ' + ch + ' décimos!',
        { mode: 'fill', trap: 'Para restar décimos a dólares, convierte primero 1 dólar en 10 décimos' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Un cuaderno de ejercicios cuesta ' + p + ' dólares. Lucas pagó con 【2 monedas de 5 dólares】; ¿cuántos dólares deben devolverle?',
        ch + ' €', [(p - 5) + ' €', (ch + 5) + ' €', p + ' €'],
        '2 monedas de 5 dólares = 10 dólares; el cambio es 10 - ' + p + ' = ' + ch + ' $.',
        { mode: 'fill', trap: 'Sumar primero el pago total de varias monedas' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Con monedas de Hong Kong, ¿cuál es el número 【mínimo】 de monedas necesario para formar exactamente «8 dólares»?',
        '3 monedas (1 de 5 dólares, 1 de 2 dólares y 1 de 1 dólar)', ['4 monedas (4 de 2 dólares)', '8 monedas (8 de 1 dólar)', '2 monedas (5 dólares y 3 dólares)'],
        'En Hong Kong no hay moneda de 3 dólares, así que el mínimo es 5 dólares + 2 dólares + 1 dólar = ¡3 monedas!',
        { mode: 'mc', trap: 'Mínimo número de monedas (sin moneda de 3 dólares)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Hugo tiene 15 dólares y quiere comprar un bolígrafo de ' + p1 + ' dólares y una caja de gomas de borrar de ' + p2 + ' dólares. ¿Le alcanza el dinero que lleva? ¿Cuántos dólares le faltan?',
        'No le alcanza, le faltan ' + need + ' €', ['Le alcanza, le sobran ' + need + ' €', 'No le alcanza, le faltan 3 dólares', 'Justo'],
        '9 + 8 = 17 dólares > 15 dólares; le faltan 17 - 15 = ' + need + ' $.',
        { mode: 'mc', trap: 'Comparar la suma de dos artículos con el dinero disponible' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Desafío) En el monedero hay 1 moneda de 5 dólares, 3 de 2 dólares y 4 de 1 dólar. Para pagar exactamente «7 dólares» sin cambio, ¿cuál de las siguientes formas 【NO es correcta】?',
        '1 de 5 dólares + 2 de 2 dólares',
        ['1 de 5 dólares + 1 de 2 dólares', '3 de 2 dólares + 1 de 1 dólar', '1 de 5 dólares + 2 de 1 dólar'],
        '1 de 5 dólares + 2 de 2 dólares = 9 dólares (¡no son 7 dólares!); ¡las otras tres suman exactamente 7 dólares!',
        { mode: 'mc', trap: 'Combinar distintas monedas para una cantidad exacta' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Problema) Cada brocheta de bolitas de pescado cuesta ' + p + ' dólares. Sofía compró 2 brochetas y pagó con 1 moneda de 10 dólares; ¿cuántos dólares deben devolverle?',
        change + ' €', ['6 dólares', '8 dólares', '4 dólares'],
        '2 brochetas cuestan 4 + 4 = 8 dólares; el cambio es 10 - 8 = ' + change + ' $.',
        { mode: 'word', trap: 'Comprar dos artículos iguales y calcular el cambio' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Mira el reloj de la imagen. ¿Qué hora es?',
        h + ' en punto', [h + ' y media', 'Las 12 en punto', (h === 11 ? 10 : h + 1) + ' en punto'],
        'La aguja larga (minutero) señala el 12 y la aguja corta (horaria) señala el ' + h + '; son las ' + h + ' en punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Mira el reloj de la imagen. ¿Qué hora es?',
        h + ' y media', [h + ' en punto', (h + 1) + ' y media', 'Las 6 en punto'],
        'La aguja larga señala el 6 y la aguja corta está justo en medio de ' + h + ' y ' + (h + 1) + ' ; son las ' + h + ' y media!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'En un reloj analógico tradicional, ¿cómo se llaman la aguja más «corta» y la aguja más «larga», respectivamente?',
        'La corta es la horaria y la larga es el minutero', ['La corta es el minutero y la larga es la horaria', 'Las dos se llaman horaria', 'La corta es el segundero y la larga es la horaria'],
        'Regla para recordar: «La corta y gruesa es la horaria; la larga y fina es el minutero».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Siempre que el reloj marca una hora «en punto», ¿qué número señala el minutero?',
        '12', ['6', '3', '9'],
        'A la hora en punto, el minutero siempre señala el 12, justo arriba.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Siempre que el reloj marca una hora «y media», ¿qué número señala el minutero?',
        '6', ['12', '3', '9'],
        'A la hora y media, el minutero ha dado justo media vuelta y señala el 6, justo abajo.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Mira la imagen: la aguja horaria y el minutero están completamente superpuestos y señalan juntos el «12». ¿Qué hora es?',
        'Las 12 en punto', ['Las 12 y media', 'Las 6 en punto', 'La 1 en punto'],
        'La horaria y el minutero señalan ambos el 12: ¡son las 12 en punto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Observa la imagen: el minutero señala el 12 y la aguja horaria señala el 6, formando una línea vertical. ¿Qué hora es?',
        'Las 6 en punto', ['Las 12 y media', 'Las 6 y media', 'Las 12 en punto'],
        'El minutero en el 12 indica la hora en punto y la aguja horaria señala el 6, así que son las 6 en punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Son las ' + h + ' en punto. ¿Qué hora será 1 hora después?',
        (h + 1) + ' en punto', [h + ' y media', (h + 2) + ' en punto', (h - 1) + ' en punto'],
        h + ' + 1 = ' + (h + 1) + ' en punto.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'La hora del cuento empieza a las ' + h + ' y media y termina 2 horas después. ¿A qué hora termina?',
        (h + 2) + ' y media', [(h + 2) + ' en punto', (h + 1) + ' y media', (h + 3) + ' y media'],
        'Al pasar 2 horas, el minutero no cambia y la aguja horaria avanza 2: las ' + (h + 2) + ' y media.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'La biblioteca abre desde las ' + h1 + ' en punto hasta las ' + h2 + ' en punto. ¿Cuántas horas está abierta en total?',
        dur + ' horas', [(dur + 1) + ' horas', (dur - 1) + ' horas', h2 + ' horas'],
        h2 + ' − ' + h1 + ' = ' + dur + ' horas.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Son las ' + h + ' en punto. Si pasa «media hora» más, ¿qué hora será?',
        h + ' y media', [(h + 1) + ' en punto', (h + 1) + ' y media', (h - 1) + ' y media'],
        h + ' en punto más media hora son las ' + h + ' y media.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'La imagen muestra la hora a la que Mateo llega puntual al colegio por la mañana. ¿Qué hora es?',
        'Las 8 en punto', ['Las 8 y media', 'Las 12 en punto', 'Las 9 en punto'],
        'El minutero señala el 12 y la aguja horaria el 8: son las 8 en punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Observa la imagen: la aguja corta está justo en medio de « ' + h + ' » y « ' + (h + 1) + ' » y la aguja larga señala el 6. ¿Qué hora es? (¡Cuidado con no leerlo como las ' + (h + 1) + ' y media!)',
        h + ' y media', [(h + 1) + ' y media', h + ' en punto', (h + 1) + ' en punto'],
        'La aguja horaria acaba de pasar el ' + h + ' y aún no ha llegado al ' + (h + 1) + ', así que se debe leer el número que acaba de pasar: las ' + h + ' y media!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Confundir la media hora con el número siguiente más grande' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Observa la imagen: la aguja corta está entre el «12» y el «1», y la aguja larga señala el 6. ¿Qué hora es? (¡Trampa muy frecuente!)',
        'Las 12 y media', ['La 1 y media', 'Las 6 en punto', 'Las 12 en punto'],
        'La aguja horaria acaba de pasar el 12 y aún no llega al 1, por eso son «las 12 y media» (¡no leas la 1 y media solo porque el 1 sea menor!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Confundir las 12 y media con la 1 y media' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Son las ' + h + ' y media. Si pasa «media hora» más, ¿qué hora será?',
        (h + 1) + ' en punto', [h + ' en punto', (h + 1) + ' y media', (h + 2) + ' en punto'],
        'Media hora + media hora = 1 hora; el minutero va del 6 al 12 y pasa a ser en punto: las ' + (h + 1) + ' en punto!',
        { mode: 'mc', trap: 'Sumar media hora a una hora y media avanza a la siguiente hora en punto' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Observa el reloj de la imagen: la aguja larga señala el 6 y la aguja corta está entre el 6 y el 7. ¿Qué hora es?',
        'Las 6 y media', ['Las 7 y media', 'Las 6 en punto', 'Las 12 y media'],
        'La aguja horaria acaba de pasar el 6 y el minutero señala el 6: son las 6 y media.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Confundir las 6 y media con las 6 en punto' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Ahora es «la 1 en punto». ¿Qué hora era [1 hora antes]?',
        'Las 12 en punto', ['Las 0 en punto', 'Las 2 en punto', 'Las 11 en punto'],
        'En el reloj, la marca anterior al 1 es el 12, ¡así que 1 hora antes eran las 12 en punto!',
        { mode: 'mc', trap: 'Retroceder 1 hora desde la 1 cruzando el 12' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' y ' + p[1] + ' salen al parque a la vez a las 2 en punto; ' + p[0] + ' llega a las 2 y media y ' + p[1] + ' llega a las 3 en punto. ¿Quién camina más rápido?',
        p[0] + ' es más rápido/a', [p[1] + ' es más rápido/a', 'Los dos igual de rápido', 'No se pueden comparar'],
        p[0] + ' solo tardó media hora en llegar y ' + p[1] + ' tardó 1 hora: llegar antes o tardar menos significa ir más rápido.',
        { mode: 'mc', trap: 'Llegar antes indica mayor rapidez' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Problema) Una fiesta de mediodía empieza a las «11 y media» y dura 2 horas. ¿A qué hora terminará la fiesta?',
        'La 1 y media', ['Las 13 en punto', 'Las 12 y media', 'Las 2 y media'],
        '11 y media → 12 y media (pasa 1 hora) → 1 y media (pasan 2 horas).',
        { mode: 'mc', trap: 'Ciclo del reloj al cruzar las 12' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Reto) El reloj de la imagen [va con media hora de retraso]. ¿Cuál debería ser la hora correcta ahora?',
        (h + 1) + ' en punto', [h + ' en punto', (h + 1) + ' y media', (h - 1) + ' y media'],
        'El reloj marca las ' + h + ' y media; como va con media hora de retraso, hay que adelantarlo media hora → las ' + (h + 1) + ' en punto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Si el reloj atrasa, hay que adelantarlo para hallar la hora correcta' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 11–15（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 11: MATH-P1-11-CALENDAR  時間（二）：星期與月曆閱讀
   - 12: MATH-P1-12-SOLIDS    立體圖形（角柱、圓柱、角錐、圓錐、球體）
   - 13: MATH-P1-13-SHAPES2D  平面圖形（圓、三角、四邊、五邊、六邊形）
   - 14: MATH-P1-14-LINES     直線與曲線
   - 15: MATH-P1-15-POSITION  基本方向與相對位置（上、下、左、右、之間）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['es'];
  B.P1 = B.P1 || {};

  var DOWS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  function pickOtherDows(idx, count) {
    var pool = [];
    for (var i = 0; i < 7; i++) if (i !== idx) pool.push(DOWS[i]);
    for (var j = pool.length - 1; j > 0; j--) {
      var k = H.ri(0, j), tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
    }
    return pool.slice(0, count);
  }

  // =========================================================================
  // 11. MATH-P1-11-CALENDAR：時間（二）：星期與月曆閱讀（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-11-CALENDAR'] = [
    function () { // T01 一星期有多少天
      return H.mkQ(1, '¿Cuántos días tiene una semana en total?',
        '7 días', ['5 días', '6 días', '10 días'],
        'Una semana va de domingo a sábado y tiene 7 días en total.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, '¿Cuántos meses tiene un año en total?',
        '12 meses', ['10 meses', '7 meses', '14 meses'],
        'Un año va de enero a diciembre y tiene 12 meses en total.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Hoy es ' + DOWS[d] + ', ¿qué día es mañana?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': el día siguiente es ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Hoy es ' + DOWS[d] + ', ¿qué día fue ayer?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': el día anterior es ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, '¿Qué día está entre ' + DOWS[before] + ' y ' + DOWS[after] + '?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'El orden es ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' (mes): ¿cuál es el ' + (askNext ? 'mes siguiente' : 'mes anterior') + '?',
        ans + ' (mes)', [w1 + ' (mes)', w2 + ' (mes)', m + ' (mes)'],
        m + ' (mes) ' + (askNext ? '→ después viene el ' : '→ antes está el ') + ans + ' (mes).', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' (mes) es un mes largo, ¿cuántos días tiene este mes?',
        '31 días', ['30 días', '28 días', '29 días'],
        'Enero, marzo, mayo, julio, agosto, octubre y diciembre son meses largos; cada uno tiene 31 días.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' (mes) es un mes corto, ¿cuántos días tiene este mes?',
        '30 días', ['31 días', '28 días', '29 días'],
        'Abril, junio, septiembre y noviembre son meses cortos; cada uno tiene 30 días.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Observa el calendario de abajo del mes ' + m + ' : en el mes ' + m + ' , ¿qué día de la semana es el día 1?',
        DOWS[sd], wr,
        'Busca la columna del número «1» en el calendario; arriba aparece ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' (mes)', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Observa el calendario de abajo del mes ' + m + ' : en el mes ' + m + ' , el día ' + day + ' ¿qué día de la semana es?',
        DOWS[ansDow], wr,
        'Busca la columna del día ' + day + ' ; arriba corresponde a ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' (mes)', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Observa el calendario de abajo del mes ' + m + ' , ¿qué día del mes es el primer ' + DOWS[targetDow] + ' de este mes?',
        firstDay + ' del mes', [(firstDay + 7) + ' del mes', (firstDay + 1) + ' del mes', (firstDay === 1 ? 2 : firstDay - 1) + ' del mes'],
        'Mira la columna del ' + DOWS[targetDow] + ': la fecha de más arriba es el día ' + firstDay + ' .',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' (mes)', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'La exposición del recreo dura 1 semana y ' + extra + ' días más. ¿Cuántos días dura en total?',
        tot + ' días', [(extra + 5) + ' días', (tot + 1) + ' días', (tot - 1) + ' días'],
        '1 semana = 7 días, 7 + ' + extra + ' = ' + tot + ' días.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Observa el calendario de abajo: el día ' + m + ' , el día ' + d1 + ' es ' + DOWS[dow] + '; el próximo ' + DOWS[dow] + ' es del mes ' + m + ' , ¿qué día?',
        d2 + ' del mes', [(d1 + 6) + ' del mes', (d1 + 8) + ' del mes', (d1 + 10) + ' del mes'],
        'Cada semana que pasa se suman 7 días: ' + d1 + ' + 7 = ' + d2 + ' (¡no sumes 6 ni 10 por error!).',
        { mode: 'fill', trap: 'Sumar por error 6 o 10 días para la semana siguiente', svg: H.SVG1.miniCal(m + ' (mes)', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Ayer] fue ' + DOWS[yest] + '. ¿Qué día de la semana es [mañana]?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Ayer fue ' + DOWS[yest] + ' → hoy es ' + DOWS[today] + ' → mañana es ' + DOWS[tom] + ' (¡no sumes solo 1 día para responder hoy!).',
        { mode: 'mc', trap: 'De ayer a mañana, olvidar pasar por hoy' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Mañana] es ' + DOWS[tom] + '. ¿Qué día de la semana fue [ayer]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Mañana es ' + DOWS[tom] + ' → hoy es ' + DOWS[today] + ' → ayer fue ' + DOWS[yest] + ' (¡hay que contar 2 días hacia atrás!).',
        { mode: 'mc', trap: 'De mañana a ayer, contar solo 1 día hacia atrás' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'En un año bisiesto' : 'En un año común') + ', ¿cuántos días tiene febrero?',
        (isLeap ? '29 días' : '28 días'), [(isLeap ? '28 días' : '29 días'), '30 días', '31 días'],
        'Febrero es el mes más corto: tiene 28 días en un año normal y 29 días en un año bisiesto (¡nunca 30 días!).',
        { mode: 'mc', trap: 'Creer que febrero tiene 30 días o confundir año normal y bisiesto' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Si empieza el ' + DOWS[sd] + ' (incluyendo el ' + DOWS[sd] + ') y va a nadar ' + dur + ' días seguidos, ¿qué día de la semana es el último día?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Si empieza el ' + DOWS[sd] + ' como el día 1 y contando ' + dur + ' días, el último día es ' + DOWS[endDow] + ' (¡cuidado, no hay que sumar directamente ' + dur + '!)。',
        { mode: 'mc', trap: 'No incluir el primer día al contar días consecutivos' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, '¿Cuál es el mes siguiente a diciembre?',
          'Enero', ['Mes 13', 'Noviembre', 'Febrero'],
          'Un año solo tiene 12 meses; después de diciembre empieza enero del año nuevo (¡no existe el mes 13!).',
          { mode: 'mc', trap: 'Responder «mes 13» después de diciembre' });
      }
      return H.mkQ(2, '¿Cuál es el mes anterior a enero?',
        'Diciembre', ['Mes 0', 'Febrero', 'Noviembre'],
        'Antes de enero está diciembre del año anterior (¡no existe el mes 0!).',
        { mode: 'mc', trap: 'Responder «mes 0» antes de enero' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 números' : '4 números';
      return H.mkQ(3, m + ' tiene 31 días y el día 1 es ' + DOWS[sd] + ' (ver imagen de abajo). En todo el mes ' + m + ' , ¿cuántos ' + DOWS[target] + '?',
        ans, [askFive ? '4 números' : '5 números', '3', '6 números'],
        'Sumando 7 días desde el día 1: los días 1, 8, 15, 22 y 29 son ' + DOWS[sd] + ' (5 en total), mientras que los ' + DOWS[(sd + 4) % 7] + ' caen en los días 5, 12, 19 y 26 (4 en total).',
        { mode: 'mc', trap: 'Deducción avanzada de calendario mensual (los días 29/30/31 añaden un 5.º día)', svg: H.SVG1.miniCal(m + ' (mes)', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, 'Pasado mañana es ' + DOWS[d] + '. A partir de hoy, dentro de ' + k + ' días, ¿qué día de la semana será?',
        DOWS[ans], wr,
        'Pasado mañana es ' + DOWS[d] + ' → retrocedemos 2 días para obtener que hoy es ' + DOWS[today] + ', y sumamos ' + k + ' días y es ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Contar directamente desde pasado mañana sin hallar primero «hoy»' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, '¿Qué cuerpo geométrico es el de la imagen?',
        'Prisma', ['Cilindro', 'Pirámide', 'Esfera'],
        'Tiene dos bases iguales arriba y abajo y caras laterales planas con forma de cuadrilátero; es un prisma.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, '¿Qué cuerpo geométrico es el de la imagen?',
        'Cilindro', ['Prisma', 'Cono', 'Esfera'],
        'Tiene dos bases circulares del mismo tamaño arriba y abajo y una superficie curva en el medio; es un cilindro.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, '¿Qué cuerpo geométrico es el de la imagen?',
        'Pirámide', ['Prisma', 'Cono', 'Cilindro'],
        'Tiene una punta (vértice) y todas sus caras son planas (las caras laterales son triángulos); es una pirámide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, '¿Qué cuerpo geométrico es el de la imagen?',
        'Cono', ['Pirámide', 'Cilindro', 'Esfera'],
        'Tiene una punta (vértice), una base circular y una superficie lateral curva; es un cono.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, '¿Qué cuerpo geométrico es el de la imagen?',
        'Esfera', ['Cilindro', 'Cono', 'Prisma'],
        'Toda su superficie es curva y lisa, sin caras planas ni puntas; es una esfera.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Pelota de baloncesto', 'Pelota de ping-pong', 'balón de fútbol', 'Canica de vidrio']);
      return H.mkQ(1, '"' + obj + ' » se parece más a qué cuerpo geométrico?',
        'Esfera', ['Cilindro', 'Cono', 'Prisma'],
        obj + ' tiene una forma totalmente redonda: es una esfera.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Lata de refresco', 'Rollo de papel higiénico', 'Bote cilíndrico de patatas fritas', 'Pila cilíndrica']);
      return H.mkQ(1, '"' + obj + ' » se parece más a qué cuerpo geométrico?',
        'Cilindro', ['Prisma', 'Cono', 'Esfera'],
        obj + ' tiene dos bases circulares planas arriba y abajo y una superficie curva en el medio: es un cilindro.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Caja de pañuelos', 'Caja de zapatos', 'Cubo de Rubik', 'Ladrillo rectangular']);
      return H.mkQ(1, '"' + obj + ' » se parece más a qué cuerpo geométrico?',
        'Prisma', ['Cilindro', 'Pirámide', 'Cono'],
        obj + ' tiene todas sus caras planas y dos bases iguales arriba y abajo: es un prisma.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Cucurucho de helado', 'Gorro de cumpleaños en punta', 'Cono de tráfico de la carretera', 'Gorro puntiagudo de Navidad']);
      return H.mkQ(1, '"' + obj + ' » se parece más a qué cuerpo geométrico?',
        'Cono', ['Pirámide', 'Cilindro', 'Esfera'],
        obj + ' tiene una base circular y termina en punta arriba: es un cono.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Al empujarlo suavemente sobre una mesa plana, ¿qué cuerpo geométrico rueda más fácilmente en cualquier dirección?',
        'Esfera', ['Prisma', 'Pirámide', 'Cubo'],
        'La esfera tiene toda su superficie curva y ninguna cara plana, por lo que rueda fácilmente en todas direcciones.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisma' : 'Pirámide';
      return H.mkQ(1, '¿Cuál de los siguientes cuerpos geométricos tiene todas sus caras planas, sin ninguna superficie curva?',
        ans, ['Cilindro', 'Cono', 'Esfera'],
        ans + ' tiene todas sus caras planas; el cilindro, el cono y la esfera tienen superficies curvas.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, '¿Cuántas caras planas tiene un cilindro?',
        '2 monedas', ['1 moneda', '0', '3'],
        'Un cilindro solo tiene 2 caras circulares planas (arriba y abajo) y 1 superficie curva en el medio.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Sobre el «cilindro» de la imagen de abajo, ¿cuál de las siguientes afirmaciones es correcta?',
        'Si se apoya sobre una cara plana se puede apilar con firmeza, y si se tumba sobre la superficie curva puede rodar',
        ['No puede rodar en absoluto, solo se puede apilar', 'Solo puede rodar, nunca puede mantenerse firme de pie', 'Tiene una punta afilada arriba'],
        'El cilindro tiene 2 caras planas y 1 superficie curva: de pie se puede apilar y tumbado puede rodar.',
        { mode: 'mc', trap: 'Creer que el cilindro solo puede rodar o solo se puede apilar', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Tanto la pirámide como el cono tienen una punta, pero ¿cuál de los dos no tiene ninguna superficie curva?',
        'Pirámide', ['Cono', 'Ninguno de los dos tiene superficie curva', 'Ambos tienen superficie curva'],
        'Las caras laterales y la base de la pirámide son todas planas; ¡la cara lateral del cono es curva!',
        { mode: 'mc', trap: 'Confundir si la pirámide y el cono tienen superficie curva', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Cono', 'cone', 'Si sujetamos un cucurucho de helado (cono) boca abajo con la punta hacia abajo'],
        ['Cilindro', 'cylinder', 'Si tumbamos una lata de refresco (cilindro) horizontalmente sobre la mesa'],
        ['Prisma', 'prism', 'Si ponemos una caja de pañuelos (prisma) de pie en vertical']
      ]);
      var others = ['Prisma', 'Cilindro', 'Cono', 'Esfera'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', ¿a qué tipo de cuerpo geométrico pertenece ahora?',
        pair[0], others,
        'Cambiar la orientación no cambia la forma del cuerpo geométrico; sigue siendo un ' + pair[0] + '!',
        { mode: 'mc', trap: 'Creer que al cambiar la orientación cambia el tipo de cuerpo geométrico', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, '¿Cuántas caras planas tiene una esfera?',
        '0', ['1 moneda', '2 monedas', '4 números'],
        'Toda la superficie de la esfera es curva y no tiene ninguna cara plana, ¡así que tiene 0 caras planas!',
        { mode: 'mc', trap: 'Confundir la superficie curva de la esfera con 1 cara plana' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Un niño quiere construir una torre con bloques. ¿Cuál de los siguientes cuerpos geométricos es el menos adecuado para poner en la base y sostener los demás encima?',
        'Esfera', ['Cubo (prisma)', 'Prisma rectangular (prisma)', 'Cilindro de pie'],
        'La esfera no tiene caras planas; si se pone en la base saldrá rodando y no podrá sostener los bloques de encima.',
        { mode: 'mc', trap: 'No tener en cuenta que la superficie de apoyo debe ser plana' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '¿Qué tienen en común el «cilindro» y el «cono»?',
        'Ambos tienen una base circular y una superficie curva',
        ['Ambos tienen una punta', 'Ambos tienen 2 caras planas', 'Ambos están formados solo por caras planas'],
        'Tanto el cilindro como el cono tienen superficie curva y base circular plana (el cilindro tiene 2 bases circulares y ninguna punta; el cono tiene 1 base circular y 1 punta).',
        { mode: 'mc', trap: 'Confundir las características comunes de cilindros y conos' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' usó ' + nPrism + ' prismas, ' + nPyr + ' pirámides, ' + nCyl + ' cilindros, ' + nCone + ' conos y ' + nSph + ' esferas para construir un castillo. ¿Cuántos cuerpos geométricos tienen superficie curva en total?',
        curved + ' manzanas', [tot + ' manzanas', (nCyl + nSph) + ' manzanas', (nPrism + nPyr) + ' manzanas'],
        'Los que tienen superficie curva son cilindros, conos y esferas: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' en total (los prismas y las pirámides solo tienen caras planas, ¡no se cuentan!).',
        { mode: 'fill', trap: 'Clasificación avanzada: olvidar los conos o contar prismas y pirámides' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Tiene 1 punta, una base circular plana y un lateral curvo', ans: 'Cono', wr: ['Pirámide', 'Cilindro', 'Esfera'] },
        { clue: 'No tiene punta, tiene 2 caras circulares planas del mismo tamaño y rueda al tumbarlo', ans: 'Cilindro', wr: ['Cono', 'Prisma', 'Esfera'] },
        { clue: 'Tiene 1 punta, al tocarlo todas sus caras son planas y no tiene ninguna superficie curva', ans: 'Pirámide', wr: ['Cono', 'Prisma', 'Cilindro'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Hay un cuerpo geométrico dentro de la caja misteriosa. Mateo mete la mano, lo toca y dice: « ' + r.clue + ' ». ¿Qué cuerpo geométrico es?',
        r.ans, r.wr,
        'Según la pista « ' + r.clue + ' », se puede deducir que sin duda es ' + r.ans + '!',
        { mode: 'mc', trap: 'Deducción avanzada combinando características' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, '¿Qué figura plana es la de la imagen?',
        'Triángulo', ['Cuadrilátero', 'Pentágono', 'Círculo'],
        'La figura está formada por 3 líneas rectas y tiene 3 ángulos; es un triángulo.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, '¿Qué figura plana es la de la imagen?',
        'Cuadrilátero', ['Triángulo', 'Pentágono', 'Hexágono'],
        'La figura está formada por 4 líneas rectas; es un cuadrilátero.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Cuenta la cantidad de lados rectos: ¿qué figura plana es la de la imagen?',
        'Pentágono', ['Cuadrilátero', 'Hexágono', 'Triángulo'],
        'Al contar, tiene 5 lados rectos, así que es un pentágono.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Cuenta la cantidad de lados rectos: ¿qué figura plana es la de la imagen?',
        'Hexágono', ['Pentágono', 'Cuadrilátero', 'Triángulo'],
        'Al contar, tiene 6 lados rectos, así que es un hexágono.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, '¿Qué figura plana es la de la imagen?',
        'Círculo', ['Esfera', 'Triángulo', 'Cuadrilátero'],
        'Es un círculo plano (atención: la esfera es un cuerpo en 3D, y la figura plana se llama círculo).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Triángulo', 3], ['Cuadrilátero', 4], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' lados'; });
      return H.mkQ(1, 'Un ' + p[0] + ', ¿cuántos lados rectos tiene?',
        p[1] + ' lados', wr,
        p[0] + ' está formado por ' + p[1] + ' lados rectos.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Triángulo', 3], ['Cuadrilátero', 4], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = ['Triángulo', 'Cuadrilátero', 'Pentágono', 'Hexágono'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Una figura plana cerrada está formada exactamente por ' + p[1] + ' líneas rectas; ¿qué figura es?',
        p[0], wr,
        'está formado por ' + p[1] + ' líneas rectas forman una figura cerrada que es un ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, '¿Cuántos lados rectos tiene un círculo?',
        '0 lados', ['1 lado', '2 lados', '4 lados'],
        'Un círculo está formado por 1 sola curva cerrada y no tiene lados rectos (0 lados).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['la superficie de una tarjeta de transporte', 'Cuadrilátero', ['Triángulo', 'Círculo', 'Pentágono']],
        ['la superficie de una moneda de 1 dólar', 'Círculo', ['Cuadrilátero', 'Triángulo', 'Hexágono']],
        ['la superficie de una escuadra', 'Triángulo', ['Cuadrilátero', 'Círculo', 'Pentágono']],
        ['cada celda de un panal de abejas', 'Hexágono', ['Cuadrilátero', 'Triángulo', 'Círculo']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' », ¿qué forma tiene?',
        it[1], it[2],
        it[0] + ' tiene forma de ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Triángulo', 4: 'Cuadrilátero', 5: 'Pentágono', 6: 'Hexágono' };
      var wr = ['Triángulo', 'Cuadrilátero', 'Pentágono', 'Hexágono'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Con ' + n + ' pajitas rectas unidas por sus extremos para formar una figura cerrada, ¿qué figura se forma?',
        map[n], wr,
        n + ' pajitas rectas son ' + n + ' lados rectos y pueden formar un ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Triángulo', 3], ['Pentágono', 5], ['Hexágono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' huevos'; });
      return H.mkQ(1, 'Si en un geoplano formas con una goma elástica un ' + p[0] + ', ¿cuántos ángulos tiene en total?',
        p[1] + ' huevos', wr,
        p[0] + ' Hay ' + p[1] + ' lados y ' + p[1] + ' ángulos.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Pentágono', 'Hexágono', 'Triángulo', 'Círculo']);
      return H.mkQ(1, '¿Cuál de las siguientes es una «figura plana» (no un cuerpo geométrico)?',
        ans, ['Esfera', 'Cilindro', 'Pirámide'],
        ans + ' es una figura plana; la esfera, el cilindro y la pirámide son cuerpos geométricos.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cilindro', 'cylinder', 'Círculo', ['Triángulo', 'Cuadrilátero', 'Pentágono']],
        ['Cono', 'cone', 'Círculo', ['Triángulo', 'Cuadrilátero', 'Hexágono']],
        ['Prisma rectangular (ortoedro)', 'prism', 'Cuadrilátero', ['Círculo', 'Triángulo', 'Pentágono']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Si untas con tinta la base plana de un « ' + c[0] + ' » y la estampas sobre un papel blanco, ¿qué figura plana se estampará?',
        c[2], c[3],
        c[0] + ' tiene una base con forma de ' + c[2] + ', por lo que la figura estampada es ' + c[2] + '!',
        { mode: 'mc', trap: 'Confundir el nombre del cuerpo geométrico con la forma plana de su base', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Si giramos un cuadrado en diagonal (con una punta hacia arriba), ¿sigue siendo un cuadrilátero?',
        'Sí, sigue siendo un cuadrado (y también un cuadrilátero)',
        ['No, se ha convertido en un triángulo', 'No, se ha convertido en un pentágono', 'No, se ha convertido en un círculo'],
        '¡Girar una figura no cambia su forma ni el número de lados: sigue siendo un cuadrado y un cuadrilátero!',
        { mode: 'mc', trap: 'Creer erróneamente que un cuadrado girado deja de ser un cuadrado o un cuadrilátero' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Lucía dibujó 4 líneas rectas, pero dos de ellas no se unen (queda una abertura). ¿Es esta figura un cuadrilátero?',
        'No, porque no está cerrada',
        ['Sí, porque tiene 4 líneas rectas', 'Sí, porque tiene lados rectos', 'Sí, es un pentágono'],
        '¡Un polígono debe estar formado por líneas rectas unidas por sus extremos y completamente cerradas; si tiene una abertura, no es un cuadrilátero!',
        { mode: 'mc', trap: 'Pasar por alto que un polígono debe ser una figura cerrada' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Un trozo de pizza está formado por «2 líneas rectas y 1 línea curva» (un sector circular). ¿Es un triángulo?',
        'No, porque todos los lados de un triángulo deben ser líneas rectas',
        ['Sí, porque tiene exactamente 3 lados', 'Sí, es un cuadrilátero', 'Sí, porque tiene esquinas puntiagudas'],
        '¡Los 3 lados de un triángulo deben ser todos líneas rectas; si tiene alguna curva, no es un triángulo!',
        { mode: 'mc', trap: 'Pasar por alto que todos los lados de un polígono deben ser líneas rectas' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Si juntamos 2 cuadrados del mismo tamaño lado con lado, ¿qué figura forma el contorno?',
        'Un rectángulo (cuadrilátero)', ['Un octógono', 'Hexágono', 'Triángulo'],
        '¡Al juntar dos cuadrados, el contorno sigue teniendo solo 4 lados rectos: es un rectángulo (cuadrilátero), nunca un octógono!',
        { mode: 'mc', trap: 'Sumar erróneamente el número de lados y responder octógono' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Según la clasificación matemática de Primaria, ¿cuál de las siguientes afirmaciones es correcta?',
        'Tanto el cuadrado como el rectángulo son cuadriláteros',
        ['Solo el rectángulo es un cuadrilátero; el cuadrado no', 'Solo el cuadrado es un cuadrilátero; el rectángulo no', 'El cuadrado, el rectángulo y el círculo son cuadriláteros'],
        '¡Toda figura plana cerrada formada por 4 líneas rectas es un cuadrilátero, así que tanto el cuadrado como el rectángulo son cuadriláteros!',
        { mode: 'mc', trap: 'Pasar por alto que tanto el cuadrado como el rectángulo son cuadriláteros' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Una cartulina rectangular tiene 4 esquinas. Si cortamos en línea recta una de sus esquinas, ¿en qué figura se convierte el resto de la cartulina?',
        'Pentágono', ['Triángulo', 'Cuadrilátero', 'Hexágono'],
        '¡Al cortar una esquina aparece 1 nuevo lado inclinado, pasando de 4 lados a 5 lados, así que es un pentágono!',
        { mode: 'mc', trap: 'Visión espacial avanzada: creer erróneamente que al cortar 1 esquina quedan 3 y se forma un triángulo' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Se dibujan 2 cuadrados pequeños iguales unidos lado con lado (uno a la izquierda y otro a la derecha). ¿Cuántos cuadriláteros se pueden contar en total en la figura?',
          '3', ['2 monedas', '4 números', '1 moneda'],
          '¡1 cuadrado pequeño a la izquierda + 1 cuadrado pequeño a la derecha + 1 rectángulo grande formado por ambos = 3 cuadriláteros en total!',
          { mode: 'fill', trap: 'Conteo compuesto avanzado: olvidar contar el cuadrilátero grande exterior' });
      }
      return H.mkQ(3, 'En un triángulo grande se traza una línea recta desde el vértice superior hasta la base, dividiéndolo en 2 triángulos pequeños (izquierdo y derecho). ¿Cuántos triángulos se pueden contar en total en la figura?',
        '3', ['2 monedas', '4 números', '1 moneda'],
        '¡1 triángulo pequeño a la izquierda + 1 triángulo pequeño a la derecha + 1 triángulo grande completo = 3 triángulos en total!',
        { mode: 'fill', trap: 'Conteo compuesto avanzado: olvidar contar el triángulo grande exterior' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, '¿Qué tipo de línea se muestra en la figura?',
        'Línea recta', ['Línea curva', 'Círculo', 'Pirámide'],
        'Esta línea es completamente recta y no se dobla; es una línea recta.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, '¿Qué tipo de línea se muestra en la figura?',
        'Línea curva', ['Línea recta', 'Cuadrado', 'Triángulo'],
        'Esta línea es curvada y no es recta; es una línea curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Observa el contorno del semicírculo de abajo. ¿Por qué tipo de líneas está formado?',
        'Tiene líneas rectas y curvas', ['Solo tiene líneas rectas', 'Solo tiene líneas curvas', 'No tiene líneas'],
        'La parte inferior del semicírculo es una línea recta y el arco superior es una línea curva, así que tiene tanto línea recta como curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Para dibujar una línea bien recta en el cuaderno, ¿qué material escolar debemos usar?',
        'Regla', ['Moneda redonda', 'Goma de borrar', 'Sacapuntas'],
        'Con el borde recto de la regla se puede trazar una línea bien recta.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['El borde recto de un libro', 'El borde recto de la pizarra', 'Un cordón de zapato bien estirado', 'El borde del marco de una puerta']);
      return H.mkQ(1, '¿Cuál de los siguientes ejemplos de la vida diaria se parece más a una línea recta?',
        straightObj, ['Un arcoíris en el cielo', 'Un aro (hula-hoop) redondo', 'El contorno curvado de un plátano'],
        straightObj + ' es recto y no se dobla; es un ejemplo de línea recta.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Un arcoíris en el cielo', 'Un aro (hula-hoop) redondo', 'Una cinta ondulada', 'El borde de un plátano']);
      return H.mkQ(1, '¿Cuál de los siguientes ejemplos de la vida diaria se parece más a una línea curva?',
        curveObj, ['El borde de una regla', 'El borde del libro de matemáticas', 'Una goma elástica bien estirada'],
        curveObj + ' es curvado y corresponde a una línea curva.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '¿Por qué tipo de línea está formado el contorno de un «círculo»?',
        'Solo tiene líneas curvas', ['Solo tiene líneas rectas', 'Tiene líneas rectas y curvas', 'Solo tiene 4 líneas rectas'],
        'Un círculo está formado por 1 línea curva cerrada y suave, sin líneas rectas.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Triángulo', 'Cuadrado', 'Rectángulo', 'Pentágono']);
      return H.mkQ(1, '"' + shape + ' », ¿por qué tipo de líneas está formado su contorno?',
        'Solo tiene líneas rectas', ['Solo tiene líneas curvas', 'Tiene líneas rectas y curvas', 'No tiene líneas rectas'],
        shape + ' tiene todos sus lados formados por líneas rectas.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, '¿De qué tipo de líneas está formada la letra mayúscula impresa « ' + ch + ' »?',
        'Solo tiene líneas rectas', ['Solo tiene líneas curvas', 'Tiene líneas rectas y curvas', 'Solo círculos'],
        'La letra ' + ch + ' está formada únicamente por trazos rectos.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, '¿De qué tipo de líneas está formada la letra mayúscula impresa « ' + ch + ' »?',
        'Solo tiene líneas curvas', ['Solo tiene líneas rectas', 'Tiene líneas rectas y curvas', 'Solo tiene 2 líneas rectas'],
        'La letra ' + ch + ' es toda curvada y solo tiene líneas curvas.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, '¿De qué tipo de líneas está formado el número estándar « ' + num + ' »?',
        isCur ? 'Solo tiene líneas curvas' : 'Solo tiene líneas rectas',
        [isCur ? 'Solo tiene líneas rectas' : 'Solo tiene líneas curvas', 'Tiene líneas rectas y curvas', 'No tiene ninguna línea'],
        'El número ' + num + (isCur ? ' está formado solo por líneas curvas.' : ' está formado solo por líneas rectas.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Para ir de casa al colegio hay dos caminos: el camino A es una línea recta y el camino B es una línea curva con muchas vueltas. ¿Cuál de los dos caminos es más corto?',
        'El camino A (el camino recto es más corto)', ['El camino B (el camino curvo es más corto)', 'Los dos caminos miden lo mismo', 'No se pueden comparar'],
        '¡La distancia más corta entre dos puntos es la línea recta!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'La línea de la figura está inclinada (no es ni horizontal ni vertical). ¿Qué tipo de línea es?',
        'Línea recta', ['Línea curva', 'Mitad recta y mitad curva', 'Arco circular'],
        '¡Mientras la línea sea recta y no se doble, esté horizontal, vertical o inclinada, sigue siendo una línea recta!',
        { mode: 'mc', trap: 'Creer erróneamente que una línea inclinada no es una línea recta', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, '¿De qué tipo de líneas está formada la letra mayúscula impresa « ' + ch + ' »?',
        'Tiene líneas rectas y curvas', ['Solo tiene líneas curvas', 'Solo tiene líneas rectas', 'Solo tiene 1 línea recta'],
        'La letra ' + ch + ' tiene una línea recta a la izquierda y una línea curva a la derecha, ¡tiene ambas!',
        { mode: 'mc', trap: 'No fijarse en la parte recta y responder erróneamente que solo tiene curvas' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Sofía usó una regla para dibujar una línea quebrada en forma de «Z», como un rayo. ¿Contiene líneas curvas esta figura?',
        'No, todas son líneas rectas', ['Sí, porque tiene giros', 'Todas son líneas curvas', 'Tiene 2 líneas curvas y 1 línea recta'],
        '¡Una línea quebrada con esquinas puntiagudas está formada por varias líneas rectas unidas y no tiene ninguna línea curva!',
        { mode: 'mc', trap: 'Confundir una línea quebrada con esquinas con una línea curva' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Un trozo de lana ondulado está sobre la mesa (línea curva). Si tiramos fuerte de sus dos extremos hasta tensarlo, ¿en qué tipo de línea se convierte?',
        'Línea recta', ['Sigue siendo una línea curva', 'Círculo', 'Tiene líneas rectas y curvas'],
        '¡Al tensar un hilo blando hasta dejarlo recto, pasa de ser una línea curva a una línea recta!',
        { mode: 'mc', trap: 'No notar que el tipo de línea cambia al estirar el objeto' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Observa el semicírculo de abajo. ¿Cuántas líneas rectas y cuántas líneas curvas tiene en total su contorno?',
        '1 línea recta y 1 línea curva', ['0 líneas rectas y 1 línea curva', '2 líneas rectas y 1 línea curva', '1 línea recta y 2 líneas curvas'],
        '¡La base del semicírculo es 1 línea recta y el arco superior es 1 línea curva!',
        { mode: 'mc', trap: 'Faltó contar la línea recta de la base del semicírculo', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'La pista del colegio tiene dos rectas largas y dos curvas en los extremos. ¿Por qué líneas está formado el contorno de la pista?',
        '2 líneas rectas y 2 líneas curvas', ['Solo 1 línea curva', '4 líneas rectas', '1 línea recta y 1 línea curva'],
        '¡Los lados de la pista son 2 líneas rectas y los extremos son 2 líneas curvas; juntos tienen tanto líneas rectas como curvas!',
        { mode: 'mc', trap: 'Confundió toda la pista con un círculo que solo tiene líneas curvas' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['D', '工', '王', '土']);
      return H.mkQ(3, '¿Cuál de los siguientes caracteres chinos impresos está formado únicamente por líneas rectas, sin ningún trazo curvo?',
        '"' + straightChar + '"', ['"九"', '"心"', '"乙"'],
        '"' + straightChar + '" solo está formado por trazos rectos horizontales y verticales; en cambio, "九", "心" y "乙" tienen trazos curvos.',
        { mode: 'mc', trap: 'Observación geométrica avanzada de caracteres' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'El contorno de una ventana está formado por "1 rectángulo abajo" y "1 semicírculo arriba" unidos en forma de arco (sin línea dibujada en la unión). ¿Cuántas líneas rectas y cuántas líneas curvas tiene en total el contorno de este arco?',
        '3 líneas rectas y 1 línea curva', ['4 líneas rectas y 1 línea curva', '2 líneas rectas y 2 líneas curvas', '3 líneas rectas y 2 líneas curvas'],
        '¡El contorno del arco solo tiene 3 líneas rectas (izquierda, derecha y base; el lado superior del rectángulo queda dentro y no forma parte del contorno), más 1 línea curva semicircular arriba!',
        { mode: 'mc', trap: 'Contorno compuesto avanzado: contó por error el lado oculto interior como una 4.ª línea recta' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['manzana', 'plátano', 'naranja', 'pera', 'uva'],
    ['gatito', 'perrito', 'conejito', 'osito', 'patito'],
    ['Lápiz', 'Goma de borrar', 'Regla', 'tijeras', 'mochila'],
    ['autobús', 'taxi', 'tranvía', 'minibús', 'bicicleta']
  ];
  function pickRow() {
    var base = H.pick(ROW_SETS).slice();
    for (var i = base.length - 1; i > 0; i--) {
      var j = H.ri(0, i), t = base[i]; base[i] = base[j]; base[j] = t;
    }
    return base;
  }
  function otherItems(arr, ansIdx) {
    var out = [];
    for (var i = 0; i < arr.length; i++) if (i !== ansIdx) out.push(arr[i]);
    return out.slice(0, 3);
  }

  B.P1['MATH-P1-15-POSITION'] = [
    function () { // T01 [SVG] 最左邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observa la imagen de abajo. ¿Cuál está más a la izquierda?',
        items[0], [items[4], items[1], items[2]],
        'La casilla más cercana a la flecha "← Izquierda" es "' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observa la imagen de abajo. ¿Cuál está más a la derecha?',
        items[4], [items[0], items[3], items[2]],
        'La casilla más cercana a la flecha "Derecha →" es "' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Observa la imagen de abajo. Respecto a "' + items[k] + '", ¿cuál está justo a su izquierda?',
        items[k - 1], wr,
        'De los cuatro números « ' + items[k] + '", una casilla a la izquierda es "' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Observa la imagen de abajo. Respecto a "' + items[k] + '", ¿cuál está justo a su derecha?',
        items[k + 1], wr,
        'De los cuatro números « ' + items[k] + '", una casilla a la derecha es "' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Observa la imagen de abajo. ¿Cuál está entre "' + items[k - 1] + ' » y « ' + items[k + 1] + '"?',
        items[k], wr,
        'Entre "' + items[k - 1] + ' » y « ' + items[k + 1] + '" está "' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Observa la imagen de abajo. ¿Cuál está justo en el medio de los 5 objetos?',
        items[2], [items[1], items[3], items[0]],
        'Justo en el medio de los 5 objetos está el 3.º, es decir, "' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Observa la imagen de abajo. Contando desde la izquierda, ¿cuál ocupa la posición ' + n + ' ?',
        items[n - 1], wr,
        'Contando en orden de izquierda a derecha hasta la posición ' + n + ' , está "' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Observa la imagen de abajo. Contando desde la derecha, ¿cuál ocupa la posición ' + n + ' ?',
        items[idx], wr,
        'Contando desde la derecha hacia la izquierda hasta la posición ' + n + ' , está "' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['libro de cuentos', 'libro de matemáticas', 'libro ilustrado'], ['muñeco', 'bloques de construcción', 'balón de fútbol']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'La estantería de juguetes tiene tres baldas: "' + books[0] + '" está encima de "' + books[1] + '" y debajo de "' + books[2] + '" está encima de "' + books[1] + '". ¿Qué hay ' + (askTop ? 'arriba del todo' : 'abajo del todo') + '?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'A la misma altura'],
        'El orden de arriba a abajo es: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Haciendo cola para comprar el billete, ' + ps[0] + ' está delante de ' + ps[1] + ' y detrás de ' + ps[2] + ' está delante de ' + ps[1] + '. ¿Quién está ' + (askFront ? 'en primer lugar' : 'en último lugar') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'No se puede saber'],
        'El orden de delante a atrás es: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' manzanas'; });
      return H.mkQ(1, 'Observa la imagen de abajo. Respecto a "' + items[k] + '", ¿cuántos objetos hay en total a su izquierda?',
        k + ' manzanas', wr,
        'Respecto a "' + items[k] + '", cuenta todas las casillas a su izquierda (sin incluirla), y hay en total ' + k + ' manzanas.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' manzanas'; });
      return H.mkQ(1, 'Observa la imagen de abajo. Respecto a "' + items[k] + '", ¿cuántos objetos hay en total a su derecha?',
        ans + ' manzanas', wr,
        'Respecto a "' + items[k] + '", cuenta todas las casillas a su derecha (sin incluirla), y hay en total ' + ans + ' manzanas.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Fíjate bien en la dirección: observa la imagen de abajo. Contando desde la derecha, ¿cuál ocupa la posición ' + n + ' ?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Hay que empezar por el extremo derecho "' + items[4] + '" como el 1.º y contar hacia la izquierda; en la posición ' + n + ' está "' + items[rightIdx] + '" (no cuentes por error desde la izquierda pensando que es "' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Pasó por alto "contando desde la derecha" y contó desde la izquierda por costumbre', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '¡Lee con atención! Observa la imagen de abajo: "' + items[k] + '", ¿justo a la izquierda de qué objeto está?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '", respecto a "' + items[ansIdx] + '", está a su izquierda (¡cuidado, no pregunta qué hay a la izquierda de "' + items[k] + '"!).',
        { mode: 'mc', trap: 'Confundió la frase inversa "¿a la izquierda de quién está A?" con "¿quién está a la izquierda de A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '¡Lee con atención! Observa la imagen de abajo: "' + items[k] + '", ¿justo a la derecha de qué objeto está?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '", respecto a "' + items[ansIdx] + '", está a su derecha (¡cuidado, no pregunta qué hay a la derecha de "' + items[k] + '"!).',
        { mode: 'mc', trap: 'Confundió la frase inversa "¿a la derecha de quién está A?" con "¿quién está a la derecha de A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Los alumnos hacen cola para subir al autobús escolar; delante de ' + name + ' hay ' + a + ' personas y detrás hay ' + b + ' personas. ¿Cuántas personas hay en total en esta fila?',
        tot + ' personas', [(a + b) + ' personas', (tot + 1) + ' personas', (a + b - 1) + ' personas'],
        'Delante ' + a + ' personas + ' + name + ' 1 persona (él/ella) + detrás ' + b + ' personas = ' + tot + ' personas (¡no olvides contar a esa persona!).',
        { mode: 'fill', trap: 'Al calcular el total en una fila, olvidó contar al protagonista' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Los alumnos hacen cola para recoger un premio. Contando desde delante, ' + name + ' está en el puesto ' + n + ' manzanas. ' + name + ', ¿cuántos compañeros tiene delante?',
        ans + ' niños', [n + ' niños', (n + 1) + ' niños', (ans - 1) + ' niños'],
        'está en el puesto ' + n + ' significa que, incluyéndose, hay ' + n + ' personas, así que delante hay ' + n + ' − 1 = ' + ans + ' compañeros.',
        { mode: 'fill', trap: 'Confundió "en qué puesto está" con "cuántas personas hay delante"' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Estaba en el piso ' + startF + ' y subió en ascensor ' + up + ' pisos. ¿A qué piso ha llegado ahora?',
        endF + ' .º piso', [(endF - 1) + ' .º piso', (endF + 1) + ' .º piso', Math.abs(startF - up) + ' .º piso'],
        'está formado por ' + startF + ' .º piso, sube ' + up + ' pisos: ' + startF + ' + ' + up + ' = ' + endF + ' .º piso.',
        { mode: 'fill', trap: 'Confundió la suma o resta de pisos u olvidó contar los pisos recorridos' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Un grupo de niños se hace una foto en fila. Contando desde la izquierda, ' + name + ' está en el puesto ' + a + ' .º lugar; contando desde la derecha, ' + name + ' está en el puesto ' + b + ' .º lugar. ¿Cuántos niños hay en total en esta fila?',
        tot + ' niños', [(a + b) + ' niños', (a + b + 1) + ' niños', (tot - 1) + ' niños'],
        name + ' se contó dos veces (desde la izquierda y desde la derecha), así que hay que restar 1 vez repetida: ' + a + ' + ' + b + ' − 1 = ' + tot + ' niños!',
        { mode: 'fill', trap: 'Problema avanzado de filas: contó al protagonista dos veces sin restar 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'mano derecha' : 'mano izquierda';
      var opp = hand === 'mano derecha' ? 'lado izquierdo' : 'lado derecho';
      var same = hand === 'mano derecha' ? 'lado derecho' : 'lado izquierdo';
      return H.mkQ(3, 'El profesor Carlos hace gimnasia de pie frente a toda la clase. El profesor levanta su ' + hand + '. Desde el punto de vista de los alumnos sentados, ¿en qué lado de los alumnos está la mano levantada del profesor?',
        opp, [same, 'delante', 'detrás'],
        'Cuando dos personas están cara a cara, la izquierda y la derecha se invierten por completo: la ' + hand + ' del profesor estará en el ' + opp + '!',
        { mode: 'mc', trap: 'Relatividad espacial avanzada: olvidó que al estar cara a cara la izquierda y la derecha se invierten' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
