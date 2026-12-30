(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Leonardo', 'Sofia', 'Lorenzo', 'Giulia', 'Mattia', 'Chiara', 'Alessandro', 'Aurora', 'Francesco', 'Alice', 'Gabriele', 'Beatrice', 'Riccardo', 'Martina', 'Tommaso', 'Emma'];
  var ADULTS = ['maestro Rossi', 'maestra Bianchi', 'vicepreside Conti', 'la mamma', 'il papà', 'la signora Conti', 'zia Lucia', 'il signor Carlo', 'zio Marco', 'il signor Ferrari'];
  var SHOPS = ['cartoleria', 'supermercato', 'negozio di articoli sportivi', 'libreria', 'negozio di giocattoli', 'grande magazzino', 'negozio di elettronica', 'panificio', 'fruttivendolo', 'negozio di abbigliamento'];
  var PLACES = ['scuola', 'biblioteca', 'palestra', 'parco', 'stazione della metropolitana', 'centro civico', 'piscina', 'centro commerciale', 'parco ciclabile', 'molo'];
  var ITEMS_STATIONERY = ['penna a sfera', 'quaderno', 'evidenziatore', 'righello', 'astuccio', 'pennarello', 'cartellina', 'gomma'];
  var ITEMS_SNACK = ['biscotti', 'cioccolato', 'succo di frutta', 'latte', 'crostatina', 'pane', 'mela', 'arancia', 'ghiacciolo', 'tramezzino'];
  var ITEMS_SPORT = ['scarpe da ginnastica', 'zaino', 'pallone da calcio', 'racchetta da badminton', 'maglietta sportiva', 'borraccia', 'casco da bici', 'occhialini da nuoto'];
  var CLUBS = ['coro', 'squadra di pallacanestro', 'corso di programmazione', 'squadra di olimpiadi di matematica', 'corso di disegno', 'squadra di atletica', 'squadra di nuoto', 'circolo di scacchi'];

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
      return r ? (w + ' e ' + r + '/' + d) : String(w);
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
    var DIRS8 = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'];
    var SOLIDS8 = ['piramide a base triangolare', 'piramide a base quadrangolare', 'piramide a base pentagonale', 'piramide a base esagonale', 'prisma a base triangolare', 'prisma a base quadrangolare', 'prisma a base pentagonale', 'prisma a base esagonale'];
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
          cand = 'prima verso ' + DIRS8[(i1 + guard) % 8] + ', poi verso ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Prima dell\'immersione</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Lunghezza ' + L + ' cm × Larghezza ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Oggetto') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Dopo l\'immersione (completamente immerso)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Diametro ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Diametro ' + rOrD + ' ' + u) : ('Raggio ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Rettilineo ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Larghezza (diametro) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Raggio del cerchio grande ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Lato del quadrato ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Distanza (' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Tempo (' + (tUnit || 'ore') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">Angolo concavo a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Vendite') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Diametro ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Altezza ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Faccia laterale (rettangolo)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['it'] = root.LM_MATH_BANKS_BY_LANG['it'] || {};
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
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
      return H.mkQ(1, 'Calcola: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Moltiplica divisore e dividendo per 10 per trasformare in divisione tra numeri interi: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcola: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Sposta contemporaneamente il punto decimale di un posto a destra: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calcola: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Il divisore ha due cifre decimali, moltiplica dividendo e divisore per 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Calcola: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Se i decimi non bastano per dividere bisogna mettere uno "0" segnaposto, non saltare i decimi scrivendo ' + noZero + ', il quoziente corretto è ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Calcola ' + a + ' ÷ ' + d + ' (arrotondato a due cifre decimali):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Dividi fino alla terza cifra decimale (' + (a / d).toFixed(3) + '), poi arrotonda ai centesimi ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Calcola: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Secondo l\'ordine delle operazioni (prima moltiplicazioni e divisioni, poi addizioni e sottrazioni), calcola prima ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', poi aggiungendo ' + H.fmt(b) + ' e ottieni ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Calcola: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Calcola prima dentro le parentesi ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', poi dividi per ' + d + ' e ottieni ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Scomponi ' + H.fmt(total) + ' L di succo versati in parti uguali in bicchieri ciascuno della capacità di ' + cap + ' L: quanti bicchieri si possono riempire esattamente?',
        cups + ' bicchieri', [(cups - 1) + ' bicchieri', (cups + 2) + ' bicchieri', (cups * 10) + ' bicchieri'],
        'Espressione: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (bicchieri).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Tra ' + H.pick(H.SHOPS) + ' Ha comprato ' + qty + ' articoli uguali di ' + item + ', pagando in totale ' + H.money(total) + ', in media ciascuno ' + item + '?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Prezzo unitario = Prezzo totale ÷ Quantità = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Per la lezione di arte c\'è un nastro lungo ' + H.fmt(total) + ' m; tagliandolo in pezzi da ' + lenEach + ' m ciascuno per fare dei fiocchi, quanti pezzi si possono ottenere in totale?',
        segs + ' pezzi', [(segs + 1) + ' pezzi', (segs - 2) + ' pezzi', (segs * 10) + ' pezzi'],
        'Numero di pezzi = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (pezzi).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Quale delle seguenti espressioni dà un risultato maggiore di ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Dividendo un numero positivo per un decimale positivo minore di 1 (es. 0.8), il quoziente è maggiore del numero iniziale; dividendo per un numero maggiore di 1 o moltiplicando per uno minore di 1 diventa minore.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Quale delle seguenti espressioni ha lo stesso quoziente di "' + H.fmt(a) + ' ÷ ' + b + ' »?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Proprietà invariantiva: dividendo e divisore devono essere moltiplicati per lo stesso numero (entrambi per 100) affinché il quoziente resti uguale.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Scomponi ' + H.fmt(total) + ' L di latte di soia confezionati in bottiglie da ' + cap + ' L ciascuna: quante bottiglie si possono riempire al massimo e quanti L restano?',
        full + ' bottiglie, resto ' + H.fmt(rem) + ' L',
        [full + ' bottiglie, resto ' + H.fmt(rem * 10) + ' L', (full + 1) + ' bottiglie, resto 0 L', (full - 1) + ' bottiglie, resto ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Troncando per difetto si ottengono al massimo ' + full + ' bottiglie; errore comune: dopo aver trasformato in interi, dimenticare di ripristinare il punto decimale nel resto, scrivendo erroneamente resto ' + H.fmt(rem * 10) + ' L! Il resto corretto è ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Ripristino del punto decimale nel resto della divisione decimale' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Un supermercato confeziona ' + H.fmt(total) + ' kg di frutta secca in sacchetti da massimo ' + cap + ' kg ciascuno. Per confezionare tutta la frutta secca, quanti sacchetti servono al minimo?',
        need + ' mele', [full + ' mele', (need + 1) + ' mele', (full - 1) + ' mele'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' sacchetti con resto di ' + H.fmt(extra) + ' kg; per la frutta secca restante serve 1 sacchetto in più (arrotondamento per eccesso), quindi servono almeno ' + need + ' mele.',
        { mode: 'word', trap: 'Logica del resto: arrotondamento per eccesso' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' C\'è una caraffa da ' + H.fmt(totalL) + ' L di tè al limone; versandone ' + cupMl + ' mL per bicchiere, quanti bicchieri si possono riempire al massimo?',
        full + ' bicchieri', [Math.floor(totalL / cupMl) + ' bicchieri', (full + 1) + ' bicchieri', (full * 10) + ' bicchieri'],
        'Bisogna prima unificare le unità di misura: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (oppure ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), poi dividere prendendo la parte intera per ottenere ' + full + ' bicchieri.',
        { mode: 'fill', trap: 'Uso misto di L e mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' ha comprato una dozzina di penne uguali, pagando con una banconota da ' + pay + ' €, ricevendo di resto ' + H.money(change) + '. Quanto costa in media ogni penna? (Scrivi l\'espressione con le parentesi)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Quantità nascosta: "una dozzina = 12 pezzi". Espressione: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Quantità nascosta (1 dozzina = 12) + resto' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': la sua scheda indica che il suo bagaglio pesa ' + H.fmt(a) + ' kg, che è il peso del bagaglio di ' + p[1] + ' moltiplicato per ' + mult + ' volte. ' + p[1] + ': quanto pesa il suo bagaglio?',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Confronto inverso con multipli: noto il valore maggiore (' + H.fmt(a) + ') che è ' + mult + ' volte il valore minore, per trovare il minore si usa la divisione: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (non moltiplicare solo perché vedi "volte").',
        { mode: 'fill', trap: 'Confronto inverso con multipli' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'In pasticceria ogni pacchetto di biscotti pesa 0.25 kg e una scatola di cioccolatini costa ' + H.money(extraPrice) + '。' + nm + ' Ha comprato ' + qty + ' pacchetti di biscotti pagando in totale ' + H.money(total) + '. Quanto costa in media ogni pacchetto di biscotti?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '"0.25 kg" e il "prezzo dei cioccolatini" sono informazioni superflue. Dividi direttamente il prezzo totale ÷ numero di pacchetti: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Distrazione con informazioni superflue' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Un supermercato vende due confezioni dello stesso latte fresco: confezione A da 6 cartoni a ' + H.money(priceA) + ', confezione B da 8 cartoni a ' + H.money(priceB) + '. Acquistando la più conveniente, quanto si risparmia in media per ogni cartone?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Confezione A per cartone: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; confezione B per cartone: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; risparmio per cartone ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Confronto del prezzo unitario tra confezioni' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' aveva ' + H.fmt(total) + ' kg di farina; usati ' + H.fmt(used) + ' kg per una torta, la farina restante viene messa in sacchetti da 0.4 kg ciascuno. Quanti sacchetti si possono riempire al massimo e quanti kg di farina restano?',
        bags + ' sacchetti, resto ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' sacchetti, resto 0 kg', bags + ' sacchetti, resto ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' sacchetti, resto ' + H.fmt(left) + ' kg'],
        'Sottrai prima la quantità usata: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; poi dividi: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' sacchetti con resto di ' + H.fmt(left) + ' kg. Lo zaino di',
        { mode: 'word', trap: 'Sottrazione poi divisione + ripristino del punto decimale nel resto' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Scomponi ' + p + '% trasformato in numero decimale:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Togli "%" e sposta il punto decimale di due posti a sinistra: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Trasforma il numero decimale ' + d + ' trasformato in percentuale:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Sposta il punto decimale di due posti a destra e aggiungi "%": ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Trasforma la frazione ' + pair[0] + '/' + pair[1] + ' trasformato in percentuale:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Scomponi ' + p + '% trasformato in frazione (riduci ai minimi termini):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, dividi numeratore e denominatore per il massimo comune divisore (MCD) ' + H.gcd(p, 100) + ', riducendo ai minimi termini si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Trasforma la frazione ' + n + '/8 trasformato in percentuale:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Ricorda che 1/8 = 12.5%, quindi ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Trasforma il numero misto ' + w + ' e ' + pair[0] + '/' + pair[1] + ' trasformato in percentuale:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Parte intera ' + w + ' = ' + (w * 100) + '%, più ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, in totale ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Trasforma il numero decimale ' + d + ' trasformato in percentuale:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (sposta il punto decimale di due posti a destra).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Scomponi ' + p + '% trasformato in numero decimale:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Sposta il punto decimale di due posti verso sinistra: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'In una griglia da 100 quadratini uguali, ' + shaded + ' quadratini sono colorati. Quale percentuale dell\'intera figura è la parte bianca?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Leggi bene che la domanda chiede la «parte bianca»: 100 − ' + shaded + ' = ' + (100 - shaded) + ' quadratini, cioè ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Prendi in prestito 1 dal numero intero ' + k + ' trasformato in percentuale è:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, quindi ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Essendo entrambe percentuali, puoi sommare direttamente i numeri: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Calcola: 1 − ' + p + '% = ? (Esprimi la risposta in percentuale)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Trasforma prima 1 in 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Quanto vale la percentuale a una cifra « ' + p + '%» trasformata in numero decimale?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Trappola frequente: ' + p + '% = ' + p + '/100 = 0.0' + p + ', non spostarlo di un solo posto scrivendo per errore 0. ' + p + '(0.' + p + ' è ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Spostamento del punto decimale con aggiunta di 0 per percentuali a una cifra' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Scomponi ' + p + '% trasformato in numero decimale:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Sposta il punto decimale di due posti verso sinistra: ' + p + '% = ' + ans + ' (non confondere con ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Percentuali minori dell\'1% in decimale: aggiungi due 0' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Trasforma la frazione ' + pair[0] + '/' + pair[1] + ' in percentuale (espressa come numero misto ridotto ai minimi termini):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (la parte frazionaria va ridotta ai minimi termini).',
        { mode: 'fill', trap: 'Frazioni non esatte in percentuale come numero misto ridotto ai minimi termini' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Trasforma tutto in percentuale: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Trasforma tutto in percentuale: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 e 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Trasforma tutto in percentuale: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Scrivi « ' + pack.arr.join(', ') + ' » in ordine crescente (punteggio solo se tutto esatto):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', poi ordinali secondo la scrittura originale.',
        { mode: 'mc', trap: 'Ordinamento misto di frazioni, decimali e percentuali (punteggio solo se tutto esatto)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Scomponi ' + pair[0] + '% ridotto a frazione ai minimi termini:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000; riducendo numeratore e denominatore ai minimi termini si ottiene ' + pair[1] + '。',
        { mode: 'fill', trap: 'Percentuali decimali convertite e ridotte ai minimi termini' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 e 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Quale dei seguenti valori, rispetto a « ' + pack.q + ' », [NON è uguale]?', pack.neq, pack.eq,
        'Attenzione alla domanda: chiede quale [NON è uguale]! ' + pack.eq.join(', ') + ' sono tutti uguali a ' + pack.q + ', solo ' + pack.neq + ' non è uguale.',
        { mode: 'mc', trap: 'Trappola della negazione «non è uguale»' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Quale delle seguenti percentuali ha un valore compreso tra ' + lo[0] + ' e ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Trasforma entrambi gli estremi in percentuali per confrontarli: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', solo ' + ans + ' cade nell\'intervallo.',
        { mode: 'mc', trap: 'Stima per intervallo' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Calcola: ' + w + ' e ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Esprimi la risposta in percentuale)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Trasforma tutto in percentuale per calcolare: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Calcolo misto con frazioni, decimali e percentuali' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' ha in totale ' + tot + ' membri, di cui gli studenti più grandi sono il ' + pct + '%; quanti sono i membri più grandi?',
        H.fmt(ans) + ' persone', [H.fmt(tot - ans) + ' persone', H.fmt(ans + 10) + ' persone', H.fmt(H.rd(tot / pct, 1)) + ' persone'],
        'Parte = Totale × Percentuale = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' alunni.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'Una classe di sesta ha in totale ' + tot + ' alunni; oggi ' + part + ' alunni partecipano alla recita mattutina. Quale percentuale dell\'intera classe partecipa alla recita?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Percentuale = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' In un fumetto di ' + tot + ' pagine; ne è stato letto il ' + used + '%. Quante pagine restano ancora da leggere?',
        H.fmt(ans) + ' pagine', [H.fmt(tot - ans) + ' pagine', (100 - used) + ' pagine', H.fmt(ans + 20) + ' pagine'],
        'Pagine non lette = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' pagine.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Il mese scorso la biblioteca ha prestato ' + orig + ' libri; questo mese i prestiti sono aumentati del ' + inc + '% rispetto al mese scorso. Quanti libri sono stati prestati questo mese?',
        H.fmt(ans) + ' libri', [H.fmt(orig + inc) + ' libri', H.fmt(H.rd(orig * inc / 100, 1)) + ' libri', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' libri'],
        'Nuovo valore = Valore iniziale × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' libri.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Questo mese il consumo elettrico della scuola è diminuito rispetto ai ' + orig + ' kWh del mese scorso del ' + dec + '%. Qual è il consumo elettrico di questo mese in kWh?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Consumo di questo mese = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Il prezzo di una rivista è aumentato dagli iniziali ' + orig + ' euro a ' + now + ' euro. Di quale percentuale è aumentato il prezzo?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Percentuale di aumento = (Nuovo valore − Valore iniziale) ÷ Valore iniziale × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (al denominatore va sempre il valore iniziale!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Il volume d\'acqua di un bacino è sceso da ' + orig + ' decine di migliaia di m³ a ' + now + ' decine di migliaia di m³. Di quale percentuale è diminuito?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Percentuale di diminuzione = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'Le classi seste hanno in totale ' + tot + ' alunni; oggi ' + absent + ' assenti giustificati. Qual è il tasso di presenza di oggi?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Calcola prima il numero dei presenti: ' + tot + ' − ' + absent + ' = ' + present + ' presenti; tasso di presenza = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Lo stand della fiera del libro ha in totale ' + tot + ' libri: i libri di storie sono il ' + p1 + '%, i libri di divulgazione scientifica sono il ' + p2 + '%. Quanti libri ci sono in totale di questi due tipi?',
        ans + ' libri', [H.rd(tot * p1 / 100, 0) + ' libri', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' libri', (ans + 20) + ' libri'],
        'Insieme rappresentano il (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, per un totale di ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' libri.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Per la giornata della semina a scuola ci sono in totale ' + tot + ' piante in vaso: le rose sono il ' + p1 + '%, i girasoli sono il ' + p2 + '%. Quanti vasi di rose ci sono in più rispetto ai girasoli?',
        ans + ' vasi', [(p1 - p2) + ' vasi', H.rd(tot * (p1 + p2) / 100, 0) + ' vasi', (ans + 10) + ' vasi'],
        'La differenza è di ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' vasi.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' ha raccolto ' + part + ' figurine, che corrispondono esattamente al ' + pct + '% dell\'intera raccolta. Quante figurine ha l\'intera raccolta?',
        tot + ' adesivi', [H.rd(part * pct / 100, 1) + ' adesivi', (part + pct) + ' adesivi', (tot + 40) + ' adesivi'],
        'Totale = Parte ÷ Percentuale = ' + part + ' ÷ ' + pct + '% = ' + tot + ' adesivi.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Il coro ha in totale ' + tot + ' membri: i maschi sono il ' + boysPct + '%. Quante sono le femmine?',
        girls + ' persone', [(tot - girls) + ' persone', (100 - boysPct) + ' persone', (girls + 10) + ' persone'],
        'Le femmine sono 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, quindi le femmine sono ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' alunni.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' ha una paghetta di ' + a + ' euro, rispetto a ' + p[1] + ' più ' + pct + '%。' + p[1] + ' quanti euro ha di paghetta?',
        b + ' €', [H.fmt(a * (1 - pct / 100)) + ' €', (a - pct) + ' €', H.fmt(a * (1 + pct / 100)) + ' €'],
        'Trappola classica del confronto inverso! Il valore di riferimento (100%) è ' + p[1] + ', quindi ' + p[0] + ' è (1 + ' + pct + '%); per trovare ' + p[1] + ' bisogna dividere: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' euro (non calcolare ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Confronto inverso: A ha X% in più di B, trova B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Un modello di scarpe sportive è ora in vendita a ' + a + ' euro, ovvero costa il ' + pct + '% in meno rispetto al prezzo originale. Qual era il prezzo originale delle scarpe in euro?',
        b + ' €', [H.fmt(a * (1 + pct / 100)) + ' €', (a + pct) + ' €', H.fmt(a / (pct / 100)) + ' €'],
        'Il prezzo attuale è (1 − ' + pct + '%) = ' + (100 - pct) + '% del prezzo originale; prezzo originale = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' euro (non moltiplicare il prezzo attuale per 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Confronto inverso: X% in meno del prezzo originale, trova il prezzo originale' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' aveva ' + tot + ' euro; il primo giorno spende il ' + p1 + '% del totale; il secondo giorno spende [sul rimanente] il ' + p2 + '%. Quanti euro spende il secondo giorno?',
        H.fmt(day2) + ' €', [H.fmt(wrong) + ' €', H.fmt(rem1 - day2) + ' €', H.fmt(tot - rem1 + day2) + ' €'],
        'Trappola classica « ' + p2 + '% del rimanente»! Dopo il primo giorno restano ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' euro; il secondo giorno spende ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' euro (non usare direttamente ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Percentuali: «X% del rimanente»' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Il numero A è maggiore del numero B del ' + pack.up + '%. Di quale percentuale il numero B è minore del numero A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Ponendo B = 100, allora A = ' + (100 + pack.up) + '; B è minore di A di ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (il denominatore è diventato A, la risposta non è assolutamente ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Trappola dello scambio del valore di riferimento' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Sul tavolo della festa ci sono ' + apples + ' mele, ' + oranges + ' arance e ' + choc + ' cioccolatini. Quale percentuale di tutta la [frutta] rappresentano le mele?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Dato superfluo di disturbo: i cioccolatini non sono frutta! Totale frutta = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' frutti, le mele sono il ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Distrazione da informazione superflua (i cioccolatini non sono frutta)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Un fruttivendolo riceve ' + dozens + ' dozzine di uova; dopo il controllo scopre che il ' + badPct + '% sono rotte. Quante uova intere ci sono?',
        good + ' uova', [(total - good) + ' uova', (dozens * 3) + ' uova', (good + 6) + ' uova'],
        'Converti prima la quantità nascosta: ' + dozens + ' dozzine = ' + total + ' pezzi; intatti sono 1 − 25% = 75%, in totale ' + total + ' × 75% = ' + good + ' animali.',
        { mode: 'fill', trap: 'Quantità nascosta (dozzina = 12) + chiede quelli intatti, non rotti' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Un paio di scarpe da ginnastica dal prezzo originale di ' + orig + ' euro aumenta prima di prezzo del ' + pct + '%, e un mese dopo viene scontato sul nuovo prezzo del ' + pct + '%. Di quanti euro è diminuito il prezzo finale rispetto al prezzo originale?',
        H.fmt(orig - finalP) + ' €', ['0 euro (uguale al prezzo originale)', H.fmt(orig * pct / 100) + ' €', H.fmt(orig - finalP + 10) + ' €'],
        'Dopo l\'aumento: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' euro; poi lo sconto: × (1 − ' + pct + '%) = ' + finalP + ' euro, meno del prezzo originale di ' + (orig - finalP) + ' euro (calo netto del ' + diffPct + '%, non resta affatto invariato!).',
        { mode: 'word', trap: 'Aumentare e poi diminuire della stessa % fa sempre calare' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Spende il ' + p1 + '% della sua paghetta per comprare libri, poi spende il ' + p2 + '% del rimanente per la cancelleria, e alla fine le restano ' + left + ' euro. Quanti euro aveva all\'inizio? (Mostra tutti i passaggi di calcolo)',
        tot + ' €', [H.fmt(H.rd(left / 0.55, 1)) + ' €', (left * 2) + ' €', (tot + 50) + ' €'],
        'La parte rimanente sul totale è (1 − 20%) × (1 − 25%) = 80% × 75% = 60%; somma iniziale = ' + left + ' ÷ 60% = ' + tot + ' euro (attenzione a non sottrarre direttamente 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: '«X% del rimanente» per risalire al totale' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% di sconto', 0.8], [7, '30% di sconto', 0.7], [9, '10% di sconto', 0.9], [6, '40% di sconto', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Quanti lati dritti ha un ' + H.pick(H.ITEMS_SPORT) + ' Prezzo di listino ' + mp + ' euro, ora venduto con ' + disc[1] + ': qual è il prezzo scontato (in euro)?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' cioè quota pagata: ' + (disc[2] * 100) + '% del prezzo di listino: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% di sconto', 0.85], ['25% di sconto', 0.75], ['5% di sconto', 0.95], ['35% di sconto', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Durante i grandi saldi, tutti gli articoli con prezzo originale di ' + mp + ' euro hanno ' + disc[0] + ': quanto costano ora (in euro)?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; prezzo di vendita = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% di sconto', 0.8], ['30% di sconto', 0.7], ['15% di sconto', 0.85], ['25% di sconto', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Un paio di scarpe da ginnastica dal prezzo originale di ' + mp + ' euro è ora in vendita con ' + disc[0] + ': quanti euro può risparmiare il cliente acquistando questa giacca?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Risparmio = prezzo di listino × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% di sconto'], [0.7, '30% di sconto'], [0.75, '25% di sconto'], [0.85, '15% di sconto'], [0.6, '40% di sconto']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Un paio di scarpe da ginnastica dal prezzo originale di ' + mp + ' euro è ora scontato a ' + sp + ' euro: con quale sconto viene venduto questo paio di scarpe?',
        pair[1], ['80% di sconto', '70% di sconto', pair[1] === '20% di sconto' ? '25% di sconto' : '20% di sconto'],
        'Percentuale pagata = prezzo di vendita ÷ prezzo originale × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, cioè ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% di sconto', 0.8], ['10% di sconto', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Prezzo di ogni ' + item + ' Prezzo di listino ' + mp + ' €, ' + nm + ' Ha comprato ' + qty + ' pezzi con ' + disc[0] + ', quanto bisogna pagare in totale (in euro)?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Costo totale = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Scomponi ' + p + ' euro vengono depositati in banca con un tasso d\'interesse annuo del ' + r + '%: quanti euro di interesse si ottengono dopo 1 anno di deposito?',
        inter + ' €', [(p + inter) + ' €', (inter * 10) + ' €', (inter / 2) + ' €'],
        'Interesse semplice = capitale × tasso annuo × anni = ' + p + ' × ' + r + '% × 1 = ' + inter + ' euro.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Scomponi ' + p + ' euro vengono depositati in banca per 2 anni a tasso fisso, con tasso annuo del ' + r + '%: quanti euro si possono ritirare alla scadenza tra capitale e interessi?',
        (p + inter) + ' €', [inter + ' €', (p + inter / 2) + ' €', (p + inter * 2) + ' €'],
        'Interesse in 2 anni = ' + p + ' × ' + r + '% × 2 = ' + inter + ' euro; montante (capitale + interessi) = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' euro.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Un negozio di giocattoli acquista una scatola di modellini al prezzo di costo di ' + cost + ' euro e la rivende con un guadagno del ' + prof + '%: qual è il prezzo di vendita (in euro)?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Prezzo di vendita = costo × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Un negoziante acquista un articolo a ' + cost + ' euro e lo svende con una perdita del ' + loss + '%: qual è il prezzo di vendita di questo articolo (in euro)?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Prezzo di vendita = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Una famiglia pranza al ristorante; il totale dei piatti è ' + bill + ' euro, più il «servizio del 10%»: quanti euro bisogna pagare in totale al conto?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Servizio del 10% = ' + bill + ' × 10% = ' + (bill * 0.1) + ' euro; totale del conto = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Ha comprato uno zaino con prezzo di listino di ' + mp + ' euro e ora con il 25% di sconto; pagando con una banconota da 200 euro, quanti euro di resto deve ricevere?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Prezzo scontato = ' + mp + ' × 75% = ' + H.money(sp) + '; resto = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Paghi 3 prendi 4', ans: '25% di sconto', w: ['70% di sconto', '75% di sconto', '33% di sconto'], note: 'Paghi 3 pezzi e ne prendi 4: 3 ÷ 4 = 75% del prezzo = 25% di sconto' },
        { txt: 'Paghi 4 prendi 5', ans: '20% di sconto', w: ['80% di sconto', '25% di sconto', '15% di sconto'], note: 'Paghi 4 pezzi e ne prendi 5: 4 ÷ 5 = 80% del prezzo = 20% di sconto' },
        { txt: 'Paghi 1 prendi 2', ans: '50% di sconto', w: ['90% di sconto', '10% di sconto', '25% di sconto'], note: 'Paghi 1 pezzo e ne prendi 2: 1 ÷ 2 = 50% del prezzo = 50% di sconto' }
      ]);
      return H.mkQ(1, 'Al supermercato una bevanda ha la promozione « ' + pack.txt + ' » (stesso prezzo per bottiglia): a quale sconto equivale questa offerta?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Un cartello del centro commerciale dice «Tutto al ' + offPct + '% OFF». Una maglia sportiva con prezzo di listino di ' + mp + ' euro, qual è il prezzo scontato (in euro)?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Attenzione al tranello dello sconto! « ' + offPct + '% OFF» significa togliere il ' + offPct + '% (cioè si paga il ' + (100 - offPct) + '%), NON moltiplicare per ' + offPct + '%! Prezzo di vendita = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Differenza tra percentuale pagata e «% OFF»' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% di sconto', 0.8], ['25% di sconto', 0.75], ['40% di sconto', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Una valigia è venduta con ' + disc[0] + ', e il prezzo scontato è ' + H.money(sp) + '. Qual è il suo prezzo originale (di listino) in euro?',
        mp + ' €', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' €'],
        'Prezzo originale = prezzo scontato ÷ percentuale pagata = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' euro.',
        { mode: 'fill', trap: 'Trovare il prezzo di listino dal prezzo scontato' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% di sconto', 0.8, 20], ['25% di sconto', 0.75, 25], ['30% di sconto', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Un dizionario rilegato è venduto con ' + disc[0] + ', costando ' + save + ' euro in meno del prezzo di listino: qual è il prezzo di listino di questo dizionario (in euro)?',
        mp + ' €', [H.fmt(H.rd(save / disc[1], 1)) + ' €', (save * 2) + ' €', (mp - save) + ' €'],
        'Punto chiave: ' + save + ' euro è l\'«importo risparmiato», che corrisponde alla riduzione (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Prezzo di listino = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' euro.',
        { mode: 'word', trap: 'Trovare il prezzo originale dal risparmio' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Un piumino con prezzo di listino di ' + mp + ' euro viene prima venduto con il 20% di sconto, e i soci ricevono un ulteriore 10% di sconto («sconto su sconto»). Quanto deve pagare alla fine un socio (in euro)?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Tranello degli sconti successivi: 20% di sconto poi 10% di sconto significa × 80% × 90% = 72% (28% di sconto), NON 30% di sconto (70%)! Prezzo di vendita = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Sconti successivi («sconto su sconto»)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Scomponi ' + p + ' euro vengono depositati in banca con un tasso d\'interesse annuo del ' + r + '%: quanti euro di interesse si ottengono dopo «mezzo anno» di deposito?',
        inter + ' €', [(inter * 2) + ' €', (inter * 12) + ' €', (p + inter) + ' €'],
        'Tranello del tempo nascosto: «mezzo anno» = 0.5 anni (6/12 di anno)! Interesse = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' euro (non dimenticare di moltiplicare per 0.5).',
        { mode: 'fill', trap: 'Quantità nascosta: mezzo anno = 0.5 anni' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Lo stesso zaino con prezzo di listino di 400 euro ha offerte diverse in quattro negozi: in quale negozio il prezzo scontato è PIÙ BASSO?',
        'Negozio C: 30% di sconto',
        ['Negozio A: 25% di sconto', 'Negozio B: 20% di sconto', 'Negozio D: 20% di sconto e poi − 25 euro'],
        'Calcoliamo uno per uno: Negozio A 400 × 75% = 300 euro; Negozio B 400 × 80% = 320 euro; Negozio C 400 × 70% = 280 euro; Negozio D 400 × 80% − 25 = 295 euro; quindi il Negozio C è il più economico!',
        { mode: 'mc', trap: 'Confronto degli sconti tra quattro negozi' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Un negoziante acquista delle cuffie al costo di ' + cost + ' euro, fissa prima il prezzo di listino aumentando il costo del 50%, e poi le vende con il 20% di sconto. Quanti euro ha guadagnato alla fine vendendo queste cuffie? (O quale percentuale di guadagno?)',
        'Guadagno di ' + profit + ' euro (20%)',
        ['Guadagno di ' + (mp - cost) + ' euro (30%)', 'Perdita di ' + profit + ' €', 'Né guadagno né perdita (0 euro)'],
        'Passaggi: (1) Prezzo di listino = ' + cost + ' × (1 + 50%) = ' + mp + ' euro; (2) Prezzo di vendita = ' + mp + ' × 80% = ' + sp + ' euro; (3) Guadagno = ' + sp + ' − ' + cost + ' = ' + profit + ' euro (20%).',
        { mode: 'word', trap: 'Costo → prezzo di listino → sconto → guadagno netto' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Il prezzo originale dei piatti al ristorante è ' + bill + ' euro; i soci hanno il 20% di sconto sul cibo, ma il «servizio del 10%» va calcolato sul PREZZO ORIGINALE. Qual è il totale del conto (in euro)?',
        total + ' €', [(discSp * 1.1) + ' €', (bill * 0.9) + ' €', (discSp + 10) + ' €'],
        'Attenzione alla consegna: il servizio si calcola sul prezzo originale! Prezzo scontato del cibo = ' + bill + ' × 80% = ' + discSp + ' euro, servizio del 10% = ' + bill + ' × 10% = ' + svc + ' euro, totale = ' + total + ' euro.',
        { mode: 'word', trap: 'Servizio del 10% sul prezzo originale' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Prima elimina addizioni/sottrazioni: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; poi elimina moltiplicazioni/divisioni: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Somma ' + b + ' e ottieni ' + a + 'x = ' + (c + b) + ' a entrambi i membri, poi dividi per ' + a + ' ottenendo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Risolvi l\'equazione: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Prima sottrai ' + b + ' ottenendo x/' + a + ' = ' + q + ', poi moltiplica per ' + a + ' ottenendo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Risolvi l\'equazione: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Prima somma ' + b + ' ottenendo x/' + a + ' = ' + q + ', poi moltiplica per ' + a + ' ottenendo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Considera prima tutta la parentesi come un gruppo e dividi entrambi i membri per ' + a + ' ottenendo x + ' + b + ' = ' + (x + b) + ', quindi x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Dividiamo entrambi i lati per ' + a + ' e otteniamo x − ' + b + ' = ' + (x - b) + ', poi aggiungendo ' + b + ' ottenendo x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Prima uniamo i termini simili: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', quindi x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Prima uniamo: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Moltiplichiamo entrambi i lati per il reciproco ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Risolvi l\'equazione: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Ha comprato ' + qty + ' articoli uguali di ' + item + ' e un astuccio da ' + extra + ' € ha pagato in totale ' + tot + ' €. Quanto costa ogni ' + item + '? (Risolvi impostando un\'equazione)',
        unit + ' €', [Math.round((tot + extra) / qty) + ' €', (unit + 2) + ' €', (tot - extra) + ' €'],
        'Sia x il prezzo in € di ogni ' + item + ': ' + qty + 'x + ' + extra + ' = ' + tot + ', da cui x = ' + unit + '. Risposta: ciascuno costa ' + unit + ' euro.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Il perimetro di un\'aiuola rettangolare è ' + P + ' m e la lunghezza è ' + L + ' m. Qual è la sua larghezza in m? (Risolvi impostando un\'equazione)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Sia y la larghezza in m: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Se ' + a + 'x − ' + b + ' = ' + c + ', quanto vale «x + ' + askAdd + ' »?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Attenzione al trabocchetto! Prima trovi x = ' + x + ', ma la domanda chiede x + ' + askAdd + ', quindi non fermarti a x! Risposta = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Dopo aver trovato x, sostituiscilo nell\'espressione' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Risolvi l\'equazione: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Quando l\'incognita è dopo il segno meno, non sommare ' + c + ' e ' + b + ' ! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', quindi k = ' + x + '。',
        { mode: 'fill', trap: 'Incognita nella posizione del sottraendo' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Ci sono ' + a + ' adesivi, e rispetto a ' + p[1] + ' per ' + m + ' , meno ' + less + ' adesivi. ' + p[1] + ' quanti adesivi ha? (Risolvi impostando un\'equazione)',
        b + ' adesivi', [Math.round((a - less) / m) + ' adesivi', (a * m - less) + ' adesivi', (b + 4) + ' adesivi'],
        'Supponiamo che ' + p[1] + ' abbia x adesivi: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (non sottrarre solo perché vedi «meno»!).',
        { mode: 'word', trap: 'Confronto inverso: X in meno di N volte B, trova B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' e ' + friends + ' amici hanno ordinato lo stesso menu del pranzo; usando un buono da ' + disc + ' €, hanno pagato in totale ' + paid + ' €. Qual era il prezzo originale di ogni menu? (Risolvi impostando un\'equazione)',
        each + ' €', [Math.round((paid + disc) / friends) + ' €', Math.round((paid - disc) / people) + ' €', (each + 5) + ' €'],
        'Trabocchetto del numero nascosto: « ' + nm + ' e ' + friends + ' amici» significa in totale ' + people + ' persone! Sia x il prezzo originale in € di ogni menu: ' + people + 'x − ' + disc + ' = ' + paid + ', da cui x = ' + each + '。',
        { mode: 'word', trap: 'Quantità nascosta: il protagonista e N amici sono N+1 persone in totale' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'L\'area di un trapezio è ' + area + ' cm², la base maggiore è ' + b + ' cm e l\'altezza di ' + h + ' cm. Quanto misura la base minore in cm? (Risolvi impostando un\'equazione)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Sia y la base minore in cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', moltiplicando per 2 otteniamo (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', da cui y = ' + a + ' cm。',
        { mode: 'word', trap: 'Formula inversa del trapezio: dimenticato di moltiplicare per 2' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' e ' + p[1] + ' hanno in totale ' + tot + ' biglie; la quantità di ' + p[0] + ' è ' + p[1] + ' per ' + m + ' volte. ' + p[0] + ' quante biglie ha?',
        (m * b) + ' pallini', [b + ' pallini', Math.round(tot / m) + ' pallini', (m * b - b) + ' pallini'],
        'Supponiamo che ' + p[1] + ' ha x biglie, allora ' + p[0] + ' Ci sono ' + m + ' x biglie; x + ' + m + 'x = ' + tot + ' ottenendo x = ' + b + '. Attenzione, la domanda chiede di 【 ' + p[0] + ' 】, quindi è ' + m + ' × ' + b + ' = ' + (m * b) + ' biglie!',
        { mode: 'mc', trap: 'Equazione somma-multiplo + richiesta del valore maggiore invece di x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Risolvi l\'equazione: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Denominatore comune: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Equazione con frazioni a denominatore diverso: riduzione allo stesso denominatore' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'La somma di tre numeri pari consecutivi è ' + tot + '. Qual è il numero pari 【maggiore】? (Risolvi impostando un\'equazione)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Sia x il numero pari minore; gli altri due sono (x + 2) e (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; il numero maggiore è ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Numeri pari consecutivi differiscono di 2; richiesta del maggiore' });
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
      return H.mkQ(1, 'Come mostrato in figura, un acquario a forma di parallelepipedo rettangolo è lungo ' + L + ' cm e largo ' + W + ' cm e la profondità iniziale dell\'acqua è ' + h1 + ' cm. Dopo aver immerso completamente un sasso, il livello dell\'acqua sale a ' + h2 + ' cm. Qual è il volume del sasso in cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volume del sasso = area di base × innalzamento dell\'acqua = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'sasso') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Un contenitore a parallelepipedo rettangolo è lungo ' + L + ' cm e largo ' + W + ' cm. Dopo avervi messo ' + n + ' biglie di vetro identiche (tutte completamente immerse), la profondità dell\'acqua sale da ' + h1 + ' cm a ' + h2 + ' cm. Qual è il volume medio di ciascuna biglia in cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Prima calcoliamo il volume totale di ' + n + ' biglie: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; poi dividiamo per ' + n + ' ottenendo per ciascuna ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' biglie') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Un cilindro graduato contiene ' + v1 + ' mL d\'acqua. Dopo aver immerso completamente una sfera di ferro, il livello sale a ' + v2 + ' mL. Qual è il volume della sfera di ferro in cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, volume della sfera di ferro = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Scomponi ' + L + ' litri (L) in centimetri cubi (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, quindi ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'La capacità di un acquario è ' + cm3 + ' cm³; a quanti litri (L) equivale?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Le dimensioni interne di una vasca a parallelepipedo rettangolo sono lunghezza ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm. Quanti litri d\'acqua può contenere al massimo?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Capacità = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Una vasca a parallelepipedo rettangolo è lunga ' + L + ' cm e largo ' + W + ' cm e contiene un corallo completamente immerso, con profondità dell\'acqua di ' + h2 + ' cm. Dopo aver tolto il corallo, il livello scende a ' + h1 + ' cm. Qual è il volume del corallo in cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Il volume dell\'acqua scesa è uguale al volume del corallo: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Lunghezza ' + L + ' cm e largo ' + W + ' cm contiene una certa quantità d\'acqua. Inserendo un blocco di metallo di volume ' + vol + ' cm³ (completamente immerso senza traboccamento), di quanti cm sale il livello dell\'acqua?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Innalzamento = volume dell\'oggetto ÷ area di base = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'In un vaso di troppo pieno 【colmo d\'acqua】 viene immersa completamente una statuetta di legno massiccio; l\'acqua traboccata riempie esattamente un misurino da ' + overflow + ' mL. Qual è il volume della statuetta in cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'A contenitore pieno, il volume dell\'acqua traboccata = volume dell\'oggetto immerso = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Scomponi ' + Ltr + ' litri d\'acqua vengono versati in un acquario vuoto a parallelepipedo rettangolo lungo ' + L + ' cm e largo ' + W + ' cm. Qual è la profondità dell\'acqua nell\'acquario in cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; profondità = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Una scatola di plastica cubica ha lato interno di ' + s + ' cm. Quanti litri d\'acqua può contenere al massimo?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Quando si usa il «metodo dello spostamento d\'acqua» per misurare con precisione il volume di un sasso irregolare, quale condizione 【deve】 essere rispettata?',
        'Il sasso deve essere completamente immerso nell\'acqua',
        ['Il sasso deve galleggiare sulla superficie dell\'acqua', 'Il contenitore deve essere prima riempito fino all\'orlo', 'Il contenitore deve essere un cubo', ],
        'Se l\'oggetto è immerso solo a metà, l\'acqua spostata equivale solo al volume della parte immersa e non si può misurare il volume totale; quindi deve essere completamente immerso.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Una cassa di legno 【senza coperchio】 è costruita con assi spesse ' + th + ' cm; misurata dall\'esterno è lunga ' + outL + ' cm e largo ' + outW + ' cm e alta ' + outH + ' cm. Qual è la sua capacità in cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Trabocchetto da gara! «Senza coperchio» significa che c\'è il legno solo sul fondo e non in cima: lunghezza interna = ' + outL + ' − 2×' + th + ' = 20 cm, larghezza interna = ' + outW + ' − 2×' + th + ' = 15 cm, altezza interna sottraendo solo 1 volta lo spessore = ' + outH + ' − ' + th + ' = 10 cm! Capacità = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Cassa spessa senza coperchio (dall\'altezza si sottrae 1 solo spessore)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Una scatola di cartone a parallelepipedo rettangolo ha dimensioni interne: lunghezza ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm. Quanti cubetti di lato ' + s + ' cm ci possono stare al massimo?',
        ans + ' mele', [wrong + ' mele', (ans + 4) + ' mele', (ans * 2) + ' mele'],
        'Classico trabocchetto del «troncamento per lato»! Non dividere i volumi direttamente (altrimenti otterresti ' + wrong + ' ), bisogna vedere quanti ne entrano lungo ogni lato: lunghezza 11÷3=3, larghezza 7÷3=2, altezza 8÷3=2 strati, quindi al massimo 3 × 2 × 2 = ' + ans + ' mele.',
        { mode: 'mc', trap: 'Inserimento di cubetti con arrotondamento per ogni dimensione' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Lunghezza ' + L + ' cm e largo ' + W + ' cm e alta ' + boxH + ' cm contiene acqua profonda inizialmente ' + h1 + ' cm. Dopo aver immerso completamente una grossa pietra, la vasca si riempie e traboccano ' + overflow + ' mL d\'acqua. Qual è il volume della pietra in cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Trabocchetto della somma in due fasi: volume della pietra = spazio vuoto da riempire + acqua traboccata = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Oggetto immerso in vasca non piena che provoca traboccamento' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Una vasca a parallelepipedo rettangolo ha dimensioni interne «lunghezza 0.5 m», «larghezza 20 cm». Dopo avervi immerso completamente un modellino, il livello dell\'acqua sale di « ' + (dhCm * 10) + ' mm». Qual è il volume del modellino in cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Prima convertiamo tutto in centimetri: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; volume = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Uso misto delle tre unità m, cm e mm' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Lunghezza ' + L + ' cm e largo ' + W + ' cm ha inizialmente acqua profonda ' + h1 + ' cm. Dopo aver inserito una pietra decorativa di volume ' + vol + ' cm³ (completamente immersa e senza traboccamento), 【a】 che profondità in cm sale ora l\'acqua?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Trabocchetto di lettura: l\'acqua «è salita di» ' + dh + ' cm, ma la domanda chiede «è salita a», quindi la profondità attuale = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Trabocchetto tra «salita di» e «salita a»' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Una vasca con area di base di 100 cm² ha acqua profonda inizialmente ' + h0 + ' cm. Inserendo prima la sfera grande, la profondità sale a ' + h1 + ' cm; inserendo poi la sfera piccola (entrambe immerse), la profondità sale a ' + h2 + ' cm. Qual è il volume della pallina in cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'La pallina fa salire il livello dell\'acqua solo da ' + h1 + ' cm a ' + h2 + ' cm, quindi il volume della pallina = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (non sottrarre la profondità iniziale dell\'acqua ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Inserendo due oggetti in successione si conta solo il secondo dislivello' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'In una vasca di tracimazione piena d\'acqua, immergendo 1 sfera di ferro grande e 2 piccole traboccano ' + w1 + ' mL d\'acqua; immergendo 1 sfera di ferro grande e 5 piccole traboccano ' + w2 + ' mL d\'acqua. Qual è il volume di ciascuna sfera di ferro grande in cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'La differenza tra i due casi è di 3 sfere piccole: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; sfera grande = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Metodo dello spostamento d\'acqua per ricavare il volume delle sfere' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'La vasca A è lunga ' + L1 + ' cm e largo ' + W1 + ' cm e contiene acqua profonda ' + h1 + ' cm. Versando tutta l\'acqua della vasca A nella vasca vuota B lunga ' + L2 + ' cm e largo ' + W2 + ' cm, quanto sarà profonda l\'acqua nella vasca B in cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Il volume dell\'acqua resta invariato: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; profondità dell\'acqua nella vasca B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Trasferendo l\'acqua tra contenitori il volume resta invariato' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Come mostrato in figura, il diametro del cerchio è ' + d + ' cm. Calcola la circonferenza di questo cerchio. (Usa π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Circonferenza = π × diametro = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Come mostrato in figura, il raggio del cerchio è ' + r + ' cm. Calcola la circonferenza di questo cerchio. (Usa π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Prima ricava il diametro dal raggio: ' + r + ' × 2 = ' + (2 * r) + ' cm; circonferenza = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Un piatto circolare ha un diametro di ' + d + ' cm. Qual è la sua circonferenza in cm? (Usa π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Il diametro è un multiplo di 7, usare π = 22/7 permette di semplificare con precisione: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Un\'aiuola circolare ha un raggio di ' + r + ' m. Per recintare il bordo dell\'aiuola con una rete metallica, quanti m di rete servono? (Usa π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Circonferenza = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'La circonferenza di un cerchio è ' + H.fmt(c) + ' cm. Qual è il suo diametro in cm? (Usa π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diametro = circonferenza ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Una corda lunga ' + c + ' cm di filo di ferro formano esattamente un cerchio. Qual è il raggio di questo cerchio in cm? (Usa π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diametro = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; raggio = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Il diametro della ruota di una bicicletta è ' + d + ' cm. La ruota rotola in avanti per ' + turns + ' giri; quanti m percorre in totale? (Usa π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Distanza di 1 giro = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' giri = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (ricorda di convertire in m!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Quale delle seguenti affermazioni sulle proprietà del cerchio è [CORRETTA]?',
        'Nello stesso cerchio, il diametro è il doppio del raggio e il cerchio ha infiniti assi di simmetria',
        ['Il valore esatto di π è esattamente uguale a 3.14', 'Il valore di π di un cerchio grande è maggiore di quello di un cerchio piccolo', 'Il cerchio ha solo 4 assi di simmetria'],
        'Indipendentemente dalle dimensioni del cerchio, π è sempre un numero decimale infinito non periodico fisso (circa 3.14159…); 3.14 è solo un\'approssimazione. Il cerchio ha infiniti assi di simmetria.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Il diametro del cerchio grande è ' + d1 + ' cm, quello del cerchio piccolo è ' + d2 + ' cm. Di quanti cm la circonferenza del cerchio grande supera quella del cerchio piccolo? (Usa π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Differenza tra le circonferenze = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'La lancetta dei minuti di un orologio da parete è lunga ' + r + ' cm. Dopo 1 ora, quanti cm ha percorso la punta della lancetta? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'La lunghezza della lancetta corrisponde al raggio ' + r + ' cm; in 1 ora compie esattamente 1 giro completo: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Se il raggio di un cerchio diventa ' + k + ' volte più grande, quante volte più grande diventa la sua circonferenza?',
        k + ' volte', [(k * k) + ' volte', (k * 2) + ' volte', 'Resta invariato'],
        'Poiché C = 2πr, la circonferenza è direttamente proporzionale al raggio: se il raggio diventa ' + k + ' volte più grande, anche la circonferenza diventa ' + k + ' volte più grande (è l\'area a diventare ' + (k * k) + ' volte più grande!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Con un filo di ferro lungo ' + H.fmt(rope) + ' cm di corda di canapa avvolgono esattamente un tronco d\'albero circolare per ' + wraps + ' giri. Qual è il diametro della sezione del tronco in cm? (Usa π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Prima calcola la circonferenza di 1 giro: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; diametro = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Con un filo di ferro lungo ' + total + ' cm di corda avvolgono un barattolo cilindrico per ' + wraps + ' giri e avanzano ancora ' + extra + ' cm. Qual è il diametro della base del barattolo in cm? (Usa π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Prima sottrai la parte avanzata di ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm; diametro = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Prima sottrai la corda avanzata, poi dividi per il numero di giri' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Da un foglio rettangolare lungo ' + L + ' cm e largo ' + W + ' cm di cartoncino rettangolare si ritaglia il cerchio [PIÙ GRANDE] possibile. Qual è la circonferenza di questo cerchio in cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Il diametro del cerchio più grande è limitato dal lato più corto del rettangolo (larghezza ' + W + ' cm, non la lunghezza ' + L + ' cm)! Circonferenza = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Cerchio più grande in un rettangolo (diametro = larghezza)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Il raggio della rotella metrica (trundle wheel) è ' + r + ' cm; lungo una pista rettilinea percorre ' + H.fmt(distM) + ' m. Quanti giri completi compie la rotella? (Usa π = 22/7)',
        turns + ' giri', [(turns * 2) + ' giri', H.fmt(turns / 100) + ' giri', (turns + 10) + ' giri'],
        'Circonferenza di 1 giro = 2 × 35 × 22/7 = 220 cm = 2.2 m; numero di giri = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' giri (doppio tranello: dato il raggio + conversione m/cm).',
        { mode: 'word', trap: 'Raggio × 2 + uso misto di m e cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'La lancetta dei minuti di un grande orologio è lunga ' + r + ' cm. Dalle 14:00 alle 14: ' + mins + ' , di quanti cm si sposta la punta della lancetta? (Usa π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Trascorsi ' + mins + ' minuti corrispondono a ' + H.frac(mins, 60) + ' di giro; distanza = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Frazione di giro dai minuti sul quadrante' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Un filo di ferro che forma esattamente un quadrato di lato ' + side + ' cm viene raddrizzato e piegato a formare un cerchio. Qual è il diametro di questo cerchio in cm? (Usa π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'La lunghezza totale del filo resta invariata = ' + side + ' × 4 = ' + c + ' cm; diametro del cerchio = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Da quadrato a cerchio il perimetro resta invariato' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Come mostrato in figura, un cerchio è inscritto esattamente in un quadrato di lato ' + s + ' cm. Calcola la circonferenza di questo cerchio. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Il diametro del cerchio inscritto è uguale al lato del quadrato ' + s + ' cm (non al raggio!), circonferenza = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Lato del quadrato = diametro del cerchio inscritto' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Una corda lega strettamente insieme 2 lattine cilindriche con diametro di base di ' + d + ' cm ciascuna in un giro (escluso il nodo). Quanti cm di corda servono al minimo? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'I due semicerchi alle estremità formano insieme esattamente 1 circonferenza (' + H.fmt(H.rd(d * pi, 2)) + ' cm), e i due tratti dritti sopra e sotto misurano 1 diametro ciascuno (2 × ' + d + ' = ' + (2 * d) + ' cm), in totale ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Legare 2 lattine = 1 circonferenza + 2 diametri' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Un campo sportivo circolare ha una pista interna e una esterna concentriche distanti ' + gap + ' m tra loro (raggio interno 20 m). Dopo 1 giro completo, quanti m in più è lunga la pista esterna rispetto a quella interna? (Usa π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Il raggio esterno supera quello interno di ' + gap + ' m, differenza di perimetro = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (non dipende dal raggio interno di 20 m!).',
        { mode: 'word', trap: 'Differenza tra cerchi concentrici = 2π × larghezza' });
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
      return H.mkQ(1, 'Il diametro di un semicerchio è ' + d + ' cm. Calcola la [LUNGHEZZA DELL\'ARCO] di questo semicerchio (escluso il diametro; usa π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Attenzione, il problema chiede solo la «lunghezza dell\'arco»: arco del semicerchio = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Come mostrato in figura, questo semicerchio ha diametro ' + d + ' cm; calcolane il [PERIMETRO]. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Perimetro del semicerchio = arco del semicerchio + diametro = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Come mostrato in figura, il raggio del semicerchio è ' + r + ' cm. Calcola il perimetro di questo semicerchio. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Perimetro del semicerchio = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (ricorda di aggiungere i due raggi, cioè il diametro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Come mostrato in figura, questo quarto di cerchio ha raggio ' + r + ' cm; calcolane il perimetro. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perimetro del quarto di cerchio = 1/4 circonferenza + 2 raggi = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Come mostrato in figura, una pista d\'atletica è formata da un rettangolo centrale e da due semicerchi alle estremità. I rettilinei sono lunghi ' + straight + ' m e la larghezza (diametro del semicerchio) è ' + d + ' m. Qual è la lunghezza totale di un giro di pista in m? (Usa π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'I due semicerchi formano 1 circonferenza intera (' + d + ' × 22/7 = ' + c + ' m), più i due rettilinei superiore e inferiore (' + straight + ' × 2 = ' + (2 * straight) + ' m), in totale ' + ans + ' m (non sommare i diametri tratteggiati!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Una pizza rotonda (raggio ' + r + ' cm) ha perso 1/4 tagliato via. Qual è il perimetro dei 3/4 di pizza rimanenti in cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perimetro = 3/4 circonferenza + i due raggi del taglio = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Un settore circolare con angolo al centro di 60° e raggio ' + r + ' cm: qual è la lunghezza del suo arco in cm? (Usa π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 di cerchio; lunghezza dell\'arco = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Un settore circolare con angolo al centro di 120° e raggio ' + r + ' cm: qual è il suo [PERIMETRO] in cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 di circonferenza = ' + H.fmt(arc) + ' cm; aggiungendo i due raggi ' + (2 * r) + ' cm, perimetro = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Un portale ad arco è formato in basso da un rettangolo largo ' + d + ' cm e alta ' + sideH + ' cm e in alto da un semicerchio di diametro ' + d + ' cm. Calcola il perimetro esterno dell\'intero portale. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Il perimetro esterno comprende: l\'arco del semicerchio (' + H.fmt(arc) + ') + i due lati dritti (' + (2 * sideH) + ') + la base (' + d + ')= ' + H.fmt(ans) + ' cm (le giunzioni interne non vanno contate due volte).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Un contadino appoggia a un muro dritto una recinzione per delimitare un orto semicircolare di diametro ' + d + ' m (il lato lungo il muro non ha bisogno di recinzione). Quanti metri di recinzione servono? (Usa π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Il diametro è già lungo il muro, serve solo la lunghezza dell\'arco semicircolare: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Unendo alle estremità due archi semicircolari entrambi di diametro ' + d + ' cm si forma una curva a forma di «S». Quanto è lunga in totale questa curva in cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Due archi semicircolari uguali insieme formano esattamente 1 circonferenza completa: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Tagliando lungo il diametro un cartoncino circolare di diametro ' + d + ' cm si ottengono due semicerchi. Di quanti cm AUMENTA la somma dei perimetri dei due semicerchi rispetto alla circonferenza originale?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (la somma dei perimetri non cambia)', (d / 2) + ' cm'],
        'Con un taglio si aggiungono «due diametri» come bordi di taglio, quindi la somma dei perimetri aumenta di 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Il raggio di una tavoletta di legno semicircolare è ' + r + ' cm. Qual è il suo perimetro in cm? (Usa π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Trappola n. 1 della 6ª classe! Al perimetro del semicerchio bisogna aggiungere il «diametro (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (aggiungere solo 1 raggio o dimenticare il diametro fa sbagliare tutto l\'esercizio).',
        { mode: 'mc', trap: 'Perimetro del semicerchio: aggiungere il diametro (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Il perimetro di un semicerchio è ' + H.fmt(p) + ' cm. Calcola il raggio di questo semicerchio. (Usa π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Perimetro del semicerchio = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (non dividere direttamente per π!).',
        { mode: 'word', trap: 'Trovare il raggio noto il perimetro del semicerchio (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Un\'atleta corre intorno a una pista standard con rettilinei lunghi 90 m e due semicerchi alle estremità di diametro 70 m per ' + laps + ' giri. Quanti CHILOMETRI ha percorso in totale? (Usa π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 giro = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' giri = ' + (400 * laps) + ' m = ' + totalKm + ' km (attenzione a convertire i metri in km: ÷ 1000!).',
        { mode: 'word', trap: 'Più giri di pista + trappola conversione da m a km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Una figura è delimitata in alto da 1 grande arco semicircolare di diametro ' + D + ' cm e in basso da 2 piccoli archi semicircolari ciascuno di diametro ' + (D / 2) + ' cm (senza lati dritti). Qual è il perimetro di questa figura in cm? (Usa π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Arco semicircolare grande = ' + (ans / 2) + ' cm; i due piccoli archi semicircolari insieme formano esattamente 1 circonferenza di diametro ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm; perimetro totale = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Arco semicircolare grande + due archi piccoli (senza diametri)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Considera un DIAMETRO di ' + d + ' cm: da una pizza rotonda si taglia un settore circolare con angolo al centro di 90°. Qual è il perimetro di questa fetta in cm? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'Il testo fornisce il diametro ' + d + ' cm (raggio ' + r + ' cm): lunghezza dell\'arco = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, più i due raggi (in totale ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Dato il diametro, calcolare il perimetro del settore di 90°' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Per calcolare il PERIMETRO ESTERNO di una pista standard formata da un rettangolo e due semicerchi a destra e a sinistra, quale formula è corretta? (Sia L la lunghezza del rettilineo e D il diametro del semicerchio)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'I due diametri interni della pista sono dentro la figura e non fanno parte del perimetro esterno, quindi basta calcolare «1 circonferenza completa (πD) + 2 rettilinei (2L)».',
        { mode: 'mc', trap: 'Non includere le giunzioni interne nel perimetro esterno' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Un ventaglio di carta ha la forma di «un quarto di corona circolare», con raggio maggiore 14 cm e raggio minore 7 cm. Calcola il perimetro di questo ventaglio. (Usa π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Arco esterno = 2×14×22/7÷4 = 22 cm; arco interno = 2×7×22/7÷4 = 11 cm; i due lati dritti misurano ciascuno (14 − 7) = 7 cm, per un totale di 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Perimetro settore di corona = arco esterno + arco interno + 2×spessore' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Usando i quattro lati di un quadrato di lato ' + s + ' cm come diametri, si disegnano verso l\'esterno 4 semicerchi formando un fiore a quattro petali. Calcola il PERIMETRO ESTERNO del fiore. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Il perimetro esterno è formato solo da 4 archi semicircolari (= 2 circonferenze complete); i quattro lati del quadrato sono interni e non si contano! Perimetro = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Perimetro esterno del fiore a 4 petali = 2 circonferenze (escluso il quadrato interno)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Come mostrato in figura, il raggio del cerchio è ' + r + ' cm. Calcola l\'area di questo cerchio. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Area del cerchio = π × raggio × raggio = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (non scrivere cm!).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Come mostrato in figura, il diametro del cerchio è ' + d + ' cm. Calcola l\'area di questo cerchio. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Calcola prima il raggio: ' + d + ' ÷ 2 = ' + r + ' cm; area = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Il raggio di una vasca circolare è ' + r + ' m. Qual è l\'area della sua superficie d\'acqua in m²? (Usa π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Area = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Come mostrato in figura, il raggio del semicerchio è ' + r + ' cm. Calcola l\'area di questo semicerchio. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Area del semicerchio = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (per l\'area non si aggiunge il diametro!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Come mostrato in figura, dato un raggio di ' + r + ' cm, calcola l\'area di questo quarto di cerchio. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Area del quarto di cerchio = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Come mostrato in figura, una corona circolare concentrica ha il raggio maggiore di ' + R + ' cm e il raggio minore di ' + r + ' cm. Calcola l\'area della corona circolare colorata. (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Area della corona circolare = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (attenzione a non calcolare erroneamente π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Dividendo un cerchio di raggio ' + r + ' cm in molti piccoli settori uguali e ricomponendoli in un rettangolo approssimato, a cosa si avvicinano rispettivamente la «lunghezza» e la «larghezza» di questo rettangolo?',
        'Lunghezza = metà circonferenza (πr), larghezza = raggio (r)',
        ['Lunghezza = intera circonferenza (2πr), larghezza = raggio (r)', 'Lunghezza = diametro (2r), larghezza = raggio (r)', 'Lunghezza = metà circonferenza (πr), larghezza = diametro (2r)'],
        'Ricostruito il rettangolo, i lati superiore e inferiore sono formati ciascuno da mezza circonferenza, quindi lunghezza = πr e larghezza = r; da qui si ricava area del cerchio = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'La circonferenza di un\'aiuola circolare è ' + H.fmt(c) + ' m. Qual è la sua area in m²? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Passaggi: (1) raggio = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) area = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Come mostrato in figura, il lato del quadrato è ' + s + ' cm e al suo interno è inscritto il cerchio più grande possibile. Calcola l\'area della parte ombreggiata in grigio. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Area ombreggiata = area del quadrato − area del cerchio = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Dato un raggio di ' + r + ' cm e un angolo al centro di ' + deg + ' °, calcola l\'area del settore circolare. (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Area del settore circolare = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Come mostrato in figura, un campo sportivo è composto al centro da una parte lunga ' + L + ' m e largo ' + d + ' m a forma di rettangolo e da due semicerchi a destra e a sinistra. Calcola l\'area dell\'intero campo sportivo. (Usa π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'I due semicerchi alle estremità formano 1 cerchio di raggio 7 m (154 m²) + il rettangolo centrale (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Una pecora è legata con una corda lunga ' + rope + ' m a un paletto al centro di un grande prato pianeggiante. Qual è l\'area massima di erba che la pecora può mangiare? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'La lunghezza della corda ' + rope + ' m corrisponde al raggio del cerchio: area = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Se il diametro di un cerchio diventa ' + k + ' volte più grande, quante volte più grande diventa la sua AREA?',
        (k * k) + ' volte', [k + ' volte', (k * 2) + ' volte', (k * k * k) + ' volte'],
        'L\'area è proporzionale al quadrato del raggio (o del diametro)! Quando diventa ' + k + ' volte più grande, l\'area diventa ' + k + ' × ' + k + ' = ' + (k * k) + ' volte più grande (non confondere con la circonferenza scegliendo ' + k + ' volte).',
        { mode: 'mc', trap: 'L\'area varia con il quadrato del raggio (k² volte)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Intorno a una vasca circolare di raggio ' + r + ' m è stato costruito un sentiero ad anello largo ' + road + ' m. Qual è l\'area di questo sentiero in m²? (Usa π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Calcola prima il raggio esterno R = ' + r + ' + ' + road + ' = ' + R + ' m; area del sentiero = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Raggio esterno della corona = raggio interno + larghezza del sentiero' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Nel calcolare l\'area di un cerchio di raggio ' + r + ' cm, ' + H.pick(H.NAMES) + ' ha sbagliato calcolando «3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». Di quanti cm² la risposta corretta supera la sua? (Usa π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Area corretta del cerchio = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², che supera la circonferenza calcolata per errore di ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Distinguere r² (area) da 2r (circonferenza)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Dopo aver diviso un cerchio in parti uguali e averlo ricomposto in un rettangolo approssimato, si nota che il perimetro di questo rettangolo SUPERA la circonferenza originale di ' + (2 * r) + ' cm. Qual era l\'area del cerchio originale in cm²? (Usa π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'I due lati corti aggiunti formando il rettangolo sono esattamente «2 raggi»! Quindi r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, area del cerchio = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Perimetro extra del rettangolo = 2r per trovare l\'area' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'All\'interno di un cerchio di diametro ' + d + ' cm, si disegna il quadrato PIÙ GRANDE possibile (la diagonale è il diametro). Qual è l\'area della parte restante del cerchio fuori dal quadrato in cm²? (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Area del cerchio = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; il quadrato inscritto si può dividere in due triangoli di base ' + d + ' e altezza ' + r + ' , con area = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; rimanente = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Area del quadrato massimo nel cerchio = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Con tre fili di ferro della stessa identica lunghezza si formano un cerchio, un quadrato e un rettangolo. Quale figura ha l\'area MAGGIORE?',
        'Cerchio', ['Quadrato', 'Rettangolo', 'Le tre figure hanno la stessa area'],
        'Teorema isoperimetrico: a parità di perimetro, più lati ha un poligono regolare, maggiore è la sua area, e il cerchio ha l\'area massima (cerchio > quadrato > rettangolo).',
        { mode: 'mc', trap: 'Confronto di aree a parità di perimetro (il cerchio è il maggiore)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'All\'interno di un quadrato di lato ' + r + ' cm, facendo centro in due vertici opposti e usando ' + r + ' cm come raggio, si disegnano due quarti di cerchio che si sovrappongono formando una zona ombreggiata a «foglia». Calcola l\'area ombreggiata della foglia. (Usa π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Classico problema sulle aree sovrapposte! Foglia sovrapposta = 2 × area del quarto di cerchio − area del quadrato = area del semicerchio − area del quadrato = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Area della foglia sovrapposta (semicerchio − quadrato)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'L\'area di un quadrato è ' + sq + ' cm². Se si disegna un cerchio usando il lato di questo quadrato come raggio, qual è l\'area di questo cerchio in cm²? (Usa π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Strategia di sostituzione diretta: area del quadrato = lato × lato = r² = ' + sq + ' cm²! Non serve trovare r, basta sostituire direttamente in area del cerchio = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Sostituzione diretta di r² per l\'area del cerchio' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Un autobus ha percorso in autostrada ' + d + ' km in ' + t + ' ore. Qual è la velocità media dell\'autobus in km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Velocità = distanza ÷ tempo = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' A una velocità di ' + v + ' m/s si corre su una pista di atletica per ' + t + ' secondi. Quanti metri si percorrono in totale?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Distanza = velocità × tempo = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Un traghetto naviga a ' + v + ' km/h per ' + H.fmt(d) + ' km, quante ore impiega?',
        H.fmt(t) + ' ore', [H.fmt(t + 1) + ' ore', H.fmt(d * v) + ' ore', H.fmt(H.rd(t / 2, 2)) + ' ore'],
        'Tempo = Distanza ÷ Velocità = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' ore.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Il grafico mostra il percorso in bicicletta di ' + H.pick(H.NAMES) + ': quanti minuti si è riposato (rimasto fermo) lungo il tragitto?',
        restMin + ' minuti', [Math.round(t1 * 60) + ' minuti', Math.round(t3 * 60) + ' minuti', '0 minuti'],
        'Nel grafico, il segmento orizzontale indica distanza invariata (riposo/fermo): da ' + t1 + ' ore a ' + t2 + ' ore, per un totale di ' + H.fmt(t2 - t1) + ' ore = ' + restMin + ' minuti.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'ore', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Osservando il grafico del percorso qui sotto, qual è la velocità media nelle prime ' + t1 + ' ore in km/h?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Nelle prime ' + t1 + ' ore ha percorso ' + d1 + ' km, velocità = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'ore', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Converti la velocità ' + ms + ' m/s in km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 ora = 3600 secondi, 1 km = 1000 metri: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Un treno della metropolitana viaggia alla velocità di ' + kmh + ' km/h; quanti metri percorre al secondo (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Un\'automobile viaggia alla velocità di ' + v + ' km/h per ' + mins + ' minuti; quanti chilometri ha percorso in totale?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Prima raggruppa ' + mins + ' minuti convertiti in ore: ' + mins + '/60 = ' + H.frac(mins, 60) + ' ore; distanza = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Due auto, A e B, partono contemporaneamente da due città distanti ' + d + ' km l\'una dall\'altra procedendo l\'una verso l\'altra; la velocità dell\'auto A è ' + v1 + ' km/h e la velocità dell\'auto B è ' + v2 + ' km/h. Dopo quante ore si incontrano?',
        t + ' ore', [(t + 1) + ' ore', H.fmt(H.rd(d / v1, 1)) + ' ore', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' ore'],
        'Tempo d\'incontro = Distanza totale ÷ Somma delle velocità = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' ore.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Un camion e un\'automobile partono contemporaneamente dalla stessa stazione nella stessa direzione; la velocità dell\'auto è ' + v1 + ' km/h e la velocità del camion è ' + v2 + ' km/h，' + t + ' ore dopo, quanti chilometri distano i due veicoli?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Distanza nella stessa direzione = (Differenza di velocità) × Tempo = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Quattro compagni partecipano alla finale dei 100 metri piani con i seguenti risultati: quale compagno è stato il PIÙ VELOCE?',
        'Leonardo: 14.8 secondi',
        ['Lorenzo: 15.4 secondi', 'Mattia: 16.1 secondi', 'Federico: 15.05 secondi'],
        'A parità di distanza, minor tempo significa maggiore velocità! 14.8 secondi è il tempo minore, quindi Leonardo è il più veloce.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Un pullman parte da scuola alle 9:15 del mattino e arriva a destinazione alle 10:45 del mattino, percorrendo in totale ' + d + ' km; qual è la velocità media in km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Tempo di percorrenza = 10:45 − 9:15 = 1 ora e 30 minuti = 1.5 ore (non confonderlo con 1.3 ore!); velocità = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Un\'automobile viaggia dalla località A alla località B, distante ' + pack.d + ' km; all\'andata la velocità è di ' + pack.v1 + ' km/h e al ritorno torna ad A lungo la stessa strada a ' + pack.v2 + ' km/h. Qual è la velocità media dell\'intero viaggio andata e ritorno in km/h?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Attenzione all\'errore classico! Velocità media = Distanza totale ÷ Tempo totale; non fare mai semplicemente (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Distanza totale = ' + (pack.d * 2) + ' km, tempo totale = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' ore, velocità media = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Velocità media andata e ritorno = Distanza totale ÷ Tempo totale' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Camminando da casa per ' + d + ' m fino a ' + H.pick(H.PLACES) + ' per prendere un libro e tornando subito a casa per la stessa strada, andata e ritorno richiedono in totale ' + tMin + ' minuti; quanti metri si percorrono in media al minuto?',
        ans + ' metri/minuto', [(ans / 2) + ' metri/minuto', (d * 2) + ' metri/minuto', (ans + 20) + ' metri/minuto'],
        'Quantità nascosta «andata e ritorno» = 2 tragitti! Distanza totale = ' + d + ' × 2 = ' + (d * 2) + ' m; velocità = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' metri/minuto.',
        { mode: 'fill', trap: 'Quantità nascosta: distanza andata e ritorno × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Osservando il grafico del percorso qui sotto (con una sosta di 1 ora lungo il tragitto), calcola la velocità media dell\'INTERO PERCORSO (dalla partenza all\'arrivo) in km/h.',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Il denominatore della velocità media totale deve includere il tempo di sosta! Distanza totale 24 km ÷ tempo totale 3 ore = 8 km/h (togliendo il tempo di sosta si otterrebbe erroneamente 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'ore', 'km'), trap: 'La velocità media totale deve includere il tempo di sosta' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Un\'automobile viaggia alla velocità di ' + v + ' km/h per 1 ora e 15 minuti; quanti chilometri percorre in totale?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Attenzione al sistema sessagesimale del tempo! 1 ora e 15 minuti = 1 e 15/60 = 1.25 ore (non 1.15 ore!); distanza = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 ora e 15 minuti = 1.25 ore (non 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Un ghepardo corre alla velocità di 25 m/s e un motoscafo naviga a 72 km/h. Quale dei due è più veloce e di quanti km/h?',
        'Il ghepardo è più veloce, di 18 km/h',
        ['Il motoscafo è più veloce, di 47 km/h', 'Hanno la stessa velocità', 'Il ghepardo è più veloce, di 10 km/h'],
        'Convertiamo prima tutto in km/h: ghepardo = 25 × 3.6 = 90 km/h, motoscafo = 72 km/h, quindi il ghepardo è più veloce di 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Confronto tra unità miste km/h e m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Un camion parte per primo a 40 km/h; dopo ' + H.fmt(leadH) + ' ore, un\'automobile parte dallo stesso punto sullo stesso percorso per inseguirlo a 60 km/h. Quante ore impiega l\'automobile per raggiungere il camion?',
        H.fmt(catchT) + ' ore', [H.fmt(H.rd(gap / vFast, 1)) + ' ore', H.fmt(catchT + leadH) + ' ore', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' ore'],
        'Il camion ha percorso in anticipo 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; ogni ora la distanza si riduce di (60 − 40) = 20 km; tempo di inseguimento = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' ore.',
        { mode: 'word', trap: 'Problema di inseguimento = Distanza di vantaggio ÷ Differenza di velocità' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Un treno lungo ' + train + ' m viaggia alla velocità di ' + v + ' m/s e attraversa completamente un ponte lungo ' + bridge + ' m (dall\'ingresso della motrice all\'uscita dell\'ultimo vagone); quanti secondi impiega in totale?',
        t + ' secondi', [(bridge / v) + ' secondi', ((bridge - train) / v) + ' secondi', (t + 5) + ' secondi'],
        'Problema classico del treno sul ponte: per passare completamente bisogna percorrere «lunghezza ponte + lunghezza treno» = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; tempo = ÷ ' + v + ' = ' + t + ' secondi.',
        { mode: 'word', trap: 'Distanza di attraversamento del ponte = lunghezza ponte + lunghezza treno' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Due città A e B distano 300 km; due auto partono contemporaneamente dalle due città l\'una verso l\'altra e si incontrano dopo 2.5 ore. Sapendo che la velocità media dell\'auto A è ' + v1 + ' km/h, qual è la velocità media dell\'auto B in km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Somma delle velocità delle due auto = 300 ÷ 2.5 = 120 km/h; velocità dell\'auto B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Problema d\'incontro: ricavare la velocità di un veicolo' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Quale dei seguenti angoli è un «angolo concavo» (reflex angle)?',
        ref + '°', ['90°', '135°', '180°'],
        'Un angolo concavo è maggiore di 180° e minore di 360°; 180° è un angolo piatto, 135° è un angolo ottuso, 90° è un angolo retto.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Come mostrato in figura, l\'angolo minore tra le due semirette misura ' + deg + ' °; calcola l\'ampiezza dell\'angolo concavo esterno a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Angolo giro = 360°, angolo concavo a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Come mostrato in figura, due angoli adiacenti su una retta misurano ' + deg + ' ° e a; calcola l\'ampiezza dell\'angolo a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'La somma di due angoli adiacenti su una retta è un angolo piatto di 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Come mostrato in figura, tre semirette si incontrano in un punto e due degli angoli misurano ' + d1 + ' ° e ' + d2 + ' °; calcola l\'ampiezza dell\'angolo a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'La somma degli angoli attorno allo stesso vertice = 360° (angolo giro): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Un angolo retto viene diviso da una semiretta in due angoli; uno di questi misura ' + d + ' °, quanti gradi misura l\'altro angolo?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Angolo retto = 90°, l\'altro angolo = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'Di pomeriggio, alle ' + hr + ' in punto, quanti gradi misura l\'angolo minore formato dalle lancette delle ore e dei minuti sull\'orologio?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Ogni tacca oraria dell\'orologio = 360° ÷ 12 = 30°; alle ' + hr + ' in punto corrispondono a ' + Math.min(hr, 12 - hr) + ' quadretti = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Ordina i seguenti angoli dal più piccolo al più grande (punteggio solo se tutti corretti): angolo piatto, angolo concavo, angolo ottuso, angolo retto',
        'angolo retto < angolo ottuso < angolo piatto < angolo concavo',
        ['angolo retto < angolo piatto < angolo ottuso < angolo concavo', 'angolo ottuso < angolo retto < angolo piatto < angolo concavo', 'angolo retto < angolo ottuso < angolo concavo < angolo piatto'],
        'angolo retto = 90° < angolo ottuso (90°–180°) < angolo piatto = 180° < angolo concavo (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Due angoli interni di un triangolo misurano rispettivamente ' + a + ' ° e ' + b + ' °; quanti gradi misura il terzo angolo interno?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Somma degli angoli interni di un triangolo = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'L\'angolo al vertice di un triangolo isoscele misura ' + top + ' °; quanti gradi misura ciascun angolo alla base?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'I due angoli alla base sono uguali: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Tre angoli interni di un quadrilatero misurano rispettivamente ' + a + '°, ' + b + ' ° e ' + c + ' °; quanti gradi misura il quarto angolo interno?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Somma degli angoli interni di un quadrilatero = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'angolo piatto (180°)' : (k === 3 ? '270° (angolo concavo)' : 'angolo giro (360°)');
      return H.mkQ(1, k + ' angoli retti uniti insieme equivalgono a quanti gradi?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Ogni angolo retto è 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'nord', deg: 135, dir: 'in senso orario', ans: 'sud-est', w: ['nord-est', 'sud-ovest', 'est'] },
        { from: 'est', deg: 225, dir: 'in senso orario', ans: 'nord-ovest', w: ['sud-ovest', 'nord-est', 'ovest'] },
        { from: 'sud', deg: 135, dir: 'in senso antiorario', ans: 'nord-est', w: ['nord-ovest', 'sud-est', 'est'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Inizialmente rivolto verso ' + pack.from + '，' + pack.dir + ' ruota di ' + pack.deg + '°(' + (pack.deg / 45) + ' ottavi di angolo giro); verso quale direzione è rivolto ora?',
        pack.ans, pack.w, 'Ogni rotazione di 45° sposta di 1 settore su 8; ruotando di ' + pack.deg + ' ° ci si sposta di ' + (pack.deg / 45) + ' settori fino a ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Misurando con il goniometro un «angolo ottuso» chiaramente maggiore di un angolo retto, è stata letta per errore l\'altra scala scrivendo « ' + wrong + ' °». Qual è la misura corretta di questo angolo?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Le scale interna ed esterna del goniometro sono supplementari (somma 180°)! Poiché l\'angolo è ottuso, la lettura corretta = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Lettura errata tra scala interna ed esterna del goniometro' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Allineando un lato dell\'angolo alla tacca di ' + s + ' ° della scala interna del goniometro, l\'altro lato punta alla tacca di ' + e + ' ° della scala interna; quanti gradi misura questo angolo?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Quando non è allineato allo 0°, non si può leggere direttamente ' + e + ' °! La misura dell\'angolo = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Goniometro non allineato allo zero: occorre sottrarre' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Di mattina, alle ' + hr + ' in punto, quanti gradi misura l\'angolo concavo formato dalle lancette delle ore e dei minuti?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Leggi bene: «angolo concavo» (>180°)! Angolo minore = ' + hr + ' × 30° = ' + small + ' °, angolo concavo = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Calcolare l\'angolo concavo sull\'orologio invece dell\'angolo minore' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Quando si misura un angolo concavo con un normale goniometro a semicerchio, si misura prima l\'angolo interno minore di ' + small + ' °, quanti gradi misura quindi l\'angolo concavo?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Metodo corretto per l\'angolo concavo: 360° − angolo minore = 360° − ' + small + '° = ' + (360 - small) + ' ° (non sommare 180° per errore!).',
        { mode: 'fill', trap: 'Angolo concavo = 360° − angolo minore (non 180° + angolo minore)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Alle 3:30 la lancetta dei minuti indica il 6 (180°), quella delle ore è esattamente a metà tra il 3 e il 4 (105°), angolo formato = 180° − 105° = 75° (mai 90°!)' },
        { t: '2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Alle 2:30 la lancetta dei minuti indica il 6 (180°), quella delle ore è esattamente a metà tra il 2 e il 3 (75°), angolo formato = 180° − 75° = 105°' },
        { t: '1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Alle 1:30 la lancetta dei minuti indica il 6 (180°), quella delle ore è esattamente a metà tra l\'1 e il 2 (45°), angolo formato = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Quando l\'orologio segna le « ' + pack.t + ' », quanti gradi misura l\'angolo minore tra la lancetta delle ore e quella dei minuti?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Alla mezz\'ora la lancetta delle ore si è spostata di 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Tre angoli adiacenti su una linea retta misurano rispettivamente a, 2a e ' + extra + ' °, calcola l\'ampiezza dell\'angolo «2a»:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, quindi a = ' + a + ' °; attenzione: il problema chiede 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Equazione dell\'angolo piatto + chiede 2a e non a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Due rette si intersecano in un punto, formando quattro angoli. Sapendo che uno degli angoli acuti misura ' + a + ' °, quanti gradi misurano rispettivamente l\'angolo ottuso adiacente e l\'angolo opposto al vertice?',
        'Angolo ottuso adiacente ' + (180 - a) + ' °, angolo opposto al vertice ' + a + '°',
        ['Angolo ottuso adiacente ' + a + ' °, angolo opposto al vertice ' + (180 - a) + '°', 'Angolo ottuso adiacente ' + (90 + a) + ' °, angolo opposto al vertice ' + a + '°', 'Entrambi misurano ' + (180 - a) + '°'],
        'Due rette che si intersecano: gli angoli opposti al vertice sono uguali (' + a + ' °), due angoli adiacenti sulla stessa retta sono supplementari (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Angoli opposti al vertice e angoli supplementari adiacenti' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Piegando verso l\'alto una striscia di carta rettangolare lungo la linea di piega, la piega forma con il bordo inferiore un angolo di ' + fold + ' °; poiché i due angoli sovrapposti sono perfettamente uguali, quanti gradi misura la parte restante non coperta dell\'angolo piatto?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'La piegatura forma sul bordo inferiore due angoli uguali di ' + fold + ' °, l\'angolo restante = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Angoli uguali nascosti nella piegatura della carta (sottrai 2 volte l\'angolo)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Quale delle seguenti affermazioni definisce più accuratamente la «tassellazione» (pavimentazione)?',
        'Quando si ricopre un piano con figure, non ci sono spazi vuoti né sovrapposizioni tra le figure',
        ['Possono esserci piccoli spazi vuoti tra le figure, purché siano ordinate', 'Le figure devono essere tutte quadrati', 'Le figure possono sovrapporsi l\'una sull\'altra'],
        'Due condizioni fondamentali della tassellazione: senza spazi vuoti e senza sovrapposizioni.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Un pentagono regolare', 'Ettagono regolare', 'Un ottagono regolare', 'Decagono regolare']);
      return H.mkQ(1, 'Quale dei seguenti poligoni regolari [NON] può tassellare il piano da solo?',
        bad, ['Triangolo equilatero', 'Quadrato', 'Un esagono regolare'],
        'Solo i poligoni regolari il cui angolo interno divide esattamente 360° (triangolo equilatero 60°, quadrato 90°, esagono regolare 120°) possono tassellare da soli!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Quando si tassella con poligoni identici, quanti gradi deve misurare la somma di tutti gli angoli interni che si incontrano in ogni vertice comune?',
        '360°', ['180°', '270°', '90°'],
        'Per circondare un vertice comune senza spazi vuoti né sovrapposizioni, la somma degli angoli interni deve essere esattamente un angolo giro di 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Ogni angolo interno di un triangolo equilatero misura 60°; quando si tassella il piano con esso, quanti triangoli equilateri si incontrano in ogni vertice comune?',
        '6 numeri', ['3', '4 numeri', '5 numeri'],
        '360° ÷ 60° = 6.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'L\'alveare delle api è formato da una tassellazione di esagoni regolari; ogni angolo interno di un esagono regolare misura 120°, quanti esagoni regolari si uniscono in ogni vertice?',
        '3', ['4 numeri', '6 numeri', '5 numeri'],
        '360° ÷ 120° = 3 (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Quale delle seguenti affermazioni sulla tassellazione con i triangoli è corretta?',
        'Qualsiasi triangolo (compreso il triangolo scaleno) può tassellare il piano da solo',
        ['Solo il triangolo equilatero può tassellare da solo', 'Solo il triangolo rettangolo e il triangolo equilatero possono tassellare', 'Il triangolo ottusangolo non può tassellare da solo'],
        'Due triangoli identici qualsiasi capovolti e uniti formano un parallelogramma, e qualsiasi parallelogramma può tassellare; quindi «qualsiasi triangolo» può tassellare (somma degli angoli interni 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Tra le seguenti quattro figure, quale [NON] può tassellare il piano da sola?',
        'Cerchio', ['Quadrilatero convesso irregolare', 'Trapezio', 'Parallelogramma'],
        'Qualsiasi quadrilatero (somma degli angoli interni 360°) può unire i suoi quattro angoli diversi in un punto per tassellare; il cerchio ha il bordo curvo, quindi toccandosi lascia sempre spazi vuoti e non può tassellare.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Ogni angolo interno di un pentagono regolare misura 108°. Unendo 3 pentagoni regolari nello stesso vertice, rimane uno spazio vuoto di quanti gradi?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, la differenza rispetto all\'angolo giro di 360° è 360° − 324° = 36° (mettendone un 4° si supererebbero i 360° sovrapponendosi), quindi non può tassellare da solo!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Unendo 2 quadrati (ogni angolo 90°) e alcuni triangoli equilateri (ogni angolo 60°) nello stesso vertice per una tassellazione mista, quanti triangoli equilateri servono in quel vertice?',
        '3', ['2 monete', '4 numeri', '1 moneta'],
        '2 × 90° = 180°, restano 360° − 180° = 180°, 180° ÷ 60° = 3 triangoli equilateri.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Ogni angolo interno di un ottagono regolare misura 135°. Nella tassellazione mista delle piastrelle di un centro commerciale, ogni vertice ha 2 ottagoni regolari e 1 poligono regolare: che forma ha questo poligono regolare?',
        'Quadrato (angolo interno 90°)', ['Triangolo equilatero (angolo interno 60°)', 'Pentagono regolare (angolo interno 108°)', 'Esagono regolare (angolo interno 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, e 90° corrisponde al quadrato!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'In un vertice di una tassellazione mista sono già stati messi 2 esagoni regolari (ogni angolo interno 120°); quanti triangoli equilateri (ogni angolo interno 60°) bisogna aggiungere per completare 360°?',
        '2 monete', ['1 moneta', '3', '4 numeri'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 triangoli equilateri.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Da un quadrato si ritaglia una figura curva sul lato sinistro e la si [trasla] incollandola sul lato destro per formare una nuova figura. Questa nuova figura può tassellare il piano da sola?',
        'Sì, perché i bordi concavi e convessi a sinistra e a destra combaciano perfettamente senza spazi vuoti',
        ['No, perché non è più un poligono regolare', 'No, perché le linee curve non possono assolutamente tassellare', 'Può tassellare solo insieme ai triangoli'],
        'Una figura creata per traslazione e ricomposizione conserva interamente area e periodicità d\'incastro, i lati sinistro e destro si completano perfettamente e può tassellare da sola (principio delle tassellazioni di Escher).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'La maestra distribuisce agli alunni quattro gruppi di piastrelle: A (rombo), B (trapezio rettangolo), C (triangolo scaleno), D (pentagono regolare). Tra questi, [quanti gruppi] possono tassellare il piano da soli?',
        '3 gruppi (A, B, C)', ['1 gruppo (solo A)', '2 gruppi (A, B)', '4 gruppi (tutti quanti)'],
        'Qualsiasi triangolo e qualsiasi quadrilatero (inclusi rombo e trapezio) può tassellare da solo! Solo il pentagono regolare (108° non divide 360°) non può, quindi in totale 3 gruppi.',
        { mode: 'mc', trap: 'Qualsiasi triangolo e quadrilatero può tassellare' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Ogni angolo interno di un dodecagono regolare misura 150°. Unendo 2 dodecagoni regolari nello stesso vertice e aggiungendo 1 poligono regolare per tassellare esattamente, qual è questo poligono regolare?',
        'Triangolo equilatero (60°)', ['Quadrato (90°)', 'Esagono regolare (120°)', 'Impossibile tassellare'],
        '360° − 2 × 150° = 60°, ci sta esattamente 1 triangolo equilatero!',
        { mode: 'mc', trap: 'Tassellazione mista 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Quale delle seguenti affermazioni sulla tassellazione è [ERRATA]?',
        'Solo i poligoni regolari con tutti i lati uguali possono tassellare il piano da soli',
        ['Esagoni regolari e triangoli equilateri possono formare una tassellazione mista', 'I triangoli rettangoli ottenuti tagliando un rettangolo lungo la diagonale possono tassellare', 'I cerchi non possono tassellare il piano senza spazi vuoti'],
        'Leggi bene per trovare l\'opzione [ERRATA]! Rettangoli, parallelogrammi, qualsiasi trapezio e qualsiasi triangolo non sono poligoni regolari, ma tutti possono tassellare da soli!',
        { mode: 'mc', trap: 'Lettura attenta della negazione «quale è errata»' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Un corridoio è lungo ' + (L / 100) + ' m e largo ' + (W / 100) + ' m; usando piastrelle quadrate di lato ' + s + ' cm per tassellare tutto il pavimento, quante piastrelle servono in totale?',
        cnt + ' biscotti', [((L * W) / s) + ' biscotti', (cnt / 10) + ' biscotti', (cnt * 10) + ' biscotti'],
        'Prima converti i metri in centimetri: lunghezza ' + L + ' cm ÷ 30 = ' + (L / s) + ' piastrelle; larghezza ' + W + ' cm ÷ 30 = ' + (W / s) + ' piastrelle, in totale ' + cnt + ' piastrelle (attenzione a non mescolare metri e centimetri!).',
        { mode: 'word', trap: 'Tassellazione con piastrelle + conversione metri-centimetri' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Una piastrella colorata ha in ogni vertice 1 esagono regolare (120°), 2 quadrati (ciascuno 90°) e 1 poligono regolare sconosciuto uniti senza spazi vuoti; quanti gradi misura ogni angolo interno di questo poligono regolare sconosciuto?',
        '60° (triangolo equilatero)', ['90° (quadrato)', '120° (esagono regolare)', '45°'],
        '360° − 120° − 90° × 2 = 60°, è un triangolo equilatero!',
        { mode: 'fill', trap: 'Tassellazione mista di tre figure: ricavare l\'angolo interno' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Gli angoli interni di un parallelogramma misurano rispettivamente ' + a + ' ° e ' + b + ' °. Quando si tassella con esso, ogni vertice è formato esattamente da 2 angoli di ' + a + ' ° e quanti angoli di ' + b + ' °?',
        '2 monete', ['1 moneta', '3', '4 numeri'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, quindi servono 2 angoli di ' + b + ' °.',
        { mode: 'fill', trap: 'Angoli adiacenti supplementari del parallelogramma formano 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Quale dei seguenti gruppi di poligoni regolari [NON] riesce a formare esattamente 360° in un singolo vertice per tassellare?',
        '2 pentagoni regolari (108°) + 1 ottagono regolare (135°)',
        ['1 esagono regolare (120°) + 4 triangoli equilateri (60°)', '2 ottagoni regolari (135°) + 1 quadrato (90°)', '2 dodecagoni regolari (150°) + 1 triangolo equilatero (60°)'],
        'Verifica uno per uno la somma degli angoli interni: 2 × 108° + 135° = 351° ≠ 360° (mancano 9°, rimane uno spazio vuoto), mentre gli altri tre danno tutti esattamente 360°!',
        { mode: 'mc', trap: 'Verifica della somma degli angoli interni = 360° per più gruppi di poligoni regolari' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Una bacheca lunga 120 cm e larga 90 cm viene tassellata senza spazi usando fogli colorati a forma di triangolo rettangolo congruenti con cateti di 30 cm e 15 cm; quanti fogli triangolari servono in totale?',
        cnt + ' adesivi', [(cnt / 2) + ' adesivi', (cnt * 2) + ' adesivi', '24 fogli'],
        '2 triangoli rettangoli formano 1 rettangolo di 30 cm × 15 cm (450 cm²); area totale 10800 ÷ 225 = ' + cnt + ' adesivi.',
        { mode: 'word', trap: 'Conteggio della tassellazione unendo coppie di triangoli rettangoli in rettangoli' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Tagliando orizzontalmente un cilindro [parallelamente alla base], che forma ha la sezione ottenuta?',
        'Un cerchio della stessa dimensione della base', ['Rettangolo', 'Un\'ellisse', 'Triangolo'],
        'Tagliando un solido prismatico o cilindrico parallelamente alla base, forma e dimensione della sezione sono sempre identiche a quelle della base (cerchio).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Tagliando verticalmente un cilindro [perpendicolarmente alla base], che forma ha la sezione ottenuta?',
        'Rettangolo (o quadrato)', ['Cerchio', 'Triangolo', 'Trapezio'],
        'Tagliando perpendicolarmente alla base di un cilindro, la sezione è un rettangolo con lati opposti uguali e quattro angoli retti (un quadrato se l\'altezza è uguale alla corda).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['prisma a base triangolare', 'Triangolo'], ['prisma a base pentagonale', 'Pentagono'], ['prisma a base esagonale', 'Esagono']]);
      return H.mkQ(1, 'Tagliando orizzontalmente un ' + p[0] + ' parallelamente alla base, quali sono la forma e la dimensione della sezione ottenuta?',
        'Della stessa dimensione della base: ' + p[1], ['Più piccolo della base: ' + p[1], 'Rettangolo', 'Cerchio'],
        'Un prisma ha la stessa larghezza in alto e in basso; tagliandolo parallelamente alla base si ottiene sempre una sezione congruente alla base: ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Cono', 'Cerchio'], ['piramide a base quadrangolare', 'Quadrilatero'], ['piramide a base triangolare', 'Triangolo']]);
      return H.mkQ(1, 'Tagliando orizzontalmente un ' + p[0] + ' tagliato parallelamente alla base: che forma ha la sezione ottenuta e come è la sua dimensione rispetto alla base?',
        'Stessa forma della base: ' + p[1] + ', ma con area minore della base',
        ['Della stessa dimensione della base: ' + p[1], 'Più grande della base: ' + p[1], 'Rettangolo'],
        'Una piramide o un cono si restringe verso l\'alto; tagliando parallelamente alla base la forma resta uguale, ma più ci si avvicina al vertice più la sezione è piccola!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Tagliando con un piano una sfera piena da qualsiasi angolazione, che forma ha sempre la sezione ottenuta?',
        'Cerchio', ['Un\'ellisse', 'Semicerchio', 'Triangolo'],
        'Qualsiasi sezione piana di una sfera è sempre un cerchio, e la sezione passante per il centro della sfera ha l\'area massima.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Come mostrato in figura per lo sviluppo piano di un cilindro, a cosa corrisponde la «lunghezza» del rettangolo della superficie laterale rispetto alla base del cilindro?',
        'Alla circonferenza della base', ['Diametro della base', 'Raggio della base', 'Altezza del cilindro'],
        'Quando si arrotola il rettangolo laterale, la sua lunghezza avvolge esattamente una volta il cerchio di base, quindi è uguale alla circonferenza di base (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Come mostrato in figura, il cilindro ha diametro di base ' + d + ' cm e altezza ' + h + ' cm. Tagliando la superficie laterale lungo l\'altezza e distendendola, qual è la lunghezza di questo rettangolo in cm? (Usa π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Lunghezza del rettangolo laterale = circonferenza di base = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Una lattina di bibita cilindrica ha diametro di base ' + d + ' cm e alta ' + h + ' cm. La superficie laterale è completamente avvolta da un\'etichetta (senza sovrapposizioni); qual è l\'area dell\'etichetta in cm²? (Usa π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Area laterale = circonferenza di base × altezza = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Tagliando un cono retto verticalmente dal vertice fino al centro della base, quale figura si ottiene come sezione?',
        'Triangolo isoscele', ['Cerchio', 'Rettangolo', 'Trapezio'],
        'Tagliando il cono verticalmente attraverso il vertice, i due lati obliqui hanno uguale lunghezza e la base è il diametro: si ottiene sempre un triangolo isoscele.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Un cilindro ha diametro di base ' + d + ' cm e il suo sviluppo laterale forma esattamente un "quadrato". Qual è l\'altezza di questo cilindro in cm? (Usa π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Lo sviluppo laterale è un quadrato, cioè "altezza = circonferenza di base" = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Dopo aver aperto e disteso un cono, da quali due figure piane è formato il suo sviluppo piano?',
        '1 settore circolare e 1 cerchio', ['1 triangolo e 1 cerchio', '1 rettangolo e 2 cerchi', '2 settori circolari'],
        'Lo sviluppo piano della superficie laterale curva di un cono è un settore circolare, mentre la base è un cerchio.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Tagliando quale dei seguenti solidi parallelamente alla base a diverse altezze si ottengono sempre sezioni della STESSA identica dimensione?',
        'prisma a base esagonale', ['piramide a base quadrangolare', 'Cono', 'Sfera'],
        'Tutti i prismi e i cilindri sono uniformi dall\'alto al basso: tagliandoli parallelamente alla base a qualsiasi altezza si ottengono sezioni congruenti; coni, piramidi e sfere invece cambiano dimensione.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Tagliando un salame cilindrico con un taglio OBLIQUO (non parallelo alla base e senza toccare le due basi), che forma ha la sezione ottenuta?',
        'Un\'ellisse', ['Cerchio', 'Rettangolo', 'Trapezio'],
        'Trabocchetto frequente: tagliando un cilindro parallelamente alla base si ottiene un cerchio, ma tagliandolo obliquamente si ottiene sempre un\'ellisse!',
        { mode: 'mc', trap: 'Il taglio obliquo di un cilindro dà un\'ellisse (non un cerchio)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Tagliando un cubo con un unico taglio piano e dritto, quale delle seguenti forme di sezione è IMPOSSIBILE ottenere?',
        'Cerchio (o ettagono)', ['Triangolo equilatero', 'Rettangolo', 'Esagono'],
        'Un cubo ha solo 6 facce piane: un taglio dritto può attraversare al massimo 6 facce (al massimo un esagono), e tutti i lati sono dritti; non si potrà mai ottenere un cerchio o un ettagono!',
        { mode: 'mc', trap: 'La sezione di un cubo ha al massimo 6 lati ed è sempre formata da lati dritti' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Per costruire un cilindro usando un cartoncino rettangolare e due dischi circolari (senza sovrapposizioni né spazi vuoti), se il diametro di ciascun disco è 10 cm, quali dimensioni deve avere il cartoncino rettangolare? (Usa π = 3.14)',
        'Lunghezza 31.4 cm × larghezza 15 cm',
        ['Lunghezza 10 cm × larghezza 15 cm', 'Lunghezza 20 cm × larghezza 10 cm', 'Lunghezza 78.5 cm × larghezza 10 cm'],
        'Il rettangolo deve avere un lato esattamente uguale alla circonferenza 10 × 3.14 = 31.4 cm (78.5 è il trabocchetto dell\'area, 10 è il trabocchetto del diametro!).',
        { mode: 'mc', trap: 'Verifica dello sviluppo piano del cilindro: lunghezza = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Prendi un nastro lungo ' + L + ' cm e largo ' + w + ' cm e alta ' + h + ' cm viene segato trasversalmente in 2 pezzi perpendicolarmente alla lunghezza. Di quanti cm² è AUMENTATA l\'area totale?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Ogni taglio aggiunge "2 nuove sezioni"! Area della sezione = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², aumento di 2 × ' + (w * h) + ' = ' + inc + ' cm² (la lunghezza ' + L + ' cm è un dato superfluo).',
        { mode: 'fill', trap: 'Un taglio aggiunge l\'area di 2 sezioni' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Segando trasversalmente un tronco cilindrico con raggio di base 7 cm in 3 piccoli cilindri, di quanti cm² aumenta l\'area totale rispetto a quella iniziale? (Usa π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Doppio trabocchetto! Per ottenere 3 pezzi servono "2 tagli"; ogni taglio aggiunge 2 facce circolari, quindi si aggiungono 4 basi in totale: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'Tagliare in 3 pezzi = 2 tagli = 4 sezioni in più' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Una torta cilindrica ha raggio di base 10 cm e altezza 12 cm. Se si esegue un taglio dritto perpendicolare alla base passando per il centro del cerchio, qual è l\'area della sezione (rettangolo) in cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Trabocchetto nella lettura! Tagliando dritti per il centro, la larghezza del rettangolo è il "diametro" 20 cm (non il raggio 10 cm!), e l\'altezza è 12 cm: area della sezione = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Sezione passante per il centro del cilindro: larghezza = diametro (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Come mostrato in figura, una scatola cilindrica di latta con coperchio ha diametro di base 14 cm e altezza ' + h + ' cm. Quanti cm² di latta servono in totale per fabbricare questa scatola? (Usa π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Area laterale = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; le due basi = 2 × (22/7 × 7²) = 308 cm²; area totale = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Area totale del cilindro = area laterale + 2 × area di base' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Per costruire un portapenne cilindrico SENZA COPERCHIO in cartoncino con diametro di base 10 cm e altezza ' + h + ' cm, quanti cm² di cartoncino servono almeno? (Usa π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '"Senza coperchio" significa contare 1 sola base! Area laterale = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², più 1 base di 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Cilindro senza coperchio: si somma 1 sola area di base' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Durante una rotazione completa (360°) attorno al centro, quante volte un quadrato coincide con la figura originale (cioè qual è il suo ordine di simmetria rotazionale)?',
        'Ordine 4', ['Ordine 2', 'Ordine 1', 'Ordine 8'],
        'Un quadrato coincide con la figura originale ogni 90° di rotazione: 360° ÷ 90° = simmetria rotazionale di ordine 4.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Quanti assi di simmetria ha un rettangolo con lunghezza e larghezza diverse? Qual è il suo ordine di simmetria rotazionale?',
        '2 assi di simmetria, simmetria rotazionale di ordine 2',
        ['4 assi di simmetria, simmetria rotazionale di ordine 4', '2 assi di simmetria, simmetria rotazionale di ordine 4', '4 assi di simmetria, simmetria rotazionale di ordine 2'],
        'Le diagonali di un rettangolo (non quadrato) non sono assi di simmetria! Ha solo 2 assi di simmetria e coincide ogni 180°, quindi ha simmetria rotazionale di ordine 2.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Triangolo equilatero', 3], ['Un pentagono regolare', 5], ['Un esagono regolare', 6], ['Un ottagono regolare', 8]]);
      return H.mkQ(1, p[0] + ' che ordine di simmetria rotazionale ha? Quanti assi di simmetria ha?',
        p[1] + ' (ordine di simmetria rotazionale), ' + p[1] + ' assi di simmetria',
        [p[1] + ' (ordine di simmetria rotazionale), ' + (p[1] * 2) + ' assi di simmetria', 'simmetria rotazionale di ordine 2, ' + p[1] + ' assi di simmetria', 'ordine 1, ' + p[1] + ' assi di simmetria'],
        'Un poligono regolare di n lati ha sempre n assi di simmetria e simmetria rotazionale di ordine n (angolo minimo di rotazione = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Una figura con simmetria rotazionale di ordine ' + n + ' : di quanti gradi almeno deve ruotare in senso orario attorno al centro di rotazione per coincidere per la prima volta con la figura originale?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Angolo minimo di coincidenza = 360° ÷ ordine = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Un disegno a girandola coincide perfettamente con se stesso ogni ' + ang + ' ° di rotazione in senso orario attorno al centro; qual è il suo ordine di simmetria rotazionale?',
        fold + ' (ordine)', [(180 / ang) + ' (ordine)', (fold * 2) + ' (ordine)', ang + ' (ordine)'],
        'Ordine = 360° ÷ ' + ang + '° = ' + fold + ' (ordine).', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Quali sono le proprietà di simmetria di un "rombo" i cui quattro angoli non sono retti?',
        '2 assi di simmetria, simmetria rotazionale di ordine 2',
        ['4 assi di simmetria, simmetria rotazionale di ordine 4', '0 assi di simmetria, simmetria rotazionale di ordine 2', '2 assi di simmetria, nessuna simmetria rotazionale'],
        'Le due diagonali del rombo sono i suoi 2 assi di simmetria; inoltre coincide dopo una rotazione di 180°, quindi ha simmetria rotazionale di ordine 2.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Quale delle seguenti lettere maiuscole ha SIA simmetria assiale SIA simmetria rotazionale?',
        good, ['A', 'M', 'S'],
        'A e M hanno solo simmetria assiale; S ha solo simmetria rotazionale di ordine 2; ' + good + ' possiede sia simmetria assiale sia simmetria rotazionale di ordine 2 (infinito per O).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Quale delle seguenti lettere maiuscole ha simmetria rotazionale, ma NON ha assi di simmetria?',
        good, ['H', 'T', 'B'],
        good + ' coincide con la lettera originale dopo una rotazione di 180° (simmetria rotazionale di ordine 2), ma in qualunque modo la si pieghi le due metà non combaciano mai (0 assi di simmetria)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Quale delle seguenti affermazioni sulle proprietà di simmetria di un "trapezio isoscele" è corretta?',
        'Ha 1 asse di simmetria, non è una figura con simmetria rotazionale',
        ['Ha 2 assi di simmetria, simmetria rotazionale di ordine 2', 'Non ha assi di simmetria, simmetria rotazionale di ordine 2', 'Ha 1 asse di simmetria, simmetria rotazionale di ordine 2'],
        'Un trapezio isoscele combacia se piegato lungo la linea che unisce i punti medi delle due basi (1 asse di simmetria), ma ruotandolo di 180° si capovolge, quindi non ha simmetria rotazionale.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Quanti assi di simmetria ha un cerchio?',
        'Infiniti', ['4 lati', '2 lati', '360'],
        'Qualsiasi retta passante per il centro è un asse di simmetria del cerchio, quindi ce ne sono infiniti.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Triangolo isoscele (non equilatero)', 'Semicerchio', 'Trapezio isoscele', 'Stella a cinque punte regolare con una punta tagliata']);
      return H.mkQ(1, 'Quale delle seguenti figure piane NON è una figura con simmetria rotazionale?',
        bad, ['Parallelogramma', 'Un esagono regolare', 'Rettangolo'],
        bad + ' deve ruotare di 360° completi per coincidere per la prima volta con la figura originale (1 sola volta), quindi per definizione non è una figura con simmetria rotazionale.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'L\'emblema della bauhinia di Hong Kong è formato da 5 petali identici disposti in senso orario. Qual è il suo ordine di simmetria rotazionale? Ha assi di simmetria?',
        'Simmetria rotazionale di ordine 5, 0 assi di simmetria',
        ['Simmetria rotazionale di ordine 5, 5 assi di simmetria', 'Ordine 1, 5 assi di simmetria', 'Simmetria rotazionale di ordine 10, 5 assi di simmetria'],
        'I 5 petali curvi nello stesso verso coincidono ogni 72° di rotazione (ordine 5), ma poiché sono curvati tutti nello stesso verso, non combaciano piegandoli (0 assi di simmetria)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Un comune "parallelogramma" con i lati non tutti uguali e gli angoli non retti: quanti assi di simmetria ha e qual è il suo ordine di simmetria rotazionale?',
        '0 assi di simmetria, simmetria rotazionale di ordine 2',
        ['2 assi di simmetria, simmetria rotazionale di ordine 2', '2 assi di simmetria, nessuna simmetria rotazionale', '0 assi di simmetria, nessuna simmetria rotazionale'],
        'Uno degli errori di geometria più comuni! Un parallelogramma generico "non ha alcun asse di simmetria" (piegandolo non combacia), ma coincide dopo una rotazione di 180° (simmetria rotazionale di ordine 2)!',
        { mode: 'mc', trap: 'Parallelogramma: 0 assi di simmetria, simmetria rotazionale di ordine 2' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' dice: «Qualsiasi figura, ruotando di un giro completo di 360°, torna nella posizione iniziale, quindi tutte le figure hanno simmetria rotazionale.» La sua affermazione è corretta?',
        'No, una figura con simmetria rotazionale deve coincidere ALMENO 2 VOLTE durante un giro completo',
        ['Sì, ogni figura ha almeno simmetria rotazionale di ordine 1', 'No, deve avere almeno un asse di simmetria per avere simmetria rotazionale', 'Sì, basta che l\'area non cambi per avere simmetria rotazionale'],
        'Definizione matematica: una figura si dice dotata di simmetria rotazionale solo se coincide con la figura originale 2 O PIÙ VOLTE durante una rotazione completa (360°) attorno a un punto fisso.',
        { mode: 'mc', trap: 'Definizione di simmetria rotazionale: coincide >= 2 volte in un giro completo' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Piegando un rettangolo lungo 10 cm e largo 6 cm lungo una delle sue diagonali, le due parti combaciano perfettamente? Questa diagonale è un asse di simmetria?',
        'Non combaciano perfettamente: la diagonale NON è un asse di simmetria del rettangolo',
        ['Sì, combaciano perfettamente perché i due triangoli sono congruenti', 'Sì, combaciano perfettamente: il rettangolo ha 4 assi di simmetria', 'Non combaciano, perché il rettangolo non ha assi di simmetria'],
        'Anche se la diagonale divide il rettangolo in due triangoli congruenti, piegandolo i vertici non si sovrappongono! Solo le diagonali del quadrato sono assi di simmetria.',
        { mode: 'mc', trap: 'La diagonale del rettangolo non è un asse di simmetria' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Quale delle seguenti affermazioni sulla classificazione dei quadrilateri (scuola primaria di Hong Kong) e sulla loro simmetria è CORRETTA?',
        'Tutti i quadrati sono rettangoli e rombi particolari, e hanno simmetria rotazionale di ordine 4',
        ['Tutti i parallelogrammi non hanno assi di simmetria', 'Tutti i triangoli isosceli hanno solo 1 asse di simmetria', 'Il rettangolo non è un parallelogramma'],
        'Secondo la definizione inclusiva degli insiemi: il quadrato è un parallelogramma (con 4 assi di simmetria) e il triangolo equilatero è un triangolo isoscele (con 3 assi di simmetria), quindi solo la prima affermazione è corretta!',
        { mode: 'mc', trap: 'Definizione inclusiva delle figure geometriche' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Quale dei seguenti gruppi di cifre digitali, capovolto di 180°, si legge ancora esattamente uguale all\'originale (ha simmetria rotazionale di ordine 2)?',
        code, ['828', '151', '639'],
        '0, 1 e 8 non cambiano ruotando di 180°, mentre 6 e 9 si scambiano tra loro, quindi ' + code + ' capovolto di 180° si legge ancora ' + code + '!',
        { mode: 'mc', trap: 'Riconoscimento delle cifre con simmetria rotazionale di 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Un quadrato bianco diviso in 4 quadratini (che in origine ha simmetria rotazionale di ordine 4) viene colorato di nero in 2 quadratini opposti in diagonale, lasciando bianchi gli altri 2. Qual è l\'ordine di simmetria rotazionale dopo la colorazione?',
        'Ordine 2', ['Ordine 4', 'Nessuna simmetria rotazionale', 'Ordine 3'],
        'Dopo aver colorato di nero 2 quadratini opposti in diagonale, ruotando di 90° il bianco e il nero si scambiano e non coincidono; bisogna ruotare di 180° per farli coincidere, quindi si passa dall\'ordine 4 all\'ordine 2!',
        { mode: 'mc', trap: 'Colorare per cambiare l\'ordine di simmetria rotazionale' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Il cerchio interno di una spilla è un quadrato (simmetria rotazionale di ordine 4) e intorno, concentrico, è disegnato un esagono regolare (simmetria rotazionale di ordine 6). Che ordine di simmetria rotazionale ha l\'intera spilla?',
        'Ordine 2', ['Ordine 4', 'Ordine 6', 'Ordine 12'],
        'Affinché la figura faccia coincidere contemporaneamente sia la parte interna sia quella esterna, l\'ordine è il massimo comune divisore MCD(4, 6) = 2 (coincidono entrambe ogni 180°)!',
        { mode: 'mc', trap: 'Ordine di figure concentriche a doppio strato = MCD' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'In una griglia 3×3 sono già colorate di nero 2 caselle: quella in alto a sinistra (1ª riga, 1ª colonna) e quella in alto al centro (1ª riga, 2ª colonna). Quante altre caselle bisogna colorare al minimo affinché l\'intera griglia abbia una «simmetria rotazionale di ordine 2»?',
        '2 caselle (in basso a destra e in basso al centro)', ['1 casella (la casella centrale)', '3 caselle', '4 caselle'],
        'La simmetria rotazionale di ordine 2 significa che anche la casella opposta di 180° rispetto al centro (2,2) di ogni casella nera deve essere colorata: (1,1)→(3,3) e (1,2)→(3,2); servono al minimo altre 2 caselle!',
        { mode: 'mc', trap: 'Abbinamento a simmetria centrale nella griglia 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' I punteggi di quattro verifiche di matematica sono ' + a + ' punti, ' + b + ' punti, ' + c + ' punti e ' + d + ' punti; qual è la sua media?',
        avg + ' minuti', [(avg + 2) + ' minuti', (avg - 2) + ' minuti', (a + b + c + d) + ' minuti'],
        'Media = Somma ÷ Numero di dati = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' minuti.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Una libreria ha venduto da lunedì a venerdì rispettivamente ' + arr.join(', ') + ' riviste per bambini; quante ne ha vendute in media al giorno in questi cinque giorni?',
        H.fmt(ans) + ' libri', [base + ' libri', H.fmt(ans + 1) + ' libri', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' libri'],
        'Somma ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' libri.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' alunni hanno un peso medio di ' + avg + ' kg (oppure una media di ' + avg + ' punti); qual è la somma totale di questi ' + n + ' alunni?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Somma = Media × Numero di dati = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La media di quattro verifiche (Cinese, Inglese, Matematica, Cultura generale) è ' + avg + ' punti; sapendo che in Cinese ha preso ' + s1 + ' punti, in Inglese ' + s2 + ' punti e in Cultura generale ' + s3 + ' punti, quanti punti ha preso in Matematica?',
        s4 + ' minuti', [(s4 - 4) + ' minuti', (s4 + 4) + ' minuti', avg + ' minuti'],
        'Somma delle 4 materie = ' + avg + ' × 4 = ' + (avg * 4) + ' punti; Matematica = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' minuti.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' La media dei primi 3 dettati è ' + curAvg + ' punti; vuole alzare la media complessiva di 4 dettati a ' + targetAvg + ' punti: quanti punti deve ottenere nel 4° dettato?',
        need + ' minuti', [(targetAvg + 3) + ' minuti', (need - 3) + ' minuti', (targetAvg * 2 - curAvg) + ' minuti'],
        'Punteggio totale obiettivo per 4 dettati = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; nel 4° dettato deve ottenere ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' minuti.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Nel gruppo A, 3 alunni hanno donato in media 80 euro ciascuno; nel gruppo B, 2 alunni hanno donato in media 90 euro ciascuno. Quanto hanno donato in media questi 5 alunni insieme?',
        ans + ' €', ['85 euro', '82 euro', '86 euro'],
        'Donazione totale = 3 × 80 + 2 × 90 = 420 euro; media complessiva = 420 ÷ 5 = 84 euro (non calcolare (80+90)÷2 = 85 euro!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'L\'altezza di cinque alunni è compresa tra 138 cm e 156 cm: quale dei seguenti valori PUÒ ESSERE la loro altezza media?',
        '147 cm', ['135 cm', '158 cm', 'Meno di 138 cm'],
        'La media deve essere compresa tra il valore minimo e il valore massimo dell\'insieme di dati (tra 138 cm e 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In UNA SETTIMANA ha speso in totale ' + tot + ' euro per i trasporti; quanto ha speso in media al giorno?',
        avg + ' €', [H.fmt(H.rd(tot / 5, 1)) + ' €', (avg + 5) + ' €', (avg - 5) + ' €'],
        'Dato nascosto «una settimana = 7 giorni»: ' + tot + ' ÷ 7 = ' + avg + ' euro (non dividere per 5 giorni!).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'La media di 4 numeri è ' + avg + '; aggiungendo un altro numero, ' + add + ' , qual è la nuova media di questi 5 numeri?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nuova somma = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nuova media = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'La media dei punteggi assegnati da 5 giudici a un\'esibizione è 82 punti. Se si elimina il punteggio più alto di 98 punti, qual è la media dei restanti 4 giudici?',
        newAvg + ' minuti', ['80 punti', '79 punti', '86 punti'],
        'Totale dei 5 giudici: 410 − 98 = 312 punti; media dei restanti 4 = 312 ÷ 4 = 78 punti.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'Nel cesto A ci sono ' + b + ' mele e nel cesto B ci sono ' + a + ' mele: quante mele bisogna spostare dal cesto A al cesto B affinché entrambi i cesti abbiano lo stesso numero di mele (uguale alla media)?',
        '4 numeri', ['8', '2 monete', '6 numeri'],
        'La differenza è di 8 mele; spostando metà della differenza (8 ÷ 2 = 4 mele), entrambi i cesti avranno ' + (a + 4) + ' !', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Tre bottiglie di succo hanno una capacità rispettivamente di 1.4 L, 1.8 L e 2.2 L: qual è la capacità media di ogni bottiglia?',
        '1.8 L', ['1.6 L', '2.0 L', '5.4 L'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 L.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' I salti con la corda registrati da lunedì a giovedì sono: ' + n1 + ' salti, 0 salti (riposo), ' + n2 + ' salti, ' + n3 + ' salti. Quanti salti ha fatto in media al giorno in questi QUATTRO giorni?',
        ans + ' volte', [wrong + ' volte', (ans + 4) + ' volte', sum + ' volte'],
        'Attenzione all\'errore tipico! «0» è un dato valido: il denominatore deve essere 4 (quattro giorni) e non 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' volte.',
        { mode: 'mc', trap: 'Con lo «0» nei dati bisogna includerlo nel denominatore' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Un gruppo di 4 alunni partecipa a una verifica, ma 1 è assente per malattia (NON ha partecipato); i voti degli altri 3 sono 80, 86 e 92 punti. Qual è la media dei punti degli alunni che hanno partecipato alla verifica?',
        '86 punti', ['64.5 punti', '84 punti', '88 punti'],
        'Chi era assente per malattia non va incluso nel denominatore! Si divide solo per i 3 partecipanti: (80 + 86 + 92) ÷ 3 = 86 punti (distinguere tra «0 punti» e «assente senza dato»).',
        { mode: 'mc', trap: 'Distinguere tra «assente senza dato» e «0 punti»' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'In classe 6ª ci sono 20 maschi (media in matematica 75 punti) e 30 femmine (media in matematica 85 punti). Qual è la media in matematica di tutta la classe?',
        ans + ' minuti', ['80 punti', '82 punti', '79 punti'],
        'Con numeri diversi non si può fare (75+85)÷2 = 80! Totale = 20×75 + 30×85 = 4050 punti; media complessiva = 4050 ÷ 50 = 81 punti.',
        { mode: 'word', trap: 'La media ponderata non è la semplice media delle due medie' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' e 3 amici mettono insieme ' + sum + ' euro per comprare un regalo di compleanno; quanto deve pagare in media ciascuno?',
        avg + ' €', [H.fmt(H.rd(sum / 3, 1)) + ' €', (avg - 4) + ' €', (avg + 6) + ' €'],
        'Trabocchetto sul numero di persone: ' + nm + ' e 3 amici sono 4 persone in totale! A testa = ' + sum + ' ÷ 4 = ' + avg + ' euro (non dividere per 3!).',
        { mode: 'fill', trap: 'Persone nascoste: protagonista e N amici = N+1 persone' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'L\'insegnante calcola una media di 78 punti per 5 alunni, poi controllando si accorge di aver trascritto per sbaglio 74 invece di 89 punti per uno di loro. Dopo la correzione, qual è la media corretta dei 5 alunni?',
        '81 punti', ['75 punti', '93 punti', '80 punti'],
        'Mancavano 89 − 74 = 15 punti; dividendoli per 5 persone, ciascuna aumenta di 15 ÷ 5 = 3 punti; media corretta = 78 + 3 = 81 punti!',
        { mode: 'word', trap: 'Correggere la media dopo un errore di trascrizione' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'La media di quattro numeri è 24. Sapendo che due di essi sono 18 e 22 e che gli altri due sono uguali, quanto vale ciascuno dei due numeri uguali?',
        '28', ['56', '24', '26'],
        'Somma dei 4 numeri = 24 × 4 = 96; somma degli altri due = 96 − 18 − 22 = 56; ciascun numero = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Trovare due numeri uguali incogniti' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'In una gara di lettura ci sono 5 giudici che assegnano 94, 88, 86, 84 e 72 punti. Secondo il regolamento bisogna togliere 1 punteggio più alto e 1 più basso prima di calcolare la media finale: qual è il punteggio finale del concorrente?',
        trimAvg + ' minuti', ['84.8 punti', '85 punti', '87 punti'],
        'Togliendo il più alto (94) e il più basso (72), restano 3 punteggi: (88 + 86 + 84) ÷ 3 = 86 punti (attenzione: il denominatore diventa 3).',
        { mode: 'word', trap: 'Dopo aver tolto massimo e minimo, il denominatore diminuisce di 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'La media di 5 numeri è ' + mid + '; la media dei primi 3 numeri è ' + (mid - 4) + ' e la media degli ultimi 3 numeri è ' + (mid + 4) + '. Qual è il numero centrale (il 3°)?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Problema avanzato: somma dei primi 3 numeri (' + sumF3 + ') + somma degli ultimi 3 numeri (' + sumL3 + ') conta il numero centrale una volta in più! Numero centrale = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Termine sovrapposto (somma primi 3 + somma ultimi 3 − somma dei 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Osservando il grafico a linee qui sotto, in quale mese le vendite sono state PIÙ ALTE? Quanti articoli sono stati venduti?',
        'Aprile, 50 articoli', ['Maggio, 40 articoli', 'Febbraio, 35 articoli', 'Aprile, 45 articoli'],
        'Il punto più alto del grafico a linee si trova ad aprile e corrisponde a 50 articoli sull\'asse verticale.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendite (articoli)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Il grafico a linee qui sotto registra le temperature di cinque giorni della settimana: in quale giorno la temperatura è stata PIÙ BASSA?',
        'Mercoledì (18°C)', ['Martedì (22°C)', 'Giovedì (24°C)', 'Venerdì (28°C)'],
        'Il punto più basso è mercoledì, con una temperatura di 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Secondo il grafico a linee qui sotto, quanti libri in più sono stati presi in prestito a giugno rispetto a marzo?',
        (v2 - v1) + ' libri', [v2 + ' libri', (v2 + v1) + ' libri', (v2 - v1 - 5) + ' libri'],
        'Giugno ' + v2 + ' libri − Marzo ' + v1 + ' libri = in più: ' + (v2 - v1) + ' libri.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Libri in prestito', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Secondo il grafico a linee sull\'affluenza al centro commerciale qui sotto, in quale fascia oraria il flusso di persone è AUMENTATO PIÙ RAPIDAMENTE (segmento più ripido)?',
        'Dalle 10:00 alle 11:00', ['Dalle 9:00 alle 10:00', 'Dalle 11:00 alle 12:00', 'Dalle 12 alle 13'],
        'Dalle 10 alle 11 sale bruscamente da 15 a 45 (+30): è il tratto più ripido!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Persone (centinaia)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Secondo il grafico a linee delle vendite di gelati qui sotto, tra quali due mesi consecutivi le vendite sono calate di più?',
        'Da agosto a settembre', ['Da luglio ad agosto', 'Da settembre a ottobre', 'Da ottobre a novembre'],
        'Da agosto a settembre scende da 50 a 20 (calo di 30), registrando la diminuzione maggiore.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendite (scatole)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1ª settimana', '2ª settimana', '3ª settimana', '4ª settimana', '5ª settimana'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Secondo il grafico a linee dell\'altezza della pianta qui sotto, in quale periodo l\'altezza è rimasta invariata?',
        'Dalla 2ª alla 3ª settimana', ['Dalla 1ª alla 2ª settimana', 'Dalla 3ª alla 4ª settimana', 'Dalla 4ª alla 5ª settimana'],
        'Il segmento orizzontale nel grafico a linee indica che il valore non cambia (sia alla 2ª che alla 3ª settimana è 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Altezza (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Secondo il grafico a linee qui sotto, quanti ombrelli sono stati venduti in totale da gennaio a maggio?',
        '100 ombrelli', ['90 ombrelli', '110 ombrelli', '20 ombrelli'],
        'Totale = 10 + 20 + 15 + 25 + 30 = 100 ombrelli.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendite (ombrelli)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Secondo il grafico a linee qui sotto, qual è la vendita media mensile in questi 5 mesi?',
        '20 pezzi', ['100 pezzi', '22 pezzi', '18 pezzi'],
        'Totale: 12 + 18 + 20 + 24 + 26 = 100 pezzi; media = 100 ÷ 5 = 20 pezzi.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendite (articoli)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Osservando il grafico a linee dei prestiti di e-book qui sotto, qual è l\'andamento generale dal 2021 al 2025?',
        'In costante aumento', ['In costante diminuzione', 'Prima aumenta e poi diminuisce', 'Rimane invariato'],
        'I valori aumentano ogni anno (15 → 25 → 35 → 42 → 55), mostrando un chiaro andamento in costante crescita.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Prestiti (migliaia)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['Ore 8', '10:00', '12:00', 'Ore 14'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Secondo il grafico a linee delle temperature qui sotto, stima la temperatura alle 9:00 (esattamente a metà tra le 8:00 e le 10:00) in °C.',
        '25°C', ['20°C', '30°C', '22°C'],
        'Alle 8:00 è 20°C e alle 10:00 è 30°C; a metà del segmento (ore 9:00) si stima circa (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Secondo il grafico a linee qui sotto, qual è la differenza tra il valore massimo e quello minimo in questi cinque giorni?',
        '36', ['54', '18', '24'],
        'Massimo 54 − Minimo 18 = Differenza 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Persone', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Quale tipo di dati statistici è più adatto a essere rappresentato con un grafico a linee?',
        'L\'andamento dei dati che cambiano nel tempo',
        ['La percentuale di ciascuna parte rispetto al totale', 'Il confronto dei tipi di frutta preferiti da diverse classi', 'Il confronto tra il numero di maschi e femmine della scuola'],
        'Il vantaggio principale del grafico a linee è mostrare chiaramente aumenti, cali e velocità di variazione (pendenza) nel tempo continuo.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Secondo il grafico a linee qui sotto, di quale percentuale sono aumentate le vendite di febbraio rispetto a gennaio?',
        '25%', ['10%', '20%', '125%'],
        'Aumento percentuale = (50 − 40) ÷ 40 × 100% = 25% (attenzione a non scrivere 10% per 10 pezzi in più e a non usare 50 come denominatore!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Vendite (articoli)', 60, 15), trap: 'Grafico a linee + calcolo dell\'aumento percentuale (con il valore iniziale al denominatore)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Marzo', 'Aprile', 'Maggio', 'Giugno'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Osserva il grafico a linee dei visitatori della mostra qui sotto (attenzione all\'unità dell\'asse verticale: «migliaia»): quanti visitatori ci sono stati a maggio?',
        '25000 persone', ['25 persone', '2500 persone', '250 persone'],
        'L\'asse verticale indica «(migliaia)», quindi il valore 25 rappresenta 25 × 1000 = 25000 persone! Attenzione a non dimenticare l\'unità tra parentesi.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Persone (migliaia)', 30, 10), trap: 'Trappola dell\'unità moltiplicativa sull\'asse verticale «(migliaia)»' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Marzo', 'Aprile', 'Maggio', 'Giugno'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Secondo il grafico a linee qui sotto, di quanti pezzi sono aumentate le vendite di giugno rispetto a marzo?',
        '15 pezzi', ['30 pezzi', '35 pezzi', '50 pezzi'],
        'La domanda confronta solo giugno (35) e marzo (20): 35 − 20 = 15 pezzi (il picco di 50 a maggio è un dato distrattore).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendite (articoli)', 60, 15), trap: 'Ignorare i picchi intermedi e confrontare solo i due mesi richiesti' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Secondo il grafico a linee qui sotto, la temperatura dell\'acqua sale in modo uniforme da 30°C alle 11:00 a 50°C alle 12:00. A che ora raggiunge circa i 40°C?',
        '11:30', ['11:15', '11:45', '12:30'],
        '40°C è esattamente a metà tra 30°C e 50°C, quindi corrisponde esattamente a metà tra le 11:00 e le 12:00 = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura dell\'acqua (°C)', 60, 15), trap: 'Ricavare l\'ora sull\'asse orizzontale dal valore intermedio sull\'asse verticale' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Per rappresentare le vendite di quattro frutti («mela, arancia, banana, anguria») è stato usato un grafico a linee. L\'insegnante dice che non è adatto: perché?',
        'I diversi frutti sono categorie indipendenti e non una variazione continua nel tempo: bisogna usare un grafico a barre',
        ['Le vendite di frutta non possono essere espresse con numeri', 'Il grafico a linee può rappresentare solo 3 elementi', 'Bisogna usare per forza un areogramma per mostrare le vendite'],
        'Il grafico a linee si usa solo per dati continui in ordine cronologico (anni, mesi, ore); per confrontare categorie indipendenti si usa il grafico a barre.',
        { mode: 'mc', trap: 'Non usare il grafico a linee per dati categorici' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Secondo il grafico a linee qui sotto, quale percentuale delle vendite totali dei cinque mesi rappresentano le vendite di febbraio?',
        '25%', ['20%', '30%', '15%'],
        'Vendite totali nei cinque mesi = 15 + 25 + 20 + 10 + 30 = 100 pezzi; febbraio rappresenta 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Vendite (articoli)', 40, 10), trap: 'Grafico a linee + calcolo della percentuale sul totale' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Il grafico a linee qui sotto mostra le vendite di borse ecologiche nei primi 4 mesi di un negozio. Se continuano a crescere con la stessa regola mensile, quante borse saranno vendute a giugno?',
        '56 borse', ['48 borse', '50 borse', '64 borse'],
        'Aumentano costantemente di 8 ogni mese! Attenzione: la domanda chiede giugno (non maggio, che è 48): maggio 48 → giugno 48 + 8 = 56 borse!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Vendite (unità)', 48, 12), trap: 'Previsione saltando un mese (chiede giugno e non maggio)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Il grafico a linee qui sotto registra i risparmi da gennaio ad aprile (in €). Se la media dei risparmi nei cinque mesi da gennaio a maggio è di 38 €, quanto bisogna risparmiare a maggio?',
        '40 €', ['38 €', '45 €', '35 €'],
        'Risparmio totale in 5 mesi = 38 × 5 = 190 €; primi 4 mesi = 30 + 40 + 35 + 45 = 150 €; maggio = 190 − 150 = 40 €.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Risparmi (€)', 50, 10), trap: 'Grafico a linee e media aritmetica: calcolo inverso' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'L\'areogramma qui sotto mostra la distribuzione degli sport preferiti dagli alunni. Quale percentuale degli alunni preferisce il «badminton»?',
        x + '%', ['20%', '30%', '75%'],
        'L\'intero areogramma vale 100%: badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'pallone da calcio', val: a, txt: a + '%' }, { name: 'Pallone da basket', val: b, txt: b + '%' }, { name: 'Nuoto', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'L\'areogramma qui sotto mostra il mezzo di trasporto usato da ' + tot + ' alunni per andare a scuola; quanti vanno in «autobus»?',
        ans + ' persone', [(tot * p1 / 100) + ' persone', p2 + ' persone', (ans + 20) + ' persone'],
        'L\'autobus rappresenta il 25%: ' + tot + ' × 25% = ' + ans + ' alunni.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'A piedi', val: p1, txt: '40%' }, { name: 'Autobus', val: p2, txt: '25%' }, { name: 'Metropolitana', val: p3, txt: '20%' }, { name: 'Scuolabus', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'In un areogramma, un settore che rappresenta il ' + pct + '% del totale che angolo al centro ha (in gradi)?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Angolo al centro = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'In un areogramma, l\'angolo al centro di un settore è di ' + pair[0] + ' °; quale percentuale del totale rappresenta?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'L\'areogramma qui sotto mostra la distribuzione dei libri in biblioteca tramite angoli al centro. Quanti gradi misura l\'angolo al centro del settore «Fumetti»?',
        x + '°', ['60°', '120°', '100°'],
        'La somma degli angoli al centro è 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Racconti', val: a, txt: '120°' }, { name: 'Divulgazione', val: b, txt: '90°' }, { name: 'Storia', val: c, txt: '60°' }, { name: 'Fumetti', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'In un areogramma relativo alle attività extrascolastiche di ' + tot + ' alunni, il settore «Corso di disegno» ha un angolo retto (90°). Quanti alunni partecipano al corso di disegno?',
        ans + ' persone', [(tot / 2) + ' persone', '90 alunni', (ans + 10) + ' persone'],
        '90° ÷ 360° = 1/4 (25%), quindi ci sono ' + tot + ' × 1/4 = ' + ans + ' alunni.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'L\'areogramma qui sotto mostra le bevande scelte da ' + tot + ' clienti; quante persone in più hanno scelto «Tè al latte» rispetto a «Caffè»?',
        diff + ' persone', ['25 persone', (tot * 0.45) + ' persone', (tot * 0.65) + ' persone'],
        'La differenza è 45% − 20% = 25%, differenza di persone = ' + tot + ' × 25% = ' + diff + ' alunni.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Tè al latte', val: 45, txt: '45%' }, { name: 'Tè al limone', val: 25, txt: '25%' }, { name: 'Caffè', val: 20, txt: '20%' }, { name: 'Altro', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Un areogramma è diviso in tre parti: A rappresenta 1/2, B rappresenta 1/3 e C rappresenta la parte restante. Quale frazione dell\'intero areogramma rappresenta C? (Riduci ai minimi termini)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'In un areogramma basato su ' + tot + ' questionari in totale, «Molto soddisfatto» ha un angolo al centro di ' + deg + ' °; quanti questionari hanno scelto «Molto soddisfatto»?',
        ans + ' questionari', [deg + ' questionari', (tot - ans) + ' questionari', (ans * 2) + ' questionari'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' questionari.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Disegna un areogramma per 60 vasi di fiori: 15 rose, 25 tulipani, 20 crisantemi. Quanti gradi deve misurare l\'angolo al centro per i «tulipani»?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'In un areogramma, i libri di racconti sono il 35% e i fumetti il 25%. Quale frazione di tutti i libri rappresentano insieme queste due categorie? (Riduci ai minimi termini)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Qual è la funzione principale di un areogramma?',
        'La proporzione di ciascuna parte rispetto al totale (percentuale o frazione)',
        ['L\'andamento giornaliero della temperatura', 'Elencare con precisione l\'altezza di ogni persona', 'Confrontare il numero totale di alunni di due scuole diverse'],
        'Il grafico a torta rappresenta l\'intero (100%) con tutto il cerchio e permette di vedere a colpo d\'occhio la proporzione di ciascuna voce.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'In base al grafico a torta qui sotto, sapendo che gli alunni che vanno a scuola in «metropolitana» sono ' + part + ' alunni, quanti alunni ci sono in totale?',
        tot + ' persone', [(part * 3) + ' persone', H.fmt(part * 0.25) + ' persone', (tot + part) + ' persone'],
        'Calcolo inverso del totale: la metropolitana rappresenta il 25% e corrisponde a ' + part + ' alunni, totale = ' + part + ' ÷ 25% = ' + tot + ' alunni!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'A piedi', val: 40, txt: '40%' }, { name: 'Metropolitana', val: 25, txt: '25%' }, { name: 'Autobus', val: 20, txt: '20%' }, { name: 'Scuolabus', val: 15, txt: '15%' }]), trap: 'Ricavare il totale da un singolo settore' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Nel grafico a torta qui sotto, gli alunni che scelgono «Libri di storie» (45%) rispetto a «Libri scientifici» (25%) sono ' + diff + ' in più; quanti alunni sono stati intervistati in totale?',
        tot + ' persone', [(diff * 4) + ' persone', (diff * 2) + ' persone', (tot / 2) + ' persone'],
        'Differenza percentuale = 45% − 25% = 20%, che corrisponde a ' + diff + ' alunni; totale = ' + diff + ' ÷ 20% = ' + tot + ' alunni!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Libro di storie', val: 45, txt: '45%' }, { name: 'Libri scientifici', val: 25, txt: '25%' }, { name: 'Fumetti', val: 20, txt: '20%' }, { name: 'Altro', val: 10, txt: '10%' }]), trap: 'Ricavare il totale dalla differenza tra due settori' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Il grafico a torta della Scuola A mostra che le femmine sono il 60%, mentre quello della Scuola B mostra che sono il 50%. ' + H.pick(H.NAMES) + ' afferma che «nella Scuola A ci sono sicuramente più femmine che nella Scuola B»: la sua affermazione è corretta?',
        'No, perché non conosciamo il numero totale di alunni della Scuola A e della Scuola B',
        ['Sì, perché il 60% è maggiore del 50%', 'Sì, perché i due grafici a torta hanno la stessa area', 'No, nella Scuola B ci sono sicuramente più femmine'],
        'Attenzione al trabocchetto! Se la Scuola A ha 100 alunni in totale (60 femmine) e la Scuola B ne ha 500 (250 femmine), la Scuola B ha in realtà più femmine! Senza il totale non si possono confrontare i numeri reali.',
        { mode: 'mc', trap: 'Senza il totale non si possono confrontare i numeri reali dalle percentuali del grafico a torta' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Un grafico a torta è diviso a metà da un diametro in due semicerchi: quello superiore è tutto «Cibo» (50%), quello inferiore è diviso in «Trasporti (' + p + '%)» e «Risparmi». Quale percentuale dell\'intero rappresentano i «Risparmi»?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Il diametro divide il cerchio a metà, quindi il semicerchio inferiore è il 50%; perciò Risparmi = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Il diametro che divide a metà nasconde la condizione del 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Un grafico a torta ha quattro parti: A è 1/4, B è il 35%, l\'angolo al centro di C è 72°, e D è la parte restante. Quale percentuale dell\'intero rappresenta D?',
        '20%', ['25%', '18%', '30%'],
        'Convertiamo tutto in percentuale: A 1/4 = 25%, C 72°÷360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Conversione uniforme tra frazioni, percentuali e angoli al centro' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Nel grafico a torta, «Nuoto» è il 20% e «Sport con la palla» è il 35%. Gli alunni che scelgono «Nuoto» sono ' + cntA + ' alunni; quanti scelgono «Sport con la palla»?',
        cntB + ' persone', [(cntA * 5) + ' persone', (cntA + 15) + ' persone', (cntB + 10) + ' persone'],
        'Prima calcoliamo il totale ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' alunni; poi gli sport con la palla ' + (cntA * 5) + ' × 35% = ' + cntB + ' alunni.',
        { mode: 'word', trap: 'Dal settore A al numero del settore B' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Lo stipendio mensile di papà è di ' + salary + ' €, e nel grafico a torta delle spese: affitto 40%, vitto 30%, spese varie 15%, e il resto viene tutto risparmiato. Quanto risparmia papà ogni mese in €? Quanti gradi misura l\'angolo al centro del settore dei risparmi?',
        saveAmt + ' €, 54°', [(saveAmt * 2) + ' €, 108°', saveAmt + ' €, 15°', (salary * 0.25) + ' €, 90°'],
        'I risparmi sono il 100% − 40% − 30% − 15% = 15%; importo risparmiato = ' + salary + ' × 15% = ' + saveAmt + ' €; angolo al centro = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Doppia domanda: importo e angolo al centro' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'La Scuola A ha 400 alunni in totale e il grafico a torta mostra che il 35% porta gli occhiali; la Scuola B ha 500 alunni e il 30% porta gli occhiali. Quale scuola ha più alunni con gli occhiali? Quanti in più?',
        'La Scuola B ne ha di più, 10 in più', ['La Scuola A ne ha di più, 5 in più', 'La Scuola A ne ha di più, 20 in più', 'Entrambe le scuole ne hanno lo stesso numero'],
        'Scuola A: 400 × 35% = 140 alunni; Scuola B: 500 × 30% = 150 alunni; anche se la Scuola B ha una percentuale più bassa, ha più alunni in totale, quindi in realtà ne ha 10 in più!',
        { mode: 'word', trap: 'Confronto dei numeri reali tra due grafici a torta con totali diversi' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Osserva il grafico a barre delle vendite qui sotto: la Marca A sembra molto più alta della Marca B. Cos\'ha di «fuorviante» questo grafico?',
        'L\'asse verticale non parte da 0 (parte da 90), esagerando la differenza tra le due',
        ['Non sono scritte le etichette numeriche', 'I colori delle barre sono troppo accesi', 'Ci sono troppo poche voci sull\'asse orizzontale'],
        'L\'asse verticale parte da 90, facendo sembrare visivamente 4 volte maggiore la differenza tra 98 e 92 (che in realtà è solo 6)!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [98, 92, 95], 90, 100, 'Soddisfazione') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'La scuola vuole confrontare i fondi raccolti in beneficenza dalle cinque classi dalla 6A alla 6E: quale grafico è più adatto?',
        'Grafico a barre', ['Grafico a linee', 'Grafico a torta', 'Ideogramma (non può mostrare importi precisi)'],
        'Il grafico a barre è il più adatto per confrontare chiaramente i valori precisi di categorie distinte.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'L\'osservatorio vuole mostrare l\'andamento della temperatura media annuale di Hong Kong da gennaio a dicembre: qual è il grafico più adatto?',
        'Grafico a linee', ['Grafico a torta', 'Grafico a barre multiple', 'Ideogramma'],
        'Per mostrare l\'andamento in salita o in discesa nel tempo, la scelta migliore è il grafico a linee.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Papà vuole vedere a colpo d\'occhio la percentuale che affitto, vitto, trasporti e risparmi occupano sul reddito mensile totale: qual è il grafico più adatto?',
        'Grafico a torta', ['Grafico a linee', 'Ideogramma', 'Istogramma'],
        'Il grafico a torta serve proprio a mostrare la distribuzione in proporzione delle varie parti rispetto all\'intero (100%).', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'La scuola vuole confrontare nello stesso grafico il numero di «maschi» e «femmine» di ogni classe (dalla 1ª alla 6ª) che partecipano alle attività extrascolastiche: quale grafico è più adatto?',
        'Grafico a barre multiple', ['Grafico a linee semplice', 'Grafico a torta', 'Ideogramma semplice'],
        'Il grafico a barre multiple mostra affiancati i dati di maschi e femmine per ogni classe, facilitando il confronto tra i gruppi.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Osserva il grafico a barre qui sotto con l\'asse verticale che parte da 100: di quanti pezzi differiscono in realtà le vendite del Negozio A e del Negozio B?',
        (v1 - v2) + ' pezzi', [v1 + ' pezzi', ((v1 - v2) * 3) + ' pezzi', '100 pezzi'],
        'Non lasciarti ingannare dalla differenza di altezza delle barre! Leggi direttamente i valori reali: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' pezzi.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Filiale A', 'Filiale B', 'Negozio C'], [v1, v2, v2 + 2], 100, 112, 'Vendite (articoli)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Nell\'ideogramma di una pubblicità, il disegno dell\'auto che rappresenta «Le nostre vendite» è grande il doppio rispetto a quello del «Concorrente», ma accanto c\'è scritto solo «Ogni auto rappresenta 100 veicoli». Che problema ha questo grafico?',
        'Le dimensioni dei simboli non sono uguali, esagerando visivamente l\'area delle nostre vendite',
        ['100 veicoli per ogni auto è un valore troppo grande', 'Bisognerebbe disporli in orizzontale', 'Il disegno dell\'auto è troppo complesso'],
        'In un ideogramma tutti i simboli devono avere esattamente la stessa dimensione, altrimenti si induce il lettore a pensare che il simbolo più grande rappresenti una quantità maggiore.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Una pubblicità inclina un grafico a torta con un effetto 3D e mette il settore del proprio prodotto davanti a tutti. Quale inganno visivo provoca?',
        'Ingrandisce visivamente il settore davanti, facendolo sembrare proporzionalmente più grande del reale',
        ['Fa sì che la somma delle percentuali superi il 100%', 'Rende impossibile misurare l\'angolo al centro', 'Non provoca alcun inganno'],
        'La prospettiva 3D fa apparire il settore in primo piano più spesso e con un\'area maggiore; viene spesso usata nelle pubblicità per esagerare la quota di mercato.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Sull\'asse orizzontale di un grafico a linee sono segnati a distanza uguale gli anni «2015, 2020, 2021, 2022»: che problema ha questo grafico?',
        'Gli intervalli di tempo sull\'asse orizzontale non sono uniformi (prima 5 anni, poi 1 anno), e questo distorce l\'inclinazione della variazione',
        ['Ci sono troppo pochi anni per disegnare un grafico a linee', 'Bisognerebbe ordinarli al contrario partendo dal 2022', 'È completamente corretto, nessun problema'],
        'L\'asse orizzontale di un grafico a linee deve seguire intervalli di tempo uguali, altrimenti la pendenza non riflette la reale velocità di crescita.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Un grafico a barre multiple mostra due gruppi di barre blu e rosse, ma non ha né una «legenda» né l\'unità di misura sull\'asse verticale. Quale problema incontra chi legge?',
        'Non si può capire cosa rappresentino le barre blu e rosse né la vera unità di misura dei dati',
        ['Non si può capire quale barra sia più alta', 'La larghezza delle barre è sicuramente sbagliata', 'Non si può usare la calcolatrice'],
        'Un grafico statistico completo deve avere titolo, etichette degli assi (con l\'unità di misura) e legenda (per i grafici multipli).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Per mostrare il numero annuo di visitatori delle cinque principali attrazioni turistiche di Hong Kong (tra 120 000 e 480 000), cosa conviene usare?',
        'Un grafico a barre in cui ogni tacca rappresenta 50 000 o 100 000', ['Un ideogramma in cui ogni simbolo rappresenta 1 persona', 'Un grafico a barre in cui ogni tacca rappresenta 10 persone', 'Un grafico a torta senza scala'],
        'Quando i numeri sono grandi conviene usare un grafico a barre con una scala adeguata (per esempio 50 000 persone per tacca).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Sull\'asse verticale di un grafico a barre sono segnati dal basso verso l\'alto a uguale distanza «0, 10, 20, 50, 100»: dov\'è l\'errore?',
        'Ogni intervallo dell\'asse verticale rappresenta un valore diverso (scala non uniforme)',
        ['L\'asse verticale non dovrebbe partire da 0', 'Il valore massimo non dovrebbe superare 50', 'Sull\'asse orizzontale non è scritto 0'],
        'Ogni intervallo uguale sull\'asse verticale deve rappresentare lo stesso valore (ad esempio sempre 20 per tacca), altrimenti le proporzioni delle barre risultano del tutto falsate.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Osserva il grafico a barre qui sotto con l\'asse verticale che parte da 80: l\'altezza della barra della Marca A (96 punti) è «4 volte» quella della Marca B (84 punti), ma in realtà di quale percentuale è superiore la Marca A rispetto alla Marca B? (Arrotonda all\'unità)',
        'Circa il 14% (in realtà è più alta solo di 12 punti)', ['300% (4 volte)', '400%', '12%'],
        'Trabocchetto visivo! Le barre sono alte 16 unità contro 4 unità (sembra 4 volte tanto), ma i valori reali sono 96 contro 84: è superiore di (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marca A', 'Marca B', 'Marca C'], [96, 84, 88], 80, 100, 'Punteggio'), trap: 'Asse verticale tagliato: multiplo visivo vs aumento reale' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Il profitto di quest\'anno di un\'azienda è il doppio di quello dell\'anno scorso; sul manifesto è disegnato un grande sacchetto quadrato con il lato lungo il doppio rispetto all\'anno scorso. Di quante volte viene esagerata la crescita in termini di area?',
        '4 volte', ['2 volte', '3 volte', '8 volte'],
        'Raddoppiando il lato (2 volte), l\'area piana aumenta di 2 × 2 = 4 volte! Ingrandire l\'intero simbolo invece di aumentare il numero di simboli esagera fortemente il rapporto.',
        { mode: 'mc', trap: 'Raddoppiare sia lunghezza che larghezza quadruplica l\'area (4 volte)' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Un giornale pubblica affiancati i grafici a linee delle vendite dei negozi A e B: nel grafico A ogni tacca verticale vale 10 pezzi, nel grafico B ogni tacca vale 100 pezzi, e l\'inclinazione delle due linee sembra uguale. Quale negozio cresce più velocemente?',
        'Il Negozio B cresce molto più velocemente (ogni tacca vale 10 volte quella del Negozio A)',
        ['I due negozi crescono esattamente alla stessa velocità', 'Il Negozio A cresce più velocemente', 'Non si possono confrontare'],
        'Quando si confrontano due grafici bisogna sempre controllare la scala dell\'asse verticale! A parità di pendenza, l\'aumento reale del Negozio B (100 pezzi per tacca) è 10 volte quello del Negozio A (10 pezzi per tacca)!',
        { mode: 'mc', trap: 'Con scale verticali diverse non si può confrontare direttamente la pendenza' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'La pubblicità di una nuova bibita afferma «Ben l\'80% dei cittadini preferisce la nostra marca!», ma leggendo le scritte piccole si scopre che sono state intervistate solo 5 persone (di cui 4 dipendenti dell\'azienda). Qual è il grave problema di questo sondaggio?',
        'Il campione è troppo piccolo e di parte: non può rappresentare tutti i cittadini',
        ['4 ÷ 5 non fa 80%', 'Non si dovrebbero usare le percentuali per esprimere il risultato', 'Basterebbe intervistare 6 persone'],
        'Anche se 4/5 = 80% è aritmeticamente esatto, un campione troppo piccolo (solo 5 persone) composto da dipendenti aziendali non è rappresentativo: è una tipica statistica fuorviante!',
        { mode: 'mc', trap: 'Inganno da campione troppo piccolo e scelta di parte' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Risultato di un sondaggio a «risposta multipla» sugli hobby: lettura 60%, sport 55%, musica 45% (totale 160%). Perché NON si può rappresentare questi dati con un grafico a torta?',
        'Perché la scelta multipla fa superare il 100% alla somma delle parti, mentre in un grafico a torta la somma dei settori deve essere esattamente il 100%',
        ['Perché non ci sono più di 4 voci', 'Perché le percentuali non possono superare il 50%', 'Perché bisognerebbe prima dividere tutto per 2'],
        'Il grafico a torta vale solo per dati a scelta singola che si escludono a vicenda con somma pari al 100%; per le risposte multiple si usa un grafico a barre!',
        { mode: 'mc', trap: 'Risposte multiple con totale oltre il 100%: niente grafico a torta' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Per trasformare un grafico a barre fuorviante con l\'asse verticale che parte da 50 in un grafico «oggettivo e corretto», qual è la correzione più diretta?',
        'Far partire l\'asse verticale da 0 e usare una scala uniforme',
        ['Colorare tutte le barre dello stesso colore', 'Scambiare l\'asse orizzontale con quello verticale', 'Eliminare la barra con il valore più piccolo'],
        'Un grafico a barre deve riflettere fedelmente le proporzioni con la lunghezza delle barre: l\'asse verticale deve partire da 0 e avere tacche uniformi.',
        { mode: 'mc', trap: 'Come correggere un grafico fuorviante con asse verticale troncato' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Un centro studi ha stampato il grafico a barre qui sotto con lo slogan: «Dopo aver usato il nostro testo, i voti sono triplicati!». In base ai dati reali del grafico (prima 82 punti, ora 88 punti), indica perché la pubblicità è fuorviante e calcola di quanti punti sono aumentati davvero.',
        'L\'asse verticale parte da 80 esagerando l\'altezza visiva; l\'aumento reale è solo di 6 punti (circa il 7.3%)',
        ['La scala dell\'asse verticale è del tutto corretta: i punti sono davvero triplicati', 'L\'aumento reale è di 24 punti', 'L\'intervallo di tempo sull\'asse orizzontale è errato; in realtà c\'è stato un calo di 6 punti'],
        'La barra passa da 2 a 8 tacche e sembra 4 volte più alta, ma è un trucco visivo dovuto alla partenza da 80; l\'aumento reale è solo 88 − 82 = 6 punti (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Prima dell\'uso', 'Dopo l\'uso', 'Obiettivo'], [82, 88, 90], 80, 92, 'Media'), trap: 'Smascherare le esagerazioni pubblicitarie con i dati reali' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Abbina nell\'ordine il grafico più adatto a ciascuna delle tre indagini (punteggio solo se tutte corrette): (A) andamento annuale dei diplomati della scuola negli ultimi 10 anni; (B) percentuale di studenti di 6ª primaria ammessi alle medie per quartiere quest\'anno; (C) numero di libri presi in prestito da ragazzi e ragazze nelle quattro classi di 6ª.',
        '(A) Grafico a linee, (B) Grafico a torta, (C) Grafico a barre composto',
        ['(A) Grafico a barre, (B) Grafico a linee, (C) Grafico a torta', '(A) Grafico a torta, (B) Grafico a barre, (C) Grafico a linee', '(A) Grafico a linee, (B) Grafico a barre composto, (C) Grafico a torta'],
        'Andamento nel tempo → grafico a linee; percentuale sul totale → grafico a torta; confronto doppio ragazzi/ragazze tra gruppi → grafico a barre composto.',
        { mode: 'mc', trap: 'Abbinamento completo dei tre grafici statistici (punteggio solo se tutto corretto)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
