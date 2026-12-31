(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (max 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Nord</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Ogni ● rappresenta 1 ' + (legendTxt || 'persona') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Osserva le palline sull\'abaco nella figura e scrivi il numero di tre cifre rappresentato:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Centinaia ' + d[0] + ' palline, decine ' + d[1] + ' palline, unità ' + d[2] + ' palline, in totale fa ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['centinaia', 'da', 'u']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'trecentocinque', 'trecentozerocinque', 'trecentocinquanta', 'trentacinque'],
        ['608', 'seicentootto', 'seicentozerootto', 'seicentoottanta', 'sessantotto'],
        ['409', 'quattrocentonove', 'quattrocento zero nove', 'quattrocentonovanta', 'quarantanove'],
        ['702', 'settecentodue', 'settecento zero due', 'settecentoventi', 'settantadue']
      ]);
      return H.mkQ(1, 'Scrivi il numero di tre cifre « ' + pack[0] + ' » in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Con lo 0 alle decine bisogna fare attenzione a non saltare la posizione, quindi si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['cinquecentosette', '507', '570', '57', '5007'],
        ['ottocentoquaranta', '840', '804', '84', '480'],
        ['novecentododici', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » in cifre:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Allinea centinaia, decine e unità mettendo 0 nei posti vuoti: si ottiene ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + a + ' » in quale valore posizionale si trova?',
        'Centinaia', ['Decine', 'Unità', 'Migliaia'],
        'La 3ª cifra da destra rappresenta le centinaia, ' + a + ' vale ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + b + ' » quale valore rappresenta?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' è alle decine e rappresenta ' + b + ' decine, cioè ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'è formato da ' + h + ' centinaia e ' + t + ' decine e ' + u + ' unità: qual è il numero formato?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Confronta « ' + a + ' » e « ' + b + ' »: quale numero è più grande?',
        String(b), [String(a), 'Sono uguali', 'Non si possono confrontare'],
        'Le centinaia sono uguali, entrambe ' + h + ', confrontiamo le decine: 5 > 4, quindi ' + b + ' è maggiore.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Completa la sequenza seguendo la regola: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □, quale numero va al posto di □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Aggiungi 50 ogni volta: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Conta all\'indietro seguendo la regola: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □, quale numero va al posto di □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Togli 100 ogni volta (1 in meno alle centinaia), ottieni ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Quanto fanno 10 «100» messi insieme?',
        '1 000', ['100', '110', '10 000'],
        '10 centinaia formano esattamente mille (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Quale dei seguenti numeri di tre cifre è un «numero pari»?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Guarda la cifra delle unità: sono pari i numeri che terminano per 0, 2, 4, 6, 8; solo ' + even + ' corrisponde.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Quali sono rispettivamente il «numero maggiore di tre cifre» e il «numero minore di tre cifre»?',
        '999 e 100', ['999 e 101', '998 e 100', '1000 e 100'],
        'Il numero minore di tre cifre è 100, quello maggiore è 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Usando le carte cifra «0, 4, 7» una sola volta ciascuna, forma il [numero minore di tre cifre]. Qual è il risultato? (Attenzione: lo 0 non può stare alle centinaia!)',
        '407', ['047', '470', '704'],
        'Alle centinaia non può esserci 0: metti la cifra diversa da zero più piccola, cioè 4, poi subito 0 alle decine, ottenendo 407!',
        { mode: 'fill', trap: 'Per formare il numero minore di tre cifre, le centinaia non possono essere 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Usando le carte cifra «2, 5, 8» una sola volta ciascuna, forma il [numero dispari maggiore di tre cifre]. Qual è il risultato?',
        '825', ['852', '582', '285'],
        'Per un numero dispari, alle unità va messa la cifra dispari 5; le restanti 8 e 2 si mettono in ordine decrescente nelle cifre più alte, ottenendo 825 (852 è pari, non va bene!).',
        { mode: 'fill', trap: 'Per il numero dispari maggiore bisogna fissare una cifra dispari alle unità' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Partendo da « ' + start + ' », contando all\'indietro di 1 per 4 volte, a quale numero si arriva?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Contando all\'indietro attraverso il cambio di centinaio è facile sbagliare le decine' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Su un abaco a tre aste (centinaia, decine, unità), mettendo tutte e [4 le palline], qual è il «numero minore di tre cifre» che puoi rappresentare?',
        '103', ['400', '130', '004'],
        'Un numero di tre cifre deve avere almeno 1 pallina alle centinaia; mettendo le restanti 3 tutte alle unità si ottiene il minimo: 103!',
        { mode: 'fill', trap: 'Sull\'abaco, per il numero minore di tre cifre va lasciata almeno 1 pallina alle centinaia' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordina «508, 580, 805, 850» dal [maggiore al minore] (punti solo se tutto è corretto):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Fai attenzione alla richiesta dal «maggiore al minore»: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Ordine decrescente (dal maggiore al minore), non crescente' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Partendo da « ' + num + ' » quanti «10» ci sono [in totale]? (Attenzione: anche le centinaia vanno scomposte in 10!)',
        tens + ' mele', [(tens % 10) + ' mele', Math.floor(tens / 10) + ' mele', num + ' mele'],
        'Ogni 100 contiene 10 decine (10), quindi ' + num + ' contiene in totale ' + tens + ' gruppi da 10 (non guardare solo la cifra delle decine ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Guardare solo le decine dimenticando le decine contenute nelle centinaia' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Problema) I fogli colorati sono venduti in pacchi da 50. L\'insegnante ha bisogno di 320 fogli da distribuire agli alunni: quanti pacchi deve comprare come minimo? Quanti fogli avanzeranno?',
        'Almeno 7 pacchi, avanzano 30 fogli', ['Almeno 6 pacchi, avanzano 20 fogli', 'Almeno 7 pacchi, avanzano 20 fogli', 'Almeno 8 pacchi, avanzano 80 fogli'],
        '6 pacchi sono solo 300 fogli e non bastano; 7 pacchi sono 350 fogli e bastano, avanzando 350 - 320 = 30 fogli!',
        { mode: 'mc', trap: 'Acquisto a pacchi interi: se non bastano, occorre comprare 1 pacco in più' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Indovinello logico) Indovina un numero di tre cifre: ① è pari; ② la cifra delle centinaia è la cifra più grande di una sola cifra; ③ la cifra delle decine supera di 2 quella delle unità; ④ la somma delle sue cifre è 15. Qual è questo numero?',
        '942', ['924', '951', '960'],
        'Le centinaia sono 9, quindi decine + unità = 15 - 9 = 6; inoltre le decine superano le unità di 2, perciò decine 4 e unità 2 (pari). Risposta: 942!',
        { mode: 'mc', trap: 'Ragionamento con più condizioni sulle cifre' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Incolonna partendo dalle unità, somma ed esegui il riporto: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Quando le unità arrivano a 10 si riporta alle decine, e dalle decine a 10 alle centinaia, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Incolonna le cifre e sottrai con il prestito: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' = (ricorda di incolonnare le unità con le unità!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Incolonna unità con unità e decine con decine: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' centinaia più ' + (b / 100) + ' centinaia = ' + ((a + b) / 100) + ' centinaia = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Sapendo che ' + a + ' + ' + b + ' = ' + sum + ', allora ' + sum + ' − ' + b + ' quanto fa?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Addizione e sottrazione sono operazioni inverse: la somma meno uno degli addendi dà sempre l\'altro addendo ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Una macchinina costa ' + p1 + ' euro, una scatola di costruzioni costa ' + p2 + ' euro. Quanto si deve pagare in totale per comprare questi due giocattoli?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 100) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Sul ripiano superiore della libreria ci sono ' + a + ' libri di storie, su quello inferiore ce ne sono ' + b + ' . Quanti libri ci sono in più sul ripiano superiore rispetto a quello inferiore?',
        diff + ' libri', [(a + b) + ' libri', (diff + 10) + ' libri', (diff - 10) + ' libri'],
        a + ' − ' + b + ' = ' + diff + ' libri.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Completa: □ + ' + a + ' = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Con i riporti consecutivi dalle unità alle decine e alle centinaia, si ottiene esattamente 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Dopo la sottrazione le centinaia diventano 0 e non si scrivono; la risposta è il numero di due cifre ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Calcola: ' + h + ' − ' + b + ' = (attenzione: con 0 alle decine bisogna chiedere in prestito 1 alle centinaia, che diventa 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' non ha abbastanza unità per sottrarre; chiedendo 1 in prestito dalle centinaia, le decine diventano 9 e le unità diventano 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Prestito da un centinaio intero dimenticando che le decine diventano 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' = (attenzione al prestito con 0 alle decine!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Le unità non bastano, si chiede 1 alle decine (lo 0 alle decine chiede a sua volta 1 alle centinaia diventando 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Prestito oltre uno zero centrale' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' ha risparmiato ' + a + ' euro, rispetto a ' + p[1] + ' ne ha "di più": ' + diff + ' euro. ' + p[1] + ' quanti euro ha risparmiato?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' ne ha di più, quindi ' + p[1] + ' ne ha di meno; si usa la sottrazione: ' + a + ' − ' + diff + ' = ' + b + ' euro (non sommare solo perché leggi «in più»!).',
        { mode: 'fill', trap: 'Confronto inverso: sottrai anche se leggi "di più"' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'I ragazzi sono ' + a + ' , cioè sono «in meno» rispetto alle ragazze di ' + diff + ' . Quante sono le ragazze?',
        b + ' persone', [(a - diff) + ' persone', (b - 10) + ' persone', (a + b) + ' persone'],
        'I ragazzi sono di meno, quindi le ragazze sono di più; si usa l\'addizione: ' + a + ' + ' + diff + ' = ' + b + ' (non sottrarre solo perché leggi «in meno»!).',
        { mode: 'fill', trap: 'Confronto inverso: somma anche se leggi "di meno"' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Sottraendo = Minuendo - Differenza = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Errore: usare l\'addizione con sottraendo sconosciuto' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'In negozio ci sono ' + apples + ' mele, ' + oranges + ' arance e ' + chocs + ' scatole di cioccolatini. Quanti [frutti] ci sono in tutto nel negozio?',
        tot + ' mele', [(tot + chocs) + ' mele', (apples + chocs) + ' mele', (oranges + chocs) + ' mele'],
        'I cioccolatini non sono frutta (informazione superflua); il totale della frutta = ' + apples + ' + ' + oranges + ' = ' + tot + ' !',
        { mode: 'fill', trap: 'Distrazione da informazione superflua (i cioccolatini non sono frutta)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Problema con espressione) Il papà aveva 500 euro e ha comprato un paio di scarpe da ginnastica da ' + p1 + ' euro e uno zaino da ' + p2 + ' euro. Quanto resto deve ricevere?',
        change + ' €', [tot + ' €', (500 - p1) + ' €', (change + 10) + ' €'],
        'Espressione: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Spesa in due passaggi con sottrazioni successive per il resto' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Indovinello) Leonardo, calcolando « ' + a + ' + ' + b + ' », ha letto per sbaglio in ' + b + ' la cifra delle decine «5» come «8»: di quanto è più grande il suo risultato sbagliato rispetto a quello corretto?',
        '30', ['3', '300', '80'],
        'Alle decine ha visto 8 - 5 = 3 decine in più, quindi il risultato è maggiore di 30!',
        { mode: 'mc', trap: 'Errore alle decine: la differenza vale decine, non unità' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Sottrai da sinistra a destra: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi sottrai ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Da sinistra a destra: ' + a + ' + ' + b + ' = ' + (a + b) + ', poi sottrai ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Da sinistra a destra: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Sull\'autobus c\'erano ' + start + ' passeggeri; alla fermata ne sono scesi ' + off + ' e poi ne sono saliti ' + on + ' . Quanti passeggeri ci sono ora sull\'autobus?',
        ans + ' bambini', [(start - off - on > 0 ? start - off - on : start) + ' bambini', (start + off + on) + ' bambini', (ans + 2) + ' bambini'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' alunni.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Calcolo veloce: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Prima arrotonda alla decina: ' + a + ' + ' + c + ' = 100, poi aggiungi ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'In biblioteca i libri di storie per bambini erano ' + orig + ' libri, al mattino ne vengono prestati ' + out + ' e al pomeriggio i compagni ne restituiscono ' + ret + ' libri. Quanti libri ci sono ora in totale?',
        ans + ' libri', [(orig - out - ret) + ' libri', (orig + out + ret) + ' libri', (ans + 10) + ' libri'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' libri.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'La mamma ha portato 300 €, per la verdura ha speso ' + p1 + ' € e per la frutta ha speso ' + p2 + ' €. Quanto le rimane?',
        ans + ' €', [(p1 + p2) + ' €', (tot - p1 + p2) + ' €', (ans + 10) + ' €'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'Nella classe 2A ci sono ' + c1 + ' alunni, nella 2B ce ne sono ' + c2 + ' e nella 2C ce ne sono ' + c3 + ' alunni. Quanti alunni ci sono in totale in queste tre classi di seconda?',
        ans + ' persone', [(c1 + c2) + ' persone', (ans + 10) + ' persone', (ans - 10) + ' persone'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' alunni.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Quando si calcola «120 - 40 + 30», qual è l\'ordine corretto delle operazioni?',
        'Da sinistra a destra: prima 120 - 40 = 80, poi 80 + 30 = 110',
        ['Prima 40 + 30 = 70, poi 120 - 70 = 50', 'Prima 120 + 30 = 150, poi sottrarre 40 deve diventare sottrarre 70', 'Si calcola prima la parte più facile alla fine'],
        'Le addizioni e sottrazioni senza parentesi vanno eseguite «da sinistra a destra» in ordine! Calcolando prima 40 + 30 si ottiene la risposta sbagliata 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Un fioraio aveva 400 rose; al mattino ne ha vendute ' + sold + ' e a mezzogiorno ne sono arrivate ' + restock + ' . Quante rose ci sono ora nel negozio?',
        ans + ' penne', [(start - sold) + ' penne', (start + sold - restock) + ' penne', (ans + 10) + ' penne'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' matite.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Ci sono ' + a + ' €, ' + p[1] + ' Ci sono ' + b + ' €; dopo aver comprato insieme un regalo di compleanno da ' + price + ' €, quanto resta loro?',
        ans + ' €', [(a + b) + ' €', (a + b + price) + ' €', (ans + 10) + ' €'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' + ' + c + ' = (Attenzione, trappola frequente: non calcolare prima ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Calcola da sinistra a destra: ' + a + ' − ' + b + ' = ' + (a - b) + ', poi aggiungendo ' + c + ' e ottieni ' + ans + ' (sommando erroneamente prima ' + b + '+' + c + ' si ottiene per errore ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'In a - b + c, arrotondare erroneamente prima b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' + ' + c + ' = (Suggerimento: puoi spostare davanti «+ ' + c + ' » con il segno + e calcolarlo prima!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Sposta con il segno: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Riordina spostando i numeri con il proprio segno' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Alla fermata sono scese ' + off + ' persone e ne sono salite ' + on + ' , ora sull\'autobus ci sono ' + now + ' persone. Quanti passeggeri c\'erano [all\'inizio] sull\'autobus?',
        orig + ' bambini', [(now - off + on) + ' bambini', (now + off + on) + ' bambini', (orig + 2) + ' bambini'],
        'Procedimento inverso: sottrai chi è salito e riaggiungi chi è sceso: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' bambini!',
        { mode: 'fill', trap: 'Calcolo all\'indietro: inverti i segni + e -' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Calcolo veloce: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Sottrarre due numeri di seguito = sottrarre la loro somma: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Differenza tra sottrazioni consecutive arrotondate e a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'La scatola B contiene ' + b + ' biglie, la scatola A ne ha ' + d1 + ' in più della scatola B, e la scatola C ne ha ' + d2 + ' in meno della scatola A. Quante biglie ci sono nella scatola C?',
        c + ' pallini', [(b - d2) + ' pallini', (b + d1 + d2) + ' pallini', a + ' pallini'],
        'Prima trova la scatola A = ' + b + ' + ' + d1 + ' = ' + a + ' biglie; poi trova la scatola C = ' + a + ' − ' + d2 + ' = ' + c + ' pallini.',
        { mode: 'fill', trap: 'Confronto a due passaggi: attenzione al riferimento' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Calcola: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', poi sottrai ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Sottrazioni consecutive con cambio dalle centinaia' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Problema con espressione) La prima ha ' + a + ' alunni, la seconda ha ' + b + ' alunni e la terza ha ' + c + ' alunni. Quanti alunni hanno in totale la prima e la seconda in più rispetto alla terza?',
        diff + ' persone', [(a + b) + ' persone', (a + b + c) + ' persone', (diff + 10) + ' persone'],
        'Espressione: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' alunni.',
        { mode: 'word', trap: 'Somma di due gruppi e differenza con il terzo' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Quesito di logica) All\'inizio il cesto A aveva più mele del cesto B. La mamma ha tolto dal cesto A ' + move + ' mele e le ha messe nel cesto B; ora i due cesti hanno lo stesso numero di mele. Quante mele aveva [all\'inizio] il cesto A in più del cesto B?',
        diff + ' mele', [move + ' mele', (move + 10) + ' mele', (move * 4) + ' mele'],
        'A diminuisce di ' + move + ' mele mentre B aumenta di ' + move + ' mele: la differenza si riduce di ' + move + ' + ' + move + ' = ' + diff + ' mele, quindi all\'inizio ne aveva in più ' + diff + ' !',
        { mode: 'mc', trap: 'Pareggiamento: la differenza iniziale è il doppio della quantità spostata' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Trasforma l\'addizione ripetuta « ' + expr + ' » in una moltiplicazione e scrivi il risultato:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Ci sono ' + times + ' volte ' + n + ' sommati, si scrive ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Calcola: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Completa: □ × ' + a + ' = ' + prod + ', quale numero va nella casella □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Ripassa la tabellina del ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Quale delle seguenti operazioni ha lo stesso risultato di « ' + a + ' × ' + b + ' »?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Proprietà commutativa della moltiplicazione: scambiando l\'ordine dei fattori, il prodotto non cambia (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcola: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 volte ' + a + ' fa 0; qualsiasi numero moltiplicato per 0 dà 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcola: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 moneta da ' + a + ' significa ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Ogni scatola di crostatine ne contiene ' + per + ' e la mamma ne ha comprate ' + boxes + ' scatole. Quante crostatine ci sono in totale?',
        tot + ' mele', [(per + boxes) + ' mele', (tot + per) + ' mele', (tot - boxes) + ' mele'],
        per + ' × ' + boxes + ' = ' + tot + ' mele.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'formiche (6 zampe ciascuna)' : 'cagnolini (4 zampe ciascuno)';
      return H.mkQ(1, 'Sul prato ci sono ' + n + ' uova ' + ani + '. Quante zampe hanno in totale?',
        (legs * n) + ' lati', [(legs + n) + ' lati', (legs * (n + 1)) + ' lati', (legs * (n - 1)) + ' lati'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' zampe.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' settimane: quanti giorni sono in totale?',
        days + ' giorni', [(weeks * 5) + ' giorni', (weeks + 7) + ' giorni', (days + 7) + ' giorni'],
        '1 settimana = 7 giorni, ' + weeks + ' × 7 = ' + days + ' giorni.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Ogni album può contenere 10 figurine, ' + n + ' album: quante figurine possono contenere in totale?',
        (n * 10) + ' adesivi', [(n + 10) + ' adesivi', (n * 5) + ' adesivi', (n * 10 + 10) + ' adesivi'],
        '10 × ' + n + ' = ' + (n * 10) + ' adesivi.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Ci sono ' + base + ' perle rosse e il numero di perle blu è ' + k + ' volte quello delle rosse. Quante perle blu ci sono?',
        ans + ' pallini', [(base + k) + ' pallini', (ans + base) + ' pallini', (ans - k) + ' pallini'],
        base + ' × ' + k + ' = ' + ans + ' pallini.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'All\'assemblea gli alunni si mettono in ' + r + ' file, e in ogni fila ci sono ' + c + ' alunni. Quanti alunni ci sono in totale?',
        tot + ' persone', [(r + c) + ' persone', (tot + r) + ' persone', (tot - c) + ' persone'],
        c + ' × ' + r + ' = ' + tot + ' alunni.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » è uguale a « ' + a + ' × □»; quale numero va nel riquadro □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' volte ' + a + ' più ancora 1 volta ' + a + ', in totale sono ' + (b + 1) + ' volte ' + a + ', cioè ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Significato della moltiplicazione: aggiungere 1 gruppo aumenta il moltiplicatore di 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Confronta «0 × ' + n + ' » e «0 + ' + n + ' »: quale risultato è maggiore?',
        '0 + ' + n + ' è maggiore', ['0 × ' + n + ' è maggiore', 'Sono uguali', 'Entrambe fanno 0'],
        '0 × ' + n + ' = 0, ma 0 + ' + n + ' = ' + n + ', quindi 0 + ' + n + ' è maggiore!',
        { mode: 'mc', trap: '0 moltiplicato per qualsiasi numero fa 0; 0 sommato a qualsiasi numero non lo cambia' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' e ' + friends + ' amici comprano ciascuno ' + each + ' polpette di pesce. Quante polpette di pesce comprano in totale?',
        tot + ' pallini', [(friends * each) + ' pallini', (each + friends) + ' pallini', (tot + each) + ' pallini'],
        'Numero totale di persone = ' + name + ' (1 persona) + ' + friends + ' amici = ' + people + ' persone! In totale comprano ' + each + ' × ' + people + ' = ' + tot + ' pallini.',
        { mode: 'fill', trap: 'Protagonista e N amici (dimenticando di contare il protagonista)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Nella scarpiera ci sono ' + pairs + ' paia di scarpe da ginnastica. Quante scarpe [singole] ci sono in totale nella scarpiera?',
        tot + ' uova', [pairs + ' uova', (pairs + 2) + ' uova', (pairs * 4) + ' uova'],
        '1 paio = 2 scarpe, ' + pairs + ' paia = 2 × ' + pairs + ' = ' + tot + ' uova!',
        { mode: 'fill', trap: 'Quantità nascosta (1 paio = 2 unità)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Ogni penna costa ' + p + ' €, Lorenzo ne ha comprate ' + q + ' e ha pagato 60 €. Quanto deve ricevere di resto?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + p) + ' €'],
        'Costo totale = ' + p + ' × ' + q + ' = ' + (p * q) + ' €; resto = 60 - ' + (p * q) + ' = ' + change + ' € (non rispondere con il costo totale!).',
        { mode: 'fill', trap: 'Dimenticare di sottrarre dal denaro pagato per trovare il resto' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Ogni panino dolce costa ' + p + ' €, il papà ha comprato «mezza dozzina» di panini dolci. Quanto deve pagare in totale?',
        tot + ' €', [(p * 12) + ' €', (p * 5) + ' €', (p + 6) + ' €'],
        'Mezza dozzina = 6 pezzi, quindi in totale si paga ' + p + ' × 6 = ' + tot + ' euro.',
        { mode: 'fill', trap: 'Quantità nascosta (mezza dozzina = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Quesito di logica) Lungo il viale diritto davanti alla scuola sono stati piantati ' + trees + ' alberi e la distanza tra due alberi vicini è di ' + gap + ' m. Quanti metri ci sono dal 1° all\'ultimo albero (il ' + trees + ' ° albero)? (Attenzione a contare gli intervalli!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' alberi ci sono solo (' + trees + ' − 1) = ' + (trees - 1) + ' intervalli! Distanza = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (non moltiplicare direttamente per ' + trees + '!)。',
        { mode: 'word', trap: 'Problema degli alberi: intervalli = numero di alberi meno 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 e 3 × 4', '2 × 5 e 3 × 4', '2 × 6 e 3 × 5', '2 × 7 e 3 × 4'],
        [18, '2 × 9 e 3 × 6', '2 × 8 e 3 × 6', '2 × 9 e 4 × 5', '3 × 5 e 2 × 9'],
        [24, '3 × 8 e 4 × 6', '3 × 7 e 4 × 6', '3 × 8 e 4 × 5', '4 × 7 e 3 × 8']
      ]);
      return H.mkQ(3, '(Sfida) In quale coppia di moltiplicazioni il prodotto di entrambe è esattamente « ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' hanno entrambi prodotto uguale a ' + pack[0] + '。',
        { mode: 'mc', trap: 'Coppie di tabelline con lo stesso prodotto' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Pensa alla tabellina: ' + d + ' × ' + q + ' = ' + n + ', quindi il quoziente è ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Scomponi ' + n + ' caramelle divise in parti uguali tra ' + d + ' bambini: quante caramelle riceve ciascuno?',
        q + ' pallini', [(q + 1) + ' pallini', (n - d) + ' pallini', (q - 1) + ' pallini'],
        n + ' ÷ ' + d + ' = ' + q + ' pallini.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Ci sono ' + tot + ' mele, mettendo ' + per + ' in ogni sacchetto: quanti sacchetti si riempiono esattamente?',
        bags + ' sacchetti', [per + ' sacchetti', (bags + 1) + ' sacchetti', (tot - per) + ' sacchetti'],
        tot + ' ÷ ' + per + ' = ' + bags + ' sacchetti.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Dalla moltiplicazione « ' + a + ' × ' + b + ' = ' + prod + ' », quale divisione si può scrivere?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Il prodotto diviso per un fattore è uguale all\'altro fattore: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Nella divisione « ' + n + ' ÷ ' + d + ' = ' + q + ' », quali sono rispettivamente il divisore e il quoziente?',
        'Il divisore è ' + d + ', il quoziente è ' + q,
        ['Il divisore è ' + n + ', il quoziente è ' + d, 'Il divisore è ' + q + ', il quoziente è ' + d, 'Il divisore è ' + d + ', il quoziente è ' + n],
        n + ' è il dividendo, ' + d + ' è il divisore, ' + q + ' è il quoziente.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Scomponi ' + a + ' oggetti divisi in parti uguali tra ' + a + ' persone: ciascuno riceve 1 oggetto!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Qualsiasi numero diviso 1 dà sé stesso: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calcola: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Nel piatto vuoto ci sono 0 caramelle; divise tra ' + d + ' persone, ciascuno riceve 0 caramelle.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Compri ' + q + ' penne uguali e paghi in totale ' + tot + ' euro: quanto costa in media ogni penna?',
        p + ' €', [(p + 1) + ' €', (tot - q) + ' €', (p - 1) + ' €'],
        tot + ' ÷ ' + q + ' = ' + p + ' euro.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Partendo da ' + n + ' , sottraendo ripetutamente ' + d + ', quante volte bisogna sottrarre per arrivare esattamente a 0?',
        q + ' volte', [d + ' volte', (q + 1) + ' volte', (n - d) + ' volte'],
        'La divisione è un modo rapido per fare sottrazioni ripetute: ' + n + ' ÷ ' + d + ' = ' + q + ' volte.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Nel cestino ci sono ' + a + ' arance e ' + b + ' mele: il numero delle arance è quante volte quello delle mele?',
        k + ' volte', [(a - b) + ' volte', (k + 1) + ' volte', b + ' volte'],
        a + ' ÷ ' + b + ' = ' + k + ' volte.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' giorni a quante settimane corrispondono?',
        w + ' settimane', [(w + 1) + ' settimane', (days - 7) + ' settimane', (w - 1) + ' settimane'],
        days + ' ÷ 7 = ' + w + ' settimane.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Completa: □ ÷ ' + a + ' = ' + b + ': quale numero va nel quadratino □? (Attenzione: non usare la divisione!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividendo = divisore × quoziente = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Per trovare il dividendo bisogna moltiplicare' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Completa: ' + a + ' ÷ □ = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Divisore = dividendo ÷ quoziente = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Errore: usare sottrazione o moltiplicazione per trovare il divisore' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' e ' + friends + ' amici dividono in parti uguali ' + tot + ' figurine: quante ne riceve ciascuno?',
        each + ' adesivi', [Math.round(tot / friends) + ' adesivi', (each + 1) + ' adesivi', (tot - friends) + ' adesivi'],
        'Ci sono in tutto ' + name + ' (1 persona) + ' + friends + ' amici = ' + people + ' persone! Ciascuno riceve ' + tot + ' ÷ ' + people + ' = ' + each + ' adesivi.',
        { mode: 'fill', trap: 'Protagonista e N amici in parti uguali (il divisore è N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Ci sono ' + a + ' libri di fiabe; il numero di libri di fiabe è ' + k + ' volte quello dei fumetti. Quanti fumetti ci sono?',
        b + ' libri', [(a - k) + ' libri', (a + k) + ' libri', (b + 1) + ' libri'],
        'I libri di fiabe sono di più e i fumetti di meno, quindi per trovare i fumetti si usa la divisione: ' + a + ' ÷ ' + k + ' = ' + b + ' fumetti (attenzione: «volte» qui non significa moltiplicare!).',
        { mode: 'fill', trap: 'Errore: moltiplicare in un problema inverso con «volte»' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Quale di queste espressioni «ha significato e dà come risultato 0»?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        'Lo 0 può essere il dividendo (0 ÷ 6 = 0), ma lo 0 non può mai essere il divisore (6 ÷ 0 non ha significato)!',
        { mode: 'mc', trap: 'Lo 0 non può essere divisore' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Prendi un nastro lungo ' + len + ' cm, piegalo a metà una volta e poi di nuovo a metà (2 pieghe in totale), poi taglialo: quanto è lungo ogni pezzo?',
        ans + ' centimetri', [(len / 2) + ' centimetri', (len - 2) + ' centimetri', (ans + 2) + ' centimetri'],
        'Piegando a metà 1 volta si ottengono 2 pezzi, piegando 2 volte si ottengono 2 × 2 = 4 pezzi! Ogni pezzo è lungo ' + len + ' ÷ 4 = ' + ans + ' cm (non dividere per 2!).',
        { mode: 'fill', trap: 'Piegando a metà due volte si ottengono 4 pezzi, non 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Problema con operazione) La maestra ha ' + a + ' mele rosse e ' + b + ' mele verdi; divide tutte le mele in parti uguali su ' + d + ' piatti: quante mele ci sono su ogni piatto?',
        each + ' mele', [tot + ' mele', (each + 1) + ' mele', (each - 1) + ' mele'],
        'Totale = ' + a + ' + ' + b + ' = ' + tot + ' mele; per ogni piatto = ' + tot + ' ÷ ' + d + ' = ' + each + ' mele.',
        { mode: 'word', trap: 'Problema a due passaggi: prima sommare, poi dividere in parti uguali' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Sfida) Un listello di legno lungo ' + tot + ' cm viene tagliato in parti uguali «con ' + cuts + ' tagli»: quanto è lungo ogni pezzetto? (Attenzione: facendo ' + cuts + ' tagli, quanti pezzi si ottengono?)',
        each + ' centimetri', [Math.round(tot / cuts) + ' centimetri', (each + 1) + ' centimetri', (tot - cuts) + ' centimetri'],
        'Con ' + cuts + ' tagli si ottengono ' + cuts + ' + 1 = ' + segs + ' pezzi! Ogni pezzo è lungo ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm (non dividere direttamente per ' + cuts + '!)。',
        { mode: 'word', trap: 'Numero di pezzi = numero di tagli più 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calcola: ' + n + ' ÷ ' + d + ' = (scrivi quoziente e resto)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', resto ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Nella divisione con resto «□ ÷ ' + d + ' = 6 … ★», qual è il valore massimo possibile del resto ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Il resto deve essere minore del divisore, quindi il resto massimo = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Quale delle seguenti divisioni con resto è [SBAGLIATA]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'In 31 ÷ 6 = 4 … 7, il resto 7 è maggiore del divisore 6: significa che il quoziente è troppo piccolo (dovrebbe essere 5 con resto 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Scomponi ' + n + ' biglie vengono divise in parti uguali tra ' + d + ' bambini: dopo che ciascuno ha ricevuto ' + q + ' biglie, quante ne avanzano?',
        r + ' pallini', [q + ' pallini', (d - r) + ' pallini', (r + 1) + ' pallini'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', ne avanzano ' + r + ' pallini.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Ci sono ' + n + ' arance; mettendo ' + per + ' arance in ogni sacchetto, quanti sacchetti si riescono a riempire al massimo? Quante arance avanzano?',
        q + ' sacchetti, resto ' + r + ' mele', [r + ' sacchetti, resto ' + q + ' mele', (q + 1) + ' sacchetti, resto 0', (q - 1) + ' sacchetti, resto ' + (r + per) + ' mele'],
        n + ' ÷ ' + per + ' = ' + q + ' (sacchetti) … ' + r + ' (arance).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Un numero diviso ' + d + ', il quoziente è ' + q + ', dà resto ' + r + '. Qual è questo numero?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividendo = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' giorni corrispondono a quante settimane e quanti giorni?',
        w + ' settimane e ' + r + ' giorni', [(w + 1) + ' settimane e ' + r + ' giorni', r + ' settimane e ' + w + ' giorni', w + ' settimane e ' + (7 - r) + ' giorni'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Quale dei seguenti numeri diviso ' + d + ' dà «resto zero»?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', divisione esatta senza resto.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'In «□ ÷ ▲ = 5 … ' + r + ' », qual è il valore [MINIMO] del divisore ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Il divisore deve essere maggiore del resto ' + r + ', quindi il divisore minimo è ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Dividendo qualsiasi «numero dispari» (per esempio ' + odd + ') per 2, qual è sempre il resto?',
        '1', ['0', '2', '3'],
        'Un numero pari diviso 2 dà resto 0, un numero dispari diviso 2 dà sempre resto 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Qual è il numero intero più grande da inserire nel quadratino □ affinché «□ × ' + d + ' ＜ ' + n + ' » sia vero?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', mentre ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', quindi il massimo da inserire è ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Ogni figurina costa ' + p + ' euro; Sofia ha ' + money + ' euro: quante figurine può comprare al massimo? Quanti euro le restano?',
        q + ' figurine, resto ' + r + ' €', [(q + 1) + ' figurine, resto 0 euro', r + ' figurine, resto ' + q + ' €', q + ' figurine, resto ' + (p - r) + ' €'],
        money + ' ÷ ' + p + ' = ' + q + ' (figurine) … ' + r + ' (euro).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Ci sono ' + people + ' bambini prendono il taxi per andare al parco; ogni taxi può portare al massimo ' + cap + ' persone. Quanti taxi servono al minimo?',
        (full + 1) + ' taxi', [full + ' taxi', (full + 2) + ' taxi', r + ' taxi'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxi) … ' + r + ' (persone); le ' + r + ' persone rimaste hanno bisogno di 1 altro taxi (arrotondamento per eccesso), quindi servono almeno ' + (full + 1) + ' taxi!',
        { mode: 'fill', trap: 'Arrotondamento per eccesso con resto (minimo necessario)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Con ' + need + ' fiori si forma un mazzo; il fioraio ha ' + tot + ' fiori: quanti mazzi completi può preparare al massimo?',
        q + ' mazzi', [(q + 1) + ' mazzi', r + ' mazzi', (q - 1) + ' mazzi'],
        tot + ' ÷ ' + need + ' = ' + q + ' (mazzi) … ' + r + ' (fiori); i ' + r + ' fiori rimasti non bastano per 1 mazzo (troncamento), quindi al massimo ' + q + ' mazzi!',
        { mode: 'fill', trap: 'Troncamento del resto (massimo realizzabile)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'La maestra ha ' + tot + ' caramelle e vuole dividerle in parti uguali tra ' + d + ' compagni senza resto. Quante caramelle in più deve comprare al minimo l\'insegnante?',
        add + ' pallini', [r + ' pallini', d + ' pallini', (add + d) + ' pallini'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; con il resto di ' + r + ' caramelle, comprandone altre ' + d + ' − ' + r + ' = ' + add + ' si riesce a fare esattamente un altro giro!',
        { mode: 'fill', trap: 'Completare il resto (divisore meno resto)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Nella scatola ci sono ' + tot + ' biscotti, messi in pacchetti da ' + d + ' ciascuno. Quanti biscotti bisogna «togliere» al minimo affinché i rimanenti riempiano un numero esatto di pacchetti?',
        r + ' biscotti', [(d - r) + ' biscotti', q + ' biscotti', d + ' biscotti'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; togliendo il resto in più di ' + r + ' biscotti la divisione è esatta!',
        { mode: 'fill', trap: 'Distinguere tra togliere (resto) e aggiungere (divisore meno resto)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'In «□ ÷ ' + d + ' = ' + q + ' … ★», qual è il valore 【massimo】 possibile per il dividendo □?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Per rendere massimo il dividendo, il resto deve avere il valore massimo (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Il dividendo massimo richiede il resto massimo d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Rosso', 'Giallo', 'Blu', 'Verde'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Le bandierine dell\'aula magna si ripetono nell\'ordine di 4 colori «Rosso, Giallo, Blu, Verde, Rosso, Giallo, Blu, Verde…». Di che colore è la ' + n + ' ª bandierina?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Gruppi da 4 bandierine: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' gruppi con resto ' + r + ' bandierine; il resto ' + r + ' corrisponde al ' + (r || 4) + ' ° colore di ogni gruppo: ' + ans + '!',
        { mode: 'mc', trap: 'Usare il resto per trovare la posizione nei problemi periodici' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Perlina rossa', 'Perlina gialla', 'Perlina blu', 'Perlina bianca', 'Perlina verde'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Sfida) Un braccialetto è formato ripetendo gruppi di 5 perline «rossa, gialla, blu, bianca, verde». Di che colore è la ' + n + ' ª perlina? (Attenzione: non c\'è resto!)',
        'Perlina verde', ['Perlina rossa', 'Perlina gialla', 'Perlina bianca'],
        n + ' ÷ 5 = ' + (n / 5) + ' gruppi esatti senza resto, quindi è proprio del ' + (n / 5) + ' ° gruppo 【l\'ultima perlina】: perlina verde (non confondere con la 1ª perlina rossa!).',
        { mode: 'mc', trap: 'Divisione esatta (resto 0) corrisponde all\'ultimo elemento del gruppo' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Problema con calcolo) Nella classe 2A ci sono ' + boys + ' maschi e ' + girls + ' femmine che vanno in barca a remi; ogni barca porta al massimo ' + cap + ' persone. Quante barche bisogna noleggiare al minimo per tutta la classe?',
        boats + ' barche', [Math.floor(tot / cap) + ' barche', (boats + 1) + ' barche', (tot % cap) + ' barche'],
        'Numero totale di persone = ' + boys + ' + ' + girls + ' = ' + tot + ' persone; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (barche) … ' + (tot % cap) + ' (persone); arrotondando per eccesso servono almeno ' + boats + ' barche.',
        { mode: 'word', trap: 'Sommare prima il numero di persone e poi arrotondare per eccesso per le barche' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Osserva le palline sull\'abaco nella figura e scrivi il numero di quattro cifre rappresentato:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Migliaia ' + d[0] + ', centinaia ' + d[1] + ', decine ' + d[2] + ', unità ' + d[3] + ', si scrive ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['mila', 'centinaia', 'da', 'u']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'tremila zero quarantacinque', 'tremila quarantacinque', 'tremila zero quattro cinque', 'trecentoquarantacinque'],
        ['5 208', 'cinquemila duecento zero otto', 'cinquemila duecento otto', 'cinquemila zero duecento zero otto', 'cinquemila duecento ottanta'],
        ['7 060', 'settemila zero sessanta', 'settemila sessanta', 'settemila zero sei', 'settemila seicento']
      ]);
      return H.mkQ(1, 'Leggi il numero di quattro cifre « ' + pack[0] + ' » in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Lo 0 intermedio deve essere letto «zero», mentre lo 0 finale non si legge; si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'quattromila zero sei', 'quattromila zero zero sei', 'quattromila sessanta', 'quattromila seicento'],
        ['6 009', 'seimila zero nove', 'seimila zero zero nove', 'seimila novanta', 'seicento zero nove'],
        ['8 003', 'ottomila zero tre', 'ottomila zero zero tre', 'ottomila trenta', 'ottomila trecento']
      ]);
      return H.mkQ(1, 'Leggi il numero di quattro cifre « ' + pack[0] + ' » in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Due 0 consecutivi in mezzo si leggono come un solo «zero»; si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['duemila zero cinquanta', '2 050', '2 500', '2 005', '250'],
        ['cinquemila trecento zero quattro', '5 304', '5 340', '5 034', '534'],
        ['novemila zero otto', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » in cifre:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Allinea le quattro cifre (migliaia, centinaia, decine, unità) completando con 0, e ottieni ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + a + ' » in quale valore posizionale si trova?',
        'Migliaia', ['Centinaia', 'Decine', 'Decine di migliaia'],
        'Contando da destra, la 4ª cifra è quella delle migliaia, ' + a + ' vale ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + b + ' » quale valore rappresenta?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' è alle centinaia e rappresenta ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Calcola: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Non ci sono cifre alle centinaia, quindi si mette 0; insieme si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Confronta « ' + a + ' » e « ' + b + ' », quale è maggiore?',
        String(b), [String(a), 'Sono uguali', 'Non si possono confrontare'],
        'Le migliaia sono uguali, alle centinaia 9 ＞ 8, quindi ' + b + ' è maggiore.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Conta in avanti seguendo la sequenza: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □, quale numero va al posto di □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Aggiungendo 500 ogni volta: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Quanti « ' + unit + ' » insieme formano esattamente 1 000?',
        cnt + ' mele', [(cnt * 2) + ' mele', (cnt + 1) + ' mele', (cnt === 10 ? 100 : 10) + ' mele'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Di quanto è maggiore «il più piccolo numero di quattro cifre» rispetto al «più grande numero di tre cifre»?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'è formato da ' + th + ' migliaia e ' + t + ' decine che numero formano?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (si mette 0 alle centinaia e alle unità).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Quale dei seguenti numeri di quattro cifre, letto in numeri cinesi, 【non richiede di pronunciare nessuno «zero»】?',
        '3 400', ['3 040', '3 404', '3 004'],
        'I due 0 di 3 400 sono entrambi alla fine e non vanno letti (si legge «tremila quattrocento»); gli altri tre numeri hanno tutti uno 0 in mezzo e devono leggere «zero»!',
        { mode: 'mc', trap: 'Gli zeri finali non si leggono, gli zeri intermedi si leggono sempre' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Usando le carte numeriche «0, 3, 6, 8» una volta ciascuna, forma 【il più piccolo numero di quattro cifre】. Qual è la risposta?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Non si può mettere 0 alle migliaia: si mette prima la cifra più piccola diversa da zero (3), subito dopo 0 alle centinaia, e le altre in ordine crescente ottenendo 3 068!',
        { mode: 'fill', trap: 'Per formare il numero più piccolo di quattro cifre, le migliaia non possono essere 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Usando le carte numeriche «1, 4, 7, 9» una volta ciascuna, forma 【il più grande numero pari di quattro cifre】. Qual è la risposta?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Un numero pari deve avere una cifra pari alle unità (4); le rimanenti 9, 7, 1 vanno in ordine decrescente nei posti più alti, ottenendo 9 714 (9 741 è dispari!).',
        { mode: 'fill', trap: 'Per il numero pari più grande bisogna fissare una cifra pari alle unità' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Partendo da « ' + start + ' », contando all\'indietro di 1 per 4 volte, a quale numero si arriva?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Contare all\'indietro attraverso le migliaia con prestiti consecutivi' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Ordina «4 080, 4 008, 4 800, 4 088» 【dal più piccolo al più grande】 (punti solo se tutti corretti):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Confronta prima le centinaia, poi le decine e le unità: 4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800.',
        { mode: 'mc', trap: 'Ordinamento di numeri di quattro cifre con molti zeri' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Partendo da « ' + num + ' », quanti «100» contiene 【in totale】?',
        h + ' mele', [(h % 10) + ' mele', Math.floor(h / 10) + ' mele', (h * 10) + ' mele'],
        'Ogni 1 000 ci sono 10 gruppi da 100, quindi ' + num + ' contiene in totale ' + h + ' gruppi da 100 (non guardare solo la cifra delle centinaia!).',
        { mode: 'fill', trap: 'Guardare solo le centinaia dimenticando le centinaia contenute nelle migliaia' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Sfida) Su un abaco a quattro aste (migliaia, centinaia, decine, unità), usando tutte le 【5 palline】, quali sono rispettivamente «il più grande numero di quattro cifre» e «il più piccolo numero di quattro cifre» che si possono rappresentare?',
        'Massimo 5 000, minimo 1 004', ['Massimo 5 000, minimo 1 040', 'Massimo 5 555, minimo 1 004', 'Massimo 4 100, minimo 1 004'],
        'Mettendo tutte le palline sulle migliaia si ottiene il massimo 5 000; lasciandone 1 sulle migliaia e mettendo le altre 4 sulle unità si ottiene il minimo 1 004!',
        { mode: 'mc', trap: 'Formare il massimo e il minimo numero di quattro cifre con un numero fisso di palline sull\'abaco' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Sfida) Usando le carte numeriche «1, 5, 8, 9» una volta ciascuna, forma un numero di quattro cifre 【più vicino possibile a 6 000】. Qual è la risposta?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 dista solo 19 da 6 000: è la combinazione più vicina a 6 000!',
        { mode: 'mc', trap: 'Per avvicinarsi il più possibile a 6000 bisogna usare 59XX il più grande possibile' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' metri (m) a quanti centimetri (cm) equivalgono?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, quindi ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' centimetri a quanti metri equivalgono?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Ogni 100 cm equivalgono a 1 m, quindi ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm» a quanti centimetri equivalgono?',
        tot + ' centimetri', [(m * 10 + cm) + ' centimetri', (m + cm) + ' centimetri', (tot + 10) + ' centimetri'],
        m + ' m = ' + (m * 100) + ' cm, più ' + cm + ' cm = ' + tot + ' centimetri.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' centimetri a quanti metri e quanti centimetri equivalgono?',
        m + ' m ' + cm + ' centimetri', [cm + ' m ' + m + ' centimetri', (m * 10) + ' m ' + cm + ' centimetri', (m + 1) + ' m ' + cm + ' centimetri'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' centimetri.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['La lunghezza di una matita (circa 16 unità)', 'Centimetri (cm)', 'Metri (m)', 'Grammi (g)', 'Litri (L)'],
        ['La lunghezza della lavagna in classe (circa 4 unità)', 'Metri (m)', 'Centimetri (cm)', 'Chilogrammi (kg)', 'Millilitri (mL)'],
        ['L\'altezza di un autobus a due piani (circa 4 unità)', 'Metri (m)', 'Centimetri (cm)', 'Grammi (g)', 'Minuti'],
        ['La larghezza di un libro di storie (circa 18 unità)', 'Centimetri (cm)', 'Metri (m)', 'Chilogrammi (kg)', 'ore']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », qual è l\'unità di lunghezza più adatta da inserire tra parentesi?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per gli oggetti più corti si usano i centimetri (cm); per lavagne, autobus, aste delle bandiere e piscine si usano i metri (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'A quanti centimetri equivale «mezzo metro»?',
        '50 centimetri', ['5 centimetri', '500 centimetri', '10 centimetri'],
        '1 metro = 100 centimetri, mezzo metro = 100 ÷ 2 = 50 centimetri.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'La corda rossa è lunga ' + a + ' cm e la corda blu è lunga ' + b + ' cm. Quanto misurano in totale le due corde, in metri e centimetri?',
        '1 metro e ' + (tot - 100) + ' centimetri', ['1 metro e ' + tot + ' centimetri', '2 metri e ' + (tot - 100) + ' centimetri', (tot - 100) + ' centimetri'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 metro e ' + (tot - 100) + ' centimetri.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Da un nastro lungo 1 metro si tagliano ' + cut + ' centimetri. Quanti centimetri rimangono?',
        rem + ' centimetri', [(cut - 1) + ' centimetri', (rem + 10) + ' centimetri', (100 + cut) + ' centimetri'],
        '1 metro = 100 centimetri; 100 - ' + cut + ' = ' + rem + ' centimetri.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' è alto 1 metro e 35 centimetri, ' + p[1] + ' è alto 128 centimetri. Chi è più alto? Di quanti centimetri?',
        p[0] + ' è più alto, di ' + diff + ' centimetri', [p[1] + ' è più alto, di ' + diff + ' centimetri', p[0] + ' è più alto, di 17 centimetri', 'Sono alti uguali'],
        '1 metro e 35 centimetri = 135 centimetri > 128 centimetri, più alto di 135 - 128 = ' + diff + ' centimetri.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Per misurare la lunghezza della pista del cortile della scuola, quale strumento è più comodo usare?',
        'Ruota metrica (o metro a nastro lungo)', ['Righello corto da 15 centimetri', 'Squadra', 'Bilancia'],
        'Per le distanze lunghe è più adatto usare una ruota metrica o un metro a nastro lungo.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'La corda A è lunga ' + a + ' cm, la corda B è lunga ' + b + ' cm. Quanto deve essere lunga una corda C perché le tre corde insieme misurino esattamente 2 metri?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 metri = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Ogni passo di Leonardo è lungo 50 centimetri. Quanti passi fa per percorrere esattamente ' + m + ' metri?',
        steps + ' passi', [m + ' passi', (steps * 2) + ' passi', (steps + 1) + ' passi'],
        m + ' m = ' + (m * 100) + ' centimetri; ' + (m * 100) + ' ÷ 50 = ' + steps + ' passi.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' centimetri» equivale a quanti centimetri? (Attenzione allo 0 alle decine!)',
        tot + ' centimetri', [(m * 10 + cm) + ' centimetri', (m * 100 + cm * 10) + ' centimetri', (m + cm) + ' centimetri'],
        m + ' m = ' + (m * 100) + ' cm, più ' + cm + ' cm = ' + tot + ' centimetri (non ' + (m * 10 + cm) + ' o ' + (m * 100 + cm * 10) + ' centimetri!).',
        { mode: 'fill', trap: 'Conversione da metri a centimetri dimenticando lo 0 alle decine' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Confronta « ' + m + ' m ' + cm + ' centimetri» e « ' + v2 + ' centimetri», quale misura è più lunga?',
        v2 + ' centimetri è più lunga', ['Sono lunghe uguali', m + ' m ' + cm + ' centimetri è più lunga', 'Non si possono confrontare'],
        m + ' m ' + cm + ' cm = ' + v1 + ' centimetri < ' + v2 + ' centimetri!',
        { mode: 'mc', trap: 'Confondere X metri e Y centimetri con XY0 centimetri' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Ordina «2 metri e 5 centimetri, 250 centimetri, 198 centimetri, 3 metri» dal più corto al più lungo:',
        '198 centimetri < 2 metri e 5 centimetri < 250 centimetri < 3 metri',
        ['198 centimetri < 250 centimetri < 2 metri e 5 centimetri < 3 metri', '2 metri e 5 centimetri < 198 centimetri < 250 centimetri < 3 metri', '3 metri < 250 centimetri < 2 metri e 5 centimetri < 198 centimetri'],
        'Converti tutto in centimetri: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Ordinamento misto tra metri e centimetri' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Una stoffa è lunga ' + m + ' metri; se ne tagliano ' + cut + ' centimetri per un lavoretto. Quanti centimetri rimangono?',
        rem + ' centimetri', [(cut - m) + ' centimetri', (rem + 100) + ' centimetri', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' centimetri'],
        m + ' m = ' + (m * 100) + ' centimetri; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' centimetri.',
        { mode: 'fill', trap: 'Sottrazione diretta tra metri e centimetri senza conversione' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Altezza ' + a + ' centimetri; rispetto a ' + p[1] + ' è «più basso» di ' + diff + ' centimetri. ' + p[1] + ' è alto quanti centimetri?',
        b + ' centimetri', [(a - diff) + ' centimetri', (b + 10) + ' centimetri', (a + 100) + ' centimetri'],
        p[0] + ' è più basso, quindi ' + p[1] + ' è più alto, si usa l\'addizione: ' + a + ' + ' + diff + ' = ' + b + ' centimetri!',
        { mode: 'fill', trap: 'Confronto inverso: con «più basso» si somma' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Dopo aver piegato una corda a metà in due parti uguali, la lunghezza misurata è di ' + half + ' centimetri. Quanto era lunga all\'inizio la corda, in metri e centimetri?',
        '1 metro e ' + (full - 100) + ' centimetri', [half + ' centimetri', '2 metri e ' + (full - 100) + ' centimetri', '1 metro e ' + half + ' centimetri'],
        'Lunghezza originale = ' + half + ' + ' + half + ' = ' + full + ' centimetri = 1 metro e ' + (full - 100) + ' centimetri.',
        { mode: 'mc', trap: 'Trovare la lunghezza iniziale da una piegatura a metà e convertire in metri e centimetri' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Problema con svolgimento) Lorenzo al primo salto ha fatto 1 metro e 28 centimetri, al secondo salto 1 metro e 35 centimetri. Quanti centimetri mancano in totale per raggiungere 3 metri?',
        rem + ' centimetri', [tot + ' centimetri', (rem + 100) + ' centimetri', (300 - j1) + ' centimetri'],
        'Totale dei due salti = 128 + 135 = 263 centimetri; per arrivare a 300 centimetri mancano 300 - 263 = ' + rem + ' centimetri.',
        { mode: 'word', trap: 'Convertire le misure composte in centimetri prima di sottrarre' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Problema con svolgimento) Si legano insieme due canne di bambù lunghe 1 metro e 20 centimetri e 1 metro e 10 centimetri, con una parte sovrapposta al centro di 15 centimetri. Qual è la lunghezza totale in centimetri dopo averle legate?',
        ans + ' centimetri', [(a + b) + ' centimetri', (a + b + ov) + ' centimetri', (a + b - 2 * ov) + ' centimetri'],
        '120 + 110 − 15 = ' + ans + ' centimetri (la parte sovrapposta si sottrae una sola volta!).',
        { mode: 'word', trap: 'Sottrarre una sola volta la parte sovrapposta nell\'unione' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Osserva il quadrante dell\'orologio nella figura: che ore sono?',
        h + ' e ' + m + ' minuti', [(h + 1) + ' e ' + m + ' minuti', h + ' e ' + (m / 5) + ' minuti', Math.round(m / 5) + ' e ' + (h * 5) + ' minuti'],
        'La lancetta corta (delle ore) ha appena superato il ' + h + ', la lancetta lunga (dei minuti) indica il numero ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' minuti), quindi sono le ' + h + ' e ' + m + ' minuti.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Osserva il quadrante dell\'orologio nella figura: che ore sono?',
        h + ' e 30 minuti', [h + ' e 6 minuti', (h + 1) + ' e 30 minuti', '6 e ' + (h * 5) + ' minuti'],
        'La lancetta delle ore è tra ' + h + ' e ' + (h === 12 ? 1 : h + 1) + ' a metà esatta, e la lancetta dei minuti indica il 6, quindi sono le ' + h + ' e 30 minuti (' + h + ' e mezza).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' ore a quanti minuti equivalgono?',
        (hrs * 60) + ' minuti', [(hrs * 100) + ' minuti', (hrs * 30) + ' minuti', (hrs + 60) + ' minuti'],
        '1 ora = 60 minuti, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minuti.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '«1 ora e ' + m + ' minuti» a quanti minuti equivale?',
        tot + ' minuti', [(100 + m) + ' minuti', (m + 1) + ' minuti', (tot + 10) + ' minuti'],
        '60 + ' + m + ' = ' + tot + ' minuti.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' minuti a quante ore e quanti minuti equivalgono?',
        '1 ora e ' + m + ' minuti', ['1 ora e ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minuti', '2 ore e ' + m + ' minuti', '1 ora e ' + (60 - m) + ' minuti'],
        tot + ' − 60 = ' + m + ', quindi è 1 ora e ' + m + ' minuti.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'La lancetta dei minuti ruota in senso orario dal numero 12 al numero ' + g + '. Quanti minuti sono trascorsi?',
        (g * 5) + ' minuti', [g + ' minuti', (g * 10) + ' minuti', (g * 60) + ' minuti'],
        'Ogni spazio grande vale 5 minuti; percorrendo ' + g + ' spazi grandi = ' + g + ' × 5 = ' + (g * 5) + ' minuti.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'La lezione di cinese inizia alle ' + h + ' e ' + m1 + ' minuti e finisce alle ' + h + ' e ' + m2 + ' minuti. Quanti minuti dura questa lezione?',
        (m2 - m1) + ' minuti', [(m2 + m1) + ' minuti', m2 + ' minuti', (m2 - m1 + 10) + ' minuti'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minuti.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Sono le ' + h + ' e ' + m + ' minuti. Che ore saranno tra 1 ora?',
        (h + 1) + ' e ' + m + ' minuti', [h + ' e ' + (m + 1) + ' minuti', (h + 2) + ' e ' + m + ' minuti', (h + 1) + ' e ' + (m + 10) + ' minuti'],
        'Dopo 1 ora, la lancetta delle ore avanza di 1 spazio grande e i minuti restano invariati: ' + (h + 1) + ' e ' + m + ' minuti.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'A quanti minuti equivalgono rispettivamente «mezz\'ora» e «un\'ora»?',
        '30 minuti e 60 minuti', ['50 minuti e 100 minuti', '15 minuti e 30 minuti', '20 minuti e 60 minuti'],
        '1 ora = 60 minuti, mezz\'ora = 30 minuti.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Il cartone animato inizia alle ' + h + ' e ' + m1 + ' minuti e dura ' + dur + ' minuti. A che ora finisce?',
        h + ' e ' + (m1 + dur) + ' minuti', [(h + 1) + ' e ' + (m1 + dur) + ' minuti', h + ' e ' + dur + ' minuti', h + ' e ' + (m1 + dur - 10) + ' minuti'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' minuti, quindi sono le ' + h + ' e ' + (m1 + dur) + ' minuti.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Quando la lancetta dei minuti compie «1 giro completo» in senso orario sul quadrante, di quanti spazi grandi avanza la lancetta delle ore?',
        '1 spazio grande (1 ora)', ['5 spazi grandi', '12 spazi grandi', '60 spazi grandi'],
        '1 giro della lancetta dei minuti = 60 minuti = 1 ora; la lancetta delle ore si sposta esattamente di 1 spazio grande.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Osserva il quadrante dell\'orologio nella figura: quale dei seguenti orari è il più preciso?',
        h + ' e ' + m + ' minuti', [(h + 1) + ' e ' + m + ' minuti', h + ' e ' + (m + 5) + ' minuti', h + ' e ' + (m - 5) + ' minuti'],
        'La lancetta delle ore ha appena superato il ' + h + ', e la lancetta dei minuti ha superato i ' + (Math.floor(m / 5) * 5) + ' minuti di altri ' + (m % 5) + ' spazi piccoli, cioè le ' + h + ' e ' + m + ' minuti.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Osserva il quadrante dell\'orologio nella figura: che ore sono? (Attenzione al trabocchetto: la lancetta corta non ha ancora raggiunto il ' + (h + 1) + '!)',
        h + ' e 55 minuti', [(h + 1) + ' e 55 minuti', (h + 1) + ' e 11 minuti', h + ' e 11 minuti'],
        'La lancetta dei minuti indica l\'11 (55 minuti), quasi allo scoccare dell\'ora; anche se la lancetta corta è molto vicina al ' + (h + 1) + ' non ha ancora superato il ' + (h + 1) + ', quindi sono ancora le ' + h + ' e 55 minuti!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Ai 55 minuti la lancetta delle ore è vicina al numero successivo e si rischia di leggere 1 ora in più' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'L\'ora del racconto va dalle ' + h + ' e 40 minuti alle ' + (h + 1) + ' e 15 minuti. Quanti minuti dura in tutto? (Supera l\'ora esatta!)',
        '35 minuti', ['25 minuti', '55 minuti', '75 minuti'],
        'Calcolo a tappe fino all\'ora esatta: ' + h + ':40 → ' + (h + 1) + ':00 sono 20 minuti; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 sono 15 minuti; in totale 20 + 15 = 35 minuti!',
        { mode: 'fill', trap: 'Quando si supera l\'ora esatta non si possono sottrarre direttamente i minuti' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Il laboratorio d\'arte inizia alle ' + h + ' :45 inizia la lezione e dura 35 minuti. A che ora finirà?',
        (h + 1) + ' :20', [h + ' :80', (h + 1) + ' :10', (h + 1) + ' :35'],
        '45 + 35 = 80 min = 1 ora e 20 min; con il riporto si ottengono le ' + (h + 1) + ' :20!',
        { mode: 'mc', trap: '60 minuti formano 1 ora (non 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'L\'autobus arriva al capolinea alle ' + h + ' :10; il tragitto è durato 30 minuti. A che ora è partito l\'autobus?',
        (h - 1) + ' :40', [h + ' :40', (h - 1) + ' :20', (h - 1) + ' :80'],
        '10 minuti non bastano per sottrarre 30 minuti, si prende in prestito 1 ora trasformandola in 60 minuti: ' + (h - 1) + ' :70 − 30 min = ' + (h - 1) + ' :40!',
        { mode: 'mc', trap: 'Calcolare l\'orario di inizio a ritroso prendendo in prestito 60 minuti dall\'ora' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'L\'orologio da parete nella figura è [avanti di 10 minuti] rispetto all\'ora esatta. Qual è l\'ora esatta adesso?',
        h + ' :15', [h + ' :35', (h - 1) + ' :15', h + ' :25'],
        'Il quadrante segna le ' + h + ' :25; poiché l\'orologio è «avanti» di 10 minuti, bisogna togliere 10 minuti per avere l\'ora esatta: ' + h + ' :15 (non aggiungere per sbaglio!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Se l\'orologio è avanti, sottrarre per trovare l\'ora esatta' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' ha ripassato per 1 ora e 10 minuti, ' + p[1] + ' ha ripassato per 75 minuti. Chi ha ripassato più a lungo e di quanti minuti?',
        p[1] + ' ha ripassato più a lungo, di 5 minuti', [p[0] + ' ha ripassato più a lungo, di 35 minuti', p[1] + ' ha ripassato più a lungo, di 65 minuti', 'Entrambi hanno ripassato lo stesso tempo'],
        '1 ora e 10 min = 60 + 10 = 70 minuti < 75 minuti, ' + p[1] + ' ha ripassato più a lungo, di 75 − 70 = 5 minuti.',
        { mode: 'mc', trap: 'Scambiare 1 ora e 10 minuti per 110 minuti' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Problema) La prima lezione inizia alle 8:30 del mattino (35 minuti), poi c\'è una ricreazione di 15 minuti e infine la seconda lezione (35 minuti). A che ora finisce la seconda lezione?',
        '9:55', ['9:40', '10:05', '9:15'],
        'Durata totale = 35 + 15 + 35 = 85 minuti = 1 ora e 25 minuti; 8:30 + 1 ora e 25 min = 9:55!',
        { mode: 'word', trap: 'Sommare tre intervalli di tempo riportando i minuti in ore' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Problema) La visita al museo della scienza inizia alle 8:45 del mattino e termina alle 11:20 del mattino. Quanto è durata in tutto la visita (in ore e minuti)?',
        '2 ore e 35 minuti', ['3 ore e 25 minuti', '2 ore e 25 minuti', '3 ore e 35 minuti'],
        '8:45 → 10:45 sono 2 ore; 10:45 → 11:20 sono 35 minuti; in totale 2 ore e 35 minuti!',
        { mode: 'word', trap: 'Calcolare la durata su più ore con prestito sui minuti' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Quali parti della giornata indicano le sigle inglesi «a.m.» e «p.m.»?',
        'a.m. indica il mattino (prima di mezzogiorno), p.m. il pomeriggio/sera (dopo mezzogiorno)',
        ['a.m. indica il pomeriggio/sera, p.m. il mattino', 'Entrambe indicano la mattina', 'a.m. indica la sera, p.m. il mezzogiorno'],
        'Per la mattina (da mezzanotte a prima di mezzogiorno) si usa a.m.; per il pomeriggio e la sera (da mezzogiorno a prima di mezzanotte) si usa p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Leonardo fa colazione alle 7:30 ogni mattina prima di andare a scuola. Come si scrive quest\'orario?',
        '7:30 a.m. (7:30 di mattina)', ['7:30 p.m. (7:30 di sera)', '19:30 a.m.', '7:30 di sera'],
        'Il mattino corrisponde ad a.m. (prima di mezzogiorno).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Una famiglia cena alle 7 in punto di sera. Come si scrive nel formato a 12 ore?',
        '7:00 p.m. (7:00 di sera)', ['7:00 a.m. (7:00 di mattina)', '7:00 di mattina', '7:00 noon'],
        'Da dopo mezzogiorno fino a prima di mezzanotte si usa p.m., quindi le 7 di sera si scrivono 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Quante ore ci sono in un giorno? Quanti giri compie la lancetta delle ore sul quadrante?',
        '24 ore, fa 2 giri', ['12 ore, fa 1 giro', '24 ore, fa 1 giro', '60 ore, fa 2 giri'],
        '12 ore di mattina (a.m.) + 12 ore di pomeriggio/sera (p.m.) = 24 ore; la lancetta delle ore compie 2 giri completi.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' giorni quante ore sono in totale?',
        (d * 24) + ' ore', [(d * 12) + ' ore', (d * 60) + ' ore', (d + 24) + ' ore'],
        '1 giorno = 24 ore, ' + d + ' giorni = ' + d + ' × 24 = ' + (d * 24) + ' ore.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Nello stesso giorno, quale di questi orari è il più «presto»?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Il mattino (a.m.) viene prima del pomeriggio/sera (p.m.), quindi le 8:15 a.m. è l\'orario più presto.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Nello stesso giorno, quale di questi orari è il più «tardi»?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Le 10:20 p.m. di sera sono più vicine alla mezzanotte, quindi è l\'orario più tardi.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Dopo scuola, Sofia guarda l\'orologio da parete nella figura prima di fare i compiti. Come si indica quest\'orario?',
        '3:45 p.m. (3:45 del pomeriggio)', ['3:45 a.m. (3:45 di notte)', '4:45 p.m.', '3:09 p.m.'],
        'Dopo scuola è pomeriggio (p.m.) e l\'orologio segna le 3:45, cioè 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'La biblioteca apre alle ' + h + ' :00 del mattino; tra ' + add + ' ore che ora sarà?',
        'Di mattina, alle ' + (h + add) + ' :00', ['Di pomeriggio, alle ' + (h + add) + ' :00', 'Di mattina, alle ' + (h + add + 1) + ' :00', 'Di mattina, alle ' + (h - add) + ' :00'],
        h + ' + ' + add + ' = ' + (h + add) + ', non è ancora passato mezzogiorno, quindi di mattina, alle ' + (h + add) + ' :00.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'Di pomeriggio, alle ' + h + ' :00 in punto inizia l\'allenamento di nuoto; tra ' + add + ' ore che ora sarà?',
        'Di pomeriggio, alle ' + (h + add) + ' in punto', ['Di mattina, alle ' + (h + add) + ' in punto', 'Di pomeriggio, alle ' + (h + add + 1) + ' in punto', 'Di pomeriggio, alle ' + (h + 1) + ' in punto'],
        'Di pomeriggio, alle ' + (h + add) + ' in punto.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'A quante ore equivale «mezza giornata»?',
        '12 ore', ['6 ore', '24 ore', '30 ore'],
        '1 giorno = 24 ore, mezza giornata = 24 ÷ 2 = 12 ore.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Qual è l\'istante esatto in cui inizia un giorno?',
        'Mezzanotte (12:00 di notte)', ['Mezzogiorno (12:00 di giorno)', '6:00 del mattino (alba)', '6:00 di sera (tramonto)'],
        'Ogni giorno inizia a mezzanotte (12:00) e termina alla mezzanotte successiva (24 ore in totale).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'A mezzogiorno, all\'ora di pranzo, l\'orologio segna le 12:30. Si deve scrivere «a.m.» o «p.m.»?',
        '12:30 p.m. (12:30 dopo mezzogiorno)', ['12:30 a.m. (12:30 di notte)', 'Né a.m. né p.m.', '1:30 p.m.'],
        'Appena passato mezzogiorno in punto inizia il pomeriggio (p.m.)! Le 12:30 di pranzo si scrivono 12:30 p.m.; 12:30 a.m. è nel cuore della notte!',
        { mode: 'mc', trap: 'Scrivere per sbaglio a.m. per le 12:30 di mezzogiorno' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'A notte fonda, quando tutti dormono, 15 minuti dopo mezzanotte (12:15), si deve scrivere «a.m.» o «p.m.»?',
        '12:15 a.m. (12:15 di notte)', ['12:15 p.m. (12:15 dopo mezzogiorno)', '1:15 p.m.', '12:15 noon'],
        'Mezzanotte è l\'inizio di un nuovo giorno, quindi 15 minuti dopo mezzanotte sono le 12:15 a.m.!',
        { mode: 'mc', trap: 'Scrivere per sbaglio p.m. per le 12:15 di notte' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Adesso sono le ' + h + ' :00 in punto di mattina; tra ' + add + ' ore che ora sarà? (Attenzione al passaggio oltre mezzogiorno!)',
        'Di pomeriggio, alle ' + end + ' in punto', ['Di mattina, alle ' + end + ' in punto', 'Di pomeriggio, alle ' + (h + add) + ' in punto', 'Di mattina, alle ' + (h + add) + ' in punto'],
        'Dalle ' + h + ' :00 di mattina a mezzogiorno passano ' + (12 - h) + ' ore; le restanti ' + end + ' ore entrano nel pomeriggio, quindi di pomeriggio, alle ' + end + ' in punto!',
        { mode: 'mc', trap: 'Dimenticare di passare da mattina (a.m.) a pomeriggio (p.m.) superando mezzogiorno' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Un negozio è aperto dalle ' + h1 + ' :00 di mattina alle ' + h2 + ' :00 di pomeriggio. Per quante ore rimane aperto in totale?',
        diff + ' ore', [Math.abs(h1 - h2) + ' ore', (diff + 1) + ' ore', (diff - 1) + ' ore'],
        'Di mattina, alle ' + h1 + ' :00 a mezzogiorno ci sono ' + (12 - h1) + ' ore; da mezzogiorno alle ' + h2 + ' :00 ci sono ' + h2 + ' ore, quindi in totale ' + diff + ' ore (non si può fare ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Attraversando mezzogiorno non si possono sottrarre direttamente le due ore' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Ordina dal [più presto al più tardi] questi quattro orari dello stesso giorno: «12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.» (valido solo se tutti esatti):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. è di notte fonda, quindi è il più presto! Seguono le 9:00 a.m., poi le 12:30 p.m. (dopo mezzogiorno) e infine le 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. è l\'orario più presto della giornata' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Partendo dalle « ' + h + ' :00 in punto del mattino», che ora sarà dopo esattamente 12 ore?',
        'Di pomeriggio, alle ' + h + ' in punto', ['Di mattina, alle ' + h + ' in punto', 'Il giorno dopo, di notte alle ' + h + ' in punto', '12:00 p.m. (mezzogiorno)'],
        'Dopo esattamente 12 ore si passa dal mattino alla stessa ora del pomeriggio/sera: di pomeriggio, alle ' + h + ' in punto!',
        { mode: 'mc', trap: 'Dopo 12 ore il numero dell\'ora resta uguale, ma si scambia a.m. con p.m.' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Problema) Giulia va a dormire alle ' + bed + ' :00 in punto di sera (' + bed + ':00 p.m.) e si sveglia la mattina seguente alle ' + wake + ' :00 in punto di sera (' + wake + ':00 a.m.). Quante ore ha dormito in totale?',
        hrs + ' ore', [Math.abs(bed - wake) + ' ore', (hrs + 2) + ' ore', (hrs - 1) + ' ore'],
        'Dalle ' + bed + ' :00 di sera a mezzanotte ci sono ' + (12 - bed) + ' ore; da mezzanotte alle ' + wake + ' :00 ci sono ' + wake + ' ore, quindi in totale ' + hrs + ' ore!',
        { mode: 'word', trap: 'Calcolare le ore di sonno oltre la mezzanotte sommando due intervalli' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Problema) Il museo è aperto dalle 10:30 del mattino alle 2:00 del pomeriggio. Per quante ore e quanti minuti rimane aperto?',
        '3 ore e 30 minuti', ['4 ore e 30 minuti', '8 ore e 30 minuti', '2 ore e 30 minuti'],
        '10:30 a.m. → 12:00 mezzogiorno = 1 ora e 30 minuti; più 12:00 → 2:00 p.m. = 2 ore; in totale 3 ore e 30 minuti!',
        { mode: 'word', trap: 'Durata totale di apertura a cavallo di mezzogiorno con mezz\'ora' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Quale dei seguenti è un taglio legale di «banconota» in circolazione a Hong Kong?',
        '50 dollari', ['5 dollari', '2 dollari', '30 dollari'],
        'I tagli delle banconote di Hong Kong sono 10, 20, 50, 100, 500 e 1000 dollari; 5 dollari e 2 dollari sono monete e non esiste la banconota da 30 dollari.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 banconota da ' + pack[0] + ' dollari equivale esattamente a quante banconote da ' + pack[1] + ' dollari?',
        pack[2] + ' adesivi', [(pack[2] * 2) + ' adesivi', (pack[2] + 1) + ' adesivi', (pack[2] - 1 || 10) + ' adesivi'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' adesivi.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Nella busta rossa ci sono ' + n100 + ' banconote da 100 dollari, ' + n50 + ' banconote da 50 dollari e ' + n20 + ' banconote da 20 dollari: quanti dollari ci sono in tutto?',
        tot + ' €', [(tot + 20) + ' €', (tot - 50) + ' €', (n100 + n50 + n20) + ' €'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Sul cartellino del prezzo sullo scaffale dei giocattoli c\'è scritto «$' + d + '.' + c + ' 0»: quanti dollari e quanti decimi indica?',
        d + ' dollari e ' + c + ' decimi', [d + ' dollari e ' + (c * 10) + ' decimi', c + ' dollari e ' + d + ' decimi', (d + c) + ' €'],
        'Prima del punto decimale ci sono i dollari (' + d + ' dollari), la prima cifra dopo il punto indica i decimi (' + c + ' decimi).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Una scatola di matite colorate costa « ' + d + ' dollari e ' + c + ' decimi»: come si scrive sul cartellino del prezzo?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dollari e ' + c + ' decimi sul cartellino del prezzo si scrive $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Compri un astuccio che costa ' + price + ' dollari e paghi con 1 banconota da 100 dollari: quanti dollari di resto devi ricevere?',
        change + ' €', [(change + 10) + ' €', (change - 10) + ' €', price + ' €'],
        '100 − ' + price + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Un libro costa ' + p1 + ' dollari e una scatola di puzzle costa ' + p2 + ' dollari: quanto bisogna pagare in totale per questi due oggetti?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Sofia ha comprato una confezione di sushi da $' + price.toFixed(2) + ' , pagando con 1 banconota da 50 dollari: quanti dollari di resto deve ricevere?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Da 50 dollari togli prima ' + d + ' dollari e restano ' + (50 - d) + ' dollari, poi togli 5 decimi e ottieni $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Nel portafoglio ci sono 1 banconota da 50 dollari, ' + n10 + ' monete da 10 dollari e ' + n5 + ' monete da 5 dollari: quanti dollari ci sono in tutto?',
        tot + ' €', [(tot + 5) + ' €', (tot - 10) + ' €', (50 + n10 + n5) + ' €'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Tra le banconote attualmente in circolazione a Hong Kong, qual è quella di taglio 【più grande】?',
        '1 000 dollari', ['500 dollari', '100 dollari', '2 000 dollari'],
        'La banconota di taglio più grande a Hong Kong è da 1 000 dollari (chiamata popolarmente «toro d\'oro»).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Il pane costa $' + d1 + '.30 e il latte costa $' + d2 + '.50: quanto costano in totale?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Sommando i dollari si ottengono ' + (d1 + d2) + ' dollari, 3 decimi più 5 decimi fanno 8 decimi, in totale $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Quale dei seguenti articoli ha il prezzo più «economico»?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Confronta prima i dollari (19 < 20), poi i decimi (8 decimi < 9 decimi): quindi $19.80 è il più economico.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Confrontando i due prezzi «$' + d + '.50» e «$' + d + '.05», quale delle seguenti affermazioni è «corretta»?',
        '$' + d + '.50 equivale a ' + d + ' dollari e 5 decimi, più caro di $' + d + '.05(' + d + ' dollari e 5 centesimi)',
        ['I due prezzi sono uguali, entrambi valgono ' + d + ' dollari e 5 decimi', '$' + d + '.05 è più caro', '$' + d + '.50 equivale a ' + d + ' dollari e 5 centesimi'],
        'La 1ª cifra dopo il punto indica i decimi (50 centesimi = 5 decimi), la 2ª cifra i centesimi (05 centesimi): la differenza è di 4 decimi e 5 centesimi!',
        { mode: 'mc', trap: 'Confusione tra .50 (5 decimi) e .05 (5 centesimi)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Compri un giocattolo che costa $' + price.toFixed(2) + ' e paghi con una banconota da 50 dollari: quanti dollari di resto devi ricevere? (Attenzione al cambio di 1 dollaro in 10 decimi!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Non calcolare per errore $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Sottrazione da dollari interi a dollari e decimi dimenticando il prestito di 1 dollaro' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Lorenzo ha con sé solo banconote da «20 dollari». Vuole comprare un giocattolo che costa ' + price + ' dollari: quante banconote da 20 dollari deve pagare come minimo?',
        notes + ' adesivi', [(notes - 1) + ' adesivi', (notes + 1) + ' adesivi', price + ' adesivi'],
        (notes - 1) + ' banconote fanno solo ' + ((notes - 1) * 20) + ' dollari, non bastano; servono almeno ' + notes + ' banconote (in totale ' + (notes * 20) + ' dollari)!',
        { mode: 'fill', trap: 'Arrotondamento per eccesso del numero di banconote per pagare' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Uno zaino costa ' + p + ' dollari; la mamma ha pagato con 【2 banconote da 50 dollari】: quanti dollari di resto deve ricevere?',
        change + ' €', [(p - 50) + ' €', (change + 10) + ' €', (50 + change) + ' €'],
        '2 banconote da 50 dollari = 100 dollari; resto = 100 - ' + p + ' = ' + change + ' euro.',
        { mode: 'fill', trap: 'Con più banconote, calcolare prima l\'importo totale pagato' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Il succo costa $' + d1 + '.50 e la torta costa $' + d2 + '.50: quanto bisogna pagare in totale per questi due articoli?',
        tot + ' €', [(d1 + d2) + ' €', '$' + (d1 + d2) + '.50', (tot + 1) + ' €'],
        '5 decimi + 5 decimi = 1 dollaro, quindi ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dollari!',
        { mode: 'fill', trap: 'Due volte 5 decimi formano 1 dollaro con riporto' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Mattia ha solo 1 banconota da 50 dollari e vuole comprare un libro di fiabe da ' + p1 + ' dollari e una scatola di costruzioni da ' + p2 + ' dollari. I soldi che ha bastano? Quanti dollari gli mancano?',
        'Non bastano, mancano ' + need + ' €', ['Bastano, avanzano ' + need + ' €', 'Non bastano, mancano 22 dollari', 'Sono giusti'],
        'Costo totale = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dollari > 50 dollari, mancano ' + (p1 + p2) + ' − 50 = ' + need + ' euro.',
        { mode: 'mc', trap: 'Valutare se il denaro è sufficiente e trovare la differenza' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Problema con espressione) Ogni confezione di plastilina colorata costa ' + p + ' dollari; la signora Rossi ne compra 3 confezioni e paga con 1 banconota da 100 dollari: quanti dollari di resto deve ricevere?',
        change + ' €', [tot + ' €', (100 - p) + ' €', (change + 10) + ' €'],
        'Costo totale di 3 confezioni = ' + p + ' × 3 = ' + tot + ' dollari; resto = 100 - ' + tot + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Moltiplicare prima per il costo totale e poi calcolare il resto da 100 dollari' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Domanda di ragionamento) Usando le banconote attualmente in circolazione a Hong Kong (10, 20, 50, 100 dollari) per formare esattamente «80 dollari», qual è il numero 【minimo】 di banconote necessarie e quali sono?',
        '3 banconote (1 da 50, 1 da 20 e 1 da 10 dollari)',
        ['4 banconote (4 da 20 dollari)', '2 banconote (50 e 30 dollari)', '8 banconote (8 da 10 dollari)'],
        'Non esiste la banconota da 30 dollari! Servono almeno 1 banconota da 50 dollari + 1 da 20 dollari + 1 da 10 dollari = 3 banconote.',
        { mode: 'mc', trap: 'Formare l\'importo con il minor numero di banconote (nessuna banconota da 30 dollari)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Osserva la bilancia nella figura: tra la mela e la pera, qual è «più pesante»?',
        leftHeavy ? 'La mela è più pesante' : 'La pera è più pesante',
        [leftHeavy ? 'La pera è più pesante' : 'La mela è più pesante', 'Pesano uguale', 'Non si possono confrontare'],
        'Il piatto della bilancia «più basso» è più pesante e quello più alto è più leggero, quindi ' + (leftHeavy ? 'mela' : 'Pera') + ' è più pesante.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('mela', 'Pera', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Osserva la bilancia nella figura (ogni tacca grande vale 100 g): quanti grammi (g) pesa questo sacchetto di biscotti?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'La lancetta punta esattamente su ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 chilogrammo (kg) a quanti grammi (g) corrisponde?',
        '1 000 grammi', ['100 grammi', '10 grammi', '500 grammi'],
        '1 chilogrammo = 1 000 grammi.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' chilogrammi quanti grammi sono?',
        (kg * 1000) + ' grammi', [(kg * 100) + ' grammi', (kg * 10) + ' grammi', (kg + 1000) + ' grammi'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' grammi.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Un pacchetto di patatine (circa 60 unità)', 'Grammi (g)', 'Chilogrammi (kg)', 'Centimetri (cm)', 'Metri (m)'],
        ['Un\'anguria grande (circa 4 unità)', 'Chilogrammi (kg)', 'Grammi (g)', 'Centimetri (cm)', 'ore'],
        ['Una moneta (circa 5 unità)', 'Grammi (g)', 'Chilogrammi (kg)', 'Metri (m)', 'Litri (L)'],
        ['Il peso di uno scolaro delle elementari (circa 25 unità)', 'Chilogrammi (kg)', 'Grammi (g)', 'Centimetri (cm)', 'Millilitri (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' »: quale unità di misura del peso è più adatta tra parentesi?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per gli oggetti leggeri si usano i grammi (g); per gli oggetti pesanti o il peso corporeo si usano i chilogrammi (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Osserva la figura: i due piatti della bilancia sono in equilibrio orizzontale; sul piatto sinistro c\'è 1 arancia e su quello destro un peso campione da 200 g. Quanti grammi pesa questa arancia?',
        '200 grammi', ['100 grammi', '400 grammi', '0 grammi'],
        'La bilancia in equilibrio orizzontale significa che i due lati pesano uguale, quindi l\'arancia pesa 200 grammi.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 arancia', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '«Mezzo chilogrammo» a quanti grammi equivale?',
        '500 grammi', ['50 grammi', '5 grammi', '250 grammi'],
        'La metà di 1 000 grammi è 500 grammi.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Un pacchetto di biscotti pesa ' + a + ' grammi e un sacchetto di arachidi pesa ' + b + ' grammi: quanti grammi pesano insieme i due pacchetti?',
        tot + ' grammi', [Math.abs(a - b) + ' grammi', (tot + 100) + ' grammi', (tot - 100) + ' grammi'],
        a + ' + ' + b + ' = ' + tot + ' grammi.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Ogni panetto di burro pesa ' + g + ' grammi: quanti panetti di burro pesano esattamente 1 chilogrammo in totale?',
        cnt + ' panetti', [(cnt * 2) + ' panetti', (cnt + 1) + ' panetti', '10 panetti'],
        '1 chilogrammo = 1 000 grammi, ' + cnt + ' × ' + g + ' = 1 000 grammi.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Da un pacco di zucchero da 1 chilogrammo, per fare una torta se ne usano ' + use + ' grammi: quanti grammi ne restano?',
        rem + ' grammi', [(use - 100) + ' grammi', (rem + 100) + ' grammi', (1000 + use) + ' grammi'],
        '1 000 − ' + use + ' = ' + rem + ' grammi.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Nello zaino, il libro di fiabe pesa ' + a + ' grammi e il quaderno degli esercizi pesa ' + b + ' grammi. Quanti grammi pesa in più il libro di fiabe rispetto al quaderno degli esercizi?',
        diff + ' grammi', [(a + b) + ' grammi', (diff + 100) + ' grammi', (diff - 10) + ' grammi'],
        a + ' − ' + b + ' = ' + diff + ' grammi.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Confronta «1 chilogrammo» e «950 grammi»: qual è più pesante e di quanti grammi?',
        '1 kg è più pesante, di 50 g', ['950 g è più pesante, di 949 g', 'Pesano uguale', '1 kg è più pesante, di 150 g'],
        '1 kg = 1 000 g > 950 g, quindi è più pesante di 1 000 - 950 = 50 g.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Osserva la bilancia in figura (ogni tacca grande vale 100 g, ogni tacca piccola vale 50 g): la lancetta è esattamente a metà tra due tacche grandi. Quanti g pesa questo casco di banane?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Ogni tacca piccola vale 50 g, la lancetta indica ' + g + ' g (attenzione, non 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Lettura a mezza tacca sulla bilancia (la metà di 100 g è 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Mettendo «1 kg di cotone» e «1 000 g di ferro» sui due piatti di una bilancia, cosa succede?',
        'Rimane in equilibrio orizzontale (hanno lo stesso peso)', ['Il piatto con il ferro si abbassa', 'Il piatto con il cotone si abbassa', 'Il cotone vola via'],
        '1 kg = 1 000 g: i due pesi sono esattamente uguali, indipendentemente dal volume o dal materiale!',
        { mode: 'mc', trap: 'Giudicare il peso dal materiale o dal volume' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Pesando la frutta con la bilancia: la mela pesa più dell\'arancia, la pera pesa più della mela. Quale frutto è il [più leggero]? (Attenzione: chiede il più leggero!)',
        'arancia', ['mela', 'Pera', 'Non si possono confrontare'],
        'Dal più pesante al più leggero: pera > mela > arancia, quindi l\'«arancia» è la più leggera (non rispondere per sbaglio la pera, che è la più pesante!).',
        { mode: 'mc', trap: 'Confronto transitivo di tre oggetti con domanda sul più leggero' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Osserva la bilancia in equilibrio in figura: il peso di 1 ananas è uguale al peso di 3 limoni identici. Se ogni limone pesa ' + sm + ' g, quanti g pesa 1 ananas?',
        big + ' grammi', [sm + ' grammi', (sm * 2) + ' grammi', (sm + 3) + ' grammi'],
        sm + ' × 3 = ' + big + ' grammi.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananas', '3 limoni', 0), trap: 'Sostituzione di quantità equivalenti sulla bilancia' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Una ciotola d\'uva pesa sulla bilancia in totale ' + tot + ' g; sapendo che la ciotola vuota pesa ' + bowl + ' g, qual è il peso netto dell\'uva?',
        net + ' grammi', [(tot + bowl) + ' grammi', tot + ' grammi', (net - bowl) + ' grammi'],
        'Peso netto = ' + tot + ' − ' + bowl + ' = ' + net + ' grammi.',
        { mode: 'fill', trap: 'Dimenticare di sottrarre la tara (ciotola vuota)' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Il sacchetto A di frutta pesa ' + a + ' g, ed è «più pesante» del sacchetto B di ' + diff + ' g. Quanto pesa il sacchetto B di frutta?',
        b + ' grammi', [(a + diff) + ' grammi', (b + 100) + ' grammi', (a - 100) + ' grammi'],
        'A è più pesante, quindi B è più leggero; si usa la sottrazione: ' + a + ' − ' + diff + ' = ' + b + ' grammi.',
        { mode: 'fill', trap: 'Confronto inverso: vedere «più pesante» ma dover sottrarre' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Problema) Mettendo ' + n + ' arance di uguale peso sulla bilancia, pesano in totale ' + tot + ' g. Quanto pesa ogni arancia?',
        each + ' grammi', [(tot * n) + ' grammi', (tot - n) + ' grammi', (each + 50) + ' grammi'],
        'Peso di ogni arancia = ' + tot + ' ÷ ' + n + ' = ' + each + ' grammi.',
        { mode: 'word', trap: 'Dividere il peso totale per trovare il peso unitario' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Quesito di logica) La bilancia mostra che 1 melone pesa quanto 2 pere, e 1 pera pesa quanto 3 pesche. Quante pesche pesano quanto 1 melone?',
        '6 numeri', ['5 numeri', '3', '4 numeri'],
        '2 pere = 2 × 3 = 6 pesche, quindi 1 melone pesa quanto 6 pesche (attenzione a non fare 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Doppia sostituzione sulla bilancia: usare la moltiplicazione e non l\'addizione' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Osserva la figura: che tipo di angolo è questo?',
        'Angolo retto', ['Angolo acuto', 'Angolo ottuso', 'Angolo piatto'],
        'I due lati sono perpendicolari tra loro (combacia perfettamente con l\'angolo retto della squadra): è un angolo retto.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Osserva la figura: questo angolo è minore di un angolo retto, come si chiama?',
        'Angolo acuto', ['Angolo retto', 'Angolo ottuso', 'Linea curva'],
        'Un angolo con ampiezza minore dell\'angolo retto si chiama «angolo acuto».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Osserva la figura: questo angolo è maggiore di un angolo retto, come si chiama?',
        'Angolo ottuso', ['Angolo acuto', 'Angolo retto', 'Angolo piatto'],
        'Un angolo con ampiezza maggiore dell\'angolo retto (ma minore dell\'angolo piatto) si chiama «angolo ottuso».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Da che cosa è formato un «angolo»?',
        '1 vertice e 2 lati diritti', ['2 vertici e 1 lato diritto', '1 vertice e 2 linee curve', '3 vertici e 3 lati diritti'],
        'Ogni angolo ha 1 vertice appuntito e 2 lati diritti che partono dal vertice.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Ordina «angolo ottuso, angolo acuto, angolo retto» dal [più piccolo al più grande] (punteggio solo se tutto corretto):',
        'Angolo acuto < Angolo retto < Angolo ottuso', ['Angolo retto < Angolo acuto < Angolo ottuso', 'Angolo ottuso < Angolo retto < Angolo acuto', 'Angolo acuto < Angolo ottuso < Angolo retto'],
        'L\'angolo acuto è minore dell\'angolo retto e l\'angolo ottuso è maggiore dell\'angolo retto, quindi angolo acuto < angolo retto < angolo ottuso.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Osserva l\'orologio in figura (ore ' + h + ' in punto): che tipo di angolo è l\'angolo minore tra la lancetta delle ore e quella dei minuti?',
        'Angolo retto', ['Angolo acuto', 'Angolo ottuso', 'Non è un angolo'],
        'Alle 3 in punto e alle 9 in punto, la lancetta delle ore e quella dei minuti sono esattamente perpendicolari e formano un angolo retto!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Osserva l\'orologio in figura (ore ' + h + ' in punto): che tipo di angolo è l\'angolo minore tra la lancetta delle ore e quella dei minuti?',
        'Angolo acuto', ['Angolo retto', 'Angolo ottuso', 'Cerchio'],
        'L\'ampiezza è minore dell\'angolo retto delle 3 in punto, quindi è un angolo acuto.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Osserva l\'orologio in figura (ore ' + h + ' in punto): che tipo di angolo è l\'angolo minore tra la lancetta delle ore e quella dei minuti?',
        'Angolo ottuso', ['Angolo acuto', 'Angolo retto', 'Nessun angolo'],
        'L\'ampiezza è maggiore dell\'angolo retto delle 3 in punto, quindi è un angolo ottuso.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Quanti angoli retti ha in totale la copertina rettangolare di un libro di matematica?',
        '4 numeri', ['2 monete', '3', '1 moneta'],
        'Tutti e quattro gli angoli di un rettangolo sono angoli retti.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Quali sono i tre angoli della squadra rettangola del nostro astuccio?',
        '1 angolo retto e 2 angoli acuti', ['Tutti e 3 sono angoli retti', '1 angolo retto, 1 angolo acuto, 1 angolo ottuso', '2 angoli retti e 1 angolo acuto'],
        'Una squadra rettangola ha sempre 1 angolo retto e 2 angoli acuti.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Se non hai un goniometro, qual è il metodo più preciso per verificare se un angolo è «retto»?',
        'Confrontarlo sovrapponendo l\'angolo retto di una squadra (o l\'angolo di un foglio)',
        ['Misurare la lunghezza dei due lati con il righello', 'Indovinare a occhio', 'Misurare quanto pesa l\'angolo'],
        'Allinea il vertice e i due lati con l\'angolo retto della squadra: se combaciano perfettamente, è un angolo retto.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Aprendo sempre di più le due lame delle forbici, come cambia l\'angolo formato tra le due lame?',
        'Diventa sempre più grande', ['Diventa sempre più piccolo', 'Non cambia affatto', 'Diventa una linea curva'],
        'L\'ampiezza di un angolo dipende da quanto sono «aperti» i due lati: più si aprono, più l\'angolo è grande!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Allungando con il righello ciascuno dei due lati diritti di un angolo acuto di 5 cm, come cambia l\'ampiezza dell\'angolo?',
        'Non cambia affatto', ['Diventa più grande', 'Diventa più piccolo', 'Diventa un angolo retto'],
        'L\'ampiezza di un angolo dipende solo dall\'apertura tra i due lati, non dalla loro lunghezza!',
        { mode: 'mc', trap: 'Credere erroneamente che lati più lunghi formino un angolo più grande' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Leonardo guarda un angolo retto sul libro con una «lente che ingrandisce 5 volte»: che tipo di angolo vede attraverso la lente?',
        'È ancora un angolo retto', ['Diventa un angolo ottuso', 'Diventa 5 angoli retti', 'Diventa un angolo acuto'],
        'La lente fa sembrare le linee solo più spesse e più lunghe, ma non cambia l\'apertura tra i due lati, quindi resta un angolo retto!',
        { mode: 'mc', trap: 'Credere che la lente d\'ingrandimento ingrandisca l\'ampiezza dell\'angolo' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Confrontando «l\'angolo retto della grande lavagna in classe» e «l\'angolo retto della piccola squadra in mano», quale angolo è più grande?',
        'I due angoli retti sono uguali', ['L\'angolo retto della grande lavagna è più grande', 'L\'angolo retto della piccola squadra è più grande', 'Non si possono confrontare'],
        'Tutti gli angoli retti hanno esattamente la stessa ampiezza: sono tutti uguali!',
        { mode: 'mc', trap: 'Tutti gli angoli retti sono uguali' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Tra i 3 angoli interni di un triangolo ottusangolo, quanti angoli ottusi possono esserci al massimo? E gli altri che angoli sono?',
        'Solo 1 angolo ottuso, gli altri 2 sono acuti', ['Ci possono essere 2 angoli ottusi', '1 angolo ottuso, 1 angolo retto, 1 angolo acuto', 'Tutti e 3 sono angoli ottusi'],
        'Un triangolo può avere al massimo 1 angolo ottuso (o 1 angolo retto); gli altri 2 sono sempre acuti!',
        { mode: 'mc', trap: 'Un triangolo ha al massimo 1 angolo ottuso' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Osserva l\'orologio in figura alle «3:30»: l\'angolo tra la lancetta delle ore e quella dei minuti è retto, acuto o ottuso? (Attenzione: la lancetta delle ore ha già superato il 3!)',
        'Angolo acuto', ['Angolo retto', 'Angolo ottuso', 'Angolo piatto'],
        'Alle 3:30 la lancetta delle ore è già a metà tra il 3 e il 4, quindi dista dalla lancetta dei minuti sul 6 solo 2.5 spazi grandi (meno dei 3 spazi grandi dell\'angolo retto): perciò è un angolo acuto!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Scambiare le 3:30 per un angolo retto (in realtà è acuto)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Quale delle seguenti figure «non ha» angoli in senso matematico?',
        'Cerchio', ['Quadrato', 'Triangolo', 'Rettangolo'],
        'I due lati di un angolo devono essere «linee rette»; il cerchio ha solo una linea curva senza lati diritti, quindi non ha angoli.',
        { mode: 'mc', trap: 'I lati di un angolo devono essere linee rette' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Quesito di logica) Da uno stesso vertice O partono 3 semirette in direzioni diverse (come un ventaglio aperto con 3 stecche): quanti angoli si possono contare in totale nella figura? (Ricorda di contare anche l\'angolo grande formato unendoli!)',
        '3', ['2 monete', '1 moneta', '6 numeri'],
        '1 angolo piccolo a sinistra + 1 angolo piccolo a destra + 1 angolo grande formato unendoli = 2 + 1 = 3 angoli!',
        { mode: 'mc', trap: 'Contando gli angoli, dimenticare l\'angolo grande combinato' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Quesito di logica) Tagliando lungo una linea retta un angolo di un foglio rettangolare (senza passare per gli altri vertici), quanti «angoli retti» restano nel pentagono ottenuto?',
        '3 angoli retti (e in più 2 angoli ottusi)', ['4 angoli retti', '2 angoli retti', '5 angoli retti'],
        'Dei 4 angoli retti iniziali ne viene tagliato 1, quindi restano 3 angoli retti, mentre lungo il taglio si formano 2 angoli ottusi!',
        { mode: 'mc', trap: 'Dopo aver tagliato un angolo del rettangolo restano 3 angoli retti' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Osserva la figura: come si chiamano queste due rette che si intersecano formando angoli retti?',
        'Rette perpendicolari', ['Rette parallele', 'Linea curva', 'Rette oblique'],
        'Due rette che si intersecano formando angoli retti sono rette perpendicolari.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Osserva le due rette che si intersecano in figura: sono perpendicolari tra loro?',
        'No, perché intersecandosi non formano angoli retti', ['Sì, basta che si intersechino per essere perpendicolari', 'Sì, perché sono entrambe rette', 'Non è possibile stabilirlo'],
        'Formano angoli acuti e ottusi invece di angoli retti, quindi non sono rette perpendicolari!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Due lati adiacenti di un libro di matematica', 'Il bordo orizzontale e quello verticale adiacenti della lavagna', 'L\'incrocio tra il braccio orizzontale e quello verticale di una croce', 'Due lati adiacenti di una piastrella quadrata']);
      return H.mkQ(1, 'Quale dei seguenti esempi rappresenta meglio delle «rette perpendicolari»?',
        good, ['I due binari paralleli di una ferrovia rettilinea', 'I due lati della lettera «V»', 'I due corrimani dello scivolo inclinato'],
        good + ' si incontrano ad angolo retto e sono una coppia di rette perpendicolari.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Quante coppie di lati adiacenti perpendicolari (cioè quanti angoli retti) ha in tutto un rettangolo?',
        '4 coppie', ['2 coppie', '1 coppia', '8 coppie'],
        'Un rettangolo ha 4 angoli retti; ogni angolo retto corrisponde a 1 coppia di lati adiacenti perpendicolari, per un totale di 4 coppie.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Tra le seguenti lettere maiuscole in stampatello standard, quale contiene «segmenti perpendicolari»?',
        good, ['V', 'W', 'Z'],
        'La lettera ' + good + ' ha il tratto orizzontale e il tratto verticale perpendicolari ad angolo retto; V, W e Z formano solo angoli acuti.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['da', '工', '土', '王', '田']);
      return H.mkQ(1, 'Quale dei seguenti caratteri cinesi (in carattere tipografico regolare) contiene tratti perpendicolari?',
        good, ['persona', '八', '入'],
        '"' + good + ' » ha tratti orizzontali e verticali che si incontrano formando angoli retti, quindi sono perpendicolari.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Quale strumento è più adatto per disegnare con precisione una retta perpendicolare a una retta data passante per un punto?',
        'Squadra', ['Compasso', 'Gomma', 'Spago'],
        'Appoggia un lato dell\'angolo retto della squadra sulla retta data e traccia la linea lungo l\'altro lato per ottenere la perpendicolare.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Nei disegni di geometria, quale simbolo si disegna di solito all\'incrocio di due rette per indicare che sono perpendicolari?',
        'Un quadratino (simbolo dell\'angolo retto)', ['Un cerchietto', 'Una linea ondulata', 'Un asterisco'],
        'Disegnare il quadratino dell\'angolo retto nel punto di incontro indica che le due rette formano un angolo retto e sono perpendicolari.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Quando due rette si incrociano perpendicolarmente a forma di «+», quanti angoli retti si formano in tutto attorno al punto di intersezione?',
        '4 numeri', ['1 moneta', '2 monete', '3'],
        'I quattro angoli formati dall\'incrocio a croce sono tutti angoli retti: sono 4 in tutto!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Nella lettera «T», il tratto orizzontale e quello verticale sono perpendicolari; quanti angoli retti ci sono nel punto di incontro?',
        '2 monete', ['1 moneta', '4 numeri', '0'],
        'Al punto di incontro della «T» c\'è 1 angolo retto a sinistra e 1 a destra, quindi 2 angoli retti in tutto.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Nella lettera «L», il tratto verticale e quello orizzontale alla base sono perpendicolari; quanti angoli retti ci sono nell\'angolo?',
        '1 moneta', ['2 monete', '4 numeri', '0'],
        'La lettera «L» ha solo 1 angolo retto all\'interno.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Tra i tre lati di un «triangolo equilatero», ci sono lati perpendicolari?',
        'No (perché tutti e tre gli angoli sono acuti)', ['Sì, 1 coppia', 'Sì, 2 coppie', 'Sì, 3 coppie'],
        'Il triangolo equilatero non ha angoli retti, quindi non ha lati perpendicolari.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Osserva la figura: queste due rette inclinate si incontrano formando un angolo retto. Sono «rette perpendicolari»?',
        'Sì, basta che si incontrino ad angolo retto per essere perpendicolari, non devono essere per forza una orizzontale e una verticale',
        ['No, le rette perpendicolari devono essere una orizzontale e una verticale', 'No, perché le linee sono inclinate', 'Contano solo come linee ad angolo acuto'],
        '«Perpendicolari» significa che l\'angolo tra le due rette è retto (90°): anche se la figura è ruotata o inclinata, restano perpendicolari!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Errore: ritenere non perpendicolari due rette perpendicolari inclinate' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Un quadrato è diviso in quattro parti dalle due diagonali che si incrociano. Qual è la relazione tra le «due diagonali» del quadrato?',
        'Sono perpendicolari (si incontrano formando 4 angoli retti)', ['Sono parallele', 'Non si incontrano mai', 'Si incontrano formando angoli ottusi'],
        'Le due diagonali del quadrato sono perpendicolari al centro!',
        { mode: 'mc', trap: 'Le diagonali del quadrato sono perpendicolari' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Sofia è ferma a 3 m dal bordo dritto della piscina. Per raggiungere il bordo con il «percorso più breve», quale strada deve seguire?',
        'Camminare lungo la linea perpendicolare al bordo della piscina', ['Camminare obliquamente verso sinistra', 'Camminare obliquamente verso destra', 'Seguire un percorso curvo'],
        'Tra tutti i segmenti che uniscono un punto a una retta, «il segmento perpendicolare è il più breve»!',
        { mode: 'mc', trap: 'Il segmento perpendicolare da un punto a una retta è il più breve' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Nella lettera maiuscola in stampatello «H», il tratto centrale orizzontale è perpendicolare ai due tratti verticali ai lati: quanti angoli retti si formano in tutto?',
        '4 numeri', ['2 monete', '1 moneta', '8'],
        'All\'incrocio sinistro c\'è 1 angolo retto sopra e 1 sotto (2), e a quello destro 1 sopra e 1 sotto (2): in tutto sono 4 angoli retti!',
        { mode: 'fill', trap: 'Contando gli angoli retti della H si rischia di dimenticare i lati sopra e sotto' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Passando per un punto P esterno a una retta, quante rette perpendicolari a questa retta si possono tracciare al massimo?',
        'Se ne può tracciare solo 1', ['Se ne possono tracciare 2', 'Se ne possono tracciare infinite', 'Non se ne può tracciare neanche 1'],
        'Per un punto esterno a una retta passa una e una sola retta perpendicolare alla retta data!',
        { mode: 'mc', trap: 'Per un punto esterno a una retta passa una sola perpendicolare' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'La retta A e la retta B si incontrano formando un angolo retto. Quale affermazione è la più corretta?',
        'La retta A è perpendicolare alla retta B e la retta B è perpendicolare alla retta A (sono perpendicolari tra loro)',
        ['Solo la retta A è perpendicolare, la retta B no', 'Solo la linea orizzontale si chiama perpendicolare', 'Le due rette sono parallele tra loro'],
        'La perpendicolarità è una relazione «reciproca» tra due rette: non si può dire che una sola sia perpendicolare da sola.',
        { mode: 'mc', trap: 'La perpendicolarità è una relazione reciproca' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Sfida) Disegna con il righello una griglia 2×2 composta da 4 quadratini (come il carattere «田»): quanti angoli retti di 90° contengono in tutto i 4 quadratini? (Ogni quadratino ha 4 angoli)',
        '16', ['4 numeri', '8', '12 numeri'],
        'Ogni quadratino ha 4 angoli retti all\'interno: 4 × 4 = 16 angoli retti!',
        { mode: 'fill', trap: 'Griglia 2×2: 4 × 4 = 16 angoli retti interni' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Sfida) Disegna su un foglio due segmenti perpendicolari AB e BC (che si incontrano nel punto B), poi collega i punti A e C con un segmento: quale figura si ottiene?',
        'Triangolo rettangolo', ['Quadrato', 'Rettangolo', 'Triangolo equilatero'],
        'Tre lati dritti formano un triangolo e l\'angolo B è retto, quindi si forma sicuramente un triangolo rettangolo!',
        { mode: 'mc', trap: 'Unendo gli estremi di due segmenti perpendicolari si forma un triangolo rettangolo' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Quale delle seguenti descrizioni del «quadrato» è completamente corretta?',
        'Tutti e quattro i lati hanno la stessa lunghezza e tutti e quattro gli angoli sono retti',
        ['Solo due lati opposti sono uguali e tutti e quattro gli angoli sono retti', 'Ha quattro lati uguali, ma nessun angolo retto', 'Ha solo tre angoli retti'],
        'Il quadrato soddisfa entrambe le condizioni: 4 lati tutti uguali + 4 angoli retti.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Quale delle seguenti descrizioni del «rettangolo» è «corretta»?',
        'I lati opposti hanno la stessa lunghezza e tutti e quattro gli angoli sono retti',
        ['Tutti e quattro i lati devono essere uguali', 'Ha solo due angoli retti', 'Non ha lati paralleli'],
        'Nel rettangolo le due coppie di lati opposti sono uguali e tutti e quattro gli angoli sono retti.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Un lato di un quadrato misura ' + s + ' cm. Quanto misura ciascuno degli altri tre lati in cm?',
        'Tutti ' + s + ' cm', ['Tutti ' + (s * 2) + ' cm', 'Non si può sapere', 'Rispettivamente ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'I quattro lati del quadrato hanno tutti la stessa lunghezza, quindi ciascuno misura ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Il lato superiore di un rettangolo misura ' + L + ' cm e il lato sinistro misura ' + W + ' cm. Quanto misurano rispettivamente il lato inferiore e il lato destro in cm?',
        'Lato inferiore ' + L + ' cm, lato destro ' + W + ' cm',
        ['Lato inferiore ' + W + ' cm, lato destro ' + L + ' cm', 'Entrambi misurano ' + L + ' cm', 'Entrambi misurano ' + W + ' cm'],
        'I lati opposti del rettangolo sono uguali: lato inferiore = lato superiore = ' + L + ' cm, lato destro = lato sinistro = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Che cosa hanno «in comune» il quadrato e il rettangolo?',
        'Hanno entrambi 4 lati dritti, lati opposti uguali e 4 angoli retti',
        ['Entrambi hanno sempre 4 lati uguali', 'Hanno entrambi solo 2 angoli retti', 'Nessuno dei due è un quadrilatero'],
        'Entrambi sono quadrilateri, hanno 4 angoli retti e lati opposti uguali e paralleli.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Per formare un «rettangolo» con 4 cannucce, quale gruppo di cannucce devi scegliere?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'I lati opposti di un rettangolo sono uguali, quindi servono due coppie di cannucce della stessa lunghezza (5, 5 e 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Per costruire un quadrato con 4 cannucce, come devono essere le loro lunghezze?',
        'Tutte e 4 della stessa lunghezza', ['2 lunghe e 2 corte', '3 uguali e 1 diversa', 'Tutte e 4 di lunghezze diverse'],
        'I quattro lati di un quadrato devono avere tutti la stessa lunghezza.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Con del filo di ferro si forma un quadrato di lato ' + s + ' cm: quanti cm di filo servono in tutto?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'I quattro lati sono uguali: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Un cartoncino rettangolare è lungo ' + L + ' cm e largo ' + W + ' cm: qual è la lunghezza totale dei suoi quattro lati in cm?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Su un geopiano quadrato formi un quadrato; se il lato superiore occupa ' + g + ' spazi, quanti spazi deve occupare il lato sinistro?',
        g + ' spazi', [(g * 2) + ' spazi', (g - 1) + ' spazi', (g + 1) + ' spazi'],
        'Un quadrato ha quattro lati uguali, quindi ogni lato occupa ' + g + ' spazi.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Quanti lati dritti e quanti vertici hanno sempre tutti i quadrilateri?',
        '4 lati dritti e 4 vertici', ['3 lati dritti e 3 vertici', '4 lati dritti e 2 vertici', '5 lati dritti e 5 vertici'],
        'Come dice il nome, un quadrilatero ha 4 lati dritti e 4 angoli (vertici).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Affiancando due quadrati identici della stessa dimensione, quale figura si ottiene?',
        'Rettangolo', ['Quadrato', 'Triangolo', 'Cerchio'],
        'Affiancandoli, la lunghezza raddoppia mentre la larghezza resta invariata e i quattro angoli restano retti: si forma un rettangolo!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Secondo la classificazione dei quadrilateri della matematica primaria di Hong Kong, quale affermazione è «corretta»?',
        'Il quadrato è un rettangolo particolare (il quadrato appartiene ai rettangoli)',
        ['Il quadrato non appartiene ai rettangoli', 'Tutti i rettangoli sono quadrati', 'Il rettangolo non è un quadrilatero'],
        'Un rettangolo è definito come una figura con «quattro angoli retti e lati opposti uguali». Il quadrato soddisfa pienamente questa condizione, quindi è un rettangolo speciale!',
        { mode: 'mc', trap: 'Definizione insiemistica: il quadrato è un rettangolo' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Se ruoti un foglio quadrato di 45° in modo che una punta sia rivolta verso l\'alto (come un diamante), è ancora un quadrato?',
        'Sì, è ancora un quadrato (la forma non cambia ruotandola)',
        ['No, è diventato un triangolo', 'No, un quadrato deve essere appoggiato piatto', 'Diventa una figura senza angoli retti'],
        'La rotazione non cambia la lunghezza dei lati né gli angoli retti! Ha ancora quattro lati uguali e quattro angoli retti, quindi è ancora un quadrato!',
        { mode: 'mc', trap: 'Ruotato di 45°, un quadrato resta un quadrato' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Da un foglio rettangolare lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia il «quadrato più grande possibile». Quanto misura il lato di questo quadrato in cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Un quadrato ha tutti i lati uguali, quindi al massimo si può prendere come lato la «larghezza», che è più corta: ' + W + ' cm (se si prendesse ' + L + ' cm, il foglio non sarebbe abbastanza largo!).',
        { mode: 'fill', trap: 'Lato del quadrato massimo dal rettangolo = larghezza' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Da un foglio rettangolare lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia il quadrato più grande possibile (lato ' + W + ' cm). Quanto misurano la lunghezza e la larghezza del rettangolo rimanente in cm?',
        W + ' cm e ' + (L - W) + ' cm',
        [L + ' cm e ' + (L - W) + ' cm', (L - W) + ' cm e ' + (L - W) + ' cm', W + ' cm e ' + W + ' cm'],
        'Lunghezza originale ' + L + ' cm meno ' + W + ' cm lascia ' + (L - W) + ' cm; l\'altro lato resta ' + W + ' cm!',
        { mode: 'mc', trap: 'Dimensioni del rettangolo rimanente dopo il taglio' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Qual è il numero minimo di cartoncini quadrati uguali necessari per formare un «quadrato più grande» senza sovrapporli?',
        '4 cartoncini (2 × 2)', ['2 cartoncini', '3 cartoncini', '6 cartoncini'],
        'Con 2 si forma un rettangolo, con 3 una forma a L o una striscia: servono almeno 2 × 2 = 4 cartoncini per formare un quadrato più grande!',
        { mode: 'mc', trap: 'Per formare un quadrato più grande servono almeno 4 quadrati (non 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Una corda lunga ' + tot + ' centimetri forma esattamente il contorno di un quadrato. Quanto misura il lato di questo quadrato in centimetri?',
        s + ' centimetri', [(tot / 2) + ' centimetri', (tot - 4) + ' centimetri', (s + 2) + ' centimetri'],
        'Un quadrato ha quattro lati uguali: ' + tot + ' ÷ 4 = ' + s + ' centimetri.',
        { mode: 'fill', trap: 'Trovare il lato del quadrato dal perimetro' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Sfida) Con 4 quadratini uguali si forma una griglia 2 × 2. Quanti quadrati si possono contare in tutto nella figura? (Non dimenticare il quadrato grande esterno!)',
        '5 numeri', ['4 numeri', '6 numeri', '8'],
        '4 quadratini + 1 quadrato grande esterno = 5 quadrati!',
        { mode: 'fill', trap: 'Conteggio figure composte: non dimenticare il quadrato esterno' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Sfida) Mettendo in fila orizzontale 3 piccoli rettangoli uniti tra loro (come tre vagoni di un treno), quanti rettangoli di tutte le dimensioni si possono contare in tutto nella figura?',
        '6 numeri', ['3', '4 numeri', '5 numeri'],
        '3 singoli + 2 formati da due unità + 1 rettangolo grande formato da tre unità = 3 + 2 + 1 = 6 rettangoli!',
        { mode: 'fill', trap: 'Conteggio rettangoli: non dimenticare quelli da 2 e 3 parti unite' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['scuola', 'parco', 'centro commerciale', 'piscina', 'biblioteca', 'Stazione', 'Ufficio postale', 'Gazebo'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Osserva la figura: « ' + m.N + ' » rispetto a « ' + m.C + ' » in che direzione si trova?',
        'nord', ['sud', 'est', 'ovest'],
        'La freccia indica il Nord in alto: ' + m.N + ' Tra ' + m.C + ' in alto, cioè a Nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Osserva la figura: « ' + m.S + ' » rispetto a « ' + m.C + ' » in che direzione si trova?',
        'sud', ['nord', 'est', 'ovest'],
        'Nord in alto, Sud in basso: ' + m.S + ' Tra ' + m.C + ' in basso, cioè a Sud.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Osserva la figura: « ' + m.E + ' » rispetto a « ' + m.C + ' » in che direzione si trova?',
        'est', ['ovest', 'nord', 'sud'],
        'Ovest a sinistra, Est a destra: ' + m.E + ' Tra ' + m.C + ' a destra, cioè a Est.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Osserva la figura: « ' + m.W + ' » rispetto a « ' + m.C + ' » in che direzione si trova?',
        'ovest', ['est', 'nord', 'sud'],
        'Ovest a sinistra, Est a destra: ' + m.W + ' Tra ' + m.C + ' a sinistra, cioè a Ovest.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['nord', m.N], ['sud', m.S], ['est', m.E], ['ovest', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Osserva la figura: qual è il luogo situato a « ' + m.C + '"【' + pack[0] + ']?',
        pack[1], bads,
        'Da ' + m.C + ' guardando verso ' + pack[0] + ', si vede proprio ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Ogni mattina da quale direzione sorge il Sole? E alla sera in quale direzione tramonta?',
        'Sorge a Est, tramonta a Ovest', ['Sorge a Ovest, tramonta a Est', 'Sorge a Nord, tramonta a Sud', 'Sorge a Sud, tramonta a Nord'],
        'Il Sole sorge a Est e tramonta a Ovest.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['est', 'ovest'], ['ovest', 'est'], ['nord', 'sud'], ['sud', 'nord']]);
      return H.mkQ(1, 'Qual è la direzione opposta a « ' + pack[0] + ' »?',
        pack[1], [pack[0], pack[0] === 'est' || pack[0] === 'ovest' ? 'nord' : 'est', pack[0] === 'est' || pack[0] === 'ovest' ? 'sud' : 'ovest'],
        'Est e Ovest sono opposti; Nord e Sud sono opposti.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Quando sei rivolto verso «Nord», quali sono nell\'ordine le direzioni alle tue spalle, alla tua sinistra e alla tua destra?',
        'Alle spalle Sud, a sinistra Ovest, a destra Est',
        ['Alle spalle Sud, a sinistra Est, a destra Ovest', 'Alle spalle Est, a sinistra Ovest, a destra Sud', 'Alle spalle Ovest, a sinistra Sud, a destra Est'],
        'Guardando verso Nord: davanti Nord, dietro Sud, a sinistra Ovest, a destra Est.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Al mattino Leonardo è rivolto verso il Sole che sta sorgendo (Est). Quale direzione si trova alle sue spalle?',
        'ovest', ['est', 'nord', 'sud'],
        'Guardando verso Est, alle spalle c\'è sicuramente la direzione opposta, cioè Ovest.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Sulla bussola, partendo da «Nord» in senso «orario», quali direzioni si incontrano in ordine?',
        'Nord → Est → Sud → Ovest', ['Nord → Ovest → Sud → Est', 'Nord → Sud → Est → Ovest', 'Est → Nord → Ovest → Sud'],
        'Ricorda l\'ordine in senso orario: «Nord, Est, Sud, Ovest».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Se ci si perde durante un\'escursione, quale strumento ci aiuta a riconoscere le direzioni Est, Sud, Ovest e Nord?',
        'Bussola', ['Righello', 'Bilancia', 'Misurino graduato'],
        'La bussola utilizza il magnetismo terrestre per indicare la direzione Nord-Sud.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Osserva la figura: Sofia parte da « ' + m.S + ' », passa per « ' + m.C + ' » e arriva a « ' + m.N + ' ». In quale direzione cammina per tutto il percorso?',
        'nord', ['sud', 'est', 'ovest'],
        'Camminando dritta dal basso verso l\'alto, la direzione è Nord.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Tra ' + pl[1] + ' a Est. Allora, ' + pl[1] + ' Tra ' + pl[0] + ' in quale direzione?',
        'ovest', ['est', 'nord', 'sud'],
        'Scambiando i punti di riferimento, la direzione si inverte: ' + pl[1] + ' Tra ' + pl[0] + ' a Ovest!',
        { mode: 'mc', trap: 'Scambiando il punto di riferimento la direzione si inverte' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Giulia è rivolta verso «Sud». Quale direzione si trova alla sua [destra]? (Attenzione a non confonderla con Est!)',
        'ovest', ['est', 'nord', 'sud'],
        'Guardando verso Sud ci si è girati di mezzo giro: la sinistra è Est e la destra diventa Ovest!',
        { mode: 'mc', trap: 'Guardando a Sud, destra e sinistra si invertono' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Alla sera Lorenzo è rivolto verso il tramonto (Ovest). Quale direzione si trova alla sua [destra]?',
        'nord', ['sud', 'est', 'ovest'],
        'Guardando verso Ovest, in senso orario da Ovest si va a Nord, quindi a destra c\'è proprio il Nord!',
        { mode: 'mc', trap: 'Guardando a Ovest, a destra c\'è il Nord' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Osserva la figura: « ' + m.C + ' » rispetto a « ' + m.E + ' » in che direzione si trova? (Fai attenzione a prendere « ' + m.E + ' » come centro di osservazione!)',
        'ovest', ['est', 'nord', 'sud'],
        'Stando a ' + m.E + ' e guardando verso ' + m.C + ' si trova a sinistra, cioè a Ovest!',
        { mode: 'mc', svg: m.svg, trap: 'Il punto di riferimento non è al centro della figura' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Osserva la figura: Leonardo parte da « ' + m.E + ' », prima va a « ' + m.C + ' », poi va a « ' + m.S + ' ». In quali due direzioni cammina in ordine?',
        'Prima verso Ovest, poi verso Sud', ['Prima verso Est, poi verso Sud', 'Prima verso Ovest, poi verso Nord', 'Prima verso Sud, poi verso Ovest'],
        m.E + ' → ' + m.C + ' va verso sinistra (Ovest), ' + m.C + ' → ' + m.S + ' va verso il basso (Sud).',
        { mode: 'mc', svg: m.svg, trap: 'Determinare due direzioni consecutive' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'In inverno soffia il «vento da Nord» (il vento soffia da Nord). Verso quale direzione sventolerà la bandiera nel cortile?',
        'sud', ['nord', 'est', 'ovest'],
        'Il vento da Nord soffia da Nord verso Sud, quindi la bandiera sventolerà verso Sud!',
        { mode: 'mc', trap: 'La direzione del vento indica da dove viene; la bandiera sventola nella direzione opposta' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Logica) Quattro negozi sono allineati in fila da Ovest a Est: il panificio è a Ovest della libreria, il negozio di giocattoli è a Est della libreria e il fioraio è a Ovest del panificio. Qual è il negozio più a [Ovest]?',
        'Fioraio', ['panificio', 'libreria', 'negozio di giocattoli'],
        'Ordine da Ovest a Est: fioraio → panificio → libreria → negozio di giocattoli. Il più a Ovest è il fioraio!',
        { mode: 'mc', trap: 'Logica con più indizi lungo l\'asse Ovest-Est' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Sfida) Leonardo è inizialmente rivolto verso «Nord»; prima «gira a destra», poi «fa dietrofront». Verso quale direzione è rivolto alla fine?',
        'ovest', ['est', 'sud', 'nord'],
        'Rivolto a Nord → gira a destra verso «Est» → fa dietrofront (direzione opposta) verso «Ovest»!',
        { mode: 'mc', trap: 'Girare a destra e poi fare dietrofront' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['mela', 'arancia', 'Banana', 'Uva', 'Anguria', 'Fragola'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'persona') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Osserva il pittogramma (ogni ● rappresenta 1 persona): quante persone amano mangiare « ' + p.cats[idx] + ' »?',
        p.vals[idx] + ' persone', [(p.vals[idx] + 1) + ' persone', (p.vals[idx] - 1) + ' persone', (p.vals[idx] + 2) + ' persone'],
        'Conta i pallini nella riga di « ' + p.cats[idx] + ' »: ce ne sono in totale ' + p.vals[idx] + ' = ' + p.vals[idx] + ' alunni.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Osserva il pittogramma: qual è il frutto preferito dai compagni?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' ha in totale ' + mx + ' ●, il numero maggiore tra i quattro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Osserva il pittogramma: qual è il frutto che piace a meno compagni?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' ha solo ' + mn + ' ●, il numero minore tra i quattro.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Secondo la figura, qual è la differenza tra il numero di persone a cui piace il frutto più votato e quello meno votato?',
        (mx - mn) + ' persone', [(mx + mn) + ' persone', mx + ' persone', mn + ' persone'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' alunni.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Secondo la figura, quanti compagni sono stati intervistati [in totale] in questa indagine?',
        tot + ' bambini', [(tot - 2) + ' bambini', (tot + 2) + ' bambini', (tot - p.vals[0]) + ' bambini'],
        p.vals.join(' + ') + ' = ' + tot + ' alunni.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Secondo la figura, coloro che amano « ' + p.cats[0] + ' » e « ' + p.cats[1] + ' » quanti compagni sono in tutto?',
        sum + ' persone', [Math.abs(p.vals[0] - p.vals[1]) + ' persone', (sum + 1) + ' persone', (p.vals[2] + p.vals[3]) + ' persone'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' alunni.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Secondo la figura, coloro che amano « ' + p.cats[1] + ' » e « ' + p.cats[2] + ' » di quante persone differiscono?',
        diff + ' persone', [(p.vals[1] + p.vals[2]) + ' persone', (diff + 1) + ' persone', Math.max(p.vals[1], p.vals[2]) + ' persone'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' alunni.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Secondo la figura, qual è il frutto al «2° posto» per popolarità?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Dal più votato al meno votato l\'ordine è 8, 6, 5, 3; al 2° posto con 6 persone c\'è ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Quando si disegna un «pittogramma», perché ogni simbolo e lo spazio tra i simboli devono avere la stessa dimensione?',
        'Così si può confrontare direttamente la lunghezza di ogni riga senza creare illusioni visive',
        ['Perché i simboli più numerosi devono essere disegnati più grandi', 'Solo per estetica, in realtà non serve allinearli', 'Disegnarli di dimensioni diverse li rende più facili da contare'],
        'Simboli della stessa dimensione e ben allineati permettono di confrontare correttamente le quantità dalla lunghezza delle file!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Cagnolino', 'Gattino', 'Criceto', 'Pesce rosso'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Il grafico mostra il numero di animali domestici della classe 2B (ogni ● vale 1). Quanti sono gli animali « ' + cats[idx] + '"?',
        vals[idx] + ' uova', [(vals[idx] + 1) + ' uova', (vals[idx] - 1) + ' uova', (vals[idx] + 2) + ' uova'],
        'Partendo da « ' + cats[idx] + ' » ha in totale ' + vals[idx] + ' animali.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'animali') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Rosso', 'Blu', 'Giallo', 'Verde'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Osserva il pittogramma: quali due colori sono preferiti dallo «stesso numero» di persone?',
        'Rosso e giallo', ['Rosso e blu', 'Blu e verde', 'Giallo e verde'],
        'Rosso e giallo hanno entrambi 5 ● (5 persone).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persona') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['pallone da calcio', 'Pallone da basket', 'Nuoto', 'Corsa'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Osserva il grafico: quante volte il numero di chi preferisce «Calcio» è rispetto a chi preferisce «Basket»?',
        '2 volte', ['4 volte', '3 volte', '12 volte'],
        'Calcio 8 persone ÷ Basket 4 persone = 2 volte.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['mela', 'arancia', 'Banana', 'Uva'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Osserva il grafico: se oggi arrivano 3 nuovi compagni a cui piace «Mela», qual è ora il frutto più votato e quanti lo preferiscono?',
        'Mela, con 9 persone', ['Arancia, con 7 persone', 'Mela, con 6 persone', 'Arancia, con 10 persone'],
        'Mela aveva 6 persone + 3 = 9 persone, superando Arancia (7 persone)!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Aggiungere dati cambia la classifica' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Autobus', 'Metropolitana', 'Scuolabus', 'A piedi'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Osserva il grafico: quanti alunni in più dovrebbero prendere l\'«Autobus» per raggiungere il mezzo di trasporto più usato?',
        '4 persone', ['5 persone', '9 persone', '14 persone'],
        'Il massimo è Metropolitana con 9 persone, Autobus ha 5 persone: mancano 9 - 5 = 4 persone.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Colmare la differenza fino al massimo' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Disegno', 'Danza', 'Canto', 'Scacchi'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Osserva il grafico: quanti alunni ci sono in totale nei laboratori con 【più di 5 persone】 (esclusi quelli con esattamente 5 persone)?',
        '13 persone', ['18 persone', '22 persone', '7 persone'],
        '«Più di 5 persone» esclude Scacchi che ne ha esattamente 5! Restano solo Disegno (7) e Canto (6), per un totale di 7 + 6 = 13 persone!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: '«Più di 5» esclude il 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Soleggiato', 'Nuvoloso', 'Piovoso', 'Temporale'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Il grafico registra il meteo degli ultimi 16 giorni. Quanti giorni di «Temporale» ci sono stati? Quanti giorni «Soleggiato» in più rispetto a «Piovoso»?',
        'Temporale 0 giorni; Soleggiato 5 giorni in più di Piovoso',
        ['Temporale 1 giorno; Soleggiato 5 giorni in più di Piovoso', 'Temporale 0 giorni; Soleggiato 3 giorni in più di Piovoso', 'Temporale 0 giorni; Soleggiato 11 giorni in più di Piovoso'],
        'La fila Temporale senza simboli vale 0 giorni; Soleggiato 8 - Piovoso 3 = 5 giorni in più.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'giorni'), trap: 'Una fila vuota vale 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['crostatina', 'pane', 'Torta', 'biscotti'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Osserva il grafico: quante persone in più hanno comprato «Crostata» e «Pane» rispetto a «Torta»?',
        '3 persone', ['11 persone', '19 persone', '2 persone'],
        'Crostata 6 + Pane 5 = 11 persone; rispetto a Torta (8 persone) sono 11 - 8 = 3 persone in più.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Somma due gruppi e calcola la differenza con il terzo' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Primavera', 'Estate', 'Autunno', 'Inverno'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'La classe 2A ha 26 alunni in totale. Il grafico mostra la stagione preferita dagli alunni presenti oggi (1 scelta a testa). Quanti alunni erano 【assenti】 e non hanno votato?',
        '4 bambini', ['22 alunni', '5 bambini', '6 alunni'],
        'Hanno votato = 5 + 7 + 4 + 6 = 22 alunni; assenti = 26 - 22 = 4 alunni!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persona'), trap: 'Totale classe meno presenti nel grafico' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['penna a sfera', 'Matita', 'righello', 'gomma'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Problema) Il grafico mostra la quantità di quattro articoli di cancelleria venduti al mattino in cartoleria (ogni ● vale 1 pezzo). Se ogni articolo costa ' + p + ' euro, quanto si incassa al mattino?',
        tot + ' €', ['18 euro', (6 * p) + ' €', (tot + p) + ' €'],
        'Totale articoli = 4 + 6 + 3 + 5 = 18 pezzi; incasso totale = ' + p + ' × 18 = ' + tot + ' euro.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'pezzi'), trap: 'Conta il totale dei pezzi e moltiplica per il prezzo unitario' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Libro di storie', 'Fumetti', 'Libri di scienze'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Problema) Sofia ha in tutto 25 libri, divisi in quattro categorie: fiabe, fumetti, scienze ed enciclopedie. Il grafico mostra il numero delle prime tre categorie (ogni ● vale 1 libro). Quante «enciclopedie» ha Sofia?',
        fourth + ' libri', ['18 libri', (fourth + 1) + ' libri', (fourth - 1) + ' libri'],
        'Totale prime tre categorie = 7 + 6 + 5 = 18 libri; enciclopedie = 25 - 18 = ' + fourth + ' libri!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'libri'), trap: 'Sottrai i tre gruppi noti dal totale per trovare il quarto' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Scrivi 608 in lettere: ______","seicentootto",[],"La cifra delle centinaia è 6 (seicento), la cifra delle decine è 0 e la cifra delle unità è 8 (otto), quindi si scrive 'seicentootto'. | Regola di valutazione: errori ortografici valgono 0 punti.","fill","Leggere e scrivere numeri con uno zero al posto delle decine",null],[1,"Scrivi 'ottocentocinquanta' in cifre: ______","850",[],"Ottocento indica 8 al posto delle centinaia, cinquanta indica 5 al posto delle decine e si mette 0 al posto delle unità, ottenendo 850. | Regola di valutazione: assegnare il punteggio pieno per la risposta esatta.","fill","Zero segnaposto finale",null],[1,"Nel numero 839: (a) la cifra '3' occupa il posto delle ______; (b) la cifra '8' vale ______.","(a) decine; (b) 800",[],"Da destra a sinistra, le posizioni sono unità, decine e centinaia. '3' è al posto delle decine; '8' è al posto delle centinaia, quindi il suo valore è 800. | Regola di valutazione: (a) e (b) valgono lo stesso punteggio; scrivere 'centinaia' al posto di '800' in (b) vale 0 punti.","fill","Confondere il nome della posizione con il valore posizionale",null],[1,"Completa gli spazi con i numeri adatti: 574 = 70 + ______ + ______","500, 4 (in qualsiasi ordine)",[],"574 è formato da 500, 70 e 4. Poiché 70 è già dato, le parti rimanenti sono 500 e 4. | Regola di valutazione: entrambi gli spazi devono essere corretti per ottenere il punteggio; le due risposte possono essere in qualsiasi ordine.","fill","Scomposizione in forma estesa in ordine sparso",null],[1,"Ordina i seguenti numeri dal più grande al più piccolo: 472, 742, 427, 724 (tutti devono essere corretti per ottenere il punteggio)","742 > 724 > 472 > 427",[],"Confronta prima le cifre delle centinaia (7 > 4), poi confronta le cifre delle decine (742 > 724; 472 > 427). | Regola di valutazione: deve essere completamente ordinato dal più grande al più piccolo; qualsiasi numero errato o ordine invertito vale 0 punti.","fill","Ordinamento tutto o niente",null],[1,"Completa gli spazi seguendo la sequenza: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Conta in avanti aggiungendo 50 ogni volta; (b) Conta all'indietro sottraendo 100 ogni volta. | Regola di valutazione: 1 punto per spazio.","fill","Confondere il conteggio in avanti con il conteggio all'indietro",null],[1,"Qual è il più grande numero pari di 3 cifre?","998",["900","990","999"],"Il numero più grande di 3 cifre è 999 (dispari). Sottraendo 1 si ottiene il più grande numero pari di 3 cifre, 998. | Regola di valutazione: assegnare il punteggio pieno scegliendo 998.","mc","Concetto di numero pari e dispari più grande/più piccolo",null],[2,"Usa le carte dei numeri '0, 4, 7' per formare il più piccolo numero dispari di 3 cifre: ______","407",[],"0 non può essere messo al posto delle centinaia e un numero dispari deve avere una cifra dispari al posto delle unità (solo 7 è dispari). Quindi metti 4 al posto delle centinaia, 0 al posto delle decine e 7 al posto delle unità per ottenere 407. | Regola di valutazione: scrivere '047' o '470' vale 0 punti.","fill","Lo zero non può stare alle centinaia; vincolo pari/dispari",null],[1,"Osserva l'abaco:\n(a) Scrivi in lettere il numero mostrato sull'abaco: ______; (b) La cifra al posto delle decine è ______, che vale ______.","(a) seicentocinque; (b) 0, 0",[],"Ci sono 6 palline nella colonna delle centinaia, 0 palline nella colonna delle decine e 5 palline nella colonna delle unità, che mostrano 605, ovvero 'seicentocinque'. | Regola di valutazione: (a) deve essere scritto in lettere; (b) entrambi gli spazi devono essere corretti per ottenere il punteggio.","fill","Zero segnaposto sull'asta delle decine vuota",{"kind":"abacus_3col","columns":["C","da","u"],"beads":[6,0,5]}],[3,"Aggiungi altre 2 palline all'abaco (che attualmente mostra 524) per formare il più grande numero dispari di 3 cifre possibile. Questo numero è ______.","625",[],"Per rendere il numero più grande possibile, metti prima le palline al posto delle centinaia. Tuttavia, la cifra delle unità è attualmente 4 (pari), quindi dobbiamo aggiungere 1 pallina alle unità per farla diventare 5 (dispari) e aggiungere l'altra pallina alle centinaia per farle diventare 6, ottenendo 625. | Regola di valutazione: rispondere 724 (ignorando la condizione di numero dispari) vale 0 punti.","fill","Aggiungere palline su un abaco per ottenere il più grande numero dispari",{"kind":"abacus_3col","columns":["C","da","u"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Unità: 7 + 6 = 13 (riporto 1); Decine: 8 + 5 + 1 = 14 (riporto 1); Centinaia: 4 + 3 + 1 = 8, ottenendo 843. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Riporti consecutivi",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Addizione ripetuta di tre numeri di 3 cifre",null],[1,"82 - 37 = ?","45",[],"Al posto delle unità, 2 è minore di 7, quindi prendi in prestito 1 decina dalle decine: 12 - 7 = 5; al posto delle decine, 7 - 3 = 4, ottenendo 45. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Sottrazione con prestito",null],[1,"91 - 36 - 28 = ?","27",[],"Calcola da sinistra a destra: 91 - 36 = 55; 55 - 28 = 27. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta; spesso gli alunni calcolano erroneamente prima 36 - 28.","fill","Sottrazione ripetuta di numeri di 2 cifre",null],[2,"348 + □ = 523, □ = ______","175",[],"Sottrai l'addendo noto dalla somma: 523 - 348 = 175. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Trovare un addendo mancante",null],[2,"Quale delle seguenti espressioni è la più adatta per stimare il risultato di 289 + 412?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 è più vicino a 300 e 412 è più vicino a 400, quindi 300 + 400 è la stima più adatta. | Regola di valutazione: assegnare il punteggio pieno scegliendo 300 + 400.","mc","Arrotondamento al centinaio più vicino per la stima",null],[3,"Inserisci le cifre mancanti nell'addizione in colonna in modo che il calcolo sia corretto: 2□7 + △68 = 645. Quindi □ = ______, △ = ______.","□ = 7, △ = 3",[],"Unità: 7 + 8 = 15 (scrivi 5, riporto 1); Decine: □ + 6 + 1 termina con 4, quindi □ = 7 (riporto 1); Centinaia: 2 + △ + 1 = 6, quindi △ = 3. Verifica: 277 + 368 = 645. | Regola di valutazione: entrambi gli spazi devono essere corretti per il punteggio pieno; un errore comune è dimenticare di aggiungere il riporto di 1 dalle unità.","fill","Procedere a ritroso nell'addizione in colonna con riporto",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Una pasticceria ha venduto 368 tortine all'uovo ieri e 275 tortine all'uovo oggi. Quante tortine all'uovo sono state vendute in tutto nei due giorni?","643 tortine all'uovo",[],"Numero totale di tortine all'uovo vendute nei due giorni:\n368 + 275 = 643 (tortine all'uovo)\nRisposta: Nei due giorni sono state vendute in tutto 643 tortine all'uovo. | Regola di valutazione: operazione in riga 1,5 punti, risultato 1 punto, frase di risposta e unità 0,5 punti; un'operazione in riga errata vale 0 punti per l'intero problema.","word","Regola di valutazione dei problemi di HK",null],[1,"Un fioraio aveva inizialmente 94 tulipani. 28 tulipani sono stati venduti al mattino e 37 tulipani sono stati venduti al pomeriggio. Quanti tulipani restano nel negozio?","29 tulipani",[],"Numero di tulipani rimasti:\n94 - 28 - 37 = 29 (tulipani)\nRisposta: Nel negozio restano 29 tulipani. | Regola di valutazione: assegnare i punti per un'operazione in riga corretta; è accettato anche trovare prima il totale venduto e poi sottrarre.","word","Trovare il resto dopo due vendite",null],[2,"In un cesto di frutta ci sono 24 biscotti, 38 fragole e 126 acini d'uva. Quanti frutti ci sono in tutto nel cesto?","164 frutti",[],"I biscotti non sono frutta, quindi 24 è un dato superfluo.\nTotale dei frutti: 38 + 126 = 164 (frutti)\nRisposta: Nel cesto ci sono in tutto 164 frutti. | Regola di valutazione: includere i 24 biscotti rende l'operazione in riga errata e vale 0 punti per l'intero problema!","word","Distrattore con dati superflui: filtro per categoria",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Calcola da sinistra a destra: 420 - 38 = 382; 382 + 75 = 457. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta; spesso gli alunni calcolano erroneamente prima 38 + 75.","fill","Addizioni e sottrazioni miste da sinistra a destra",null],[2,"84 - □ = 39, □ = ______","45",[],"Sottraendo = Minuendo - Differenza = 84 - 39 = 45. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta; spesso gli alunni sommano erroneamente i due numeri.","fill","Trovare un sottraendo mancante",null],[2,"Un negozio di modellismo ha venduto ieri 178 scatole di mattoncini, cioè 36 scatole in meno rispetto a oggi. Quante scatole di mattoncini sono state vendute oggi?","214 scatole",[],"Ieri ne sono state vendute meno di oggi, il che significa che oggi ne sono state vendute di più di ieri, quindi usiamo l'addizione.\nNumero di scatole vendute oggi:\n178 + 36 = 214 (scatole)\nRisposta: Oggi sono state vendute 214 scatole di mattoncini. | Regola di valutazione: un'operazione in riga errata (scrivere 178 - 36) vale 0 punti per l'intero problema!","word","Confronto inverso",null],[2,"Dopo che Wing Sze ha speso $245 per un paio di scarpe sportive, le sono rimasti $168. Quanti soldi aveva Wing Sze all'inizio?","$413",[],"Somma iniziale = Somma spesa + Somma rimasta.\nSomma che Wing Sze aveva all'inizio:\n245 + 168 = 413 (dollari)\nRisposta: Wing Sze aveva $413 all'inizio. | Regola di valutazione: scrivere 245 - 168 nell'operazione in riga vale 0 punti per l'intero problema.","word","Procedere a ritroso per trovare la quantità iniziale",null],[2,"Il cugino ha comprato 45 uova. Dopo aver usato due dozzine di uova per preparare dei budini, quante uova restano?","21 uova",[],"Una dozzina = 12 uova, quindi due dozzine = 24 uova.\nNumero di uova rimaste: 45 - 24 = 21 (uova)\nRisposta: Restano 21 uova. | Regola di valutazione: considerare due dozzine come 2 o 20 rende errata l'operazione in riga e vale 0 punti.","word","Quantità nascosta: mezza dozzina / due dozzine",null],[3,"Se ★ + ★ = 16 e ★ + ▲ = 15, allora ▲ = ?","7",["6","8","9"],"Da ★ + ★ = 16 otteniamo ★ = 8. Sostituendo in 8 + ▲ = 15 si ottiene ▲ = 7. | Regola di valutazione: assegnare il punteggio pieno scegliendo 7.","mc","Pensiero algebrico figurato",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Dalla tabellina dell'8: 8 × 7 = 56. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Padronanza delle tabelline",null],[1,"9 × 0 = ______; se 100 × □ = 0, allora □ = ______.","0; 0",[],"Qualsiasi numero moltiplicato per 0 fa 0; 100 moltiplicato per 0 fa 0. | Regola di valutazione: 1 punto per spazio; spesso gli alunni rispondono erroneamente 9 o 1.","fill","Moltiplicare qualsiasi numero per 0 dà 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, quindi scrivi 8; (b) 7 × 9 = 63, quindi scrivi 7. | Regola di valutazione: 1 punto per spazio.","fill","Tabelline inverse",null],[1,"Quale delle seguenti espressioni dà lo stesso risultato di 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 significa sommare 7 quattro volte, cioè 7 + 7 + 7 + 7 = 28. | Regola di valutazione: assegnare il punteggio pieno scegliendo 7 + 7 + 7 + 7.","mc","Conversione tra addizione ripetuta e moltiplicazione",null],[1,"Completa lo spazio con il numero adatto: 9 × 4 = 4 × □, □ = ______.","9",[],"Per la proprietà commutativa della moltiplicazione, 9 × 4 = 4 × 9 = 36, quindi scrivi 9. | Regola di valutazione: rispondere 36 (scrivendo il prodotto invece del fattore) vale 0 punti.","fill","Proprietà commutativa della moltiplicazione",null],[1,"Osserva il disegno e completa gli spazi:\n(a) ______ gruppi da ______; (b) Moltiplicazione: ______ × ______ = ______ stelle.","(a) 5 gruppi da 6; (b) 6 × 5 = 30 stelle (anche 5 × 6 è accettato secondo il sistema HK)",[],"Ci sono 6 stelle su ciascun piatto e 5 piatti in totale, cioè 5 gruppi da 6: 6 × 5 = 30 stelle. | Regola di valutazione: tutti gli spazi devono essere corretti per ottenere il punteggio.","fill","Concetto di elementi per gruppo × numero di gruppi",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Completa gli spazi con due numeri adatti (non possono essere 0): 8 × ______ = 4 × ______","es. 1 e 2 (oppure 2 e 4, 3 e 6, 4 e 8, ecc., dove il secondo numero è il doppio del primo)",[],"Poiché 8 è il doppio di 4, quando il fattore a sinistra è k, il fattore a destra deve essere 2k (es. 8 × 3 = 4 × 6 = 24). | Regola di valutazione: assegnare i punti per qualsiasi coppia diversa da zero che renda uguali entrambi i membri.","fill","Equivalenza tramite raddoppio e dimezzamento",null],[1,"Ogni scatola di pastelli colorati contiene 50 pastelli. La biblioteca ha comprato 6 scatole. Ci sono ______ gruppi da 50, cioè ______ pastelli in totale.","6; 300",[],"6 scatole significano 6 gruppi da 50; 50 × 6 = 300 pastelli. | Regola di valutazione: 1 punto per spazio.","fill","Multipli di 50 e 100",null],[2,"Un libro di storie scientifiche ha 135 pagine. Un libro di storie poliziesche ha 48 pagine in più del libro di storie scientifiche. Quante pagine hanno i due libri in tutto?","318 pagine",[],"Trova prima il numero di pagine del libro poliziesco: 135 + 48 = 183 (pagine)\nTotale delle pagine dei due libri: 135 + 183 = 318 (pagine)\n(Oppure operazione in riga: 135 + 48 + 135 = 318)\nRisposta: I due libri hanno in tutto 318 pagine. | Regola di valutazione: molto spesso gli alunni dimenticano di aggiungere il primo libro (rispondendo solo 183 pagine), perdendo i punti dell'operazione in riga o ricevendo solo punti parziali per il procedimento.","word","Confronto in due passaggi e poi somma",null],[2,"Chun Hei e 5 compagni di classe comprano ciascuno un cartone di succo di frutta che costa $8. Devono pagare $______ in totale.","48",[],"Chun Hei più 5 compagni fanno 1 + 5 = 6 persone in totale; $8 × 6 = $48. | Regola di valutazione: rispondere 40 (dimenticando di contare Chun Hei stesso) vale 0 punti.","fill","Quantità nascosta: protagonista e N amici",null],[2,"Lok Yi si esercita su 6 brani al pianoforte ogni giorno. Su quanti brani si esercita in una settimana?","42 brani",[],"Ci sono 7 giorni in una settimana.\nNumero di brani su cui si esercita in una settimana: 6 × 7 = 42 (brani)\nRisposta: Si esercita su 42 brani in una settimana. | Regola di valutazione: operazione in riga 6 × 7 = 42 (brani), con frase di risposta completa e unità.","word","Quantità nascosta: una settimana",null],[2,"Una scatola di involtini dolci all'uovo contiene 8 involtini e costa $15. Papà ha comprato 4 scatole. Quanti involtini dolci all'uovo ha comprato in tutto?","32 involtini dolci all'uovo",[],"La domanda chiede 'quanti involtini dolci all'uovo', quindi il prezzo $15 è un dato superfluo.\nTotale di involtini comprati: 8 × 4 = 32 (involtini dolci all'uovo)\nRisposta: Ha comprato in tutto 32 involtini dolci all'uovo. | Regola di valutazione: calcolare erroneamente 15 × 4 vale 0 punti per l'intero problema.","word","Distrattore con dati superflui: prezzo contro quantità",null],[3,"Lungo un sentiero del parco c'è una fila di 9 lampioni, con 5 metri tra ogni due lampioni vicini. La distanza dal 1° lampione al 9° lampione è di ______ metri.","40",[],"Ci sono 9 - 1 = 8 intervalli tra 9 lampioni; 5 × 8 = 40 metri. | Regola di valutazione: l'errore più comune è calcolare 5 × 9 = 45 metri (0 punti).","fill","Problema degli intervalli / piantagione di alberi (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"Tsz Long, che ha 8 anni, visita un acquario con suo Papà e sua Mamma. Un biglietto per adulti costa $295 e un biglietto per bambini costa $160. Quanto deve pagare in tutto la famiglia di Tsz Long per i biglietti?","$750",[],"'Che ha 8 anni' ci dice solo che Tsz Long ha bisogno di un biglietto per bambini; Papà e Mamma sono 2 adulti.\nImporto totale da pagare: 295 + 295 + 160 = 750 (dollari)\nRisposta: La famiglia di Tsz Long deve pagare in tutto $750 per i biglietti. | Regola di valutazione: errori comuni includono sommare un solo biglietto per adulti (295 + 160) o sommare erroneamente 8.","word","Quantità nascosta: membri della famiglia; dato superfluo: età",null],[3,"Un panino dolce all'ananas costa $6. Ora c'è una promozione 'Prendi 5 e ne hai 1 gratis'. Il fratello maggiore vuole comprare 6 panini dolci all'ananas. Deve pagare solo $______.","30",[],"Comprando 5 panini si riceve 1 panino gratis (6 panini in totale), quindi deve pagare solo per 5 panini: $6 × 5 = $30. | Regola di valutazione: rispondere 36 vale 0 punti.","fill","Logica della promozione Prendi N e hai 1 gratis",null],[1,"$24.60 equivale a ______ dollari e ______ monete da 10 centesimi.","24, 6",[],"Il numero prima del punto decimale è 24 dollari e la prima cifra dopo il punto decimale (.60 = 60 centesimi) equivale a 6 monete da 10 centesimi. | Regola di valutazione: scrivere 60 invece di 6 per le monete da 10 centesimi vale 0 punti.","fill","Convertire i cartellini dei prezzi decimali in dollari e unità da 10 centesimi",null],[1,"Un cartone di latte costa $20. Siu Ki paga usando solo monete da $5. Deve pagare con ______ monete da $5.","4",[],"5 × 4 = 20, quindi deve pagare con 4 monete da $5. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Contare le monete necessarie",null],[1,"Il latte fresco costa $14 al cartone e un panino costa $19 ciascuno. La mamma paga $50 per comprare un cartone di latte fresco e un panino. Quanto resto deve ricevere?","$17",[],"Resto che deve ricevere:\n50 - 14 - 19 = 17 (dollari)\nRisposta: Deve ricevere $17 di resto. | Regola di valutazione: deve indicare 'resto'; l'operazione in riga deve essere corretta per ottenere i punti.","word","Sottrazione ripetuta in due passaggi per il resto",null],[2,"Uno zaino costa $288, una borraccia costa $165 e un portapranzo costa $215. Tsz Hin ha $400. Quali due oggetti può comprare contemporaneamente?","Borraccia e portapranzo",[],"Controlla ogni coppia: zaino + borraccia = $453 (supera $400); zaino + portapranzo = $503 (supera $400); borraccia + portapranzo = $165 + $215 = $380 (≤ $400). | Regola di valutazione: entrambi gli oggetti devono essere corretti per ottenere il punteggio.","fill","Verifica di combinazione con budget",null]],"MATH-P2-08-METER":[[2,"Completa gli spazi usando unità semplici o composte: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Regola di valutazione: in (a) gli alunni scrivono molto facilmente 47 cm (dimenticando lo zero segnaposto); tutte le parti di ogni sottodomanda devono essere corrette.","fill","Conversione di unità composte con uno zero segnaposto",null],[1,"Completa gli spazi con le unità di lunghezza adatte (cm / m): (a) La porta dell'aula è alta circa 210 ______; (b) Un campo da pallacanestro regolamentare è lungo circa 28 ______.","(a) cm; (b) m",[],"Una porta è alta circa 2 m, cioè circa 210 cm (210 m sarebbe decisamente troppo alta); un campo da pallacanestro è lungo circa 28 m. | Regola di valutazione: 1 punto per spazio; è necessario usare le unità metriche standard (centimetri / metri).","fill","Senso reale della lunghezza (centimetri vs metri)",null],[1,"Quale dei seguenti strumenti di misura è il più adatto per misurare la lunghezza della pista di corsa del cortile scolastico?","Odometro a rotella",["Righello in centimetri","Metro rigido da un metro","Metro a nastro"],"La pista di corsa di un cortile scolastico è lunga e ha delle curve, quindi l'odometro a rotella è lo strumento più adatto per misurarla. | Regola di valutazione: assegnare il punteggio pieno scegliendo Odometro a rotella.","mc","Scelta dello strumento di misura adatto",null],[2,"Osserva attentamente il disegno del righello:\n(a) Il pennarello è lungo ______ cm; (b) La graffetta è più corta del pennarello di ______ cm.","(a) 9; (b) 5",[],"Il pennarello parte da 2 cm anziché da 0 cm, quindi la sua lunghezza è 11 - 2 = 9 cm; la differenza è 9 - 4 = 5 cm. | Regola di valutazione: leggere direttamente la tacca finale 11 cm per (a) vale 0 punti.","fill","Misurare partendo da una tacca diversa da zero su un righello",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Pennarello","startCm":2,"endCm":11},{"name":"Graffetta","startCm":0,"endCm":4}]}],[1,"Un piede di Ming Hin è lungo circa 18 cm. Misura la lunghezza di una scarpiera usando i suoi piedi, ed è esattamente lunga 5 lunghezze di piede. La scarpiera è lunga circa ______ cm.","90",[],"18 × 5 = 90 (oppure 18 + 18 + 18 + 18 + 18 = 90) cm. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Stimare una lunghezza usando un'unità non convenzionale",null],[1,"Ordina i seguenti oggetti dal più spesso al più sottile in base al loro spessore reale (scrivi le lettere; tutte devono essere corrette per ottenere il punteggio):\nA. Scatola di fazzoletti  B. Tessera Octopus  C. Libro di matematica","A > C > B",[],"Una scatola di fazzoletti è la più spessa, seguita da un libro di matematica, e una tessera Octopus è la più sottile. | Regola di valutazione: tutte devono essere corrette per ottenere il punteggio.","fill","Ordinamento reale dello spessore; tutto o niente",null]],"MATH-P2-09-TIME3":[[1,"Scrivi l'ora indicata sul quadrante dell'orologio:\n______ : ______ (in ore e minuti)","4:48 (4 ore e 48 minuti)",[],"La lancetta delle ore ha superato il 4 ma non ha ancora raggiunto il 5, quindi l'ora è 4; la lancetta dei minuti è a 3 tacche piccole dopo il 9 (45 minuti), cioè 48 minuti. | Regola di valutazione: gli alunni leggono molto facilmente 5:48 per errore (0 punti per l'intero quesito).","fill","Leggere erroneamente l'ora successiva quando la lancetta dei minuti è vicina al 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing ha iniziato a fare colazione alle 7:16 a.m. e ha finito alle 7:49 a.m. Ha impiegato ______ minuti per fare colazione.","33",[],"49 - 16 = 33 minuti. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Intervallo di tempo entro la stessa ora",null],[1,"1 ora e 35 minuti equivalgono a ______ minuti in totale.","95",[],"1 ora = 60 minuti; 60 + 35 = 95 minuti. | Regola di valutazione: usare erroneamente la base 100 e scrivere 135 minuti vale 0 punti.","fill","Convertire le ore in minuti (base 60)",null]],"MATH-P2-10-AMPM":[[2,"Un concerto inizia alle `11:25 a.m.` e dura 1 ora e 45 minuti. Il concerto finisce alle ______ (includi a.m. o p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 ora e 10 minuti; 11:00 a.m. + 1 ora + 1 ora e 10 minuti = 1:10 p.m. | Regola di valutazione: tutte le parti devono essere corrette; dimenticare di cambiare a.m. in p.m. fa perdere punti o vale 0.","fill","Superamento del mezzogiorno (da a.m. a p.m.) e riporto in base 60",null],[1,"(a) Il 2024 è un anno bisestile. Ci sono ______ giorni in quest'anno, ______ giorni a febbraio, e il prossimo anno bisestile sarà il ______.\n(b) Il primo giorno della settimana è ______; le 12 di ______ segnano la fine di un giorno (inserisci 'mezzogiorno' o 'mezzanotte').","(a) 366, 29, 2028; (b) domenica, mezzanotte",[],"Un anno bisestile ha 366 giorni (29 giorni a febbraio) e ricorre ogni 4 anni (2024 + 4 = 2028); il primo giorno della settimana sul calendario è domenica; le 12 di mezzanotte segnano la fine di un giorno. | Regola di valutazione: 1 punto per spazio.","fill","Anno comune, anno bisestile e nozioni sul calendario",null],[2,"La scuola organizza una fiera del libro di 4 giorni che inizia il 14 maggio. L'ultimo giorno della fiera del libro è il ______.","17 maggio",[],"Contando in modo inclusivo: 14, 15, 16 e 17 maggio fanno 4 giorni (14 + 4 - 1 = 17). | Regola di valutazione: l'errore più comune degli alunni è rispondere 18 maggio (14 + 4), che vale 0 punti.","fill","Conteggio inclusivo dei giorni (aggiungi i giorni meno 1)",null],[3,"Il Museo della Scienza è chiuso per manutenzione dal 30 luglio al 2 agosto. Il Museo della Scienza resta chiuso per ______ giorni in totale.","4",[],"Luglio è un mese di 31 giorni, quindi i giorni di chiusura sono 30 luglio, 31 luglio, 1 agosto e 2 agosto, per un totale di 4 giorni. | Regola di valutazione: ricorda che luglio ha 31 giorni (considerarlo di 30 giorni fa mancare 1 giorno).","fill","Conteggio inclusivo dei giorni a cavallo tra due mesi",null],[2,"Osserva il calendario di maggio 2026 (il 1° maggio è venerdì e il mese ha 31 giorni):\n(a) Il secondo sabato di questo mese è il ______;\n(b) Ci sono ______ venerdì a maggio.","(a) 9 maggio; (b) 5",[],"Il 1° maggio è venerdì, quindi i sabati sono 2, 9, 16, 23 e 30 maggio (il secondo è il 9 maggio); i venerdì sono 1, 8, 15, 22 e 29 maggio, per un totale di 5 venerdì. | Regola di valutazione: ogni sottodomanda deve essere completamente corretta per ottenere il punteggio.","fill","Ragionamento sui giorni della settimana nel calendario; tutto o niente",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Osserva attentamente le seguenti lettere: `H  O  P  T  S  B` (tutte devono essere corrette per ottenere il punteggio)\n(a) Lettere formate solo da linee rette: ______; (b) Lettere formate sia da linee rette sia da linee curve: ______.","(a) H, T; (b) P, B",[],"H e T sono formate solo da linee rette; O e S sono formate solo da linee curve; P e B contengono sia linee rette sia linee curve. | Regola di valutazione: omettere o aggiungere qualsiasi lettera in più in una sottodomanda vale 0 punti.","fill","Classificazione tutto o niente",null],[1,"Scrivi tutte le lettere qui sotto che contengono linee perpendicolari (tutte devono essere corrette per ottenere il punteggio): `A  E  L  N  H  S`","E, L, H",[],"E, L e H contengono tutte linee orizzontali e verticali che si incontrano formando angoli retti (linee perpendicolari); A e N hanno linee oblique che si incontrano e S è curva. | Regola di valutazione: tutte devono essere corrette per ottenere il punteggio.","fill","Individuazione di linee perpendicolari",null]],"MATH-P2-13-ANGLES":[[1,"Confronta le ampiezze dei tre angoli qui sotto e ordinali dal più grande al più piccolo (scrivi le lettere; tutte devono essere corrette per ottenere il punteggio):\n______ > ______ > ______","B > C > A",[],"L'ampiezza di un angolo dipende da quanto sono aperti i due lati, non dalla lunghezza dei lati. Angolo ottuso B (125°) > angolo retto C (90°) > angolo acuto A (55°). | Regola di valutazione: tutte devono essere corrette per ottenere il punteggio; l'angolo acuto è disegnato apposta con lati più lunghi per verificare la reale comprensione del concetto.","fill","L'ampiezza dell'angolo è indipendente dalla lunghezza dei lati; tutto o niente",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Osserva il quadrilatero nella figura:\nQuesta figura ha ______ angolo/i retto/i, ______ angolo/i acuto/i e ______ angolo/i ottuso/i.","2, 1, 1",[],"L'angolo in alto a sinistra e l'angolo in basso a sinistra sono angoli retti (2), l'angolo in alto a destra è un angolo ottuso (1) e l'angolo in basso a destra è un angolo acuto (1). | Regola di valutazione: 1 punto per spazio.","fill","Contare gli angoli interni per tipo in un poligono",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"A quale delle seguenti ore esatte la lancetta delle ore e la lancetta dei minuti di un orologio formano un angolo acuto?","Le 2 in punto",["Le 3 in punto","Le 5 in punto","Le 6 in punto"],"Alle 2 in punto, le lancette distano 2 divisioni grandi (60°, angolo acuto); alle 3 in punto formano un angolo retto di 90°; alle 5 in punto formano un angolo ottuso di 150°; alle 6 in punto formano un angolo piatto di 180°. | Regola di valutazione: assegnare il punteggio pieno scegliendo Le 2 in punto.","mc","Angoli acuti, retti e ottusi formati dalle lancette dell'orologio",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Una piramide pentagonale ha ______ facce in totale. La sua base è un ______ e tutte le sue facce laterali sono ______.","6, pentagono, triangoli",[],"Una piramide con base di n lati ha n + 1 facce (1 base poligonale di n lati + n facce laterali triangolari), quindi una piramide pentagonale ha 6 facce. | Regola di valutazione: 1 punto per spazio.","fill","Numero di facce e forma della base di una piramide",null],[1,"Un prisma esagonale ha ______ facce in totale. Entrambe le sue basi sono ______ e le sue facce laterali sono ______.","8, esagoni, rettangoli (o quadrilateri)",[],"Un prisma con base di n lati ha n + 2 facce (2 basi poligonali di n lati + n facce laterali rettangolari), quindi un prisma esagonale ha 8 facce. | Regola di valutazione: 1 punto per spazio.","fill","Numero di facce e proprietà delle basi/facce laterali di un prisma",null],[2,"Durante una lezione di arte e immagine, ci sono 1 cartoncino esagonale e 6 cartoncini triangolari. Unendoli insieme esattamente, quale solido 3D si forma? Una ______.","piramide esagonale",[],"1 esagono come base e 6 triangoli come facce laterali formano una piramide esagonale. | Regola di valutazione: bisogna scrivere chiaramente 'piramide esagonale' (scrivere solo 'piramide' non dà il punteggio pieno).","fill","Identificare un solido 3D dalle sue facce 2D",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Quale dei seguenti solidi 3D ha 'solo una superficie curva e nessuna faccia piana', e può rotolare in qualsiasi direzione?","Sfera",["Cilindro","Cono","Prisma triangolare"],"Un cilindro ha 2 facce piane e 1 superficie curva; un cono ha 1 faccia piana e 1 superficie curva; solo una sfera ha soltanto una superficie curva. | Regola di valutazione: assegnare il punteggio pieno scegliendo Sfera.","mc","Superfici curve e proprietà di rotolamento dei solidi 3D",null],[1,"Osserva le figure e classificale (tutte devono essere corrette per ottenere il punteggio):\n(a) Quadrilateri: ______; (b) Pentagoni: ______; (c) Esagoni: ______.","(a) B, E; (b) C; (c) D",[],"Sia il quadrato sia il rettangolo hanno 4 lati dritti, quindi entrambi sono quadrilateri (secondo la definizione inclusiva). | Regola di valutazione: omettere il quadrato B in (a) vale 0 punti.","fill","Definizione inclusiva d'insieme: un quadrato è un quadrilatero",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu è in piedi rivolta verso ovest. La sua schiena è rivolta verso ______.","est",[],"Est è opposto a ovest, e sud è opposto a nord; quando è rivolta verso ovest, la sua schiena è rivolta verso est. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta.","fill","Punti cardinali opposti",null],[2,"Long Hin è rivolto verso est. Dopo aver girato di un angolo retto alla sua destra, sarà rivolto verso ______.","sud",[],"L'ordine in senso orario è nord → est → sud → ovest. Essendo rivolto verso est e girando a destra (in senso orario) di 90°, si ritroverà rivolto verso sud. | Regola di valutazione: assegnare il punteggio pieno per la risposta corretta; spesso gli alunni confondono girare a sinistra con girare a destra.","fill","Punto cardinale dopo un quarto di giro a sinistra/destra",null],[2,"Osserva la mappa del quartiere (il nord è in alto):\n[Prima riga: Biblioteca, Parco, Piscina | Riga centrale: Ufficio postale, Piazza Centrale, Scuola | Riga inferiore: Panificio, Stazione MTR, Supermercato]\n(a) La Scuola si trova a ______ di Piazza Centrale;\n(b) Piazza Centrale si trova a ______ della Stazione MTR;\n(c) Siu Ching parte dal Panificio, cammina per 1 quadretto verso est e poi per 2 quadretti verso nord. Arriva al ______.","(a) est; (b) nord; (c) Parco",[],"(a) Prendendo Piazza Centrale come riferimento, la Scuola è sulla destra, cioè a est; (b) Prendendo la Stazione MTR come riferimento, Piazza Centrale è sopra di essa, cioè a nord; (c) Dal Panificio, camminando verso est si raggiunge la Stazione MTR, poi camminando per 2 quadretti verso nord si supera Piazza Centrale e si arriva al Parco. | Regola di valutazione: 1 punto per sottodomanda; in (b), un errore comune è invertire il punto di riferimento e rispondere 'sud'.","fill","Trappola dell'inversione del punto di riferimento",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Biblioteca","Parco","Piscina"],["Ufficio postale","Piazza Centrale","Scuola"],["Panificio","Stazione MTR","Supermercato"]]}]],"MATH-P2-17-PICTO":[[1,"Osserva attentamente il pittogramma 'Attività extrascolastiche preferite della classe 2B' (ogni simbolo rappresenta 1 alunno): Badminton 7, Disegno 9, Nuoto 6, Scacchi 4, Ciclismo 5.\n(a) L'attività più popolare è ______, con ______ alunni;\n(b) Gli alunni che preferiscono Disegno rispetto a Scacchi sono ______ in più;\n(c) In totale ci sono ______ alunni nella classe 2B.","(a) Disegno, 9; (b) 5; (c) 31",[],"(a) L'attività più popolare è Disegno (9 alunni); (b) 9 - 4 = 5 alunni; (c) 7 + 9 + 6 + 4 + 5 = 31 alunni. | Regola di valutazione: 1 punto per spazio.","fill","Sommare la frequenza totale senza dimenticare nessuna categoria",{"kind":"pictogram_1to1","title":"Attività extrascolastiche preferite della classe 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Disegno","count":9},{"label":"Nuoto","count":6},{"label":"Scacchi","count":4},{"label":"Ciclismo","count":5}]}],[3,"Osserva il pittogramma del banco della frutta (ogni simbolo rappresenta 1 frutto: Mele 8, Arance 6, Pere 5, Mango 9). Se al pomeriggio vengono vendute altre 4 arance, quale tipo di frutta ha il totale di vendite più alto per l'intera giornata? Quanti frutti di questo tipo sono stati venduti in totale?","Arance, 10",[],"Inizialmente erano state vendute 6 arance; aggiungendone altre 4 al pomeriggio si arriva a 10 arance, superando il mango (9) e diventando il totale più alto. | Regola di valutazione: entrambe le parti devono essere corrette per ottenere il punteggio.","fill","Pittogramma combinato con ragionamento condizionale",{"kind":"pictogram_1to1","title":"Frutta venduta al banco della frutta la mattina","unitPerIcon":1,"items":[{"label":"Mele","count":8},{"label":"Arance","count":6},{"label":"Pere","count":5},{"label":"Mango","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "it") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
