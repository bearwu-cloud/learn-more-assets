(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Lunghezza ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Larghezza incavo ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">profondità ' + notchD + ' ' + u + '</text>' +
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Nord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Quantità') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Prima calcola ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', poi aggiungi uno 0 alla fine del prodotto e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Scomposizione in colonna: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; sommando si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', più ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', in totale si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'La cifra delle decine è 0 (0 per qualsiasi numero fa 0); ricorda di aggiungere il riporto delle unità: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Prima calcola ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', poi aggiungi due 0 alla fine e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Quale dei seguenti numeri è più vicino alla stima di "' + a + ' × ' + b + '"?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', la stima è circa ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Quando calcoli in colonna "' + a + ' × ' + b + '", moltiplicando la cifra delle decine del moltiplicatore "' + tens + '" per ' + a + ', quale operazione stai eseguendo in realtà?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'La cifra delle decine del moltiplicatore ' + tens + ' vale ' + (tens * 10) + ', quindi il secondo prodotto parziale è ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Calcolo veloce: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Prima calcola ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', poi moltiplica per ' + pack[2] + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'La scuola ha ordinato ' + q + ' set di ' + item + ', e ciascun set costa ' + p + ' dollari: quanti dollari bisogna pagare in tutto?',
        tot + ' €', [(tot + p) + ' €', (tot - q) + ' €', (p + q) + ' €'],
        'Costo totale = ' + p + ' × ' + q + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'Nell\'auditorium sono state disposte ' + rows + ' file di sedie, con ' + seats + ' sedie per fila. Quante sedie ci sono in totale nell\'auditorium?',
        tot + ' adesivi', [(rows + seats) + ' adesivi', (tot + seats) + ' adesivi', (tot - rows) + ' adesivi'],
        'Totale = ' + seats + ' × ' + rows + ' = ' + tot + ' adesivi.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Moltiplicando un qualsiasi "numero a due cifre" per un altro "numero a due cifre", quante cifre può avere il prodotto?',
        'Tre o quattro cifre', ['Sempre tre cifre', 'Sempre quattro cifre', 'Due o tre cifre'],
        'Minimo: 10 × 10 = 100 (tre cifre); massimo: 99 × 99 = 9801 (quattro cifre), quindi può avere solo tre o quattro cifre.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Calcola con il metodo a griglia (scomposizione in 4 riquadri) ' + a + ' × ' + b + ': scomponi ' + a + ' in (' + a1 + ' + ' + a2 + ') e ' + b + ' in (' + b1 + ' + ' + b2 + '); qual è il prodotto totale sommando i quattro riquadri?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'I quattro riquadri sono rispettivamente ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (non dimenticare i due riquadri incrociati!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4 numeri', '10000'],
        [250, 40, '4 numeri', '10000']
      ]);
      return H.mkQ(2, 'Nell\'espressione « ' + pack[0] + ' × ' + pack[1] + '" quanti "0" ha alla fine del prodotto? (Attenzione: la moltiplicazione può generare altri zeri!)',
        pack[2], ['1 moneta', '2 monete', '5 numeri'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', quindi alla fine ci sono ' + pack[2] + ' zeri (non contare solo gli zeri iniziali dei due fattori!).',
        { mode: 'mc', trap: 'Zeri finali aggiuntivi generati dal prodotto dei fattori' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Ogni giorno si esercita a scrivere ' + perDay + ' parole, e continua per ' + weeks + ' settimane. Quante parole ha scritto in totale?',
        tot + ' mele', [(perDay * weeks) + ' mele', (perDay * weeks * 5) + ' mele', (tot + perDay) + ' mele'],
        '1 settimana = 7 giorni, ' + weeks + ' settimane = ' + days + ' giorni; in totale ha scritto ' + perDay + ' × ' + days + ' = ' + tot + ' parole.',
        { mode: 'fill', trap: 'Quantità nascosta (1 settimana = 7 giorni)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['crostatina', 'pane', 'mela', 'arancia']);
      return H.mkQ(2, 'Quanti lati dritti ha un ' + snack + ' costa ' + price + ' euro; la signora Giulia ha comprato "una dozzina e mezza". Quanto deve pagare in totale?',
        ans + ' €', [(price * 12) + ' €', (price * 6) + ' €', (price * 15) + ' €'],
        '"Una dozzina e mezza" = 12 + 6 = 18 pezzi; prezzo totale = ' + price + ' × 18 = ' + ans + ' euro.',
        { mode: 'fill', trap: 'Quantità nascosta (una dozzina e mezza = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'La casa di Lorenzo dista dalla scuola ' + dist + ' metri; ogni giorno va e torna da scuola a piedi ("andata e ritorno"). In ' + days + ' giorni di scuola, quanti metri percorre a piedi in totale?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Distanza giornaliera andata e ritorno = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' giorni percorre in totale ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' metri (non dimenticare di moltiplicare per 2!).',
        { mode: 'fill', trap: 'Dimenticare di moltiplicare per 2 per andata e ritorno' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'In libreria ogni enciclopedia costa ' + pBook + ' euro e ogni zaino costa ' + pBag + ' euro. La biblioteca ha comprato soltanto ' + books + ' enciclopedie: quanto deve pagare in totale?',
        ans + ' €', [(ans + pBag) + ' €', (books * pBag) + ' €', (books * (pBook + pBag)) + ' €'],
        'Il prezzo dello zaino è un dato superfluo; prezzo totale = ' + pBook + ' × ' + books + ' = ' + ans + ' euro.',
        { mode: 'fill', trap: 'Distrazione con informazioni superflue' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Sofia, calcolando "' + a + ' × 12", ha letto per sbaglio 21 al posto di 12. Di quanto è maggiore il risultato ottenuto rispetto alla risposta corretta?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Ha contato in più (21 - 12) = 9 volte ' + a + ', quindi in più ci sono ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Errore di lettura del moltiplicatore: trovare la differenza' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Problema con espressione) Il biglietto d\'ingresso al parco costa ' + pAdult + ' euro per ogni adulto e ' + pKid + ' euro per ogni bambino. 2 insegnanti accompagnano ' + name + ' e ' + friends + ' alunni al parco: quanto devono pagare in totale per tutti i biglietti?',
        tot + ' €', [(friends * pKid + adults * pAdult) + ' €', (kids * pKid) + ' €', ((kids + adults) * pKid) + ' €'],
        'Numero totale di bambini = ' + name + ' (1 persona) + ' + friends + ' alunni = ' + kids + ' persone! Espressione: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' euro.',
        { mode: 'word', trap: 'Protagonista e N compagni (dimenticato di aggiungere +1 per il protagonista)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Rompicapo) Usando ciascuna delle carte numerate "' + pack[0] + '" una sola volta, forma due numeri a due cifre da moltiplicare per ottenere il "prodotto massimo". Qual è questo prodotto massimo?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Metti le due cifre maggiori alle decine e rendi i due numeri il più vicini possibile: ' + bestExpr + ' = ' + best + ' (confronta le due coppie scambiando le unità: ' + pack[2] + ' e ' + pack[3] + ', prendendo il maggiore ' + best + ')。',
        { mode: 'word', trap: 'Per il prodotto massimo la differenza tra i due numeri deve essere minima' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Togli uno 0 alla fine del dividendo e del divisore: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', quindi il quoziente è ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Scomponi ' + d + ' arrotondato alla decina per stimare il quoziente; verifica: ' + d + ' × ' + q + ' = ' + n + ', il quoziente è ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Prima dividi le prime due cifre per ' + d + ' per ottenere le decine del quoziente, poi abbassa le unità e continua: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' = (scrivi quoziente e resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + ' (il resto deve essere minore del divisore ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' = (attenzione: se le unità non bastano per dividere, metti 0 al quoziente!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Con ' + (q / 10) + ' alle decine, il resto delle unità ' + r + ' è minore del divisore ' + d + ' , quindi bisogna mettere 0 alle unità e si ottiene ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Senza eseguire la divisione in colonna, stabilisci quante cifre ha il quoziente di « ' + n + ' ÷ ' + d + ' ».',
        'Una cifra', ['Due cifre', 'Tre cifre', 'Quattro cifre'],
        'Le prime due cifre del dividendo ' + Math.floor(n / 10) + ' è minore del divisore ' + d + ', non bastano per mettere 1 alle decine, quindi il quoziente ha una sola cifra.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Quando il divisore è « ' + d + ' », nella divisione si arrotonda spesso per difetto ' + d + ' a ' + (Math.floor(d / 10) * 10) + ' per stimare il quoziente. Se il quoziente stimato moltiplicato per il divisore è maggiore del dividendo, come bisogna correggerlo?',
        'Diminuire di 1 la stima iniziale', ['Aumentare di 1 la stima iniziale', 'Aggiungere il resto al quoziente', 'Ricalcolare arrotondando per eccesso'],
        'Arrotondando per difetto si rimpicciolisce il divisore e la stima iniziale risulta troppo alta; quindi, se il prodotto supera il dividendo, bisogna diminuire il quoziente di 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Un numero diviso ' + d + ', il quoziente è ' + q + ', dà resto ' + r + '. Qual è questo dividendo?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividendo = divisore × quoziente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'Nell\'operazione «□ ÷ ' + d + ' = 15 ... ★», qual è il valore massimo possibile per il resto ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Il resto deve essere sempre minore del divisore, quindi resto massimo = divisore − 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Una fabbrica ha prodotto ' + tot + ' tortini, e ne confeziona ' + perBox + ' in ogni scatola. Quante scatole si possono riempire esattamente?',
        boxes + ' panetti', [(boxes + 1) + ' panetti', (boxes - 1) + ' panetti', (boxes + 10) + ' panetti'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' scatole.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'La maestra Chiara ha comprato ' + qty + ' pezzi ' + item + ', pagando in totale ' + tot + ' euro; in media quanto costa ogni ' + item + '?',
        price + ' €', [(price + 2) + ' €', (price - 2) + ' €', (qty) + ' €'],
        'Prezzo unitario = ' + tot + ' ÷ ' + qty + ' = ' + price + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Alla gita scolastica partecipano in totale ' + people + ' tra alunni e insegnanti; ogni pullman può trasportare al massimo ' + cap + ' persone. Qual è il numero minimo di pullman da noleggiare?',
        need + ' taxi', [full + ' taxi', (need + 1) + ' taxi', rem + ' taxi'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxi) … ' + rem + ' (persone); le ' + rem + ' persone richiedono comunque 1 pullman in più (arrotondamento per eccesso), quindi servono in totale ' + full + ' + 1 = ' + need + ' pullman.',
        { mode: 'fill', trap: 'Logica del resto: arrotondamento per eccesso (minimo necessario)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Prezzo di ogni ' + item + ' costa ' + price + ' euro; per la festa dello sport il budget è di ' + budget + ' euro. Numero massimo acquistabile di ' + item + '?',
        q + ' pezzi', [(q + 1) + ' pezzi', rem + ' pezzi', (q - 1) + ' pezzi'],
        budget + ' ÷ ' + price + ' = ' + q + ' (pezzi)... ' + rem + ' (euro); il resto non basta per comprare un altro pezzo (arrotondamento per difetto), quindi al massimo ' + q + ' pezzi.',
        { mode: 'fill', trap: 'Logica del resto: arrotondamento per difetto (massimo acquistabile)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Calcola con il metodo rapido « ' + n + ' ÷ ' + d + ' »; quali sono il quoziente e il resto? (Attenzione al resto!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Togliendo uno 0 sia al dividendo sia al divisore, il quoziente non cambia (resta ' + q + '), ma il resto risulta diviso per 10, quindi bisogna rimettere uno 0 e il resto è ' + r + ' (non ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Proprietà invariantiva: dimenticato di rimettere lo 0 al resto' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Una pasticceria ha sfornato ' + tot + ' biscotti, e ne mette ' + box + ' per riempire un barattolo. Quanti biscotti bisogna sfornare ancora al minimo per riempire esattamente un numero intero di barattoli senza avanzi?',
        need + ' biscotti', [rem + ' biscotti', (full + 1) + ' biscotti', (box + rem) + ' biscotti'],
        tot + ' ÷ ' + box + ' = ' + full + ' (barattoli)... ' + rem + ' (biscotti); per completare l\'ultimo barattolo mancano ancora ' + box + ' − ' + rem + ' = ' + need + ' biscotti.',
        { mode: 'fill', trap: 'Completamento del resto (divisore meno resto)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Affinché la divisione con il numero di tre cifre «□ ' + mid + '8 ÷ ' + d + ' » abbia un quoziente a 【due cifre】, qual è la cifra minima da inserire nella casella □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Perché il quoziente abbia due cifre, le prime due cifre «□ ' + mid + ' » devono essere maggiori o uguali a ' + d + '. Se si inserisce ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' non basta per dividere, quindi il minimo da inserire è ' + minDigit + '!',
        { mode: 'fill', trap: 'Valore soglia per le cifre del quoziente: dimenticato il confronto' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Nella biblioteca scolastica ci sono ' + a + ' libri di narrativa, che sono esattamente ' + k + ' volte i libri di consultazione. Quanti sono i libri di consultazione?',
        b + ' libri', [(a * k) + ' libri', (a - k) + ' libri', (b + 2) + ' libri'],
        'I libri di narrativa sono ' + k + ' volte i libri di consultazione; per trovare la quantità minore (libri di consultazione) bisogna dividere: ' + a + ' ÷ ' + k + ' = ' + b + ' libri.',
        { mode: 'fill', trap: 'Errore: moltiplicare in un problema inverso con «volte»' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Problema con operazione) Una fattoria ha raccolto ' + tot + ' arance; mettendo ' + perBox + ' per riempire una cassetta (ogni cassetta si vende a ' + pBox + ' euro), mentre le arance rimaste si vendono sfuse (a ' + pOne + ' euro l\'una). Quanto si incassa in totale vendendo tutto?',
        rev + ' €', [(boxes * pBox) + ' €', ((boxes + 1) * pBox) + ' €', (tot * pOne) + ' €'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (cassette)... ' + rem + ' (arance); incasso totale = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' euro.',
        { mode: 'word', trap: 'Calcolo dell\'incasso totale ridistribuendo il resto' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Problema con operazione) Il supermercato A vende ' + n1 + ' cartoni di latte a ' + tot1 + ' euro in totale; il supermercato B vende ' + n2 + ' cartoni dello stesso latte a ' + tot2 + ' euro in totale. Quale supermercato conviene di più al cartone? Di quanti euro costa meno ogni cartone?',
        'Supermercato B, 2 euro in meno al cartone', ['Supermercato A, 2 euro in meno al cartone', 'Supermercato B, 4 euro in meno al cartone', 'I prezzi dei due supermercati sono uguali'],
        'Supermercato A al cartone = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' euro; Supermercato B al cartone = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' euro; il supermercato B costa meno al cartone di ' + p1 + ' − ' + p2 + ' = 2 euro.',
        { mode: 'word', trap: 'Per confrontare i prezzi unitari non confrontare mai direttamente il prezzo totale' });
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
      return H.mkQ(1, n + ' : qual è il ' + k + ' ° multiplo?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Il ' + k + ' ° multiplo = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Elenca «tutti i divisori» di ' + pack[0] + ' (vale solo se sono tutti giusti):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Usa il metodo dell\'arcobaleno a coppie per trovare tutti i numeri che dividono esattamente ' + pack[0] + ' , senza tralasciare 1 e il numero stesso: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'La cifra ' + n + ' : quanti divisori distinti ha?',
        fs.length + ' mele', [(fs.length - 1) + ' mele', (fs.length + 1) + ' mele', (fs.length - 2) + ' mele'],
        n + ' : tutti i suoi divisori sono ' + fs.join(', ') + ', in totale sono ' + fs.length + ' mele.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Quale dei seguenti numeri è rispetto a ' + n + ' un multiplo?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', senza resto, quindi ' + good + ' è ' + n + ' — ne è multiplo.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Quale dei seguenti numeri è rispetto a ' + n + ' un divisore?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (divisione esatta), quindi ' + good + ' è ' + n + ' — ne è divisore.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Il numero ' + n + ' : quali sono rispettivamente il «divisore massimo» e il «multiplo minimo»?',
        'Tutti ' + n, ['1 e ' + n, n + ' e ' + (2 * n), '1 e ' + (2 * n)],
        'Per ogni numero intero positivo il divisore minimo è 1 e il divisore massimo è il numero stesso (' + n + '); anche il multiplo minimo è il numero stesso (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Poiché ' + a + ' × ' + b + ' = ' + prod + ', quale delle seguenti affermazioni è «corretta»?',
        prod + ' è ' + a + ' (ne è multiplo), ' + a + ' è ' + prod + ' (ne è divisore)',
        [a + ' è ' + prod + ' (ne è multiplo), ' + prod + ' è ' + a + ' (ne è divisore)',
         prod + ' è ' + a + ' e ' + b + ' (ne è divisore)',
         a + ' è ' + b + ' (ne è multiplo)'],
        'Ricorda la regola: «Il numero maggiore è multiplo del minore, il minore è divisore del maggiore».', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Quale dei seguenti numeri è multiplo di 2 (numero pari)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'I numeri che hanno come cifra delle unità 0, 2, 4, 6 o 8 sono tutti multipli di 2; solo ' + even + ' corrisponde.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Quale dei seguenti numeri «è divisibile per 5»?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'I numeri che terminano con 0 o 5 sono tutti multipli di 5, ' + good + ' corrisponde.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Senza eseguire la divisione, usa la somma delle cifre per capire quale dei seguenti numeri è un «multiplo di 3»:',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Se la somma delle cifre è divisibile per 3, allora il numero è multiplo di 3: ' + good + ' ha una somma delle cifre divisibile per 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Tra 1 e ' + limit + ' , quanti numeri sono ciascuno rispetto a ' + n + ' un multiplo?',
        cnt + ' mele', [(cnt - 1) + ' mele', (cnt + 1) + ' mele', (cnt + 2) + ' mele'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', quindi ci sono in totale ' + cnt + ' mele.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Scomponi ' + n + ' cartoncini quadrati uguali senza spazi vuoti per formare un rettangolo (non contando le rotazioni uguali, come 2×6 e 6×2), quanti modi diversi ci sono?',
        pairs + ' modi', [(pairs * 2) + ' modi', (pairs + 1) + ' modi', (pairs - 1) + ' modi'],
        'Il numero di modi corrisponde per ' + n + ' alle coppie dei suoi divisori (in totale ' + getFactors(n).length + ' divisori, abbinati in ' + pairs + ' coppie), cioè ' + pairs + ' modi.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Un numero misterioso è rispetto a ' + k + ' un suo divisore, e rispetto a ' + k + ' un suo multiplo. Qual è questo numero misterioso?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Il divisore massimo e il multiplo minimo di un numero sono entrambi il numero stesso, quindi l\'unico numero che soddisfa entrambe le condizioni è ' + k + '!',
        { mode: 'fill', trap: 'Il divisore massimo è uguale al multiplo minimo' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Il numero ' + n + ' : quanti divisori distinti ha? (Attenzione al fattore ripetuto ' + s + ' × ' + s + '!)',
        fs.length + ' mele', [(fs.length + 1) + ' mele', (fs.length - 1) + ' mele', (fs.length + 2) + ' mele'],
        n + ' : i suoi divisori sono ' + fs.join(', ') + '. Poiché ' + s + ' × ' + s + ' = ' + n + '，' + s + ' si conta una sola volta, ci sono in totale un numero dispari (' + fs.length + ' ) di divisori!',
        { mode: 'fill', trap: 'Quadrato perfetto: il divisore ripetuto si conta una sola volta' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Qual è il «più piccolo numero di ' + (ask3 ? 'Mer' : 'due') + ' cifre» che sia contemporaneamente multiplo di 2, 3 e 5?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Essendo multiplo sia di 2 sia di 5, la cifra delle unità deve essere 0; dovendo essere anche divisibile per 3, cioè un multiplo di 30, il più piccolo ' + (ask3 ? 'Il numero di tre cifre è 120' : 'Il numero di due cifre è 30') + '。',
        { mode: 'fill', trap: 'Un multiplo comune di 2/3/5 ha sempre 0 come cifra delle unità' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'in ' + lo + ' fino a ' + hi + ' , tutti i multipli di ' + n + ' : qual è la somma?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'I multipli corrispondenti sono ' + list.join(', ') + ', somma = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Multipli nell\'intervallo: estremi omessi o risposta con la quantità' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Riguardo al numero di divisori di «1», quale delle seguenti affermazioni è «corretta»?',
        '1 ha solo 1 divisore (cioè 1 stesso)', ['1 ha 2 divisori', '1 non ha nessun divisore', '1 non è un divisore degli altri numeri interi'],
        '1 ha solo 1 divisore; inoltre, 1 è il divisore più piccolo di tutti i numeri interi positivi.', { mode: 'mc', trap: 'Errore comune: pensare che tutti i numeri abbiano almeno 2 divisori' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Elenca tutti i numeri «sia ' + pack[0] + ' un suo divisore, e rispetto a ' + pack[1] + ' come multipli» (punteggio solo se tutti esatti):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Trova prima ' + pack[0] + ' : i suoi divisori, poi filtra i numeri divisibili per ' + pack[1] + ' esattamente: ' + pack[2] + ' (non dimenticare ' + pack[1] + ' e ' + pack[0] + ' stesso!).',
        { mode: 'mc', trap: 'Selezione con doppia condizione (inclusi gli estremi e il numero stesso)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Sfida) Il numero di tre cifre « ' + d1 + '□' + d2 + ' » è un multiplo di 3. Qual è la cifra «massima» che si può inserire nel quadratino □? Quante cifre possibili ci sono in tutto?',
        'Massimo ' + maxX + ', in totale sono ' + cands.length + ' mele',
        ['Massimo ' + (maxX - 3) + ', in totale sono ' + (cands.length - 1) + ' mele', 'Massimo 9, in tutto 3', 'Massimo ' + maxX + ', in totale sono ' + (cands.length - 1) + ' mele'],
        'Somma delle cifre = ' + d1 + ' + ' + d2 + ' + □ deve essere un multiplo di 3, si può inserire ' + cands.join(', ') + ', massimo ' + maxX + ', in totale sono ' + cands.length + ' in tutto (attenzione: si può inserire 0 alle decine!).',
        { mode: 'mc', trap: 'Dimenticato lo 0 nel quadratino delle decine' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Problema con espressione) Nella lezione di educazione fisica ci sono ' + tot + ' alunni; l\'insegnante vuole dividerli in gruppi uguali, con un numero di alunni per gruppo compreso tra 4 e 10 (inclusi 4 e 10), senza lasciare nessuno escluso. Quanti modi diversi ci sono per formare i gruppi?',
        valid.length + ' modi', [(valid.length + 1) + ' modi', (valid.length - 1) + ' modi', getFactors(tot).length + ' modi'],
        'Il numero di alunni per gruppo deve dividere ' + tot + ' ; i divisori compresi tra 4 e 10 sono: ' + valid.join(', ') + ', quindi ci sono in totale ' + valid.length + ' modi.',
        { mode: 'word', trap: 'Problema di raggruppamento con divisori in un intervallo' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Per ' + pack[0] + ' e ' + pack[1] + ' , trova il massimo comune divisore (MCD):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' e ' + pack[1] + ' : il più grande dei divisori comuni è ' + h + ' (non confondere con il mcm!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Per ' + pack[0] + ' e ' + pack[1] + ' , trova il minimo comune multiplo (mcm):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' e ' + pack[1] + ' : il primo multiplo comune è ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Elenca «tutti i divisori» di ' + pack[0] + ' e ' + pack[1] + ' , trova «tutti i divisori comuni» (punteggio solo se tutti esatti):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Trova prima l\'MCD, poi elenca tutti i divisori dell\'MCD per ottenere tutti i divisori comuni: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Elenca «tutti i divisori» di ' + pack[0] + ' e ' + pack[1] + ' , trova i «primi tre multipli comuni» (punteggio solo se tutti esatti):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Tutti i multipli comuni sono multipli del mcm (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Sapendo che ' + bg + ' è ' + sm + ' , allora di ' + sm + ' e ' + bg + ' quali sono rispettivamente l\'MCD e il mcm?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Quando il numero maggiore è multiplo del minore: il minore è l\'MCD (' + sm + '), il maggiore è il mcm (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' e ' + pack[1] + ' quali sono rispettivamente l\'MCD e il mcm?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' e ' + pack[1] + ' non hanno divisori comuni maggiori di 1 (sono coprimi), quindi MCD = 1 e mcm = prodotto dei due numeri = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Tra 1 e 100, ' + pack[0] + ' e ' + pack[1] + ' : qual è il più grande multiplo comune?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', il più grande multiplo comune = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Il minimo comune multiplo (mcm) di due numeri è ' + l + ', qual è il ' + k + ' ° multiplo comune di questi due numeri?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Il ' + k + ' ° multiplo comune = mcm × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Il massimo comune divisore (MCD) di due numeri A e B è ' + h + ', quanti divisori comuni hanno in tutto A e B?',
        fs.length + ' mele', [(fs.length - 1) + ' mele', (fs.length + 1) + ' mele', '1 moneta'],
        'Tutti i divisori comuni dei due numeri sono i divisori dell\'MCD (' + h + '): ' + fs.join(', ') + ', in tutto ' + fs.length + ' mele.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'L\'autobus A parte ogni ' + pack[0] + ' minuti e l\'autobus B parte ogni ' + pack[1] + ' minuti. Se entrambi partono insieme alle 8:00, dopo quanti minuti al minimo partiranno di nuovo insieme?',
        pack[2] + ' minuti', [H.gcd(pack[0], pack[1]) + ' minuti', (pack[0] + pack[1]) + ' minuti', (pack[2] * 2) + ' minuti'],
        'Per sapere quando ripartono insieme si calcola mcm(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minuti.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Ci sono due nastri, uno rosso e uno blu, lunghi rispettivamente ' + pack[0] + ' cm e ' + pack[1] + ' cm; si vogliono tagliare entrambi in pezzi di uguale lunghezza senza avanzare nulla. Qual è la lunghezza massima in cm di ciascun pezzo?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Per trovare la lunghezza massima di ciascun pezzo si calcola MCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Per due numeri interi positivi qualsiasi, quale delle seguenti affermazioni è sempre vera?',
        'Il divisore comune minimo è sempre 1, e non esiste un multiplo comune massimo',
        ['Il multiplo comune massimo è sempre il prodotto dei due numeri', 'Il minimo comune multiplo è sempre minore del massimo comune divisore', 'I due numeri non hanno mai il divisore comune 1'],
        '1 è divisore di qualsiasi numero, quindi il divisore comune minimo è sempre 1; i multipli continuano all\'infinito, quindi non esiste un multiplo comune massimo.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Tagliando due assicelle di legno lunghe rispettivamente ' + pack[0] + ' cm e ' + pack[1] + ' cm in pezzi uguali della lunghezza massima possibile (senza avanzi), «quanti pezzi si ottengono in tutto»? (Attenzione: chiede il numero di pezzi!)',
        seg + ' pezzi', [pack[2] + ' pezzi', (pack[0] / pack[2]) + ' pezzi', (pack[1] / pack[2]) + ' pezzi'],
        'Lunghezza massima di ogni pezzo = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; numero totale di pezzi = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' pezzi (non rispondere solo con l\'MCD!).',
        { mode: 'fill', trap: 'Errore tipico con l\'MCD: dare la lunghezza di un pezzo invece del numero totale di pezzi' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'La campana A suona ogni ' + pack[0] + ' minuti e la campana B suona ogni ' + pack[1] + ' minuti. Le due campane suonano insieme alle 8:00 del mattino; a che ora suoneranno di nuovo insieme?',
        'Di mattina, alle ' + pack[3], ['ore 8: ' + (pack[0] + pack[1]), 'ore 8: ' + pack[1], 'ore 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minuti; alle ore 8:00 aggiungiamo ' + pack[2] + ' minuti = ore ' + pack[3] + '。',
        { mode: 'mc', trap: 'Conversione del mcm in orario con riporto' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Con adesivi rettangolari di lunghezza ' + pack[1] + ' cm e largo ' + pack[0] + ' cm, affiancati senza sovrapposizioni per formare il quadrato più piccolo possibile, quanti adesivi servono al minimo?',
        blocks + ' adesivi', [side + ' adesivi', ((side / pack[0]) + (side / pack[1])) + ' adesivi', (blocks * 2) + ' adesivi'],
        'Lato minimo del quadrato = mcm(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; sul lato lungo servono ' + (side / pack[1]) + ' adesivi, sul lato corto servono ' + (side / pack[0]) + ' adesivi, in totale servono ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' adesivi (non rispondere con il lato ' + side + '!)。',
        { mode: 'fill', trap: 'mcm con quadrato: dimenticato di moltiplicare il numero di pezzi sui due lati' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'L\'insegnante distribuisce ' + pack[0] + ' caramelle e ' + pack[1] + ' biscotti in parti uguali al maggior numero possibile di bambini, senza avanzi. Quanti dolci in totale riceve ciascun bambino tra caramelle e biscotti?',
        each + ' pezzi', [kids + ' pezzi', (pack[0] / kids) + ' pezzi', (pack[1] / kids) + ' pezzi'],
        'Numero massimo di bambini = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' bambini; ciascuno riceve ' + (pack[0] / kids) + ' caramelle + ' + (pack[1] / kids) + ' biscotti = ' + each + ' pezzi.',
        { mode: 'fill', trap: 'Richiesta la quantità totale a testa, non il numero di bambini' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Un sacchetto contiene più di 10 biglie; sia dividendole in parti uguali tra ' + pack[0] + ' bambini sia tra ' + pack[1] + ' bambini, «avanza sempre 1 biglia». Qual è il numero minimo di biglie nel sacchetto?',
        ans + ' pallini', [pack[2] + ' pallini', (pack[2] - 1) + ' pallini', (pack[0] * pack[1] + 1) + ' pallini'],
        'Trova prima mcm(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', poi aggiungi la biglia di resto per ottenere ' + ans + ' pallini.',
        { mode: 'fill', trap: 'Problema con lo stesso resto: serve mcm + resto' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Il numero A è ' + pack[0] + ', il massimo comune divisore di A e B è ' + pack[2] + ', e il minimo comune multiplo è ' + pack[3] + '. Qual è il numero B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Usando la proprietà «A × B = MCD × mcm»: B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Calcolo inverso del numero incognito (A × B = MCD × mcm)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Problema con espressione) Leonardo va in biblioteca ogni ' + pack[0] + ' giorni e Sofia va in biblioteca ogni ' + pack[1] + ' giorni. Se sono andati insieme in biblioteca il ' + startDay + ' maggio, in che giorno di maggio si incontreranno di nuovo in biblioteca?',
        'Il ' + nextDay + ' del mese', ['Il ' + pack[2] + ' del mese', 'Il ' + (startDay + pack[0] + pack[1]) + ' del mese', 'Il ' + (nextDay - 1) + ' del mese'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' giorni; dal ' + startDay + ' maggio aggiungiamo ' + pack[2] + ' giorni = ' + nextDay + ' maggio (non rispondere direttamente ' + pack[2] + ' maggio dimenticando di aggiungere la data iniziale ' + startDay + '!)。',
        { mode: 'word', trap: 'Calcolo della data: dimenticato di aggiungere il giorno iniziale' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Problema con espressione) Tagliando un foglio rettangolare lungo ' + pack[0] + ' cm e largo ' + pack[1] + ' cm in diversi quadrati uguali dell\'area massima possibile, senza avanzare carta, quanti quadrati si possono ritagliare in tutto?',
        cnt + ' adesivi', [side + ' adesivi', ((pack[0] / side) + (pack[1] / side)) + ' adesivi', (cnt * 2) + ' adesivi'],
        'Lato massimo del quadrato = MCD(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; lungo la lunghezza si ritagliano ' + (pack[0] / side) + ' pezzi, lungo la larghezza ' + (pack[1] / side) + ' pezzi, in totale ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' adesivi.',
        { mode: 'word', trap: 'Ritagliare i quadrati massimi da un rettangolo (MCD poi numero di pezzi)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Prima moltiplicazioni e divisioni, poi addizioni e sottrazioni: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Calcola prima la divisione ' + b + ' ÷ ' + d + ' = ' + q + ', poi calcola ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Calcola: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calcola prima dentro le parentesi: ' + a + ' + ' + b + ' = ' + (a + b) + ', poi moltiplica per ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Calcola: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Calcola prima dentro le parentesi: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi dividi per ' + d + ' e ottieni ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calcola prima entrambe le moltiplicazioni: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Per la proprietà distributiva della moltiplicazione, (' + a + ' + ' + b + ') × ' + c + ' a quale delle seguenti espressioni è uguale?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Proprietà distributiva: ogni termine tra parentesi va moltiplicato separatamente per ' + c + ', cioè ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Calcolo rapido con la proprietà distributiva della moltiplicazione: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Raccogli il fattore comune ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Calcolo rapido con la proprietà distributiva della moltiplicazione: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Raccogli il fattore comune ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Calcola in modo rapido con la proprietà distributiva della moltiplicazione: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Scomponi ' + k + ' scomponilo in (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Calcola in modo rapido con la proprietà distributiva della moltiplicazione: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Scomponi ' + k + ' scrivilo come (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Calcolo veloce: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Sottrarre due numeri di seguito equivale a sottrarre la loro somma: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Ha comprato ' + qty + ' set di cancelleria; ogni set include un quaderno da ' + p1 + ' euro e una penna da ' + p2 + ' euro. Quanto deve pagare in tutto? (Scrivi l\'espressione con le parentesi)',
        tot + ' €', [(p1 + p2 * qty) + ' €', (p1 * qty + p2) + ' €', (tot + p2) + ' €'],
        'Espressione: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Calcolo veloce: ' + a + ' × 99 + ' + a + ' = (nota che alla fine ' + a + ' è uguale a ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Termine ×1 nascosto nella proprietà distributiva' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Calcola: ' + a + ' ÷ ' + b + ' × ' + c + ' = (attenzione: moltiplicazioni e divisioni vanno eseguite da sinistra a destra!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Moltiplicazioni e divisioni hanno la stessa priorità e vanno eseguite da sinistra a destra: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', poi moltiplica per ' + c + ' e ottieni ' + ans + ' (non moltiplicare prima di dividere!).',
        { mode: 'fill', trap: 'Eseguire prima la moltiplicazione a destra invece di procedere da sinistra a destra' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Addizioni e sottrazioni hanno la stessa priorità e vanno eseguite da sinistra a destra: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + ' (non mettere per errore + ' + c + ' dentro le parentesi dopo il meno facendolo diventare una sottrazione!).',
        { mode: 'fill', trap: 'Confondere a - b + c con a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'In quale delle seguenti espressioni i due lati NON sono uguali? (Attenzione: non si può scomporre il divisore!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, ma 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50: i due risultati sono completamente diversi!',
        { mode: 'mc', trap: 'Applicare per errore la proprietà distributiva al divisore' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Calcola in modo rapido dividendo in serie: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Dividere per due numeri di seguito equivale a dividere per il loro prodotto: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Nelle divisioni in serie, sottrarre i divisori o dividere prima per il secondo' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Lorenzo aveva ' + tot + ' euro; dopo aver speso ' + spent + ' euro per comprare dei libri, divide il resto in parti uguali per ' + days + ' giorni come paghetta. Quale espressione calcola correttamente la paghetta giornaliera?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Bisogna prima trovare il resto (mettendo la sottrazione tra parentesi), poi dividere per ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Mancano le parentesi nell\'espressione (espressione errata)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Problema con espressione: usa obbligatoriamente le parentesi) ' + name + ' Con 200 euro ha comprato pennarelli per ' + q + ' scatole di biscotti da ' + p + ' euro e ha diviso il resto in parti uguali tra le 2 sorelline. Quanti euro riceve ciascuna sorellina?',
        each + ' €', [rem + ' €', (paid - p * q / 2) + ' €', (each + 5) + ' €'],
        'Espressione: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' euro.',
        { mode: 'word', trap: 'Servono le parentesi nell\'espressione (altrimenti si divide prima di sottrarre)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Calcolo rapido avanzato) Senza fare i conti a mano, usa la proprietà distributiva della moltiplicazione: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Scomponi ' + (2 * c) + ' × ' + halfB + ' riscrivilo come ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; poi raccogli ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Trasformare un multiplo e poi applicare la proprietà distributiva' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Quale delle seguenti è una «frazione propria»?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 e 1/' + d],
        'Una frazione propria ha il numeratore minore del denominatore (valore < 1); quindi solo ' + n + '/' + d + ' corrisponde.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Quale delle seguenti è una «frazione impropria»?',
        n + '/' + d, [(d - 1) + '/' + d, '2 e 1/' + d, '1/' + d],
        'Una frazione impropria ha il numeratore maggiore o uguale al denominatore (valore ≥ 1), quindi ' + n + '/' + d + ' è una frazione impropria.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Trasforma il numero misto « ' + w + ' e ' + r + '/' + d + ' » in una frazione impropria:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Numeratore = parte intera × denominatore + numeratore iniziale = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', il denominatore resta invariato e si ottiene ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Trasforma la frazione impropria « ' + num + '/' + d + ' » in un numero misto:',
        w + ' e ' + r + '/' + d, [(w - 1) + ' e ' + (r + d) + '/' + d, r + ' e ' + w + '/' + d, (w + 1) + ' e ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', il quoziente è la parte intera e il resto è il numeratore, quindi si ottiene ' + w + ' e ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Trasforma la frazione impropria « ' + num + '/' + d + ' » in un numero intero:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (senza resto), quindi è esattamente uguale al numero intero ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Scrivi il numero intero « ' + w + ' » come frazione impropria con denominatore ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', quindi ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' e ' + r + '/' + d + ' » contiene quanti 1/' + d + '?',
        cnt + ' mele', [(w + r) + ' mele', (w * d) + ' mele', r + ' mele'],
        'Trasforma prima in frazione impropria ' + cnt + '/' + d + ', quindi ci sono in tutto ' + cnt + ' unità frazionarie 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' e ' + r + '/' + d + ' » è uguale a quale delle seguenti espressioni?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Un numero misto indica la parte intera «più» la parte frazionaria propria, cioè ' + w + ' + ' + r + '/' + d + ' (non moltiplicati!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'La frazione impropria « ' + num + '/' + d + ' » si trova tra quali due numeri interi consecutivi?',
        w + ' e ' + (w + 1), [(w - 1) + ' e ' + w, (w + 1) + ' e ' + (w + 2), '0 e 1'],
        num + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ', è maggiore di ' + w + ' e minore di ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Confronta: « ' + w + ' e ' + r + '/' + d + ' » e « ' + rightNum + '/' + d + ' », quale è maggiore?',
        rightNum + '/' + d + ' è maggiore', [w + ' e ' + r + '/' + d + ' è maggiore', 'Sono uguali', 'Non si possono confrontare'],
        w + ' e ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Trasforma la frazione impropria « ' + num + '/' + d + ' » in numero misto e riduci ai minimi termini:',
        w + ' e 1/2', [w + ' e ' + half + '/' + d, (w + 1) + ' e 1/2', w + ' e 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' e ' + half + '/' + d + ', riducendo ai minimi termini si ottiene ' + w + ' e 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Scomponi ' + a + ' pizze vengono divise in parti uguali tra ' + d + ' compagni. Quante pizze riceve ciascuno? (Rispondi con un numero misto)',
        w + ' e ' + r + '/' + d + ' biscotti', [d + '/' + a + ' biscotti', (w + 1) + ' biscotti', w + ' e ' + d + '/' + r + ' biscotti'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ' biscotti.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'La frazione "' + d + '/' + d + ' » che tipo di frazione è?',
        'Frazione impropria', ['Frazione propria', 'Numero misto', 'Né frazione propria né frazione impropria'],
        'Per definizione, una frazione impropria ha «numeratore maggiore o UGUALE al denominatore» (valore ≥ 1), quindi ' + d + '/' + d + ' (= 1) è una frazione impropria!',
        { mode: 'mc', trap: 'Credere che numeratore uguale al denominatore sia una frazione propria' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Se «a/' + d + ' » è la frazione propria massima e «b/' + d + ' » è la frazione impropria minima (a e b sono interi positivi), calcola il valore di a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Numeratore della frazione propria massima a = ' + (d - 1) + '; numeratore della frazione impropria minima b = ' + d + ' (non confonderlo con ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Credere che il numeratore della frazione impropria minima sia d+1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Prendi in prestito 1 dal numero intero ' + w + ' per riscriverlo come numero misto: ' + w + ' = ' + (w - 1) + ' e □/' + d + ', quale numero va nella casella □?',
        String(d), [String(w), '1', String(d - 1)],
        'L\'1 preso in prestito = ' + d + '/' + d + ', quindi ' + w + ' = ' + (w - 1) + ' e ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Prendere 1 in prestito riscrivendolo con numeratore e denominatore uguali' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Riscrittura con prestito: « ' + w + ' e ' + r + '/' + d + ' = ' + (w - 1) + ' e □/' + d + ' », quale numero va inserito nel quadratino □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Si prende 1 in prestito dalla parte intera trasformandolo in ' + d + '/' + d + ', poi si aggiunge il precedente ' + r + '/' + d + ' e ottieni ' + newR + '/' + d + ' (non si aggiunge 10!).',
        { mode: 'fill', trap: 'Credere che prendere 1 in prestito in un numero misto aggiunga 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Ordina i seguenti quattro numeri dal MINORE al MAGGIORE: 2, 9/5, 1 e 3/5, 11/5 (tutti corretti per avere il punteggio):',
        '1 e 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 e 3/5 < 2 < 11/5', '1 e 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 e 3/5'],
        'Trasforma tutto in frazioni improprie con lo stesso denominatore: 1 e 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; dal minore al maggiore è quindi 1 e 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Confronto e ordinamento di numeri misti e frazioni' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Trasforma l\'espressione « ' + w + ' e ' + extra + '/' + d + ' » in un numero misto standard (la parte frazionaria deve essere una frazione propria ridotta ai minimi termini):',
        trueW + ' e ' + trueR + '/' + d,
        [w + ' e ' + trueR + '/' + d, (trueW + 1) + ' e ' + trueR + '/' + d, trueW + ' e ' + extra + '/' + d],
        extra + '/' + d + ' = 1 e ' + trueR + '/' + d + ', aggiungendo l\'intero ' + w + ' e ottieni ' + trueW + ' e ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Riportare la parte impropria nella parte intera' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Sfida) Alla frazione impropria « ' + num + '/' + d + ' » quanti «1/' + d + ' » bisogna aggiungere al minimo per ottenere il numero intero successivo? Qual è questo numero intero?',
        'Aggiungendo ' + need + ' parti, diventa il numero intero ' + nextW,
        ['Aggiungendo ' + r + ' parti, diventa il numero intero ' + nextW, 'Aggiungendo ' + need + ' parti, diventa il numero intero ' + w, 'Aggiungendo ' + (need + d) + ' parti, diventa il numero intero ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' e ' + r + '/' + d + ', per arrivare al numero intero successivo ' + nextW + ' manca ancora ' + need + '/' + d + ', cioè ' + need + ' unità frazionarie 1/' + d + '。',
        { mode: 'mc', trap: 'Completare fino al numero intero successivo' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Problema) Mettendo ' + kg + ' kg di riso vengono divisi in parti uguali in ' + bags + ' sacchetti. Quanti kg pesa ogni sacchetto? (Rispondi con un numero misto ridotto ai minimi termini)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Espressione: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (ricorda di ridurre ai minimi termini!).',
        { mode: 'word', trap: 'Divisione trasformata in numero misto ridotto ai minimi termini' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Il rettangolo in figura è diviso in parti uguali. Quale frazione dell\'intera figura è colorata? (Riduci ai minimi termini)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'La figura è divisa in ' + pack[0] + ' parti uguali, quelle colorate sono ' + pack[1] + ' parti, si ottiene ' + pack[1] + '/' + pack[0] + ', che ridotto ai minimi termini diventa ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Completa la frazione equivalente (espansione): ' + n + '/' + d + ' = □/' + (d * k) + ', quale numero va nella casella □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Il denominatore da ' + d + ' moltiplicato per ' + k + ' diventa ' + (d * k) + ', quindi anche il numeratore si moltiplica per ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Completa la frazione equivalente (espansione): ' + n + '/' + d + ' = ' + (n * k) + '/□: quale numero va nel quadratino □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Il numeratore è stato moltiplicato per ' + k + ', quindi anche il denominatore si moltiplica per ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Riduci la frazione « ' + nn + '/' + dd + ' » ai minimi termini:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Dividi numeratore e denominatore per il massimo comune divisore (MCD) ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Quale delle seguenti frazioni è già «ridotta ai minimi termini»?',
        base, ['6/9', '8/12', '10/15'],
        base + ' ha 1 come unico divisore comune tra numeratore e denominatore e non si può ridurre ulteriormente; le altre tre si possono semplificare.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Quale delle seguenti frazioni è equivalente a « ' + base[0] + '/' + base[1] + ' »?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Moltiplica numeratore e denominatore per ' + k + ' e ottieni ' + eq + ' (non «aggiungere» lo stesso numero a numeratore e denominatore!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Completa la frazione equivalente: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', quale numero va al posto di □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'è formato da ' + n + '/' + d + ' amplificato per ' + k2 + ' volte: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 è maggiore', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 è maggiore', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 è maggiore', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 è maggiore', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Confronta amplificando le frazioni « ' + pack[0] + ' » e « ' + pack[1] + ' », quale è maggiore?',
        pack[2], [pack[2] === pack[0] + ' è maggiore' ? pack[1] + ' è maggiore' : pack[0] + ' è maggiore', 'Sono uguali', 'Non si possono confrontare'],
        'Confronta riducendo allo stesso denominatore: ' + pack[3] + ', quindi ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Trasforma il numero misto « ' + w + ' e ' + (base[0] * k) + '/' + (base[1] * k) + ' » ai minimi termini:',
        w + ' e ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' e ' + base[0] + '/' + base[1], w + ' e ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' e ' + base[0] + '/' + base[1]],
        'Per semplificare, dividi solo numeratore e denominatore della parte frazionaria per ' + k + '; la parte intera ' + w + ' resta invariata, ottenendo ' + w + ' e ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Scrivi « ' + (base[0] * k) + '/' + (base[1] * k) + ' » ridotta ai minimi termini:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Il MCD tra numeratore e denominatore è ' + k + ', quindi dividi entrambi per ' + k + ' e ottieni ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'Nella classe 4A ci sono in totale ' + tot + ' alunni, di cui ' + part + ' portano gli occhiali. Quale frazione della classe porta gli occhiali? (Riduci ai minimi termini)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' ridotto ai minimi termini dà ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Aggiungendo 【2 sia al numeratore che al denominatore】 della frazione propria «2/3», si ottiene «4/5». Come cambia il valore della frazione?',
        'Diventa più grande', ['Resta invariato', 'Diventa più piccolo', 'Diventa il doppio'],
        'Per amplificare si può solo «moltiplicare», non «sommare»! 2/3 = 10/15 e 4/5 = 12/15: aggiungere lo stesso numero positivo rende la frazione propria più grande.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Aggiungendo al numeratore di « ' + n + '/' + d + ' » il numero ' + addN + ', quanto bisogna 【aggiungere】 al denominatore affinché il valore della frazione non cambi?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Il numeratore passa da ' + n + ' diventa ' + (n + addN) + ' (moltiplicato per ' + k + ' ), quindi anche il denominatore va moltiplicato per ' + k + ' diventa ' + (d * k) + ', cioè aggiungendo ' + (d * k) + ' − ' + d + ' = ' + addD + ' (non aggiungere semplicemente ' + addN + '!)。',
        { mode: 'fill', trap: 'Trovare quanto aggiungere al denominatore dato l\'incremento del numeratore (prima trova il fattore)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minuti', '1 ora', '3/4', '45/60', '9/20', '4/5'],
        ['40 minuti', '1 ora', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' » che frazione è di « ' + pack[1] + ' »? (Riduci obbligatoriamente ai minimi termini)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Prima converti nella stessa unità, poi semplifica: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Conversione di unità e riduzione della frazione ai minimi termini' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Quale delle seguenti frazioni è compresa tra « ' + pack[0] + ' » e « ' + pack[1] + ' »?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Amplificando gli estremi allo stesso denominatore, si vede subito che la frazione intermedia è ' + pack[2] + '。',
        { mode: 'mc', trap: 'Trovare una frazione intermedia amplificando' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Ordina «2/3, 5/8, 7/12» dal 【maggiore al minore】 (punteggio solo se tutto è corretto):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Riduci al denominatore 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, quindi 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Ordinamento di tre frazioni con denominatore diverso (denominatore comune)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Osserva la figura: quale frazione dell\'intero è 【bianca (non colorata)】? (Riduci ai minimi termini; attenzione, chiede la parte bianca!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Ci sono ' + (pack[0] - pack[1]) + ' parti bianche, cioè ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (non rispondere per sbaglio con la parte colorata ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Domanda inversa sulla parte bianca non colorata' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 e 2/3'], [7, 4, '1 e 3/4'], [9, 4, '2 e 1/4'], [11, 5, '2 e 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Trasforma la frazione impropria « ' + (base[0] * k) + '/' + (base[1] * k) + ' » ai minimi termini e trasformala in numero misto:',
        base[2], [base[0] + '/' + base[1], '1 e 1/' + base[1], '3 e 1/' + base[1]],
        'Prima dividi entrambi per ' + k + ' e ottieni ' + base[0] + '/' + base[1] + ', poi trasforma in numero misto ottenendo ' + base[2] + '。',
        { mode: 'fill', trap: 'Dimenticanza di trasformare la frazione impropria in numero misto o di semplificare' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Quesito di ragionamento) Una frazione ridotta ai minimi termini è « ' + base[0] + '/' + base[1] + ' », e la somma del numeratore e del denominatore originali è ' + sum + '. Qual era la frazione originale?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'La somma di numeratore e denominatore ai minimi termini è ' + (base[0] + base[1]) + '; fattore di amplificazione = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; frazione originale = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Ricostruire la frazione prima della semplificazione tramite rapporto e somma' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema con espressione) Con pizze tutte della stessa dimensione, ' + p[0] + ' ne ha mangiato 3/4, ' + p[1] + ' ne ha mangiato 9/12 e Lorenzo ne ha mangiato 5/6. Chi ne ha mangiato di più? Quali due ne hanno mangiato la stessa quantità?',
        'Lorenzo di più; ' + p[0] + ' e ' + p[1] + ' hanno mangiato uguale',
        [p[1] + ' di più; ' + p[0] + ' e Lorenzo hanno mangiato uguale', p[0] + ' di più; tutti e tre quantità diverse', 'Tutti e tre hanno mangiato la stessa quantità'],
        'Denominatore comune 12: 3/4 = 9/12 (quindi ' + p[0] + ' e ' + p[1] + ' hanno mangiato uguale), mentre 5/6 = 10/12 è il maggiore, quindi Lorenzo ne ha mangiato di più!',
        { mode: 'mc', trap: 'Riconoscimento di frazioni equivalenti e confronto tra tre quantità' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Calcola: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (riduci ai minimi termini)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Addizione con lo stesso denominatore: il denominatore resta invariato e si sommano i numeratori: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Calcola: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (riduci ai minimi termini)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Calcola: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 e ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Trasforma 1 in ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (rispondi con un numero misto ai minimi termini)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Sommando i numeratori si ottiene ' + (a + b) + '/' + d + ', trasformato in numero misto ai minimi termini dà ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcola: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' = (riduci ai minimi termini)',
        ans, [(w1 + w2) + ' e ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Interi con interi, frazioni con frazioni: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calcola: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' = (rispondi con un numero misto ai minimi termini)',
        ans, [(w1 + w2) + ' e ' + (a + b) + '/' + d, (w1 + w2) + ' e ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Gli interi danno ' + (w1 + w2) + ', le frazioni danno ' + (a + b) + '/' + d + ' (raggiunto 1 si fa il riporto!), riordinando e semplificando si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Calcola: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' = (riduci ai minimi termini)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Sottraendo gli interi si ottiene ' + (w1 - w2) + ', sottraendo i numeratori si ottiene ' + (a - b) + '/' + d + ', dopo la semplificazione si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' e ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Calcola: ' + w1 + ' − ' + w2 + ' e ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' e ' + r + '/' + d, (w1 - w2) + ' e ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' e ' + r + '/' + d],
        'Scomponi ' + w1 + ' si scompone in ' + (w1 - 1) + ' e ' + d + '/' + d + ', poi sottrai ' + w2 + ' e ' + r + '/' + d + ' = ' + ans + ' (non dimenticare il prestito di 1!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (rispondi con un numero misto ai minimi termini)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (riduci ai minimi termini)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Calcola da sinistra a destra: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'La corda rossa è lunga ' + w1 + ' e ' + a + '/' + d + ' m e una corda blu è lunga ' + w2 + ' e ' + b + '/' + d + ' m. Quanto sono lunghe le due corde insieme in metri? (Riduci ai minimi termini)',
        ans + ' m', [(w1 + w2) + ' e 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' e 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'In una bottiglia ci sono ' + w + ' e ' + r + '/' + d + ' L di succo d\'arancia; dopo averne bevuti ' + drink + '/' + d + ' L, quanti litri di succo d\'arancia restano?',
        w + ' e ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' e ' + (r - drink) + '/' + d + ' L', w + ' e ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' e ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' e ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Calcola: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' = (attenzione: se il numeratore è troppo piccolo, serve il prestito di 1 intero!)',
        ans, [(w1 - w2) + ' e ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Il numeratore ' + a + ' ＜ ' + b + ', quindi bisogna prendere in prestito 1 intero: ' + w1 + ' e ' + a + '/' + d + ' = ' + (w1 - 1) + ' e ' + (a + d) + '/' + d + ', meno ' + w2 + ' e ' + b + '/' + d + ' e ottieni ' + ans + ' (non invertire usando ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Errore di inversione dei numeratori nella sottrazione con prestito di numeri misti' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcola: ' + wTot + ' − (' + wSub + ' e ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Calcola prima dentro le parentesi = ' + wSub + ' e ' + (b + c) + '/' + d + ', poi da ' + wTot + ' sottrai con prestito, ottenendo ' + ans + '。',
        { mode: 'fill', trap: 'Segno meno fuori dalla parentesi senza cambiare i segni interni' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Calcola: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (attenzione: non calcolare prima ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Addizioni e sottrazioni hanno la stessa priorità e vanno eseguite da sinistra a destra: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', poi aggiungendo ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Errore di precedenza: eseguire prima l\'addizione a destra invece che da sinistra a destra' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' ha uno zaino che pesa ' + w1 + ' e ' + a + '/' + d + ' kg: rispetto a quello di ' + p[1] + ' è «più pesante» di 1 e ' + b + '/' + d + ' kg. Lo zaino di ' + p[1] + ' quanto pesa in kg? (Riduci ai minimi termini)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' e 1/4 kg'],
        p[0] + ' è più pesante, quindi ' + p[1] + ' è più leggero; si usa la sottrazione: ' + w1 + ' e ' + a + '/' + d + ' - 1 e ' + b + '/' + d + ' = ' + ans + ' kg (vedendo «più pesante», non sommare per sbaglio!).',
        { mode: 'fill', trap: 'Confronto inverso: «più pesante» richiede sottrazione con prestito' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Una corda lunga ' + orig + ' m di nastro: prima si tagliano ' + u1 + '/' + d + ' m, poi si tagliano altri ' + u2 + '/' + d + ' m. Quanti metri restano? (Riduci ai minimi termini)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' e 2/3 m'],
        'Tagliati in totale 10/6 = 1 e 2/3 m; restano ' + orig + ' - 1 e 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Sottrazione successiva di due frazioni con prestito e semplificazione' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calcolo veloce: ' + w1 + ' e ' + a + '/' + d + ' − ' + w2 + ' e ' + b + '/' + d + ' + ' + w3 + ' e ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Sposta i termini con il segno per formare un intero: (' + w1 + ' e 2/7 + ' + w3 + ' e 5/7) - ' + w2 + ' e 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' e 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Scambio con segno per formare un intero e poi sottrazione con prestito' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Problema con espressione) Un secchio vuoto ha una capacità di ' + cap + ' L. La mamma versa prima ' + w1 + ' e ' + a + '/' + d + ' L d\'acqua e poi altri ' + w2 + ' e ' + b + '/' + d + ' L d\'acqua. Per riempire esattamente il secchio, quanti litri d\'acqua bisogna ancora versare? (Scrivi l\'espressione con le parentesi e riduci ai minimi termini)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Espressione: ' + cap + ' − (' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ') = ' + cap + ' - 4 e 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Addizione tra parentesi seguita da sottrazione con prestito e semplificazione' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Problema con espressione) Legando insieme una corda di canapa lunga ' + w1 + ' e ' + a + '/' + d + ' m e una corda di canapa lunga ' + w2 + ' e ' + b + '/' + d + ' m, per il nodo si consumano in totale ' + knot + '/' + d + ' m. Qual è la lunghezza totale della corda ottenuta in metri? (Riduci ai minimi termini)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Espressione: ' + w1 + ' e ' + a + '/' + d + ' + ' + w2 + ' e ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (ricorda di non dimenticare di sottrarre la lunghezza usata per il nodo!).',
        { mode: 'word', trap: 'Nell\'unire con un nodo bisogna sottrarre la lunghezza consumata' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['zero', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'sette', '八', 'nove'];
      var wRead = w >= 10 ? ('da ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' virgola ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' virgola ' + ch[d1] + ' da ' + ch[d2];
      return H.mkQ(1, 'Il numero decimale « ' + w + '.' + d1 + d2 + '" come si legge correttamente?',
        ans, [bad1, wRead + ' virgola zero ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' virgola ' + wRead],
        'Le cifre dopo la virgola si leggono una alla volta (non come un numero intero): si legge « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'Nel numero decimale « ' + a + '.' + b + c + ' », qual è la cifra ai «decimi»?',
        String(b), [String(c), String(a), '0'],
        'La prima cifra a destra del punto decimale è quella dei decimi, quindi è la cifra ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'Nel numero decimale « ' + a + '.' + b + c + ' », quale valore rappresenta la cifra « ' + c + ' » quale valore rappresenta?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' è ai centesimi (2ª cifra dopo la virgola) e rappresenta ' + c + ' volte 0.01, cioè 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'è formato da ' + t + ' decine, ' + u + ' unità, ' + d1 + ' volte 0.1 e ' + d2 + ' volte 0.01: qual è il numero formato?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Scrivi allineando secondo il valore posizionale: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Quale dei seguenti numeri decimali ha lo stesso valore di « ' + w + '.' + d1 + ' »?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Aggiungendo o togliendo «0» alla fine di un numero decimale, il suo valore non cambia (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); ma inserire uno 0 in mezzo cambia il valore!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Scrivi il numero decimale « ' + w + '.' + d1 + ' 00» nella forma decimale più semplice:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Togli gli 0 superflui alla fine del numero decimale e ottieni ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Scrivi il numero decimale « ' + pack[0] + ' » come frazione ridotta ai minimi termini:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' scritto come frazione e ridotto ai minimi termini dà ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Scrivi « ' + dollars + ' dollari e ' + cents + ' centesimi» espresso in «euro» come numero decimale (con due cifre decimali):',
        ans + ' €', [dollars + '.' + cents + ' €', (dollars + cents / 10).toFixed(2) + ' €', (dollars * 10 + cents / 10).toFixed(2) + ' €'],
        '1 euro = 100 centesimi, ' + cents + ' centesimi = ' + (cents / 100).toFixed(2) + ' euro, quindi in totale ' + ans + ' euro.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Scrivi « ' + m + ' m ' + cm + ' cm» espresso in «m» come numero decimale:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m, in totale ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Confronta « ' + x + ' » e « ' + y + ' », quale numero decimale è maggiore?',
        x + ' è maggiore', [y + ' è maggiore', 'Sono uguali', 'Non si possono confrontare'],
        'Confronta prima i decimi: ' + x + ' = ' + x + ' 0, ai decimi ' + a + ' ＞ ' + b + ', quindi ' + x + ' è maggiore (non pensare che avere più cifre significhi essere maggiore!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Il numero decimale « ' + w + '.' + d1 + d2 + ' » quanti 0.01 contiene in totale?',
        cnt + ' mele', [d2 + ' mele', (d1 * 10 + d2) + ' mele', (cnt * 10) + ' mele'],
        '1 = 100 volte 0.01, 0.1 = 10 volte 0.01, quindi in totale ' + cnt + ' volte 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Un numero è formato da ' + w + ' unità e ' + c + ' volte 0.01: come si scrive come numero decimale?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Se non ci sono cifre ai decimi, bisogna mettere uno 0 segnaposto: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'In quale dei seguenti numeri decimali, togliendo tutti gli «0», il valore «cambia»?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' ha lo 0 ai decimi (segnaposto interno); togliendolo diventa ' + w + '.' + d + ', quindi il valore aumenta! Negli altri tre numeri gli 0 sono tutti alla fine.',
        { mode: 'mc', trap: 'Gli zeri in mezzo non si possono togliere, solo quelli finali' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Scrivi « ' + c + ', ' + a + ', ' + d + ', ' + b + '" dal 【PIÙ PICCOLO AL PIÙ GRANDE】 (punteggio solo se tutto corretto):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Scomponi ' + c + ' aggiungendo lo 0 diventa ' + c + ' 0; confrontando cifra per cifra si ottiene ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Credere che un decimale con 1 cifra sia minore di uno con 2' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'Nella finale dei 100 metri piani, ' + p[0] + ' ha corso in ' + t2 + ' s, ' + p[1] + ' ha corso in ' + t1 + ' s, ' + p[2] + ' ha corso in ' + t3 + ' s. Chi ha vinto?',
        p[1], [p[0], p[2], p[0] + ' e ' + p[1] + ' Arrivo a pari merito'],
        'Nella corsa, meno tempo si impiega più si è veloci! 13.85 < 13.90 < 14.02, quindi ' + p[1] + ' ha vinto (non scegliere il numero più grande!).',
        { mode: 'mc', trap: 'Nella corsa, tempo minore significa più veloce' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Compresi tra «0.5» e «0.6» (esclusi 0.5 e 0.6), quanti «numeri con due cifre decimali» ci sono?',
        '9 numeri', ['0', '10 numeri', 'Infiniti'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59: esattamente 9 numeri con due cifre decimali (senza limite di cifre decimali sarebbero infiniti).',
        { mode: 'mc', trap: 'Numero di decimali a due cifre (9, non 0 o 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Scrivi « ' + m + ' m ' + cm + ' cm» scritto come numero decimale in «m»: qual è la risposta corretta?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m; bisogna mettere uno 0 ai decimi, ottenendo ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m è ' + m + ' m ' + (cm * 10) + ' centimetri!).',
        { mode: 'mc', trap: 'Da cm a m (una cifra): dimenticato lo 0 ai decimi' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Nel numero decimale « ' + d + '.0' + d + ' », la cifra delle unità « ' + d + ' » è quante volte la cifra dei centesimi « ' + d + ' »?',
        '100 volte', ['10 volte', '1000 volte', '1 volta'],
        'Le unità valgono ' + d + ', i centesimi valgono 0.0 ' + d + ': ci sono due posizioni di differenza (10 × 10), quindi è 100 volte!',
        { mode: 'mc', trap: 'Tra due posizioni di distanza è 100 volte, non 10' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Sfida) Usando una sola volta ciascuna delle carte «0, 3, 5, 8» e il punto decimale, forma il «più piccolo numero con due cifre decimali maggiore di 3». Qual è questo numero?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Deve avere «due cifre decimali» (esattamente due cifre dopo la virgola) e usare tutte e quattro le carte, quindi la parte intera ha due cifre; per essere maggiore di 3 ma il più piccolo possibile, la parte intera minima a due cifre è 30 e la parte decimale è 58, cioè 30.58 (3.058 ha tre cifre decimali, quindi non va bene!).',
        { mode: 'mc', trap: 'Solo due cifre decimali usando tutte e 4 le carte' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Problema) Nella gara di salto in lungo da fermo, ' + p[0] + ' ha saltato 1.65 m, ' + p[1] + ' ha saltato 1.7 m, ' + p[2] + ' ha saltato 1 m e 68 cm. Metti in ordine dal 1° al 3° posto (punteggio solo se tutto esatto):',
        p[1] + ' (1°), ' + p[2] + ' (2°), ' + p[0] + ' (3°)',
        [p[2] + ' (1°), ' + p[0] + ' (2°), ' + p[1] + ' (3°)', p[0] + ' (1°), ' + p[2] + ' (2°), ' + p[1] + ' (3°)', p[1] + ' (1°), ' + p[0] + ' (2°), ' + p[2] + ' (3°)'],
        'Converti tutto in metri: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (più lontano si salta, migliore è la posizione!).',
        { mode: 'mc', trap: 'Uniformare le unità e aggiungere 0 per confrontare' });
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
      return H.mkQ(1, 'Calcola: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Allinea i punti decimali e somma: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcola: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Allinea i punti decimali e somma cifra per cifra; se ci sono 0 finali puoi toglierli, ottenendo ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Calcola: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Allinea i punti decimali; se i decimi non bastano, prendi in prestito 1 dalle unità: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Calcola: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Allinea i punti decimali e sottrai con il prestito, ottenendo ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' = (attento ad allineare i punti decimali, non l\'ultima cifra!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Scomponi ' + a + ' si scrive ' + a.toFixed(2) + ' allineando i punti decimali e sommando: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Nei numeri interi il punto decimale è a destra delle unità (' + a + '.00); allinea e somma ottenendo ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' ha speso ' + p1.toFixed(1) + ' euro per ' + i1 + ' e ' + p2.toFixed(1) + ' euro per ' + i2 + ', quanto deve pagare in totale in dollari?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' euro.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Altezza ' + h1.toFixed(2) + ' m, ' + p[1] + ' Altezza ' + h2.toFixed(2) + ' m. ' + p[0] + ' supera ' + p[1] + ' in altezza di quanti metri?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Calcolo veloce: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Prima raggruppa ' + a + ' + ' + c + ' per fare 10, poi aggiungi ' + b + ' e ottieni ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calcola: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (togli gli 0 superflui alla fine)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', togliendo lo 0 finale si ottiene ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Calcolo veloce: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Sottrarre due numeri di seguito = sottrarre la loro somma: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Quale dei seguenti numeri interi è più vicino a « ' + a + ' + ' + b + ' »?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', quindi la somma è circa ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b.toFixed(2) + ' = (attento ad aggiungere .00 per i prestiti successivi!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Bisogna riscrivere ' + a + ' come ' + a + '.00 prima di sottrarre: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (Errore più comune: copiare subito la parte decimale senza fare il prestito!).',
        { mode: 'fill', trap: 'Intero meno decimale: dimenticato .00 per il prestito' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calcola: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (ricorda di aggiungere prima uno 0 ai centesimi del minuendo!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Scomponi ' + a.toFixed(1) + ' si scrive come ' + a.toFixed(2) + ' poi sottrai con il prestito: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '1 cifra decimale meno 2: dimenticato lo 0 ai centesimi' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Ci sono ' + a.toFixed(1) + ' euro, rispetto a ' + p[1] + ' ne ha "di meno": ' + diff.toFixed(2) + ' euro. ' + p[1] + ' quanti euro ha?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' supera ' + p[1] + ' meno, cioè ' + p[1] + ' ne ha di più, si usa l\'addizione: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' euro (non sottrarre per sbaglio vedendo «meno»!).',
        { mode: 'fill', trap: 'Confronto inverso: somma anche se leggi "di meno"' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Una bottiglia di succo contiene ' + L + ' L; la mamma ne versa ancora ' + ml + ' mL. Quanti «L» di succo ci sono ora nella bottiglia?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Prima uniforma le unità: ' + ml + ' millilitri = ' + (ml / 1000) + ' L; in totale ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Somma diretta di L e mL senza conversione' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Calcola: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Calcola prima dentro le parentesi: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; poi calcola ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Togliere le parentesi senza cambiare segno e prestito dall\'intero' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Sofia, calcolando "' + a + ' + ' + b + ' », ha letto per sbaglio in ' + b + ' ha avuto il punto decimale spostato per errore di un posto a destra, letto come ' + (b * 10).toFixed(1) + ' per sommare. Di quanto è maggiore la risposta sbagliata rispetto a quella corretta?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Risposta sbagliata = ' + wrong + ', risposta corretta = ' + right + '; è maggiore di ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Errore di posizione del punto decimale e calcolo della differenza' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema con espressione) ' + name + ' ha comprato in libreria un libro di storie da ' + p1.toFixed(1) + ' euro e un astuccio da ' + p2.toFixed(1) + ' euro; alla cassa ha usato un buono sconto da 10 euro (10 euro in meno sul totale). Paga con una banconota da 100 euro: quanto deve ricevere di resto? (Scrivi l\'espressione usando le parentesi)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Espressione: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' euro.',
        { mode: 'word', trap: 'Sconto con buono e calcolo del resto con le parentesi' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Problema con espressione) Una latta d\'olio di arachidi, inclusa la latta, pesa ' + full.toFixed(2) + ' kg; dopo aver usato «metà» dell\'olio, insieme alla latta pesa ' + half.toFixed(2) + ' kg. Quanti kg di olio di arachidi c\'erano all\'inizio nel bidone? Quanto pesa il bidone vuoto?',
        'Olio di arachidi ' + H.fmt(oil, 1) + ' kg, bidone vuoto ' + empty.toFixed(2) + ' kg',
        ['Olio di arachidi ' + H.fmt(oil / 2, 1) + ' kg, bidone vuoto ' + empty.toFixed(2) + ' kg',
         'Olio di arachidi ' + H.fmt(oil, 1) + ' kg, bidone vuoto ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Olio di arachidi ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, bidone vuoto ' + empty.toFixed(2) + ' kg'],
        'Peso di metà olio = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg; peso totale dell\'olio = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg; bidone vuoto = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg. Lo zaino di',
        { mode: 'word', trap: 'Peso con bidone meno metà olio senza togliere il bidone' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Osserva la figura e calcola il perimetro di questo rettangolo:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Perimetro del rettangolo = (lunghezza + larghezza) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Osserva la figura e calcola il perimetro di questo quadrato:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Perimetro del quadrato = lato × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Il perimetro di un fazzoletto quadrato è ' + p + ' cm. Quanto misura il suo lato in centimetri?',
        s + ' centimetri', [(p / 2) + ' centimetri', (p - 4) + ' centimetri', (s * s) + ' centimetri'],
        'Lato del quadrato = perimetro ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' centimetri.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Il perimetro di una cornice rettangolare è ' + p + ' cm e la lunghezza è ' + L + ' cm. Quanto misura la sua larghezza in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Lunghezza + larghezza = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; larghezza = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (non dimenticare di dividere per 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Osserva il poligono a forma di L nella figura (tutti gli angoli sono retti). Usa la traslazione dei lati per calcolarne il perimetro:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Traslando verso l\'esterno i lati corti orizzontale e verticale dell\'angolo rientrante, si ottiene esattamente un rettangolo completo di lunghezza ' + L + ' cm e largo ' + W + ' cm! Perimetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Un campo da basket rettangolare è lungo ' + L + ' m e largo ' + W + ' m. Lorenzo corre lungo il bordo del campo per ' + laps + ' giri. Quanti metri ha percorso in totale?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Perimetro di 1 giro = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' giri = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Un rettangolo è largo ' + W + ' cm e la lunghezza è il doppio della larghezza. Qual è il suo perimetro in centimetri?',
        p + ' centimetri', [(L + W) + ' centimetri', (W * 4) + ' centimetri', (L * W) + ' centimetri'],
        'Lunghezza = ' + W + ' × 2 = ' + L + ' cm; perimetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' centimetri.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'I quattro lati di un quadrilatero irregolare misurano rispettivamente ' + a + ' cm, ' + b + ' cm, ' + c + ' cm e ' + d + ' cm, qual è il suo perimetro in cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Somma le lunghezze dei quattro lati esterni: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Un pentagono regolare' : (sides === 6 ? 'Un esagono regolare' : 'Un ottagono regolare');
      return H.mkQ(1, 'Quanti lati dritti ha un ' + sName + ' ha ogni lato lungo ' + len + ' cm, qual è il suo perimetro in cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Ci sono ' + sides + ' lati uguali, perimetro = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Quale delle seguenti affermazioni sul concetto di «perimetro» è «corretta»?',
        'Il perimetro è la lunghezza totale del contorno di una figura piana chiusa e si misura in unità di lunghezza (come cm, m)',
        ['Il perimetro è la superficie interna occupata da una figura e si misura in cm²', 'Un rettangolo con perimetro maggiore ha sempre anche un\'area maggiore', 'Anche le linee divisorie interne alla figura vanno incluse nel perimetro'],
        'Il perimetro calcola solo la lunghezza totale del contorno «più esterno» della figura; si misura in cm o m (non in cm²) e non include le linee interne.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Una scrivania rettangolare è larga ' + W + ' cm e la lunghezza supera la larghezza di ' + d + ' cm. Qual è il perimetro del piano della scrivania in cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Lunghezza = ' + W + ' + ' + d + ' = ' + L + ' cm; perimetro = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Affiancando due quadrati ciascuno di lato ' + s + ' cm si forma un grande rettangolo. Qual è il perimetro di questo grande rettangolo in cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Il nuovo rettangolo è lungo ' + (2 * s) + ' cm e largo ' + s + ' cm, perimetro = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (i 2 lati uniti restano all\'interno e non fanno parte del perimetro!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Osserva il poligono a forma di U nella figura (tutti gli angoli sono retti) e calcolane il perimetro: (attenzione ai due lati verticali rientranti in alto!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Perimetro del rettangolo esterno = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; traslando verso l\'alto il lato orizzontale interno per chiudere il rettangolo, restano in più 2 lati rientranti di profondità ' + nd + ' cm ciascuno, quindi il perimetro totale = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Mancata aggiunta dei due lati rientranti nel perimetro a U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Un fioraio recinta contro un lungo muro un\'aiuola rettangolare lunga ' + L + ' m e largo ' + W + ' m (il lato contro il muro non ha bisogno di rete). Quanti metri di rete servono al minimo?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Mettere il lato più lungo (' + L + ' m) contro il muro fa risparmiare più rete: servono al minimo 1 lunghezza + 2 larghezze = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Recinzione contro il muro su soli 3 lati (il lato lungo contro il muro fa risparmiare)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Un filo di ferro che circonda esattamente un rettangolo lungo ' + L + ' cm e largo ' + W + ' cm viene aperto e piegato di nuovo per formare un quadrato. Quanto misura il lato di questo quadrato in cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Lunghezza totale del filo (perimetro) invariata = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; lato del quadrato = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Il perimetro resta invariato rimodellando la figura' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Da un foglio quadrato di lato ' + big + ' cm si taglia via da un angolo un quadratino di lato ' + cut + ' cm. Qual è il «perimetro» del foglio a forma di L rimasto, in cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Dopo aver tagliato il quadratino dall\'angolo, i due nuovi lati del taglio equivalgono esattamente ai due lati esterni rimossi; traslandoli, il perimetro non cambia affatto ed è ancora ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Errore: pensare che tagliare un angolo riduca il perimetro' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Una bacheca rettangolare è lunga ' + L_m + ' m e largo ' + W_cm + ' cm. Si vuole incollare una bordura lungo tutto il contorno esterno: quanti «centimetri» di bordura servono in totale?',
        p + ' centimetri', [Math.round(2 * (L_m + W_cm)) + ' centimetri', (L_cm + W_cm) + ' centimetri', (p / 100) + ' centimetri'],
        L_m + ' m = ' + L_cm + ' cm; perimetro = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' centimetri.',
        { mode: 'fill', trap: 'Mancata conversione tra metri e centimetri nel calcolo del perimetro' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Un foglio rettangolare lungo ' + L + ' cm e largo ' + W + ' cm viene tagliato a metà lungo la linea mediana parallela alla «larghezza», formando due rettangoli piccoli. Di quanti cm aumenta la somma dei perimetri dei due rettangoli piccoli rispetto all\'originale?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Con un taglio si aggiungono 2 nuovi lati di taglio lunghi ' + W + ' cm ciascuno, quindi il perimetro totale aumenta di ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Il taglio aggiunge la lunghezza di due nuovi lati' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Problema con espressione) Da un cartoncino rettangolare lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia il quadrato più grande possibile. Calcola il perimetro del rettangolo piccolo rimasto, in cm.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Lato del quadrato più grande = ' + W + ' cm; i due lati del rettangolo piccolo rimasto misurano ' + W + ' cm e (' + L + ' − ' + W + ') = ' + remW + ' cm; perimetro = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Il perimetro del rettangolo rimasto non si ottiene sottraendo i perimetri' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Quesito di ragionamento) Con 3 rettangoli piccoli identici (lunghi ' + L + ' cm e largo ' + w + ' cm) affiancati si forma un grande quadrato. Qual è la differenza in cm tra il perimetro di ciascun rettangolo piccolo e quello del grande quadrato?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Lato del grande quadrato = ' + L + ' cm, perimetro = ' + L + ' × 4 = ' + bigP + ' cm; perimetro del rettangolo piccolo = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; differenza = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Relazione lunghezza-larghezza e confronto di perimetri nelle figure composte' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Osserva la figura e calcola l\'area di questo rettangolo:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Area del rettangolo = lunghezza × larghezza = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Osserva la figura e calcola l\'area di questo quadrato:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Area del quadrato = lato × lato = ' + s + ' × ' + s + ' = ' + area + ' cm² (non moltiplicare per 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['l\'area del pavimento di un\'aula', 'metri quadrati (m²)', 'centimetri quadrati (cm²)', 'Metri (m)', 'Centimetri (cm)'],
        ['l\'area di una tessera dei trasporti', 'centimetri quadrati (cm²)', 'metri quadrati (m²)', 'Centimetri (cm)', 'Metri (m)'],
        ['l\'area di un campo da basket', 'metri quadrati (m²)', 'centimetri quadrati (cm²)', 'Metri (m)', 'chilometri (km)'],
        ['l\'area della copertina di un quaderno di matematica', 'centimetri quadrati (cm²)', 'metri quadrati (m²)', 'Centimetri (cm)', 'millimetri (mm)']
      ]);
      return H.mkQ(1, 'Per misurare « ' + pack[0] + ' », quale unità di misura è più adatta?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per grandi superfici come stanze o campi si usano i metri quadrati (m²); per tessere o copertine di libri i centimetri quadrati (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'L\'area di un poster rettangolare è ' + area + ' cm² e la lunghezza è ' + L + ' cm. Quanto misura la sua larghezza in cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Larghezza = area ÷ lunghezza = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'L\'area di una piastrella quadrata è ' + area + ' centimetri quadrati. Quanto misura il suo lato in centimetri?',
        s + ' centimetri', [(area / 4) + ' centimetri', (area / 2) + ' centimetri', (s + 1) + ' centimetri'],
        'Poiché ' + s + ' × ' + s + ' = ' + area + ', quindi il lato è ' + s + ' cm (non dividere l\'area per 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Un\'aula di informatica rettangolare è lunga ' + L + ' m e largo ' + W + ' m. Qual è l\'area del suo pavimento in metri quadrati?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Area = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Su un foglio a quadretti in cui ogni quadretto ha area di 1 cm², una figura occupa ' + cnt + ' quadretti interi e 4 mezzi quadretti. Qual è l\'area di questa figura in cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 mezzi quadretti formano 2 quadretti interi, area totale = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Un rettangolo è largo ' + W + ' cm e la lunghezza è il triplo della larghezza. Qual è la sua area in cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Lunghezza = ' + W + ' × 3 = ' + L + ' cm; area = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Unendo senza sovrapposizioni 2 adesivi rettangolari lunghi ' + L + ' cm e largo ' + W + ' cm, qual è l\'area totale in cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Senza sovrapposizioni le aree si sommano direttamente: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Il soggiorno è lungo ' + L + ' m e largo ' + W + ' m; per posare il parquet il costo al metro quadrato è di ' + rate + ' dollari: quanti dollari bisogna pagare in tutto?',
        cost + ' €', [(2 * (L + W) * rate) + ' €', (area + rate) + ' €', (cost + rate) + ' €'],
        'Area = ' + L + ' × ' + W + ' = ' + area + ' m²; costo = ' + area + ' × ' + rate + ' = ' + cost + ' euro.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Un quadrato di lato 8 cm e un rettangolo lungo 10 cm e largo 6 cm hanno lo stesso perimetro (entrambi 32 cm). Quale ha l\'area maggiore e di quanti cm²?',
        'Il quadrato è più grande, di 4 cm²', ['Il rettangolo è più grande, di 4 cm²', 'Entrambi hanno la stessa area', 'Il quadrato è più grande, di 8 cm²'],
        'Area del quadrato = 8 × 8 = 64 cm²; area del rettangolo = 10 × 6 = 60 cm²; a parità di perimetro, il quadrato ha l\'area maggiore (di 4 cm²).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Se si ingrandisce il lato di un quadrato fino a ' + k + ' volte quello originale, quante volte diventa la sua area rispetto a quella iniziale?',
        (k * k) + ' volte', [k + ' volte', (k * 4) + ' volte', (k * 2) + ' volte'],
        'Nuova area = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², cioè ' + (k * k) + ' volte quella iniziale!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' metri quadrati (' + m2 + ' m²) a quanti centimetri quadrati (cm²) equivalgono? (Attenzione: il fattore di conversione non è 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, quindi 1 m² = 100 × 100 = 10 000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Errore nel convertire m² in cm² usando il fattore 100' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Il «perimetro» di un\'aiuola quadrata è ' + p + ' m. Qual è la sua «area» in metri quadrati?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Prima trova il lato dal perimetro = ' + p + ' ÷ 4 = ' + s + ' m; poi calcola l\'area = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Calcolare l\'area del quadrato partendo dal perimetro' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Il perimetro di un rettangolo è ' + p + ' cm e la lunghezza è ' + L + ' cm, qual è la sua area in cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Larghezza = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; area = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Dal perimetro del rettangolo all\'area: dimenticato di dividere per 2 per trovare la larghezza' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Un foglio quadrato da bricolage ha un\'area di ' + area + ' cm², qual è il suo «perimetro» in cm?',
        p + ' centimetri', [s + ' centimetri', (area / 2) + ' centimetri', (area) + ' centimetri'],
        'Prima da ' + s + ' × ' + s + ' = ' + area + ' si ricava il lato ' + s + ' cm; perimetro = ' + s + ' × 4 = ' + p + ' centimetri.',
        { mode: 'fill', trap: 'Dall\'area al perimetro' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Un tavolo rettangolare è lungo ' + L_m + ' m e largo ' + W_cm + ' cm; qual è l\'area del piano del tavolo in cm²?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' cm; area = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Calcolo dell\'area senza uniformare m e cm' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Da un foglio rettangolare lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia il quadrato più grande possibile; qual è l\'area della carta rimasta in cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Lato del quadrato più grande = larghezza ' + W + ' cm; area rimasta = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Ritagliare il quadrato più grande e trovare l\'area rimasta' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Problema con espressione) Una cucina rettangolare è lunga ' + L_m + ' m e largo ' + W_m + ' m, e si vuole pavimentarla con piastrelle quadrate di lato ' + tileCm + ' cm. Quante piastrelle servono in tutto?',
        tiles + ' biscotti', [(L_m * W_m) + ' biscotti', (tiles / 100) + ' biscotti', Math.round((L_m * W_m * 100) / tileCm) + ' biscotti'],
        'Prima uniformiamo le unità: lunghezza ' + (L_m * 100) + ' cm: ci stanno ' + ((L_m * 100) / tileCm) + ' piastrelle; larghezza ' + (W_m * 100) + ' cm: ci stanno ' + ((W_m * 100) / tileCm) + ' piastrelle; in totale servono ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' biscotti.',
        { mode: 'word', trap: 'Conversione di unità per pavimentazione (da m² a cm² si moltiplica per 10000)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Quesito di ragionamento) Un giardiniere ha una recinzione lunga ' + len + ' m e vuole recintare un\'aiuola rettangolare (compreso il quadrato) con tutti i lati di lunghezza intera in metri. Qual è l\'area massima possibile dell\'aiuola in m²?',
        maxA + ' m²', [(len * len) + ' m²', ((s + 1) * (s - 1)) + ' m²', ((s + 2) * (s - 2)) + ' m²'],
        'Con perimetro fisso di ' + len + ' m, lunghezza + larghezza = ' + (len / 2) + ' m; più i due numeri sono vicini, maggiore è il prodotto; quando lunghezza = larghezza = ' + s + ' m (quadrato), l\'area è massima: ' + s + ' × ' + s + ' = ' + maxA + ' m²!',
        { mode: 'word', trap: 'A parità di perimetro, il quadrato ha l\'area massima' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Osserva il poligono a forma di L nella figura (tutti gli angoli sono retti) e calcola la sua area:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Metodo del completamento: rettangolo grande ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², meno la parte mancante in alto a destra (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², si ottiene ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Osserva la figura a forma di U nella figura (tutti gli angoli sono retti) e calcola la sua area:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Metodo del completamento: rettangolo esterno ' + L + ' × ' + W + ' - parte mancante ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Una cornice rettangolare di legno ha lunghezza esterna ' + L + ' cm e larghezza esterna ' + W + ' cm; al centro ha un\'apertura rettangolare per la foto lunga ' + inL + ' cm e largo ' + inW + ' cm. Qual è l\'area della parte in legno della cornice in cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Area della cornice = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Un cartello a forma di «T» è formato senza sovrapposizioni da una barra orizzontale superiore lunga ' + topL + ' cm e alta ' + topW + ' cm, e da un\'asta verticale inferiore larga ' + stemW + ' cm e alta ' + stemH + ' cm. Qual è l\'area totale in cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Metodo della scomposizione: barra orizzontale ' + (topL * topW) + ' + asta verticale ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Una pedana a «T» rovesciata è formata da un rettangolo inferiore lungo ' + botL + ' m e largo ' + botH + ' m, più un quadrato sporgente in alto di lato ' + topS + ' m. Qual è l\'area totale in m²?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Metodo della scomposizione: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Accostando senza sovrapposizioni due quadrati di lato ' + s1 + ' cm e di lato ' + s2 + ' cm, qual è l\'area totale in cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Area totale = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Nella vista laterale di una scala a tre gradini, ciascun gradino è largo ' + w + ' cm e le altezze dei tre gradini sono nell\'ordine ' + h1 + ' cm, ' + (2 * h1) + ' cm e ' + (3 * h1) + ' cm. Qual è la sua area totale in cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Dividendo verticalmente in tre rettangoli e sommando: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Da un foglio quadrato di lato ' + big + ' cm, da ciascuno dei quattro angoli si ritaglia un quadratino di lato ' + cut + ' cm; qual è l\'area del cartoncino a croce rimasto in cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Metodo del completamento: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Un terreno rettangolare lungo ' + L + ' m e largo ' + W + ' m (un parco), al centro ha una vasca per pesci quadrata di lato ' + pool + ' m, e il resto è tutto a prato. Qual è l\'area del prato in m²?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Area del prato = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Un\'insegna simmetrica a forma di «H» ha lunghezza esterna ' + L + ' cm e alta ' + W + ' cm, e al centro sia in alto sia in basso ha un incavo rettangolare largo ' + nw + ' cm e profondo ' + nd + ' cm. Qual è l\'area dell\'insegna in cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Metodo del completamento: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Calcolando l\'area dello stesso poligono a L con il «metodo della scomposizione» e con il «metodo del completamento», quale metodo dà il risultato maggiore?',
        'Entrambi i metodi danno esattamente la stessa area', ['Il metodo della scomposizione dà un\'area maggiore', 'Il metodo del completamento dà un\'area maggiore', 'Dipende dalla dimensione della figura'],
        'Sia scomponendo e sommando, sia completando e sottraendo, si misura lo stesso poligono, quindi l\'area finale è sempre uguale!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Un simbolo a croce simmetrico è formato senza sovrapposizioni da 5 quadrati ciascuno di lato ' + s + ' cm. Qual è la sua area totale in cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Area totale = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Un terreno rettangolare lungo ' + L + ' m e largo ' + W + ' m (un prato) è attraversato al centro da due vialetti a croce (uno orizzontale e uno verticale) larghi ciascuno ' + rw + ' m. Qual è l\'area totale del prato rimasto in m²? (Attenzione a non sottrarre due volte l\'incrocio!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Traslando i vialetti verso i bordi, il prato forma esattamente un rettangolo lungo (' + L + '−' + rw + ') m e largo (' + W + '−' + rw + ') m: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (sottraendo direttamente entrambi i vialetti si toglie l\'incrocio una volta di troppo!).',
        { mode: 'fill', trap: 'Non sottrarre due volte l\'incrocio dei vialetti' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Un terreno rettangolare lungo ' + inL + ' m e largo ' + inW + ' m (un\'aiuola) è circondato all\'esterno da un sentiero di ghiaia di larghezza uniforme ' + d + ' m. Qual è l\'area del sentiero di ghiaia in m²?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'All\'esterno si aggiunge su tutti e quattro i lati ' + d + ' m: lunghezza esterna = ' + inL + '+2×' + d + ' = ' + outL + ' m, larghezza esterna = ' + inW + '+2×' + d + ' = ' + outW + ' m; area del sentiero = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (non aggiungere una sola volta ' + d + '!)。',
        { mode: 'fill', trap: 'Per un bordo esterno, aggiungere 2 volte la larghezza sia alla lunghezza sia alla larghezza' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Due cartoncini rettangolari di area rispettivamente ' + (L1 * W1) + ' cm² e ' + (L2 * W2) + ' cm² vengono appoggiati sul tavolo parzialmente sovrapposti; l\'area della parte sovrapposta è ' + ov + ' cm². Qual è l\'area totale del tavolo coperta in cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Area coperta = somma delle due aree - area sovrapposta = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Per l\'area coperta si sottrae la sovrapposizione una sola volta' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Seguendo lo stesso concetto: i due cartoncini A e B hanno area rispettivamente ' + a1 + ' cm² e ' + a2 + ' cm², e la parte sovrapposta misura ' + ov + ' cm². Qual è l\'area complessiva delle parti a strato singolo «non sovrapposte» dei due cartoncini in cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Parte singola di A = ' + a1 + '−' + ov + ', parte singola di B = ' + a2 + '−' + ov + ', totale = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (per le parti non sovrapposte bisogna sottrarre 2 volte!).',
        { mode: 'fill', trap: 'Per l\'area a strato singolo non sovrapposta si sottrae 2 volte la sovrapposizione' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Una stanza a forma di L è composta da un rettangolo a sinistra (largo ' + topW + ' m, alto ' + W + ' m) e da una parte sporgente a destra (lunga ' + (L - topW) + ' m, alta y m). Sapendo che l\'area totale della stanza è ' + area + ' m², trova l\'altezza y della parte destra:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Area a sinistra = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; area a destra = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Trovare il lato mancante dall\'area composta' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Una parete rettangolare è lunga ' + wallL + ' m, alto ' + wallH + ' m; sulla parete ci sono una porta di area ' + doorA + ' m² e una finestra di area ' + winA + ' m² (porta e finestra non vanno dipinte). Qual è l\'area della parete da dipingere in m²?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Area da dipingere = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Dall\'area da dipingere vanno sottratte porta e finestra' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Problema con espressione) Osserva la piantina di una sala polivalente a forma di L (unità in metri). Si vuole rivestire tutto il pavimento con pavimentazione antiscivolo al costo per m² di ' + rate + ' dollari: quanti dollari bisogna pagare in tutto?',
        cost + ' €', [(L * W * rate) + ' €', (2 * (L + W) * rate) + ' €', ((area + 10) * rate) + ' €'],
        'Area della sala = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 m²; costo totale = 122 × ' + rate + ' = ' + cost + ' euro.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Prima calcolare l\'area con il completamento, poi moltiplicare per il prezzo unitario' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Problema con espressione) Un terreno agricolo rettangolare lungo 22 m e largo 16 m è attraversato da «2 strade verticali» e «1 strada orizzontale», tutte larghe 2 m (dividendo il terreno in 6 piccoli rettangoli). Qual è l\'area totale del terreno rimasto in m²?',
        ans + ' m²', [((L - rw) * (W - rw)) + ' m²', (L * W - 2 * rw * W - rw * L) + ' m²', (L * W) + ' m²'],
        'Metodo di traslazione e unione: lunghezza meno 2 strade verticali = 22 - 2 × 2 = 18 m; larghezza meno 1 strada orizzontale = 16 - 2 = 14 m; terreno rimasto = 18 × 14 = ' + ans + ' m²!',
        { mode: 'word', trap: 'Traslazione e unione per più strade verticali e orizzontali' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'nord', opp: 'sud' },
    { key: 'NE', name: 'nord-est', opp: 'sud-ovest' },
    { key: 'E', name: 'est', opp: 'ovest' },
    { key: 'SE', name: 'sud-est', opp: 'nord-ovest' },
    { key: 'S', name: 'sud', opp: 'nord' },
    { key: 'SW', name: 'sud-ovest', opp: 'nord-est' },
    { key: 'W', name: 'ovest', opp: 'est' },
    { key: 'NW', name: 'nord-ovest', opp: 'sud-est' }
  ];
  function genGridMap() {
    var ps = H.pickN(['scuola', 'biblioteca', 'palestra', 'parco', 'stazione della metropolitana', 'centro commerciale', 'piscina', 'Ufficio postale', 'Gazebo'], 9);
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
      return H.mkQ(1, 'Osserva la mappa del quartiere: prendendo « ' + place + ' » rispetto a « ' + m.items.C + ' » in che direzione si trova?',
        d.name, [d.opp, 'nord', 'est'],
        'prendendo ' + m.items.C + ' » come punto centrale e guardando verso ' + place + ', si trova a ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Osserva la figura: qual è il luogo situato a « ' + m.items.C + ' » — qual è il luogo 【 ' + d.name + ' 】?',
        m.items[d.key], bads,
        'Da ' + m.items.C + ' guardando verso ' + d.name + ', si vede proprio ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Come si chiama in cinese la direzione esattamente a metà tra «Est» e «Sud»?',
        'sud-est', ['Sud-Est (南東方)', 'sud-ovest', 'nord-est'],
        'In cinese le quattro direzioni intermedie mettono prima Est/Ovest e poi Nord/Sud: Nord-Est (東北), Sud-Est (東南), Nord-Ovest (西北), Sud-Ovest (西南) (in italiano ed inglese è l\'opposto: NE, SE, NO, SO).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Qual è la direzione opposta a « ' + d.name + ' », qual è la direzione esattamente opposta?',
        d.opp, [d.name, 'nord', 'ovest'],
        'Est è opposto a Ovest e Sud è opposto a Nord, quindi ' + d.name + ' ha come direzione opposta ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Tra gli otto punti cardinali principali, partendo da « ' + DIR_MAP[idx].name + ' » e contando in senso orario, qual è la direzione adiacente successiva?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'In senso orario: Nord → Nord-Est → Est → Sud-Est → Sud → Sud-Ovest → Ovest → Nord-Ovest; la successiva è ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Osserva la figura: partendo da « ' + m.items.C + ' » verso « ' + m.items[d.key] + ' », in quale direzione bisogna andare?',
        d.name, [d.opp, 'nord-est', 'sud-ovest'],
        'Da ' + m.items.C + ' guardando verso ' + d.name + ' Si arriva andando dritto ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Al mattino il sole sorge a Est; se ' + H.pick(H.NAMES) + ' Stando in piedi la mattina con le spalle al sole, verso quale direzione sta guardando?',
        isRise ? 'ovest' : 'ovest', ['est', 'sud', 'nord'],
        'Il sole è a est: dare le spalle a est significa guardare nella direzione opposta, cioè a ovest.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['nord', 'Destra', 'est', 'ovest', 'sud', 'nord-est'],
        ['nord', 'Sinistra', 'ovest', 'est', 'sud', 'nord-ovest'],
        ['est', 'Destra', 'sud', 'nord', 'ovest', 'sud-est'],
        ['sud', 'Destra', 'ovest', 'est', 'nord', 'sud-ovest']
      ]);
      return H.mkQ(1, 'Quando guardi verso « ' + pack[0] + ' », quale direzione si trova verso [' + pack[1] + ']?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Immagina di girarti seguendo «Nord in alto, Sud in basso, Ovest a sinistra, Est a destra»: quando guardi verso ' + pack[0] + ', verso ' + pack[1] + ' c\'è ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Qual è la direzione esattamente a metà tra «Ovest» e «Nord»?',
        'nord-ovest', ['Ovest-Nord', 'nord-est', 'sud-ovest'],
        'La direzione compresa tra Ovest e Nord si chiama Nord-Ovest.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Osserva la figura: « ' + m.items.NW + ' » rispetto a « ' + m.items.SW + ' » in che direzione si trova?',
        'nord', ['sud', 'nord-ovest', 'sud-ovest'],
        m.items.NW + ' e ' + m.items.SW + ' sono nella stessa colonna, ' + m.items.NW + ' è esattamente sopra, quindi è a Nord!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Osserva la figura: « ' + m.items.NE + ' » rispetto a « ' + m.items.NW + ' » in che direzione si trova?',
        'est', ['ovest', 'nord-est', 'nord-ovest'],
        m.items.NE + ' e ' + m.items.NW + ' sono nella stessa riga, ' + m.items.NE + ' è esattamente a destra, quindi è a Est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Osserva la figura: partendo da « ' + m.items.NW + ' » in diagonale fino a « ' + m.items.SE + ' », in quale direzione sta camminando?',
        'sud-est', ['nord-ovest', 'nord-est', 'sud-ovest'],
        'Camminando in diagonale dall\'angolo in alto a sinistra (Nord-Ovest) verso l\'angolo in basso a destra (Sud-Est), la direzione è Sud-Est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Osserva la figura: « ' + m.items.N + ' » rispetto a « ' + m.items.W + ' », in quale direzione? (Attenzione: il punto centrale è « ' + m.items.W + '"!)',
        'nord-est', ['nord-ovest', 'nord', 'sud-ovest'],
        'Metti il punto di osservazione su « ' + m.items.W + ' » e guardando verso l\'angolo in alto a destra si vede « ' + m.items.N + ' », quindi è a Nord-Est (non prendere per errore ' + m.items.C + ' come centro!).',
        { mode: 'mc', svg: m.svg, trap: 'Punto di riferimento non centrale (centrato sul luogo rispetto a cui si misura)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Tra ' + pl[1] + ' di « ' + d.name + ' ». Quindi, ' + pl[1] + ' Tra ' + pl[0] + ' in quale direzione?',
        d.opp, [d.name, 'nord', 'est'],
        'Regola delle direzioni reciproche: scambiando i due punti la direzione diventa esattamente opposta; ' + d.name + ' ha come opposto ' + d.opp + '。',
        { mode: 'mc', trap: 'Dimenticato di prendere la direzione opposta nel verso inverso' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Osserva la figura: quale luogo si trova a [Sud-Ovest] di « ' + m.items.E + ' »?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Prendendo « ' + m.items.E + ' » come centro e guardando verso l\'angolo in basso a sinistra (Sud-Ovest), si trova proprio « ' + m.items.S + ' » (e non l\'angolo in basso a sinistra dell\'intera figura ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Scambiare l\'angolo dell\'intera figura per il Sud-Ovest di un punto' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Osserva la figura: Lorenzo parte da « ' + m.items.SW + ' », va prima fino a « ' + m.items.C + ' », poi va a « ' + m.items.N + ' ». In quali direzioni cammina successivamente lungo questi due tratti?',
        'Prima verso Nord-Est, poi verso Nord', ['Prima verso Sud-Ovest, poi verso Nord', 'Prima verso Est, poi verso Nord', 'Prima verso Nord-Est, poi verso Sud'],
        'Da ' + m.items.SW + ' In diagonale in alto a destra fino a ' + m.items.C + ' è Nord-Est, poi salendo verso ' + m.items.N + ' è Nord.',
        { mode: 'mc', svg: m.svg, trap: 'Combinazione di direzioni in un percorso a più tratti' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Su una mappa speciale, la bussola indica che il «Nord» punta verso il [lato sinistro] del foglio. Allora quale direzione corrisponde alla [parte superiore] del foglio?',
        'est', ['ovest', 'sud', 'nord'],
        'Ruota il foglio in modo che il Nord sia in alto, oppure ragiona in senso orario «Nord → Est → Sud → Ovest»: Nord a sinistra → Est è sicuramente in alto → Sud a destra → Ovest in basso!',
        { mode: 'mc', trap: 'Ragionamento in senso orario su una mappa senza Nord in alto' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Verso sera il sole sta tramontando a Ovest: verso quale direzione punterà l\'ombra dell\'asta della bandiera nel cortile?',
        'est', ['ovest', 'nord', 'sud'],
        'La luce del sole arriva da Ovest, quindi l\'ombra dell\'oggetto si proietta sempre nella direzione opposta: verso Est!',
        { mode: 'mc', trap: 'Direzione dell\'ombra opposta alla fonte luminosa' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Problema di logica) È noto che: ' + pl[0] + ' Tra ' + pl[1] + ' esattamente 100 m a Nord, ' + pl[2] + ' Tra ' + pl[1] + ' esattamente 100 m a Est. Domanda: ' + pl[2] + ' Tra ' + pl[0] + ' in quale direzione?',
        'sud-est', ['nord-est', 'nord-ovest', 'sud-ovest'],
        'Disegna uno schizzo: ' + pl[1] + ' si trova all\'angolo retto in basso a sinistra, ' + pl[0] + ' è in alto (Nord), ' + pl[2] + ' è a destra (Est). Guardando da ' + pl[0] + ' e guardando verso ' + pl[2] + ' è in basso a destra, cioè a Sud-Est!',
        { mode: 'mc', trap: 'Ragionamento sulle direzioni con tre punti a triangolo rettangolo' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Problema) Osserva la figura: Leonardo parte da « ' + m.items.SE + ' », si sposta prima di 1 casella a Nord, poi di 1 casella a Nord-Ovest e infine di 1 casella a Sud. Dove arriva alla fine?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Seguiamo casella per casella: ' + m.items.SE + ' → (verso Nord) ' + m.items.E + ' → (verso Nord-Ovest) ' + m.items.N + ' → (verso Sud) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Localizzazione dopo tre spostamenti consecutivi' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Osserva il rombo nella figura: quale delle seguenti è una proprietà che il rombo possiede «sempre»?',
        'Tutti e quattro i lati hanno la stessa lunghezza e le due coppie di lati opposti sono parallele',
        ['Tutti e quattro gli angoli devono essere retti', 'Ha solo una coppia di lati opposti paralleli', 'Tutti e quattro i lati hanno lunghezze diverse'],
        'Il rombo ha tutti e quattro i lati uguali, due coppie di lati opposti paralleli e gli angoli opposti uguali; tuttavia i quattro angoli non sono necessariamente retti (solo il quadrato ha quattro lati uguali e quattro angoli retti).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Osserva la figura: un lato di un rombo misura ' + s + ' cm, qual è il suo perimetro in cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Il rombo ha quattro lati uguali, quindi perimetro = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Il perimetro di un aquilone a forma di rombo è ' + p + ' cm; quanto misura ciascuno dei suoi lati in centimetri?',
        s + ' centimetri', [(p / 2) + ' centimetri', (p - 4) + ' centimetri', (s + 2) + ' centimetri'],
        'Il rombo ha quattro lati uguali, quindi lato = ' + p + ' ÷ 4 = ' + s + ' centimetri.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Rombo', 'Trapezio', 'Rettangolo', 'Quadrato'],
        ['trap', 'Trapezio', 'Parallelogramma', 'Rombo', 'Quadrato'],
        ['para', 'Parallelogramma', 'Trapezio', 'Quadrato', 'Rettangolo']
      ]);
      return H.mkQ(1, 'Osservando le caratteristiche geometriche nella figura, quale tipo di quadrilatero è più probabilmente?',
        pack[1], [pack[2], pack[3], pack[4]],
        'In base al numero di coppie di lati paralleli e all\'uguaglianza dei quattro lati, la figura è ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Che cosa hanno «in comune» il quadrato e il rombo generico?',
        'Hanno tutti e quattro i lati uguali e due coppie di lati opposti paralleli',
        ['I quattro angoli sono sempre retti', 'Hanno entrambi un solo asse di simmetria', 'Hanno entrambi una sola coppia di lati opposti paralleli'],
        'Entrambi hanno quattro lati uguali e due coppie di lati opposti paralleli; la differenza è che il quadrato ha sempre quattro angoli retti, mentre il rombo generico ha due angoli ottusi e due angoli acuti.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Secondo la classificazione dei quadrilateri nella matematica della scuola primaria di Hong Kong, quale delle seguenti affermazioni è «corretta»?',
        'Tutti i quadrati sono rombi',
        ['I quadrati non sono rombi', 'Tutti i rombi sono quadrati', 'Tutti i parallelogrammi sono rombi'],
        'Il rombo è definito come «un quadrilatero con quattro lati uguali»; poiché il quadrato ha quattro lati uguali, tutti i quadrati sono rombi speciali!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Secondo la definizione della matematica della scuola primaria di Hong Kong, a quale grande famiglia di quadrilateri appartiene il rombo?',
        'Parallelogramma', ['Rettangolo', 'Trapezio', 'Quadrato'],
        'Il rombo ha «due coppie di lati opposti paralleli», quindi tutti i rombi appartengono alla famiglia dei parallelogrammi!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Perché il parallelogramma «non appartiene» ai trapezi?',
        'Perché il trapezio ha una sola coppia di lati opposti paralleli, mentre il parallelogramma ha due coppie di lati opposti paralleli',
        ['Perché il parallelogramma non ha angoli retti', 'Perché i quattro lati del trapezio sono tutti diversi', 'Perché i lati opposti del parallelogramma non sono uguali'],
        'La matematica della scuola primaria di Hong Kong adotta la definizione restrittiva: il trapezio ha «solo» una coppia di lati opposti paralleli; il parallelogramma ne ha due, quindi nessuna delle due categorie include l\'altra.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'In un rombo i cui quattro angoli non sono retti, quali tipi di angoli sono i suoi quattro angoli interni?',
        'Due angoli acuti e due angoli ottusi (con gli angoli opposti uguali)',
        ['Tre angoli acuti e un angolo ottuso', 'Due angoli retti e due angoli acuti', 'Tutti e quattro sono angoli ottusi'],
        'Nel rombo generico gli angoli opposti sono uguali e gli angoli adiacenti sono supplementari, quindi comprende sempre una coppia di angoli acuti uguali e una coppia di angoli ottusi uguali.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Il deltoide (aquilone) ha due coppie di «lati consecutivi» uguali: qual è la sua principale differenza rispetto al rombo?',
        'Il rombo ha tutti e quattro i lati uguali e i lati opposti paralleli, mentre il deltoide generico non ha tutti i lati uguali e i suoi lati opposti non sono paralleli',
        ['Il deltoide ha due coppie di lati opposti paralleli', 'Il rombo non ha nessun lato uguale', 'Il deltoide è sempre un rettangolo'],
        'Il deltoide ha solo due coppie di lati consecutivi uguali e in genere non ha lati opposti paralleli; il rombo invece ha tutti e quattro i lati uguali e due coppie di lati opposti paralleli.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Tracciando le due diagonali di un rombo, quale proprietà particolare hanno quando si intersecano?',
        'Sono perpendicolari tra loro e si bisecano a vicenda', ['Hanno sempre esattamente la stessa lunghezza', 'Sono parallele tra loro e non si intersecano', 'Non si incontrano mai al centro'],
        'Le diagonali del rombo sono sempre «perpendicolari tra loro (90°)» e si dividono a metà a vicenda (ma in genere non hanno la stessa lunghezza, cosa che accade solo nel quadrato).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Collegando alle estremità 4 cannucce della stessa lunghezza, quali due tipi di quadrilateri si possono formare?',
        'Quadrato o rombo', ['Rettangolo o trapezio', 'Parallelogramma generico o trapezio', 'Trapezio o deltoide'],
        'Con quattro lati uguali si ottiene sempre un rombo; se poi i quattro angoli vengono regolati a 90° diventa un quadrato!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Se un quadrilatero è allo stesso tempo un «rettangolo» e un «rombo», che figura è sicuramente?',
        'Quadrato', ['Parallelogramma generico', 'Trapezio', 'Deltoide'],
        'Rettangolo (4 angoli retti) ∩ Rombo (4 lati uguali) = Quadrato! Questo è un classico quesito con diagramma di Venn delle scuole di Hong Kong.',
        { mode: 'mc', trap: 'L\'intersezione tra rettangolo e rombo è il quadrato' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Tra le cinque figure «quadrato, rettangolo, rombo, trapezio, deltoide», quali «appartengono sempre» ai parallelogrammi? (Punteggio solo se tutte esatte)',
        'Quadrato, rettangolo, rombo',
        ['Solo quadrato e rettangolo', 'Quadrato, rettangolo, rombo, trapezio', 'Rettangolo, rombo, deltoide'],
        'Quadrato, rettangolo e rombo hanno tutti «due coppie di lati opposti paralleli», quindi appartengono tutti ai parallelogrammi; il trapezio ne ha solo una e il deltoide in genere nessuna.',
        { mode: 'mc', trap: 'Classificazione degli insiemi dei quadrilateri' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Stabilisci se la seguente affermazione è corretta: «Un quadrilatero con tutti e quattro i lati di uguale lunghezza è sempre un quadrato.»',
        'Falso, può anche essere un rombo generico (senza angoli retti)',
        ['Vero, solo il quadrato ha quattro lati uguali', 'Falso, è sicuramente un trapezio', 'Vero, se i quattro lati sono uguali i quattro angoli sono sempre retti'],
        'Avere quattro lati uguali garantisce solo che sia un «rombo»: per essere sicuramente un quadrato deve avere anche «quattro angoli retti»!',
        { mode: 'mc', trap: 'Dimenticare la condizione degli angoli retti e scambiare per quadrato' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Spingendo leggermente di lato un telaio snodabile a forma di «quadrato» costruito con cannucce (in modo che gli angoli interni non siano più di 90°), che tipo di quadrilatero diventa?',
        'Rombo', ['Rettangolo', 'Trapezio', 'Deltoide'],
        'Dopo averlo inclinato, i quattro lati restano uguali e le due coppie di lati opposti restano parallele, ma non ci sono più angoli retti: diventa quindi un «rombo» (attenzione: è il rettangolo che, inclinato, diventa un parallelogramma generico!).',
        { mode: 'mc', trap: 'Il quadrato inclinato diventa un rombo (non un rettangolo)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Unendo due «triangoli equilateri» identici lungo un lato, che figura è sicuramente il grande quadrilatero ottenuto?',
        'Rombo', ['Quadrato', 'Trapezio', 'Rettangolo'],
        'Tutti e 4 i lati esterni sono uguali al lato del triangolo equilatero (quattro lati uguali) e gli angoli interni misurano 60° e 120°, quindi è sicuramente un rombo!',
        { mode: 'mc', trap: 'Due triangoli equilateri uniti formano un rombo' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Se un parallelogramma «ha un angolo retto», come saranno gli altri tre angoli?',
        'Anche gli altri tre angoli saranno sicuramente tutti retti (diventando un rettangolo o un quadrato)',
        ['Avrà solo un angolo retto e tre angoli ottusi', 'Avrà due angoli retti e due angoli acuti', 'Non si può determinare'],
        'Nel parallelogramma gli angoli opposti sono uguali e la somma di due angoli adiacenti è 180°: appena uno misura 90°, anche gli altri tre misurano per forza 90°!',
        { mode: 'mc', trap: 'Un parallelogramma con un angolo di 90° ha tutti angoli retti' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Problema) Si scioglie un filo di ferro che forma esattamente un quadrato di lato ' + s + ' cm viene aperto e piegato per formare un rettangolo lungo ' + L + ' cm, qual è la larghezza di questo rettangolo in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Lunghezza totale del filo = perimetro del rombo = ' + s + ' × 4 = ' + p + ' cm; larghezza del rettangolo = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Dal rombo con i lati uguali al perimetro per trovare la larghezza del rettangolo' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Ragionamento avanzato) Indovina il quadrilatero: ① ha due coppie di lati paralleli; ② i suoi quattro lati hanno la stessa lunghezza; ③ ha esattamente solo 2 assi di simmetria. Di che quadrilatero si tratta?',
        'Rombo (non quadrato)', ['Quadrato', 'Rettangolo', 'Trapezio'],
        'Il quadrato ha 4 assi di simmetria quindi non rispetta la condizione ③; il rettangolo non ha i quattro lati uguali quindi non rispetta la ②; solo il rombo comune soddisfa tutte e tre le condizioni!',
        { mode: 'mc', trap: 'Usare il numero di assi di simmetria per escludere il quadrato' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Tagliando un foglio quadrato lungo una delle sue diagonali, quali due figure si ottengono?',
        'Due triangoli rettangoli isosceli', ['Due triangoli equilateri', 'Due rettangoli', 'Due parallelogrammi'],
        'Un quadrato ha i lati consecutivi uguali che formano un angolo retto, quindi tagliandolo lungo una diagonale si ottengono sempre due triangoli rettangoli isosceli congruenti.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Tagliando con un solo taglio un foglio rettangolare (con lunghezza diversa dalla larghezza) lungo una diagonale, quali due figure si ottengono?',
        'Due triangoli rettangoli congruenti', ['Due triangoli rettangoli isosceli', 'Due triangoli equilateri', 'Due trapezi'],
        'Il rettangolo ha angoli retti ma lunghezza e larghezza diverse, quindi tagliandolo lungo una diagonale si ottengono due triangoli rettangoli congruenti non isosceli.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Accostando due «triangoli rettangoli isosceli» congruenti, quale delle seguenti figure 【NON si può】 formare?',
        'Trapezio', ['Quadrato', 'Un triangolo rettangolo isoscele più grande', 'Parallelogramma'],
        'Unendo le ipotenuse si ottiene un quadrato; unendo i cateti si può ottenere un triangolo rettangolo isoscele più grande o un parallelogramma, ma con due soli pezzi non si può formare un trapezio (che ha una sola coppia di lati paralleli).', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Tagliando un parallelogramma lungo l\'«altezza» con un solo taglio, si ottengono un triangolo e quale altra figura?',
        'Trapezio rettangolo', ['Quadrato', 'Rombo', 'Triangolo equilatero'],
        'Tagliando lungo l\'altezza (non passante per i due vertici opposti), da un lato si stacca un triangolo rettangolo e dall\'altro resta un trapezio rettangolo (se invece passa esattamente per il vertice opposto si ottengono due triangoli rettangoli).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Tagliando un foglio quadrato lungo la linea che unisce i punti medi di due lati opposti, in quali due figure si divide?',
        'Due rettangoli congruenti', ['Due quadrati', 'Due triangoli', 'Due rombi'],
        'Dimezzando la larghezza mentre la lunghezza resta invariata, si ottengono sicuramente due rettangoli congruenti con la lunghezza doppia della larghezza.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Accostando due «trapezi» congruenti capovolgendo uno dei due, quale quadrilatero si può sicuramente formare?',
        'Parallelogramma', ['Quadrato', 'Rombo', 'Pentagono'],
        'Unendo due trapezi congruenti di cui uno capovolto si ottiene sempre un parallelogramma (e se sono trapezi rettangoli si può ottenere anche un rettangolo).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Dividendo un «esagono regolare» dal centro verso i 6 vertici, in quanti triangoli equilateri congruenti si divide?',
        '6 numeri', ['3', '4 numeri', '8'],
        'Un esagono regolare si divide dal centro in 6 triangoli equilateri congruenti (ciascun angolo al centro misura 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Tagliando un quadrato grande in più quadratini «tutti della stessa dimensione», qual è il numero minimo di quadratini che si devono ottenere?',
        '4 numeri', ['2 monete', '3', '6 numeri'],
        '2 × 2 = 4 quadratini uguali (con 2 o 3 pezzi non si può formare un quadrato!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Accostando due «trapezi rettangoli» congruenti lungo il lato obliquo capovolgendone uno, quale figura si ottiene sicuramente?',
        'Rettangolo (o quadrato)', ['Rombo', 'Triangolo', 'Pentagono'],
        'Il trapezio rettangolo ha già due angoli retti; unendo i lati obliqui tutti e quattro gli angoli diventano retti, formando sempre un rettangolo (o un quadrato in un caso particolare).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Tagliando un rombo lungo «entrambe le diagonali», quanti e quali tipi di triangoli si ottengono?',
        '4 triangoli rettangoli congruenti', ['4 triangoli equilateri', '2 triangoli isosceli', '4 triangoli ottusangoli'],
        'Le diagonali del rombo sono perpendicolari tra loro e si tagliano a metà, quindi tagliandolo si ottengono sempre 4 triangoli rettangoli congruenti!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Tagliando un triangolo con una retta parallela alla base, si ottengono un triangolo più piccolo e quale altra figura?',
        'Trapezio', ['Parallelogramma', 'Rettangolo', 'Rombo'],
        'La linea di taglio è parallela alla base, quindi il quadrilatero inferiore ha una sola coppia di lati paralleli ed è perciò un trapezio!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Quali figure piane compongono un set tradizionale cinese del «tangram»?',
        '5 triangoli rettangoli isosceli, 1 quadrato e 1 parallelogramma',
        ['4 triangoli, 2 quadrati e 1 trapezio', '5 triangoli equilateri, 1 rettangolo e 1 rombo', '6 triangoli e 1 quadrato'],
        'Il tangram ha 7 pezzi in tutto: 2 triangoli rettangoli isosceli grandi, 1 medio, 2 piccoli + 1 quadrato + 1 parallelogramma.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Tagliando via «un angolo» da un foglio triangolare con un taglio dritto, quanti lati al massimo avrà il foglio rimasto (che poligono è)?',
        'Quadrilatero (4 lati)', ['Triangolo (3 lati)', 'Pentagono (5 lati)', 'Esagono (6 lati)'],
        'Tagliando via un angolo, 1 vertice originale diventa 2 nuovi vertici, quindi da 3 lati si passa a 4 lati (quadrilatero); se il taglio passa per il vertice opposto resta un triangolo.',
        { mode: 'mc', trap: 'Tagliando via un angolo si aggiunge invece un lato' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Tagliando via uno degli angoli di un foglio rettangolare con «un taglio dritto», la parte rimasta può diventare al massimo un poligono di quanti lati?',
        'Pentagono', ['Triangolo', 'Quadrilatero', 'Esagono'],
        'Tagliando un angolo tra i due lati adiacenti, dai 4 angoli se ne toglie 1 e se ne aggiungono 2 = 5 angoli (pentagono)! A seconda di come si taglia si può ottenere un triangolo, un quadrilatero o un pentagono.',
        { mode: 'mc', trap: 'Tagliando un rettangolo con un taglio si ottiene al massimo un pentagono' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Qual è il numero minimo di «triangoli equilateri» congruenti necessari per formare un 【trapezio】 senza sovrapporli?',
        '3', ['2 monete', '4 numeri', '6 numeri'],
        'Con 2 triangoli equilateri si forma un «rombo» (due coppie di lati paralleli); ne servono almeno 3 (disposti dritto, capovolto, dritto) per formare un trapezio isoscele con una sola coppia di lati paralleli!',
        { mode: 'mc', trap: 'Con 2 si forma un rombo e non un trapezio, ne servono 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Per unire due rettangoli congruenti e formare un quadrato, se la larghezza di ciascun rettangolo è ' + w + ' cm, quanto deve essere la lunghezza di ciascun rettangolo in cm?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Affiancando le due larghezze si ottiene il lato del nuovo quadrato (2 × ' + w + ' = ' + (2 * w) + ' cm), quindi la lunghezza originale deve essere esattamente il doppio della larghezza!',
        { mode: 'fill', trap: 'Due rettangoli formano un quadrato solo se lunghezza = 2 × larghezza' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'C\'è un foglio rettangolare lungo 18 cm e largo 12 cm; ogni volta si ritaglia dal foglio rimasto il «quadrato più grande possibile», fino a esaurire tutto il foglio. Quanti quadrati si possono ritagliare in tutto?',
        '3', ['2 monete', '4 numeri', '6 numeri'],
        'La 1ª volta si ritaglia 1 quadrato 12×12 (resta un 12×6); la 2ª e 3ª volta il 12×6 si taglia esattamente in 2 quadrati 6×6, quindi in totale 1 + 2 = 3 quadrati!',
        { mode: 'fill', trap: 'Seguire passo dopo passo i tagli del quadrato più grande' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Tagliando un trapezio «di forma qualsiasi» lungo una diagonale con un taglio solo, in quali due figure si divide sicuramente?',
        'Due triangoli (in genere di area diversa)', ['Due triangoli congruenti', 'Un triangolo e un parallelogramma', 'Due trapezi più piccoli'],
        'Le due basi del trapezio hanno lunghezze diverse: i due triangoli formati dalla diagonale hanno la stessa altezza ma basi diverse, quindi sono due triangoli di area diversa!',
        { mode: 'mc', trap: 'Credere erroneamente che la diagonale del trapezio lo divida in due triangoli congruenti' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Sfida) Con 4 rettangoli congruenti (ciascuno lungo ' + L + ' cm e largo ' + W + ' cm) disposti a girandola testa-coda, si forma un quadrato grande di lato (' + L + ' + ' + W + ') cm, con al centro un quadratino vuoto. Qual è l\'area di questo quadratino in cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Lato del quadratino vuoto al centro = lunghezza - larghezza = ' + L + ' − ' + W + ' = ' + holeS + ' cm, area = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (si può anche verificare con ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Nella girandola il lato del quadratino centrale vuoto è lunghezza meno larghezza' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Sfida) Usando 12 quadratini di lato 1 cm per formare un rettangolo completo (usandoli tutti), quale disposizione dà il «perimetro più corto»? Quanto misura questo perimetro minimo in cm?',
        '3 cm × 4 cm, perimetro 14 cm', ['2 cm × 6 cm, perimetro 16 cm', '1 cm × 12 cm, perimetro 26 cm', '3 cm × 4 cm, perimetro 12 cm'],
        '12 = 1×12 (perimetro 26) = 2×6 (perimetro 16) = 3×4 (perimetro 14); più la forma si avvicina a un quadrato, più il perimetro è corto!',
        { mode: 'mc', trap: 'A parità di area, più lunghezza e larghezza sono vicine più il perimetro è corto' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il quadrato nella figura: quanti assi di simmetria ha in tutto?',
        '4 lati', ['2 lati', '1 lato', '8 assi'],
        'Il quadrato ha l\'asse orizzontale, quello verticale e le due diagonali, in tutto 4 assi di simmetria.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il rettangolo nella figura (con lunghezza diversa dalla larghezza): quanti assi di simmetria ha in tutto?',
        '2 lati', ['4 lati', '1 lato', '0 lati'],
        'Il rettangolo ha solo i 2 assi mediani, orizzontale e verticale (piegandolo lungo le diagonali le due parti non coincidono!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il triangolo equilatero nella figura: quanti assi di simmetria ha in tutto?',
        '3 lati', ['1 lato', '2 lati', '6 assi'],
        'Tutte e tre le altezze del triangolo equilatero sono assi di simmetria, in tutto 3.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il triangolo isoscele comune nella figura (non equilatero): quanti assi di simmetria ha in tutto?',
        '1 lato', ['2 lati', '3 lati', '0 lati'],
        'Solo la retta che passa per il vertice superiore ed è perpendicolare al punto medio della base è un asse di simmetria.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il rombo comune nella figura (non quadrato): quanti assi di simmetria ha in tutto?',
        '2 lati', ['4 lati', '1 lato', '0 lati'],
        'Le 2 diagonali del rombo sono i suoi 2 assi di simmetria.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva il pentagono regolare nella figura: quanti assi di simmetria ha in tutto?',
        '5 assi', ['1 lato', '2 lati', '10 assi'],
        'Un poligono regolare di n lati ha sempre n assi di simmetria, quindi il pentagono regolare ne ha 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Osserva l\'esagono regolare nella figura: quanti assi di simmetria ha in tutto?',
        '6 assi', ['3 lati', '2 lati', '12 assi'],
        'L\'esagono regolare ha 3 rette che uniscono i vertici opposti + 3 rette che uniscono i punti medi dei lati opposti = 6 assi di simmetria.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Quanti assi di simmetria ha in tutto un cerchio?',
        'Infiniti assi', ['1 lato', '2 lati', '4 lati'],
        'Qualsiasi retta che passa per il centro del cerchio (la retta su cui giace un diametro) è un asse di simmetria del cerchio, quindi sono infiniti!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Quale delle seguenti lettere maiuscole dell\'alfabeto inglese è una «figura a simmetria assiale»? (Considerando il carattere a stampa standard)',
        good, ['F', 'N', 'Z'],
        'La lettera ' + good + ' piegata lungo la linea mediana verticale coincide perfettamente; F, N e Z non hanno assi di simmetria (N e Z hanno solo simmetria rotazionale).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'giorni', '大', 'Dom']);
      return H.mkQ(1, 'Quale dei seguenti caratteri cinesi (in stampa simmetrica quadrata) è una figura a simmetria assiale?',
        good, ['水', '心', '少'],
        '"' + good + ' » piegato lungo la linea mediana verticale coincide perfettamente a destra e a sinistra, quindi è un carattere a simmetria assiale.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Quanti assi di simmetria ha in tutto un «semicerchio»?',
        '1 lato', ['2 lati', '0 lati', 'Infiniti assi'],
        'Solo la retta mediana perpendicolare al diametro nel suo punto medio è l\'asse di simmetria del semicerchio (non confonderlo con il cerchio rispondendo infiniti!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Quanti assi di simmetria ha in tutto un «trapezio isoscele»?',
        '1 lato', ['2 lati', '0 lati', '4 lati'],
        'Il trapezio isoscele ha solo 1 asse di simmetria verticale che unisce il punto medio della base minore con quello della base maggiore.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Osserva il parallelogramma comune nella figura (lati non tutti uguali e nessun angolo retto): quanti assi di simmetria ha in tutto? (Trabocchetto molto frequente!)',
        '0 assi (non è una figura a simmetria assiale)', ['2 lati', '1 lato', '4 lati'],
        'Piegando un parallelogramma comune lungo qualsiasi retta non coincide mai perfettamente! Ha 0 assi di simmetria (non confonderlo con la simmetria rotazionale o con il rettangolo!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Credere erroneamente che il parallelogramma abbia 2 assi di simmetria' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Leonardo dice: «La diagonale del rettangolo lo divide esattamente in due triangoli uguali, quindi la diagonale è anche un asse di simmetria del rettangolo.» Ha ragione?',
        'Sbagliato, piegando lungo la diagonale i due triangoli non coincidono perfettamente',
        ['Corretto, perché le due parti hanno la stessa area', 'Corretto, il rettangolo ha 4 assi di simmetria', 'Sbagliato, il rettangolo ha solo 1 asse di simmetria'],
        'Avere la stessa area non significa coincidere piegando! Piegando un rettangolo lungo la diagonale i vertici non combaciano, quindi la diagonale «non è» un asse di simmetria (nel quadrato invece sì).',
        { mode: 'mc', trap: 'Scambiare erroneamente la diagonale del rettangolo per un asse di simmetria' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Tra le lettere maiuscole standard dell\'alfabeto, quale lettera possiede contemporaneamente «2» assi di simmetria, uno orizzontale e uno verticale?',
        good, ['A', 'E', 'S'],
        'La lettera ' + good + ' Piegando sia in alto-basso sia a destra-sinistra le due metà combaciano perfettamente (2 assi di simmetria); A ed E ne hanno solo 1, S ne ha 0!',
        { mode: 'mc', trap: 'S, N e Z vengono spesso confuse per figure a simmetria assiale' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Dopo aver piegato «1 volta» a metà un foglio quadrato, si ritaglia un semicerchio lungo il bordo della piega e poi si riapre completamente il foglio. Che forma avrà il foro al centro?',
        'Cerchio', ['Semicerchio', 'Quadrato', 'Triangolo'],
        'Dopo aver aperto il foglio piegato 1 volta, i due semicerchi si uniscono simmetricamente lungo la piega formando necessariamente un cerchio completo!',
        { mode: 'mc', trap: 'Riapertura simmetrica di un foglio piegato e ritagliato' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Ordina «parallelogramma generico, quadrato, trapezio isoscele, rettangolo» per numero di assi di simmetria dal [maggiore al minore] (punteggio solo se tutto corretto):',
        'Quadrato > Rettangolo > Trapezio isoscele > Parallelogramma generico',
        ['Quadrato > Rettangolo > Parallelogramma generico > Trapezio isoscele',
         'Quadrato > Trapezio isoscele > Rettangolo > Parallelogramma generico',
         'Rettangolo > Quadrato > Trapezio isoscele > Parallelogramma generico'],
        'Il numero di assi di simmetria in ordine è: quadrato (4) > rettangolo (2) > trapezio isoscele (1) > parallelogramma generico (0).',
        { mode: 'mc', trap: 'Ordinamento dei quadrilateri per assi di simmetria (parallelogramma = 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'In una figura con simmetria assiale, il punto A e il punto B sono una coppia di punti simmetrici. Se la distanza perpendicolare del punto A dall\'asse di simmetria è ' + d + ' cm, qual è la distanza tra il punto A e il punto B in cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'I due punti simmetrici si trovano ai lati opposti dell\'asse di simmetria e hanno la stessa distanza dall\'asse, quindi la distanza AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'La distanza tra due punti simmetrici è il doppio della distanza dall\'asse' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Sfida) Piega un foglio quadrato prima a destra-sinistra e poi in alto-basso (2 pieghe in totale), quindi taglia un piccolo triangolo «all\'angolo senza pieghe». Aprendo completamente il foglio, cosa apparirà?',
        'Manca un piccolo triangolo a ciascuno dei quattro angoli esterni (diventa un ottagono)',
        ['Appare un foro a forma di rombo proprio al centro', 'Manca un triangolo solo a due angoli', 'Appaiono quattro piccoli fori proprio al centro'],
        'L\'angolo senza pieghe corrisponde ai «quattro angoli esterni» del quadrato grande aperto, quindi vengono tagliati tutti e quattro gli angoli; solo tagliando «all\'incrocio delle due pieghe (angolo centrale)» si forma un foro a rombo al centro!',
        { mode: 'mc', trap: 'Doppia piegatura: taglio dell\'angolo esterno vs taglio dell\'angolo centrale' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Problema) Un esagono con simmetria assiale è diviso esattamente in due metà da un asse di simmetria verticale. Le lunghezze dei tre lati esterni della metà sinistra (escluso l\'asse di simmetria stesso) sono rispettivamente ' + top + ' cm, ' + side + ' cm e ' + bot + ' cm. Qual è il perimetro dell\'intera figura con simmetria assiale in cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Le due metà sono perfettamente simmetriche, quindi la lunghezza totale del bordo esterno destro è uguale a quella del sinistro: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'L\'asse di simmetria si trova all\'interno e non va contato nel perimetro totale' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Libro di storie', 'Fumetti', 'Libri di scienze', 'Enciclopedie', 'Libri di storia'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Numero di libri') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Secondo il grafico a barre nella figura, quanti « ' + b.cats[idx] + ' » ci sono in biblioteca?',
        b.vals[idx] + ' libri', [(b.vals[idx] / 10) + ' libri', (b.vals[idx] + 10) + ' libri', (b.vals[idx] - 10) + ' libri'],
        'Ogni tacca dell\'asse verticale rappresenta 10 libri, ' + b.cats[idx] + ' occupa ' + (b.vals[idx] / 10) + ' quadretti = ' + b.vals[idx] + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Secondo il grafico a barre nella figura, ogni tacca dell\'asse verticale rappresenta 50 libri: quanti « ' + b.cats[idx] + ' » ci sono?',
        b.vals[idx] + ' libri', [(b.vals[idx] / 50) + ' libri', (b.vals[idx] + 50) + ' libri', (b.vals[idx] / 5) + ' libri'],
        b.cats[idx] + ' Allineato sull\'asse verticale a ' + b.vals[idx] + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Secondo il grafico a barre nella figura, quanti « ' + b.cats[idx] + ' » ci sono?',
        b.vals[idx] + ' libri', [(b.vals[idx] / 100) + ' libri', (b.vals[idx] / 10) + ' libri', (b.vals[idx] + 100) + ' libri'],
        'Ogni tacca dell\'asse verticale rappresenta 100 libri, quindi è ' + b.vals[idx] + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Osservando il grafico a barre nella figura, quanti libri rappresenta «1 tacca principale» dell\'asse verticale?',
        step + ' libri', [(step * 2) + ' libri', (step / 2) + ' libri', (step * 5) + ' libri'],
        'Osservando l\'asse verticale da 0 alla prima tacca della griglia, la scala è ' + step + ', quindi ogni quadretto rappresenta ' + step + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Secondo la figura, qual è la differenza tra il numero di libri [massimo] e [minimo]?',
        diff + ' libri', [(mx + mn) + ' libri', mx + ' libri', (diff / step) + ' libri'],
        'Massimo ' + mx + ' libri - Minimo ' + mn + ' libri = ' + diff + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Secondo la figura, quanti libri di questi quattro tipi ci sono [in totale]?',
        sum + ' libri', [(sum - b.vals[0]) + ' libri', (sum + step) + ' libri', (sum / step) + ' libri'],
        'Totale = ' + b.vals.join(' + ') + ' = ' + sum + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Prima di realizzare un grafico a barre in cui «1 tacca = 10», arrotondando il dato « ' + n + ' » alle [decine], qual è il risultato?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Osserva la cifra delle unità per arrotondare alle decine: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Prima di realizzare un grafico a barre in cui «1 tacca = 100», arrotondando il dato « ' + n + ' » alle [centinaia], qual è il risultato?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Osserva la cifra delle decine (da 5 in su si arrotonda per eccesso, sotto 5 per difetto): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'In un grafico a barre in cui «1 tacca rappresenta ' + step + ' persone», per rappresentare ' + val + ' persone, quanti quadretti deve essere alta la barra?',
        grids + ' spazi', [(grids * 2) + ' spazi', (grids + 1) + ' spazi', (val / 10) + ' spazi'],
        val + ' ÷ ' + step + ' = ' + grids + ' spazi.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Secondo la figura, quanti « ' + b.cats[0] + ' » e « ' + b.cats[2] + ' » ci sono in totale?',
        sum + ' libri', [Math.abs(b.vals[0] - b.vals[2]) + ' libri', (sum + 50) + ' libri', (b.vals[1] + b.vals[3]) + ' libri'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' libri.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Se quattro dati statistici sono 280, 420, 590 e 710, e l\'asse verticale del grafico a barre ha solo 8 tacche in altezza, quale scala è più adatta?',
        '1 tacca = 100', ['1 tacca = 10', '1 tacca = 20', '1 tacca = 50'],
        'Il dato massimo è 710, quindi 8 tacche devono poter contenere almeno 800: 8 × 100 = 800 (con 1 tacca = 50 si arriva solo a 400, non basta!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Secondo il grafico a barre dei visitatori nella figura, quante volte il numero di visitatori di giovedì è quello di lunedì?',
        '4 volte', ['3 volte', '2 volte', '300 volte'],
        'Giovedì 400 persone ÷ lunedì 100 persone = 4 volte.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Persone') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['mela', 'arancia', 'Pera', 'Uva'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Secondo la figura (ogni tacca principale dell\'asse verticale rappresenta 100 unità), la barra per le vendite di « ' + cats[idx] + ' » si trova esattamente a metà tra due linee orizzontali (mezza tacca): quante unità rappresenta?',
        vals[idx] + ' mele', [(vals[idx] - 45) + ' mele', (vals[idx] + 50) + ' mele', (vals[idx] - 50) + ' mele'],
        'Ogni tacca rappresenta 100 unità, quindi «mezza tacca» rappresenta 50 unità (non 5!), ' + cats[idx] + ' successivo cadrà nel ' + vals[idx] + ' mele.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Numero di pezzi'), trap: 'Lettura errata di mezza tacca su scala grande come 5 o 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Per realizzare un grafico a barre con «1 tacca = 50», arrotondando il dato « ' + pack[0] + ' » al multiplo di [50] più vicino, quale valore bisogna disegnare?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Confrontando la distanza di ' + pack[0] + ' dai due multipli di 50 adiacenti, il più vicino è ' + pack[1] + '。',
        { mode: 'mc', trap: 'Arrotondamento a un multiplo di 50 (non alle decine/centinaia)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Arrotondando il dato « ' + n + ' » alle [decine], qual è il risultato? (Attenzione ai riporti a catena!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Le unità sono almeno 5, quindi si aggiunge 1 alle decine; alle decine 9 + 1 = 10, quindi si fa un riporto di 1 alle centinaia, ottenendo ' + ans + '!',
        { mode: 'fill', trap: 'Arrotondamento con riporto a catena incontrando il 9' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Minibus', 'Autobus', 'Metropolitana', 'A piedi'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'La figura mostra il grafico a barre dei mezzi di trasporto usati dagli alunni per andare a scuola. Quale frazione degli intervistati prende la «metropolitana»? (Riduci ai minimi termini)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Totale = 50 + 150 + 200 + 100 = 500 persone; metropolitana 200 persone, pari a 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Persone'), trap: 'Dimenticare di calcolare il totale dal grafico prima di ridurre la frazione' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Classe A', 'Classe B', 'Classe C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'La figura mostra le somme raccolte dalle classi 4ª A, B e C; sapendo che le quattro classi 4ª A, B, C e D hanno raccolto in totale ' + tot + ' €. Quanto ha raccolto la classe D, mancante nel grafico?',
        dVal + ' €', [(tot - v[0] - v[1]) + ' €', (dVal + 50) + ' €', (v[0] + v[1] + v[2]) + ' €'],
        'Totale delle tre classi A, B e C = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' €; classe D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' euro.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Importo (€)'), trap: 'Calcolo inverso del valore della barra mancante' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Secondo la figura, quanti pezzi sono stati venduti in totale nei mesi con vendite [inferiori a 250 pezzi]?',
        '350 pezzi', ['650 pezzi', '1000 pezzi', '200 pezzi'],
        'I mesi sotto i 250 pezzi sono gennaio (150) e marzo (200), per un totale di 150 + 200 = 350 pezzi.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Numero di pezzi'), trap: 'Sommare solo i mesi che soddisfano la condizione' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['cioccolato', 'Fragola', 'Matcha', 'Vaniglia'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Problema con espressione) La figura mostra le coppette di quattro gusti di gelato vendute in una settimana da una gelateria; ogni coppetta costa ' + price + ' €. Quanto ha incassato in totale la gelateria questa settimana?',
        tot.toLocaleString('en-US') + ' €',
        [(250 * price).toLocaleString('en-US') + ' €', (700 + price) + ' €', ((700 - 100) * price).toLocaleString('en-US') + ' €'],
        'Coppette totali = 200 + 150 + 100 + 250 = 700 coppette; incasso totale = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' euro.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Numero di coppette'), trap: 'Lettura di grandi numeri dal grafico a barre e moltiplicazione per il prezzo unitario' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Sfida) Dopo aver arrotondato alle [centinaia] il numero di visitatori di una scuola, sul grafico a barre è stato disegnato il valore ' + r + ' persone. Quali potevano essere rispettivamente il numero «massimo» e «minimo» effettivo di visitatori?',
        'Massimo ' + maxOrig + ' persone, minimo ' + minOrig + ' persone',
        ['Massimo ' + (r + 50) + ' persone, minimo ' + (r - 50) + ' persone',
         'Massimo ' + (r + 40) + ' persone, minimo ' + (r - 40) + ' persone',
         'Massimo ' + (r + 49) + ' persone, minimo ' + (r - 49) + ' persone'],
        'Per arrotondare alle centinaia si guarda la cifra delle decine: il minimo è ' + minOrig + ' (la cifra 5 alle decine fa arrotondare a ' + r + '); il massimo è ' + maxOrig + ' (la cifra 4 alle decine si arrotonda per difetto a ' + r + ', non ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Calcolo inverso dei limiti dell\'arrotondamento (+49 / -50)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["it"] = root.LM_MATH_BANKS_BY_LANG["it"] || {};
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Moltiplicazione di un numero di 2 cifre per uno di 2 cifre con riporto",null],[1,"70 × 136 = ?","9520",[],"Calcola prima 7 × 136 = 952, poi aggiungi uno 0 alla fine per ottenere 9520. | Criteri di valutazione: Omettere lo 0 finale vale 0 punti.","fill","Moltiplicazione di un numero di 3 cifre per un multiplo di 10 (zero finale)",null],[2,"Usa un metodo di calcolo rapido per completare gli spazi vuoti: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Scomponi 32 in 4 × 8, calcola prima 8 × 125 = 1000, poi moltiplica per 4 per ottenere 4000. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Proprietà associativa della moltiplicazione (formando 1000)",null],[1,"Chi Chung risparmia $45 ogni mese. Usa tutti i risparmi di un anno per comprare un'auto telecomandata. Quanto costa l'auto telecomandata?","$540",[],"Ci sono 12 mesi in un anno.\nCosto dell'auto telecomandata: 45 × 12 = 540 (dollari)\nRisposta: L'auto telecomandata costa $540. | Criteri di valutazione: Sono richiesti l'espressione in riga, la risposta e la frase conclusiva.","word","Quantità nascosta: 1 anno = 12 mesi",null],[1,"Un minimarket aperto 24 ore su 24 ha un incasso medio di $265 all'ora. Qual è l'incasso totale di questo minimarket in «mezza giornata»?","$3180",[],"Ci sono 24 ore in un giorno, quindi mezza giornata corrisponde a 12 ore.\nIncasso per mezza giornata: 265 × 12 = 3180 (dollari)\nRisposta: L'incasso totale per mezza giornata è $3180. | Criteri di valutazione: Moltiplicare per 24 (leggendo male «mezza giornata») vale 0 punti per l'intero quesito.","word","Quantità nascosta: mezza giornata = 12 ore",null],[1,"Un commesso di una caffetteria guadagna $55 all'ora e lavora 8 ore al giorno. Il mese scorso ha lavorato 22 giorni. Quanto ha guadagnato in totale?","$9680",[],"Compenso totale: 55 × 8 × 22 = 440 × 22 = 9680 (dollari)\nRisposta: Il commesso ha guadagnato $9680 in totale. | Criteri di valutazione: Assegnare i punti per l'espressione in riga corretta.","word","Moltiplicazione ripetuta a 3 fattori per il calcolo del salario",null],[1,"Ogni cassa di latte fresco contiene 25 cartoni e ogni cartone contiene 236 mL di latte. Quanti mL di latte fresco ci sono in totale in 4 casse?","23600 mL",[],"Volume totale di latte: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nRisposta: In 4 casse ci sono complessivamente 23600 mL di latte fresco. | Criteri di valutazione: Assegnare i punti per l'espressione in riga corretta; calcolare prima 25 × 4 = 100 riduce al minimo gli errori.","word","Moltiplicazione a 3 numeri (raggruppando 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; quindi il quoziente è 27. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Divisione esatta con divisore a 2 cifre",null],[1,"943 ÷ 26 = ? (Scrivi il quoziente e il resto)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, quindi la risposta è 36 … 7. | Criteri di valutazione: Sia il quoziente sia il resto devono essere corretti.","fill","Divisione con resto per un divisore a 2 cifre",null],[1,"689 ÷ 34 = ? (Scrivi il quoziente e il resto)","20 … 9",[],"34 × 20 = 680 con resto 9. Dopo aver ottenuto 2 alle decine, 9 non può essere diviso per 34, quindi bisogna mettere uno 0 al posto delle unità, ottenendo 20 … 9. | Criteri di valutazione: Omettere lo 0 al posto delle unità (scrivendo 2 … 9) vale 0 punti.","fill","Numero di 3 cifre diviso uno di 2 cifre con 0 alle unità del quoziente",null],[2,"La mamma usa 4 banconote da $50 per comprare degli asciugamani che costano $18 l'uno. Al massimo, quanti asciugamani può comprare? (Mostra espressione in riga, passaggi, risposta e frase conclusiva)","11 asciugamani",[],"Numero massimo di asciugamani: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (asciugamani) … 2 (dollari)\nI $2 rimanenti non bastano per comprare un altro asciugamano.\nRisposta: Può comprare al massimo 11 asciugamani. | Criteri di valutazione: L'arrotondamento per difetto dà 11 asciugamani; arrotondare erroneamente per eccesso a 12 fa perdere il punto della risposta.","word","Logica del resto: arrotondamento per difetto («al massimo»), totale nascosto (4 × $50)",null],[3,"Dividi 490 per il «più grande numero pari di 2 cifre». Il quoziente è ______.","5",[],"Il più grande numero di 2 cifre è 99 (dispari), quindi il più grande numero pari di 2 cifre è 98; 490 ÷ 98 = 5. | Criteri di valutazione: Dividere per 99 o 90 vale 0 punti.","fill","Conoscenza nascosta: il più grande numero pari di 2 cifre = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Esegui prima la divisione: 864 ÷ 18 = 48; poi sottrai: 520 - 48 = 472. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Ordine delle operazioni: divisione prima della sottrazione",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Calcola prima dentro le parentesi: 12 × 3 = 36; poi dividi: 216 ÷ 36 = 6; infine 315 - 6 = 309. | Criteri di valutazione: Ignorare le parentesi ottenendo 216 ÷ 12 × 3 = 54 vale 0 punti.","fill","Espressioni miste a più passaggi con parentesi",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Dentro le parentesi: 14 × 9 = 126, 126 ÷ 21 = 6; poi 175 + 6 - 46 = 135. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Moltiplicazione e divisione tra parentesi seguite da addizione e sottrazione",null],[2,"Ogni scatola di manghi contiene 16 manghi e ogni scatola di kiwi contiene 28 kiwi. La zia divide equamente 1 scatola di manghi e 2 scatole di kiwi tra 4 famiglie. Quanti frutti riceve ogni famiglia? (Devi scrivere un'unica espressione con parentesi)","18 frutti",[],"Frutti per famiglia: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (frutti)\nRisposta: Ogni famiglia riceve 18 frutti. | Criteri di valutazione: Omettere le parentesi (scrivendo 16 + 28 × 2 ÷ 4) rende errata l'espressione in riga e vale 0 punti per l'intero quesito!","word","Uso obbligatorio delle parentesi nell'espressione combinata (sommare poi dividere equamente)",null],[2,"Il prezzo originale di un portapranzo è $38 e Yan Yee ha esattamente i soldi per comprare 3 portapranzi. Oggi i portapranzi sono in saldo a $29 l'uno. Dopo aver comprato 2 portapranzi al prezzo scontato, a Yan Yee rimangono $______.","56",[],"Soldi che Yan Yee aveva all'inizio: 38 × 3 = $114; spesi per 2 portapranzi in saldo: 29 × 2 = $58; rimanenti: 114 - 58 = $56. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare il budget iniziale dal prezzo originale, poi calcolare il resto al prezzo scontato",null],[2,"Il fratello minore ha un barattolo con 320 caramelle alla frutta. Dopo averne mangiate 264, finisce il resto esattamente in due settimane. Durante queste due settimane, mangia in media ______ caramelle al giorno.","4",[],"Due settimane = 14 giorni; caramelle rimanenti = 320 - 264 = 56; media giornaliera = 56 ÷ 14 = 4 caramelle. | Criteri di valutazione: Dividere per 2 o per 7 vale 0 punti.","fill","Sottrarre prima e poi dividere per due settimane (14 giorni)",null],[3,"Sapendo che il 2008 è stato un anno bisestile, quanti giorni ci sono in tutto nei cinque anni «2008, 2012, 2016, 2020, 2024»? ______","1830",[],"Tutti e cinque gli anni sono multipli di 4 (sono tutti anni bisestili), ciascuno con 366 giorni; giorni totali = 366 × 5 = 1830 giorni. | Criteri di valutazione: Usare 365 × 5 = 1825 vale 0 punti.","fill","Trappola del totale dei giorni in cinque anni bisestili consecutivi",null],[1,"Il prezzo originale di un cofanetto di enciclopedie è $420, mentre il prezzo promozionale alla Fiera del Libro è $355. Il fratello maggiore e il fratello minore dividono equamente la spesa per comprare un cofanetto al prezzo promozionale. In media, ciascuno paga ______ dollari ______ centesimi.","177, 50",[],"Il prezzo originale di $420 è un'informazione superflua. 355 ÷ 2 = $177.5, cioè 177 dollari e 50 centesimi. | Criteri di valutazione: Punteggio pieno solo se entrambi gli spazi sono corretti; scrivere $0.5 come 5 centesimi vale 0 punti.","fill","Divisione equa di un cofanetto in promozione in dollari e centesimi (prezzo originale distrattore)",null],[2,"Il choy sum costa $16 al kg e il pak choi costa la metà del choy sum al kg. La mamma compra «2 kg ciascuno» di choy sum e pak choi. Quanto deve pagare in totale?","$48",[],"Prezzo del pak choi al kg: 16 ÷ 2 = $8; Pagamento totale: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dollari)\nRisposta: Deve pagare $48 in totale. | Criteri di valutazione: Trascurare «2 kg ciascuno» e rispondere $24 vale 0 punti per l'intero quesito.","word","Acquisto di 2 kg ciascuno + metà prezzo unitario (calcolo a due passaggi)",null]],"MATH-P4-03-FACTORS":[[1,"Quali dei seguenti numeri sono divisibili per 3? (Scrivi tutte le lettere corrette; devono essere tutte esatte per ottenere il punteggio)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (sì); B: 2+4+6+8=20 (no); C: 5+0+7+0=12 (sì); D: 6+2+1+4=13 (no). | Criteri di valutazione: Tutte le lettere devono essere corrette per ottenere il punteggio.","fill","Divisibilità per 3 (la somma delle cifre è un multiplo di 3); tutto o niente",null],[1,"(a) Qual è il più piccolo numero che bisogna aggiungere a 782 affinché sia divisibile per 5? ______; (b) Qual è il più piccolo numero che bisogna sottrarre a 3067 affinché sia divisibile per 10? ______.","(a) 3; (b) 7",[],"(a) Aggiungere 3 alla cifra delle unità 2 dà 5 (785), che è divisibile per 5; (b) Sottrarre 7 dalla cifra delle unità dà 0 (3060), che è divisibile per 10. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Più piccolo numero da aggiungere/sottrarre per la divisibilità per 5 e per 10",null],[2,"Scrivi il più piccolo numero dispari di 4 cifre che sia «divisibile per 5»: ______","1005",[],"Un numero divisibile per 5 termina con 0 o 5. Poiché deve essere dispari, la cifra delle unità deve essere 5. Per ottenere il più piccolo numero di 4 cifre, metti 1 alle migliaia e 0 alle centinaia e alle decine, ottenendo 1005. | Criteri di valutazione: Scrivere 1000 (pari) o 1025 vale 0 punti.","fill","Il più piccolo numero dispari di 4 cifre divisibile per 5",null],[2,"Il numero di 3 cifre «★52» è divisibile per 3. Il massimo valore possibile di ★ è ______.","8",[],"La somma delle cifre ★ + 5 + 2 = ★ + 7 deve essere un multiplo di 3. ★ può essere 2, 5 o 8, quindi il massimo è 8 (852 ÷ 3 = 284). | Criteri di valutazione: Rispondere 2 o 5 (non il massimo) vale 0 punti.","fill","Cifra mancante in un numero di 3 cifre divisibile per 3 (trovare il massimo)",null],[3,"Il numero di 4 cifre «2 □ 4 △» è divisibile sia per 2 sia per 3. Inserisci le cifre adatte per rendere questo numero di 4 cifre il più grande possibile: 2 ______ 4 ______","2946",[],"Per massimizzare il valore, imposta prima la cifra delle centinaia □ alla cifra più grande 9. La somma delle cifre è 2 + 9 + 4 + △ = 15 + △. Per essere divisibile sia per 2 (pari) sia per 3, △ deve essere pari e rendere 15 + △ un multiplo di 3, quindi △ può essere 0 o 6. Prendendo il massimo si ottiene 6, cioè 2946. | Criteri di valutazione: Scrivere 2848 (non divisibile per 3) o 2940 (non il massimo) vale 0 punti.","fill","Il più grande numero di 4 cifre divisibile sia per 2 sia per 3",null],[2,"Qual è la differenza tra il più grande numero di 2 cifre e il più piccolo numero di 2 cifre divisibili per 3? ______","87",[],"Il più grande numero di 2 cifre divisibile per 3 è 99 e il più piccolo numero di 2 cifre divisibile per 3 è 12; la differenza è 99 - 12 = 87. | Criteri di valutazione: Scambiare 3 per il più piccolo numero di 2 cifre (99 - 3 = 96) vale 0 punti.","fill","Differenza tra il più grande e il più piccolo multiplo di 3 a 2 cifre",null],[1,"Elenca tutti i divisori di 24 (devono essere tutti esatti per ottenere il punteggio): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Coppie di divisori: 1×24, 2×12, 3×8, 4×6 — 8 divisori in totale. | Criteri di valutazione: Omettere qualsiasi divisore (soprattutto 1 o 24) vale 0 punti per l'intero quesito.","fill","Elencare tutti i divisori senza dimenticare 1 o il numero stesso; tutto o niente",null],[1,"Il 7° multiplo di un certo numero è 63. Tra tutti i divisori di questo numero, il più piccolo è ______ e il più grande è ______.","1, 9",[],"Questo numero è 63 ÷ 7 = 9. Per ogni numero intero positivo, il divisore più piccolo è sempre 1 e il divisore più grande è sempre il numero stesso (9). | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Trovare un numero dal suo k-esimo multiplo, poi il suo divisore minimo e massimo",null],[1,"Elenca tutti i numeri primi compresi tra 10 e 25 (devono essere tutti esatti per ottenere il punteggio): ______","11, 13, 17, 19, 23",[],"Controlla uno per uno: 11, 13, 17, 19 e 23 hanno ciascuno solo due divisori (1 e se stessi); 15 = 3×5 e 21 = 3×7 sono numeri composti. | Criteri di valutazione: Tutti devono essere esatti per ottenere il punteggio; gli studenti spesso scambiano 21 per un numero primo.","fill","Elencare i numeri primi in un intervallo (evitando la trappola 15/21/27); tutto o niente",null],[2,"Se P è un numero primo, quale delle seguenti affermazioni è «ERRATA»?","P deve essere un numero dispari",["P ha solo due divisori","1 è un divisore di P","2 volte P è un numero composto"],"2 è un numero primo, eppure 2 è un numero pari, quindi «P deve essere un numero dispari» è errata! Tutte le altre affermazioni sono corrette. | Criteri di valutazione: Assegnare il punteggio per la scelta «P deve essere un numero dispari».","mc","2 è l'unico numero primo pari (sfatare il mito che «tutti i numeri primi sono dispari»)",null],[1,"Quando due numeri primi qualsiasi vengono moltiplicati tra loro, che tipo di numero deve essere il prodotto?","Numero composto",["Numero primo","Numero pari","Numero dispari"],"Siano p e q i due numeri primi. Il loro prodotto p×q ha almeno i divisori 1, p, q e p×q (oppure, se p = q, ha comunque 3 divisori: 1, p, p²), quindi deve essere un numero composto. | Criteri di valutazione: Assegnare il punteggio per la scelta «Numero composto».","mc","Il prodotto di due numeri primi è sempre un numero composto",null]],"MATH-P4-04-HCFLCM":[[1,"Usa il metodo dell'elencazione per trovare il Massimo Comun Divisore (M.C.D.) di 18 e 24:\n(a) Tutti i divisori di 18: ______; (b) Tutti i divisori di 24: ______; (c) Il M.C.D. di 18 e 24 è ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"I loro divisori comuni sono 1, 2, 3 e 6, quindi il Massimo Comun Divisore (M.C.D.) è 6. | Criteri di valutazione: Tutti i divisori in (a) e (b) devono essere corretti per ottenere i punti di quelle parti.","fill","Trovare il M.C.D. per elencazione",null],[1,"Usa le divisioni successive (divisione breve) per trovare il M.C.D. di 24 e 36: ______","12",[],"Dividi 24 e 36 per 2 ottenendo 12 e 18; dividi ancora per 2 ottenendo 6 e 9; dividi per 3 ottenendo 2 e 3 (coprimi). M.C.D. = 2 × 2 × 3 = 12. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta; gli studenti spesso dimenticano di dividere per l'ultimo fattore comune 3 e rispondono 4.","fill","Trovare il M.C.D. mediante divisioni successive",null],[1,"Trova il minimo comune multiplo (m.c.m.) di 12 e 18: ______","36",[],"Il M.C.D. di 12 e 18 è 6, con quozienti rimanenti 2 e 3, quindi m.c.m. = 6 × 2 × 3 = 36. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare il m.c.m. mediante divisioni successive",null],[1,"Sapendo che 45 è un multiplo di 9: (a) Il M.C.D. di 9 e 45 è ______; (b) Il m.c.m. di 9 e 45 è ______.","(a) 9; (b) 45",[],"Quando il numero maggiore è un multiplo del numero minore, M.C.D. = numero minore (9) e m.c.m. = numero maggiore (45). | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Scorciatoia per M.C.D. e m.c.m. quando un numero è multiplo dell'altro",null],[1,"(a) Il M.C.D. di 8 e 9 è ______; (b) Il m.c.m. di 8 e 9 è ______.","(a) 1; (b) 72",[],"Due numeri interi positivi consecutivi (8 e 9) sono coprimi: il loro M.C.D. è 1 e il loro m.c.m. è il loro prodotto 8 × 9 = 72. | Criteri di valutazione: 1 punto per ogni spazio vuoto; gli studenti spesso scrivono 0 per il M.C.D. di numeri coprimi.","fill","Numeri coprimi: M.C.D. = 1 e m.c.m. = prodotto",null],[1,"Il primo multiplo comune (m.c.m.) di 14 e 9 è 126. Il loro terzo multiplo comune è ______.","378",[],"Tutti i multipli comuni sono multipli del m.c.m., quindi il terzo multiplo comune = 126 × 3 = 378. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare il k-esimo multiplo comune dal m.c.m.",null],[2,"La linea di autobus A parte ogni 12 minuti e la linea di autobus B parte ogni 15 minuti. Entrambe le linee partono insieme alle 8:00 del mattino. Ripartiranno insieme alle ______ : ______ del mattino.","9:00 del mattino (9 h 0 min)",[],"Il m.c.m. di 12 e 15 è 60 minuti (cioè 1 ora); 8:00 + 1 ora = 9:00 del mattino. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Applicazione reale del m.c.m.: autobus che partono insieme",null],[2,"Un'insegnante ha 30 matite e 45 gomme. Vuole distribuire equamente tutta la cancelleria in vari pacchetti regalo identici senza avanzi. Al massimo, quanti pacchetti regalo può preparare? ______","15",[],"Il numero massimo di pacchetti regalo è il M.C.D. di 30 e 45 = 15 pacchetti (ciascuno contenente 2 matite e 3 gomme). | Criteri di valutazione: Confondere M.C.D. con m.c.m. e rispondere 90 vale 0 punti.","fill","Applicazione reale del M.C.D.: numero massimo di pacchetti regalo identici",null],[3,"Il M.C.D. di due numeri è 6 e il loro m.c.m. è 36. Sapendo che uno dei numeri è 12, l'altro numero è ______.","18",[],"Usando la proprietà «Primo numero × Secondo numero = M.C.D. × m.c.m.»: 6 × 36 = 216, quindi l'altro numero = 216 ÷ 12 = 18. Verifica: M.C.D.(12, 18) = 6, m.c.m.(12, 18) = 36. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare il numero incognito da M.C.D. e m.c.m.",null]],"MATH-P4-06-IMPROPER":[[1,"Quale delle seguenti frazioni «NON» è una frazione impropria?","7/8",["8/8","19/7","15/6"],"Una frazione impropria ha il numeratore maggiore o uguale al denominatore (quindi anche 8/8 è una frazione impropria). Solo 7/8 ha il numeratore minore del denominatore, il che la rende una frazione propria. | Criteri di valutazione: Assegnare il punteggio per la scelta 7/8; gli studenti spesso scambiano 8/8 per una frazione propria.","mc","La frazione con numeratore uguale al denominatore (8/8) è una frazione impropria",null],[1,"Trasforma 12 5/8 in una frazione impropria: ______","101/8",[],"Numeratore = 12 × 8 + 5 = 96 + 5 = 101; il denominatore resta 8, ottenendo 101/8. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Conversione di un numero misto in frazione impropria",null],[1,"Trasforma 42/8 in un numero misto ridotto ai minimi termini (forma più semplice): ______","5 1/4",[],"42 ÷ 8 = 5 … 2, cioè 5 2/8. Dividi numeratore e denominatore per 2 per ridurre ai minimi termini: 5 1/4. | Criteri di valutazione: Non ridurre ai minimi termini (scrivendo 5 2/8) fa perdere punti o vale 0 (regola severa dalla P4 in poi!).","fill","Conversione di una frazione impropria in numero misto nella forma più semplice",null],[1,"Confronta e inserisci «>», «<» oppure «=»: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, quindi sono uguali; (b) 13/13 = 1, che è maggiore della frazione propria 5/6. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Riconoscere l'equivalenza tra numeri interi e frazioni improprie",null],[3,"Disponi 7/8, 9/10 e 5/6 in ordine decrescente (devono essere tutte esatte per ottenere il punteggio): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Ogni frazione dista 1 parte da 1: 9/10 dista 1/10 da 1 (distanza minore), 7/8 dista 1/8 da 1 e 5/6 dista 1/6 da 1 (distanza maggiore). Più è vicina a 1, maggiore è la frazione, quindi 9/10 > 7/8 > 5/6. | Criteri di valutazione: Tutte devono essere esatte per ottenere il punteggio; classico quesito di senso numerico avanzato.","fill","Confronto di frazioni con denominatori diversi in base alla distanza da 1",null]],"MATH-P4-07-EQUIV":[[1,"Completa gli spazi vuoti con numeri adatti: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Moltiplica numeratore e denominatore per 2 per ottenere 10/18 e per 6 per ottenere 30/54; (b) 7 × 4 = 28, cioè 28/4. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Frazioni equivalenti per espansione; numero intero come frazione impropria",null],[1,"Riduci 36/48 ai minimi termini (forma più semplice): ______","3/4",[],"Il M.C.D. di 36 e 48 è 12; dividendo numeratore e denominatore per 12 si ottiene 3/4. | Criteri di valutazione: Non ridurre ai minimi termini (es. 6/8 o 9/12) vale 0 punti.","fill","Ridurre una frazione ai minimi termini (forma più semplice)",null],[2,"Disponi 0.28, 1.105 e 1 2/10 in ordine decrescente (devono essere tutti esatti per ottenere il punteggio): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Trasforma 1 2/10 nel decimale 1.2 (cioè 1.200). Confrontando la cifra dei decimi: 1.200 > 1.105 > 0.28. | Criteri di valutazione: Tutti devono essere esatti per ottenere il punteggio; un errore comune è pensare che 1.105 sia più grande perché ha più cifre decimali.","fill","Ordinamento di numeri misti e decimali; tutto o niente",null],[2,"Febbraio di quest'anno ha 28 giorni, di cui 1/4 sono festività pubbliche e scolastiche, mentre i restanti sono giorni di scuola. Quanti giorni di scuola ci sono a febbraio quest'anno? ______","21",[],"Numero di giorni festivi: 28 ÷ 4 = 7 giorni; giorni di scuola: 28 - 7 = 21 giorni (oppure i giorni di scuola sono 3/4: 28 ÷ 4 × 3 = 21 giorni). | Criteri di valutazione: Rispondere 7 giorni (non leggendo «giorni di scuola») vale 0 punti.","fill","Trovare la frazione complementare (giorni di scuola quando le festività sono 1/4)",null],[3,"La figura a destra è una griglia quadrata 3×3 (9 quadratini identici in totale), con 3 quadratini interi e 2 mezzi quadratini divisi lungo una diagonale colorati. Quale frazione dell'intera figura è colorata?","4/9",[],"2 mezzi quadratini si uniscono a formare 1 quadratino intero; area totale colorata = 3 + 1 = 4 quadratini, cioè 4/9 dell'intera figura. | Criteri di valutazione: Contare i mezzi quadratini come quadratini interi (rispondendo 5/9) vale 0 punti.","fill","Combinare mezzi quadratini diagonali su una griglia per trovare la frazione più semplice",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Se 4/7 = 8/14 = y/21, allora y = ______.","12",[],"Il denominatore aumenta da 7 a 21 (× 3), quindi moltiplica il numeratore 4 per 3 per ottenere y = 12. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare un numeratore incognito usando le frazioni equivalenti",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Esprimi il risultato nella forma più semplice)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Criteri di valutazione: Rispondere 20/16 o 1 4/16 (non ridotto ai minimi termini) comporta una penalità.","fill","Addizione di frazioni con lo stesso denominatore, conversione in numero misto e semplificazione",null],[1,"5 5/9 + 4 7/9 = ? (Esprimi il risultato nella forma più semplice)","10 1/3",[],"Numeri interi: 5 + 4 = 9; frazioni: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; totale = 9 + 1 1/3 = 10 1/3. | Criteri di valutazione: Rispondere 9 12/9 o 10 3/9 (non semplificato) comporta una penalità.","fill","Addizione di numeri misti con riporto e semplificazione",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Riscrivi 8 come 7 10/10; 7 - 2 = 5 e 10/10 - 3/10 = 7/10, ottenendo 5 7/10. | Criteri di valutazione: Errore comune: fare 8 - 2 = 6 senza prendere in prestito 1 e scrivere 6 3/10 (vale 0 punti).","fill","Sottrazione di un numero misto da un numero intero con prestito",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Esprimi il risultato nella forma più semplice)","3 4/7",[],"Parte frazionaria: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; aggiungendo il numero intero 3 si ottiene 3 4/7. | Criteri di valutazione: Lasciare 3 8/14 senza semplificare comporta una penalità.","fill","Addizione e sottrazione mista di frazioni con lo stesso denominatore con semplificazione",null],[2,"6 1/12 - 2 7/12 = ? (Esprimi il risultato nella forma più semplice)","3 1/2",[],"1/12 è minore di 7/12, quindi prendi in prestito 1 da 6 per riscrivere come 5 13/12; 5 - 2 = 3 e 13/12 - 7/12 = 6/12 = 1/2, ottenendo 3 1/2. | Criteri di valutazione: Scrivere 3 6/12 (non semplificato) comporta una penalità.","fill","Sottrazione di numeri misti con prestito e semplificazione",null],[1,"La sorella minore pesa 34 3/8 kg e la sorella maggiore pesa 41 3/8 kg. Qual è il loro peso totale in kg? (Esprimi il risultato nella forma più semplice)","75 3/4 kg",[],"Peso totale: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nRisposta: Il loro peso totale è 75 3/4 kg. | Criteri di valutazione: Non semplificare (75 6/8) fa perdere il punto della risposta.","word","Problema sull'addizione di numeri misti con lo stesso denominatore",null],[2,"Un nastro verde è lungo 5 3/10 m. Un nastro arancione è più corto di 3 7/10 m rispetto al nastro verde. Qual è la lunghezza totale dei due nastri in m? (Mostra i passaggi; esprimi il risultato nella forma più semplice)","6 9/10 m",[],"Lunghezza del nastro arancione: 5 3/10 - 3 7/10 = 1 6/10 (m)\nLunghezza totale: 5 3/10 + 1 6/10 = 6 9/10 (m)\nRisposta: La lunghezza totale dei due nastri è 6 9/10 m. | Criteri di valutazione: Errore comune: fermarsi dopo aver trovato il nastro arancione dimenticando di sommare il nastro verde!","word","Problema a due passaggi con numeri misti (prima sottrarre poi sommare); forma più semplice",null],[2,"Una squadra di ingegneri sta riparando una strada lunga 40 m. Hanno riparato 18 5/8 m al mattino e 19 7/8 m al pomeriggio. Quanti metri di strada restano ancora da riparare? (Esprimi il risultato nella forma più semplice)","1 1/2 m",[],"Lunghezza da riparare: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nRisposta: Restano ancora da riparare 1 1/2 m di strada. | Criteri di valutazione: Non semplificare (1 4/8) comporta una penalità.","word","Numero intero meno la somma di due numeri misti; semplificazione obbligatoria",null]],"MATH-P4-09-DEC1":[[1,"Ogni griglia quadrata grande rappresenta 1.\n(a) Esprimi la parte colorata come numero decimale: ______; (b) Scrivi questo numero decimale in parole: ______.","(a) 2.06; (b) due punto zero sei",[],"2 quadrati interi rappresentano 2, e 6 quadratini su 100 rappresentano 0.06, dando 2.06, che si legge «due punto zero sei». | Criteri di valutazione: Scrivere 2.6 vale 0 punti; le cifre dopo il punto decimale devono essere lette una per una.","fill","Rappresentazione su griglia da cento di un numero con 2 cifre decimali e zero segnaposto",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"Nel numero «364.287»: (a) la cifra «8» si trova al posto dei ______; (b) la cifra «2» vale ______.","(a) centesimi; (b) 0.2 (o 2/10)",[],"Le posizioni dopo il punto decimale sono decimi, centesimi e millesimi. «8» è al posto dei centesimi; «2» è al posto dei decimi e vale 0.2. | Criteri di valutazione: 1 punto per ogni spazio vuoto; scrivere «centinaia» in (a) vale 0 punti.","fill","Valore posizionale dei decimali e valore di una cifra",null],[1,"Esprimi le seguenti frazioni come numeri decimali: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Il denominatore 100 occupa 2 cifre decimali (5/100 = 0.05); il denominatore 1000 occupa 3 cifre decimali (24/1000 = 0.024). | Criteri di valutazione: 1 punto per ogni spazio vuoto; scrivere 7.5 in (b) o 3.24 in (c) vale 0 punti.","fill","Conversione di frazioni decimali in numeri decimali con zeri segnaposto",null],[2,"Converti le unità usando numeri decimali o interi: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, quindi 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, quindi 7.005 km. | Criteri di valutazione: 1 punto per ogni spazio vuoto; trappole comuni: scrivere 6007 o 670 in (b), oppure 7.05 in (c).","fill","Conversione di unità composte in un'unica unità decimale con zeri",null],[1,"Usa le carte dei numeri «5, 0, 3» e la carta del punto decimale «.» una volta ciascuna per formare il più piccolo numero possibile con 2 cifre decimali: ______","0.35",[],"Metti 0 al posto delle unità per ridurre al minimo la parte intera, metti la cifra minore 3 al posto dei decimi e 5 al posto dei centesimi, ottenendo 0.35. | Criteri di valutazione: Scrivere 3.05 vale 0 punti (lo 0 può stare al posto delle unità di un numero decimale!).","fill","Formare il più piccolo numero con 2 cifre decimali dalle carte con le cifre",null],[1,"Arrotonda i seguenti numeri: (a) Arrotonda 96 alla decina più vicina: ______; (b) Arrotonda 581 al centinaio più vicino: ______.","(a) 100; (b) 600",[],"(a) La cifra delle unità 6 ≥ 5 arrotonda per eccesso, quindi 90 + 10 = 100; (b) La cifra delle decine 8 ≥ 5 arrotonda per eccesso a 600. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Arrotondamento alla decina più vicina e al centinaio più vicino",null],[2,"Quale dei seguenti numeri dà 35000 quando viene arrotondato al «centinaio più vicino»?","34991",["35711","34063","35528"],"Osserva la cifra delle decine quando arrotondi al centinaio più vicino: 35711 → 35700; 34063 → 34100; 35528 → 35500; per 34991, la cifra delle decine 9 arrotonda per eccesso, facendo riporto sulla cifra delle centinaia (9 + 1 = 10) fino alle migliaia per dare 35000! | Criteri di valutazione: Assegnare il punteggio per la scelta 34991.","mc","Trappola dell'arrotondamento con riporti consecutivi (34991 → 35000)",null],[3,"Il registro di un negozio indica che sono stati venduti circa 60 pezzi di un articolo (arrotondato alla decina più vicina). Qual è la differenza tra le vendite effettive «massime» e «minime» possibili?","9 pezzi",["5 pezzi","10 pezzi","11 pezzi"],"I numeri interi che si arrotondano a 60 alla decina più vicina vanno da 55 a 64. La differenza tra il più grande (64) e il più piccolo (55) è 64 - 55 = 9 pezzi. | Criteri di valutazione: Assegnare il punteggio per la scelta 9 pezzi; molti studenti includono erroneamente 65 e rispondono 10 pezzi.","mc","Trovare il limite superiore e inferiore da un numero arrotondato alla decina più vicina",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Considera 8 come 8.00 e allinea i punti decimali: 8.00 + 7.65 = 15.65. | Criteri di valutazione: Disallineare 8 con il posto dei centesimi (scrivendo 7.73) vale 0 punti.","fill","Addizione tra un numero intero e un decimale (allineamento dei punti decimali)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; elimina lo 0 finale superfluo per scrivere 14.2. | Criteri di valutazione: La correzione richiede di eliminare gli zeri finali superflui nei decimali (a meno che non sia richiesto un numero specifico di cifre decimali).","fill","Addizione di numeri con 2 cifre decimali ed eliminazione dello zero finale",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Criteri di valutazione: Errore comune: riportare direttamente .78 e rispondere 8.78 (vale 0 punti).","fill","Sottrazione di un numero con 2 cifre decimali da un numero intero con prestito",null],[2,"Nel numero «15.56», qual è la differenza tra i valori rappresentati dai due «5»? ______","4.5",[],"Il «5» al posto delle unità vale 5, mentre il «5» al posto dei decimi vale 0.5; la loro differenza è 5 - 0.5 = 4.5. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Differenza tra i valori della stessa cifra in diverse posizioni decimali",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Somma prima di sottrarre per evitare numeri negativi: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Riordino dei termini di addizione/sottrazione decimale per evitare numeri negativi",null],[3,"Se 20.54 - 15.7 + ▲ = 24.1, allora ▲ = ______.","19.26",[],"Calcola prima la parte nota a sinistra: 20.54 - 15.7 = 4.84; quindi 4.84 + ▲ = 24.1, perciò ▲ = 24.1 - 4.84 = 19.26. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Calcolo inverso per trovare un'incognita in operazioni decimali miste",null],[2,"Il signor Chan ha percorso in bicicletta 2400 m dalla Città A alla Città B, e poi ha percorso 2 km 850 m fino alla Città C. Ha percorso in bicicletta ______ km in totale (scrivi la risposta come numero decimale).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Criteri di valutazione: Scrivi la risposta come numero decimale in km (elimina eventuali zeri finali).","fill","Conversione di unità decimali e addizione (m e km)",null]],"MATH-P4-12-AREA1":[[1,"L'area di una banconota di Hong Kong da $20 è circa 98 ______.","centimetri quadrati",["centimetri","metri","metri quadrati"],"L'area si misura in unità «quadrate»; una banconota misura circa 14 cm × 7 cm ≈ 98 centimetri quadrati. | Criteri di valutazione: Assegnare il punteggio per la scelta centimetri quadrati.","mc","Distinguere le unità di lunghezza dalle unità di area",null],[1,"Una tavola di legno quadrata ha il lato lungo 8 m. Qual è la sua area in m²?","64 m²",["16 m²","32 m²","80 m²"],"Area del quadrato = lato × lato = 8 × 8 = 64 m² (32 m è il perimetro, non l'area). | Criteri di valutazione: Assegnare il punteggio per la scelta 64 m².","mc","Confondere area e perimetro di un quadrato (8×8 vs 8×4)",null],[1,"Un cartoncino rettangolare ha un'area di 96 cm² e una larghezza di 8 cm. La sua lunghezza è ______ cm.","12",[],"Lunghezza = Area ÷ Larghezza = 96 ÷ 8 = 12 cm. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare la lunghezza di un rettangolo da area e larghezza",null],[1,"Un prato rettangolare è lungo 36 m e la sua larghezza è la metà della lunghezza. Qual è l'area di questo prato in m²?","648 m²",[],"Larghezza = 36 ÷ 2 = 18 (m)\nArea del prato: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nRisposta: L'area di questo prato è 648 m². | Criteri di valutazione: Sono richiesti l'espressione in riga, le unità di misura e la frase conclusiva.","word","La larghezza è la metà della lunghezza, poi calcolare l'area",null],[1,"Osserva la figura colorata sulla carta quadrettata (ogni quadratino ha il lato di 1 cm e un'area di 1 cm²): ci sono 11 quadratini interi e 4 triangoli grandi metà quadratino. L'area della parte colorata è ______ cm².","13",[],"4 mezzi quadratini formano 2 quadratini interi; area totale = 11 + 2 = 13 cm². | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Conteggio dei quadratini su carta quadrettata (2 mezzi quadratini = 1 quadratino intero)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Un insegnante taglia un grande foglio da disegno in 4 parti uguali, e ciascuna parte è un quadrato con il lato di 9 cm. Qual era l'area originale del grande foglio da disegno in cm²?","324 cm²",[],"Area originale del foglio da disegno: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nRisposta: L'area originale del grande foglio da disegno era 324 cm². | Criteri di valutazione: Errore comune: calcolare 9 × 4 = 36 (trovando erroneamente il perimetro).","word","Trovare l'area originale di un foglio tagliato in 4 quadrati uguali",null],[2,"Un tappetino rettangolare è lungo 4 m e largo 200 cm. L'area di questo tappetino è ______ m².","8",[],"Prima uniforma le unità in metri: 200 cm = 2 m; Area = 4 × 2 = 8 m². | Criteri di valutazione: Calcolare direttamente 4 × 200 = 800 vale 0 punti!","fill","Unità di lunghezza miste nel calcolo dell'area (convertire prima i cm in m)",null],[2,"Un filo lungo 1 m viene piegato per formare esattamente un quadrato. L'area di questo quadrato è ______ cm².","625",[],"1 m = 100 cm; lunghezza del lato del quadrato = 100 ÷ 4 = 25 cm; Area = 25 × 25 = 625 cm². | Criteri di valutazione: Assegnare il punteggio per la risposta corretta; doppia trappola (convertire in 100 cm, dividere per 4 per il lato, poi elevare al quadrato).","fill","Filo di 1 m piegato a quadrato: conversione di unità + dal perimetro all'area",null],[2,"Un prato rettangolare ha un perimetro di 256 m e una larghezza di 58 m. Qual è l'area di questo prato in m²? (Mostra espressione in riga, passaggi, risposta e frase conclusiva)","4060 m²",[],"Lunghezza del rettangolo = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nArea del prato: 70 × 58 = 4060 (m²)\nRisposta: L'area di questo prato è 4060 m². | Criteri di valutazione: Trovare la lunghezza (2 punti), trovare l'area (2 punti), unità di misura e frase conclusiva (2 punti).","word","Trovare l'area dal perimetro (classico quesito d'esame)",null],[2,"Da un foglio rettangolare per lavoretti che misura 18 cm di lunghezza e 11 cm di larghezza, viene ritagliato il «più grande» quadrato possibile. L'area della parte rimanente è ______ cm².","77",[],"Il lato del quadrato più grande è uguale alla larghezza del rettangolo (11 cm). La parte rimanente è lunga 11 cm e larga 18 - 11 = 7 cm, quindi la sua area = 11 × 7 = 77 cm² (oppure 18×11 - 11×11 = 77). | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Ritagliare il quadrato più grande da un rettangolo e trovare l'area rimanente",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Ripasso delle conversioni di unità di capacità e lunghezza",null],[1,"Il volo HX101 parte da Hong Kong alle `10:20` e il volo HX102 parte alle `16:55`. La differenza tra gli orari di partenza dei due voli è ______ ore ______ minuti.","6, 35",[],"16:55 meno 10:20 = 6 ore e 35 minuti. | Criteri di valutazione: Entrambi gli spazi devono essere corretti per ottenere il punteggio.","fill","Calcolo dell'intervallo di tempo tra le partenze dei voli",null],[2,"La vacanza scolastica di Natale e Capodanno inizia il 23 dicembre e termina il 3 gennaio dell'anno successivo (entrambi i giorni inclusi). Quanti giorni dura l'intera vacanza? ______","12",[],"Dicembre ha 31 giorni: giorni a dicembre = 31 - 23 + 1 = 9 giorni; giorni a gennaio = 3 giorni; totale = 9 + 3 = 12 giorni. | Criteri di valutazione: Dimenticare di aggiungere 1 (calcolando 31 - 23 = 8) o dimenticare che dicembre ha 31 giorni vale 0 punti.","fill","Conteggio inclusivo dei giorni tra due anni (dicembre ha 31 giorni)",null]],"MATH-P4-11-PERIM":[[1,"Trova il perimetro delle seguenti figure:\n(a) Un quadrato con il lato lungo 7 cm ha un perimetro di ______ cm;\n(b) Un rettangolo lungo 23 m e largo 11 m ha un perimetro di ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Criteri di valutazione: 1 punto per ogni spazio vuoto; un errore comune in (b) è dimenticare di moltiplicare per 2 e scrivere 34 m.","fill","Perimetro di quadrato e rettangolo",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Un'aiuola rettangolare ha un perimetro di 72 m e una lunghezza di 22 m. Qual è la sua larghezza in m?","14 m",["28 m","36 m","50 m"],"Lunghezza + Larghezza = 72 ÷ 2 = 36 m; Larghezza = 36 - 22 = 14 m. | Criteri di valutazione: Assegnare il punteggio per la scelta 14 m; il distrattore 50 m = 72 - 22 (dimenticando di dividere per 2).","mc","Trovare la larghezza di un rettangolo da perimetro e lunghezza",null],[2,"Trova il perimetro della figura a scalini a destra (tutti gli angoli sono angoli retti). Il perimetro di questa figura è ______ cm.","84",[],"Usando il metodo della traslazione, sposta verso l'alto i gradini orizzontali in alto a destra e verso destra i gradini verticali per formare un rettangolo completo di 24 cm per 18 cm! Perimetro = (24 + 18) × 2 = 84 cm. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta; gli studenti spesso si arrendono perché non sono indicate tutte le lunghezze dei singoli gradini.","fill","Metodo della traslazione per il perimetro a scalini",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Dal centro del bordo superiore di un foglio rettangolare lungo 20 cm e largo 14 cm viene ritagliata una tacca rettangolare larga 6 cm e profonda 5 cm (formando una forma a U). Il perimetro della figura rimanente è ______ cm.","78",[],"Spostando verso l'alto il bordo inferiore della tacca (6 cm) si ripristina il bordo superiore originale, ma i due bordi verticali interni di 5 cm ciascuno non possono essere annullati e devono essere aggiunti! Perimetro = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Criteri di valutazione: Applicare ciecamente la scorciatoia della scalinata e rispondere 68 cm (dimenticando i due bordi interni da 5 cm) vale 0 punti!","fill","Perimetro della forma concava a U (occorre includere i due bordi verticali interni)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 quadrati identici, ciascuno con il lato lungo 6 cm, vengono affiancati in fila per formare un grande rettangolo. Il perimetro di questo grande rettangolo è ______ cm.","48",[],"Lunghezza del grande rettangolo = 6 × 3 = 18 cm, larghezza = 6 cm; Perimetro = (18 + 6) × 2 = 48 cm (non si può fare 24 × 3 = 72 cm perché 4 lati a contatto restano nascosti all'interno). | Criteri di valutazione: Sommare i perimetri dei 3 quadrati (72 cm) vale 0 punti.","fill","Variazione del perimetro affiancando quadrati (lati interni nascosti)",null]],"MATH-P4-13-AREA2":[[1,"La figura a destra è formata affiancando (senza sovrapporli) un rettangolo di 7 cm per 5 cm e un quadrato di lato 4 cm. L'area totale della figura è ______ cm².","51",[],"Area del rettangolo = 7 × 5 = 35 cm²; Area del quadrato = 4 × 4 = 16 cm²; Area totale = 35 + 16 = 51 cm². | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Metodo di scomposizione per l'area composta a L",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Due cartoncini rettangolari identici (ciascuno lungo 8 cm e largo 2 cm) si sovrappongono parzialmente ad angolo retto formando una croce. Qual è l'area totale coperta dall'intera figura in cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Somma delle aree dei due cartoncini = 8 × 2 × 2 = 32 cm²; la regione sovrapposta al centro è un quadrato di lato 2 cm (area = 2 × 2 = 4 cm²); area netta coperta = 32 - 4 = 28 cm². | Criteri di valutazione: Assegnare il punteggio per la scelta 28 cm²; il distrattore 32 cm² verifica se si dimentica di sottrarre l'area sovrapposta!","mc","Area di figure sovrapposte (occorre sottrarre il quadrato sovrapposto)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Una cornice portafoto rettangolare misura 14 cm di lunghezza e 10 cm di larghezza, con un'apertura rettangolare interna che misura 8 cm di lunghezza e 6 cm di larghezza per la foto. L'area del bordo in legno (parte colorata) è ______ cm².","92",[],"Area del rettangolo grande = 14 × 10 = 140 cm²; Area dell'apertura interna vuota = 8 × 6 = 48 cm²; Area colorata = 140 - 48 = 92 cm². | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Metodo della sottrazione (esterno meno interno) per l'area di una cornice cava",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Secondo la classificazione inclusiva dei quadrilateri, quale dei seguenti quadrilateri è un «tipo di rettangolo»?","Quadrato",["Rombo","Trapezio","Parallelogramma generico"],"Un quadrato ha quattro angoli retti e lati opposti uguali e paralleli, soddisfacendo pienamente la definizione di rettangolo. Pertanto, un quadrato è un tipo di rettangolo (oltre che un rombo e un parallelogramma). | Criteri di valutazione: Assegnare il punteggio per la scelta Quadrato.","mc","Gerarchia inclusiva dei quadrilateri: un quadrato è un tipo di rettangolo",null],[1,"Quali delle seguenti sono proprietà «comuni» di un parallelogramma generico e di un rombo?\nI. Due coppie di lati opposti hanno uguale lunghezza  II. Due coppie di lati opposti sono parallele  III. Tutti e quattro i lati hanno uguale lunghezza","Solo I e II",["Solo I e III","Solo II e III","I, II e III"],"Entrambi hanno due coppie di lati opposti paralleli e di uguale lunghezza (I e II); tuttavia, solo un rombo ha necessariamente tutti e quattro i lati uguali (III non si applica a un parallelogramma generico). | Criteri di valutazione: Assegnare il punteggio per la scelta «Solo I e II».","mc","Proprietà comuni di parallelogramma e rombo (scelta multipla I/II/III)",null],[1,"Tsz Lok ha 3 bastoncini di bambù lunghi 5 cm, 5 cm e 8 cm. Per formare un parallelogramma, gli serve un altro bastoncino di bambù lungo ______ cm.","8",[],"I lati opposti di un parallelogramma hanno uguale lunghezza. Ha già due bastoncini da 5 cm e uno da 8 cm, quindi gli serve un altro bastoncino da 8 cm. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare il bastoncino mancante per formare un parallelogramma",null],[1,"Su una carta quadrettata 5×5, unendo in ordine i quattro vertici (2, 4), (4, 2), (2, 0) e (0, 2) si forma un quadrato. Se invece i vertici sinistro e destro vengono spostati verso l'interno in (3, 2) e (1, 2), la figura risultante ha quattro lati uguali e nessun angolo retto. È un ______.","rombo",[],"Le diagonali si bisecano ad angolo retto ma hanno lunghezza disuguale (4 unità in verticale, 2 unità in orizzontale). Tutti e quattro i lati obliqui sono uguali senza angoli retti, quindi deve essere un rombo. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Disegnare un rombo su geopiano/carta quadrettata (4 lati uguali, nessun angolo retto)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin ha due bastoncini di legno lunghi 5 cm e 8 cm. Quale dei seguenti bastoncini deve aggiungere per poter formare un triangolo?","8 cm",["3 cm","13 cm","15 cm"],"Il terzo lato deve essere maggiore della differenza dei due lati (8 - 5 = 3 cm) e minore della loro somma (8 + 5 = 13 cm), cioè compreso tra 4 cm e 12 cm, quindi 8 cm è corretto. | Criteri di valutazione: Assegnare il punteggio per la scelta 8 cm; 3 cm (3+5=8) e 13 cm (5+8=13) si trovano sul limite e non possono formare un triangolo.","mc","Disuguaglianza triangolare: intervallo di lunghezze valide del terzo lato",null]],"MATH-P4-16-DISSECT":[[2,"Unendo due «triangoli rettangoli isosceli» identici lungo i lati uguali, quale delle seguenti figure «NON PUÒ» essere formata?","Trapezio",["Quadrato","Parallelogramma","Triangolo rettangolo isoscele più grande"],"Unendoli lungo le ipotenuse si ottiene un quadrato; unendoli lungo i cateti si ottiene un triangolo rettangolo isoscele più grande oppure un parallelogramma; nessuna disposizione può formare un trapezio con una sola coppia di lati paralleli. | Criteri di valutazione: Assegnare il punteggio per la scelta Trapezio.","mc","Unire due triangoli rettangoli isosceli identici (non può formare un trapezio)",null],[1,"Quando due rombi identici (che non sono quadrati) vengono uniti lungo un lato, formeranno sicuramente un ______.","Parallelogramma",["Quadrato","Rettangolo","Trapezio"],"Un rombo ha i lati opposti paralleli e quattro lati uguali; affiancando due rombi identici i bordi superiore/inferiore restano paralleli e i bordi sinistro/destro restano paralleli, formando un parallelogramma. | Criteri di valutazione: Assegnare il punteggio per la scelta Parallelogramma.","mc","Unire due rombi identici",null],[1,"(a) 4 triangoli equilateri identici possono essere assemblati per formare una ______; (b) 2 triangoli e 3 rettangoli possono essere assemblati per formare un ______.","(a) piramide triangolare; (b) prisma triangolare",[],"(a) 1 base triangolare + 3 facce laterali triangolari = piramide triangolare; (b) 2 basi triangolari + 3 facce laterali rettangolari = prisma triangolare. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Identificare solidi 3D dalle loro facce 2D componenti",null],[3,"La figura a destra è formata da 4 piccoli triangoli equilateri identici che compongono un grande triangolo equilatero (1 in alto, 3 nella fila inferiore: dritto a sinistra, capovolto al centro, dritto a destra). Quanti «rombi» si possono contare in questa figura in totale?","3",[],"Il triangolo equilatero capovolto al centro può accoppiarsi separatamente con il «triangolo in alto», il «triangolo in basso a sinistra» e il «triangolo in basso a destra», formando 3 rombi con orientamenti diversi! | Criteri di valutazione: Tralasciare i rombi inclinati e rispondere 1 o 2 vale 0 punti.","fill","Contare tutti i rombi in una figura triangolare composta senza omissioni",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Quale delle seguenti figure piane «NON» è una figura a simmetria assiale (cioè ha 0 assi di simmetria)?","Parallelogramma generico (né rettangolo né rombo)",["Rettangolo","Rombo","Trapezio isoscele"],"Un rettangolo ha 2 assi di simmetria, un rombo ne ha 2 e un trapezio isoscele ne ha 1. Un parallelogramma generico non può essere piegato lungo nessuna retta in modo che le due metà coincidano perfettamente, quindi ha 0 assi di simmetria! | Criteri di valutazione: Assegnare il punteggio per la scelta Parallelogramma generico; la trappola #1 più frequente sulla simmetria negli esami!","mc","Il parallelogramma generico ha 0 assi di simmetria",null],[1,"Scrivi il numero di assi di simmetria di ciascuna figura piana: (a) Un quadrato ha ______; (b) Un triangolo equilatero ha ______; (c) Un rettangolo (non quadrato) ha ______.","(a) 4; (b) 3; (c) 2",[],"Un quadrato ne ha 4 (2 mediane e 2 diagonali); un triangolo equilatero ne ha 3; un rettangolo ne ha solo 2 (piegando lungo una diagonale le due metà non coincidono!). | Criteri di valutazione: 1 punto per ogni spazio vuoto; (c) viene spesso risposto erroneamente 4.","fill","Numero di assi di simmetria dei poligoni comuni",null],[1,"Quali delle seguenti lettere sono figure a simmetria assiale? (Tutte devono essere corrette per ottenere il punteggio) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M e T hanno ciascuna 1 asse di simmetria verticale; H ha 2 assi di simmetria; F, N e S non hanno assi di simmetria (nota: N e S hanno solo simmetria rotazionale, non simmetria assiale). | Criteri di valutazione: Tutte devono essere corrette per ottenere il punteggio; gli studenti spesso confondono la simmetria rotazionale (N, S) con la simmetria assiale.","fill","Identificare lettere a simmetria assiale; tutto o niente",null]],"MATH-P4-14-COMPASS8":[[1,"Se Sze Ki sta attualmente guardando verso «Sud-est (SE)», quale direzione si trova dietro di lei?","Nord-ovest (NO)",["Sud-ovest (SO)","Nord-est (NE)","Ovest (O)"],"L'Est è opposto all'Ovest e il Sud è opposto al Nord, quindi la direzione opposta a Sud-est (SE) è Nord-ovest (NO). | Criteri di valutazione: Assegnare il punteggio per la scelta Nord-ovest (NO).","mc","Direzioni opposte tra gli 8 punti cardinali",null],[1,"Tsz Lok sta guardando verso Nord-est (NE). (a) Dopo aver girato a destra di un angolo retto, guarderà verso ______; (b) Se invece gira a sinistra di due angoli retti, guarderà verso ______.","(a) Sud-est (SE); (b) Sud-ovest (SO)",[],"8 punti cardinali in senso orario: N → NE → E → SE → S → SO → O → NO. Ogni angolo retto (90°) sposta di 2 passi: girando di 90° a destra da NE si arriva a SE; girando di 180° si arriva nella direzione opposta SO. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Rotazioni di angoli retti (90°/180° in senso orario/antiorario) sulla bussola a 8 direzioni",null],[1,"Fai riferimento alla mappa del Parco degli Animali (il Nord è in alto; griglia 3×3: riga superiore «Scuola, Padiglione degli Squali, Teatro» | riga centrale «Padiglione dei Panda, Capolinea Autobus, Servizi Igienici» | riga inferiore «Chiosco, Padiglione dei Pinguini, Ufficio Postale»):\n(a) L'Ufficio Postale si trova a ______ del Capolinea Autobus;\n(b) La Scuola si trova a ______ del Capolinea Autobus;\n(c) Il ______ si trova a Sud-ovest (SO) del Capolinea Autobus.","(a) Sud-est (SE); (b) Nord-ovest (NO); (c) Chiosco",[],"Prendendo il Capolinea Autobus come centro di riferimento: l'Ufficio Postale (in basso a destra) è a SE; la Scuola (in alto a sinistra) è a NO; il Chiosco (in basso a sinistra) è a SO. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Posizione relativa su una mappa a griglia con bussola a 8 direzioni",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Scuola","Padiglione degli Squali","Teatro"],["Padiglione dei Panda","Capolinea Autobus","Servizi Igienici"],["Chiosco","Padiglione dei Pinguini","Ufficio Postale"]]}],[2,"Nella mappa a griglia 3×3 del parco giochi (il Nord è in alto: riga superiore «Chiosco, Aiuola, Serra» | riga centrale «Punto A, Punto B, Punto C» | riga inferiore «Ingresso, Punto D, Salone»), Summer si trova a «Sud-est (SE) del Chiosco» e anche a «Sud-ovest (SO) della Serra». In quale punto si trova Summer? ______","Punto B",[],"La diagonale SE dal Chiosco (in alto a sinistra) passa per «Punto B, Salone»; la diagonale SO dalla Serra (in alto a destra) passa per «Punto B, Ingresso»; la loro intersezione è il «Punto B». | Criteri di valutazione: Assegnare il punteggio per la risposta corretta.","fill","Trovare un punto di intersezione da due indizi di direzione cardinale",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Chiosco","Aiuola","Serra"],["Punto A","Punto B","Punto C"],["Ingresso","Punto D","Salone"]]}],[2,"Osserva la piantina del centro commerciale (Nota: la freccia del Nord N punta «a 45° in alto a sinistra»! Griglia 3×3: riga superiore «Gioielleria, Ristorante, Boutique» | riga centrale «Punto Info, Atrio, Abbigliamento» | riga inferiore «Libreria, Servizi Igienici, Caffetteria»):\n(a) La Gioielleria si trova a ______ dell'Atrio;\n(b) Il Ristorante si trova a ______ dell'Atrio;\n(c) Abbigliamento si trova a ______ dell'Atrio.","(a) Nord (N); (b) Nord-est (NE); (c) Sud-est (SE)",[],"Poiché N punta in alto a sinistra: alto-sinistra = N, alto = NE, alto-destra = E, destra = SE, basso-destra = S, basso = SO, basso-sinistra = O, sinistra = NO. Pertanto, la Gioielleria (in alto a sinistra) è a N, il Ristorante (in alto) è a NE e Abbigliamento (a destra) è a SE. | Criteri di valutazione: 1 punto per ogni spazio vuoto; classica trappola della freccia Nord inclinata!","fill","Riorientamento delle 8 direzioni cardinali con freccia Nord inclinata (45° in alto a sinistra)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Gioielleria","Ristorante","Boutique"],["Punto Info","Atrio","Abbigliamento"],["Libreria","Servizi Igienici","Caffetteria"]]}],[2,"In una mappa 3×3 del quartiere (il Nord è in alto: riga superiore «Ufficio Postale, Parco, Scuola» | riga centrale «Libreria, Piazza, Mercato» | riga inferiore «Clinica, Stazione, Banca»):\n(a) La Libreria si trova a Sud-ovest (SO) di ______;\n(b) La Clinica si trova a Sud (S) di ______.","(a) Parco; (b) Libreria (o Ufficio Postale)",[],"(a) «La Libreria è a SO di X» significa che X è a NE della Libreria — a NE della Libreria (centro-sinistra) c'è il Parco (alto-centro)!\n(b) La Clinica (basso-sinistra) si trova a Sud della Libreria (centro-sinistra) e dell'Ufficio Postale (alto-sinistra). | Criteri di valutazione: 1 punto per ogni spazio vuoto; un errore comune in (a) è guardare a SO partendo dalla Libreria (direzione invertita)!","fill","Formulazione invertita della bussola: «A è a SO di ___»",null],[1,"L'autobus 45A parte dal Capolinea Autobus (0, 2), prima viaggia verso Nord-est (NE) fino al Parco (1, 1), poi verso Est (E) fino al Centro Commerciale (2, 1) e infine verso Nord (N) fino alla Piscina (2, 0). Nel suo «viaggio di ritorno» lungo lo stesso percorso dalla Piscina al Capolinea Autobus, viaggia prima verso ______, poi verso ______ e infine verso ______.","Sud (S), Ovest (O), Sud-ovest (SO)",[],"Ogni tratto del viaggio di ritorno ha la direzione esattamente opposta: N → S, E → O, NE → SO. | Criteri di valutazione: Tutte e tre le direzioni devono essere corrette per ottenere il punteggio.","fill","Direzioni di ritorno su percorso autobus a più tratti",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Capolinea Autobus","pos":[0,2]},{"name":"Parco","pos":[1,1]},{"name":"Centro Commerciale","pos":[2,1]},{"name":"Piscina","pos":[2,0]}]}],[3,"Su una mappa non c'è la freccia del Nord, ma il Punto A è direttamente sopra il Punto B e sappiamo che «il Punto A si trova a Sud-est (SE) del Punto B». Se il Punto C è direttamente a destra del Punto B, allora il Punto C si trova a ______ del Punto B.","Sud-ovest (SO)",[],"Se direttamente verso l'alto corrisponde a SE, allora girare di 90° in senso orario (direttamente a destra) corrisponde a 90° in senso orario da SE: SE → S → SO! Quindi il Punto C si trova a Sud-ovest (SO) del Punto B. | Criteri di valutazione: Assegnare il punteggio per la risposta corretta; ragionamento di rotazione spaziale avanzato.","fill","Dedurre la direzione di un terzo punto senza la freccia del Nord",null]],"MATH-P4-18-BAR2":[[1,"Osserva il grafico a barre orizzontali «Snack venduti oggi al chiosco» (ogni divisione rappresenta 10 porzioni): Panino 30, Salsiccia 20, Alette 60, Siu Mai 70, Polpette di pesce 100.\n(a) Il numero di Alette vendute è ______ volte quello dei Panini;\n(b) I Siu Mai rappresentano ______ di tutti gli snack venduti (esprimi nella forma più semplice).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 volte; (b) Totale = 30 + 20 + 60 + 70 + 100 = 280 porzioni; Siu Mai = 70/280 = 1/4. | Criteri di valutazione: Non semplificare (b) (scrivendo 70/280) comporta una penalità.","fill","Lettura di un grafico a barre orizzontali + semplificazione di frazione",{"kind":"bar_chart","orientation":"horizontal","title":"Snack venduti oggi al chiosco","unitPerGrid":10,"items":[{"label":"Panino","value":30},{"label":"Salsiccia","value":20},{"label":"Alette","value":60},{"label":"Siu Mai","value":70},{"label":"Polpette di pesce","value":100}]}],[1,"Fai riferimento al grafico a barre «Materie preferite dagli studenti» (1 divisione rappresenta 50 studenti): Cinese 100, Inglese 50, Matematica 150, Studi Generali 150, Informatica 250.\n(a) Quanti studenti hanno votato in totale? ______;\n(b) Il numero di studenti a cui piace Informatica è ______ volte quello di Inglese.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 studenti; (b) 250 ÷ 50 = 5 volte. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Grafico a barre su grande scala (1 divisione = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Materie preferite dagli studenti","unitPerGrid":50,"items":[{"label":"Cinese","value":100},{"label":"Inglese","value":50},{"label":"Matematica","value":150},{"label":"Studi Generali","value":150},{"label":"Informatica","value":250}]}],[2,"Una scuola registra il numero di studenti iscritti alle attività extrascolastiche: Danza latino-americana 118, Banda sinfonica 104, Tennistavolo 135, Calcio 109. Se tutti i dati vengono «arrotondati alla decina più vicina» prima di disegnare un grafico a barre in cui 1 divisione rappresenta 10 studenti:\n(a) Tennistavolo deve essere disegnato con ______ divisioni; (b) Banda sinfonica deve essere disegnata con ______ divisioni.","(a) 14; (b) 10",[],"135 si arrotonda a 140 (140 ÷ 10 = 14 divisioni); 104 si arrotonda a 100 (100 ÷ 10 = 10 divisioni). | Criteri di valutazione: 1 punto per ogni spazio vuoto; 135 ha cifra delle unità 5 e deve essere arrotondato per eccesso a 140!","fill","Arrotondamento dei dati alla decina più vicina prima di tracciare un grafico a barre",null],[2,"Un negozio di abbigliamento arrotonda le vendite delle diverse maglie «alla decina più vicina» per realizzare un grafico a barre, che mostra circa 60 maglie da donna vendute. Quale delle seguenti potrebbe essere la vendita «effettiva» di maglie da donna?","64 capi",["54 capi","65 capi","49 capi"],"I numeri che si arrotondano a 60 alla decina più vicina vanno da 55 a 64: 54 → 50, 65 → 70, 49 → 50; solo 64 capi si arrotonda a 60. | Criteri di valutazione: Assegnare il punteggio per la scelta 64 capi.","mc","Dedurre i possibili valori effettivi da una lettura arrotondata del grafico a barre (60)",null],[1,"Bevande vendute da un distributore automatico nell'ultima ora: Succo di mela 5 cartoni, Succo d'arancia 6 cartoni, Tè al crisantemo 3 cartoni, Succo d'uva 4 cartoni, Tè verde 2 cartoni.\n(a) Quanti cartoni di «succo» sono stati venduti nell'ultima ora? ______;\n(b) I succhi hanno rappresentato ______ di tutte le bevande vendute (esprimi nella forma più semplice).","(a) 15; (b) 3/4",[],"(a) I succhi includono Succo di mela, Succo d'arancia e Succo d'uva: 5 + 6 + 4 = 15 cartoni (escludendo i tè); (b) Bevande totali = 20 cartoni, quindi 15/20 = 3/4. | Criteri di valutazione: Includere il Tè al crisantemo o il Tè verde tra i succhi è errato; non semplificare (b) comporta una penalità.","fill","Filtrare le categorie prima di sommare (contare solo i succhi, escludere i tè)",{"kind":"bar_chart","orientation":"vertical","title":"Bevande vendute dal distributore automatico (ultima ora)","unitPerGrid":1,"items":[{"label":"Succo di mela","value":5},{"label":"Succo d'arancia","value":6},{"label":"Tè al crisantemo","value":3},{"label":"Succo d'uva","value":4},{"label":"Tè verde","value":2}]}],[1,"Osserva il grafico a barre «Risparmi mensili di quattro studenti» (1 divisione rappresenta $20): Alex $120, Chloe $160, Ryan $90 (4.5 divisioni), Sonia $140.\n(a) Alex e Chloe hanno risparmiato $______ in tutto;\n(b) Ryan ha risparmiato $______ in meno rispetto a Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Criteri di valutazione: 1 punto per ogni spazio vuoto.","fill","Grafico a barre con 1 divisione = $20 e lettura di mezza divisione ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Risparmi mensili di quattro studenti","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Continuando dai dati del grafico a barre del negozio di abbigliamento: le vendite effettive sono state 68 maglie da uomo e 54 maglie da donna. Ogni scatola di cartone può contenere al massimo 8 capi. Per imballare tutte le maglie da uomo per la consegna, servono almeno ______ scatole di cartone.","9",[],"Imballa solo le maglie da uomo (54 maglie da donna è un'informazione superflua): 68 ÷ 8 = 8 (scatole) … 4 (capi). I 4 capi rimanenti richiedono 1 altra scatola, quindi servono almeno 8 + 1 = 9 scatole. | Criteri di valutazione: Aggiungere le maglie da donna o dimenticare di arrotondare per eccesso (rispondendo 8) vale 0 punti.","fill","Dati da grafico a barre con informazione superflua + logica del resto con arrotondamento per eccesso",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "it") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
