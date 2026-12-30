(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['da', 'u'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'pastelli a cera') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Sinistra</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Destra →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Osserva la griglia del 10 nella figura: quanti pallini ci sono in tutto?',
        n + ' pallini', [(n + 1) + ' pallini', (n - 1) + ' pallini', (n - 10) + ' pallini'],
        'La griglia a sinistra è piena con 10 pallini, quella a destra ne ha ' + (n - 10) + ' , quindi in totale sono ' + n + ' pallini.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Completa la sequenza contando in avanti: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', quale numero va al posto di □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Contando in avanti di 1 in 1: ' + (start + 1) + ' è seguito da ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Completa la sequenza contando all\'indietro: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □, quale numero va al posto di □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Contando all\'indietro di 1 in 1, si ottiene ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Quale dei seguenti numeri è un «numero dispari»?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Un numero è dispari se, raggruppando a due a due, avanza 1 elemento (la cifra delle unità è 1, 3, 5, 7 o 9), quindi ' + odd + ' è dispari.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Quale dei seguenti numeri è un «numero pari»?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Un numero è pari se, raggruppando a due a due, non avanza alcun elemento (la cifra delle unità è 0, 2, 4, 6 o 8), quindi ' + even + ' è pari.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Contando in avanti di 2 in 2: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, quale numero va al posto di □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Aggiungendo 2 ogni volta: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Completa la sequenza di numeri dispari: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, quale numero va al posto di □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'I numeri dispari consecutivi aumentano di 2 ogni volta: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Tra i quattro numeri « ' + a + ', ' + b + ', 9, ' + (a - 2) + ' », qual è il numero PIÙ GRANDE?',
        String(b), [String(a), '9', String(a - 2)],
        'Contando in avanti, più un numero viene dopo e più è grande; ' + b + ' è il più grande.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Quali sono i due numeri subito prima e subito dopo « ' + n + ' »?',
        (n - 1) + ' e ' + (n + 1), [(n - 2) + ' e ' + (n + 2), n + ' e ' + (n + 1), (n - 1) + ' e ' + (n + 2)],
        'Il numero precedente è ' + n + ' − 1 = ' + (n - 1) + ', il numero successivo è ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 decina e ' + u + ' unità insieme quanto fanno?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Da quante «decine» è formato il numero «20»?',
        '2 decine', ['20 decine', '1 decina', '10 decine'],
        '10 + 10 = 20, quindi 20 è formato da 2 decine.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'quattordici', 'quaranta', 'dieci-quattro', 'undici'], ['17', 'diciassette', 'settanta', 'uno-sette', 'undici'], ['19', 'diciannove', 'novanta', 'uno-nove', 'dodici']]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Tra 1 e 10 (compresi 1 e 10), quanti numeri «pari» ci sono in tutto?',
        '5 numeri', ['4 numeri', '6 numeri', '10 numeri'],
        'I numeri pari sono 2, 4, 6, 8, 10: esattamente 5!',
        { mode: 'fill', trap: 'Dimenticato il 10 finale tra i numeri pari nell\'intervallo' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'C\'è un numero maggiore di 15 ma minore di 19, ed è un numero «dispari». Qual è questo numero?',
        '17', ['16', '18', '15'],
        'Tra 15 e 19 ci sono 16, 17 e 18; tra questi solo 17 è dispari!',
        { mode: 'fill', trap: 'Selezione con più condizioni: parità e intervallo' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 bambini sono in fila per comprare il gelato e Leonardo è al «5° posto». Quanti bambini ci sono DAVANTI a Leonardo?',
        '4 bambini', ['5 bambini', '3 bambini', '8 bambini'],
        'Essere al 5° posto significa che davanti ci sono 5 - 1 = 4 bambini (1°, 2°, 3°, 4°)!',
        { mode: 'fill', trap: 'Al posto N ci sono N - 1 persone davanti' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' bambini sono in fila; contando dal davanti, Sofia è al ' + pos + ' ° posto. Quanti bambini ci sono DIETRO a Sofia?',
        behind + ' bambini', [(behind + 1) + ' bambini', (pos - 1) + ' bambini', pos + ' bambini'],
        'Togli Sofia e i ' + pos + ' bambini davanti a lei: ' + tot + ' − ' + pos + ' = ' + behind + ' bambini!',
        { mode: 'fill', trap: 'Persone dietro nella fila = totale meno posizione' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Conta di 2 in 2 ALL\'INDIETRO: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □, quale numero va al posto di □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Contando all\'indietro si toglie 2 ogni volta: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (attenzione a non aggiungere 2 come contando in avanti!).',
        { mode: 'fill', trap: 'Confuso il conteggio a salti all\'indietro con quello in avanti' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Ordina «13, 9, 20, 16» DAL PIÙ GRANDE AL PIÙ PICCOLO (serve tutto corretto per il punteggio):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Dal più grande al più piccolo: 20 > 16 > 13 > 9 (attenzione: la domanda chiede dal più grande al più piccolo!).',
        { mode: 'mc', trap: 'Non osservato l\'ordine decrescente (dal più grande al più piccolo)' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Sfida) Dei bambini sono in fila per ricevere un premio. Davanti a Lorenzo ci sono ' + front + ' compagni e dietro ce ne sono ' + back + ' . Quanti compagni ci sono IN TUTTO in questa fila? (Non dimenticare di contare anche Lorenzo!)',
        tot + ' bambini', [(front + back) + ' bambini', (front + back - 1) + ' bambini', (tot + 1) + ' bambini'],
        front + ' + ' + back + ' + 1 (Lorenzo stesso) = ' + tot + ' bambini!',
        { mode: 'word', trap: 'Dimenticato di aggiungere il protagonista al totale della fila' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Sfida) I compagni sono in fila orizzontale per una foto. Contando da sinistra, Chiara è al ' + L + ' ° posto; contando da destra, Chiara è al ' + R + ' ° posto. Quanti compagni ci sono in tutto in questa fila? (Attenzione: Chiara è stata contata due volte!)',
        tot + ' bambini', [(L + R) + ' bambini', (L + R + 1) + ' bambini', (tot - 1) + ' bambini'],
        L + ' + ' + R + ' − 1 = ' + tot + ' compagni (Chiara è stata contata due volte, quindi bisogna togliere 1!).',
        { mode: 'word', trap: 'Sommando gli ordinali da sinistra e da destra bisogna togliere 1 per il protagonista contato due volte' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Scomponi 10 in due parti: 10 si può scomporre in ' + a + ' e □. Quanto vale □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' e ' + b + ' formano 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' e ' + b + ' insieme quanto fanno?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' si può scomporre in ' + a + ' e quanto?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' si può scomporre in ' + a + ' e quanto?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', quindi si scompone in ' + a + ' e ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' si può dividere in due numeri uguali: ' + tot + ' = □ + □. Quanto vale □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 e ' + u + ' insieme quanto fanno?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Ci sono ' + tot + ' mele divise in due cesti, uno rosso e uno giallo. Nel cesto rosso ci sono ' + a + ' mele; quante ce ne sono nel cesto giallo?',
        b + ' mele', [(b + 1) + ' mele', (b - 1) + ' mele', (tot + a) + ' mele'],
        tot + ' si scompone in ' + a + ' e ' + b + ', nel cesto giallo ci sono ' + b + ' mele.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Quale delle seguenti coppie di numeri insieme dà esattamente « ' + tot + '"?',
        a + ' e ' + b, [a + ' e ' + (b + 1), (a - 1) + ' e ' + b, (a + 1) + ' e ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Osserva la griglia del 10 nella figura: ci sono già ' + n + ' pallini. Quanti altri bisogna aggiungerne per arrivare esattamente a 10?',
        need + ' pallini', [n + ' pallini', (need + 1) + ' pallini', (need - 1) + ' pallini'],
        'Conta le caselle vuote (oppure calcola 10 - ' + n + ')= ' + need + ' pallini.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' e ' + b + ' insieme quanto fanno?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Dividi 15 caramelle tra fratello maggiore e sorella minore. Il fratello riceve ' + a + ' caramelle; quante ne riceve la sorella?',
        b + ' pallini', [(b + 1) + ' pallini', (b - 1) + ' pallini', (tot + a) + ' pallini'],
        '15 si scompone in ' + a + ' e ' + b + ', la sorella riceve ' + b + ' pallini.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Quale delle seguenti coppie di numeri NON forma 10?',
        '4 e 7', ['3 e 7', '2 e 8', '4 e 6'],
        '4 + 7 = 11 ≠ 10; le altre tre coppie formano tutte 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Scomponi ' + tot + ' in tre parti: ' + a + ', ' + b + ' e □. Quale numero va nella casella □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Prima somma le due parti note: ' + a + ' + ' + b + ' = ' + (a + b) + '; terza parte = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Nella scomposizione in tre numeri dimenticato di sottrarre la seconda parte' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'Dividi 6 caramelle tra due fratelli (ciascuno deve riceverne almeno 1). Quanti modi diversi ci sono?',
        '5 modi (1 e 5, 2 e 4, 3 e 3, 4 e 2, 5 e 1)', ['3 modi', '6 modi', '4 modi'],
        'Il fratello maggiore può prenderne 1, 2, 3, 4 o 5: in tutto 5 modi!',
        { mode: 'mc', trap: 'Tutte le combinazioni ordinate per dividere tra due persone' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Si possono dividere ' + odd + ' biglie in parti uguali tra due persone (senza dividerle a metà) in modo che entrambi abbiano esattamente lo stesso numero?',
        'No, perché ' + odd + ' è un numero dispari: dividendo a metà ne avanza sempre 1',
        ['Sì, ciascuno ne riceve ' + Math.floor(odd / 2) + ' senza resto', 'Sì, perché i numeri maggiori di 10 si possono sempre dividere a metà', 'Sì, ciascuno ne riceve 5'],
        'Solo i numeri pari si possono dividere in due numeri interi uguali; un numero dispari lascia sempre il resto di 1!',
        { mode: 'mc', trap: 'Un numero dispari non si può dividere esattamente in due parti uguali' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Un numero può essere scomposto in ' + a + ' e ' + b + '. Se invece lo scomponiamo in 10 e □, quanto vale □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Questo numero in origine è ' + a + ' + ' + b + ' = ' + tot + ', che si scompone in 10 e ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Prima ricomponi il numero originale e poi scomponilo di nuovo' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Nella scatola ci sono ' + n + ' penne, messe tutte in un sacchetto rosso e in uno blu. Se nel sacchetto rosso ci sono ' + n + ' penne, quante ce ne sono nel sacchetto blu?',
        '0 penne', ['1 penna', n + ' penne', (n - 1) + ' penne'],
        n + ' si può scomporre in ' + n + ' e 0: il sacchetto blu è vuoto (0 penne).',
        { mode: 'fill', trap: 'Scomposizione che include lo 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Dividi 10 caramelle tra Leonardo e Sofia in modo che Leonardo ne abbia «2 in più» di Sofia. Quante caramelle riceve ciascuno?',
        'Leonardo 6 caramelle, Sofia 4 caramelle', ['Leonardo 7 caramelle, Sofia 3 caramelle', 'Leonardo 5 caramelle, Sofia 5 caramelle', 'Leonardo 8 caramelle, Sofia 2 caramelle'],
        '6 + 4 = 10 e 6 - 4 = 2: soddisfa perfettamente la condizione!',
        { mode: 'mc', trap: 'Scomposizione con condizione (somma 10 e differenza 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Sfida) Prendi « ' + pack[0] + '" come somma di tre "numeri interi consecutivi" (che differiscono di 1 l\'uno dall\'altro). Quali sono questi tre numeri?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' differiscono di 1 in sequenza e la loro somma è esattamente uguale a ' + pack[0] + '!',
        { mode: 'mc', trap: 'Scomposizione in tre numeri interi consecutivi' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Domanda di ragionamento) Sapendo che ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', e che ● = ' + b + '. Quanto fa ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Sostituzione e scomposizione di simboli in due passaggi' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Calcola: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Metodo per fare 10: scomponi ' + b + ' in 1 e ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Metodo per fare 10: ' + a + ' + ' + (10 - a) + ' = 10, poi aggiungi ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Calcola: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Metodo di scomposizione del 10: scomponi ' + a + ' in 10 e ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Metodo di scomposizione del 10: 10 - ' + b + ' = ' + (10 - b) + ', poi aggiungi le unità ' + (a - 10) + ' e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Somma le unità: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', aggiungi 10 e ottieni ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Sottrai le unità e mantieni 1 nelle decine: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Prima calcola ' + a + ' + ' + c + ' = 10, poi aggiungi ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Prima calcola ' + a + ' − ' + b + ' = 10, poi calcola 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Usando il metodo per fare 10 per calcolare 8 + ' + b + ' , in quali due numeri devi prima scomporre ' + b + ' per far arrivare 8 a 10?',
        '2 e ' + (b - 2), ['1 e ' + (b - 1), '3 e ' + (b - 3), '8 e ' + b],
        '8 ha bisogno di 2 per fare 10, quindi scomponi ' + b + ' in 2 e ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' aveva ' + a + ' caramelle, poi la mamma gliene dà altre ' + b + ' . Quante caramelle ha adesso in tutto?',
        tot + ' pallini', [(tot - 1) + ' pallini', (tot + 1) + ' pallini', Math.abs(a - b) + ' pallini'],
        a + ' + ' + b + ' = ' + tot + ' pallini.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Sul piatto ci sono ' + a + ' biscotti; il cagnolino ne mangia di nascosto ' + b + ' . Quanti biscotti restano sul piatto?',
        rem + ' biscotti', [(rem + 1) + ' biscotti', (rem - 1) + ' biscotti', (a + b) + ' biscotti'],
        a + ' − ' + b + ' = ' + rem + ' biscotti.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Completa: ' + a + ' + □ = ' + tot + ', quale numero va nella casella □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Trovare l\'addendo mancante con la sottrazione' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', quale numero va nella casella □? (Attenzione a non usare l\'addizione per sbaglio!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Sottraendo = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Errore: usare l\'addizione per trovare il sottraendo mancante' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Ci sono ' + a + ' adesivi, e rispetto a ' + p[1] + ' ne ha "di più": ' + diff + ' adesivi. ' + p[1] + ' quanti adesivi ha?',
        b + ' adesivi', [(a + diff) + ' adesivi', (b + 1) + ' adesivi', (b - 1) + ' adesivi'],
        p[0] + ' ne ha di più, quindi ' + p[1] + ' ne ha di meno: ' + a + ' − ' + diff + ' = ' + b + ' adesivi (non sommare solo perché leggi "di più"!).',
        { mode: 'fill', trap: 'Confronto inverso: sottrai anche se leggi "di più"' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Ci sono ' + a + ' matite colorate, e rispetto a ' + p[1] + ' ne ha "di meno": ' + diff + ' matite. ' + p[1] + ' quante matite colorate ha?',
        b + ' penne', [Math.abs(a - diff) + ' penne', (b - 1) + ' penne', (b + 1) + ' penne'],
        p[0] + ' ne ha di meno, quindi ' + p[1] + ' ne ha di più: ' + a + ' + ' + diff + ' = ' + b + ' matite (non sottrarre solo perché leggi "di meno"!).',
        { mode: 'fill', trap: 'Confronto inverso: somma anche se leggi "di meno"' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Sul tavolo ci sono ' + a + ' mele, ' + b + ' arance e ' + c + ' macchinine giocattolo. Quanti [frutti] ci sono in tutto sul tavolo?',
        tot + ' mele', [(tot + c) + ' mele', (a + c) + ' mele', (b + c) + ' mele'],
        'Le macchinine giocattolo non sono frutti! I frutti in tutto sono ' + a + ' + ' + b + ' = ' + tot + ' mele.',
        { mode: 'fill', trap: 'Distrazione con informazioni superflue' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Rendi uguali i due lati: ' + a + ' + ' + b + ' = ' + c + ' + □. Quale numero va nella casella □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Lato sinistro = ' + sum + ', lato destro ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (non mettere direttamente la somma ' + sum + ' nella casella □!).',
        { mode: 'fill', trap: 'Errore nell\'uguaglianza: mettere la somma del lato sinistro a destra' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Problema) Sullo scuolabus c\'erano ' + start + ' alunni; alla fermata ne scendono ' + off + ' e ne salgono ' + on + ' . Quanti alunni ci sono adesso sullo scuolabus?',
        ans + ' bambini', [(start - off) + ' bambini', (start + off + on) + ' bambini', (ans + 1) + ' bambini'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' alunni.',
        { mode: 'word', trap: 'Problema in due passaggi: prima sottrazione poi addizione' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Domanda di ragionamento) Leonardo ha mangiato ' + eaten + ' fragole e sul piatto ne restano ' + left + ' . Quante fragole c\'erano [all\'inizio] sul piatto?',
        orig + ' pallini', [Math.abs(eaten - left) + ' pallini', (orig - 1) + ' pallini', (orig + 1) + ' pallini'],
        'Metti insieme quelle mangiate e quelle rimaste: ' + eaten + ' + ' + left + ' = ' + orig + ' fragole (non sottrarre automaticamente vedendo "ha mangiato"!).',
        { mode: 'word', trap: 'Trovare la quantità iniziale procedendo a ritroso (somma con "ha mangiato")' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Sul piatto c\'erano 5 biscotti e sono stati mangiati tutti. Quanti biscotti ci sono adesso sul piatto?',
        '0 biscotti', ['1 biscotto', '5 biscotti', '10 biscotti'],
        'Mangiati tutti significa "niente", che si indica con il numero 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcola: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Qualsiasi numero più 0 rimane uguale al numero di partenza ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Calcola: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calcola: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Sottrarre 0 significa non togliere nulla, quindi il risultato è ancora ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Sottraendo due numeri uguali, il risultato è sempre 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Che cosa rappresenta la tacca "0" all\'estremità sinistra del righello?',
        'Il "punto di partenza" per misurare la lunghezza', ['Questo righello è rotto', 'La lunghezza è 10 centimetri', 'Un punto che non serve allineare'],
        'Oltre a indicare "niente", sul righello lo 0 indica il "punto di partenza" della misurazione.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Tra i quattro numeri "0, 3, 1, 5", qual è il [più piccolo]?',
        '0', ['1', '3', '5'],
        '0 è ancora più piccolo di 1, quindi 0 è il più piccolo.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Calcola: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 più 0 meno 0 fa sempre 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Completa la sequenza in ordine crescente: 0, □, 2, 3, 4. Quale numero va nella casella □?',
        '1', ['0', '5', '10'],
        'Il numero successivo a 0 è 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Nel numero "20", a che cosa serve lo "0" al posto delle unità?',
        'Indica che non ci sono unità sciolte e serve come segnaposto per le unità (se lo togli diventa 2!)',
        ['Non serve a nulla, si può togliere liberamente', 'Indica che ci sono 20 unità', 'Indica che ne manca 1'],
        'Lo 0 alle unità fa da "segnaposto", così il 2 resta alle decine e rappresenta 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'In matematica, il numero "0" è un numero dispari o pari?',
        'Numero pari', ['Numero dispari', 'Sia dispari che pari', 'Un numero maggiore di 1'],
        '0 è divisibile per 2 e dista 2 da 2, 4, 6, quindi 0 è un numero pari!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Una penna costa ' + p + ' euro e Leonardo paga esattamente ' + p + ' euro. Quanto resto deve dare il negoziante?',
        '0 euro', ['1 euro', p + ' €', '10 euro'],
        p + ' − ' + p + ' = 0 euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Completa: ' + a + ' - □ = 0, quale numero va nella casella □?',
        String(a), ['0', '1', String(a - 1)],
        'Sottraendo il numero a se stesso si ottiene 0: ' + a + ' − ' + a + ' = 0 (non scrivere 0 per sbaglio!).',
        { mode: 'fill', trap: 'Errore in a - □ = 0: scrivere 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + a + ', quale numero va nella casella □?',
        '0', [String(a), '1', String(a - 1)],
        'Sottraendo 0 il valore non cambia: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Errore in a - □ = a: scrivere a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'In inverno su una montagna innevata la temperatura segna "0°C": che cosa significa?',
        'La temperatura ha raggiunto zero gradi, il punto di congelamento dell\'acqua (molto freddo)',
        ['Non c\'è alcuna temperatura', 'Fa molto caldo', 'Il termometro è rotto'],
        'Lo 0°C sul termometro è il punto di congelamento (scala di riferimento), non "assenza di temperatura"!',
        { mode: 'mc', trap: 'Lo 0 sul termometro è una tacca di riferimento, non "niente"' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Confronta "9 - 9" e "0 + 1": quale operazione ha il risultato maggiore?',
        '0 + 1 è maggiore', ['9 - 9 è maggiore', 'Sono uguali', 'Entrambe fanno 0'],
        '9 - 9 = 0 e 0 + 1 = 1, quindi 0 + 1 è maggiore.',
        { mode: 'mc', trap: 'Confronto di risultati di operazioni con lo 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Completa: ' + a + ' − ' + b + ' - □ = 0, quale numero va nella casella □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', poi sottrai ' + c + ' per arrivare esattamente a 0!',
        { mode: 'fill', trap: 'Sottrazioni successive fino a 0: facile scrivere 0 per errore' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Contando da «0» a «10» (inclusi 0 e 10), quanti numeri interi si contano in totale?',
        '11 numeri', ['10 numeri', '9 numeri', '12 numeri'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10: c\'è anche lo 0 in più, quindi sono 11 numeri in tutto!',
        { mode: 'fill', trap: 'Contando da 0 a 10, dimenticato di contare lo 0' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Sfida) Usando le carte dei numeri «0» e «6» per formare un numero di due cifre, quale numero si può formare? Perché non si può scrivere «06»?',
        'Si può formare solo 60, perché la cifra delle decine (la prima cifra) non può essere 0',
        ['Si possono formare due numeri di due cifre: 60 e 06', 'Si può formare solo 06', 'Non si può formare nessun numero di due cifre'],
        '«06» con lo 0 davanti è in realtà solo il numero di una cifra 6, non un numero di due cifre, quindi si può formare solo 60!',
        { mode: 'mc', trap: 'Un numero di due cifre non può avere 0 alle decine' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Problema) In una scatola c\'erano ' + a + ' palline rosse e ' + b + ' palline gialle; l\'insegnante di educazione fisica le ha prese tutte per la lezione e ne ha rimesse dentro 0. Quante palline restano alla fine nella scatola? Quante palline ha preso in totale l\'insegnante?',
        'Ne restano 0, ne ha prese ' + tot + ' mele', ['Ne restano ' + tot + ' , ne ha prese 0', 'Ne restano 0, ne ha prese ' + a + ' mele', 'Ne resta 1, ne ha prese ' + (tot - 1) + ' mele'],
        'Totale palline = ' + a + ' + ' + b + ' = ' + tot + ' prese tutte, ne restano 0.',
        { mode: 'mc', trap: 'Doppia domanda: quante ne restano e totale prese' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Osserva le palline sull\'abaco nella figura e scrivi il numero di due cifre rappresentato:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Alle decine ci sono ' + t + ' palline e alle unità ci sono ' + u + ' palline, cioè ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' decine e ' + u + ' unità insieme quanto fanno?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Nel numero di due cifre « ' + num + ' », quali sono la cifra delle decine e la cifra delle unità?',
        'Decine: ' + t + ', unità: ' + u, ['Decine: ' + u + ', unità: ' + t, 'Decine: ' + (t * 10) + ', unità: ' + u, 'Decine: 1, unità: ' + u],
        'A sinistra ci sono le decine (' + t + '), a destra ci sono le unità (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + t + ' »?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' è alle decine e rappresenta ' + t + ' decine, cioè ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Contando di dieci in dieci: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □, quale numero va al posto di □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Aggiungi 10 ogni volta: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Contando di cinque in cinque: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □, quale numero va al posto di □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Aggiungi 5 ogni volta: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Quanto fanno 10 «decine» messe insieme?',
        '100', ['10', '20', '1 000'],
        '10 decine = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Confronta « ' + a + ' » e « ' + b + ' »: quale numero è più grande?',
        String(b), [String(a), 'Sono uguali', 'Non si possono confrontare'],
        'Confronta prima le decine: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', quindi ' + b + ' è più grande (non guardare solo la cifra 9 delle unità!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Qual è il numero subito dopo «99»?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (il più piccolo numero di tre cifre).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Quale dei seguenti numeri è un «numero dispari»?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'I numeri con cifra delle unità 1, 3, 5, 7, 9 sono dispari, quindi ' + odd + ' è dispari.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'quarantasette', 'settantaquattro', 'quattro sette', 'quattrocentosette'], ['80', 'ottanta', 'zero otto', 'otto zero', 'ottocento'], ['93', 'novantatré', 'trentanove', 'nove tre', 'novecentotré']]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » scritto in lettere:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' si legge « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Quali sono rispettivamente «il più grande numero di due cifre» e «il più piccolo numero di due cifre»?',
        '99 e 10', ['100 e 10', '99 e 11', '98 e 10'],
        'Il più piccolo numero di due cifre è 10, il più grande numero di due cifre è 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Quali sono i due numeri subito prima e subito dopo « ' + tens + ' », qual è il numero intero [subito prima]? (Attenzione al cambio di decina!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (non rispondere per errore ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Numero prima di una decina esatta: sottratto 10 per errore' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Con le carte dei numeri « ' + a + ' » e « ' + b + ' » forma numeri di due cifre: di quanto è più grande il «numero di due cifre maggiore» rispetto al «numero di due cifre minore»?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Il maggiore è ' + (b * 10 + a) + ', il minore è ' + (a * 10 + b) + ', la differenza è ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Formare il numero di due cifre maggiore e minore e calcolare la differenza' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Nel numero di due cifre « ' + d + '' + d + ' », il « ' + d + ' » a sinistra quanto vale in più rispetto al « ' + d + ' » a destra?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Il ' + d + ' a sinistra è alle decine e rappresenta ' + (d * 10) + ', il ' + d + ' a destra è alle unità e rappresenta ' + d + ', quindi è maggiore di ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Stessa cifra, valore diverso alle decine e alle unità' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Mettendo tutte le [5 palline] sulle due aste delle decine e delle unità dell\'abaco, qual è il «più piccolo numero di due cifre» che si può rappresentare?',
        '14', ['50', '05', '23'],
        'Un numero di due cifre deve avere almeno 1 pallina alle decine; le restanti 4 vanno alle unità, ottenendo il minimo 14 (05 non è un numero di due cifre!).',
        { mode: 'fill', trap: 'Numero minimo sull\'abaco: lasciare almeno 1 pallina alle decine' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Quale dei seguenti numeri è [il più vicino a 70]?',
        '68', ['62', '75', '80'],
        '68 dista solo 2 da 70 (più vicino di 75 che dista 5 e di 62 che dista 8!).',
        { mode: 'mc', trap: 'Numero più vicino al bersaglio: calcolare la distanza assoluta' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Ordina «58, 85, 50, 80» dal [più piccolo al più grande] (punti solo se tutto è corretto):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Confronta prima le decine poi le unità: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Ordinamento di numeri di due cifre con cifre invertite' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Sfida) Nella «tabella dei numeri da 1 a 100» con 10 numeri per riga, nella casella subito sotto al numero ' + n + ' c\'è ' + (n + 10) + '. Quale numero si trova nella casella «in diagonale in basso a destra» rispetto al numero ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Scendendo di 1 casella si aggiunge 10 (' + (n + 10) + '), poi spostandosi di 1 casella a destra si aggiunge 1, ottenendo ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Tabella del 100: giù +10, destra +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Sfida) In un numero di due cifre «la cifra delle unità supera di 3 la cifra delle decine»: qual è il [più grande] numero di due cifre che soddisfa questa condizione?',
        '69', ['96', '58', '79'],
        'La cifra massima delle unità è 9, quindi le decine = 9 - 3 = 6; il numero più grande è 69 (96 ha le decine maggiori di 3 rispetto alle unità, è il contrario!).',
        { mode: 'mc', trap: 'Unità maggiori di 3 rispetto alle decine: non invertire scrivendo 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Somma unità con unità e decine con decine: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Allinea le unità con le unità e somma: ' + a + ' + ' + b + ' = ' + ans + ' (non sommarlo alle decine!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Somma solo le decine, le unità non cambiano: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Unità: ' + u + ' + ' + b + ' = ' + (u + b) + ' (raggiunge 10, riporto di 1 alle decine), si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Le unità arrivano a 10, riporto di 1 alle decine: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unità: ' + u1 + ' + ' + u2 + ' = 10, scrivi 0 alle unità e riporta 1 alle decine, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Senza calcolare, « ' + a + ' + ' + b + ' » ha lo stesso risultato di quale delle seguenti espressioni?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Proprietà commutativa dell\'addizione: cambiando l\'ordine degli addendi, la somma non cambia.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Prima arrotonda alla decina: ' + a + ' + ' + c + ' = 40, poi aggiungi ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Un libro costa ' + p1 + ' euro, un astuccio costa ' + p2 + ' euro, quanto costano in totale?',
        tot + ' €', [(tot - 10) + ' €', Math.abs(p1 - p2) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'Nella classe 1A ci sono ' + c1 + ' alunni, nella classe 1B ci sono ' + c2 + ' alunni. Quanti alunni ci sono in totale nelle due classi?',
        tot + ' bambini', [(tot - 10) + ' bambini', (tot + 10) + ' bambini', (tot - 1) + ' bambini'],
        c1 + ' + ' + c2 + ' = ' + tot + ' alunni.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Una scatola di biscotti contiene ' + a + ' biscotti; comprando 2 scatole, quanti biscotti si hanno in totale?',
        ans + ' biscotti', [(a + 2) + ' biscotti', (ans - 10) + ' biscotti', (ans + 2) + ' biscotti'],
        a + ' + ' + a + ' = ' + ans + ' biscotti.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Calcola: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Riporti consecutivi alle unità e alle decine, fa esattamente 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Leonardo, calcolando « ' + a + ' + ' + b + ' », ha sbagliato scrivendo « ' + wrong + ' », perché ha sommato ' + b + ' alle decine per sbaglio! Qual è il risultato corretto?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' è una cifra delle unità allineata alle unità, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Numero di una cifra allineato per errore alle decine' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Calcola: ' + a + ' + ' + b + ' = (attenzione ad aggiungere alle decine il riporto di 1 dalle unità!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Unità: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' riporto di 1; decine: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', si ottiene ' + ans + '。',
        { mode: 'fill', trap: 'Dimenticato di aggiungere il riporto di 1 alle decine' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Ci sono ' + a + ' adesivi a stella, rispetto a ' + p[1] + ' ne ha "di meno": ' + diff + ' pallini. ' + p[1] + ' quanti ne ha?',
        b + ' pallini', [(a - diff) + ' pallini', (b - 10) + ' pallini', (b + 10) + ' pallini'],
        p[0] + ' ne ha di meno, quindi ' + p[1] + ' ne ha di più, si usa l\'addizione: ' + a + ' + ' + diff + ' = ' + b + ' pezzi (non sottrarre solo perché vedi «meno»!).',
        { mode: 'fill', trap: 'Confronto inverso: somma anche se leggi "di meno"' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Il fioraio ha venduto ' + out + ' girasoli e ne sono rimasti ' + left + ' . Quanti girasoli aveva 【all\'inizio】 il fioraio?',
        orig + ' girasoli', [Math.abs(left - out) + ' girasoli', (orig - 10) + ' girasoli', (orig + 10) + ' girasoli'],
        'Somma quelli venduti e quelli rimasti: ' + out + ' + ' + left + ' = ' + orig + ' girasoli!',
        { mode: 'fill', trap: 'Errore: sottrarre vedendo «venduto» (per trovare il totale iniziale si usa l\'addizione)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Completa: □ − ' + a + ' = ' + b + ', quale numero va nella casella □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Minuendo = Differenza + Sottraendo = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Per trovare il minuendo bisogna usare l\'addizione' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'La mamma aveva ' + a + ' uova e oggi ne ha comprata «una dozzina». Quante uova ha in tutto ora?',
        tot + ' uova', [(a + 6) + ' uova', (a + 10) + ' uova', (tot - 10) + ' uova'],
        'Una dozzina = 12 uova; ' + a + ' + 12 = ' + tot + ' uova!',
        { mode: 'fill', trap: 'Quantità nascosta (una dozzina = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Problema) Leonardo ha comprato una scatola di pastelli a cera da ' + a + ' euro, un album da disegno da ' + b + ' euro e una gomma da ' + c + ' euro. Quanto deve pagare in tutto?',
        tot + ' €', [(a + b) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' euro.',
        { mode: 'word', trap: 'Addizione di tre numeri a due cifre con più riporti' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Quesito di logica) Nell\'addizione «3★ + ▲7 = 85» (dove ★ e ▲ rappresentano ciascuno una cifra), quali cifre sono ★ e ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Guarda le unità: ★ + 7 finisce con 5, quindi ★ = 8 (8 + 7 = 15, riporto di 1); guarda le decine: 3 + ▲ + 1 = 8 → ▲ = 4 (verifica: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Criptaritmo in colonna: dimenticato il riporto di 1 alle decine' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Sottrai unità da unità e decine da decine: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Allinea e sottrai le unità, le decine restano invariate: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Sottrai solo le decine, le unità restano invariate: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Le unità non bastano, chiedi in prestito 1 decina (= 10 unità): ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Le unità con il prestito di 1 diventano ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', le decine dopo il prestito di 1 diventano ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Calcola: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Con il prestito di 1 decina si fa 10 − ' + b + ' = ' + (10 - b) + ', le decine diminuiscono di 1 e si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Calcola: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Ci sono ' + a + ' palloncini rossi e ' + b + ' palloncini blu. Quanti palloncini rossi ci sono in più rispetto a quelli blu?',
        diff + ' mele', [(a + b) + ' mele', (diff + 10) + ' mele', (diff - 10) + ' mele'],
        a + ' − ' + b + ' = ' + diff + ' mele.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Un libro illustrato costa ' + p + ' euro. Se si paga con 50 euro, quanto resto bisogna ricevere?',
        change + ' €', [(change + 10) + ' €', p + ' €', (change - 1) + ' €'],
        '50 − ' + p + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Dopo il prestito di 1, la sottrazione delle decine dà 0 e non si scrive; la risposta è il numero a una cifra ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Calcola: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', poi sottrai ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Un libro di storie ha in tutto ' + tot + ' pagine; Leonardo ne ha già lette ' + read + ' pagine. Quante pagine gli restano ancora da leggere?',
        rem + ' pagine', [(rem + 10) + ' pagine', (tot + read) + ' pagine', (rem - 1) + ' pagine'],
        tot + ' − ' + read + ' = ' + rem + ' pagine.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Calcola: ' + a + ' − ' + b + ' = (Trappola molto frequente: se le unità non bastano bisogna chiedere il prestito alle decine, non invertire con ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Unità: ' + u1 + ' non basta per sottrarre ' + u2 + ', bisogna chiedere in prestito 1 alle decine: ' + a + ' − ' + b + ' = ' + ans + ' (invertendo si otterrebbe erroneamente ' + wrong + '!)。',
        { mode: 'fill', trap: 'Sottrazione con prestito: errore di invertire grande meno piccolo' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Calcola: 100 − ' + b + ' = (Attenzione: dopo il prestito, le decine diventano 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Con il prestito, 100 diventa 90 + 10; unità: 10 − ' + (b % 10) + ', decine: 9 − ' + Math.floor(b / 10) + ', si ottiene ' + ans + '。',
        { mode: 'fill', trap: '100 meno un numero a due cifre: dimenticato che le decine diventano 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Ci sono ' + a + ' euro, rispetto a ' + p[1] + ' ne ha "di più": ' + diff + ' euro. ' + p[1] + ' quanti euro ha?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' ne ha di più, quindi ' + p[1] + ' ne ha di meno: ' + a + ' − ' + diff + ' = ' + b + ' euro (non sommare solo perché leggi «in più»!).',
        { mode: 'fill', trap: 'Confronto inverso: sottrai anche se leggi "di più"' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Completa: ' + a + ' − □ = ' + b + ', quale numero va nella casella □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Errore: usare l\'addizione con sottraendo sconosciuto' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Quest\'anno la mamma ha ' + mom + ' anni e Sofia ha ' + kid + ' anni. Quanti anni avrà in più la mamma rispetto a Sofia 【tra 5 anni】?',
        diff + ' anni', [(diff + 5) + ' anni', (diff - 5) + ' anni', (diff + 10) + ' anni'],
        'Entrambe crescono di 5 anni: la differenza d\'età non cambia mai! ' + mom + ' − ' + kid + ' = ' + diff + ' anni (non aggiungere 5!).',
        { mode: 'fill', trap: 'La differenza d\'età non cambia con il passare degli anni' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Il papà paga con 50 euro un caffè da ' + p1 + ' euro e un panino da ' + p2 + ' euro. Quanto resto deve ricevere?',
        rem + ' €', [(p1 + p2) + ' €', (50 - p1) + ' €', (rem + 10) + ' €'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' euro.',
        { mode: 'fill', trap: 'Sottrazioni successive di due acquisti per calcolare il resto' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Problema) In cartoleria uno zaino costa ' + p1 + ' euro e una borraccia costa ' + p2 + ' euro. La mamma porta 100 euro per comprare entrambi gli oggetti; quanto resto deve ricevere?',
        rem + ' €', [(p1 + p2) + ' €', (100 - p1) + ' €', (rem + 10) + ' €'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' euro.',
        { mode: 'word', trap: 'Sottrazioni successive da 100 euro per due oggetti' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Quesito di logica) Nella sottrazione «7★ − 28 = ▲5», quali cifre rappresentano ★ e ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Guarda le unità: ★ − 8 dà 5, quindi bisogna chiedere 1 alle decine ottenendo 13 − 8 = 5, perciò ★ = 3; le decine 7 diminuiscono di 1 e diventano 6, 6 − 2 = 4, quindi ▲ = 4 (verifica: 73 − 28 = 45)!',
        { mode: 'mc', trap: 'Criptaritmo di sottrazione: dimenticato di togliere 1 alle decine per il prestito' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Osserva il righello nella figura: quanti centimetri (cm) è lungo questo pastello?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'L\'estremità sinistra è allineata con 0 cm e quella destra con ' + len + ' cm, quindi la lunghezza è ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'pastelli a cera') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Qual è il simbolo dell\'unità di lunghezza «centimetro»?',
        'cm', ['kg', 'mL', 'km'],
        'Il simbolo di centimetro è cm (centimetro).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Quale di questi oggetti ha una lunghezza più vicina a «1 centimetro (1 cm)»?',
        'La larghezza dell\'unghia di un bambino', ['La lunghezza di un autobus', 'La lunghezza della lavagna in classe', 'L\'altezza di una scrivania'],
        'La larghezza di un\'unghia è di circa 1 centimetro: è un ottimo riferimento per capire 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Osserva il righello nella figura: quanti centimetri è lunga questa matita?',
        len + ' centimetri', [(len + 1) + ' centimetri', (len - 1) + ' centimetri', '9 centimetri'],
        'Misurando da 0 cm fino a ' + len + ' cm, cioè ' + len + ' centimetri.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Matita') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'La striscia di carta rossa è lunga ' + a + ' cm e quella gialla è lunga ' + b + ' cm. Unite una dopo l\'altra (senza sovrapporle), quanto sono lunghe in tutto in cm?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Il nastro A è lungo ' + a + ' centimetri e il nastro B è lungo ' + b + ' centimetri. Quanti centimetri è più lungo il nastro A rispetto al nastro B?',
        diff + ' centimetri', [(a + b) + ' centimetri', (diff + 1) + ' centimetri', (diff - 1) + ' centimetri'],
        a + ' − ' + b + ' = ' + diff + ' centimetri.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Un nastro era lungo ' + a + ' cm; dopo averne tagliato ' + cut + ' cm, quanti cm ne restano?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Quando si misura una matita con il righello, con quale punto conviene allineare un\'estremità della matita per leggere subito la misura?',
        'Allineare alla tacca «0» (tenendo il righello dritto e accostato alla matita)',
        ['Allineare alla tacca «1» e leggere direttamente il numero a destra', 'Appoggiare il righello in modo obliquo', 'Allineare al bordo di plastica senza tacche all\'estremità del righello'],
        'Di norma, per misurare bisogna allineare un\'estremità dell\'oggetto alla tacca «0» e tenere il righello ben dritto!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'La penna rossa è lunga 12 cm, quella blu 9 cm e quella verde 15 cm. Qual è la più lunga e qual è la più corta?',
        'La penna verde è la più lunga, quella blu è la più corta', ['La penna verde è la più lunga, quella rossa è la più corta', 'La penna rossa è la più lunga, quella blu è la più corta', 'La penna blu è la più lunga, quella verde è la più corta'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Leonardo misura il banco a «spanne» e ottiene 5 spanne; il papà misura lo stesso banco e ottiene 3 spanne. Perché il risultato è diverso?',
        'Perché la mano di ciascuno ha dimensioni diverse, quindi serve un\'unità di misura convenzionale uguale per tutti (come il centimetro)',
        ['Perché il banco si è ristretto', 'Perché il papà ha contato male', 'Perché Leonardo ha misurato male'],
        'Le unità non convenzionali cambiano da persona a persona, quindi bisogna usare unità convenzionali come il «centimetro (cm)»!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Ogni graffetta è lunga 3 cm; ' + n + ' graffette messe in fila sono lunghe esattamente quanto uno spazzolino da denti. Quanti cm è lungo lo spazzolino?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' volte 3 cm sommati = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Circa quanti centimetri è lunga una comune gomma da cancellare?',
        '4 centimetri', ['40 centimetri', '100 centimetri', '0 centimetri'],
        'Una comune gomma da cancellare è lunga circa da 3 a 5 centimetri.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Osserva la figura: questo righello è rotto a sinistra! La gomma inizia a « ' + start + ' cm» e termina a « ' + end + ' cm». Quanti cm è lunga in realtà la gomma?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Con un righello rotto bisogna fare «punto di arrivo meno punto di partenza»: ' + end + ' − ' + start + ' = ' + len + ' cm (non leggere direttamente il numero finale ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'gomma'), trap: 'Misura con righello rotto: errore nel leggere solo la tacca finale' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Osserva la figura: Lorenzo allinea la tacca «1 cm» del righello all\'estremità sinistra della matita, e l\'estremità destra arriva a « ' + end + ' cm». Quanti cm è lunga in realtà questa matita?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Si parte da 1 cm, non da 0! Lunghezza reale = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Matita'), trap: 'Misura partendo da 1 cm: dimenticato di sottrarre 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Due cordicelle hanno entrambe le estremità allineate tra 0 cm e 8 cm, ma la cordicella A è «tesa dritta» mentre la cordicella B è «ondulata». Quale cordicella è in realtà più lunga?',
        'La cordicella B (ondulata) è più lunga', ['Sono lunghe uguali', 'La cordicella A (tesa dritta) è più lunga', 'Non è possibile stabilirlo'],
        'Se la cordicella B ondulata venisse tesa dritta supererebbe di certo 8 cm, quindi la cordicella B è in realtà più lunga!',
        { mode: 'mc', trap: 'Estremità allineate, ma la corda curva è più lunga' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Per andare da scuola al parco ci sono 3 strade: la strada A è dritta, mentre la strada B e la strada C sono curve. Quale strada ha la distanza più breve?',
        'La strada A (quella dritta)', ['La strada B', 'Percorso C', 'Tutte e tre sono ugualmente corte'],
        'Tra due punti la distanza più breve è la «linea retta»!',
        { mode: 'mc', trap: 'La linea retta è la più breve tra due punti' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'La corda rossa è lunga ' + a + ' cm, ed è «più corta» della corda blu di ' + diff + ' cm. Quanti cm è lunga la corda blu?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'La corda rossa è più corta, quindi quella blu è più lunga: ' + a + ' + ' + diff + ' = ' + b + ' cm (non sottrarre solo perché vedi «più corta»!).',
        { mode: 'fill', trap: 'Confronto inverso: sommare anche se dice «più corta»' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'La matita è più lunga della gomma e il righello è più lungo della matita. Quale di questi tre oggetti di cancelleria è il [più corto]?',
        'gomma', ['Matita', 'righello', 'Hanno la stessa lunghezza'],
        'Righello > matita > gomma, quindi la gomma è la più corta.',
        { mode: 'mc', trap: 'Confronto transitivo tra tre oggetti (chiedere il più corto)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Problema) Una graffetta è misurata da 2 cm a 6 cm, un pastello a cera da 3 cm a 9 cm. Quanti cm è più lungo il pastello della graffetta?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'La graffetta è lunga 6 - 2 = 4 cm; il pastello è lungo 9 - 3 = 6 cm; il pastello è più lungo di 6 - 4 = 2 cm!',
        { mode: 'word', trap: 'Righello rotto: sottrarre gli estremi di ciascun oggetto e poi confrontare' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Sfida) Dopo aver piegato a metà un nastro in due parti uguali, si misura con il righello una lunghezza di ' + half + ' centimetri. Quanti centimetri era lungo il nastro steso all\'inizio?',
        full + ' centimetri', [half + ' centimetri', (half + 2) + ' centimetri', (half - 2) + ' centimetri'],
        'Piegato a metà, ciascuna metà misura ' + half + ' centimetri; aperto, la lunghezza originale è = ' + half + ' + ' + half + ' = ' + full + ' centimetri!',
        { mode: 'word', trap: 'Nastro piegato a metà: raddoppiare per trovare la lunghezza originale' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Con 1 moneta da «1 dollaro» quante monete da «1 decimo» si possono cambiare?',
        '10 numeri', ['2 monete', '5 numeri', '100 monete'],
        '1 dollaro = 10 decimi, quindi si possono cambiare 10 monete da 1 decimo.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Con 1 moneta da «1 dollaro» quante monete da « ' + (is5 ? '5 decimi' : '2 decimi') + ' » si possono cambiare esattamente?',
        is5 ? '2 monete' : '5 numeri', is5 ? ['5 numeri', '10 numeri', '1 moneta'] : ['2 monete', '10 numeri', '4 numeri'],
        is5 ? '5 decimi + 5 decimi = 10 decimi = 1 dollaro (2 monete).' : '5 monete da 2 decimi = 10 decimi = 1 dollaro.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Tra le monete in circolazione a Hong Kong, quale valore ha uno speciale bordo «ondulato (dodecagonale ondulato)»?',
        '2 dollari', ['1 euro', '5 dollari', '10 euro'],
        'La moneta da 2 dollari di Hong Kong (e quella da 2 decimi) ha il bordo ondulato per essere riconosciuta facilmente!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Qual è la moneta «bimetallica» di Hong Kong con anello esterno argentato e centro dorato, nonché quella di valore maggiore?',
        '10 euro', ['5 dollari', '2 dollari', '1 euro'],
        'La moneta da 10 dollari è la moneta bimetallica oro e argento di maggior valore di Hong Kong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Con 1 moneta da «10 dollari» quante monete da « ' + (is5 ? '5 dollari' : '2 dollari') + ' » si possono cambiare esattamente?',
        is5 ? '2 monete' : '5 numeri', is5 ? ['5 numeri', '10 numeri', '4 numeri'] : ['2 monete', '10 numeri', '4 numeri'],
        is5 ? '5 + 5 = 10 dollari, si cambiano 2 monete.' : '5 monete da 2 dollari = 10 dollari, si cambiano 5 monete.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Nel salvadanaio ci sono ' + n5 + ' monete da 5 dollari, ' + n2 + ' da 2 dollari e ' + n1 + ' da 1 dollaro: quanti dollari ci sono in tutto?',
        tot + ' €', [(n5 + n2 + n1) + ' €', (tot + 2) + ' €', (tot - 1) + ' €'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Sul tavolo ci sono 1 moneta da 5 decimi, 1 da 2 decimi e 1 da 1 decimo: quanti decimi ci sono in tutto?',
        totC + ' decimi', ['3 decimi', '10 decimi', '7 decimi'],
        '5 + 2 + 1 = 8 decimi.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Una gomma costa ' + p + ' dollari; Leonardo paga con 1 moneta da 10 dollari. Quanti dollari deve ricevere di resto?',
        change + ' €', [p + ' €', (change + 1) + ' €', (10 + p) + ' €'],
        '10 − ' + p + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Un panino costa ' + p1 + ' dollari e un cartone di latte costa ' + p2 + ' dollari: quanti dollari bisogna pagare in tutto?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot + 1) + ' €', (tot - 1) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Quale tra questi è un valore di moneta che Hong Kong [NON] ha?',
        '3 dollari', ['2 dollari', '5 decimi', '2 decimi'],
        'Le monete di Hong Kong sono da 1 decimo, 2 decimi, 5 decimi, 1 dollaro, 2 dollari, 5 dollari e 10 dollari; non esiste la moneta da 3 dollari.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 moneta da ' + d + ' dollari e 1 moneta da ' + c + ' decimi quanto fanno insieme?',
        d + ' dollari e ' + c + ' decimi', [(d + c) + ' €', (d + c) + ' decimi', c + ' dollari e ' + d + ' decimi'],
        'Dollari e decimi si leggono e scrivono separati, in totale ' + d + ' dollari e ' + c + ' decimi (non sommare direttamente ' + d + ' + ' + c + ' !).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' monete da «5 dollari» quanti dollari fanno in tutto?',
        (n * 5) + ' €', [(n + 5) + ' €', (n * 2) + ' €', (n * 10) + ' €'],
        n + ' volte 5 sommati = ' + (n * 5) + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Leonardo ha «5 monete da 1 decimo», Sofia ha «1 moneta da 1 dollaro». Chi ha più soldi? Quanti decimi in più?',
        'Sofia ha di più, 5 decimi in più', ['Leonardo ha di più, perché ha 5 monete', 'Hanno la stessa cifra', 'Sofia ha di più, 1 decimo in più'],
        'Leonardo ha 5 decimi, Sofia ha 1 dollaro = 10 decimi, quindi Sofia ha 10 - 5 = 5 decimi in più (non contare solo il numero di monete!).',
        { mode: 'mc', trap: 'Confondere la quantità di monete con il valore totale' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '3 monete da «5 decimi» quanti dollari e quanti decimi fanno in tutto?',
        '1 dollaro e 5 decimi', ['15 dollari', '3 dollari e 5 decimi', '8 decimi'],
        '5 decimi + 5 decimi + 5 decimi = 15 decimi = 1 dollaro e 5 decimi!',
        { mode: 'mc', trap: '15 decimi vanno riportati e scritti come 1 dollaro e 5 decimi' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Una caramella costa ' + c + ' decimi; Giulia ha pagato con 1 moneta da «1 dollaro». Quanti decimi deve ricevere di resto?',
        ch + ' decimi', [(c - 1) + ' decimi', '1 dollaro e ' + c + ' decimi', (10 + c) + ' decimi'],
        'Cambia 1 dollaro in 10 decimi: 10 decimi - ' + c + ' decimi = ' + ch + ' decimi!',
        { mode: 'fill', trap: 'Sottrarre decimi da dollari: convertire prima in 10 decimi' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Un quaderno costa ' + p + ' dollari; Lorenzo ha pagato con [2 monete da 5 dollari]. Quanti dollari deve ricevere di resto?',
        ch + ' €', [(p - 5) + ' €', (ch + 5) + ' €', p + ' €'],
        '2 monete da 5 dollari = 10 dollari; resto 10 - ' + p + ' = ' + ch + ' euro.',
        { mode: 'fill', trap: 'Con più monete, calcolare prima il totale pagato' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Per formare esattamente «8 dollari» con le monete di Hong Kong, qual è il numero [minimo] di monete necessario?',
        '3 monete (una da 5 dollari, una da 2 dollari e una da 1 dollaro)', ['4 monete (4 da 2 dollari)', '8 monete (8 da 1 dollaro)', '2 monete (5 dollari e 3 dollari)'],
        'Hong Kong non ha la moneta da 3 dollari, quindi servono almeno 5 dollari + 2 dollari + 1 dollaro = 3 monete!',
        { mode: 'mc', trap: 'Numero minimo di monete (senza moneta da 3 dollari)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Mattia ha 15 dollari e vuole comprare una penna da ' + p1 + ' dollari e una scatola di gomme da ' + p2 + ' dollari. I suoi soldi bastano? Quanti dollari mancano?',
        'Non bastano, mancano ' + need + ' €', ['Bastano, avanzano ' + need + ' €', 'Non bastano, mancano 3 dollari', 'Sono giusti'],
        '9 + 8 = 17 dollari > 15 dollari, mancano 17 - 15 = ' + need + ' euro.',
        { mode: 'mc', trap: 'Sommare due articoli e confrontare con il denaro disponibile' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Sfida) Nel portafoglio ci sono 1 moneta da 5 dollari, 3 da 2 dollari e 4 da 1 dollaro. Per pagare esattamente «7 dollari» senza resto, quale dei seguenti modi [NON è corretto]?',
        '1 da 5 dollari + 2 da 2 dollari',
        ['1 da 5 dollari + 1 da 2 dollari', '3 da 2 dollari + 1 da 1 dollaro', '1 da 5 dollari + 2 da 1 dollaro'],
        '1 da 5 dollari + 2 da 2 dollari = 9 dollari (non 7 dollari!), mentre gli altri tre fanno esattamente 7 dollari!',
        { mode: 'mc', trap: 'Combinazioni di monete per formare una somma esatta' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Problema) Ogni spiedino di polpette di pesce costa ' + p + ' dollari; Sofia ne compra 2 spiedini e paga con 1 moneta da 10 dollari. Quanti dollari deve ricevere di resto?',
        change + ' €', ['6 dollari', '8 dollari', '4 dollari'],
        '2 spiedini costano 4 + 4 = 8 dollari; resto 10 - 8 = ' + change + ' euro.',
        { mode: 'word', trap: 'Comprare due oggetti uguali e poi calcolare il resto' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Osserva l\'orologio in figura: che ore sono adesso?',
        h + ' in punto', [h + ' e mezza', '12 in punto', (h === 11 ? 10 : h + 1) + ' in punto'],
        'La lancetta lunga (dei minuti) indica il 12, la lancetta corta (delle ore) indica il ' + h + ', quindi sono le ' + h + ' in punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Osserva l\'orologio in figura: che ore sono adesso?',
        h + ' e mezza', [h + ' in punto', (h + 1) + ' e mezza', '6 in punto'],
        'La lancetta lunga indica il 6, la lancetta corta è esattamente tra ' + h + ' e ' + (h + 1) + ' , quindi sono le ' + h + ' e mezza!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'In un orologio analogico a lancette, come si chiamano rispettivamente la lancetta più «corta» e quella più «lunga»?',
        'Quella corta è la lancetta delle ore, quella lunga è la lancetta dei minuti', ['Quella corta è la lancetta dei minuti, quella lunga è la lancetta delle ore', 'Entrambe si chiamano lancette delle ore', 'Quella corta è la lancetta dei secondi, quella lunga è la lancetta delle ore'],
        'Regola da ricordare: «Corta e spessa è per le ore, lunga e sottile è per i minuti».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Ogni volta che l\'orologio segna «l\'ora in punto» (ora esatta), quale numero indica sempre la lancetta dei minuti?',
        '12', ['6', '3', '9'],
        'All\'ora in punto la lancetta dei minuti punta sempre verso l\'alto sul 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Ogni volta che l\'orologio segna «e mezza», quale numero indica sempre la lancetta dei minuti?',
        '6', ['12', '3', '9'],
        'Alla mezza la lancetta dei minuti ha percorso metà giro e punta verso il basso sul 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Osserva la figura: la lancetta delle ore e quella dei minuti sono sovrapposte e indicano entrambe il «12». Che ore sono adesso?',
        '12 in punto', ['12 e mezza', '6 in punto', '1 in punto'],
        'La lancetta delle ore e quella dei minuti indicano entrambe il 12: sono le 12 in punto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Osserva la figura: la lancetta dei minuti indica 12 e la lancetta delle ore indica 6, formando una linea verticale. Che ore sono?',
        '6 in punto', ['12 e mezza', '6 e mezza', '12 in punto'],
        'La lancetta dei minuti su 12 indica l\'ora esatta e quella delle ore indica 6, quindi sono le 6 in punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Sono le ' + h + ' in punto. Che ore saranno tra 1 ora?',
        (h + 1) + ' in punto', [h + ' e mezza', (h + 2) + ' in punto', (h - 1) + ' in punto'],
        h + ' + 1 = ' + (h + 1) + ' in punto.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'L\'ora delle storie inizia alle ' + h + ' e mezza e finisce 2 ore dopo. A che ora finisce?',
        (h + 2) + ' e mezza', [(h + 2) + ' in punto', (h + 1) + ' e mezza', (h + 3) + ' e mezza'],
        'Dopo 2 ore, la lancetta dei minuti non cambia e a quella delle ore si aggiunge 2: le ' + (h + 2) + ' e mezza.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'La biblioteca è aperta dalle ' + h1 + ' in punto alle ' + h2 + ' in punto. Per quante ore resta aperta in totale?',
        dur + ' ore', [(dur + 1) + ' ore', (dur - 1) + ' ore', h2 + ' ore'],
        h2 + ' − ' + h1 + ' = ' + dur + ' ore.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Sono le ' + h + ' in punto. Che ore saranno tra «mezz\'ora»?',
        h + ' e mezza', [(h + 1) + ' in punto', (h + 1) + ' e mezza', (h - 1) + ' e mezza'],
        h + ' in punto più mezz\'ora sono le ' + h + ' e mezza.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'La figura mostra l\'orario in cui Leonardo arriva puntuale a scuola la mattina. Che ore sono?',
        '8 in punto', ['8 e mezza', '12 in punto', '9 in punto'],
        'La lancetta dei minuti indica 12 e quella delle ore indica 8: sono le 8 in punto.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Osserva la figura: la lancetta corta è a metà tra « ' + h + ' » e « ' + (h + 1) + ' » e la lancetta lunga indica 6. Che ore sono? (Attenzione a non leggere le ' + (h + 1) + ' e mezza!)',
        h + ' e mezza', [(h + 1) + ' e mezza', h + ' in punto', (h + 1) + ' in punto'],
        'La lancetta delle ore ha appena superato ' + h + ' e non è ancora arrivata a ' + (h + 1) + ', quindi bisogna leggere il numero appena superato: le ' + h + ' e mezza!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Leggere la mezz\'ora con il numero successivo più grande' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Osserva la figura: la lancetta corta è tra «12» e «1», e quella lunga indica 6. Che ore sono? (Trabocchetto molto frequente!)',
        '12 e mezza', ['1 e mezza', '6 in punto', '12 in punto'],
        'La lancetta delle ore ha appena superato 12 e non è ancora arrivata a 1, quindi sono le «12 e mezza» (non leggere 1 e mezza solo perché 1 è più piccolo!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Confondere le 12 e mezza con l\'1 e mezza' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Sono le ' + h + ' e mezza. Che ore saranno tra «mezz\'ora»?',
        (h + 1) + ' in punto', [h + ' in punto', (h + 1) + ' e mezza', (h + 2) + ' in punto'],
        'Mezz\'ora + mezz\'ora = 1 ora; la lancetta dei minuti passa da 6 a 12 diventando l\'ora esatta: le ' + (h + 1) + ' in punto!',
        { mode: 'mc', trap: 'Aggiungere mezz\'ora alla mezz\'ora per passare all\'ora esatta successiva' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Osserva il quadrante in figura: la lancetta lunga indica 6 e quella corta è tra 6 e 7. Che ore sono?',
        '6 e mezza', ['7 e mezza', '6 in punto', '12 e mezza'],
        'La lancetta delle ore ha appena superato 6 e quella dei minuti indica 6: sono le 6 e mezza.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Confusione tra le 6 e mezza e le 6 in punto' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Adesso sono le «1 in punto». Che ore erano 【1 ora fa】?',
        '12 in punto', ['0 in punto', '2 in punto', '11 in punto'],
        'Sul quadrante, la tacca prima dell\'1 è il 12, quindi 1 ora fa erano le 12 in punto!',
        { mode: 'mc', trap: '1 ora prima dell\'1 attraversando il 12 sul quadrante' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' e ' + p[1] + ' partono insieme per il parco alle 2 in punto; ' + p[0] + ' arriva alle 2 e mezza e ' + p[1] + ' arriva alle 3 in punto. Chi cammina più veloce?',
        p[0] + ' è più veloce', [p[1] + ' è più veloce', 'Hanno la stessa velocità', 'Non si possono confrontare'],
        p[0] + ' impiega solo mezz\'ora per arrivare, mentre ' + p[1] + ' impiega 1 ora: chi arriva prima / impiega meno tempo è più veloce!',
        { mode: 'mc', trap: 'Arrivare prima significa avere una velocità maggiore' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Problema) La festa di mezzogiorno inizia alle «11 e mezza» e dura 2 ore. A che ora finirà la festa?',
        '1 e mezza', ['13 in punto', '12 e mezza', '2 e mezza'],
        '11 e mezza → 12 e mezza (dopo 1 ora) → 1 e mezza (dopo 2 ore)!',
        { mode: 'mc', trap: 'Ciclo dell\'orologio oltre le 12' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Quesito di ragionamento) L\'orologio in figura 【è indietro di mezz\'ora】. Qual dovrebbe essere l\'ora esatta adesso?',
        (h + 1) + ' in punto', [h + ' in punto', (h + 1) + ' e mezza', (h - 1) + ' e mezza'],
        'Il quadrante segna le ' + h + ' e mezza; poiché è indietro di mezz\'ora, bisogna spostare avanti l\'ora di mezz\'ora → le ' + (h + 1) + ' in punto!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Orologio indietro: per trovare l\'ora esatta bisogna mandarlo avanti' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P1 = B.P1 || {};

  var DOWS = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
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
      return H.mkQ(1, 'Quanti giorni ci sono in totale in una settimana?',
        '7 giorni', ['5 giorni', '6 giorni', '10 giorni'],
        'Una settimana va da domenica a sabato e ha 7 giorni in totale.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Quanti mesi ci sono in totale in un anno?',
        '12 mesi', ['10 mesi', '7 mesi', '14 mesi'],
        'Un anno va da gennaio a dicembre e ha 12 mesi in totale.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Oggi è ' + DOWS[d] + '; che giorno della settimana è domani?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': il giorno successivo è ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Oggi è ' + DOWS[d] + '; che giorno della settimana era ieri?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': il giorno precedente è ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Tra ' + DOWS[before] + ' e ' + DOWS[after] + ', che giorno c\'è in mezzo?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'L\'ordine è: ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' ° mese: qual è il ' + (askNext ? 'mese successivo' : 'mese precedente') + '?',
        ans + ' ° mese', [w1 + ' ° mese', w2 + ' ° mese', m + ' ° mese'],
        m + ' ° mese ' + (askNext ? ': dopo c\'è il ' : ': prima c\'è il ') + ans + ' ° mese.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' ° mese è un mese lungo. Quanti giorni ha in totale questo mese?',
        '31 giorni', ['30 giorni', '28 giorni', '29 giorni'],
        'Gennaio, marzo, maggio, luglio, agosto, ottobre e dicembre sono mesi lunghi: ogni mese ha 31 giorni.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' ° mese è un mese corto. Quanti giorni ha in totale questo mese?',
        '30 giorni', ['31 giorni', '28 giorni', '29 giorni'],
        'Aprile, giugno, settembre e novembre sono mesi corti: ogni mese ha 30 giorni.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Osserva qui sotto il calendario del ' + m + ' ° mese: ' + m + ' ° mese, giorno 1 — che giorno della settimana è?',
        DOWS[sd], wr,
        'Trova nel calendario la colonna con il numero «1»: in alto trovi ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' ° mese', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Osserva qui sotto il calendario del ' + m + ' ° mese: ' + m + ' ° mese, giorno ' + day + ' — che giorno della settimana è?',
        DOWS[ansDow], wr,
        'Trova la colonna del giorno ' + day + ' : in alto corrisponde a ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' ° mese', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Osserva qui sotto il calendario del ' + m + ' ° mese: qual è la prima data di ' + DOWS[targetDow] + ' in questo mese?',
        firstDay + ' del mese', [(firstDay + 7) + ' del mese', (firstDay + 1) + ' del mese', (firstDay === 1 ? 2 : firstDay - 1) + ' del mese'],
        'Guarda la colonna di ' + DOWS[targetDow] + ': la prima data in alto è il ' + firstDay + ' del mese.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' ° mese', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'La mostra della ricreazione dura 1 settimana e altri ' + extra + ' giorni. Quanti giorni dura in totale?',
        tot + ' giorni', [(extra + 5) + ' giorni', (tot + 1) + ' giorni', (tot - 1) + ' giorni'],
        '1 settimana = 7 giorni, 7 + ' + extra + ' = ' + tot + ' giorni.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Osserva il calendario qui sotto: il ' + m + ' ° mese, giorno ' + d1 + ' del mese è ' + DOWS[dow] + '; il giorno ' + DOWS[dow] + ' successivo cadrà nel ' + m + ' ° mese in che data?',
        d2 + ' del mese', [(d1 + 6) + ' del mese', (d1 + 8) + ' del mese', (d1 + 10) + ' del mese'],
        'Ogni settimana che passa si aggiungono 7 giorni: ' + d1 + ' + 7 = ' + d2 + ' del mese (non aggiungere per sbaglio 6 o 10!).',
        { mode: 'fill', trap: 'Aggiungere per sbaglio 6 o 10 giorni per la settimana successiva', svg: H.SVG1.miniCal(m + ' ° mese', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Ieri】 era ' + DOWS[yest] + ': che giorno della settimana sarà 【domani】?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Ieri era ' + DOWS[yest] + ' → oggi è ' + DOWS[today] + ' → domani sarà ' + DOWS[tom] + ' (non aggiungere solo 1 giorno rispondendo oggi!).',
        { mode: 'mc', trap: 'Da ieri a domani dimenticando di contare oggi' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Domani】 sarà ' + DOWS[tom] + ': che giorno della settimana era 【ieri】?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Domani sarà ' + DOWS[tom] + ' → oggi è ' + DOWS[today] + ' → ieri era ' + DOWS[yest] + ' (bisogna contare 2 giorni indietro!).',
        { mode: 'mc', trap: 'Da domani a ieri contando indietro solo 1 giorno' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Anno bisestile' : 'Anno comune') + ': quanti giorni ha febbraio?',
        (isLeap ? '29 giorni' : '28 giorni'), [(isLeap ? '28 giorni' : '29 giorni'), '30 giorni', '31 giorni'],
        'Febbraio è il mese più corto: negli anni comuni ha 28 giorni e negli anni bisestili ne ha 29 (mai 30 giorni!).',
        { mode: 'mc', trap: 'Credere erroneamente che febbraio abbia 30 giorni o confondere anno comune e anno bisestile' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Da ' + DOWS[sd] + ' (compreso ' + DOWS[sd] + '), andando a nuotare per ' + dur + ' giorni consecutivi, che giorno della settimana è l\'ultimo giorno?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Da ' + DOWS[sd] + ' come 1° giorno, contando uno alla volta per ' + dur + ' giorni, l\'ultimo giorno è ' + DOWS[endDow] + ' (attenzione a non sommare direttamente ' + dur + '!)。',
        { mode: 'mc', trap: 'Non aver contato il primo giorno nei giorni consecutivi' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Qual è il mese successivo a dicembre?',
          'Gennaio', ['13° mese', 'Novembre', 'Febbraio'],
          'Un anno ha solo 12 mesi: dopo dicembre inizia gennaio del nuovo anno (non esiste il 13° mese!).',
          { mode: 'mc', trap: 'Rispondere erroneamente 13° mese dopo dicembre' });
      }
      return H.mkQ(2, 'Qual è il mese precedente a gennaio?',
        'Dicembre', ['0° mese', 'Febbraio', 'Novembre'],
        'Prima di gennaio c\'è dicembre dell\'anno precedente (non esiste lo 0° mese!).',
        { mode: 'mc', trap: 'Rispondere erroneamente 0° mese prima di gennaio' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 numeri' : '4 numeri';
      return H.mkQ(3, m + ' ° mese ha 31 giorni e il giorno 1 è ' + DOWS[sd] + ' (vedi figura sotto). In tutto questo ' + m + ' ° mese, quanti ' + DOWS[target] + '?',
        ans, [askFive ? '4 numeri' : '5 numeri', '3', '6 numeri'],
        'Contando di 7 in 7 dal giorno 1: i giorni 1, 8, 15, 22 e 29 sono tutti ' + DOWS[sd] + ' (5 in tutto), mentre ' + DOWS[(sd + 4) % 7] + ' cadono il 5, 12, 19 e 26 (4 in tutto).',
        { mode: 'mc', trap: 'Calcolo avanzato del calendario sull\'intero mese (un 5° giorno in più nei giorni 29/30/31)', svg: H.SVG1.miniCal(m + ' ° mese', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '«Dopodomani» è ' + DOWS[d] + '. Da «oggi», tra ' + k + ' giorni, che giorno della settimana sarà?',
        DOWS[ans], wr,
        'Dopodomani è ' + DOWS[d] + ' → tornando indietro di 2 giorni, oggi è ' + DOWS[today] + ', poi aggiungendo ' + k + ' giorni è ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Calcolare direttamente da dopodomani senza prima trovare «oggi»' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Che solido geometrico è mostrato nella figura sotto?',
        'Prisma', ['Cilindro', 'Piramide', 'Sfera'],
        'Le basi superiore e inferiore hanno la stessa forma e dimensione, e le facce laterali sono quadrilateri piani: questo è un prisma.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Che solido geometrico è mostrato nella figura sotto?',
        'Cilindro', ['Prisma', 'Cono', 'Sfera'],
        'Le basi superiore e inferiore sono cerchi della stessa dimensione e la parte centrale è una superficie curva: questo è un cilindro.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Che solido geometrico è mostrato nella figura sotto?',
        'Piramide', ['Prisma', 'Cono', 'Cilindro'],
        'Ha un vertice appuntito e tutte le facce sono piane (le facce laterali sono triangoli): questa è una piramide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Che solido geometrico è mostrato nella figura sotto?',
        'Cono', ['Piramide', 'Cilindro', 'Sfera'],
        'Ha un vertice appuntito, una base circolare e una superficie laterale curva: questo è un cono.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Che solido geometrico è mostrato nella figura sotto?',
        'Sfera', ['Cilindro', 'Cono', 'Prisma'],
        'Tutta la superficie è curva e liscia, senza facce piane né vertici appuntiti: questa è una sfera.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Pallone da basket', 'Pallina da ping-pong', 'pallone da calcio', 'Biglia di vetro']);
      return H.mkQ(1, '"' + obj + ' » assomiglia di più a quale solido geometrico?',
        'Sfera', ['Cilindro', 'Cono', 'Prisma'],
        obj + ' è rotondo e liscio, quindi è una sfera.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Lattina di bibita', 'Rotolo di carta igienica', 'Tubo di patatine', 'Pila cilindrica']);
      return H.mkQ(1, '"' + obj + ' » assomiglia di più a quale solido geometrico?',
        'Cilindro', ['Prisma', 'Cono', 'Sfera'],
        obj + ' ha due basi circolari piane alle estremità e una superficie curva nel mezzo, quindi è un cilindro.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Scatola di fazzoletti', 'Scatola da scarpe', 'Cubo di Rubik', 'Mattone a parallelepipedo']);
      return H.mkQ(1, '"' + obj + ' » assomiglia di più a quale solido geometrico?',
        'Prisma', ['Cilindro', 'Piramide', 'Cono'],
        obj + ' ha tutte facce piane e le due basi uguali, quindi è un prisma.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Cono gelato', 'Cappellino a punta di compleanno', 'Cono stradale', 'Cappellino a punta natalizio']);
      return H.mkQ(1, '"' + obj + ' » assomiglia di più a quale solido geometrico?',
        'Cono', ['Piramide', 'Cilindro', 'Sfera'],
        obj + ' ha la base circolare e la punta in alto, quindi è un cono.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Con una leggera spinta su un tavolo piano, quale solido geometrico rotola più facilmente in «qualsiasi direzione»?',
        'Sfera', ['Prisma', 'Piramide', 'Cubo'],
        'La sfera ha tutta la superficie curva e nessuna faccia piana, quindi rotola più facilmente in tutte le direzioni.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisma' : 'Piramide';
      return H.mkQ(1, 'Quale dei seguenti solidi geometrici ha «tutte facce piane», senza alcuna superficie curva?',
        ans, ['Cilindro', 'Cono', 'Sfera'],
        ans + ': tutte le facce sono piane; cilindro, cono e sfera hanno invece superfici curve.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Quante «facce piane» ha un cilindro?',
        '2 monete', ['1 moneta', '0', '3'],
        'Il cilindro ha solo 2 facce circolari piane (sopra e sotto) e 1 superficie curva nel mezzo.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Riguardo al «cilindro» nella figura sotto, quale affermazione è «corretta»?',
        'Appoggiato su una faccia piana si può impilare stabilmente; appoggiato sulla superficie curva può rotolare',
        ['Non può rotolare affatto, si può solo impilare', 'Può solo rotolare e non può mai stare fermo in piedi', 'Ha un vertice appuntito'],
        'Il cilindro ha 2 facce piane e 1 superficie curva: in piedi si può impilare, sdraiato può rotolare!',
        { mode: 'mc', trap: 'Credere che il cilindro possa solo rotolare o solo essere impilato', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Sia la piramide sia il cono hanno un vertice appuntito, ma quale solido «non ha alcuna superficie curva»?',
        'Piramide', ['Cono', 'Nessuno dei due ha superfici curve', 'Entrambi hanno superfici curve'],
        'Le facce laterali e la base della piramide sono tutte piane; la superficie laterale del cono è curva!',
        { mode: 'mc', trap: 'Confondere se la piramide o il cono abbia una superficie curva', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Cono', 'cone', 'Se si tiene un cono gelato (cono) capovolto con la punta verso il basso'],
        ['Cilindro', 'cylinder', 'Se si appoggia una lattina (cilindro) sdraiata sul tavolo'],
        ['Prisma', 'prism', 'Se si mette una scatola di fazzoletti (prisma) dritta in piedi']
      ]);
      var others = ['Prisma', 'Cilindro', 'Cono', 'Sfera'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', ora a quale solido geometrico appartiene?',
        pair[0], others,
        'Cambiare posizione non cambia la forma del solido: rimane sempre ' + pair[0] + '!',
        { mode: 'mc', trap: 'Credere erroneamente che cambiare orientamento cambi il tipo di solido', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Quante «facce piane» ha una sfera?',
        '0', ['1 moneta', '2 monete', '4 numeri'],
        'L\'intera superficie della sfera è curva, senza alcuna faccia piana, quindi il numero di facce piane è 0!',
        { mode: 'mc', trap: 'Scambiare erroneamente l\'unica superficie curva della sfera per 1 faccia piana' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Un bambino vuole costruire una torre alta con le costruzioni: quale di questi solidi è «meno adatto» da mettere alla base per appoggiarci sopra altri pezzi?',
        'Sfera', ['Cubo (prisma)', 'Parallelepipedo (prisma)', 'Cilindro in piedi'],
        'La sfera non ha facce piane: messa alla base rotolerebbe via e non potrebbe sostenere stabilmente le costruzioni sopra!',
        { mode: 'mc', trap: 'Non aver considerato che la superficie di appoggio deve essere piana' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Che cosa hanno in comune il «cilindro» e il «cono»?',
        'Entrambi hanno una base circolare e una superficie curva',
        ['Entrambi hanno un vertice appuntito', 'Entrambi hanno 2 facce piane', 'Entrambi sono formati solo da facce piane'],
        'Sia il cilindro sia il cono hanno una superficie curva e una base circolare piana (il cilindro ha 2 basi circolari senza punta, il cono ha 1 base circolare e 1 punta).',
        { mode: 'mc', trap: 'Confondere le caratteristiche comuni di cilindro e cono' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' ha usato ' + nPrism + ' prismi, ' + nPyr + ' piramidi, ' + nCyl + ' cilindri, ' + nCone + ' coni e ' + nSph + ' sfere per costruire un castello. Quanti solidi «con superficie curva» ci sono in totale?',
        curved + ' mele', [tot + ' mele', (nCyl + nSph) + ' mele', (nPrism + nPyr) + ' mele'],
        'I solidi con superficie curva sono cilindri, coni e sfere: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' in totale (prismi e piramidi hanno solo facce piane, non si contano!).',
        { mode: 'fill', trap: 'Classificazione avanzata: dimenticare il cono o contare erroneamente prismi e piramidi' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Ha 1 vertice appuntito, la base è un cerchio piano e la parte laterale è curva', ans: 'Cono', wr: ['Piramide', 'Cilindro', 'Sfera'] },
        { clue: 'Non ha vertici appuntiti, ha 2 facce circolari piane uguali e sdraiato rotola', ans: 'Cilindro', wr: ['Cono', 'Prisma', 'Sfera'] },
        { clue: 'Ha 1 vertice appuntito e al tatto ha solo facce piane, senza alcuna superficie curva', ans: 'Piramide', wr: ['Cono', 'Prisma', 'Cilindro'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Nella scatola misteriosa c\'è un solido. Leonardo infila la mano per toccarlo e dice: « ' + r.clue + '.» Che solido è?',
        r.ans, r.wr,
        'Secondo l\'indizio « ' + r.clue + ' », si può dedurre che è sicuramente: ' + r.ans + '!',
        { mode: 'mc', trap: 'Deduzione avanzata combinando più caratteristiche' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Che figura piana è quella nella figura sotto?',
        'Triangolo', ['Quadrilatero', 'Pentagono', 'Cerchio'],
        'La figura è delimitata da 3 lati dritti e ha 3 angoli: è un triangolo.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Che figura piana è quella nella figura sotto?',
        'Quadrilatero', ['Triangolo', 'Pentagono', 'Esagono'],
        'La figura è delimitata da 4 lati dritti: è un quadrilatero.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Conta il numero di lati dritti: che figura piana è questa sotto?',
        'Pentagono', ['Quadrilatero', 'Esagono', 'Triangolo'],
        'Si contano 5 lati dritti, quindi è un pentagono.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Conta il numero di lati dritti: che figura piana è questa sotto?',
        'Esagono', ['Pentagono', 'Quadrilatero', 'Triangolo'],
        'Si contano 6 lati dritti, quindi è un esagono.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Che figura piana è quella nella figura sotto?',
        'Cerchio', ['Sfera', 'Triangolo', 'Quadrilatero'],
        'Questo è un cerchio piano (attenzione: la sfera è un solido, la figura piana si chiama cerchio).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Triangolo', 3], ['Quadrilatero', 4], ['Pentagono', 5], ['Esagono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' lati'; });
      return H.mkQ(1, 'Quanti lati dritti ha un ' + p[0] + '?',
        p[1] + ' lati', wr,
        p[0] + ' è formato da ' + p[1] + ' lati dritti.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Triangolo', 3], ['Quadrilatero', 4], ['Pentagono', 5], ['Esagono', 6]]);
      var wr = ['Triangolo', 'Quadrilatero', 'Pentagono', 'Esagono'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Una figura piana chiusa è delimitata esattamente da ' + p[1] + ' lati dritti: che figura è?',
        p[0], wr,
        'è formato da ' + p[1] + ' lati dritti formano una figura chiusa chiamata ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Quanti «lati dritti» ha un cerchio?',
        '0 lati', ['1 lato', '2 lati', '4 lati'],
        'Il cerchio è delimitato da 1 sola linea curva chiusa e non ha lati dritti (0 lati).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['la superficie di una tessera Octopus', 'Quadrilatero', ['Triangolo', 'Cerchio', 'Pentagono']],
        ['la superficie di una moneta da 1 dollaro', 'Cerchio', ['Quadrilatero', 'Triangolo', 'Esagono']],
        ['la superficie di una squadra da disegno', 'Triangolo', ['Quadrilatero', 'Cerchio', 'Pentagono']],
        ['ogni cella di un alveare', 'Esagono', ['Quadrilatero', 'Triangolo', 'Cerchio']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' » che forma ha?',
        it[1], it[2],
        it[0] + ' ha la forma di ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Triangolo', 4: 'Quadrilatero', 5: 'Pentagono', 6: 'Esagono' };
      var wr = ['Triangolo', 'Quadrilatero', 'Pentagono', 'Esagono'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Usando ' + n + ' cannucce dritte unite alle estremità per formare una figura chiusa, quale figura si ottiene?',
        map[n], wr,
        n + ' cannucce dritte corrispondono a ' + n + ' lati dritti, con cui si può formare ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Triangolo', 3], ['Pentagono', 5], ['Esagono', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' uova'; });
      return H.mkQ(1, 'Su un geopiano, formando con un elastico un ' + p[0] + ', quanti angoli ha in tutto?',
        p[1] + ' uova', wr,
        p[0] + ' Ci sono ' + p[1] + ' lati e ' + p[1] + ' angoli.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Pentagono', 'Esagono', 'Triangolo', 'Cerchio']);
      return H.mkQ(1, 'Quale delle seguenti è una 【figura piana】 (non un solido)?',
        ans, ['Sfera', 'Cilindro', 'Piramide'],
        ans + ' è una figura piana; la sfera, il cilindro e la piramide sono tutti solidi geometrici.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cilindro', 'cylinder', 'Cerchio', ['Triangolo', 'Quadrilatero', 'Pentagono']],
        ['Cono', 'cone', 'Cerchio', ['Triangolo', 'Quadrilatero', 'Esagono']],
        ['Parallelepipedo (prisma quadrangolare)', 'prism', 'Quadrilatero', ['Cerchio', 'Triangolo', 'Pentagono']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Intingendo la base piana di « ' + c[0] + ' » nell\'inchiostro e stampandola su un foglio bianco, quale figura piana si ottiene?',
        c[2], c[3],
        c[0] + ' ha la base a forma di ' + c[2] + ', quindi la figura stampata è ' + c[2] + '!',
        { mode: 'mc', trap: 'Confondere il nome del solido con la forma piana della base', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Se si ruota un quadrato mettendolo in obliquo (con una punta rivolta verso l\'alto), è ancora un quadrilatero?',
        'Sì, è ancora un quadrato (e anche un quadrilatero)',
        ['No, è diventato un triangolo', 'No, è diventato un pentagono', 'No, è diventato un cerchio'],
        'Ruotare una figura non cambia né il numero di lati né la forma: rimane un quadrato / quadrilatero!',
        { mode: 'mc', trap: 'Credere erroneamente che un quadrato inclinato non sia più un quadrato / quadrilatero' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Giulia ha disegnato 4 linee rette, ma due di esse non si toccano (lasciando un\'apertura). Questa figura è un quadrilatero?',
        'No, perché non è chiusa',
        ['Sì, perché ha 4 linee rette', 'Sì, perché ha lati dritti', 'Sì, è un pentagono'],
        'Un poligono deve essere formato da linee rette 【unite alle estremità e completamente chiuse】; se c\'è un\'apertura non è un quadrilatero!',
        { mode: 'mc', trap: 'Trascurare la condizione che un poligono debba essere chiuso' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Una fetta di pizza è delimitata da «2 linee rette e 1 linea curva» (settore circolare). È un triangolo?',
        'No, perché un triangolo deve essere formato tutto da linee rette',
        ['Sì, perché ha esattamente 3 lati', 'Sì, è un quadrilatero', 'Sì, perché ha una punta'],
        'I 3 lati di un triangolo 【devono essere tutti linee rette】: basta avere una curva perché non sia un triangolo!',
        { mode: 'mc', trap: 'Trascurare che tutti i lati di un poligono debbano essere linee rette' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Mettendo vicini e ben accostati 2 quadrati della stessa dimensione, quale figura forma il contorno esterno?',
        'Rettangolo (quadrilatero)', ['Ottagono', 'Esagono', 'Triangolo'],
        'Unendo due quadrati, il contorno esterno ha ancora solo 4 lati dritti: è un rettangolo (quadrilatero), di certo non un ottagono!',
        { mode: 'mc', trap: 'Sommare erroneamente il numero di lati rispondendo ottagono' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Secondo la classificazione della matematica della scuola primaria di Hong Kong, quale delle seguenti affermazioni è 【corretta】?',
        'Sia il quadrato sia il rettangolo appartengono ai quadrilateri',
        ['Solo il rettangolo appartiene ai quadrilateri, il quadrato no', 'Solo il quadrato appartiene ai quadrilateri, il rettangolo no', 'Quadrato, rettangolo e cerchio appartengono tutti ai quadrilateri'],
        'Qualsiasi figura piana chiusa delimitata da 4 linee rette è un quadrilatero, quindi sia il quadrato sia il rettangolo sono quadrilateri!',
        { mode: 'mc', trap: 'Dimenticare che sia il quadrato sia il rettangolo sono quadrilateri' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Un foglio rettangolare per lavoretti ha 4 angoli. Se si 【taglia via 1 piccolo angolo】 lungo una linea retta, che figura diventa il foglio grande rimasto?',
        'Pentagono', ['Triangolo', 'Quadrilatero', 'Esagono'],
        'Tagliando via 1 piccolo angolo si crea 1 nuovo lato obliquo: dai 4 lati iniziali si passa a 5 lati, quindi è un pentagono!',
        { mode: 'mc', trap: 'Immaginazione spaziale avanzata: credere erroneamente che togliendo 1 angolo restino 3 angoli e diventi un triangolo' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Disegnando 2 quadratini uguali affiancati e uniti a formare una figura a due caselle "日" (1 a sinistra e 1 a destra), quanti quadrilateri si possono contare 【in totale】 nella figura?',
          '3', ['2 monete', '4 numeri', '1 moneta'],
          '1 quadratino a sinistra + 1 quadratino a destra + 1 rettangolo grande formato dall\'unione = in totale 3 quadrilateri!',
          { mode: 'fill', trap: 'Conteggio combinatorio avanzato: dimenticare di contare il quadrilatero grande esterno' });
      }
      return H.mkQ(3, 'In un triangolo grande si traccia una linea retta dal vertice fino alla base, dividendolo in 2 triangolini (sinistro e destro). Quanti triangoli si possono contare 【in totale】 nella figura?',
        '3', ['2 monete', '4 numeri', '1 moneta'],
        '1 triangolino a sinistra + 1 triangolino a destra + 1 triangolo grande intero = in totale 3 triangoli!',
        { mode: 'fill', trap: 'Conteggio combinatorio avanzato: dimenticare di contare il triangolo grande esterno' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Che tipo di linea è disegnata nella figura qui sotto?',
        'Linea retta', ['Linea curva', 'Cerchio', 'Piramide'],
        'Questa linea è dritta e non si piega: è una linea retta.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Che tipo di linea è disegnata nella figura qui sotto?',
        'Linea curva', ['Linea retta', 'Quadrato', 'Triangolo'],
        'Questa linea è curva e ondulata: è una linea curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Osserva il contorno del semicerchio qui sotto: da quali linee è formato?',
        'Sia linee rette sia linee curve', ['Solo linee rette', 'Solo linee curve', 'Nessuna linea'],
        'La parte inferiore del semicerchio è una linea retta, mentre l\'arco superiore è una linea curva: quindi ha sia una linea retta sia una linea curva.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Per disegnare una linea retta ben dritta sul quaderno, quale dei seguenti strumenti di cancelleria conviene usare?',
        'Righello', ['Moneta rotonda', 'Gomma', 'Temperamatite'],
        'Con il bordo dritto del righello si può tracciare una linea retta ben dritta.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Il bordo dritto di un libro', 'Il bordo dritto della lavagna', 'Un laccio da scarpe teso', 'Il bordo dello stipite della porta']);
      return H.mkQ(1, 'Quale dei seguenti esempi quotidiani assomiglia di più a una 【linea retta】?',
        straightObj, ['L\'arcobaleno nel cielo', 'Un hula hoop rotondo', 'Il contorno curvo di una banana'],
        straightObj + ' è dritto e non curvo, quindi è un esempio di linea retta.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['L\'arcobaleno nel cielo', 'Un hula hoop rotondo', 'Un nastro ondulato', 'Il bordo di una banana']);
      return H.mkQ(1, 'Quale dei seguenti esempi quotidiani assomiglia di più a una 【linea curva】?',
        curveObj, ['Il bordo di un righello', 'Il bordo del libro di matematica', 'Un elastico teso'],
        curveObj + ' è curvo, quindi appartiene alle linee curve.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Da quali linee è formato il contorno di un «cerchio»?',
        'Solo linee curve', ['Solo linee rette', 'Sia linee rette sia linee curve', 'Solo 4 linee rette'],
        'Il cerchio è delimitato da 1 linea curva liscia e non ha linee rette.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Triangolo', 'Quadrato', 'Rettangolo', 'Pentagono']);
      return H.mkQ(1, '"' + shape + ' » da quali linee è formato?',
        'Solo linee rette', ['Solo linee curve', 'Sia linee rette sia linee curve', 'Nessuna linea retta'],
        shape + ' ha tutti i lati formati da linee rette.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'La lettera maiuscola stampata standard « ' + ch + ' » da quali linee è formata?',
        'Solo linee rette', ['Solo linee curve', 'Sia linee rette sia linee curve', 'Solo cerchi'],
        'La lettera ' + ch + ' è composta interamente da linee rette.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'La lettera maiuscola stampata standard « ' + ch + ' » da quali linee è formata?',
        'Solo linee curve', ['Solo linee rette', 'Sia linee rette sia linee curve', 'Solo 2 linee rette'],
        'La lettera ' + ch + ' è tutta curva, ha solo linee curve.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'La cifra standard « ' + num + ' » da quali linee è formata?',
        isCur ? 'Solo linee curve' : 'Solo linee rette',
        [isCur ? 'Solo linee rette' : 'Solo linee curve', 'Sia linee rette sia linee curve', 'Non ha nessuna linea'],
        'La cifra ' + num + (isCur ? ' è formata solo da linee curve.' : ' è formata solo da linee rette.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Per andare da casa a scuola ci sono due strade: la strada A è una 【linea retta】, la strada B è una 【linea curva】 sinuosa. Quale strada è più corta?',
        'Strada A (la linea retta è più corta)', ['Strada B (la linea curva è più corta)', 'Le due strade hanno la stessa lunghezza', 'Non si possono confrontare'],
        'Tra due punti, la distanza lungo la linea retta è la più corta!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'La linea nella figura qui sotto è inclinata in obliquo (non è né orizzontale né verticale). A che tipo di linea appartiene?',
        'Linea retta', ['Linea curva', 'Metà linea retta e metà linea curva', 'Arco di cerchio'],
        'Purché la linea sia dritta e non si pieghi, che sia orizzontale, verticale o inclinata, è sempre una 【linea retta】!',
        { mode: 'mc', trap: 'Credere erroneamente che una linea obliqua non sia una linea retta', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'La lettera maiuscola stampata standard « ' + ch + ' » da quali linee è formata?',
        'Sia linee rette sia linee curve', ['Solo linee curve', 'Solo linee rette', 'Solo 1 linea retta'],
        'La lettera ' + ch + ' ha una linea retta a sinistra e una linea curva a destra: le ha entrambe!',
        { mode: 'mc', trap: 'Trascurare la parte rettilinea rispondendo erroneamente solo linea curva' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Sofia ha usato un righello per disegnare una linea spezzata a forma di «Z» come un fulmine. Questa figura contiene linee curve?',
        'No, sono tutte linee rette', ['Sì, perché ha degli angoli dove gira', 'Sono tutte linee curve', 'Ha 2 linee curve e 1 linea retta'],
        'Una linea spezzata con spigoli appuntiti è formata da più linee rette collegate tra loro: 【non ha alcuna linea curva】!',
        { mode: 'mc', trap: 'Scambiare erroneamente una linea spezzata con angoli per una linea curva' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Un filo di lana ondulato è appoggiato sul tavolo (linea curva). Tirando con forza le due estremità del filo per tenderlo, che linea è diventata ora?',
        'Linea retta', ['È ancora una linea curva', 'Cerchio', 'Sia linee rette sia linee curve'],
        'Tendendo un filo morbido fino a renderlo ben dritto, passa da linea curva a linea retta!',
        { mode: 'mc', trap: 'Non notare che la natura della linea cambia dopo aver teso l\'oggetto' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Osserva il semicerchio qui sotto: quante linee rette e quante linee curve ha in totale il suo contorno?',
        '1 linea retta e 1 linea curva', ['0 linee rette e 1 linea curva', '2 linee rette e 1 linea curva', '1 linea retta e 2 linee curve'],
        'La base del semicerchio è 1 linea retta, l\'arco superiore è 1 linea curva!',
        { mode: 'mc', trap: 'Dimenticata di contare 1 linea retta alla base del semicerchio', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'La pista di atletica della scuola ha due rettilinei lunghi e due curve alle estremità. Da quali linee è composto il contorno della pista?',
        '2 linee rette e 2 linee curve', ['Solo 1 linea curva', '4 linee rette', '1 linea retta e 1 linea curva'],
        'I due lati della pista sono 2 linee rette e le due estremità sono 2 linee curve: insieme formano sia linee rette sia linee curve!',
        { mode: 'mc', trap: 'Confusa l\'intera pista con un cerchio formato solo da una linea curva' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['da', '工', '王', '土']);
      return H.mkQ(3, 'Quale dei seguenti caratteri cinesi stampati è formato [solo da linee rette], senza alcun tratto curvo?',
        '"' + straightChar + '"', ['«九»', '«心»', '«乙»'],
        '"' + straightChar + ' » è formato solo da tratti dritti orizzontali e verticali; invece «九, 心, 乙» hanno tutti tratti curvi!',
        { mode: 'mc', trap: 'Osservazione geometrica avanzata sui caratteri' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Il [contorno] di una finestra è formato da «1 rettangolo sotto» e «1 semicerchio sopra» uniti ad arco senza alcuna linea di separazione al centro. Quante linee rette e quante linee curve ha in tutto il [contorno] dell\'arco?',
        '3 linee rette e 1 linea curva', ['4 linee rette e 1 linea curva', '2 linee rette e 2 linee curve', '3 linee rette e 2 linee curve'],
        'Il contorno dell\'arco ha solo 3 linee rette (sinistra, destra e base; il lato superiore del rettangolo è interno e non fa parte del contorno), più 1 linea curva del semicerchio in alto!',
        { mode: 'mc', trap: 'Contorno composto avanzato: contato erroneamente il lato interno nascosto arrivando a 4 linee rette' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['mela', 'Banana', 'arancia', 'Pera', 'Uva'],
    ['Gattino', 'Cagnolino', 'Coniglietto', 'Orsetto', 'Anatroccolo'],
    ['Matita', 'Gomma', 'Righello', 'Forbici', 'zaino'],
    ['Autobus', 'Taxi', 'Tram', 'Minibus', 'Bicicletta']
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
      return H.mkQ(1, 'Osserva la figura qui sotto: qual è quello [più a sinistra]?',
        items[0], [items[4], items[1], items[2]],
        'La casella più vicina alla freccia «← Sinistra» è « ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Osserva la figura qui sotto: qual è quello [più a destra]?',
        items[4], [items[0], items[3], items[2]],
        'La casella più vicina alla freccia «Destra →» è « ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Osserva la figura qui sotto: accanto a « ' + items[k] + ' », qual è quello a [sinistra]?',
        items[k - 1], wr,
        'Tra i quattro numeri « ' + items[k] + ' », spostandosi di una casella a sinistra c\'è « ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Osserva la figura qui sotto: accanto a « ' + items[k] + ' », qual è quello a [destra]?',
        items[k + 1], wr,
        'Tra i quattro numeri « ' + items[k] + ' », spostandosi di una casella a destra c\'è « ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Osserva la figura qui sotto: tra « ' + items[k - 1] + ' » e « ' + items[k + 1] + ' », qual è quello [in mezzo]?',
        items[k], wr,
        'Tra « ' + items[k - 1] + ' » e « ' + items[k + 1] + ' », al centro c\'è « ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Osserva la figura qui sotto: tra i 5 oggetti, qual è quello [esattamente al centro]?',
        items[2], [items[1], items[3], items[0]],
        'Il punto esattamente al centro tra 5 oggetti è il 3°, cioè « ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Osserva la figura qui sotto: contando da [sinistra], qual è il ' + n + ' °?',
        items[n - 1], wr,
        'Contando da sinistra a destra fino al ' + n + ' ° posto, c\'è « ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Osserva la figura qui sotto: contando da [destra], qual è il ' + n + ' °?',
        items[idx], wr,
        'Partendo da destra verso sinistra fino al ' + n + ' ° posto, c\'è « ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Libro di storie', 'Libro di matematica', 'Libro illustrato'], ['Peluche', 'Costruzioni', 'pallone da calcio']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Lo scaffale dei giocattoli ha tre ripiani: « ' + books[0] + ' » è sopra a « ' + books[1] + ' » e sotto a « ' + books[2] + ' » è sopra a « ' + books[1] + ' ». Qual è quello [' + (askTop ? 'più in alto' : 'più in basso') + ']?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Stessa altezza'],
        'L\'ordine dall\'alto verso il basso è: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'In fila per comprare i biglietti, ' + ps[0] + ' è davanti a ' + ps[1] + ' e dietro a ' + ps[2] + ' è davanti a ' + ps[1] + '. Chi è [' + (askFront ? 'davanti a tutti' : 'dietro a tutti') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Non si può determinare'],
        'L\'ordine dal primo all\'ultimo è: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' mele'; });
      return H.mkQ(1, 'Osserva la figura qui sotto: rispetto a « ' + items[k] + ' », quanti oggetti ci sono in tutto a [sinistra]?',
        k + ' mele', wr,
        'Partendo da « ' + items[k] + ' », conta tutte le caselle a sinistra (escluso l\'oggetto stesso): in tutto sono ' + k + ' mele.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' mele'; });
      return H.mkQ(1, 'Osserva la figura qui sotto: rispetto a « ' + items[k] + ' », quanti oggetti ci sono in tutto a [destra]?',
        ans + ' mele', wr,
        'Partendo da « ' + items[k] + ' », conta tutte le caselle a destra (escluso l\'oggetto stesso): in tutto sono ' + ans + ' mele.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Attenzione alla direzione! Osserva la figura qui sotto: contando da [destra], qual è il ' + n + ' °?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Bisogna partire dall\'estremità destra « ' + items[4] + ' » come 1° e contare verso sinistra: il ' + n + ' ° è « ' + items[rightIdx] + ' » (non sbagliare contando da sinistra ottenendo « ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Saltato «contando da destra» e contato per abitudine da sinistra', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Leggi con attenzione! Osserva la figura qui sotto: « ' + items[k] + ' » si trova subito a [sinistra] di quale oggetto?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » rispetto a « ' + items[ansIdx] + ' » si trova a sinistra (attenzione: non chiede cosa c\'è a sinistra di « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Frase inversa: «A è a sinistra di chi» confusa con «chi è a sinistra di A»', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Leggi con attenzione! Osserva la figura qui sotto: « ' + items[k] + ' » si trova subito a [destra] di quale oggetto?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » rispetto a « ' + items[ansIdx] + ' » si trova a destra (attenzione: non chiede cosa c\'è a destra di « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Frase inversa: «A è a destra di chi» confusa con «chi è a destra di A»', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Gli alunni sono in fila per salire sullo scuolabus: davanti a ' + name + ' ci sono ' + a + ' persone e dietro ci sono ' + b + ' persone. Quante persone ci sono [in tutto] in questa fila?',
        tot + ' persone', [(a + b) + ' persone', (tot + 1) + ' persone', (a + b - 1) + ' persone'],
        'Davanti ' + a + ' persone + ' + name + ' se stesso 1 persona + dietro ' + b + ' persone = ' + tot + ' persone (non dimenticare di contare anche se stesso!).',
        { mode: 'fill', trap: 'Nel calcolare il totale in fila, dimenticato di contare il protagonista stesso' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Gli alunni sono in fila per ritirare un premio: contando dal davanti, ' + name + ' è al ' + n + ' mele. ' + name + ', quanti compagni ha [davanti] a sé?',
        ans + ' bambini', [n + ' bambini', (n + 1) + ' bambini', (ans - 1) + ' bambini'],
        'è al ' + n + ' ° posto significa che, contando anche se stessi, ci sono ' + n + ' persone, quindi davanti ci sono ' + n + ' − 1 = ' + ans + ' compagni!',
        { mode: 'fill', trap: 'Confuso «il numero di posizione» con «quante persone ci sono davanti»' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' All\'inizio era al ' + startF + ' ° piano; prende l\'ascensore e sale di ' + up + ' piani. A quale piano arriva adesso?',
        endF + ' ° piano', [(endF - 1) + ' ° piano', (endF + 1) + ' ° piano', Math.abs(startF - up) + ' ° piano'],
        'è formato da ' + startF + ' ° piano, salendo di ' + up + ' piani: ' + startF + ' + ' + up + ' = ' + endF + ' ° piano.',
        { mode: 'fill', trap: 'Confusione tra somma e sottrazione dei piani o errore nel conteggio dei piani' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Dei bambini sono in fila per una foto di gruppo: contando da sinistra ' + name + ' è al ' + a + ' ° posto, contando da destra ' + name + ' è al ' + b + ' ° posto. Quanti bambini ci sono [in tutto] in questa fila?',
        tot + ' bambini', [(a + b) + ' bambini', (a + b + 1) + ' bambini', (tot - 1) + ' bambini'],
        name + ' Viene contato due volte (da sinistra e da destra), quindi bisogna sottrarre 1 per evitare il doppio conteggio: ' + a + ' + ' + b + ' − 1 = ' + tot + ' bambini!',
        { mode: 'fill', trap: 'Problema avanzato sulla fila: il protagonista è stato contato due volte senza sottrarre 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'mano destra' : 'mano sinistra';
      var opp = hand === 'mano destra' ? 'lato sinistro' : 'lato destro';
      var same = hand === 'mano destra' ? 'lato destro' : 'lato sinistro';
      return H.mkQ(3, 'Il maestro Bianchi è in piedi [di fronte] a tutta la classe per fare ginnastica. Il maestro alza la propria [' + hand + ']: guardando dai banchi degli alunni, su quale lato rispetto agli alunni si trova la mano alzata del maestro?',
        opp, [same, 'Davanti', 'Dietro'],
        'Quando due persone sono [faccia a faccia], sinistra e destra si invertono completamente: la ' + hand + ' del maestro si troverà, per gli alunni, sul ' + opp + '!',
        { mode: 'mc', trap: 'Orientamento spaziale avanzato: dimenticato che faccia a faccia sinistra e destra si invertono' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
