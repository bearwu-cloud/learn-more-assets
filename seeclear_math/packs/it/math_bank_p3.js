(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['dak', 'mila', 'centinaia', 'da', 'u'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'gomma') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">In alto A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">In basso C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Nord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Persone') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Osserva le palline sull\'abaco e scrivi in cifre il numero di 5 cifre rappresentato:',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Conta da sinistra a destra le palline su decine di migliaia, migliaia, centinaia, decine e unità (metti 0 se l\'asta è vuota), ottenendo ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'trentamilaquattrocentocinque', 'tremilaquattrocentocinque', 'trentamilaquattrocentocinquanta', 'trentaquattromilacinque'],
        ['50 082', 'cinquantamilaottantadue', 'cinquemilaottantadue', 'cinquantamilaottocentodue', 'cinquantottomiladue'],
        ['74 006', 'settantaquattromilasei', 'settemilaquattrocentosei', 'settantamilaquattrocentosei', 'settantaquattromilasessanta'],
        ['80 310', 'ottantamilatrecentodieci', 'ottomilatrecentodieci', 'ottantamilatrecentouno', 'ottantatremiladieci']
      ]);
      return H.mkQ(1, 'Leggere il numero di 5 cifre « ' + pack[0] + ' » in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Gli zeri segnaposto non si pronunciano singolarmente, quindi si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['quarantamilasessanta', '40 060', '40 600', '4 060', '40 006'],
        ['sessantacinquemilatre', '65 003', '65 030', '60 503', '6 503'],
        ['novantamilaottocentouno', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » in cifre:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Allineando le cinque posizioni (decine di migliaia, migliaia, centinaia, decine, unità) e mettendo 0 nei posti vuoti, si ottiene ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + d1 + ' » in quale valore posizionale si trova?',
        'Decine di migliaia', ['Migliaia', 'Centinaia', 'centinaia di migliaia'],
        'La 5ª cifra da destra è quella delle decine di migliaia, quindi ' + d1 + ' è alle decine di migliaia.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + a + ' »?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' è alle decine di migliaia e rappresenta ' + a + ' decine di migliaia, cioè ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Calcola: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Alle migliaia e alle decine non ci sono cifre, quindi si mette 0 e si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 corrisponde a quanti « ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 monete' : '10 numeri', isHun ? ['10 numeri', '1 000', '10 000'] : ['100 monete', '1 000', '1 moneta'],
        isHun ? '100 × 100 = 10 000, quindi ci sono 100 gruppi da 100.' : '10 × 1 000 = 10 000, quindi ci sono 10 gruppi da 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Segui la regola aggiungendo 1 000 ogni volta: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Quale numero va nel riquadro?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Aggiungendo 1 alle migliaia si ottiene ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Confronta « ' + a + ' » e « ' + b + ' »: quale numero è più grande?',
        String(b), [String(a), 'I due numeri sono uguali', 'Non si possono confrontare'],
        'Le decine di migliaia sono uguali, confrontiamo le migliaia: ' + b + ' ha 1 alle migliaia, che è maggiore di ' + a + ' che ha 0 alle migliaia, quindi ' + b + ' è maggiore.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Di quanto è maggiore il «più piccolo numero di 5 cifre» rispetto al «più grande numero di 4 cifre»?',
        '1', ['10', '100', '1 000'],
        'Il più piccolo numero di 5 cifre è 10 000, il più grande di 4 cifre è 9 999: la differenza è 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Qual è il più grande numero pari di 5 cifre?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Il più grande numero di 5 cifre è 99 999 (dispari); togliendo 1 si ottiene il più grande numero pari di 5 cifre: 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Un numero è formato da ' + w + ' decine di migliaia e ' + h + ' centinaia. Qual è questo numero?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' decine di migliaia valgono ' + (w * 10000) + '，' + h + ' centinaia valgono ' + (h * 100) + ', che insieme fanno ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Quale dei seguenti numeri di cinque cifre si legge SENZA pronunciare alcuno «zero»?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Solo gli 0 finali non si leggono: 45 000 si legge «quarantacinquemila»; gli altri tre numeri hanno 0 intermedi che si devono pronunciare «zero»!',
        { mode: 'mc', trap: 'Gli zeri in mezzo si leggono, quelli finali no' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Usando ciascuna delle carte numeriche «0, 2, 5, 7, 9» una sola volta, forma il NUMERO PIÙ PICCOLO di cinque cifre. Qual è la risposta? (Attenzione: la prima cifra non può essere 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'Alle decine di migliaia non si può mettere 0, quindi ci mettiamo la cifra diversa da zero più piccola (2), subito alle migliaia mettiamo 0, e le altre in ordine crescente: 20 579!',
        { mode: 'fill', trap: 'Per il numero più piccolo a 5 cifre la prima cifra non può essere 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Usando ciascuna delle carte numeriche «0, 3, 4, 7, 8» una sola volta, forma il NUMERO DISPARI PIÙ GRANDE di cinque cifre. Qual è la risposta?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Ordinando dal più grande al più piccolo si ottiene 87 430 (pari), ma il problema chiede un numero «dispari»: bisogna spostare la cifra dispari più piccola, 3, alle unità, ottenendo 87 403!',
        { mode: 'fill', trap: 'Per il numero dispari più grande a 5 cifre occorre sistemare le unità' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Su un abaco a 5 aste (decine di migliaia, migliaia, centinaia, decine, unità), usando tutte e 5 le palline, qual è il «numero più piccolo di cinque cifre» che si può rappresentare?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Per avere un numero di 5 cifre serve almeno 1 pallina sulle decine di migliaia; mettendo le altre 4 tutte sulle unità si ottiene il minimo: 10 004!',
        { mode: 'fill', trap: 'Numero più piccolo a 5 cifre sull\'abaco (almeno 1 pallina alle decine di migliaia)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordina «60 509, 65 009, 60 590, 65 090» dal PIÙ GRANDE al PIÙ PICCOLO (serve l\'ordine esatto):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Confronta prima le migliaia (5 > 0), poi le decine e le unità: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Ordinamento di numeri a 5 cifre con cifre simili' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Tra i quattro numeri « ' + num + ' », qual è la DIFFERENZA tra il valore della cifra « ' + d + ' » alle decine di migliaia e quello della cifra « ' + d + ' » alle centinaia?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Alle decine di migliaia: ' + d + ' vale ' + (d * 10000) + ', alle centinaia: ' + d + ' vale ' + (d * 100) + ', la differenza è ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Differenza tra i valori della stessa cifra in posizioni diverse (non è 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Sfida) Partendo da « ' + n + ' », contando alla rovescia di 1 per ' + back + ' volte (cioè ' + n + ' − ' + back + '), a quale numero di cinque cifre si arriva?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Prestiti consecutivi oltre le decine di migliaia: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Prestiti consecutivi oltre le decine di migliaia (con 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Sfida) Usando ciascuna delle carte numeriche «1, 4, 6, 8, 9» una sola volta, forma il numero di cinque cifre PIÙ VICINO a 50 000. Qual è la risposta?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Il più vicino minore di 50 000 è 49 861 (differenza di soli 139); il più vicino maggiore di 50 000 è 61 489 (differenza di 11 489), quindi 49 861 è il più vicino!',
        { mode: 'mc', trap: 'Per il numero più vicino occorre confrontare i candidati sia sotto sia sopra' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Allinea dalle unità, somma e fai i riporti: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Allinea le cifre e sottrai dalle unità con i prestiti: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Da sinistra a destra: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Quale delle seguenti migliaia intere è più vicina al risultato di « ' + a + ' + ' + b + ' »?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', circa ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Stima « ' + a + ' − ' + b + ' »: a quale numero è più vicino il risultato?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', la sottrazione fa circa ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' = (ricorda di incolonnare le unità con le unità!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Allinea le centinaia del numero a 3 cifre con quelle del numero a 4 cifre e somma: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Calcolo veloce: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Considera prima 998 come 1 000 per sommare, poi togli i 2 aggiunti in più: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Papà ha comprato un tablet da ' + p1 + ' € e una stampante da ' + p2 + ' €. Quanto deve pagare in tutto?',
        tot + ' €', [(tot - 100) + ' €', (tot + 100) + ' €', Math.abs(p1 - p2) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Alla fiera del libro sabato ci sono stati ' + sat + ' visitatori, domenica ' + sun + ' visitatori. Quanti visitatori in più ci sono stati sabato rispetto a domenica?',
        diff + ' persone', [(sat + sun) + ' persone', (diff + 100) + ' persone', (diff - 100) + ' persone'],
        sat + ' − ' + sun + ' = ' + diff + ' alunni.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Completa: □ + ' + a + ' = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'La mamma ha portato 4 000 € e vuole comprare una scrivania da ' + p1 + ' € e una libreria da ' + p2 + ' €. Fai una stima: le bastano i soldi? Quanti euro le restano o le mancano?',
        'Bastano, restano 60 €', ['Non bastano, mancano 60 €', 'Bastano, restano 160 €', 'Non bastano, mancano 140 €'],
        '1 890 + 2 050 = 3 940 € < 4 000 €, bastano e restano 4 000 - 3 940 = 60 €.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Calcola: ' + th + ' − ' + sub + ' = (attenzione ai prestiti consecutivi con più 0 in mezzo!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Prendi in prestito 1 dalle migliaia diventando 990 + 10 (centinaia 9, decine 9, unità 10) e sottrai cifra per cifra: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Prestiti consecutivi dalle migliaia dimenticando di cambiare gli 0 intermedi in 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Alle unità non basta per sottrarre, quindi si prende 1 in prestito dalle migliaia e centinaia e decine passano da 0 a 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Prestito oltre il doppio zero intermedio' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Quest\'anno il frutteto ha raccolto ' + a + ' mele, ' + diff + ' «in più» rispetto all\'anno scorso. Quante mele ha raccolto l\'anno scorso?',
        b + ' mele', [(a + diff) + ' mele', (b + 100) + ' mele', (b - 100) + ' mele'],
        'Quest\'anno sono di più rispetto all\'anno scorso, quindi l\'anno scorso erano di meno; si usa la sottrazione: ' + a + ' − ' + diff + ' = ' + b + ' mele (non sommare solo perché vedi «in più»!).',
        { mode: 'fill', trap: 'Confronto inverso: sottrai anche se leggi "di più"' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Calcola: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Calcola prima dentro le parentesi ' + b + ' + ' + c + ' = ' + (b + c) + ', poi calcola ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Segno meno fuori dalla parentesi senza cambiare i segni interni' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Sottraendo = minuendo - differenza: ' + a + ' − ' + b + ' = ' + x + ' (non usare l\'addizione per sbaglio!).',
        { mode: 'fill', trap: 'Errore: usare l\'addizione per trovare il sottraendo mancante' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Una macchinina costa 1 820 € e un modellino di barca costa 2 140 €. Per essere sicuri in fretta che 4 000 € «bastino di certo», come conviene stimare entrambi i prezzi?',
        'Arrotondare entrambi per eccesso (1 900 + 2 200 = 4 100, oppure sommare esattamente alle decine 1 820 + 2 140 = 3 960)',
        ['Arrotondare entrambi per difetto a 1 000 + 2 000 = 3 000 per essere sicuri che bastino', 'Stimare un numero qualsiasi a caso', 'Sommare solo le cifre delle migliaia'],
        'Per capire se «i soldi bastano di certo», arrotondare per difetto sottostima il totale e rischia di far portare pochi soldi; per sicurezza si arrotonda per eccesso (o si calcola esatto)!',
        { mode: 'mc', trap: 'Direzione della stima del budget (arrotondare per difetto inganna)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Problema con espressione) In un negozio di elettrodomestici, su una spesa di almeno 2 500 € c\'è uno sconto di ' + disc + ' €. Il signor Rossi ha comprato un aspirapolvere da ' + p1 + ' € e un ventilatore da ' + p2 + ' €, pagando con 4 000 €. Quanto resto deve ricevere? (Scrivi un\'espressione usando le parentesi)',
        change + ' €', [net + ' €', (paid - p1 - p2) + ' €', (change - disc) + ' €'],
        'Espressione: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Sconto su soglia minima e calcolo del resto con le parentesi' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Problema con espressione) Durante una camminata benefica, la scuola A ha raccolto ' + a + ' €, la scuola B ha raccolto ' + d1 + ' € in meno della scuola A, e la scuola C ha raccolto ' + d2 + ' € in più della scuola B. Quanti euro hanno raccolto in tutto le tre scuole?',
        tot + ' €', [(a + b) + ' €', (a + (a - d1) + (a + d2)) + ' €', (tot - d1) + ' €'],
        'Scuola B = ' + a + ' − ' + d1 + ' = ' + b + ' €; Scuola C = ' + b + ' + ' + d2 + ' = ' + c + ' €; totale delle tre scuole = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' € (attenzione: la scuola C ha più della «scuola B», non della scuola A!).',
        { mode: 'word', trap: 'Confronti a catena: identifica bene il termine di paragone' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Moltiplicazione in colonna scomposta: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Moltiplica cifra per cifra partendo dalle unità e aggiungi i riporti: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Calcola: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Prima calcola ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', poi aggiungi 2 zeri alla fine per ottenere ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + k + ' = (attenzione: alle decine c\'è 0, devi aggiungere il riporto delle unità!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Unità: ' + u + ' × ' + k + ' = ' + (u * k) + ' (riporto ' + Math.floor(u * k / 10) + '), decine 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', centinaia ' + h + ' × ' + k + ' = ' + (h * k) + ', si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Prima calcola ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', aggiungi 0 alla fine per ottenere ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Calcola: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Qualsiasi numero moltiplicato per 0 fa 0, e per 1 resta uguale, quindi 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Prima calcola ' + a + ' × ' + b + ' = ' + (a * b) + ', poi moltiplica per ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Stima « ' + a + ' × ' + k + ' »: a quale numero è più vicino il risultato?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', la stima è circa ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Il gruppo sportivo ha comprato ' + q + ' pezzi ' + item + ', al prezzo unitario di ' + p + ' dollari: quanti dollari bisogna pagare in tutto?',
        tot + ' €', [(tot + p) + ' €', (tot - 10) + ' €', (p + q) + ' €'],
        p + ' × ' + q + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Ogni giorno legge ' + pages + ' pagine di un libro di storie; quante pagine legge in totale in una settimana (7 giorni)?',
        tot + ' pagine', [(pages * 5) + ' pagine', (tot + pages) + ' pagine', (pages + 7) + ' pagine'],
        pages + ' × 7 = ' + tot + ' pagine.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Usando il metodo della scomposizione per calcolare « ' + a + ' × ' + k + ' », in quali due espressioni da sommare si può scomporre?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Scomponi ' + a + ' si scompone in ' + tens + ' + ' + ones + ', moltiplicati ciascuno per ' + k + ' e poi sommati.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'La scatola piccola contiene ' + a + ' mattoncini; la scatola grande ne contiene ' + k + ' volte tanti. Quanti mattoncini ci sono nella scatola grande?',
        b + ' pallini', [(a + k) + ' pallini', (b + a) + ' pallini', (b - a) + ' pallini'],
        a + ' × ' + k + ' = ' + b + ' pallini.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2 monete', '900'], [450, 2, '2 monete', '900']]);
      return H.mkQ(2, 'Nell\'espressione « ' + pack[0] + ' × ' + pack[1] + ' », quanti «0» ci sono alla fine del prodotto?',
        pack[2], ['1 moneta', pack[2] === '3' ? '2 monete' : '3', '4 numeri'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', quindi alla fine ci sono ' + pack[2] + ' cifre 0 (non guardare solo quell\'unico 0 presente nei fattori!).',
        { mode: 'mc', trap: 'La moltiplicazione delle cifre finali genera zeri extra alla fine' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Confronta «0 × 999» e «0 + 999»: quale risultato è maggiore? Di quanto?',
        '0 + 999 è maggiore, di 999', ['Sono uguali', '0 × 999 è maggiore, di 999', '0 + 999 è maggiore, di 1'],
        '0 × 999 = 0, mentre 0 + 999 = 999: la differenza è 999!', { mode: 'mc', trap: 'Confusione tra moltiplicazione e addizione con lo 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' e ' + friends + ' amici comprano insieme i buoni per un buffet, ciascuno costa ' + price + ' €. Quanto devono pagare in totale?',
        tot + ' €', [(friends * price) + ' €', (tot + price) + ' €', (price * 2) + ' €'],
        'Numero totale di persone = ' + name + ' (1 persona) + ' + friends + ' amici = ' + people + ' persone; in totale pagano ' + price + ' × ' + people + ' = ' + tot + ' dollari!',
        { mode: 'fill', trap: 'Protagonista e N amici (dimenticando di contare il protagonista)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Nel cestino ci sono ' + a + ' mele, e il numero di arance è ' + k + ' volte quello delle mele. Quante mele e arance ci sono IN TUTTO nel cestino?',
        tot + ' mele', [(a * k) + ' mele', (a * (k - 1)) + ' mele', (a + k) + ' mele'],
        'Arance = ' + a + ' × ' + k + ' = ' + (a * k) + ' ; in totale = ' + a + ' + ' + (a * k) + ' = ' + tot + ' frutti (non rispondere solo con il numero di arance!).',
        { mode: 'fill', trap: 'Problema somma-multiplo: dimenticato di aggiungere la quantità iniziale' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Affinché il prodotto di «□35 × 3» sia un numero di QUATTRO CIFRE, qual è la cifra più piccola che si può mettere nella casella □?',
        '4', ['3', '5', '2'],
        'Se metti 3: 335 × 3 = 1 005 (quattro cifre! Aspetta! 335 × 3 = 1 005 ha già quattro cifre!). Controlla bene i calcoli!',
        { mode: 'fill', trap: 'Il riporto alle centinaia supera appena il migliaio' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Una piscina olimpionica è lunga 50 m; Lorenzo ha fatto ' + roundTrips + ' «andata e ritorno» nella piscina. Quanti metri ha nuotato in totale?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 andata e ritorno = 50 × 2 = 100 m; ' + roundTrips + ' andata e ritorno = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Andata e ritorno: dimenticato di moltiplicare per 2' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Problema con espressione) Papà ha portato 500 € per comprare ' + q + ' pezzi ' + item + ', al prezzo unitario di ' + p + ' €, quanto resto deve ricevere?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + 10) + ' €'],
        'Espressione: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Problema con moltiplicazione e calcolo del resto' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Sfida) Usando ciascuna delle carte numeriche «2, 5, 7, 9» una sola volta, forma una moltiplicazione «numero a 3 cifre × numero a 1 cifra» che dia il prodotto PIÙ GRANDE possibile. Qual è questo prodotto massimo?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Metti la cifra più grande 9 come moltiplicatore a 1 cifra e disponi le altre in ordine decrescente: 752 × 9 = 6 768; confrontando con 952 × 7 = 6 664, 752 × 9 = 6 768 è il massimo!',
        { mode: 'mc', trap: 'Metti la cifra più grande nel moltiplicatore a una cifra per ottenere il prodotto massimo' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Affinché il prodotto di «□25 × 3» sia un [numero di quattro cifre], qual è la cifra minima da inserire nella casella □?',
      '4', ['3', '5', '2'],
      'Con 3: 325 × 3 = 975 (ancora di tre cifre); con 4: 425 × 3 = 1 275 (di quattro cifre), quindi il minimo è 4!',
      { mode: 'fill', trap: 'Verifica del passaggio critico da tre a quattro cifre' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Verifica: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Prova il quoziente cifra per cifra partendo dalle centinaia: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Le centinaia non bastano per dividere: prendi le prime due cifre e dividi per ' + d + ', scrivi il quoziente alle decine: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' = (scrivi quoziente e resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', resto = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Prima calcola ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', lo 0 delle unità diviso ' + d + ' dà quoziente 0, si ottiene ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcola: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Nessuna soluzione'],
        'Dividendo 0 in ' + d + ' parti uguali, ogni parte è 0 (nota: lo 0 non può essere divisore, ma può essere dividendo).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Senza eseguire la divisione in colonna, stabilisci quante cifre ha il quoziente di « ' + n + ' ÷ ' + d + ' ».',
        'Due cifre', ['Tre cifre', 'Una cifra', 'Quattro cifre'],
        'La cifra delle centinaia del dividendo ' + Math.floor(n / 100) + ' è minore del divisore ' + d + ', quindi il quoziente ha due cifre.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un numero diviso ' + d + ', il quoziente è ' + q + ', dà resto ' + r + '. Qual è questo numero?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividendo = divisore × quoziente + resto = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'In «□ ÷ ' + d + ' = 48 … ★», qual è il valore massimo possibile del resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Il resto deve essere minore del divisore, quindi il resto massimo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Scomponi ' + tot + ' matite sono distribuite in parti uguali tra ' + boxes + ' classi. Quante matite riceve ogni classe?',
        each + ' penne', [(each + 10) + ' penne', (each - 1) + ' penne', (tot - boxes) + ' penne'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' matite.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Compri ' + n + ' articoli uguali di ' + item + ' sono stati pagati in totale ' + tot + ' €. Quanto costa ogni ' + item + '?',
        p + ' €', [(p + 2) + ' €', (p - 2) + ' €', (tot + n) + ' €'],
        tot + ' ÷ ' + n + ' = ' + p + ' euro.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In una settimana (7 giorni) sono state lette in totale ' + tot + ' pagine di un libro; quante pagine sono state lette in media al giorno?',
        perDay + ' pagine', [(perDay + 2) + ' pagine', (perDay - 2) + ' pagine', (tot - 7) + ' pagine'],
        tot + ' ÷ 7 = ' + perDay + ' pagine.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Calcola: ' + n + ' ÷ ' + d + ' = (Attenzione: se le decine non bastano per dividere, ricordati di mettere 0 al quoziente!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Con ' + h + ' alle centinaia, la cifra delle decine è minore di ' + d + ' e non basta per dare 1: bisogna scrivere «0» alle decine, poi abbassare le unità e dividere ottenendo ' + q + ' (non dimenticare lo 0 scrivendo ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Dimenticare lo 0 interno quando non basta per dividere' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Calcola: ' + n + ' ÷ ' + d + ' = (Scrivi quoziente e resto, fai attenzione alle unità del quoziente!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Il resto alle unità ' + r + ' non basta per dividere: alle unità del quoziente bisogna scrivere «0», ottenendo ' + q + ' … ' + r + ' (non scrivere ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Dimenticare lo 0 finale quando non basta per dividere' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Alla festa partecipano in totale ' + people + ' genitori; ogni tavolo lungo può ospitare al massimo ' + cap + ' persone. Quanti tavoli lunghi servono come minimo?',
        (full + 1) + ' adesivi', [full + ' adesivi', (full + 2) + ' adesivi', r + ' adesivi'],
        people + ' ÷ ' + cap + ' = ' + full + ' (figurine) … ' + r + ' (persone); le ' + r + ' persone hanno comunque bisogno di 1 tavolo in più (arrotondamento per eccesso): servono in totale ' + (full + 1) + ' adesivi.',
        { mode: 'fill', trap: 'Logica del resto: arrotondamento per eccesso (minimo necessario)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Con ' + need + ' cm di nastro servono per fare 1 fiocco. Con un nastro lungo ' + tot + ' cm, quanti fiocchi interi si possono fare al massimo?',
        q + ' mele', [(q + 1) + ' mele', r + ' mele', (q - 1) + ' mele'],
        tot + ' ÷ ' + need + ' = ' + q + ' (fiocchi)… ' + r + ' (cm); i restanti ' + r + ' cm non bastano per 1 fiocco (troncamento): al massimo si fanno ' + q + ' mele.',
        { mode: 'fill', trap: 'Logica del resto: troncamento (massimo realizzabile)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Affinché il quoziente di «□45 ÷ ' + d + ' » sia un [numero di tre cifre], qual è la cifra minima da inserire nella casella □?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Perché il quoziente abbia tre cifre, le centinaia devono essere maggiori o uguali al divisore ' + d + ', quindi il minimo è ' + d + '。',
        { mode: 'fill', trap: 'Centinaia uguali al divisore bastano per avere quoziente 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'In una fattoria ci sono ' + a + ' galline, e il numero di galline è ' + k + ' volte quello delle anatre. Quante anatre ci sono nella fattoria?',
        b + ' uova', [(a * k) + ' uova', (a - k) + ' uova', (b + k) + ' uova'],
        'Ci sono più galline che anatre, quindi per trovare le anatre si divide: ' + a + ' ÷ ' + k + ' = ' + b + ' anatre (non moltiplicare solo perché vedi «volte»!).',
        { mode: 'fill', trap: 'Errore: moltiplicare in un problema inverso con «volte»' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Problema con espressione) Una pasticceria ha sfornato ' + tot + ' tortine e ne mette ' + box + ' in ogni scatola. (1) Quante scatole piene si possono riempire al massimo? (2) Quante altre tortine bisogna sfornare per riempire un\'altra scatola con quelle rimaste? (Rispondi alla domanda (2))',
        need + ' mele', [r + ' mele', (full + 1) + ' mele', (box + r) + ' mele'],
        tot + ' ÷ ' + box + ' = ' + full + ' (scatole)… ' + r + ' (tortine); ne restano ' + r + ' , quindi ne mancano ' + box + ' − ' + r + ' = ' + need + ' per riempire un\'altra scatola.',
        { mode: 'word', trap: 'Completamento del resto (divisore meno resto)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Problema con espressione) ' + p[0] + ' in ' + t1 + ' minuti ha scritto ' + w1 + ' parole, ' + p[1] + ' in ' + t2 + ' minuti ha scritto ' + w2 + ' parole. Chi scrive più velocemente? Quante parole in più scrive in media al minuto?',
        p[1] + ' è più veloce, scrive 6 parole in più al minuto', [p[0] + ' è più veloce, scrive 6 parole in più al minuto', p[1] + ' è più veloce, scrive ' + (w2 - w1) + ' parole in più al minuto', 'Hanno la stessa velocità'],
        p[0] + ' al minuto: ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' parole; ' + p[1] + ' al minuto: ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' parole; ' + p[1] + ' scrive in più al minuto: ' + r2 + ' − ' + r1 + ' = 6 parole.',
        { mode: 'word', trap: 'Per confrontare la velocità, dividi prima per il tempo per trovare la quantità al minuto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Prima la moltiplicazione, poi l\'addizione: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Calcola prima la moltiplicazione ' + b + ' × ' + c + ' = ' + (b * c) + ', poi calcola ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Prima la divisione, poi l\'addizione: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Prima la divisione, poi la sottrazione: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Calcola: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Calcola prima dentro le parentesi tonde: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Calcola: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Calcola prima dentro le parentesi: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Calcola: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Calcola prima dentro le parentesi: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Calcola: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Calcola prima dentro le parentesi: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Prima la moltiplicazione, poi l\'addizione: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Calcola prima le due moltiplicazioni: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Nel calcolare l\'espressione «80 - (12 + 8) × 3», quale parte bisogna eseguire per prima?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Regola delle espressioni: «prima le parentesi, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni», quindi il primo passo è calcolare 12 + 8 dentro le parentesi tonde.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Con 150 € hai comprato ' + q + ' scatole di biscotti da ' + p + ' € ciascuna. Quanti euro restano?',
        ans + ' €', [(p * q) + ' €', ((paid - p) * q) + ' €', (ans + p) + ' €'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Calcola: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Attenzione: anche dentro le parentesi si fa prima la moltiplicazione e poi l\'addizione!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Dentro le parentesi prima la moltiplicazione e poi l\'addizione: ' + a + ' + ' + (b * c) + ' = ' + inner + '; poi calcola ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Dimenticare di fare moltiplicazioni e divisioni prima di addizioni e sottrazioni nelle parentesi' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Calcola: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Attenzione: moltiplicazione e divisione hanno la stessa priorità, si procede da sinistra a destra!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', poi moltiplica per ' + c + ' e ottieni ' + ans + ' (non moltiplicare prima ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Eseguire prima la moltiplicazione a destra invece di procedere da sinistra a destra' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Unendo «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » e «② ' + (a + b) + ' ÷ ' + c + ' » in un\'unica espressione, quale delle seguenti è corretta?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Per eseguire prima l\'addizione e poi la divisione, bisogna mettere l\'addizione tra parentesi tonde: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Dimenticare le parentesi tonde unendo due operazioni in un\'espressione' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Confronta « ' + a + ' + ' + b + ' × ' + c + ' » e «(' + a + ' + ' + b + ') × ' + c + ' », qual è la differenza tra i due risultati?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Senza parentesi = ' + (a + b * c) + '; con parentesi = ' + target + '; differenza: ' + (target - (a + b * c)) + ' (si vede quindi che le parentesi non vanno mai omesse!).',
        { mode: 'fill', trap: 'Differenza di risultato con e senza parentesi' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'In quale delle seguenti espressioni il risultato «non cambia» togliendo le parentesi tonde?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'In «8 × 6 + 25» la moltiplicazione si esegue già prima dell\'addizione, quindi le parentesi di (8 × 6) sono superflue e togliendole il risultato non cambia! Negli altri tre casi, togliere le parentesi cambia l\'ordine delle operazioni.',
        { mode: 'mc', trap: 'Distinguere tra parentesi necessarie e parentesi superflue' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Un pacchetto singolo di fazzoletti costa ' + pSingle + ' €, mentre una confezione offerta da 4 pacchetti costa in totale ' + packP + ' €. Con la confezione offerta, quanto costa in meno in media ogni pacchetto rispetto all\'acquisto singolo?',
        savePerOne + ' €', ['12 €', (packP / packN) + ' €', (savePerOne + 2) + ' €'],
        'Espressione: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' € (non rispondere che si risparmiano 12 € in totale!).',
        { mode: 'fill', trap: 'Si chiede il risparmio medio per pezzo, non il risparmio totale' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Problema con espressione: usa obbligatoriamente le parentesi) ' + name + ' ha ' + a + ' caramelle alla fragola e ' + b + ' caramelle al limone. Mescola tutte le caramelle e le divide in parti uguali tra ' + kids + ' compagni. Quante caramelle riceve ciascun compagno?',
        each + ' pallini', [Math.round(a + b / kids) + ' pallini', (a + b) + ' pallini', (each + 2) + ' pallini'],
        'Espressione: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' pallini.',
        { mode: 'word', trap: 'Parentesi obbligatorie nell\'espressione (espressione errata = 0 punti)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Problema con espressione) Il biglietto d\'ingresso al museo costa ' + pAdult + ' € per gli adulti e ' + pKid + ' € per i bambini. Il signor Rossi e sua moglie entrano con i loro 3 figli e pagano con 300 €. Quanto devono ricevere di resto?',
        change + ' €', [tot + ' €', (paid - pAdult - pKid * 3) + ' €', (change + pAdult) + ' €'],
        'Gli adulti sono 2 (il signor Rossi e sua moglie!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Numero nascosto di persone (marito e moglie = 2 adulti)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Il cerchio in figura è diviso in parti uguali. Quale frazione dell\'intero rappresenta la parte colorata?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Il cerchio è diviso in ' + d + ' parti uguali (denominatore), di cui colorate ' + n + ' (numeratore), cioè ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'Tre settimi', 'Sette terzi', 'Tre sette', 'Tre parti di sette'], ['5/8', 'Cinque ottavi', 'Otto quinti', 'Cinque otto', 'cinque ottavi'], ['4/9', 'quattro noni', 'nove quarti', 'nove e quattro', 'quattro e nove']]);
      return H.mkQ(1, 'La frazione "' + pack[0] + '" come si legge correttamente?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Quando si legge una frazione, si legge prima il numeratore e poi il denominatore: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Nella frazione "' + n + '/' + d + '", quali sono rispettivamente il numeratore e il denominatore?',
        'Il numeratore è ' + n + ', il denominatore è ' + d,
        ['Il numeratore è ' + d + ', il denominatore è ' + n, 'Il numeratore è ' + (d - n) + ', il denominatore è ' + d, 'Il numeratore è 1, il denominatore è ' + d],
        'Sopra la linea di frazione c\'è il numeratore (' + n + '), sotto c\'è il denominatore (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Confronta « ' + a + '/' + d + ' » e « ' + b + '/' + d + '", quale frazione è maggiore?',
        b + '/' + d, [a + '/' + d, 'Sono uguali', 'Non si possono confrontare'],
        'Quando il denominatore è uguale, più grande è il numeratore, maggiore è la frazione: ' + b + ' ＞ ' + a + ', quindi ' + b + '/' + d + ' è maggiore.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Confronta « ' + n + '/' + d1 + ' » e « ' + n + '/' + d2 + '", quale frazione è maggiore?',
        n + '/' + d1, [n + '/' + d2, 'Sono uguali', 'Non si possono confrontare'],
        'Con la stessa torta, meno parti si tagliano, più grande è ciascuna fetta! Quando il numeratore è uguale, più piccolo è il denominatore, maggiore è la frazione, quindi ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Una scatola di cioccolatini contiene in totale ' + tot + ' cioccolatini; quanti sono "1/' + d + '" di essi?',
        each + ' pallini', [d + ' pallini', (tot - d) + ' pallini', (each * 2) + ' pallini'],
        'Scomponi ' + tot + ' cioccolatini divisi in parti uguali in ' + d + ' parti: ogni parte ha ' + tot + ' ÷ ' + d + ' = ' + each + ' pallini.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Nel cesto di frutta ci sono ' + tot + ' arance; quante sono "' + n + '/' + d + '" di esse?',
        ans + ' mele', [each + ' mele', (tot - ans) + ' mele', (n * d) + ' mele'],
        'Prima calcola 1 parte: ' + tot + ' ÷ ' + d + ' = ' + each + ' arance; prendi ' + n + ' parti: ' + each + ' × ' + n + ' = ' + ans + ' mele.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '", qual è il numero di "1/' + d + '"?',
        n + ' mele', [d + ' mele', (d - n) + ' mele', '1 moneta'],
        'Il numeratore è ' + n + ', che indica che è formata da ' + n + ' unità frazionarie 1/' + d + ' messe insieme.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Quale delle seguenti frazioni ha valore esattamente uguale a "1"?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Dividendo l\'intero in ' + d + ' parti uguali e prendendone tutte le ' + d + ' parti, si ottiene ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Ordina "5/' + d + ', 2/' + d + ', 8/' + d + '" dal 【PIÙ PICCOLO AL PIÙ GRANDE】 (punteggio solo se tutto corretto):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Con lo stesso denominatore si confrontano direttamente i numeratori: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Una settimana ha 7 giorni; ' + days + ' giorni quale frazione della settimana rappresentano?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'L\'intero è 7 giorni, prendendo ' + days + ' giorni, su 7 sono ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'In una dozzina (12) di uova, ' + k + ' sono uova dal guscio marrone; quale frazione della dozzina rappresentano le uova dal guscio marrone?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Una dozzina contiene 12 uova, quindi rappresentano ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Leonardo spezza a caso un grande biscotto in due pezzi, uno grande e uno piccolo, poi mangia il pezzo più piccolo. Può dire di aver mangiato esattamente "1/2" del biscotto?',
        'No, perché non è stato «diviso in parti uguali» in 2 pezzi della stessa grandezza',
        ['Sì, perché dividere in 2 pezzi e prenderne 1 fa 1/2', 'Sì, basta che siano 2 parti', 'No, ne ha mangiato 2/1'],
        'Il presupposto di una frazione è «dividere in parti uguali» (ogni parte deve avere esattamente la stessa grandezza)! Spezzare a caso in due pezzi disuguali non può essere scritto come 1/2.',
        { mode: 'mc', trap: 'Ignorare la condizione di «divisione in parti uguali»' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Scrivi « ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4" dal 【PIÙ GRANDE AL PIÙ PICCOLO】 (punteggio solo se tutto corretto):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Quando il numeratore è uguale, più piccolo è il denominatore, maggiore è la frazione: 4 < 5 < 7 < 9, quindi ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Con lo stesso numeratore, credere erroneamente che un denominatore maggiore dia una frazione maggiore' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Osserva la figura: quale frazione dell\'intera figura rappresenta la parte 【BIANCA (non colorata)】? (Fai attenzione: chiede la parte bianca!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'L\'intera figura è divisa in ' + d + ' parti uguali, le parti bianche sono ' + blank + ' parti, quindi rappresentano ' + blank + '/' + d + ' (non rispondere per sbaglio con la parte colorata ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Domanda sulla parte bianca non colorata invece di quella colorata' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' ha bevuto 1/2 di una bottiglia di succo da 500 mL, ' + p[1] + ' ha bevuto 1/2 di una bottiglia di succo da 1 L. Chi ha bevuto più succo?',
        p[1] + ' ha bevuto di più', ['Hanno bevuto la stessa quantità', p[0] + ' ha bevuto di più', 'Non si possono confrontare'],
        'Se gli interi sono diversi, anche i rispettivi 1/2 sono diversi! ' + p[0] + ' ha bevuto 250 mL, ' + p[1] + ' ha bevuto 500 mL, quindi ' + p[1] + ' ne ha bevuto di più!',
        { mode: 'mc', trap: 'Non considerare uguali 1/2 di interi diversi' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Due torte della stessa grandezza, una ciascuno: ' + p[0] + ' ne ha mangiato 1/4, ' + p[1] + ' ne ha mangiato 1/6. A chi 【RESTA】 più torta?',
        p[1] + ' ha più torta rimasta', [p[0] + ' ha più torta rimasta', 'Ne resta la stessa quantità a entrambi', 'Non si possono confrontare'],
        p[0] + ' ha mangiato 1/4 > ' + p[1] + ' ha mangiato 1/6; meno se ne mangia, più ne resta, quindi ' + p[1] + ' ha più torta rimasta!',
        { mode: 'mc', trap: 'Meno si mangia, più ne resta' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Se "1/6 < 1/□ < 1/3", quali due numeri interi si possono inserire nel quadratino □? (punteggio solo se tutto corretto)',
        '4 e 5', ['2 e 3', '7 e 8', '3 e 6'],
        'Quando i numeratori sono tutti 1, il denominatore deve essere compreso tra 3 e 6 (denominatore maggiore significa valore minore), quindi si possono inserire solo 4 e 5.',
        { mode: 'mc', trap: 'Nelle disuguaglianze con lo stesso numeratore, l\'ordine dei denominatori è opposto' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Problema con espressione) In una cassa ci sono in totale ' + tot + ' pere; la mamma ne ha regalate ' + eatenN + '/' + d + ' ai vicini. Quante pere 【RESTANO】 nella cassa?',
        left + ' mele', [eaten + ' mele', (tot / d) + ' mele', (left - eatenN) + ' mele'],
        'Regalate = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' pere; restano = ' + tot + ' − ' + eaten + ' = ' + left + ' pere (non rispondere direttamente con quelle regalate ' + eaten + ' pere!).',
        { mode: 'word', trap: 'Trovare la quantità rimasta e non quella tolta' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Problema con espressione) In una scatola ci sono 24 caramelle; ' + p[0] + ' ha preso 1/3 della scatola, ' + p[1] + ' ha preso 1/4 della scatola. Quante caramelle restano alla fine nella scatola?',
        rem + ' pallini', [(a + b) + ' pallini', a + ' pallini', (rem + 2) + ' pallini'],
        p[0] + ' prende 24 ÷ 3 = 8 caramelle, ' + p[1] + ' prende 24 ÷ 4 = 6 caramelle; restano 24 - 8 - 6 = ' + rem + ' pallini.',
        { mode: 'word', trap: 'Sottrazione di frazioni con denominatori diversi applicate a quantità concrete' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Nell\'addizione di frazioni con lo stesso denominatore, il denominatore resta uguale e si sommano i numeratori: ' + a + ' + ' + b + ' = ' + (a + b) + ', si ottiene ' + (a + b) + '/' + d + ' (non sommare i denominatori!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Il denominatore resta uguale, si sottraggono i numeratori: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (trasforma in numero intero)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Calcola: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Prima scrivi 1 come ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Completa: ' + a + '/' + d + ' + □/' + d + ' = 1, quale numero va nel quadratino □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', quindi □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Il denominatore resta uguale, somma i numeratori: 1 + 2 + 4 = 7, ottenendo ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Calcola: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Trasforma 1 in ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Calcola: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Calcola i numeratori da sinistra a destra: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', si ottiene ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Una pizza viene divisa in ' + d + ' fette uguali; ' + p[0] + ' ne ha mangiato ' + a + '/' + d + ' di pizza, ' + p[1] + ' ne ha mangiato ' + b + '/' + d + ' di pizza. Quanta pizza hanno mangiato insieme in tutto?',
        (a + b) + '/' + d + ' mele', [(a + b) + '/' + (2 * d) + ' mele', (d - a - b) + '/' + d + ' mele', Math.abs(a - b) + '/' + d + ' mele'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' mele.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Una corda è lunga ' + a + '/' + d + ' metri; se ne tagliano ' + b + '/' + d + ' m; quanti m restano?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Quale delle seguenti operazioni ha risultato esattamente uguale a "1"?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; nelle altre tre opzioni la somma dei numeratori non è uguale al denominatore.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Lorenzo calcola "' + a + '/' + d + ' + ' + b + '/' + d + '" e scrive come risposta "' + (a + b) + '/' + (2 * d) + '". Dove ha sbagliato? Qual è la risposta corretta?',
        'Nell\'addizione con lo stesso denominatore non si sommano i denominatori; la risposta corretta è ' + (a + b) + '/' + d,
        ['Ha calcolato correttamente, la risposta è proprio ' + (a + b) + '/' + (2 * d), 'Non si devono sommare i numeratori; la risposta corretta è ' + a + '/' + (2 * d), 'La risposta corretta è 1'],
        'Sommare frazioni con lo stesso denominatore significa «il numero di parti totali (denominatore) non cambia, si sommano solo le parti prese (numeratori)», quindi è ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Sommare erroneamente i denominatori nell\'addizione o sottrazione con lo stesso denominatore' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Per una torta, ' + p[0] + ' ne ha mangiato ' + a + '/' + d + ' di pizza, ' + p[1] + ' ne ha mangiato ' + b + '/' + d + ' di torta; quale frazione della torta 【RESTA】?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'In due hanno mangiato in totale ' + (a + b) + '/' + d + ', quindi resta 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (non rispondere per sbaglio con quanto hanno mangiato in totale!).',
        { mode: 'fill', trap: 'Dopo aver mangiato, chiedere quale frazione resta' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Calcola: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Sottraendo due numeri uguali si ottiene sempre 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Sottraendo frazioni uguali, scrivere erroneamente 1 o 0/0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Calcola: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Calcola prima dentro le parentesi ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', poi sottrai da 1 (' + d + '/' + d + ') per ottenere ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Segno meno fuori dalla parentesi senza cambiare i segni interni' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Completa: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Sottrazione dei numeratori: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Trovare il sottraendo sconosciuto nella sottrazione di frazioni' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'La striscia di carta rossa è lunga ' + a + '/' + d + ' m, ed è «più lunga» della striscia gialla di ' + diff + '/' + d + ' m. Quanto è lunga la striscia gialla?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'La striscia rossa è più lunga, quindi quella gialla è più corta; si usa la sottrazione: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Confronto inverso: vedendo "più lunga" occorre sottrarre' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Problema con espressione) Nella classe, gli alunni che vanno a scuola a piedi sono ' + w + '/' + d + ', quelli che vanno in autobus sono ' + bus + '/' + d + ' e tutti gli altri prendono la metropolitana. Quale frazione della classe va in metropolitana? (Usa le parentesi nell\'espressione)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Espressione: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Considera l\'intera classe come l\'intero 1 e sottrai usando le parentesi' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Problema con espressione) Nella borraccia c\'erano ' + start + '/' + d + ' L di acqua; durante la lezione di educazione fisica ne sono stati bevuti ' + drink + '/' + d + ' L e durante la ricreazione ne sono stati aggiunti ' + add + '/' + d + ' L. Quanti litri di acqua ci sono ora nella borraccia? Quanti litri mancano per riempirla fino a 1 L?',
        'Ora ci sono ' + ans + '/' + d + ' L, mancano ' + (d - ans) + '/' + d + ' L',
        ['Ora ci sono ' + (start - drink) + '/' + d + ' L, mancano ' + (d - start + drink) + '/' + d + ' L',
         'Ora c\'è 1 L, mancano 0 L',
         'Ora ci sono ' + (ans - 1) + '/' + d + ' L, mancano ' + (d - ans + 1) + '/' + d + ' L'],
        'Quantità attuale = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; per arrivare a 1 L mancano 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Addizione e sottrazione di frazioni con doppia domanda e completamento a 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Osserva il righello nella figura: quanti millimetri (mm) è lunga questa gomma?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Da 0 cm è allineata fino a ' + Math.floor(mm / 10) + ' cm più ' + (mm % 10) + ' spazi piccoli, cioè le ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'gomma') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' cm quanti millimetri (mm) sono?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, quindi ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm e ' + mm + ' mm» quanti mm sono?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, più ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm quanti centimetri e millimetri sono?',
        cm + ' cm e ' + mm + ' mm', [mm + ' cm e ' + cm + ' mm', (cm + 1) + ' cm e ' + mm + ' mm', '0 cm e ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm e ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' km quanti metri (m) sono?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, quindi ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km e ' + m + ' m» quanti metri sono?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, più ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m quanti chilometri e metri sono?',
        km + ' km e ' + m + ' m', [(km * 10) + ' km e ' + m + ' m', km + ' km e ' + (m / 10) + ' m', (km + 1) + ' km e ' + m + ' m'],
        'Ogni 1 000 m formano 1 km, quindi ' + tot + ' m = ' + km + ' km e ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['lo spessore di una moneta da 1 euro', 'millimetri (mm)', 'Centimetri (cm)', 'Metri (m)', 'chilometri (km)'],
        ['la lunghezza del tunnel sottomarino di Hung Hom', 'chilometri (km)', 'Centimetri (cm)', 'millimetri (mm)', 'decimetri'],
        ['lo spessore di un libro di matematica', 'millimetri (mm)', 'Metri (m)', 'chilometri (km)', 'Litri (L)'],
        ['la distanza totale di una maratona', 'chilometri (km)', 'millimetri (mm)', 'Centimetri (cm)', 'Grammi (g)']
      ]);
      return H.mkQ(1, 'Per misurare « ' + pack[0] + ' », qual è l\'unità di misura di lunghezza più adatta?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per oggetti molto sottili o piccoli si usano i millimetri (mm); per lunghe distanze / tunnel / maratone si usano i chilometri (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m quanti millimetri sono?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, quindi ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Un giro della pista di atletica è lungo 400 m. Per percorrere ' + km + ' km, quanti giri bisogna fare?',
        laps + ' giri', [(laps * 2) + ' giri', (laps - 1) + ' giri', (km * 4) + ' giri'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' giri.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Un nastro rosso è lungo ' + a + ' mm e un nastro blu è lungo ' + b + ' mm. Quanto sono lunghi in totale i due nastri in millimetri?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Quanti metri sono «mezzo chilometro»?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, mezzo chilometro = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Osserva la figura: la graffetta non è allineata allo 0 cm! La misurazione inizia da 2 cm. Qual è la sua lunghezza reale in millimetri (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Bisogna sottrarre la tacca iniziale dalla tacca finale: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (non leggere direttamente la tacca finale ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'graffetta'), trap: 'Misurazione con righello spezzato: dimenticato di sottrarre il punto di partenza' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km e ' + m + ' m» quanti metri sono? (Attenzione: aggiungi lo 0 alle centinaia!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, più ' + m + ' m = ' + tot + ' m (non ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Conversione da km a m: dimenticato lo 0 alle centinaia' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Ordina «800 mm, 2 m, 150 cm, 1 km» dal più corto al più lungo (tutti corretti per ottenere il punteggio):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Converti tutto in centimetri per confrontare: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Nell\'ordinare unità di lunghezza miste, non guardare solo i numeri' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Una matita era lunga ' + cm + ' cm; dopo averne consumato ' + mm + ' mm, quanti «millimetri» restano?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Sottrazione diretta tra cm e mm senza prima convertire alla stessa unità' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Confronta « ' + km + ' km e ' + m + ' m» e « ' + v2 + ' m», quale è più lungo? Qual è la differenza in metri?',
        v2 + ' m è più lungo, la differenza è di ' + (v2 - v1) + ' m',
        ['Sono lunghe uguali', km + ' km e ' + m + ' m è più lungo, la differenza è di ' + (v2 - v1) + ' m', v2 + ' m è più lungo, la differenza è di ' + m + ' m'],
        km + ' km e ' + m + ' m = ' + v1 + ' m, più corto rispetto a ' + v2 + ' m di ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: 'Confondere 3 km 80 m con 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Ogni fumetto è spesso ' + mm + ' mm; impilando ' + n + ' fumetti uguali uno sopra l\'altro, qual è lo spessore totale in «centimetri»?',
        totCm + ' centimetri', [totMm + ' centimetri', (totMm * 10) + ' centimetri', (totCm + 1) + ' centimetri'],
        'Spessore totale = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (attenzione: la domanda chiede i centimetri!).',
        { mode: 'fill', trap: 'Risultato in mm dimenticato di convertire in cm' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Problema con espressione) Un sentiero escursionistico è lungo ' + targetKm + ' km; Leonardo ha già percorso ' + walked + ' m. Quanti metri deve ancora percorrere per arrivare al traguardo?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; mancano ancora ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Convertire i km in m prima di eseguire la sottrazione con prestito' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Problema con espressione) Due strisce di carta colorata lunghe ciascuna ' + len + ' mm vengono incollate per formare un\'unica striscia lunga, con una sovrapposizione al centro di ' + ov + ' mm. Qual è la lunghezza totale in millimetri della striscia ottenuta?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Espressione: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (la parte sovrapposta va sottratta una sola volta!).',
        { mode: 'word', trap: 'Nell\'incollaggio con sovrapposizione bisogna sottrarre 1 volta la lunghezza sovrapposta' });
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
      return H.mkQ(1, 'Trasforma «pomeriggio ' + h + ':' + pad2(m) + ' » nel formato a 24 ore (tutto corretto per ottenere il punteggio):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'Di pomeriggio, alle ' + ans],
        'Aggiungi 12 alle ore del pomeriggio ed elimina l\'indicazione «pomeriggio»: ' + h + ' + 12 = ' + (h + 12) + ', si ottiene ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Trasforma «mattino ' + h + ':' + pad2(m) + ' » nel formato a 24 ore (tutto corretto per ottenere il punteggio):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Di mattina, alle ' + ans, h + ':' + pad2(m) + '0'],
        'Dalle 1 alle 11 del mattino mantieni lo stesso numero di ore (aggiungendo uno 0 davanti se ha una sola cifra) ed elimina «mattino», scrivendo ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Osserva l\'orologio digitale a 24 ore nella figura e riscrivi l\'ora nel formato a 12 ore (indica mattino/pomeriggio, tutto corretto per ottenere il punteggio):',
        'Di pomeriggio, alle ' + h12 + ':' + pad2(m),
        ['Di mattina, alle ' + h12 + ':' + pad2(m), 'Di pomeriggio, alle ' + h24 + ':' + pad2(m), 'Di pomeriggio, alle ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, sottrai 12 ottenendo pomeriggio ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minuti quanti secondi sono?',
        (min * 60) + ' secondi', [(min * 100) + ' secondi', (min * 10) + ' secondi', (min + 60) + ' secondi'],
        '1 minuto = 60 secondi, quindi ' + min + ' × 60 = ' + (min * 60) + ' secondi.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' minuti e ' + sec + ' secondi» quanti secondi sono in totale?',
        tot + ' secondi', [(min * 100 + sec) + ' secondi', (min + sec) + ' secondi', (tot + 60) + ' secondi'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' secondi.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' secondi quanti minuti e secondi sono?',
        min + ' minuti e ' + sec + ' secondi', [(min - 1) + ' minuti e ' + (sec + 60) + ' secondi', (min + 1) + ' minuti e ' + sec + ' secondi', '1 minuto e ' + (tot - 100) + ' secondi'],
        tot + ' ÷ 60 = ' + min + ' minuti e ' + sec + ' secondi.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'La lancetta dei secondi sull\'orologio si sposta in senso orario dal numero 12 al numero ' + big + '; quanti secondi sono trascorsi in totale?',
        (big * 5) + ' secondi', [big + ' secondi', (big * 10) + ' secondi', (big * 60) + ' secondi'],
        'La lancetta dei secondi impiega 5 secondi per ogni intervallo grande; per ' + big + ' spazi grandi = ' + big + ' × 5 = ' + (big * 5) + ' secondi.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Il film inizia alle ' + pad2(h1) + ':' + pad2(m1) + ' e finisce alle ' + pad2(h2) + ':' + pad2(m2) + ' . Quanto dura il film in totale?',
        dh + ' ore e ' + dm + ' minuti', [(dh + 1) + ' ore e ' + dm + ' minuti', dh + ' ore e ' + (dm + 15) + ' minuti', (dh - 1) + ' ore e ' + dm + ' minuti'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' ore e ' + dm + ' minuti.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Il concerto inizia alle ' + pad2(h1) + ':' + pad2(m1) + ' e dura ' + dh + ' ore e ' + dm + ' minuti. A che ora finisce il concerto? (Rispondi nel formato a 24 ore)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Somma le ore con le ore e i minuti con i minuti: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['correre i 100 metri', 'secondi', 'Minuti', 'ore', 'giorni'],
        ['battere le mani una volta', 'secondi', 'Minuti', 'ore', 'settimane'],
        ['seguire una lezione di matematica', 'Minuti', 'secondi', 'ore', 'giorni']
      ]);
      return H.mkQ(1, 'Per misurare « ' + pack[0] + ' », qual è l\'unità di tempo più adatta?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per azioni molto brevi o corse veloci si usano i «secondi»; per una lezione di circa 35 minuti si usano i «minuti».', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Nello stesso giorno, quale di questi orari è il più «presto»?',
        '08:45', ['13:10', '09:05', '18:00'],
        'Nel formato a 24 ore basta confrontare direttamente i numeri: 08:45 è il più piccolo, cioè il primo orario.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'La lancetta delle ore compie «2 giri» completi sul quadrante dell\'orologio: quanto tempo è trascorso esattamente?',
        '1 giorno (24 ore)', ['12 ore', '2 ore', '60 minuti'],
        '1 giro della lancetta delle ore corrisponde a 12 ore; 2 giri = 24 ore = 1 giorno.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Trasforma l\'orario notturno «AM 12: ' + pad2(m) + ' » nel formato 24 ore (tutto esatto per avere il punto; attenzione alla mezzanotte!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'La mezzanotte (12 AM) è l\'inizio del giorno e nel formato 24 ore si scrive «00»! Quindi AM 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' è mezzogiorno!).',
        { mode: 'mc', trap: 'Mezzanotte (AM 12) diventa 00 nel formato 24 ore' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Trasforma l\'orario di mezzogiorno «PM 12: ' + pad2(m) + ' » nel formato a 24 ore (tutto corretto per ottenere il punteggio):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'PM 12: ' + pad2(m)],
        'Dalle 12:00 alle 12:59 di mezzogiorno, nel formato 24 ore si mantiene «12» senza aggiungere 12, cioè 12: ' + pad2(m) + ' (non esiste 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Errore: sommare 12 alle 12 PM di mezzogiorno ottenendo 24' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Osserva l\'orologio digitale in figura e scrivi quest\'ora nel formato 12 ore (tutto esatto per avere il punto):',
        'AM 12: ' + pad2(m), ['PM 12: ' + pad2(m), 'AM 00: ' + pad2(m), 'PM 00: ' + pad2(m)],
        '00:' + pad2(m) + ' è appena passata la mezzanotte; nel formato 12 ore si scrive «AM 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX nel formato 12 ore diventa AM 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'La mostra è aperta dalle ' + h1 + ':30 del mattino alle ' + h2 + ':30 del pomeriggio. Quante ore rimane aperta in totale?',
        diffH + ' ore', [Math.abs(h1 - h2) + ' ore', (diffH - 1) + ' ore', (diffH + 1) + ' ore'],
        'Prima converti nel formato 24 ore: mattina ' + h1 + ':30 = ' + pad2(h1) + ':30, pomeriggio ' + h2 + ':30 = ' + (h2 + 12) + ':30; sottraendo si ottiene ' + diffH + ' ore (non fare ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Dimenticato di convertire nel formato 24 ore per la durata oltre mezzogiorno' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'La gara di matematica inizia alle 14:45 e finisce alle 16:20. Quanto dura in totale? (Ricorda: 1 ora = 60 minuti!)',
        '1 ora e 35 minuti', ['2 ore e 25 minuti', '1 ora e 75 minuti', '1 ora e 25 minuti'],
        'Da 20 minuti non si possono togliere 45 minuti: si prende in prestito 1 ora = 60 minuti dalle ore: 15:80 - 14:45 = 1 ora e 35 minuti (non si prende 100!).',
        { mode: 'mc', trap: 'Prestito del tempo trattato per errore in base 100' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Nella corsa dei 400 m, ' + p[0] + ' ha impiegato 1 minuto e 15 secondi, ' + p[1] + ' ha impiegato 80 secondi. Chi ha corso più velocemente? Di quanti secondi?',
        p[0] + ' è più veloce, di 5 secondi', [p[1] + ' è più veloce, di 5 secondi', p[0] + ' è più veloce, di 35 secondi', 'Hanno la stessa velocità'],
        '1 minuto e 15 secondi = 60 + 15 = 75 secondi < 80 secondi; chi impiega meno tempo è più veloce, quindi ' + p[0] + ' è più veloce di 80 - 75 = 5 secondi!',
        { mode: 'mc', trap: 'Conversione da minuti e secondi in secondi; minor tempo significa maggiore velocità' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Problema) Uno spettacolo teatrale dura 1 ora e 45 minuti e termina alle 20:15. A che ora è iniziato? (Rispondi nel formato 24 ore)',
        '18:30', ['19:30', '18:70', '22:00'],
        'Da 20:15 si prende in prestito 1 ora ottenendo 19:75; sottraendo 1 ora e 45 minuti = inizia alle 18:30.',
        { mode: 'word', trap: 'Calcolo a ritroso dell\'ora di inizio con prestito in base 60' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Problema) Lorenzo va a dormire alle 22:30 e si sveglia alle 06:15 del mattino seguente. Quanto tempo ha dormito in totale?',
        '7 ore e 45 minuti', ['8 ore e 15 minuti', '16 ore e 15 minuti', '8 ore e 45 minuti'],
        'Calcolo a tappe: dalle 22:30 alle 24:00 (mezzanotte) = 1 ora e 30 minuti; poi dalle 00:00 alle 06:15 = 6 ore e 15 minuti; in totale 7 ore e 45 minuti!',
        { mode: 'word', trap: 'Calcolo a tappe della durata oltre la mezzanotte' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Osserva il cilindro graduato in figura: quanti millilitri (mL) d\'acqua contiene?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Il livello del liquido è esattamente sulla tacca ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litri (L) a quanti millilitri (mL) corrispondono?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litro = 1000 millilitri, quindi ' + L + ' litri = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' litri e ' + ml + ' millilitri» a quanti millilitri corrispondono?',
        tot + ' millilitri', [(L * 100 + ml) + ' millilitri', (L + ml) + ' millilitri', (tot + 100) + ' millilitri'],
        L + ' litri = ' + (L * 1000) + ' millilitri, più ' + ml + ' millilitri = ' + tot + ' millilitri.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL a quanti litri e quanti millilitri corrispondono?',
        L + ' litri e ' + ml + ' millilitri', [(L * 10) + ' litri e ' + ml + ' millilitri', L + ' litri e ' + (ml / 10) + ' millilitri', (L + 1) + ' litri e ' + ml + ' millilitri'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' litri e ' + ml + ' millilitri.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Un brick di tè al limone (250 unità)', 'Millilitri (mL)', 'Litri (L)', 'Grammi (g)', 'millimetri (mm)'],
        ['L\'acqua di un acquario (40 unità)', 'Litri (L)', 'Millilitri (mL)', 'Chilogrammi (kg)', 'Metri (m)'],
        ['Un flacone di collirio (15 unità)', 'Millilitri (mL)', 'Litri (L)', 'Centimetri (cm)', 'Chilogrammi (kg)'],
        ['La capacità di una vasca da bagno (180 unità)', 'Litri (L)', 'Millilitri (mL)', 'chilometri (km)', 'millimetri (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' »: quale unità di capacità è più adatta da inserire tra parentesi?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per bevande piccole e medicine si usano i millilitri (mL); per acquari, secchi e vasche da bagno si usano i litri (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Osserva il cilindro graduato da 500 mL in figura: quanti millilitri di liquido contiene?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Il livello del liquido indica esattamente la tacca da ' + val + ' mL.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Con 1 litro di latte fresco, quanti bicchieri della capacità di ' + cup + ' millilitri si possono riempire esattamente?',
        cnt + ' mele', [(cnt * 2) + ' mele', (cnt + 1) + ' mele', '10 numeri'],
        '1 L = 1000 mL; 1000 ÷ ' + cup + ' = ' + cnt + ' mele.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Ogni lattina di bibita contiene ' + each + ' mL; comprando ' + n + ' lattine, quanti mL di bibita ci sono in totale?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Nel cilindro graduato ci sono già ' + a + ' millilitri d\'acqua; quanti millilitri d\'acqua bisogna ancora versare per arrivare esattamente a 1 litro?',
        need + ' millilitri', [(100 - a > 0 ? 100 - a : need + 100) + ' millilitri', (need - 100) + ' millilitri', (1000 + a) + ' millilitri'],
        '1 L = 1000 mL; 1000 - ' + a + ' = ' + need + ' millilitri.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'La borraccia A ha una capacità di 2500 millilitri e la borraccia B ha una capacità di 3 litri. Quale borraccia ha capacità maggiore? Di quanti millilitri?',
        'La borraccia B è più grande, di 500 millilitri', ['La borraccia A è più grande, di 500 millilitri', 'Hanno la stessa capacità', 'La borraccia B è più grande, di 1500 millilitri'],
        '3 litri = 3000 millilitri > 2500 millilitri, differenza: 3000 - 2500 = 500 millilitri.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'A quanti millilitri corrisponde «mezzo litro» di succo di frutta?',
        '500 millilitri', ['50 millilitri', '5 millilitri', '250 millilitri'],
        '1 litro = 1000 millilitri, mezzo litro = 1000 ÷ 2 = 500 millilitri.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Versando 500 mL d\'acqua in una brocca vuota, la brocca si riempie completamente. Se poi si versa tutta questa acqua in una grande bacinella, la bacinella si riempie solo a metà. Qual è la «capacità» della grande bacinella?',
        '1 litro (1000 mL)', ['500 mL', '250 mL', '2 litri'],
        '500 mL riempiono solo metà della bacinella, quindi da piena contiene 500 × 2 = 1000 mL = 1 litro!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Osserva il cilindro graduato in figura (ogni tacca grande vale 200 mL): la superficie dell\'acqua si trova esattamente a metà tra due tacche. Quanti mL d\'acqua ci sono nel cilindro?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Ogni tacca grande vale 200 mL e mezza tacca vale 100 mL, quindi il livello dell\'acqua indica ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Lettura di mezza tacca sul cilindro graduato (metà di 200 è 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' litri e ' + ml + ' millilitri» a quanti millilitri corrispondono? (Attenzione allo 0 alle centinaia!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' litri = ' + (L * 1000) + ' mL, più ' + ml + ' mL = ' + tot + ' mL (non ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Conversione da L a mL dimenticando lo 0 alle centinaia' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Una tanica di acqua minerale conteneva ' + L + ' litri; dopo averne versati ' + drink + ' millilitri, quanti millilitri restano nella tanica?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' litri = ' + (L * 1000) + ' millilitri; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Sottrazione L meno mL: convertire prima in migliaia con prestito' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Osserva il cilindro graduato da 500 mL in figura (ogni tacca grande vale 100 mL): attualmente contiene ' + val + ' mL d\'acqua; quanti mL bisogna «aggiungere» per riempirlo esattamente fino a 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (attenzione: la tacca massima del cilindro è 500 mL, non 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Cilindro da 500 mL scambiato per errore per 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'La mamma vuole versare tutto 1 litro di zuppa in ciotole della capacità di 300 millilitri ciascuna. Quante ciotole servono come minimo per contenere tutta la zuppa?',
        '4 numeri', ['3', '5 numeri', '10 numeri'],
        '1000 ÷ 300 = 3 (ciotole) con resto 100 (mL); per i 100 mL rimasti serve un\'altra ciotola (arrotondamento per eccesso), quindi servono 4 ciotole!',
        { mode: 'fill', trap: 'Divisione della capacità con resto arrotondata per eccesso' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Ordina dal più grande al più piccolo «1 litro e 80 millilitri, 1800 millilitri, 2 litri, 950 millilitri» (tutto esatto per avere il punto):',
        '2 litri > 1800 millilitri > 1 litro e 80 millilitri > 950 millilitri',
        ['2 litri > 1 litro e 80 millilitri > 1800 millilitri > 950 millilitri', '1800 millilitri > 950 millilitri > 2 litri > 1 litro e 80 millilitri', '950 millilitri > 1 litro e 80 millilitri > 1800 millilitri > 2 litri'],
        'Converti tutto in millilitri: 2000 mL > 1800 mL > 1080 mL > 950 mL.',
        { mode: 'mc', trap: '1 litro e 80 millilitri (1080 mL) è minore di 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Problema con espressione) La mamma mescola 1 litro di succo d\'arancia e ' + apple + ' millilitri di succo di mela per fare un punch alla frutta e lo divide tra ' + n + ' bambini; ciascuno beve ' + cup + ' millilitri. Quanti millilitri di punch restano?',
        rem + ' millilitri', [(cup * n) + ' millilitri', tot + ' millilitri', (rem + 250) + ' millilitri'],
        'Quantità totale = 1000 + ' + apple + ' = ' + tot + ' mL; bevuti ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; restano ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' millilitri.',
        { mode: 'word', trap: 'Convertire L in mL, poi sommare, moltiplicare e sottrarre' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Quesito di ragionamento) Il secchio A contiene 2 litri e 400 millilitri d\'acqua e il secchio B contiene 1 litro e 200 millilitri d\'acqua. Quanti millilitri d\'acqua bisogna versare dal secchio A al secchio B affinché entrambi abbiano la stessa quantità d\'acqua?',
        move + ' millilitri', ['1200 millilitri', '1800 millilitri', '400 millilitri'],
        'Il secchio A ha 2400 - 1200 = 1200 mL in più di B; versando metà della differenza in B i due secchi diventano uguali: 1200 ÷ 2 = 600 millilitri (non versare 1200 mL!).',
        { mode: 'word', trap: 'Pareggio spostando solo metà della differenza' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Osserva la bilancia in figura (ogni tacca grande vale 1 kg, ogni tacca piccola vale 100 g): quanti grammi (g) pesa l\'oggetto?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'La lancetta indica ' + Math.floor(g / 1000) + ' kg più ' + ((g % 1000) / 100) + ' tacche piccole = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' chilogrammi (kg) a quanti grammi (g) corrispondono?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 chilogrammo = 1000 grammi, quindi ' + kg + ' chilogrammi = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' chilogrammi e ' + g + ' grammi» a quanti grammi corrispondono?',
        tot + ' grammi', [(kg * 100 + g) + ' grammi', (kg + g) + ' grammi', (tot + 100) + ' grammi'],
        kg + ' chilogrammi = ' + (kg * 1000) + ' grammi, più ' + g + ' grammi = ' + tot + ' grammi.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' grammi a quanti chilogrammi e quanti grammi corrispondono?',
        kg + ' chilogrammi e ' + g + ' grammi', [(kg * 10) + ' chilogrammi e ' + g + ' grammi', kg + ' chilogrammi e ' + (g / 10) + ' grammi', (kg + 1) + ' chilogrammi e ' + g + ' grammi'],
        tot + ' grammi = ' + (kg * 1000) + ' grammi + ' + g + ' grammi = ' + kg + ' chilogrammi e ' + g + ' grammi.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Il peso di uno studente di terza elementare (circa 30 unità)', 'Chilogrammi (kg)', 'Grammi (g)', 'millimetri (mm)', 'Millilitri (mL)'],
        ['Il peso di una fragola (circa 20 unità)', 'Grammi (g)', 'Chilogrammi (kg)', 'Litri (L)', 'Metri (m)'],
        ['Un sacco di riso formato famiglia (5 unità)', 'Chilogrammi (kg)', 'Grammi (g)', 'Centimetri (cm)', 'Millilitri (mL)'],
        ['Il peso di una matita (circa 8 unità)', 'Grammi (g)', 'Chilogrammi (kg)', 'Litri (L)', 'chilometri (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' »: quale unità di misura del peso è più adatta tra parentesi?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per oggetti leggeri (fragola, matita, biscotto) si usano i grammi (g); per oggetti pesanti (peso corporeo, sacco di riso, anguria) si usano i chilogrammi (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' chilogrammi e ' + (g % 1000) + ' grammi');
      return H.mkQ(1, 'Osserva la bilancia da 5 kg nella figura (ogni tacca vale 100 g): quanto pesa questo sacchetto di frutta?',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'La lancetta indica ' + lbl + ' (cioè ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Ogni pacco di farina pesa ' + packG + ' g; quanti di questi pacchi pesano insieme esattamente 1 kg?',
        cnt + ' pacchi', [(cnt * 2) + ' pacchi', (cnt + 1) + ' pacchi', '10 pacchi'],
        '1 kg = 1 000 g; 1 000 ÷ ' + packG + ' = ' + cnt + ' pacchi.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Ogni mela pesa ' + g + ' g, ' + n + ' mele dello stesso peso quanto pesano in totale in grammi?',
        tot + ' grammi', [(tot + g) + ' grammi', (g + n) + ' grammi', (tot - g) + ' grammi'],
        g + ' × ' + n + ' = ' + tot + ' grammi.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Un pacco di zucchero pesa ' + a + ' g, un pacco di sale pesa ' + b + ' g; quanto pesano insieme i due pacchi in chilogrammi e grammi?',
        '1 kg ' + (tot - 1000) + ' grammi', ['1 kg ' + tot + ' grammi', '2 kg ' + (tot - 1000) + ' grammi', (tot - 1000) + ' grammi'],
        a + ' + ' + b + ' = ' + tot + ' g = 1 kg ' + (tot - 1000) + ' grammi.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Da un pacchetto da 1 kg di fagioli rossi si usano ' + sub + ' g per preparare una zuppa dolce; quanti grammi restano?',
        rem + ' grammi', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' grammi', (rem - 100) + ' grammi', (1000 + sub) + ' grammi'],
        '1 000 − ' + sub + ' = ' + rem + ' grammi.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Confronta «1 kg di ferro» e «1 000 g di cotone»: quale dei due pesa di più?',
        'Pesano uguale', ['1 kg di ferro pesa di più', '1 000 g di cotone pesano di più', 'Non si possono confrontare'],
        '1 kg = 1 000 g: che sia ferro o cotone, il peso è esattamente uguale!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'A quanti grammi equivale «mezzo chilogrammo» di carne di maiale?',
        '500 grammi', ['50 grammi', '5 grammi', '250 grammi'],
        '1 kg = 1 000 g, mezzo chilogrammo = 500 g.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' chilogrammi e ' + g + ' g» a quanti grammi equivale? (Attenzione allo 0 alle centinaia!)',
        tot + ' grammi', [(kg * 100 + g) + ' grammi', (kg * 1000 + g * 10) + ' grammi', (kg + g) + ' grammi'],
        kg + ' chilogrammi = ' + (kg * 1000) + ' g, più ' + g + ' grammi = ' + tot + ' g (non dimenticare lo 0 alle centinaia scrivendo ' + (kg * 100 + g) + ' g!).',
        { mode: 'fill', trap: 'Omissione dello 0 alle centinaia nella conversione da kg a g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Un cestino di arance pesa con il cestino ' + tot + ' g; sapendo che il cestino vuoto pesa ' + basket + ' g, qual è il peso netto delle arance in grammi?',
        net + ' grammi', [(tot + basket) + ' grammi', tot + ' grammi', (net - basket) + ' grammi'],
        'Peso netto = peso totale − cestino vuoto = ' + tot + ' − ' + basket + ' = ' + net + ' grammi.',
        { mode: 'fill', trap: 'Calcolo del peso netto pesando con il contenitore' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Mettendo un\'anguria di ' + known + ' g e un grappolo d\'uva sulla bilancia nella figura (ogni tacca vale 100 g), la bilancia mostra il peso totale. Quanto pesa il grappolo d\'uva in grammi?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Peso totale letto sulla bilancia = ' + totG + ' g; peso dell\'uva = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Lettura della bilancia e sottrazione dell\'oggetto noto' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Ordina «2 kg 40 g, 2 400 g, 3 kg, 980 g» dal più leggero al più pesante (punteggio solo se tutto corretto):',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Converti tutto in grammi per confrontare: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) è minore di 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Una borsa riutilizzabile può portare al massimo ' + limitKg + ' kg. Mettendoci dentro ' + n + ' scatole da ' + boxG + ' g di biscotti ciascuna, la borsa sarà sovraccarica? Di quanti grammi supera il limite o quanti grammi si possono ancora aggiungere?',
        'Sì, supera il limite di ' + (totG - limitKg * 1000) + ' grammi',
        ['No, non supera il limite, si possono ancora aggiungere 250 g', 'È esattamente uguale a 2 kg', 'Sì, supera il limite di 450 g'],
        '5 × 450 = 2 250 g > 2 000 g (2 kg), supera il limite di 2 250 − 2 000 = 250 g!',
        { mode: 'mc', trap: 'Per confrontare il peso limite bisogna convertire tutto in grammi' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Il pacco A pesa 1 kg 250 g ed è più leggero del pacco B di ' + diff + ' g. Quanto pesa il pacco B in grammi?',
        b + ' grammi', [(a - diff) + ' grammi', (b + 100) + ' grammi', (a + 1000) + ' grammi'],
        'A è più leggero, quindi B è più pesante; si usa l\'addizione: 1 250 + ' + diff + ' = ' + b + ' g (leggendo «più leggero» non sottrarre per errore!).',
        { mode: 'fill', trap: 'Confronto inverso: con «più leggero» si somma' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Problema con espressione) Una confezione regalo contiene ' + n + ' mele tutte uguali e pesa con la scatola ' + tot + ' g. Sapendo che la scatola vuota pesa ' + box + ' g, quanto pesa in media ogni mela in grammi? (Scrivi l\'espressione con le parentesi)',
        each + ' grammi', [Math.round(tot / n) + ' grammi', (tot - box) + ' grammi', (each + 20) + ' grammi'],
        'Espressione: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' g (non dimenticare di sottrarre il peso della scatola vuota prima di dividere!).',
        { mode: 'word', trap: 'Prima sottrarre la scatola vuota poi dividere in parti uguali (servono le parentesi)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Problema di ragionamento) Su una bilancia, 1 anguria pesa esattamente come 4 mele uguali. Se ogni mela pesa ' + apple + ' g, quanto pesano insieme 1 anguria e 2 mele in grammi?',
        tot + ' grammi', [melon + ' grammi', (apple * 5) + ' grammi', (apple * 8) + ' grammi'],
        '1 anguria + 2 mele = 4 + 2 = peso di 6 mele: ' + apple + ' × 6 = ' + tot + ' g!',
        { mode: 'word', trap: 'Sostituzione di quantità uguali per trovare il peso totale' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Scrivi « ' + d + ' dollari e ' + c + ' decimi» nella forma di prezzo usata nei negozi di Hong Kong (con due cifre decimali):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 decimo = 10 centesimi = $0.10, quindi ' + d + ' dollari e ' + c + ' decimi si scrive ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Sul cartellino del prezzo c\'è scritto «$' + d + '.' + c + ' 0», cioè quanti dollari e quanti decimi?',
        d + ' dollari e ' + c + ' decimi', [d + ' dollari e ' + (c * 10) + ' decimi', c + ' dollari e ' + d + ' decimi', d + ' dollari e ' + c + ' centesimi'],
        'La prima cifra dopo il punto decimale indica i «decimi», quindi è ' + d + ' dollari e ' + c + ' decimi.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Una penna a sfera costa ' + d1 + ' dollari e ' + c1 + ' decimi, un quaderno costa ' + d2 + ' dollari e ' + c2 + ' decimi, quanto bisogna pagare in totale in dollari?',
        tot.toFixed(1) + ' €', [H.rd(tot + 1, 1).toFixed(1) + ' €', H.rd(tot - 1, 1).toFixed(1) + ' €', H.rd(tot + 0.2, 1).toFixed(1) + ' €'],
        'Somma dollari con dollari e decimi con decimi: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' euro.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Calcolo: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' decimi + ' + c2 + ' decimi = ' + (c1 + c2) + ' decimi (con riporto di 1 dollaro e restano ' + (c1 + c2 - 10) + ' decimi), totale $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Calcolo: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' decimi non bastano per sottrarre ' + c2 + ' decimi, si cambia 1 dollaro in 10 decimi: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Quante monete da «50 centesimi ($0.50)» formano esattamente ' + dollars + ' dollari?',
        (dollars * 2) + ' mele', [dollars + ' mele', (dollars * 5) + ' mele', (dollars * 10) + ' mele'],
        '2 monete da 50 centesimi = 1 dollaro, quindi ' + dollars + ' dollari richiedono ' + dollars + ' × 2 = ' + (dollars * 2) + ' monete da 50 centesimi.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Una banconota da ' + note + ' dollari di Hong Kong si può cambiare esattamente con quante banconote da ' + small + ' dollari?',
        cnt + ' adesivi', [(cnt * 2) + ' adesivi', (cnt + 1) + ' adesivi', (cnt - 1) + ' adesivi'],
        note + ' ÷ ' + small + ' = ' + cnt + ' adesivi.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Nel portafoglio ci sono ' + n5 + ' monete da 5 dollari, ' + n2 + ' da 2 dollari e ' + n50c + ' monete da 50 centesimi; quanti dollari ci sono in totale?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Per comprare un libro di favole che costa $' + price.toFixed(2) + ' con una banconota da 50 dollari, quanto resto bisogna ricevere in dollari?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'La stessa borraccia nel negozio A costa $' + p1.toFixed(2) + ', e nel negozio B costa $' + p2.toFixed(2) + '. Quanti dollari costa in meno nel negozio B rispetto al negozio A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Tra le monete legali attualmente in circolazione a Hong Kong, quale valore NON esiste?',
        '3 dollari', ['2 dollari', '5 decimi', '10 euro'],
        'Le monete in circolazione a Hong Kong sono da 10 centesimi, 20 centesimi, 50 centesimi, 1 dollaro, 2 dollari, 5 dollari, 10 dollari; non esiste la moneta da 3 dollari.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Sofia ha comprato una crostatina all\'uovo a $' + a.toFixed(2) + ', un succo di frutta a $' + b.toFixed(2) + ' e del pane a $' + c.toFixed(2) + ', quanto deve pagare in totale in dollari?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Per comprare uno zaino che costa $' + price.toFixed(2) + ' pagando con una banconota da 100 dollari, quanto resto si riceve in dollari? (Attenzione al cambio di 1 dollaro in decimi!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Scrivi $100 come $100.00 e fai il prestito di 1 dollaro: $100.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Non calcolare per errore $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Errore nel prestito di 1 dollaro sottraendo dollari e decimi da dollari interi' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Un album da disegno costa ' + a + ' dollari, una scatola di matite colorate costa $' + b.toFixed(2) + ', quanto costano in totale i due oggetti in dollari?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dollari equivale a $' + a + '.00; allinea i punti decimali e somma: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Mancato allineamento del punto decimale tra dollari interi e dollari con decimi' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Un modellino giocattolo costa $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' ora ha solo $' + have.toFixed(2) + ', quanti dollari gli mancano per poterlo comprare?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Mancano = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Prestito tra dollari e decimi per calcolare l\'importo mancante' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Listino del bar della scuola: panino $12.80, cioccolata calda $9.50, insalata $25.00. Lorenzo ha comprato solo un panino e una cioccolata calda; quanto deve pagare in totale in dollari?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Il prezzo dell\'insalata è un dato superfluo; totale = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Dati superflui nel listino prezzi' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Scrivi « ' + d + ' dollari e ' + c + ' decimi» come prezzo, Leonardo ha scritto «$' + d + '.0' + c + ' », è scritto correttamente? Come si dovrebbe scrivere?',
        'Sbagliato, si deve scrivere $' + d + '.' + c + '0',
        ['Giusto, è proprio $' + d + '.0' + c, 'Sbagliato, si deve scrivere $' + d + '.00' + c, 'Sbagliato, si deve scrivere $0. ' + d + c],
        c + ' decimi = ' + (c * 10) + ' centesimi, va scritto al posto dei decimi come $' + d + '.' + c + '0($' + d + '.0' + c + ' è ' + c + ' centesimi!).',
        { mode: 'mc', trap: 'Scambio tra decimi e centesimi ($X.0Y vs $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Per la cancelleria servono in totale $' + price.toFixed(2) + ', Chiara ha pagato con due banconote da 20 dollari; quanto resto deve ricevere in dollari?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Con due banconote da 20 dollari ha pagato $40.00; resto = $40.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Calcolo del pagamento totale con più banconote' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Problema con espressione) Offerta del supermercato: «Sconto di $5 spendendo almeno $50». La mamma ha comprato $28.50 di frutta e $26.80 di latte fresco e paga con una banconota da 100 dollari; quanto resto deve ricevere in dollari? (Scrivi l\'espressione con le parentesi)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Espressione: 100 − (28.50 + 26.80 − 5) = 100 − 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Sconto su soglia di spesa e resto da 100 dollari con decimali' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema con espressione) Ogni scatola di cioccolatini costa $' + p.toFixed(2) + ', papà ha comprato 2 confezioni e ha pagato con una banconota da $50. Quanto resto deve ricevere?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 confezioni costano $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; resto: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Somma di due articoli dello stesso prezzo e resto' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Osserva le due rette A e B nella figura: quale relazione c\'è tra loro?',
        'Sono parallele tra loro (formano una coppia di rette parallele)', ['Sono perpendicolari tra loro', 'Si intersecano formando un angolo acuto', 'Sono linee curve'],
        'Le rette A e B, comunque prolungate da entrambe le parti, non si incontrano mai e mantengono sempre la stessa distanza perpendicolare: sono quindi una coppia di rette parallele.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Nella figura, due rette si intersecano formando un angolo retto (90°). Come si chiamano queste due rette?',
        'Rette perpendicolari', ['Rette parallele (parallele tra loro)', 'Linea curva', 'Linee curve'],
        'Due rette che si intersecano formando un angolo retto si chiamano «rette perpendicolari»; solo quelle che non si incontrano mai si chiamano «rette parallele».',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Sullo stesso piano, quale delle seguenti affermazioni definisce con maggiore precisione «una coppia di rette parallele»?',
        'Due rette che non si incontrano mai e la cui distanza perpendicolare è sempre uguale in ogni punto',
        ['Due segmenti che al momento non si toccano sono già rette parallele', 'Due segmenti che devono avere esattamente la stessa lunghezza', 'Due rette che devono essere disposte in orizzontale'],
        'La caratteristica fondamentale delle rette parallele è che «prolungate all\'infinito non si incontrano mai» e «la distanza perpendicolare è sempre uguale», indipendentemente dalla lunghezza o dall\'essere orizzontali.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['I due binari di un tratto rettilineo della metropolitana', 'I due bordi diritti superiore e inferiore di un righello', 'Le strisce bianche diritte di un attraversamento pedonale', 'I bordi superiore e inferiore di una lavagna rettangolare']);
      return H.mkQ(1, 'Quale dei seguenti esempi della vita quotidiana rappresenta meglio le «rette parallele»?',
        good, ['Le due lame aperte di un paio di forbici', 'La lancetta delle ore e quella dei minuti di un orologio alle 3 in punto', 'I due tratti della lettera maiuscola «V»'],
        good + ' hanno sempre la stessa distanza tra loro e non si incontrano mai, quindi sono un esempio di rette parallele.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Quante coppie di lati opposti paralleli ha un rettangolo?',
        '2 coppie', ['1 coppia', '4 coppie', '0 coppie'],
        'Un rettangolo ha 1 coppia di lati paralleli «sopra e sotto» e 1 coppia «a sinistra e a destra», per un totale di 2 coppie di lati opposti paralleli.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Osserva il trapezio nella figura: quante coppie di lati paralleli ha in totale e quali sono?',
        'Solo 1 coppia (il lato superiore A e il lato inferiore C)', ['2 coppie (A con C e B con D)', '4 coppie', 'Nessun lato parallelo'],
        'Un trapezio ha una sola coppia di lati opposti paralleli (A // C); i due lati obliqui B e D, prolungati verso l\'alto, finirebbero per incontrarsi.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Al massimo, quante coppie di lati paralleli può avere un triangolo?',
        '0 coppie (nessun lato parallelo)', ['1 coppia', '2 coppie', '3 coppie'],
        'In un triangolo qualsiasi due lati si incontrano sempre in un vertice, quindi non può mai avere lati paralleli!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Quante coppie di lati opposti paralleli ha un «esagono regolare»?',
        '3 coppie', ['2 coppie', '6 coppie', '1 coppia'],
        'Un esagono regolare ha 6 lati paralleli a due a due (quelli opposti), per un totale di 6 ÷ 2 = 3 coppie di lati paralleli.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'La retta A e la retta B sono parallele tra loro. Se all\'estremità sinistra la distanza perpendicolare tra le due rette è ' + d + ' cm, spostandosi di 20 cm verso destra, qual è la distanza perpendicolare tra le due rette in cm?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Le rette parallele sono sempre equidistanti: per quanto ci si sposti verso destra, la distanza perpendicolare rimane ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Per tracciare con precisione una retta parallela a una retta data, quali strumenti geometrici si usano di solito facendoli scorrere insieme?',
        'Un righello e una squadra', ['Solo un compasso', 'Solo una gomma', 'Solo un goniometro'],
        'Appoggiando un lato dell\'angolo retto della squadra al righello e facendola scorrere, si possono tracciare con precisione rette parallele.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Tra le seguenti lettere maiuscole in stampatello, quale contiene una coppia di «linee parallele»?',
        good, ['L', 'T', 'V'],
        'La lettera ' + good + ' contiene tratti paralleli tra loro; L e T hanno solo linee perpendicolari, mentre i due lati di V si incontrano.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Due rette inclinate di 45° verso l\'alto a destra mantengono sempre la stessa distanza tra loro. Sono rette parallele?',
        'Sì, le rette parallele possono essere orizzontali, verticali o inclinate in qualsiasi direzione',
        ['No, le rette parallele devono essere orizzontali', 'No, le rette oblique non sono mai parallele', 'Solo le rette verticali sono parallele'],
        'Purché sullo stesso piano non si incontrino mai, qualsiasi direzione (orizzontale, verticale o obliqua) può formare rette parallele!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Osserva i due segmenti verdi nella figura: al momento non si intersecano. Sono paralleli? Perché?',
        'No, perché la distanza tra i due lati si restringe via via e, prolungandoli verso destra, si intersecheranno sicuramente',
        ['Sì, perché nella figura le due linee non si toccano', 'Sì, perché sono entrambe rette', 'Non è possibile stabilirlo'],
        'Per capire se sono parallele bisogna vedere se, prolungandole all\'infinito, si incontrano! La figura è più larga a sinistra e più stretta a destra, quindi prolungandole si incontreranno: non sono parallele!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Confondere segmenti corti che non si intersecano ancora con rette parallele' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Il segmento A è lungo 3 cm e il segmento B è lungo 10 cm; entrambi sono orizzontali e distano sempre 4 cm l\'uno dall\'altro. Sono paralleli tra loro?',
        'Sono paralleli tra loro (il parallelismo non dipende dalla lunghezza dei segmenti)', ['Non sono paralleli, perché non hanno la stessa lunghezza', 'Non sono paralleli, perché uno è troppo corto', 'Possono essere considerati solo perpendicolari'],
        'Il parallelismo dipende solo dall\'avere la stessa direzione e dal non incontrarsi mai se prolungati, non dalla lunghezza dei due segmenti!',
        { mode: 'mc', trap: 'Credere erroneamente che i segmenti paralleli debbano avere la stessa lunghezza' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Sullo stesso piano, la retta A è perpendicolare alla retta C e anche la retta B è perpendicolare alla retta C (A e B sono rette distinte). Qual è la relazione tra la retta A e la retta B?',
        'Sono parallele', ['Sono perpendicolari tra loro', 'Si intersecano formando un angolo acuto', 'Non hanno alcuna relazione'],
        'Sullo stesso piano, due rette entrambe perpendicolari a una stessa retta sono necessariamente «parallele tra loro» (proprio come i due montanti verticali di una scala a pioli, entrambi perpendicolari ai pioli).',
        { mode: 'mc', trap: 'Due rette perpendicolari a una terza retta sono sempre parallele tra loro' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'La distanza perpendicolare tra due rette parallele è ' + d + ' cm. Se tra le due rette parallele si traccia un «segmento obliquo» che le collega, come sarà sicuramente la sua lunghezza?',
        'Maggiore di ' + d + ' cm', ['Uguale a ' + d + ' cm', 'Minore di ' + d + ' cm', 'È sicuramente ' + (d * 2) + ' cm'],
        'Tra due rette parallele, «il segmento perpendicolare è il più corto»: qualsiasi segmento obliquo che le collega è sicuramente più lungo di ' + d + ' cm (la distanza perpendicolare)!',
        { mode: 'mc', trap: 'Tra rette parallele il segmento perpendicolare è il più corto' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Nella lettera maiuscola «E», i tre segmenti orizzontali (superiore, centrale e inferiore) sono tutti paralleli tra loro. Quante coppie di segmenti paralleli possono formare in tutto?',
        '3 coppie (superiore-centrale, centrale-inferiore, superiore-inferiore)', ['1 coppia', '2 coppie', '6 coppie'],
        'Accoppiando a due a due 3 rette parallele tra loro — la 1ª con la 2ª, la 2ª con la 3ª e la 1ª con la 3ª — si ottengono 3 coppie!',
        { mode: 'mc', trap: '3 rette parallele formano 3 coppie, non 2 coppie' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Tra due rette parallele orizzontali vengono tracciati 3 segmenti perpendicolari che collegano la retta superiore e quella inferiore. Che relazione c\'è tra la lunghezza e la posizione di questi 3 segmenti?',
        'Hanno esattamente la stessa lunghezza e sono paralleli tra loro',
        ['Hanno lunghezze diverse, ma sono paralleli tra loro', 'Hanno la stessa lunghezza, ma si intersecano tra loro', 'Solo quello centrale è il più lungo'],
        'Le rette parallele sono sempre equidistanti, e i segmenti entrambi perpendicolari alla retta di base sono paralleli tra loro; quindi i 3 segmenti perpendicolari hanno la stessa lunghezza e sono paralleli!',
        { mode: 'mc', trap: 'Tutti i segmenti perpendicolari tra rette parallele hanno la stessa lunghezza e sono paralleli' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Domanda di ragionamento) Sullo stesso piano, incrociando tra loro «due coppie di rette parallele con direzioni diverse», che tipo di figura sarà «sicuramente» il quadrilatero delimitato al centro?',
        'Parallelogramma', ['Trapezio', 'Quadrato', 'Triangolo'],
        'Il quadrilatero delimitato ha esattamente «due coppie di lati opposti paralleli», quindi è sicuramente un parallelogramma (se le due coppie sono perpendicolari sarà un rettangolo o un quadrato, che sono comunque parallelogrammi)!',
        { mode: 'mc', trap: 'L\'intersezione di due coppie di rette parallele forma sempre un parallelogramma' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Domanda di ragionamento) In un pentagono regolare, quante coppie di lati paralleli ci sono in totale? (Attenzione ai poligoni regolari con un numero dispari di lati!)',
        '0 coppie (nessun lato parallelo)', ['1 coppia', '2 coppie', '5 coppie'],
        'Solo i poligoni regolari con un numero «pari» di lati (quadrato, esagono regolare, ottagono regolare…) hanno lati opposti paralleli; un pentagono regolare non ha nessuna coppia di lati paralleli!',
        { mode: 'mc', trap: 'I poligoni regolari con un numero dispari di lati non hanno lati opposti paralleli' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Quale delle seguenti caratteristiche appartiene sempre a un «parallelogramma»?',
        'Ha due coppie di lati opposti paralleli e i lati opposti hanno la stessa lunghezza',
        ['Ha solo una coppia di lati opposti paralleli', 'Tutti e quattro i lati devono avere la stessa lunghezza', 'Tutti e quattro gli angoli devono essere retti'],
        'Un parallelogramma ha due coppie di lati opposti paralleli e uguali e gli angoli opposti uguali; non ha necessariamente angoli retti né tutti i lati uguali.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Come si chiama un quadrilatero che ha «una sola coppia di lati opposti paralleli»?',
        'Trapezio', ['Parallelogramma', 'Rettangolo', 'Quadrato'],
        'Un quadrilatero con una sola coppia di lati opposti paralleli è un trapezio.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'In un parallelogramma, due lati adiacenti misurano rispettivamente ' + a + ' cm e ' + b + ' cm; quanto misurano rispettivamente gli altri due lati in cm?',
        a + ' cm e ' + b + ' cm', [a + ' cm e ' + a + ' cm', b + ' cm e ' + b + ' cm', (a + b) + ' cm e ' + b + ' cm'],
        'I lati opposti di un parallelogramma sono uguali, quindi i due lati opposti misurano rispettivamente ancora ' + a + ' cm e ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Due lati adiacenti di un parallelogramma misurano rispettivamente ' + a + ' centimetri e ' + b + ' centimetri; qual è la lunghezza totale dei suoi quattro lati (il perimetro) in centimetri?',
        p + ' centimetri', [(a + b) + ' centimetri', (a * b) + ' centimetri', (2 * a + b) + ' centimetri'],
        'I lati opposti sono uguali, quindi la lunghezza totale è = (' + a + ' + ' + b + ') × 2 = ' + p + ' centimetri.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Quanti angoli retti ci sono in un «trapezio rettangolo»?',
        '2 monete', ['1 moneta', '3', '4 numeri'],
        'Nel trapezio le due basi sono parallele: se un lato obliquo è perpendicolare a una base, forma necessariamente un angolo retto sia con la base superiore sia con quella inferiore, per un totale di 2 angoli retti!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Oltre ad avere una sola coppia di lati opposti paralleli, quale altra proprietà particolare ha un «trapezio isoscele»?',
        'I due lati obliqui non paralleli hanno la stessa lunghezza', ['La base minore e la base maggiore hanno la stessa lunghezza', 'Tutti e quattro i lati hanno la stessa lunghezza', 'Tutti e quattro gli angoli sono retti'],
        'Nel trapezio isoscele i due lati obliqui hanno la stessa lunghezza (ma le due basi non possono essere uguali, altrimenti diventerebbe un parallelogramma!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Secondo la classificazione della matematica della scuola primaria di Hong Kong, quale dei seguenti quadrilateri «appartiene» alla famiglia dei parallelogrammi?',
        'Sia il rettangolo sia il quadrato appartengono ai parallelogrammi',
        ['Solo le figure inclinate sono parallelogrammi, il rettangolo no', 'Il trapezio appartiene ai parallelogrammi', 'Solo il quadrato vi appartiene, il rettangolo no'],
        'Sia il rettangolo sia il quadrato hanno due coppie di lati opposti paralleli, quindi soddisfano pienamente la definizione di parallelogramma!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Leonardo vuole costruire un parallelogramma con 4 cannucce; quale delle seguenti serie di lunghezze «può» formare un parallelogramma?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'I lati opposti di un parallelogramma devono essere uguali, quindi servono due coppie di cannucce di uguale lunghezza (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Volendo costruire un «trapezio isoscele», quale delle seguenti serie di lunghezze dei lati è la più adatta?',
        'Base minore 5 cm, base maggiore 9 cm, due lati obliqui di 6 cm ciascuno',
        ['Base minore 7 cm, base maggiore 7 cm, due lati obliqui di 6 cm ciascuno', 'Tutti e quattro i lati di 6 cm', 'Base minore 5 cm, base maggiore 9 cm, due lati obliqui di 4 cm e 7 cm'],
        'Un trapezio isoscele deve avere «i due lati obliqui uguali» e «le due basi di lunghezza diversa» (se le due basi fossero entrambe di 7 cm, diventerebbe un parallelogramma!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'In un trapezio, come si chiamano i due lati opposti paralleli?',
        'Base superiore e base inferiore', ['I due lati obliqui', 'Diagonali', 'Altezza e ipotenusa'],
        'In un trapezio, i due lati opposti paralleli sono la «base superiore» e la «base inferiore» (anche se il trapezio è ruotato in orizzontale, i lati paralleli restano le basi!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'I cancelli estensibili e gli appendiabiti pieghevoli sono spesso progettati con una griglia a «parallelogramma»: quale proprietà del parallelogramma sfruttano?',
        'Si deforma facilmente tirandolo (non è rigido)', ['Non si deforma mai (è rigido)', 'Ha una sola coppia di lati paralleli', 'I quattro angoli sono sempre retti'],
        'Il triangolo è rigido e non si deforma; il parallelogramma si deforma e si estende facilmente, quindi è adatto per i cancelli estensibili.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Quanti lati e quanti angoli hanno sia il parallelogramma sia il trapezio?',
        '4 lati, 4 angoli', ['3 lati, 3 angoli', '4 lati, 2 angoli', '5 lati, 5 angoli'],
        'Entrambi sono quadrilateri, quindi ciascuno ha 4 lati dritti e 4 angoli.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Sul geopiano è stato formato un rettangolo (base superiore di 5 quadretti, base inferiore di 5 quadretti). Se si sposta solo l\'elastico in alto a destra di 2 quadretti verso destra (ottenendo base superiore 7 e base inferiore 5), quale quadrilatero si forma?',
        'Trapezio rettangolo', ['Parallelogramma', 'Quadrato', 'Rombo'],
        'La base superiore e quella inferiore restano parallele ma non hanno più la stessa lunghezza (7 ≠ 5), e a sinistra rimangono due angoli retti: quindi diventa un «trapezio rettangolo»!',
        { mode: 'mc', trap: 'Spostare un singolo vertice sul geopiano trasforma il parallelogramma in trapezio' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Quanti angoli retti può avere «al massimo» un trapezio?',
        '2 monete', ['1 moneta', '3', '4 numeri'],
        'Se un quadrilatero ha 3 angoli retti, anche il 4° angolo deve essere retto e diventa un rettangolo (due coppie di lati paralleli, non più un trapezio!). Quindi un trapezio può avere al massimo 2 angoli retti!',
        { mode: 'mc', trap: 'Un trapezio non può avere 3 o 4 angoli retti' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Quanti lati della stessa lunghezza può avere «al massimo» un trapezio?',
        '3 lati', ['2 lati', '4 lati', '0 lati'],
        'Se tutti e 4 i lati sono uguali, è un rombo o un quadrato (due coppie di lati paralleli, non è un trapezio); ma un trapezio isoscele con «base superiore = lato obliquo sinistro = lato obliquo destro» può avere 3 lati uguali!',
        { mode: 'mc', trap: 'Un trapezio ha al massimo 3 lati uguali (con 4 diventa un rombo)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Ruotando un trapezio di 90° in orizzontale, i due lati paralleli si trovano a sinistra e a destra. È ancora un trapezio?',
        'Sì, la forma di una figura non cambia quando la si ruota', ['No, i lati paralleli di un trapezio devono stare in alto e in basso', 'Diventa un parallelogramma', 'Diventa un rettangolo'],
        'Finché ha «una sola coppia di lati paralleli», di qualsiasi angolo lo si ruoti, resta sempre un trapezio!',
        { mode: 'mc', trap: 'La forma di una figura non cambia dopo la rotazione' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Inclinando un telaio rettangolare per trasformarlo in un parallelogramma generico, come cambiano le lunghezze dei quattro lati e i quattro angoli?',
        'La lunghezza dei quattro lati non cambia; i quattro angoli retti diventano due angoli acuti e due angoli ottusi',
        ['I quattro lati diventano più corti; i quattro angoli restano retti', 'I lati opposti non sono più uguali; diventa un trapezio', 'I quattro lati diventano più lunghi; compaiono due angoli retti'],
        'La lunghezza dei lati del telaio non cambia, quindi i lati opposti restano uguali e paralleli; però i 4 angoli di 90° diventano 2 angoli acuti e 2 angoli ottusi.',
        { mode: 'mc', trap: 'Inclinando il telaio i lati non cambiano ma gli angoli sì' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Tra «quadrato, rettangolo, parallelogramma generico, trapezio rettangolo, trapezio isoscele», quante figure hanno «due coppie di lati paralleli»? (punteggio solo se completamente esatto)',
        '3 tipi (quadrato, rettangolo, parallelogramma generico)', ['1 tipo (solo il parallelogramma generico)', '2 tipi (rettangolo e quadrato)', 'Tutti e 5 i tipi'],
        'Entrambi i trapezi hanno una sola coppia di lati paralleli; quadrato, rettangolo e parallelogramma generico sono 3 tipi con due coppie di lati paralleli.',
        { mode: 'mc', trap: 'Classificando i quadrilateri si rischia di dimenticare quadrato e rettangolo' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Problema) Un trapezio isoscele ha la base superiore lunga ' + top + ' cm, la base inferiore lunga ' + bot + ' cm e un lato obliquo lungo ' + leg + ' cm. Usando un nastro lungo 30 cm per circondare tutto il contorno di questo trapezio isoscele, il nastro basta? Quanti cm avanzano o mancano?',
        'Bastano, avanzano ' + (30 - p) + ' cm', ['Non basta, mancano ' + (30 - p) + ' cm', 'Bastano, avanzano ' + (30 - top - bot - leg) + ' cm', 'Basta esattamente'],
        'I due lati obliqui del trapezio isoscele misurano entrambi ' + leg + ' cm, perimetro = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, avanzano 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Per il perimetro del trapezio isoscele vanno sommati entrambi i lati obliqui' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Quesito di ragionamento) Da un trapezio con base superiore di ' + top + ' cm, base inferiore di ' + bot + ' cm e lato obliquo sinistro di ' + leg + ' cm, si fa un taglio parallelo al lato obliquo sinistro per dividerlo in un parallelogramma e un triangolo. Quanto è lunga la base di questo triangolo in cm?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Il parallelogramma ricavato ha entrambe le basi di ' + top + ' cm, quindi la parte restante della base inferiore originale (cioè la base del triangolo) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Relazione tra le basi dividendo un trapezio in parallelogramma e triangolo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Osserva le lunghezze dei tre lati del triangolo nella figura: che tipo di triangolo è?',
        'Triangolo equilatero', ['Triangolo scaleno', 'Triangolo rettangolo', 'Triangolo ottusangolo'],
        'Tutti e tre i lati misurano ' + s + ' cm (tre lati congruenti), quindi è un triangolo equilatero.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Osserva le lunghezze dei lati del triangolo nella figura: che tipo di triangolo è?',
        'Triangolo isoscele', ['Triangolo equilatero', 'Triangolo scaleno', 'Triangolo rettangolo'],
        'Ha due lati di uguale lunghezza (ciascuno di ' + leg + ' cm) e l\'altro diverso, quindi è un triangolo isoscele.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Osserva la figura: questo triangolo ha un angolo retto e tre lati di lunghezze tutte diverse (6 cm, 8 cm, 10 cm). Come si chiama?',
        'Triangolo rettangolo', ['Triangolo equilatero', 'Triangolo isoscele', 'Triangolo rettangolo isoscele'],
        'Ha un angolo retto e tre lati diversi, quindi è un triangolo rettangolo (non isoscele).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Osserva la figura: questo triangolo ha un angolo retto e i due lati che formano l\'angolo retto misurano entrambi ' + s + ' cm. Quali due caratteristiche di triangolo possiede contemporaneamente?',
        'Triangolo rettangolo isoscele (è sia isoscele sia rettangolo)',
        ['Triangolo rettangolo equilatero', 'Triangolo rettangolo scaleno', 'Solo triangolo isoscele, non triangolo rettangolo'],
        'Avendo sia due lati uguali sia un angolo retto, si chiama «triangolo rettangolo isoscele».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Un triangolo equilatero ha un lato lungo ' + s + ' centimetri, qual è il suo perimetro in centimetri?',
        p + ' centimetri', [(s * 4) + ' centimetri', (s * 2) + ' centimetri', (s + 3) + ' centimetri'],
        'Il triangolo equilatero ha tre lati uguali: ' + s + ' × 3 = ' + p + ' centimetri.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Con un filo di ferro lungo ' + p + ' cm si forma esattamente un triangolo equilatero: quanto è lungo ogni lato in cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Lato = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Un triangolo isoscele ha la base lunga ' + base + ' cm e un lato obliquo lungo ' + leg + ' cm, qual è il suo perimetro in cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Entrambi i lati obliqui misurano ' + leg + ' cm, perimetro = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Un triangolo isoscele ha il perimetro di ' + p + ' cm e la base lunga ' + base + ' cm: quanto è lungo ciascun lato obliquo in cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Lato obliquo = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'I telai delle biciclette e le strutture d\'acciaio dei ponti hanno spesso forme a «triangolo»: quale proprietà del triangolo sfruttano?',
        'È robusto e non si deforma facilmente (è rigido)', ['Si allunga e si accorcia facilmente', 'I tre lati hanno sempre la stessa lunghezza', 'Ha sempre un angolo retto'],
        'Una volta fissate le lunghezze dei tre lati, la forma del triangolo non può cambiare: ha un\'altissima stabilità.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Quale proprietà hanno i tre angoli interni di un triangolo equilatero?',
        'Tutti e tre gli angoli sono uguali (tutti acuti)', ['Ha un angolo retto e due angoli acuti', 'Ha un angolo ottuso e due angoli acuti', 'I tre angoli hanno ampiezze diverse'],
        'Il triangolo equilatero ha tre lati uguali e tre angoli completamente uguali (tutti angoli acuti di 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Quale gruppo di lunghezze dei lati forma un «triangolo scaleno»?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'I tre lati 5, 7 e 9 hanno lunghezze tutte diverse, quindi è un triangolo scaleno.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Sul tavolo ci sono quattro cannucce da 4 cm, 7 cm, 7 cm e 10 cm. Per sceglierne 3 e formare un triangolo isoscele, quali si possono scegliere?',
        'Scegliere 7 cm, 7 cm e 4 cm (oppure 7 cm, 7 cm e 10 cm)',
        ['Scegliere 4 cm, 7 cm e 10 cm', 'Bisogna usarle tutte e 4 insieme', 'Non è possibile formare un triangolo isoscele'],
        'Bisogna prendere le due cannucce uguali da 7 cm come lati obliqui, abbinate a 4 cm oppure 10 cm come base (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Secondo la definizione di classificazione della matematica primaria di Hong Kong, quale affermazione è «corretta»?',
        'Tutti i triangoli equilateri sono anche triangoli isosceli',
        ['I triangoli equilateri non appartengono ai triangoli isosceli', 'Tutti i triangoli isosceli sono triangoli equilateri', 'Un triangolo equilatero può essere un triangolo rettangolo'],
        'Il triangolo isoscele è definito come un triangolo con «almeno due lati uguali»; il triangolo equilatero ha tre lati uguali, quindi soddisfa «almeno due lati uguali» e rientra sicuramente nei triangoli isosceli!',
        { mode: 'mc', trap: 'Definizione inclusiva: il triangolo equilatero è un caso particolare di isoscele' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Quanti angoli retti può avere «al massimo» un triangolo?',
        '1 moneta', ['2 monete', '3', '0'],
        'Se avesse 2 angoli retti, due lati sarebbero paralleli e non si incontrerebbero mai per formare il terzo vertice (e la somma degli angoli supererebbe 180°), quindi può avere al massimo 1 angolo retto!',
        { mode: 'mc', trap: 'Un triangolo ha al massimo 1 angolo retto' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Sofia dice: «Riesco a disegnare un "triangolo rettangolo equilatero".» Sei d\'accordo? Perché?',
        'Non sono d\'accordo: i tre angoli di un triangolo equilatero sono uguali (tutti acuti), quindi non può avere un angolo retto',
        ['Sono d\'accordo: raddrizzando un triangolo equilatero si ottiene un angolo retto', 'Sono d\'accordo: tagliando un quadrato a metà si ottiene un triangolo rettangolo equilatero', 'Non sono d\'accordo: il triangolo equilatero ha un angolo ottuso'],
        'Tagliando un quadrato a metà si ottiene un triangolo rettangolo «isoscele» (l\'ipotenusa è più lunga dei cateti), non certo un triangolo rettangolo equilatero! Un triangolo equilatero ha sempre tre angoli acuti di 60°!',
        { mode: 'mc', trap: 'Confusione tra triangolo rettangolo isoscele e triangolo rettangolo equilatero' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Quale gruppo di lunghezze di cannucce «non può» formare un triangolo? (Attenzione alla somma dei due lati più corti!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8: la somma dei due lati più corti non raggiunge il lato più lungo, quindi non si chiudono per formare un triangolo!',
        { mode: 'mc', trap: 'La somma dei due lati più corti deve essere maggiore del terzo lato' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Unendo alle estremità tre cannucce lunghe 4 cm, 5 cm e 9 cm, si riesce a formare un triangolo?',
        'No, perché 4 + 5 = 9: si appiattiscono su una sola linea retta',
        ['Sì, formano un triangolo scaleno', 'Sì, formano un triangolo rettangolo', 'Sì, formano un triangolo isoscele'],
        'La somma dei due lati più corti deve essere «strettamente maggiore» del terzo lato (con 4 + 5 = 9 si appiattiscono in una linea retta e non formano un triangolo!).',
        { mode: 'mc', trap: 'Quando la somma dei due lati più corti è uguale al terzo lato non si forma un triangolo' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'In un triangolo isoscele due lati misurano 3 cm e 7 cm: qual è il perimetro di questo triangolo isoscele in cm? (Verifica con attenzione se si può formare!)',
        '17 cm', ['13 cm', 'Vanno bene sia 13 cm sia 17 cm', '10 cm'],
        'Se i lati obliqui fossero 3 cm: 3 + 3 = 6 < 7, non formano un triangolo! Quindi i lati obliqui devono essere 7 cm, i tre lati sono 7, 7 e 3, e il perimetro = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Perimetro del triangolo isoscele con due lati: usare la disuguaglianza triangolare per escludere soluzioni impossibili' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Problema) Si scioglie un filo di ferro che forma esattamente un quadrato di lato ' + sqS + ' cm e lo si piega per formare un triangolo equilatero. Quanto misura il lato di questo triangolo equilatero in cm?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Lunghezza totale del filo = ' + sqS + ' × 4 = ' + p + ' cm; lato del triangolo equilatero = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Conservazione del perimetro tra figure diverse' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Quesito) Una busta nasconde un triangolo, lasciando visibile solo «un angolo acuto». Che tipo di triangolo può essere?',
        'Può essere acutangolo, rettangolo o ottusangolo',
        ['È sicuramente un triangolo acutangolo', 'È sicuramente un triangolo equilatero', 'Non è sicuramente un triangolo ottusangolo'],
        'Ogni triangolo ha almeno 2 angoli acuti! Quindi vedendo 1 solo angolo acuto non si possono determinare gli altri due: tutti e tre i tipi sono possibili!',
        { mode: 'mc', trap: 'Ogni triangolo ha almeno due angoli acuti' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Cancello della scuola', 'Cortile', 'biblioteca', 'Aula di musica', 'Gazebo', 'Mensa', 'Aula di arte', 'Aula magna', 'Giardino'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'nord'], [7, 'sud'], [5, 'est'], [3, 'ovest']]);
      return H.mkQ(1, 'Osserva la mappa della scuola nella figura: « ' + m.items[pack[0]] + ' » rispetto a « ' + m.items[4] + ' » in che direzione si trova?',
        pack[1], ['nord', 'sud', 'est', 'ovest'].filter(function (x) { return x !== pack[1]; }),
        'prendendo ' + m.items[4] + ' come centro, ' + m.items[pack[0]] + ' si trova a ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'nord'], [7, 'sud'], [5, 'est'], [3, 'ovest']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Osserva la figura: qual è il luogo situato a « ' + m.items[4] + ' » — qual è il luogo 【 ' + pack[1] + ' 】?',
        m.items[pack[0]], bads,
        'Da ' + m.items[4] + ' e guardando verso ' + pack[1] + ' È proprio ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Su una mappa standard, se in alto c\'è il «Nord», quali direzioni si trovano esattamente a sinistra e a destra?',
        'A sinistra c\'è l\'Ovest, a destra c\'è l\'Est', ['A sinistra c\'è l\'Est, a destra c\'è l\'Ovest', 'A sinistra c\'è il Sud, a destra c\'è il Nord', 'A sinistra c\'è il Nord, a destra c\'è il Sud'],
        'Regola della mappa standard: «Nord in alto, Sud in basso, Ovest a sinistra, Est a destra».', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['est', 'ovest'], ['ovest', 'est'], ['nord', 'sud'], ['sud', 'nord']]);
      return H.mkQ(1, 'Qual è la direzione opposta a « ' + pack[0] + ' » qual è la direzione completamente opposta?',
        pack[1], [pack[0], pack[0] === 'est' || pack[0] === 'ovest' ? 'nord' : 'est', pack[0] === 'est' || pack[0] === 'ovest' ? 'sud' : 'ovest'],
        'Est è opposto a Ovest e Sud a Nord, quindi la direzione opposta è ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Osserva la figura: Leonardo parte da « ' + m.items[0] + ' », si sposta prima di 1 quadretto verso Est e poi di 1 quadretto verso Sud. Dove arriverà?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (verso Est) ' + m.items[1] + ' → (verso Sud) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Osserva la figura: Sofia parte da « ' + m.items[6] + ' », si sposta prima di 2 quadretti verso Nord e poi di 1 quadretto verso Est. Dove arriva?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 quadretti a Nord fino a ' + m.items[0] + ', poi 1 quadretto a Est fino a ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Osserva la figura: partendo da « ' + m.items[6] + ' » lungo i lati dei quadretti (senza andare in diagonale), per arrivare a « ' + m.items[2] + ' », quale dei seguenti percorsi è corretto?',
        '2 quadretti verso Est, poi 2 quadretti verso Nord',
        ['2 quadretti verso Ovest, poi 2 quadretti verso Nord', '2 quadretti verso Est, poi 2 quadretti verso Sud', '1 quadretto verso Est, poi 2 quadretti verso Nord'],
        m.items[6] + ' si trova nell\'angolo in basso a sinistra e ' + m.items[2] + ' si trova nell\'angolo in alto a destra: servono 2 quadretti verso Est e 2 quadretti verso Nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Quando si usa una bussola all\'aperto per orientarsi, verso quale direzione punta sempre l\'estremità dell\'ago segnata con «N»?',
        'nord', ['sud', 'est', 'ovest'],
        'Le lettere inglesi indicano: N = North (Nord), S = South (Sud), E = East (Est), W = West (Ovest).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Sulla mappa a griglia, ogni quadretto corrisponde a una distanza reale di ' + stepM + ' m. Giulia cammina prima per 2 quadretti verso Nord e poi per ' + (steps - 2) + ' quadretti verso Est. Quanti metri ha percorso in totale?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Ha percorso in totale ' + steps + ' quadretti: ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Nord', 'Est'], ['Est', 'Sud'], ['Sud', 'Ovest'], ['Ovest', 'Nord']]);
      return H.mkQ(1, 'Sei rivolto verso « ' + pack[0] + ' ». Dopo aver ruotato di un angolo retto verso destra, verso quale direzione sei rivolto ora?',
        pack[1] + ' quadrato', [pack[0] + ' quadrato', pack[1] === 'Est' || pack[1] === 'Ovest' ? 'sud' : 'ovest', pack[1] === 'Est' ? 'ovest' : 'est'],
        'Girare a destra = ruotare di 90° in senso orario (Nord→Est→Sud→Ovest→Nord), passando da ' + pack[0] + ' a ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Osserva la figura: « ' + m.items[8] + ' » rispetto a « ' + m.items[2] + ' » in che direzione si trova?',
        'sud', ['nord', 'est', 'ovest'],
        m.items[8] + ' Tra ' + m.items[2] + ' si trova direttamente sotto, quindi è a Sud.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Osserva la figura: « ' + m.items[3] + ' » rispetto a « ' + m.items[5] + ' » in che direzione si trova?',
        'ovest', ['est', 'nord', 'sud'],
        m.items[3] + ' Tra ' + m.items[5] + ' si trova direttamente a sinistra, quindi è a Ovest.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Osserva la figura: Lorenzo parte da « ' + m.items[0] + ' », cammina prima di 2 quadretti verso Est, poi di 2 quadretti verso Sud e infine di 1 quadretto verso Ovest. Dove si ferma?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (Est 2) ' + m.items[2] + ' → (Sud 2) ' + m.items[8] + ' → (Ovest 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Tracciamento della posizione in tre spostamenti' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Osserva la figura: Mattia parte da un luogo, cammina prima di 1 quadretto verso Est, poi di 1 quadretto verso Sud e infine arriva a « ' + m.items[5] + ' ». Da quale luogo era partito 【all\'inizio】?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Per risalire al punto di partenza si procede in ordine inverso e nella direzione opposta: da ' + m.items[5] + ' 1 quadretto verso Nord fino a ' + m.items[2] + ', poi 1 quadretto verso Ovest per tornare al punto di partenza ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Risalire al punto di partenza invertendo ordine e direzioni' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Per andare a scuola, Leonardo parte da casa e cammina prima per 300 m verso 【Nord】 e poi per 200 m verso 【Est】 fino a scuola. Al ritorno segue la stessa strada al contrario: come deve camminare?',
        'Prima 200 m verso Ovest, poi 300 m verso Sud',
        ['Prima 300 m verso Sud, poi 200 m verso Ovest', 'Prima 200 m verso Est, poi 300 m verso Nord', 'Prima 300 m verso Ovest, poi 200 m verso Sud'],
        'Tornando sullo stesso percorso bisogna «fare prima l\'ultimo tratto e poi il primo» con «direzione opposta per ogni tratto»: prima 200 m verso Ovest, poi 300 m verso Sud!',
        { mode: 'mc', trap: 'Dimenticare di invertire l\'ordine dei tratti al ritorno' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Tra ' + pl[1] + ': rispetto a questo, il primo luogo si trova a 400 m direttamente a Sud. Domanda: ' + pl[1] + ' Tra ' + pl[0] + ' in quale direzione?',
        'Direttamente a Nord', ['Direttamente a Sud', 'Direttamente a Est', 'Direttamente a Ovest'],
        'Scambiando il punto di riferimento si inverte la direzione: ' + pl[1] + ' Tra ' + pl[0] + ' — si trova direttamente a Nord di questo punto.',
        { mode: 'mc', trap: 'Scambio del punto di riferimento e inversione della direzione' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Quando sei rivolto verso «Sud», quale direzione si trova alla tua 【sinistra】? (Attenzione a non ripetere a memoria «Ovest a sinistra, Est a destra»!)',
        'est', ['ovest', 'nord', 'sud'],
        '«Ovest a sinistra, Est a destra» vale solo quando guardi verso Nord! Quando guardi verso Sud il corpo ruota di 180°: a sinistra diventa Est e a destra diventa Ovest!',
        { mode: 'mc', trap: 'Applicazione errata di «Ovest a sinistra, Est a destra» guardando verso Sud' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Un robot parte dal punto iniziale, va prima di 4 quadretti verso Nord, poi di 3 quadretti verso Est e infine di 4 quadretti verso Sud. Per tornare direttamente al punto di partenza, come deve muoversi alla fine?',
        '3 quadretti verso Ovest', ['3 quadretti verso Est', '4 quadretti verso Sud', '4 quadretti verso Nord'],
        '4 quadretti a Nord e 4 quadretti a Sud si annullano a vicenda; ora si trova 3 quadretti a Est del punto di partenza, quindi con 3 quadretti verso Ovest torna al punto iniziale!',
        { mode: 'mc', trap: 'Ritorno al punto iniziale dopo l\'annullamento Nord-Sud' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Problema) Su un lungomare rettilineo orientato Est-Ovest, Marco parte dal molo, corre prima verso Est per ' + e + ' m, poi si gira e corre verso Ovest per ' + w + ' m. A quanti metri dal molo si trova ora? E in quale direzione rispetto al molo?',
        'A ' + net + ' m dal molo, a Est del molo',
        ['A ' + (e + w) + ' m dal molo, a Est del molo', 'A ' + net + ' m dal molo, a Ovest del molo', 'A 200 m dal molo, a Ovest del molo'],
        'Prima verso Est di ' + e + ' m, poi indietro verso Ovest di ' + w + ' m: spostamento netto = ' + e + ' − ' + w + ' = ' + net + ' m, ancora a Est del molo (attenzione: si chiede «quanto dista dal molo», non i 700 m percorsi in totale!).',
        { mode: 'mc', trap: 'Distinguere tra «distanza dal punto di partenza» e «percorso totale»' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Problema) Osserva la figura: ogni quadretto adiacente rappresenta 40 m (non si può andare in diagonale). Sofia vuole andare da « ' + m.items[0] + ' » e arriva a « ' + m.items[8] + ' », passando prima per « ' + m.items[4] + ' » per ritirare un oggetto. Quanti quadretti deve percorrere al minimo? Quanti metri sono in totale?',
        'Almeno 4 quadretti, per un totale di 160 m', ['Almeno 2 quadretti, per un totale di 80 m', 'Almeno 3 quadretti, per un totale di 120 m', 'Almeno 5 quadretti, per un totale di 200 m'],
        'Da in alto a sinistra al centro servono almeno 2 quadretti (Est 1, Sud 1), dal centro a in basso a destra almeno 2 quadretti (Est 1, Sud 1), in totale 4 quadretti = 4 × 40 = 160 m.',
        { mode: 'word', svg: m.svg, trap: 'Conversione in metri del percorso minimo su griglia' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['mela', 'arancia', 'Banana', 'Uva', 'Anguria', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Persone', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Osserva il grafico a barre nella figura (1 quadretto rappresenta 1 alunno): quanti alunni preferiscono « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' persone', [(b.vals[idx] + 1) + ' persone', (b.vals[idx] - 1) + ' persone', (b.vals[idx] * 2) + ' persone'],
        b.cats[idx] + ' ha la barra all\'altezza di ' + b.vals[idx] + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Osserva il grafico a barre nella figura (1 quadretto rappresenta 2 alunni): quanti alunni preferiscono « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' persone', [(b.vals[idx] / 2) + ' persone', (b.vals[idx] + 2) + ' persone', (b.vals[idx] - 2) + ' persone'],
        'Ogni quadretto sull\'asse verticale rappresenta 2 alunni; ' + b.cats[idx] + ' occupa ' + (b.vals[idx] / 2) + ' quadretti = ' + b.vals[idx] + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Osserva il grafico a barre nella figura (1 quadretto rappresenta 5 alunni): quanti alunni preferiscono « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' persone', [(b.vals[idx] / 5) + ' persone', (b.vals[idx] + 5) + ' persone', (b.vals[idx] - 5) + ' persone'],
        'Ogni quadretto rappresenta 5 alunni, quindi ' + b.cats[idx] + ' ha ' + b.vals[idx] + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Osserva il grafico a barre nella figura: quanti alunni rappresenta «1 quadretto» sull\'asse verticale?',
        step + ' persone', [step === 1 ? '2 persone' : '1 alunno', step === 5 ? '10 alunni' : '5 persone', (step * 4) + ' persone'],
        'Sull\'asse verticale, da 0 alla prima linea della griglia si passa a ' + step + ', quindi ogni quadretto rappresenta ' + step + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'In base alla figura, qual è il frutto più apprezzato dagli alunni?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' ha la barra più alta (' + mx + ' alunni), quindi è il più apprezzato.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'In base alla figura, qual è il frutto scelto dal minor numero di alunni?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' ha la barra più bassa (' + mn + ' alunni).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'In base alla figura, quanti alunni sono stati intervistati in totale in questa indagine?',
        tot + ' bambini', [(tot - b.vals[0]) + ' bambini', (tot + step) + ' bambini', (tot / step) + ' bambini'],
        'Somma i valori dei quattro gruppi: ' + b.vals.join(' + ') + ' = ' + tot + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Secondo la figura, qual è la differenza tra il numero di persone a cui piace il frutto più votato e quello meno votato?',
        (mx - mn) + ' persone', [(mx + mn) + ' persone', mx + ' persone', ((mx - mn) / step) + ' persone'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'In un grafico a barre in cui "1 quadretto rappresenta 5 libri", per rappresentare ' + val + ' libri di storie, quanti quadretti deve essere alta la barra?',
        grids + ' spazi', [val + ' spazi', (grids + 1) + ' spazi', (grids * 2) + ' spazi'],
        val + ' ÷ 5 = ' + grids + ' spazi.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Secondo la figura, coloro che amano « ' + b.cats[0] + ' » e « ' + b.cats[1] + ' » quanti compagni sono in tutto?',
        sum + ' persone', [Math.abs(b.vals[0] - b.vals[1]) + ' persone', (sum + 5) + ' persone', (b.vals[2] + b.vals[3]) + ' persone'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' alunni.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Per realizzare un grafico a barre completo, bisogna includere il titolo, i nomi delle categorie, la scala dell\'asse verticale e come deve essere la "larghezza" di ciascuna barra?',
        'Tutte le barre devono avere la stessa larghezza e anche lo spazio tra una barra e l\'altra deve essere uguale',
        ['La barra con più persone deve essere disegnata più larga', 'Si possono disegnare larghezze diverse a piacere', 'Il grafico a barre non ha bisogno del titolo'],
        'Un grafico a barre può usare solo la "lunghezza (altezza)" per rappresentare i valori; la larghezza di ciascuna barra e lo spazio tra di esse devono essere uniformi per non trarre in inganno chi legge.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Pallone da basket', 'pallone da calcio', 'Squadra di nuoto', 'Atletica'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Osserva la figura: il numero di partecipanti a "Calcio" è quante volte quello di "Pallacanestro"?',
        '2 volte', ['10 volte', '3 volte', '4 volte'],
        'Calcio 20 persone ÷ Pallacanestro 10 persone = 2 volte.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Persone', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Osserva il grafico a barre (sull\'asse verticale ogni 1 quadretto rappresenta 2 libri, senza numeri in cima alle barre): la barra di "' + cats[idx] + '" si ferma esattamente a metà tra due linee (mezzo quadretto). Quanti libri presi in prestito rappresenta?',
        vals[idx] + ' libri', [(vals[idx] - 1) + ' libri', (vals[idx] + 1) + ' libri', ((vals[idx] - 1) / 2) + ' libri'],
        '1 quadretto rappresenta 2 libri, quindi "mezzo quadretto" rappresenta 1 libro! ' + cats[idx] + ' Altezza ' + ((vals[idx] - 1) / 2) + ' quadretti e mezzo = ' + vals[idx] + ' libri.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Numero di libri', true), trap: 'Lettura del mezzo quadretto quando 1 quadretto = 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'In un grafico a barre in cui "1 quadretto rappresenta 2 persone", per rappresentare ' + val + ' persone, quanti quadretti deve essere alta la barra?',
        whole + ' quadretti e mezzo', [val + ' spazi', (whole + 1) + ' spazi', whole + ' spazi'],
        val + ' ÷ 2 = ' + whole + ' quadretti con il resto di 1 persona; 1 persona corrisponde a mezzo quadretto, quindi bisogna disegnare ' + whole + ' quadretti e mezzo!',
        { mode: 'mc', trap: 'Con i numeri dispari, se 1 quadretto = 2, serve mezzo quadretto' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Disegno', 'Calligrafia', 'Go', 'Canto'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Secondo il grafico, quante persone in più servono al corso di "Disegno" per avere lo stesso numero di partecipanti del corso con più iscritti?',
        '15 persone', ['10 alunni', '25 persone', '35 persone'],
        'Il massimo è Calligrafia con 25 persone; Disegno ne ha 10, quindi servono 25 - 10 = 15 persone in più.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Persone', false), trap: 'Colmare la differenza fino al massimo' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Rosso', 'Blu', 'Giallo', 'Verde'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Secondo il grafico, quante persone in più preferiscono "Rosso e Blu" insieme rispetto a quelle che preferiscono "Giallo"?',
        '5 persone', ['25 persone', '10 alunni', '15 persone'],
        'Rosso + Blu = 15 + 10 = 25 persone; rispetto alle 20 di Giallo sono 25 - 20 = 5 persone in più.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Persone', false), trap: 'Lettura del grafico in due passaggi: prima addizione, poi sottrazione' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Autobus', 'Metropolitana', 'Minibus', 'A piedi'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Osserva il grafico a barre (sull\'asse verticale ogni quadretto rappresenta 2 persone): quanti alunni sono stati intervistati IN TOTALE per i quattro mezzi di trasporto? (Attenzione: ogni quadretto vale 2 persone!)',
        '28 alunni', ['14 alunni', '24 alunni', '30 alunni'],
        'I gruppi hanno 6 + 10 + 4 + 8 = 28 alunni (non contare solo i quadretti 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Persone', true), trap: 'Dimenticare che ogni quadretto vale 2 e contare solo i quadretti' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Secondo il grafico, quanti libri hanno preso in prestito in totale le classi che hanno superato i 12 libri?',
        '35 libri', ['55 libri', '20 libri', '25 libri'],
        'Le classi oltre i 12 libri sono la 3B (15) e la 3C (20), in totale 15 + 20 = 35 libri.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Numero di libri', false), trap: 'Somma dopo aver filtrato per condizione' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['crostatina', 'Panino dolce', 'Panino al cocco', 'Panino con würstel'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Problema con espressione) Il grafico mostra la quantità di quattro tipi di panini venduti in un\'ora dal panificio; ogni panino costa ' + p + ' euro. Quanto ha incassato in totale il panificio in quest\'ora?',
        tot + ' €', [(20 * p) + ' €', (60 + p) + ' €', ((60 - 10) * p) + ' €'],
        'Totale pezzi = 20 + 15 + 10 + 15 = 60 pezzi; incasso totale = 60 × ' + p + ' = ' + tot + ' euro.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Numero di pezzi', false), trap: 'Leggere il grafico, trovare il totale e moltiplicare per il prezzo unitario' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Primavera', 'Estate', 'Autunno'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Problema con espressione) Nella classe 3A ci sono in totale ' + totalClass + ' alunni e ciascuno sceglie una sola stagione preferita. Il grafico mostra i numeri per primavera, estate e autunno (ogni quadretto rappresenta 2 persone). Quanti scelgono "Inverno"? Quanti quadretti deve essere alta la barra?',
        winter + ' persone, barra di ' + (winter / 2) + ' spazi',
        [winter + ' persone, barra di ' + winter + ' spazi', '8 persone, barra di 4 quadretti', '12 persone, barra di 6 quadretti'],
        'Primavera + Estate + Autunno = 6 + 10 + 8 = 24 persone; Inverno = ' + totalClass + ' − 24 = ' + winter + ' persone; 1 quadretto rappresenta 2 persone, quindi bisogna disegnare ' + winter + ' ÷ 2 = ' + (winter / 2) + ' quadretti!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Persone', false), trap: 'Calcolare il gruppo mancante per sottrazione e convertire in quadretti' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Scrivi \"60028\" in parole: ______","sessantamilaventotto",[],"La cifra delle decine di migliaia è 6 (sessantamila), le cifre delle migliaia e delle centinaia sono entrambe 0, mentre le cifre delle decine e delle unità formano ventotto, quindi si legge \"sessantamilaventotto\". | Nota di correzione: errori di ortografia o l'aggiunta indebita di spazi o congiunzioni comportano 0 punti.","fill","Lettura e scrittura di numeri con zeri interni consecutivi",null],[1,"Scrivi \"novantatremilaquaranta\" in cifre: ______","93040",[],"9 al posto delle decine di migliaia, 3 al posto delle migliaia, 0 al posto delle centinaia, 4 al posto delle decine e 0 al posto delle unità danno 93040. | Nota di correzione: 0 punti se una qualsiasi cifra è errata.","fill","Zeri interni e finali nella scrittura di numeri in cifre",null],[1,"Nel numero \"74815\": (a) la cifra \"4\" si trova nella posizione delle ______; (b) la cifra \"7\" vale ______.","(a) migliaia; (b) 70000",[],"Da destra a sinistra, le posizioni sono unità, decine, centinaia, migliaia e decine di migliaia. \"4\" è nella posizione delle migliaia; \"7\" è nella posizione delle decine di migliaia e vale 70000. | Nota di correzione: per (b), scrivere \"decine di migliaia\" invece di \"70000\" comporta 0 punti.","fill","Distinguere il nome della posizione dal valore posizionale",null],[1,"Quale dei seguenti numeri ha \"8\" nella posizione delle decine di migliaia e \"0\" nella posizione delle centinaia?","83045",["80345","38045","83405"],"83045 ha 8 nelle decine di migliaia e 0 nelle centinaia; 80345 ha 0 nelle migliaia; 38045 ha 3 nelle decine di migliaia; 83405 ha 0 nelle decine. | Nota di correzione: assegna i punti per 83045.","mc","Filtrare numeri in base a due condizioni di valore posizionale",null],[1,"Disponi i seguenti numeri in ordine crescente (tutti devono essere corretti): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Prima confronta il numero di cifre: il numero a 4 cifre 9986 è il più piccolo. Poi confronta le cifre delle migliaia e delle centinaia dei tre numeri a 5 cifre: 76240 < 76420 < 78015. | Nota di correzione: tutti devono essere corretti; un errore comune è guardare solo la prima cifra \"9\" e mettere 9986 come il più grande.","fill","Distrattore a 4 cifre nell'ordinamento di numeri a 5 cifre; tutto o niente",null],[1,"Leggi l'abaco e scrivi il numero rappresentato:\n(a) In cifre: ______; (b) In parole: ______.","(a) 40520; (b) quarantamilacinquecentoventi",[],"Decine di migliaia: 4, migliaia: 0, centinaia: 5, decine: 2, unità: 0, che dà 40520, letto \"quarantamilacinquecentoventi\". | Nota di correzione: (a) e (b) valgono metà del punteggio ciascuno.","fill","Segnaposto zero su un abaco a 5 colonne",{"kind":"abacus_5col","columns":["dak","uk","h","da","u"],"beads":[4,0,5,2,0]}],[2,"Conta all'indietro secondo la sequenza e riempi gli spazi vuoti: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Sottrai 1 ogni volta; 50000 meno 1 supera la posizione delle decine di migliaia arrivando a 49999, seguito da 49998 e 49997. | Nota di correzione: tutti devono essere corretti; errori comuni includono 59999 o 4999.","fill","Contare all'indietro attraverso decine di migliaia e migliaia con prestito",null],[2,"Usa le carte dei numeri \"0, 3, 5, 7, 8\" una sola volta ciascuna per formare il più piccolo numero pari di 5 cifre: ______","30578",[],"La cifra delle decine di migliaia non può essere 0, quindi scegli la cifra non nulla più piccola, 3. La cifra delle unità deve essere pari: mettere 0 nelle unità dà 35780, che è maggiore rispetto a mettere 8 nelle unità e 0 nelle migliaia per ottenere 30578. | Nota di correzione: scrivere 35780 o 03578 comporta 0 punti.","fill","Lo 0 non può stare nelle decine di migliaia; vincolo della cifra pari alle unità",null],[2,"Usa le carte dei numeri \"0, 2, 4, 6, 9\" per formare un numero dispari di 5 cifre maggiore di 60000 e minore di 62000: ______","60249 (oppure 60429)",[],"Per essere maggiore di 60000 e minore di 62000, la cifra delle decine di migliaia deve essere 6 e quella delle migliaia deve essere 0. Per un numero dispari di 5 cifre, la cifra delle unità deve essere l'unica cifra dispari, 9. Le cifre rimanenti 2 e 4 vanno nelle centinaia e nelle decine, dando 60249 o 60429. | Nota di correzione: assegna i punti per 60249 oppure 60429.","fill","Vincolo di intervallo combinato con vincolo di numero dispari",null],[3,"Con dei fiammiferi si formano triangoli equilateri collegati: la Figura 1 usa 3 fiammiferi, la Figura 2 ne usa 5, la Figura 3 ne usa 7 e la Figura 4 ne usa 9. Seguendo questa regola, la Figura 8 richiede ______ fiammiferi in totale.","17",[],"Ogni triangolo aggiuntivo richiede solo 2 fiammiferi in più (condividendo 1 lato). La Figura n richiede 2 × n + 1 fiammiferi, quindi la Figura 8 richiede 2 × 8 + 1 = 17 fiammiferi. | Nota di correzione: rispondere 3 × 8 = 24 comporta 0 punti.","fill","Ragionamento su sequenze numeriche con lati condivisi",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Completa gli spazi vuoti con i numeri adatti: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 è formato da 4 decine di migliaia, 2 migliaia, 5 decine e 9 unità, quindi i numeri mancanti sono 2000 e 9. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Forma espansa di un numero a 5 cifre",null],[2,"Usa le carte dei numeri \"0, 2, 4, 7, 9\" una sola volta ciascuna per formare il più grande numero dispari di 5 cifre: ______","94207",[],"Per rendere il numero il più grande possibile, metti la cifra più grande 9 nelle decine di migliaia. Poiché la cifra delle unità deve essere dispari, riserva la cifra dispari minore 7 per le unità, e disponi 4, 2, 0 dalla più grande alla più piccola nelle migliaia, centinaia e decine per ottenere 94207. | Nota di correzione: scrivere 74209 o ignorare la condizione di dispari (97420) comporta 0 punti.","fill","Formare il più grande numero dispari di 5 cifre da cinque carte",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Addiziona in colonna partendo dalle unità con il riporto: 3867 + 2594 = 6461. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Addizione a 4 cifre con riporti consecutivi",null],[1,"5003 - 1768 = ?","3235",[],"Sottrai con prestiti consecutivi attraverso gli zeri: 5003 - 1768 = 3235. | Nota di correzione: assegna i punti per la risposta corretta; gli alunni spesso dimenticano di diminuire le centinaia e le decine dopo il prestito.","fill","Sottrazione attraverso zeri interni consecutivi",null],[1,"1425 - 678 - 349 = ?","398",[],"Calcola da sinistra a destra: 1425 - 678 = 747; 747 - 349 = 398. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Sottrazione ripetuta con prestito",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Unità: 8 × 7 = 56 (riporto di 5); decine: 0 × 7 + 5 = 5; centinaia: 4 × 7 = 28, ottenendo 2856. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Moltiplicazione a 3 cifre per 1 cifra con uno zero interno",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, poi aggiungi 3 zeri per ottenere 42000. | Nota di correzione: zeri mancanti o in eccesso comportano 0 punti.","fill","Moltiplicazione di un multiplo di 1000 per un numero a 1 cifra",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Centinaia: 8 ÷ 8 = 1; decine: 5 non può essere diviso per 8, quindi scrivi 0; 56 ÷ 8 = 7. Il quoziente è 107. | Nota di correzione: l'errore comune 17 (omettere lo 0 nelle decine) comporta 0 punti.","fill","Dimenticare lo zero interno nel quoziente",null],[1,"619 ÷ 6 = ? (Indica il quoziente e il resto)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 con resto 1, quindi 619 ÷ 6 = 103 … 1. | Nota di correzione: sia il quoziente sia il resto devono essere corretti; omettere lo 0 nel quoziente (13 … 1) comporta 0 punti.","fill","Formato della divisione con resto",null],[2,"Quale delle seguenti divisioni ha \"resto zero\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (divisione esatta); 314 ÷ 5 ha resto 4; 429 ÷ 4 ha resto 1; 265 ÷ 3 ha resto 1. | Nota di correzione: assegna i punti per 512 ÷ 8.","mc","Verifica della divisibilità e del resto zero",null],[3,"Nella divisione \"★ ÷ 7 = 28 … ▲\", se il resto ▲ è il più grande numero intero possibile, allora il dividendo ★ = ______.","202",[],"Il resto deve essere minore del divisore 7, quindi il resto più grande è ▲ = 6. Il dividendo è ★ = 28 × 7 + 6 = 196 + 6 = 202. | Nota di correzione: usare 7 come resto per ottenere 203 comporta 0 punti.","fill","Trovare il dividendo più grande usando resto < divisore",null],[2,"Ogni pagina di un album di francobolli può contenere al massimo 8 francobolli. Anson vuole mettere tutti i 139 francobolli nell'album. Di quante pagine ha bisogno come minimo? (Mostra l'espressione in riga, la risposta e la frase conclusiva)","18 pagine",[],"139 ÷ 8 = 17 (pagine) … 3 (francobolli)\nI 3 francobolli rimasti richiedono ancora 1 pagina in più: 17 + 1 = 18 (pagine)\nHa bisogno di almeno 18 pagine. | Nota di correzione: espressione in riga 139 ÷ 8 = 17 … 3 (1 punto), aggiunta di 1 pagina e frase conclusiva per 18 pagine (2 punti); rispondere solo 17 pagine fa perdere i punti della risposta.","word","Logica del resto: arrotondamento per eccesso (numero minimo necessario)",null],[2,"Un'insegnante di lavoretti taglia un nastro lungo 1 m in pezzetti da 8 cm ciascuno. Si possono tagliare al massimo ______ pezzetti e avanzano ______ cm di nastro.","12, 4",[],"Prima converti nella stessa unità: 1 m = 100 cm; 100 ÷ 8 = 12 (pezzetti) … 4 (cm). I 4 cm rimasti non bastano per un altro pezzetto. | Nota di correzione: tutto deve essere corretto; dimenticare di convertire 1 m in 100 cm è un errore comune.","fill","Logica del resto: arrotondamento per difetto con equivalenza (da m a cm)",null],[3,"L'insegnante di arte ha 189 matite colorate. Dopo averle distribuite in parti uguali tra 8 gruppi, dà tutte le matite colorate rimaste al Gruppo 1. Quante matite colorate ha in totale il Gruppo 1? ______","28",[],"189 ÷ 8 = 23 (matite) … 5 (matite). Il Gruppo 1 riceve 23 matite più le 5 matite rimaste: 23 + 5 = 28 matite. | Nota di correzione: indicare solo il quoziente 23 o solo il resto 5 comporta 0 punti.","fill","Logica del resto: assegnare tutti gli oggetti avanzati a un gruppo",null],[1,"Un frutticoltore confeziona 144 pere in sacchetti da 6 pere ciascuno, e poi mette ogni 4 sacchetti in una cassetta. Quante cassette gli servono in totale? (Mostra l'espressione in riga, la risposta e la frase conclusiva)","6 cassette",[],"Numero di cassette necessarie: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (cassette)\nGli servono 6 cassette in totale. | Nota di correzione: sono accettate sia 144 ÷ 6 ÷ 4 sia 144 ÷ (6 × 4); un'espressione in riga errata comporta 0 punti.","word","Confezionamento in due passaggi con divisione ripetuta",null],[2,"Una bancarella di giochi al luna park offre una \"Promozione gruppo di 4 a $76\". Jayden e 3 compagni di classe giocano insieme. In media, ogni persona deve pagare $______.","19",[],"Jayden e 3 compagni formano 1 + 3 = 4 persone in totale, corrispondenti all'offerta per gruppi di 4: 76 ÷ 4 = $19. | Nota di correzione: dividere per 3 comporta 0 punti.","fill","Quantità nascosta: protagonista più 3 amici",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Moltiplica prima di sottrarre: 48 × 9 = 432; 620 - 432 = 188. | Nota di correzione: calcolare da sinistra a destra come (620 - 48) × 9 comporta 0 punti.","fill","Ordine delle operazioni: moltiplicazione prima della sottrazione",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Calcola prima dentro le parentesi: 134 - 58 = 76; poi moltiplica: 7 × 76 = 532; infine sottrai: 850 - 532 = 318. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Prima le parentesi, poi la moltiplicazione",null],[2,"2348 - 3000 + 852 = ?","200",[],"Riordina i termini con i rispettivi segni di operazione per sommare prima di sottrarre: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Nota di correzione: i numeri negativi non si insegnano in 3ª primaria; combina i due addendi prima di sottrarre 3000.","fill","Riordinare i termini con i segni per evitare valori intermedi negativi",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Raccogli il fattore comune 7: (36 + 64) × 7 = 100 × 7 = 700. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Uso della proprietà distributiva per ottenere un numero tondo",null],[1,"Un tablet costa $4280. Kelvin ha risparmiato $1895 e sua sorella minore ha risparmiato $1460. Se uniscono i loro risparmi per comprare questo tablet, quanti soldi mancano ancora? (Devi usare le parentesi per scrivere un'unica espressione)","$925",[],"Importo ancora necessario: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dollari)\nMancano ancora $925. | Nota di correzione: la domanda richiede le parentesi; scrivere una sottrazione ripetuta senza parentesi fa perdere punti di metodo secondo i criteri di valutazione di Hong Kong.","word","Uso obbligatorio delle parentesi; trovare la somma mancante dopo aver unito i risparmi",null],[2,"Le scarpe sportive costavano originariamente $385 al paio e ora sono in saldo a $298 al paio. La squadra di pallacanestro compra 6 paia di scarpe sportive. Quanto si risparmia in totale? (Devi usare le parentesi per scrivere l'espressione)","$522",[],"Importo totale risparmiato: (385 - 298) × 6 = 87 × 6 = 522 (dollari)\nCosta $522 in meno in totale. | Nota di correzione: espressione (385 - 298) × 6 (1 punto), calcolo e frase conclusiva (2 punti); calcolare il prezzo totale scontato 298 × 6 comporta 0 punti.","word","Differenza di prezzo per quantità (quanto in meno); parentesi obbligatorie",null],[1,"Una tazza di ceramica costa $58. Un bollitore elettrico costa $45 in meno di 4 tazze di ceramica. Quanto costa il bollitore elettrico?","$187",[],"Prezzo del bollitore elettrico: 58 × 4 - 45 = 232 - 45 = 187 (dollari)\nIl bollitore elettrico costa $187. | Nota di correzione: assegna i punti per l'espressione e la risposta corrette.","word","Espressione mista di moltiplicazione e sottrazione (multiplo meno differenza)",null],[2,"Una cassetta di arance contiene 54 arance, cioè 38 in più rispetto a una cassetta di meloni gialli. Un negozio di frutta compra 7 cassette di meloni gialli. Quanti meloni gialli ci sono in totale?","112",["266","378","644"],"Una cassetta di arance ha 38 frutti in più di una cassetta di meloni gialli, quindi una cassetta di meloni gialli ne ha di meno: 54 - 38 = 16 meloni. 7 cassette contengono 16 × 7 = 112 meloni. | Nota di correzione: assegna i punti per 112; il distrattore 644 = (54 + 38) × 7 verifica la trappola del \"vedo 'in più', quindi sommo subito\".","mc","Confronto inverso combinato con la moltiplicazione",null],[1,"Un'aula magna scolastica è divisa in 5 settori, con 125 posti in ogni settore. Durante la giornata dei genitori, rimangono 48 posti vuoti in aula. Quanti genitori ci sono in aula?","577 genitori",[],"Numero di genitori: 125 × 5 - 48 = 625 - 48 = 577 (genitori)\nCi sono 577 genitori in aula. | Nota di correzione: assegna i punti per espressione, risposta e unità corrette.","word","Moltiplicare poi sottrarre per trovare i posti occupati",null],[2,"Un'auto giocattolo costa $95, cioè $25 in meno rispetto a un peluche. Un negozio di regali vende in media 5 peluche al giorno. Quanto incassa il negozio dalla vendita di peluche in una settimana? $______","4200",[],"Un'auto giocattolo costa $25 in meno di un peluche, quindi un peluche costa di più: 95 + 25 = $120. Ci sono 7 giorni in una settimana, quindi l'incasso totale è 120 × 5 × 7 = $4200. | Nota di correzione: errori comuni includono calcolare 95 - 25 o dimenticare che una settimana ha 7 giorni.","fill","Confronto inverso più quantità nascosta (7 giorni in una settimana)",null],[3,"Se ♥ - 18 + 35 = 82, quanto vale ♥?","65",["47","99","135"],"Procedi a ritroso: 82 - 35 = 47; 47 + 18 = 65. Verifica: 65 - 18 + 35 = 47 + 35 = 82. | Nota di correzione: assegna i punti per 65.","mc","Procedere a ritroso per risolvere un'equazione con simboli",null],[3,"Le bibite costano $9 a lattina in un minimarket, con la promozione \"Prendi 3, 1 è gratis\". Papà vuole prendere 12 lattine di bibita. Qual è la somma minima che deve pagare? $______","81",[],"Ogni pacchetto \"Prendi 3, 1 è gratis\" dà 4 lattine. 12 ÷ 4 = 3 pacchetti, e papà paga solo 3 lattine per pacchetto, quindi paga per 3 × 3 = 9 lattine: 9 × 9 = $81. | Nota di correzione: rispondere 9 × 12 = 108 o sottrarre solo 1 lattina (99) comporta 0 punti.","fill","Logica di raggruppamento per promozioni \"Prendi N, 1 è gratis\"",null],[1,"(145 + 55) × 6 = ?","1200",[],"Calcola prima dentro le parentesi: 145 + 55 = 200; poi moltiplica per 6: 200 × 6 = 1200. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Addizione tra parentesi seguita da moltiplicazione per 1 cifra",null],[1,"1800 - (1120 + 295) = ?","385",[],"Calcola prima dentro le parentesi: 1120 + 295 = 1415; poi sottrai: 1800 - 1415 = 385. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Sottrazione con calcolo prioritario delle parentesi",null],[1,"Ogni cartone di biscotti contiene 8 scatole, e ogni scatola contiene 15 biscotti. Un supermercato compra 5 cartoni di biscotti. Quanti biscotti ci sono in totale?","600 biscotti",[],"Numero totale di biscotti: 15 × 8 × 5 = 15 × 40 = 600 (biscotti)\nCi sono 600 biscotti in totale. | Nota di correzione: assegna i punti per l'espressione corretta; raggruppare 8 × 5 = 40 semplifica il calcolo mentale.","word","Moltiplicazione ripetuta per trovare il totale",null],[2,"In un supermercato, 6 scatolette di carne in scatola costano $138 in totale. La mamma compra 4 scatolette della stessa carne in scatola. Quanto deve pagare in totale?","$92",[],"Importo totale da pagare: 138 ÷ 6 × 4 = 23 × 4 = 92 (dollari)\nDeve pagare $92 in totale. | Nota di correzione: espressione 138 ÷ 6 × 4 (1 punto), calcolo e frase conclusiva (2 punti).","word","Metodo dell'unità: trova prima il prezzo unitario, poi moltiplica",null]],"MATH-P3-12-MONEY3":[[2,"Un menu merenda in un fast-food costa $42. C'è un'offerta speciale: \"Compra un menu e ottieni il secondo a metà prezzo\". Sonia e suo cugino comprano insieme 2 menu merenda. Quanto devono pagare in totale? $______","63",[],"Il primo menu costa $42 e il secondo a metà prezzo costa 42 ÷ 2 = $21. Costo totale = 42 + 21 = $63. | Nota di correzione: rispondere solo metà prezzo ($21) o 42 × 2 = $84 comporta 0 punti.","fill","Logica della promozione \"Secondo articolo a metà prezzo\"",null],[1,"(a) 2 banconote da $50 possono essere cambiate con ______ monete da $5; (b) 1 banconota da $1000 può essere cambiata con ______ banconote da $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100 e 100 ÷ 5 = 20 monete; (b) 1000 ÷ 20 = 50 banconote. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Cambio di banconote di taglio elevato",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 è formato da ______ unità frazionarie 1/12; (b) 9 volte 1/9 equivalgono al numero intero ______.","(a) 7; (b) 1",[],"7/12 è composto da 7 parti da 1/12; una frazione il cui numeratore è uguale al denominatore, 9/9, equivale a 1. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Concetto di unità frazionaria",null],[2,"Il rettangolo a destra è diviso in 10 parti uguali, di cui 3 parti sono colorate. Quale frazione dell'intera figura è \"non colorata (bianca)\"? ______ (Esprimi la risposta come frazione)","7/10",[],"Ci sono 10 parti uguali in totale e 3 parti sono colorate. La domanda chiede la parte bianca (non colorata): 10 - 3 = 7 parti, cioè 7/10 dell'intera figura. | Nota di correzione: leggere male la domanda e scrivere la frazione colorata 3/10 comporta 0 punti.","fill","Richiesta della parte non colorata anziché della parte colorata",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"In quale delle seguenti figure la parte colorata rappresenta 1/3 dell'intera figura?","Figura B",["Figura A","Figura C","Figura D"],"Una frazione richiede che l'intero sia diviso in parti uguali. Solo la Figura B è divisa in 3 parti uguali con 1 parte colorata. | Nota di correzione: assegna i punti per Figura B.","mc","Requisito di parti uguali per una frazione valida",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"In un cassetto ci sono 5 adesivi a stella e 8 adesivi a luna. Quale frazione di tutti gli adesivi rappresentano gli adesivi a stella? ______ (Esprimi la risposta come frazione)","5/13",[],"Ci sono 5 + 8 = 13 adesivi in totale, quindi gli adesivi a stella costituiscono 5/13 di tutti gli adesivi. | Nota di correzione: usare 8 come denominatore (5/8) comporta 0 punti.","fill","Parte di un insieme (bisogna sommare per trovare il denominatore)",null],[1,"Quale dei seguenti confronti tra frazioni è corretto?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Per frazioni con lo stesso numeratore, minore è il denominatore, maggiore è la frazione, quindi 3/5 > 3/11 è corretto. I segni di disuguaglianza nelle altre tre opzioni sono tutti invertiti. | Nota di correzione: assegna i punti per 3/5 > 3/11.","mc","Stesso numeratore: denominatore maggiore significa frazione minore",null],[1,"Disponi le seguenti frazioni in ordine crescente (tutte devono essere corrette): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"I numeratori sono tutti uguali (4). Maggiore è il denominatore, minore è la frazione, quindi 4/11 < 4/7 < 4/5. | Nota di correzione: tutte devono essere corrette.","fill","Ordinamento di frazioni con lo stesso numeratore; tutto o niente",null],[2,"Inserisci un numero intero adatto tra parentesi in modo che \"5 / ( ___ ) > 5 / 9\" sia vera (deve essere una frazione propria): ______","6, 7 oppure 8 (uno qualsiasi)",[],"Con lo stesso numeratore 5, affinché la frazione sia maggiore di 5/9, il denominatore deve essere minore di 9. Per restare una frazione propria, il denominatore deve essere maggiore di 5, quindi 6, 7 oppure 8 sono tutti validi. | Nota di correzione: assegna i punti per 6, 7 oppure 8; numeri >= 9 comportano 0 punti.","fill","Trovare un denominatore valido per frazioni con lo stesso numeratore",null],[1,"Le due strisce di carta di uguale lunghezza qui sotto rappresentano lo stesso intero. Scrivi la frazione equivalente in base alle parti colorate: 4/6 = ( ___ ) / 3.","2",[],"Le lunghezze colorate delle due strisce sono identiche: la striscia superiore mostra 4/6 e quella inferiore mostra 2/3, quindi 4/6 = 2/3. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Identificare frazioni equivalenti da diagrammi a barre",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Un fioraio ha 24 tulipani, di cui 5/8 sono rossi. Quanti sono i tulipani rossi? ______","15",[],"Dividi i 24 tulipani in 8 gruppi uguali: 24 ÷ 8 = 3 tulipani per gruppo. I tulipani rossi formano 5 gruppi: 3 × 5 = 15 tulipani. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Calcolare una frazione di un insieme di oggetti",null],[3,"Una scatola di cioccolatini contiene 20 pezzi. I cioccolatini fondenti sono i 2/5 dell'intera scatola e i cioccolatini bianchi sono i 3/4 \"del resto\". Quanti sono i cioccolatini bianchi? ______","9",[],"Cioccolatini fondenti: 20 ÷ 5 × 2 = 8 pezzi. Cioccolatini rimasti: 20 - 8 = 12 pezzi. I cioccolatini bianchi sono i 3/4 del resto: 12 ÷ 4 × 3 = 9 pezzi. | Nota di correzione: calcolare i 3/4 di 20 (15 pezzi) ignorando \"del resto\" comporta 0 punti.","fill","Trappola in due passaggi della \"frazione del resto\"",null],[3,"Marcus ha mangiato 1/2 della sua pizza e anche Chloe ha mangiato 1/2 della sua pizza. Le quantità di pizza che hanno mangiato devono essere necessariamente uguali?","Non necessariamente; dipende dal fatto che le due pizze originali avessero la stessa dimensione",["Sì, devono essere uguali perché 1/2 = 1/2","Marcus ne ha mangiata di più","Chloe ne ha mangiata di più"],"Una frazione rappresenta una parte di un intero. Se le due pizze originali (gli interi) sono di dimensioni diverse, 1/2 di ciascuna pizza avrà una grandezza effettiva diversa. | Nota di correzione: domanda concettuale fondamentale di Hong Kong sulle frazioni di interi diversi.","mc","La stessa frazione di interi diversi non può essere confrontata direttamente per grandezza",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Quando si sommano frazioni con lo stesso denominatore, si mantiene invariato il denominatore 11 e si sommano i numeratori: 3 + 2 + 4 = 9, ottenendo 9/11. | Nota di correzione: sommare i denominatori ottenendo 9/33 comporta 0 punti.","fill","Addizione di frazioni con lo stesso denominatore (non sommare mai i denominatori)",null],[2,"Un fratello maggiore ha comprato una pizza da condividere con sua sorella minore. Hanno mangiato \"ciascuno\" 2/7 della pizza. Quale frazione della pizza è rimasta?","3/7 di una pizza",[],"\"Mangiato ciascuno 2/7\" significa sottrarre 2/7 due volte.\nPizza rimasta: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (di una pizza)\nSono rimasti 3/7 della pizza. | Nota di correzione: sottrarre 2/7 una sola volta (tralasciando \"ciascuno\") comporta 0 punti.","word","Sottrazione di frazioni con lo stesso denominatore da 1 intero; \"ciascuno\" nascosto (due porzioni)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Mantieni invariato il denominatore comune 15 e sottrai i numeratori: 13 - 6 = 7, ottenendo 7/15. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Sottrazione di frazioni con lo stesso denominatore",null],[1,"Hayden ha trascorso 5/12 di ora a fare jogging e poi 7/12 di ora a saltare la corda. Quante ore ha trascorso ad allenarsi in totale?","1 ora",[],"Tempo totale impiegato: 5/12 + 7/12 = 12/12 = 1 (ora)\nHa trascorso 1 ora ad allenarsi in totale. | Nota di correzione: 12/12 deve essere semplificato in 1 ora per ottenere il punteggio pieno.","word","Somma di frazioni uguale a 1 ora intera",null]],"MATH-P3-08-MMKM":[[2,"Equivalenze: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, quindi 6000 + 35 = 6035 m; 1 kg = 1000 g, quindi 4000 + 8 = 4008 g; 1 cm = 10 mm, quindi 70 ÷ 10 = 7 cm. | Nota di correzione: 1 punto per ciascuno spazio; scrivere 635 per (a) oppure 408 / 48 per (b) comporta 0 punti.","fill","Trappola dello zero segnaposto interno nelle equivalenze in base 1000",null],[1,"Completa gli spazi vuoti con le unità di misura adatte (mm / cm / m / km / g / kg):\n(a) Lo spessore di una moneta da $10 è circa 3 ______;\n(b) La lunghezza totale del ponte Hong Kong-Zhuhai-Macao è circa 55 ______;\n(c) Il peso di un alunno di 3ª primaria è circa 28 ______.","(a) mm; (b) km; (c) kg",[],"Lo spessore di una moneta è molto piccolo e si misura in millimetri (mm); la lunghezza di un ponte sul mare si misura in chilometri (km); il peso di un alunno si misura in chilogrammi (kg). | Nota di correzione: 1 punto per ciascuno spazio; si devono usare le unità metriche standard.","fill","Senso delle unità di misura quotidiane a Hong Kong",null],[2,"Quale delle seguenti lunghezze è la maggiore?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Converti tutto in metri per confrontare: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Pertanto 3 km 450 m è la più lunga. | Nota di correzione: assegna i punti per 3 km 450 m.","mc","Confronto tra lunghezze espresse in unità miste",null],[2,"Osserva la figura del righello (ogni tacca grande è 1 cm; ogni tacca piccola è 1 mm):\n(a) L'evidenziatore è lungo ______ mm; (b) La graffetta è ______ mm più corta dell'evidenziatore.","(a) 72; (b) 45",[],"Lunghezza dell'evidenziatore = 82 - 10 = 72 mm; lunghezza della graffetta = 82 - 55 = 27 mm; differenza = 72 - 27 = 45 mm. | Nota di correzione: 1 punto per ciascuno spazio; dimenticare di sottrarre il punto di partenza o rispondere in cm comporta 0 punti.","fill","Punto di partenza non nullo sul righello; conversione della lettura in cm in mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Evidenziatore","startMm":10,"endMm":82},{"name":"Graffetta","startMm":55,"endMm":82}]}],[1,"Quale strumento di misura è più adatto per misurare con precisione lo spessore di una gomma per cancellare?","Righello in centimetri",["Ruota metrica (odometro)","Metro a nastro","Riga da un metro"],"Una gomma per cancellare ha uno spessore di soli pochi millimetri o poco più di dieci millimetri. Un righello in centimetri ha tacche fini in millimetri ed è il più adatto. | Nota di correzione: assegna i punti per Righello in centimetri.","mc","Scelta dello strumento di misura adatto per piccoli spessori",null],[1,"Osserva la mappa delle distanze dei percorsi (in km): ci sono due percorsi dal Quartiere Residenziale alla Piscina — passando per la Fermata dell'Autobus (4 km + 5 km), oppure passando per il Parco (6 km + 4 km). Papà guida dal Quartiere Residenziale alla Piscina. La distanza più breve è ______ km.","9",[],"Passando per la Fermata dell'Autobus: 4 + 5 = 9 km; passando per il Parco: 6 + 4 = 10 km; la distanza più breve è 9 km. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Confronto delle distanze su più percorsi per trovare il tragitto più breve",{"kind":"route_distance_map","nodes":["Quartiere Residenziale","Fermata dell'Autobus","Parco","Piscina"],"edges":[["Quartiere Residenziale","Fermata dell'Autobus",4],["Fermata dell'Autobus","Piscina",5],["Quartiere Residenziale","Parco",6],["Parco","Piscina",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, quindi 800 + 60 = 860 cm; 1 km = 1000 m, quindi 35 × 1000 = 35000 m. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Conversione di unità composte (m e cm) e km in unità singole",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (tutti devono essere corretti)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Nota di correzione: tutti devono essere corretti.","fill","Conversione di una singola unità di peso in unità composte",null],[1,"Una papaya pesa 1680 g. È 1450 g più leggera di un'anguria. Quanti grammi pesa l'anguria?","3130 g",[],"La papaya è più leggera dell'anguria, quindi l'anguria è più pesante.\nPeso dell'anguria: 1680 + 1450 = 3130 (g)\nL'anguria pesa 3130 g. | Nota di correzione: sottrarre vedendo la parola \"più leggera\" comporta 0 punti.","word","Confronto inverso di peso (più leggera di)",null],[3,"Osserva la figura della bilancia in equilibrio. Ogni pera pesa ______ g.","120",[],"Massa totale dei pesetti = 200 + 100 + 50 + 10 = 360 g; ogni pera pesa 360 ÷ 3 = 120 g. | Nota di correzione: indicare il peso totale 360 g senza dividere per 3 comporta 0 punti.","fill","Sommare i pesetti sulla bilancia e poi dividere per trovare il peso unitario",{"kind":"balance_scale","left":[{"item":"Pera","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Secondo la figura della bilancia in equilibrio, il peso di 1 ▲ equivale al peso di ______ ■.","4",[],"2 ▲ = 8 ■, quindi 1 ▲ = 8 ÷ 2 = 4 ■. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Sostituzione di pesi equivalenti con simboli su una bilancia",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Una scatola di dolci lunari (compresa la scatola di latta) pesa 1 kg 250 g su una bilancia. Sapendo che la scatola vuota pesa 380 g, il peso netto dei dolci lunari all'interno è ______ g.","870",[],"1 kg 250 g = 1250 g; peso netto dei dolci lunari = 1250 - 380 = 870 g. | Nota di correzione: converti prima le unità composte in grammi prima di sottrarre.","fill","Peso lordo meno peso del contenitore vuoto (tara)",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Nota di correzione: ciascuna parte deve essere completamente corretta; scrivere 805 o 85 per (a) comporta 0 punti.","fill","Doppi zeri interni nella conversione da L a mL",null],[1,"Completa gli spazi vuoti con le unità di capacità adatte (L / mL):\n(a) Una confezione di tè al limone contiene circa 250 ______;\n(b) La capacità di una pentola da cucina per zuppe è circa 4 ______;\n(c) La capacità di un bollitore elettrico è circa 2000 ______.","(a) mL; (b) L; (c) mL",[],"Una bevanda in cartone si misura in mL; una pentola per zuppe contiene circa 4 L; 2000 mL equivalgono a 2 L, che corrisponde a un bollitore elettrico (2000 L sarebbe davvero troppo grande). | Nota di correzione: 1 punto per ciascuno spazio; (c) usa intenzionalmente 2000 per verificare l'abbinamento tra grandezza del numero e unità.","fill","Unità standard di capacità (L / mL) con senso della corrispondenza numero-unità",null],[1,"Quale dei seguenti contenitori di uso quotidiano ha una capacità maggiore di 1 L?","Secchio da bagno",["Tazza da caffè","Lattina di bibita","Ciotola per il riso"],"Una tazza da caffè, una lattina di bibita (circa 330 mL) e una ciotola per il riso contengono tutte meno di 1 L; un secchio da bagno contiene circa 8–10 L, cioè più di 1 L. | Nota di correzione: assegna i punti per Secchio da bagno.","mc","Senso quotidiano del confronto con la capacità di 1 L",null],[1,"Osserva la figura del misurino graduato da 500 mL (ogni tacca grande è 100 mL, divisa in 2 tacche piccole da 50 mL ciascuna). Ci sono ______ mL di acqua nel misurino graduato.","350",[],"300 mL più 1 tacca piccola (50 mL) = 350 mL. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Lettura delle tacche secondarie su un misurino graduato",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Una caraffa e un thermos vengono riempiti ciascuno fino all'orlo di acqua, e tutta l'acqua viene versata in misurini graduati. La differenza di capacità tra la caraffa e il thermos è ______ mL.","750",[],"Capacità della caraffa = 1400 mL; capacità del thermos = 650 mL; differenza = 1400 - 650 = 750 mL. | Nota di correzione: fai attenzione alle diverse scale massime e agli intervalli delle tacche dei due misurini.","fill","Sottrazione tra letture di due misurini graduati con scale diverse",{"kind":"measuring_cup_compare","cupA":{"name":"Caraffa","maxMl":2000,"waterMl":1400},"cupB":{"name":"Thermos","maxMl":1000,"waterMl":650}}],[1,"Un secchio grande viene riempito fino all'orlo di acqua e tutta l'acqua viene versata in due misurini graduati da 2 L. Il primo misurino è completamente pieno e il livello dell'acqua nel secondo misurino raggiunge la tacca degli 800 mL. La capacità del secchio grande è ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Nota di correzione: rispondere \"2 L 800 mL\" invece di convertire nella singola unità \"mL\" come richiesto fa perdere punti.","fill","Capacità totale distribuita su più di un misurino graduato",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L di succo di frutta può riempire completamente 4 bicchieri identici. La capacità di ciascun bicchiere è ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Divisione in parti uguali della capacità di 1 L",null],[3,"La tazza P, che ha una capacità \"minore di 1 L\", viene riempita d'acqua e tutta l'acqua viene versata in una brocca vuota Q. La brocca Q non è ancora piena. Quale delle seguenti conclusioni \"deve essere corretta\"?","La capacità della tazza P è minore di quella della brocca Q",["La capacità della brocca Q è maggiore di 1 L","La capacità della brocca Q è minore di 1 L","La tazza P e la brocca Q hanno la stessa capacità"],"Poiché tutta l'acqua di P non riesce a riempire Q, la capacità di Q deve essere maggiore di quella di P (quindi P è più piccola). Tuttavia, Q potrebbe essere 800 mL (meno di 1 L) oppure 1500 mL (più di 1 L), quindi nessun confronto con 1 L è garantito. | Nota di correzione: classica trappola di ragionamento logico avanzato di Hong Kong.","mc","Inferenza logica quando un contenitore non viene riempito completamente",null],[1,"Una bottiglia di succo d'arancia contiene 2 L. Ethan ne ha bevuti 450 mL. Quanti millilitri di succo d'arancia rimangono nella bottiglia?","1550 mL",[],"2 L = 2000 mL.\nSucco d'arancia rimasto: 2000 - 450 = 1550 (mL)\nNella bottiglia rimangono 1550 mL di succo d'arancia. | Nota di correzione: non convertire 2 L in 2000 mL e calcolare 450 - 2 comporta 0 punti.","word","Uniformare L e mL prima di sottrarre",null]],"MATH-P3-09-TIME24":[[1,"Quando la lancetta dei secondi sul quadrante di un orologio si sposta di 60 tacche piccole (1 giro completo), quanto tempo è trascorso?","1 minuto",["1 secondo","1 ora","60 minuti"],"1 tacca piccola per la lancetta dei secondi vale 1 secondo, quindi 60 tacche piccole sono 60 secondi = 1 minuto. | Nota di correzione: assegna i punti per 1 minuto.","mc","La lancetta dei secondi che compie 1 giro completo equivale a 1 minuto",null],[1,"Cyrus ha iniziato ad allacciarsi le scarpe quando il cronometro mostrava `00:14` e ha finito quando mostrava `00:41`. Ha impiegato ______ secondi per allacciarsi le scarpe.","27",[],"41 - 14 = 27 secondi. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Secondi trascorsi su un cronometro",null],[1,"Quale dei seguenti orari corrisponde a `21:08` nel formato a 24 ore?","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9, che è di sera (p.m.), quindi sono le 9:08 p.m. | Nota di correzione: assegna i punti per 9:08 p.m.","mc","Conversione dall'orario a 24 ore all'orario a 12 ore",null],[2,"Scrivi i seguenti orari nel \"formato a 24 ore\" (tutti devono essere corretti):\n(a) 4:05 p.m. = ______;\n(b) 12:25 a.m. (dopo mezzanotte) = ______;\n(c) 12:30 p.m. = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Aggiungi 12 alle 4 p.m. per ottenere 16:05; le 12:25 a.m. dopo mezzanotte si scrivono 00:25 nel formato a 24 ore; le 12:30 p.m. dopo mezzogiorno restano 12:30 senza aggiungere 12. | Nota di correzione: tutti devono essere corretti; scrivere 12:25 per (b), oppure 24:30 / 00:30 per (c), comporta 0 punti.","fill","Conversioni di mezzanotte 00:xx e mezzogiorno 12:xx; tutto o niente",null],[1,"Una biblioteca di quartiere è aperta dalle `09:30` alle `20:30`. Per quante ore è aperta la biblioteca in un giorno? ______ ore","11",[],"20:30 meno 09:30 = 11 ore. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Ore totali di apertura attraversando il mezzogiorno",null],[1,"Gli orari di partenza del traghetto da Central a Lamma Island sono: `07:15, 07:45, 08:15, 08:45`. Un traghetto parte ogni ______ minuti. Il prossimo traghetto partirà alle ______ (scrivi la risposta nel formato a 24 ore).","30, 09:15",[],"Traghetti consecutivi distano 30 minuti; 08:45 più 30 minuti dà 09:15. | Nota di correzione: 1 punto per ciascuno spazio; l'orario a 24 ore deve essere scritto con 4 cifre (09:15).","fill","Tabella oraria dei traghetti a intervalli fissi",null],[2,"La tabella oraria dell'autobus per l'aeroporto è: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) L'intervallo tra gli autobus delle `21:18` e delle `22:05` è di ______ minuti;\n(b) Papà arriva alla fermata alle 9:25 p.m. Deve aspettare almeno ______ minuti per il prossimo autobus.","(a) 47; (b) 40",[],"(a) Dalle 21:18 alle 22:00 ci sono 42 minuti, più 5 minuti dà 47 minuti; (b) le 9:25 p.m. sono le 21:25, quindi papà ha perso l'autobus delle 21:18 e deve aspettare quello delle 22:05: 35 + 5 = 40 minuti. | Nota di correzione: 1 punto per ciascuno spazio; per (b), converti in formato a 24 ore e riconosci che l'autobus delle 21:18 è già partito.","fill","Intervallo nella tabella oraria dell'autobus oltre l'ora e calcolo del tempo di attesa",null],[2,"Un film dura 1 ora e 50 minuti e finisce alle `15:20`. A che ora è iniziato il film nel formato a 12 ore (includi a.m. o p.m.)? ______ (Tutto deve essere corretto)","1:30 p.m.",[],"15:20 meno 1 ora e 50 minuti = 13:30, che corrisponde a 1:30 p.m. nel formato a 12 ore. | Nota di correzione: tutto deve essere corretto; omettere \"p.m.\" o non convertire nel formato a 12 ore comporta 0 punti.","fill","Procedere a ritroso per trovare l'ora di inizio nel formato a 12 ore",null],[3,"Un autobus notturno parte dalla città alle `23:35` e il viaggio dura 50 minuti. A che ora arriva l'autobus al capolinea? ______ (Scrivi la risposta nel formato a 24 ore)","00:25",[],"23:35 più 25 minuti raggiunge la mezzanotte 00:00, più i restanti 25 minuti dà 00:25. | Nota di correzione: scrivere 24:25 comporta 0 punti secondo la convenzione primaria di Hong Kong per il formato a 24 ore (00:00–23:59).","fill","Calcolo dell'orario a 24 ore attraversando la mezzanotte",null],[1,"(a) Il 2026 è un anno comune. Febbraio di quest'anno ha ______ giorni; (b) Il primo giorno di ogni settimana è ______.","(a) 28; (b) domenica",[],"Febbraio ha 28 giorni in un anno comune; nel programma scolastico di Hong Kong, il primo giorno della settimana è domenica. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Anno comune vs anno bisestile e primo giorno della settimana",null]],"MATH-P3-13-PARALLEL":[[1,"Tra le lettere maiuscole `E  H  K  M  V  Z`, quali lettere contengono \"rette parallele\"? ______ (Tutte devono essere corrette)","E, H, M, Z",[],"E ha tre linee orizzontali parallele; H ha due linee verticali parallele; M ha due lati esterni paralleli; Z ha la linea superiore e quella inferiore parallele; K e V non hanno linee parallele. | Nota di correzione: tutte devono essere corrette.","fill","Identificare rette parallele nelle lettere; tutto o niente",null]],"MATH-P3-15-TRIS":[[1,"Un filo di lana lungo 24 cm viene tagliato in tre pezzi uguali. Unendo questi tre pezzi alle estremità, che tipo di triangolo si forma?","Triangolo equilatero",["Triangolo rettangolo","Triangolo scaleno","Triangolo rettangolo isoscele"],"Tagliando in 3 pezzi uguali si ottengono tre lati da 8 cm ciascuno. Un triangolo con tre lati uguali è un triangolo equilatero. | Nota di correzione: assegna i punti per Triangolo equilatero.","mc","Tagliare uno spago in tre parti uguali per formare un triangolo",null],[1,"Osserva i quattro triangoli.\n(a) Triangolo rettangolo isoscele: ______; (b) Triangolo scaleno: ______; (c) Triangolo equilatero: ______.","(a) B; (b) C; (c) A",[],"B ha due lati uguali e un angolo retto; C ha tre lati di lunghezze tutte diverse; A ha tre lati uguali. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Classificazione dei triangoli inclusi rettangolo isoscele e definizioni inclusive di HK",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Quale dei seguenti gruppi di cannucce \"non può\" formare un triangolo?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"La somma dei due lati più corti di un triangolo deve essere maggiore del lato più lungo. Per 3 cm, 4 cm, 8 cm, si ha 3 + 4 = 7 < 8, quindi non possono formare un triangolo. | Nota di correzione: assegna i punti per 3 cm, 4 cm, 8 cm.","mc","Disuguaglianza triangolare: somma di due lati qualsiasi > terzo lato",null],[3,"Tagliando un quadrato lungo una delle sue diagonali si ottengono due triangoli di quale tipo?","Triangoli rettangoli isosceli",["Triangoli equilateri","Triangoli rettangoli scaleni","Triangoli ottusangoli"],"Un quadrato ha quattro lati uguali e quattro angoli retti. Tagliandolo lungo una diagonale si ottengono due triangoli, ciascuno con due lati uguali che formano un angolo retto, cioè triangoli rettangoli isosceli. | Nota di correzione: assegna i punti per Triangoli rettangoli isosceli; tagliare un rettangolo lungo una diagonale dà triangoli rettangoli scaleni.","mc","Tagliare un quadrilatero lungo la diagonale in due triangoli congruenti",null]],"MATH-P3-14-QUADS2":[[1,"La figura a destra è un parallelogramma ABCD con AB = 7 cm e BC = 5 cm (non in scala). Senza usare il righello, la lunghezza di AD è ______ cm e la lunghezza di CD è ______ cm.","5, 7",[],"I lati opposti di un parallelogramma hanno uguale lunghezza, quindi AD = BC = 5 cm e CD = AB = 7 cm. | Nota di correzione: 1 punto per ciascuno spazio.","fill","I lati opposti di un parallelogramma sono uguali",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Osserva i seguenti quadrilateri (tutti devono essere corretti):\n(a) Tutti i parallelogrammi: ______;\n(b) Parallelogrammi senza angoli retti: ______;\n(c) Quadrilatero con una sola coppia di lati opposti paralleli (trapezio): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Secondo la classificazione inclusiva dell'EDB di Hong Kong, quadrati, rettangoli e rombi hanno tutti due coppie di lati opposti paralleli e sono quindi parallelogrammi. Tra questi, C ed E non hanno angoli retti; il trapezio D ha una sola coppia di lati opposti paralleli. | Nota di correzione: ciascuna parte deve essere completamente corretta; omettere il quadrato A, il rettangolo B o il rombo E in (a) comporta 0 punti.","fill","Gerarchia inclusiva di HK: quadrati, rettangoli e rombi sono parallelogrammi",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Un trapezio isoscele ha la base minore di 4 cm, un lato obliquo di 5 cm e la base maggiore che è 3 volte la base minore. L'altro lato obliquo è lungo ______ cm e la base maggiore è lunga ______ cm.","5, 12",[],"I due lati obliqui di un trapezio isoscele sono uguali, quindi l'altro lato obliquo misura 5 cm; base maggiore = 4 × 3 = 12 cm. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Lati obliqui uguali di un trapezio isoscele più multiplo per la base maggiore",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"L'insegnante dà a Kylie due listelli forati da 8 cm e due listelli forati da 5 cm. Quale quadrilatero \"non può\" formare unendo questi quattro listelli alle estremità?","Rombo",["Rettangolo","Parallelogramma","Deltoide"],"Tutti e quattro i lati di un rombo devono essere di uguale lunghezza, mentre questi listelli hanno due lunghezze diverse (8 cm e 5 cm), quindi non si può formare un rombo. | Nota di correzione: assegna i punti per Rombo.","mc","Formazione di quadrilateri con 4 listelli",null],[2,"Su una tavola chiodata 5×5, tre vertici A(1,3), B(3,3) e C(2,1) sono uniti per formare i due lati AB e AC. Per aggiungere due segmenti rettilinei e completare un parallelogramma ABDC, su quale punto della griglia va posizionato il quarto vertice D? (Spostati orizzontalmente dello stesso numero di unità)","(4, 1) (2 unità a destra di C)",[],"Il lato AB si sposta di 2 unità a destra da (1,3) a (3,3). Il lato opposto CD deve essere parallelo e uguale ad AB, quindi spostandosi di 2 unità a destra da C(2,1) si ottiene D(4,1). | Nota di correzione: assegna i punti per aver tracciato D(4,1) e unito i segmenti con un righello sulla tavola chiodata o scheda.","fill","Completamento del vertice di un parallelogramma su tavola chiodata / griglia",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Un solido ha 7 facce in totale. Quale dei seguenti \"potrebbe essere\" il suo nome?","Prisma pentagonale",["Piramide quadrangolare","Piramide pentagonale","Prisma esagonale"],"Un prisma pentagonale ha 5 + 2 = 7 facce (anche una piramide esagonale ha 6 + 1 = 7 facce). Una piramide quadrangolare ha 5 facce, una piramide pentagonale ha 6 facce e un prisma esagonale ha 8 facce. | Nota di correzione: assegna i punti per Prisma pentagonale.","mc","Identificare un prisma o una piramide dal numero totale di facce",null],[1,"Un solido ha 8 facce in totale: (a) se è una piramide, è una piramide ______; (b) se è un prisma, è un prisma ______.","(a) ettagonale; (b) esagonale",[],"Numero di lati della base di una piramide = facce - 1 = 7 (piramide ettagonale); numero di lati della base di un prisma = facce - 2 = 6 (prisma esagonale). | Nota di correzione: 1 punto per ciascuno spazio.","fill","Distinguere le regole sul numero di facce per prismi e piramidi",null],[1,"Quale dei seguenti solidi ha \"nessuna superficie curva\"?","Prisma triangolare",["Cilindro","Cono","Sfera"],"Un cilindro, un cono e una sfera hanno tutti superfici curve; un prisma triangolare è formato da 2 triangoli e 3 rettangoli, tutte facce piane. | Nota di correzione: assegna i punti per Prisma triangolare.","mc","Distinguere superfici curve da facce piane nei solidi",null],[1,"La base di una piramide ettagonale è un ______, e ha ______ facce laterali triangolari.","ettagono, 7",[],"Una piramide a n lati ha un poligono di n lati come base e n facce laterali triangolari, quindi una piramide ettagonale ha un ettagono come base e 7 facce laterali triangolari. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Identificare la forma della base e le facce laterali di una piramide",null],[1,"Un quadrato ha ______ coppie di lati opposti paralleli, ______ lati uguali e ______ angoli retti.","2, 4, 4",[],"Un quadrato ha 2 coppie di lati opposti paralleli, 4 lati uguali e 4 angoli retti. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Proprietà di quadrati e rettangoli",null],[2,"Una lattina di bibita \"cilindrica\" viene appoggiata in verticale su un foglio di carta bianca e si traccia il contorno della sua base. Quale figura piana verrà disegnata?","Cerchio",["Quadrato","Rettangolo","Ovale"],"Entrambe le basi di un cilindro sono cerchi identici, quindi tracciando il contorno inferiore si ottiene un cerchio. | Nota di correzione: assegna i punti per Cerchio.","mc","Dedurre una figura piana tracciata dalla base di un solido",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie era originariamente rivolta verso Est. Dopo aver girato a sinistra di due angoli retti, quale direzione si trova \"alle sue spalle\"?","Est",["Sud","Ovest","Nord"],"Rivolta verso Est e girando a sinistra di 1 angolo retto guarda verso Nord; girando a sinistra di 2 angoli retti (180°) guarda verso Ovest. La domanda chiede la direzione alle sue spalle: quando guarda verso Ovest, Est è alle sue spalle! | Nota di correzione: assegna i punti per Est; molti alunni trascurano \"alle sue spalle\" e scelgono erroneamente Ovest.","mc","Doppia trappola: girare a sinistra di due angoli retti poi chiedere la direzione alle spalle",null],[2,"Osserva la mappa del quartiere (Nota: la freccia del Nord punta verso \"sinistra\"!):\n[Riga superiore: Molo, Fontana, Fermata minibus | Riga centrale: Minimarket, Parco, Bagni pubblici | Riga inferiore: Stazione taxi, Scuola, Ufficio postale]\n(a) La Fontana è a ______ del Parco;\n(b) Il Minimarket è a ______ del Parco;\n(c) I Bagni pubblici sono a ______ del Parco.","(a) Est; (b) Nord; (c) Sud",[],"Poiché la freccia del Nord punta a sinistra (Sinistra = Nord, Destra = Sud, Alto = Est, Basso = Ovest): la Fontana è sopra il Parco (Est); il Minimarket è a sinistra del Parco (Nord); i Bagni pubblici sono a destra del Parco (Sud). | Nota di correzione: 1 punto per ciascuno spazio; dare per scontato che \"in alto è Nord\" rende tutte le risposte sbagliate!","fill","Riorientamento dei punti cardinali quando il Nord punta a sinistra",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Molo","Fontana","Fermata minibus"],["Minimarket","Parco","Bagni pubblici"],["Stazione taxi","Scuola","Ufficio postale"]]}],[1,"Hillary è rivolta verso Sud e suo cugino minore si trova alla sua sinistra. Suo cugino si trova a ______ di Hillary.","Est",[],"Quando si è rivolti verso Sud, Est è a sinistra, Ovest è a destra e Nord è alle spalle. | Nota di correzione: assegna i punti per la risposta corretta.","fill","Determinare i punti cardinali destra/sinistra quando si guarda verso Sud",null]],"MATH-P3-17-BARCHART":[[1,"Osserva il grafico a barre orizzontali \"Programmi preferiti della Giornata Aperta degli alunni di 3ª primaria\" (ogni divisione rappresenta 2 alunni): Canto 12, Teatro 24, Magia 18, Danza 16.\n(a) Il numero di alunni a cui piace Teatro è ______ volte quello degli alunni a cui piace Canto;\n(b) A ______ alunni in più piace Magia rispetto a Danza;\n(c) Hanno votato ______ alunni di 3ª primaria in totale.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 volte; (b) 18 - 16 = 2 alunni; (c) 12 + 24 + 18 + 16 = 70 alunni. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Grafico a barre orizzontali con 1 divisione = 2 alunni e confronto multiplo",{"kind":"bar_chart","orientation":"horizontal","title":"Programmi preferiti della Giornata Aperta degli alunni di 3ª primaria","unitPerGrid":2,"items":[{"label":"Canto","value":12},{"label":"Teatro","value":24},{"label":"Magia","value":18},{"label":"Danza","value":16}]}],[2,"Secondo il grafico a barre \"Mete di viaggio preferite dagli alunni della classe 3C\" (1 voto per alunno: Giappone 10, Corea del Sud 5, Taiwan 6, Singapore 5):\n(a) Quali due mete hanno lo stesso numero di voti? (Tutte devono essere corrette) ______ e ______;\n(b) Sapendo che la classe 3C ha 30 alunni in totale, ______ alunni non hanno votato quel giorno.","(a) Corea del Sud, Singapore; (b) 4",[],"(a) Corea del Sud e Singapore hanno entrambe 5 voti; (b) Voti totali = 10 + 5 + 6 + 5 = 26 alunni, quindi 30 - 26 = 4 alunni non hanno votato. | Nota di correzione: (a) tutte devono essere corrette; (b) somma tutte e 4 le barre poi sottrai da 30.","fill","Trovare gli assenti dal totale della classe meno i voti; valori a pari merito (tutto o niente)",{"kind":"bar_chart","orientation":"vertical","title":"Mete di viaggio preferite dagli alunni della classe 3C","unitPerGrid":1,"items":[{"label":"Giappone","value":10},{"label":"Corea del Sud","value":5},{"label":"Taiwan","value":6},{"label":"Singapore","value":5}]}],[1,"Osserva il grafico a barre \"Bibite vendute ieri allo spaccio scolastico\" (ogni divisione rappresenta 5 confezioni): Latte fresco 25, Latte di soia 35, Succo d'arancia 15, Acqua 40.\n(a) Il totale delle confezioni vendute di ______ e ______ equivale alle vendite di Acqua (tutte devono essere corrette);\n(b) La differenza tra la bibita più venduta e quella meno venduta è ______ confezioni.","(a) Latte fresco, Succo d'arancia; (b) 25",[],"(a) Latte fresco (25) + Succo d'arancia (15) = 40 confezioni, uguale ad Acqua (40 confezioni); (b) 40 - 15 = 25 confezioni. | Nota di correzione: (a) tutte devono essere corrette.","fill","Grafico a barre con 1 divisione = 5 unità e somma di due barre uguale a un'altra",{"kind":"bar_chart","orientation":"vertical","title":"Bibite vendute ieri allo spaccio scolastico","unitPerGrid":5,"items":[{"label":"Latte fresco","value":25},{"label":"Latte di soia","value":35},{"label":"Succo d'arancia","value":15},{"label":"Acqua","value":40}]}],[2,"Il regolamento scolastico stabilisce che un corso extrascolastico aprirà una classe aggiuntiva solo se gli iscritti sono \"più di 15 alunni\". Secondo il grafico a barre (ogni divisione rappresenta 2 alunni): Coro 14, Olimpiadi di matematica 18, Nuoto 15 (7 divisioni e mezza), Danza 22. Quali corsi apriranno una classe aggiuntiva? (Tutti devono essere corretti)","Olimpiadi di matematica, Danza",[],"\"Più di 15 alunni\" non include Nuoto, che ha esattamente 15 alunni. Pertanto, solo Olimpiadi di matematica (18) e Danza (22) soddisfano il requisito. | Nota di correzione: tutti devono essere corretti; includere Nuoto (15 alunni) comporta 0 punti.","fill","\"Più di 15\" esclude 15; lettura delle mezze divisioni (1 divisione = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Iscrizioni ai corsi extrascolastici","unitPerGrid":2,"items":[{"label":"Coro","value":14},{"label":"Olimpiadi di matematica","value":18},{"label":"Nuoto","value":15},{"label":"Danza","value":22}]}],[1,"Indagine su come gli alunni della classe 3B vanno a scuola: Scuolabus 9, MTR 7, Autobus 6, A piedi 5.\n(a) Se 1 simbolo rappresenta 1 alunno, per Scuolabus si devono disegnare ______ simboli;\n(b) ______ alunni prendono i mezzi pubblici (MTR e Autobus) in totale;\n(c) Un titolo adatto per questo pittogramma è: \"______\".","(a) 9; (b) 13; (c) Mezzi usati dagli alunni della 3B per andare a scuola (qualsiasi titolo equivalente)",[],"(a) 9 alunni per Scuolabus significano 9 simboli; (b) 7 + 6 = 13 alunni; (c) Il titolo deve specificare il gruppo oggetto d'indagine (alunni della classe 3B) e l'argomento (mezzi per andare a scuola). | Nota di correzione: valutazione esatta per (a) e (b); togli punti in (c) se mancano il gruppo o l'argomento.","fill","Costruzione di un pittogramma 1 a 1 e scrittura di un titolo adeguato del grafico",{"kind":"pictogram_1to1","title":"Mezzi usati dagli alunni della 3B per andare a scuola","unitPerIcon":1,"items":[{"label":"Scuolabus","count":9},{"label":"MTR","count":7},{"label":"Autobus","count":6},{"label":"A piedi","count":5}]}],[1,"Osserva il grafico a barre \"Libri presi in prestito in biblioteca in una settimana\" (ogni divisione rappresenta 10 libri): Libri di racconti 60, Libri di scienze 40, Fumetti 80, Libri di consultazione 20.\n(a) Il genere più preso in prestito è ______, con ______ libri;\n(b) Il numero di Fumetti presi in prestito è ______ volte quello dei Libri di consultazione.","(a) Fumetti, 80; (b) 4",[],"(a) Fumetti ha la barra più alta a 80 libri; (b) 80 ÷ 20 = 4 volte. | Nota di correzione: 1 punto per ciascuno spazio.","fill","Grafico a barre con 1 divisione = 10 libri e confronto multiplo",{"kind":"bar_chart","orientation":"vertical","title":"Libri presi in prestito in biblioteca in una settimana","unitPerGrid":10,"items":[{"label":"Libri di racconti","value":60},{"label":"Libri di scienze","value":40},{"label":"Fumetti","value":80},{"label":"Libri di consultazione","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "it") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
