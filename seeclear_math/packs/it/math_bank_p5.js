(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['it']=r.LM_MATH_BANKS_BY_LANG['it']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base minore ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Base maggiore ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Lunghezza ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Larghezza ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Altezza ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Nord'], [45, 'Nord-est'], [90, 'Est'], [135, 'Sud-est'],
        [180, 'Sud'], [225, 'Sud-ovest'], [270, 'Ovest'], [315, 'Nord-ovest']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Persone') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'tre milioni quattrocentocinquemiladuecento', 'tre milioni quattrocentocinquantamiladuecento', 'trentaquattro milioni cinquantamiladuecento', 'tre milioni quattrocentomila zero cinquemiladuecento'],
        ['6 080 500', 'sei milioni ottantamilacinquecento', 'sei milioni ottocentomilacinquecento', 'sessanta milioni ottocentomilacinquecento', 'sei milioni ottantacinquemila'],
        ['8 500 040', 'otto milioni cinquecentomilaquaranta', 'otto milioni cinquantamilaquaranta', 'otto milioni cinquecentomilaquattrocento', 'ottantacinque milioni quaranta']
      ]);
      return H.mkQ(1, 'Scrivi il numero « ' + pack[0] + ' » in lettere (lettura cinese per classi di quattro cifre):',
        pack[1], [pack[2], pack[3], pack[4]], 'Leggi suddividendo in classi di quattro cifre (decine di migliaia e unità): più zeri consecutivi all\'interno di una classe si leggono una sola volta «zero», mentre gli zeri finali della classe non si leggono.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['venti milioni cinquecentomilatrecento', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['quarantatré milioni settanta', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['settanta milioni ottantaquattromila', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Scrivi « ' + pack[0] + ' » in cifre:',
        pack[1], [pack[2], pack[3], pack[4]], 'Scrivi prima la classe delle decine di migliaia, poi completa le 4 cifre della classe delle unità (aggiungendo 0 se necessario), ottenendo ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », in quale posizione si trova la cifra « ' + d + ' »?',
        'Milioni', ['centinaia di migliaia', 'Decine di milioni', 'Decine di migliaia'],
        'La 7ª cifra da destra è nella posizione dei milioni, quindi ' + d + ' vale ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Tra i quattro numeri « ' + num + ' », quale valore rappresenta la cifra « ' + d + ' » che valore rappresenta?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' si trova nella posizione dei milioni, quindi rappresenta ' + d + ' 000 000(' + d + ' milioni).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Scomponi ' + num.toLocaleString('en-US') + ' arrotondato alle [decine di migliaia]:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Per arrotondare alle decine di migliaia si guarda la cifra delle migliaia « ' + th + ' » (≥ 5, si arrotonda per eccesso); aggiungendo 1 alle decine di migliaia e mettendo 0 nelle cifre seguenti si ottiene ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Scomponi ' + num.toLocaleString('en-US') + ' arrotondato alle [centinaia di migliaia]:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Si guarda la cifra delle decine di migliaia « ' + tm + ' » (< 5, si arrotonda per difetto); le centinaia di migliaia restano invariate e si mettono 0 nelle ultime cinque cifre, ottenendo ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Il numero totale di visitatori a Hong Kong in un anno è stato di ' + num.toLocaleString('en-US') + ' visite; arrotondato ai [milioni], quante visite sono circa?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Si guarda la cifra delle centinaia di migliaia ' + hm + ' ≥ 5, quindi si aggiunge 1 ai milioni ottenendo ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Scomponi ' + (w * 10000).toLocaleString('en-US') + ' espresso in «decine di migliaia»:',
        w + ' decine di migliaia', [(w * 10) + ' decine di migliaia', H.fmt(w / 10, 1) + ' decine di migliaia', (w * 100) + ' decine di migliaia'],
        'Togliendo i 4 zeri finali si converte in «decine di migliaia»: ' + w + ' decine di migliaia.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Quante decine di migliaia sono 100 milioni? Scrivendo « ' + yi + ' × 100 milioni» in cifre arabe, ' + yi + ' da quanti 0 è seguito?',
        '10000 decine di migliaia, seguite da 8 zeri', ['1000 decine di migliaia, seguite da 7 zeri', '100 decine di migliaia, seguite da 6 zeri', '100000 decine di migliaia, seguite da 9 zeri'],
        '100 milioni = 100 000 000 = 10000 decine di migliaia, con 8 zeri in totale.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Ordina i seguenti quattro grandi numeri dal più piccolo al più grande (punteggio solo se tutti corretti): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Confronta prima il numero di cifre (6 cifre < 7 cifre); a parità di cifre, confronta cifra per cifra partendo dalla più alta.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Una biblioteca suddivide una parete di scaffali in ' + boxes + ' scomparti di dimensioni simili; in uno scomparto ci sono circa ' + perBox + ' libri. Stima quanti libri ci sono circa sull\'intera parete?',
        'Circa ' + est + ' libri', ['Circa ' + (perBox + boxes) + ' libri', 'Circa ' + (est * 10) + ' libri', 'Circa ' + Math.round(est / 2) + ' libri'],
        'Metodo di stima a campionamento per sezioni: ' + perBox + ' × ' + boxes + ' = ' + est + ' libri.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Usa le carte cifra «0, 2, 5, 7, 8, 9» per formare il numero di sei cifre [più grande] (ogni carta una sola volta):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Disponi le cifre dalla più grande alla più piccola da sinistra a destra: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Usa le carte cifra «0, 0, 3, 5, 7, 9» per formare il numero di sei cifre [più piccolo] (ogni carta una sola volta):',
        '300 579', ['003 579', '305 079', '357 900'],
        'La prima cifra non può essere 0! Metti prima la cifra diversa da zero più piccola (3), poi tutti gli 0 subito dopo, ottenendo 300 579.',
        { mode: 'mc', trap: 'La prima cifra del numero più piccolo non può essere 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Scomponi ' + num.toLocaleString('en-US') + ' arrotondato alle [decine di migliaia]:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Attenzione al riporto a catena! Le migliaia sono 6 (eccesso), quindi le decine di migliaia passano da 9→10, poi le centinaia di migliaia 9→10, fino ai milioni ottenendo ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Riporto a catena con il 9 nell\'arrotondamento' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Un numero intero arrotondato alle [decine di migliaia] è ' + (k * 10000).toLocaleString('en-US') + '. Qual è il valore [più grande] che poteva avere in origine?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Affinché, arrotondando per difetto, si ottenga ' + k + ' decine di migliaia, le migliaia possono essere al massimo 4 e tutte le cifre seguenti 9; quindi il massimo è ' + maxOrig.toLocaleString('en-US') + ' (mentre il minimo è ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Risalire al numero originale massimo/minimo da un valore arrotondato' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Quale dei seguenti grandi numeri si legge [senza pronunciare nemmeno uno «zero»]?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Leggendo per classi: 54 003 000 (cinquantaquattro milioni tremila: tutti gli 0 si trovano in fondo alle classi, quindi non si pronuncia nessuno zero!).',
        { mode: 'mc', trap: 'Regola degli zeri finali nelle classi numeriche' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Nel numero «12,340,000», cosa rappresenta «12»?',
        'Dodici milioni (1200 decine di migliaia)', ['Centoventimila (12 decine di migliaia)', 'Centoventi milioni', 'Milleduecento'],
        'La virgola occidentale raggruppa ogni 3 cifre: 12,340,000 ha 8 cifre, che nel sistema cinese a 4 cifre è «1234 decine di migliaia», quindi 12 rappresenta 12 milioni (1200 decine di migliaia; attenzione a non leggerlo come centoventimila!).',
        { mode: 'mc', trap: 'Trappola raggruppamento a 3 cifre vs a 4 cifre' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Nel numero «4 840 000», quante volte il valore del «4» a sinistra è maggiore di quello del «4» a destra?',
        '100 volte', ['10 volte', '1000 volte', '2 volte'],
        'Il 4 a sinistra è ai milioni (4 000 000) e il 4 a destra è alle decine di migliaia (40 000): 2 ordini di grandezza di differenza, cioè 100 volte!',
        { mode: 'fill', trap: 'Rapporto multiplo tra cifre uguali in posizioni diverse' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Un numero intero arrotondato alle [decine di migliaia] è circa ' + base.toLocaleString('en-US') + '. Qual è la differenza tra il suo valore massimo possibile e quello minimo possibile?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Il massimo è ' + (base + 4999).toLocaleString('en-US') + ', il minimo è ' + (base - 5000).toLocaleString('en-US') + ', con una differenza di 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Differenza tra valore massimo e minimo arrotondato = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Usa «0, 2, 4, 6, 7, 9» per formare il numero [dispari] di sei cifre più vicino a 700 000 (ogni carta una sola volta):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Confrontando i numeri vicini a 700 000: 702 469 (differenza 2 469) vs 697 420 (pari, non valido! Il più grande dispari che inizia per 6 è 694 207, differenza 5 793); quindi il dispari più vicino è 702 469!',
        { mode: 'mc', trap: 'Combinare vicinanza e condizione pari/dispari' });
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
      return H.mkQ(1, 'Calcola: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (riduci ai minimi termini)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Ridurre al denominatore comune ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcola: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (riduci ai minimi termini)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Usando il mcm = ' + den + ' per ridurre allo stesso denominatore: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calcola: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (riduci ai minimi termini)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Sottrai con denominatore comune e riduci ai minimi termini, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' e 5/6';
      return H.mkQ(1, 'Calcola: ' + w1 + ' e 1/2 + ' + w2 + ' e 1/3 = ?',
        ans, [(w1 + w2) + ' e 2/5', (w1 + w2 + 1) + ' e 1/6', (w1 + w2) + ' e 1/6'],
        'Sommando gli interi si ottiene ' + (w1 + w2) + ', le frazioni diventano 3/6 + 2/6 = 5/6, quindi in totale ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' e 5/12';
      return H.mkQ(1, 'Calcola: ' + w1 + ' e 3/4 + ' + w2 + ' e 2/3 = ? (riduci ai minimi termini)',
        ans, [(w1 + w2) + ' e 5/12', (w1 + w2) + ' e 5/7', (w1 + w2 + 1) + ' e 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 e 5/12; aggiungendo gli interi (' + w1 + '+' + w2 + ') con il riporto si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' e 7/12';
      return H.mkQ(1, 'Calcola: ' + w1 + ' e 5/6 − ' + w2 + ' e 1/4 = ?',
        ans, [(w1 - w2) + ' e 4/2', (w1 - w2) + ' e 1/3', (w1 - w2 - 1) + ' e 7/12'],
        'Denominatore comune 12: 10/12 − 3/12 = 7/12; per gli interi ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 e 1/12', '3/9', '11/12', '1 e 1/6']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Trova prima il mcm dei tre denominatori, riduci allo stesso denominatore e somma tutto insieme, poi riduci ai minimi termini ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' e ' + H.frac(d - n, d);
      return H.mkQ(1, 'Calcola: ' + w + ' − ' + H.frac(n, d) + ' = ? (riduci ai minimi termini)',
        ans, [w + ' e ' + H.frac(d - n, d), (w - 1) + ' e ' + H.frac(n, d), (w - 1) + ''],
        'Scomponi ' + w + ' prendendo in prestito 1 si scrive come ' + (w - 1) + ' e ' + d + '/' + d + ', poi sottraendo si ottiene ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Per calcolare «1/' + pair[0] + ' + 1/' + pair[1] + ' », qual è il [minimo comun denominatore] più comodo da usare?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' e ' + pair[1] + ' ha come minimo comune multiplo (mcm) ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' e 11/12 m';
      return H.mkQ(1, nm + ' Ci sono un nastro rosso lungo ' + w1 + ' e 1/4 m e un nastro blu lungo ' + w2 + ' e 2/3 m. Quanto misurano in totale i due nastri?',
        ans, [(w1 + w2) + ' e 3/7 m', (w1 + w2 + 1) + ' e 1/12 m', (w1 + w2) + ' e 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; in totale ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' e 7/20 L';
      return H.mkQ(1, 'In frigorifero c\'erano ' + w + ' e 3/4 L di latte fresco; ' + H.pick(H.NAMES) + ' dopo averne bevuti 2/5 L a colazione, quanti L di latte restano?',
        ans, [w + ' e 1/1 L', (w - 1) + ' e 7/20 L', w + ' e 11/20 L'],
        'Denominatore comune 20: 15/20 − 8/20 = 7/20, restano ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Di quanto «5/6» è maggiore di «3/4»? (riduci ai minimi termini)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' e 7/12';
      var wrong = (w1 - w2) + ' e 5/12';
      return H.mkQ(2, 'Calcola: ' + w1 + ' e 1/4 − ' + w2 + ' e 2/3 = ? (riduci ai minimi termini)',
        ans, [wrong, (w1 - w2) + ' e 7/12', (w1 - w2 - 1) + ' e 5/12'],
        'Attenzione al prestito nella sottrazione! 3/12 non basta per togliere 8/12: bisogna prendere in prestito 1 dall\'intero trasformandolo in 15/12 (15/12 − 8/12 = 7/12), evitando l\'errore di invertire i termini ottenendo ' + wrong + '!',
        { mode: 'mc', trap: 'Prestito di 1 con numeri misti di denominatore diverso' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Calcola: 4 − (1 e 1/2 + 3/4) = ? (riduci ai minimi termini)',
        '1 e 3/4', ['3 e 1/4', '2 e 1/4', '1 e 1/4'],
        'Calcola prima dentro le parentesi: 1 e 2/4 + 3/4 = 2 e 1/4; poi 4 − 2 e 1/4 = 1 e 3/4 (non ignorare le parentesi calcolando 4 − 1 e 1/2 + 3/4 = 3 e 1/4!).',
        { mode: 'fill', trap: 'Priorità delle parentesi con sottrazione' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' ha uno zaino che pesa 2 e 3/5 kg, e rispetto a quello di ' + p[1] + ' è più [leggero] di 3/4 kg. ' + p[1] + ': quanto pesa il suo zaino in kg?',
        '3 e 7/20 kg', ['1 e 17/20 kg', '2 e 17/20 kg', '3 e 3/20 kg'],
        'Attenzione al confronto inverso! ' + p[0] + ' ha lo zaino più leggero, quindi ' + p[1] + ' ha lo zaino più pesante e bisogna sommare: 2 e 12/20 + 15/20 = 3 e 7/20 kg (non sottrarre solo perché vedi «leggero»!).',
        { mode: 'word', trap: 'Confronto inverso: A pesa X in meno di B, trovare B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Calcolando «2/5 + 1/3», qualcuno somma direttamente i numeratori e i denominatori ottenendo «3/8». Il risultato corretto è maggiore o minore di «3/8»? Di quanto?',
        'Maggiore, di 43/120', ['Sono uguali', 'Minore, di 1/15', 'Maggiore, di 11/15'],
        'Corretto: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! I denominatori non si sommano direttamente.',
        { mode: 'mc', trap: 'Errore della somma separata di numeratori e denominatori' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Per ripassare italiano sono servite 1 e 1/4 ore e per matematica 40 minuti. Quante [ore] in totale? (esprimi come numero misto ai minimi termini)',
        '1 e 11/12 ore', ['1 e 41/60 ore', '2 e 1/12 ore', '1 e 3/4 ore'],
        'Converti prima 40 minuti in ore: 40/60 = 2/3 di ora; 1 e 1/4 + 2/3 = 1 e 3/12 + 8/12 = 1 e 11/12 ore.',
        { mode: 'word', trap: 'Uso misto di ore in frazione e minuti' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Calcola: 5/12 + 1/4 = ? (riduci la frazione ai minimi termini)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, ma dalla quarta elementare è obbligatorio ridurre ai minimi termini ottenendo 2/3 (scrivere 8/12 comporta penalità o 0 punti).',
        { mode: 'mc', trap: 'Ridurre sempre la frazione risultante ai minimi termini' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Un nastro è lungo 5 m. La prima volta se ne taglia 1 e 5/6 m, la seconda volta se ne taglia 1/4 m in più rispetto alla prima. Quanti metri di nastro restano? (Scrivi l\'espressione con le parentesi)',
        '1 e 1/12 m', ['2 e 11/12 m', '1 e 11/12 m', '3 e 1/12 m'],
        'Secondo taglio: 1 e 5/6 + 1/4 = 2 e 1/12 m; resto = 5 − (1 e 5/6 + 2 e 1/12) = 5 − 3 e 11/12 = 1 e 1/12 m.',
        { mode: 'word', trap: 'Confronto a più passaggi + espressione con parentesi' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Calcolo veloce: ' + w1 + ' e 5/8 + ' + w2 + ' e 4/9 + ' + w3 + ' e 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' e 1/8', String(ans + 1)],
        'Usa la proprietà commutativa dell\'addizione per raggruppare i denominatori uguali: (' + w1 + ' e 5/8 + ' + w3 + ' e 3/8) + (' + w2 + ' e 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Calcolo rapido raggruppando frazioni con lo stesso denominatore' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Calcola: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Semplifica prima l\'intero con il denominatore: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', poi moltiplica per il numeratore ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (Semplifica prima a croce, riduci il risultato ai minimi termini)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Semplifica prima a croce numeratore e denominatore, poi moltiplica; il risultato ridotto ai minimi termini è ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Calcola: ' + w + ' e ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Trasforma prima il numero misto in frazione impropria ' + (w * d + n) + '/' + d + ', poi semplifica con ' + k + ' ottenendo ' + ans + ' (non moltiplicare solo la parte intera!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 e 2/5 × 5/8', '1 e 1/2', '2 e 1/4', '3/4', '1 e 1/4'],
        ['1 e 3/7 × 7/15', '2/3', '1 e 1/5', '1/3', '1 e 2/3'],
        ['3 e 1/3 × 3/5', '2', '3 e 1/5', '1 e 2/3', '3']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Trasforma prima il numero misto in frazione impropria, poi semplifica a croce ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 e 1/2 × 1 e 1/3', '2', '1 e 1/6', '2 e 1/6', '1 e 2/3'],
        ['2 e 1/4 × 1 e 1/3', '3', '2 e 1/12', '2 e 1/3', '3 e 1/4'],
        ['1 e 3/5 × 1 e 1/4', '2', '1 e 3/20', '2 e 3/20', '1 e 4/5']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Bisogna trasformare entrambi i numeri misti in frazioni improprie e poi semplificare a croce prima di moltiplicare (non moltiplicare separatamente interi con interi e frazioni con frazioni!), ottenendo ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Moltiplicando tre frazioni di seguito si possono semplificare a croce i fattori uguali in una sola volta, ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'Nell\'angolo lettura ci sono in tutto ' + tot + ' libri di storie, di cui ' + H.frac(num, den) + ' sono libri in cinese. Quanti sono i libri in cinese?',
        ans + ' libri', [(tot - ans) + ' libri', (ans + 4) + ' libri', Math.round(tot / den) + ' libri'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' libri.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' ore a quanti minuti equivalgono?',
        f[2] + ' minuti', [(f[2] + 10) + ' minuti', (60 - f[2]) + ' minuti', (f[0] * 10) + ' minuti'],
        '1 ora = 60 minuti: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minuti.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 e 3/4 m²';
      return H.mkQ(1, 'Una tela rettangolare è lunga 2 e 1/2 m e larga 1 e 1/2 m. Qual è la sua area in m²?',
        ans, ['2 e 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 e 3/4 m² (non calcolare erroneamente 2 × 1 e 1/2 × 1/2 ottenendo 2 e 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Senza fare i calcoli, quale delle seguenti espressioni dà un prodotto [minore] di 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 e 1/3', '3/5 × 5/5'],
        'Moltiplicando per una frazione propria minore di 1 (4/7), il prodotto è minore del numero di partenza; moltiplicando per un numero maggiore di 1, aumenta.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Ci sono ' + tot + ' € di paghetta; dopo averne spesi i 3/8 per la cancelleria, quanti euro restano?',
        ans + ' €', [(tot - ans) + ' €', (ans - 5) + ' €', (tot / 8) + ' €'],
        'La parte restante è 1 − 3/8 = 5/8; restano ' + tot + ' × 5/8 = ' + ans + ' euro.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Ogni sacchetto di riso pesa 3/4 kg; ' + H.pick(H.ADULTS) + ' Ha comprato ' + bags + ' sacchetti, quanto pesano in tutto in kg?',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg. Lo zaino di', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' e 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Una vaschetta di fragole pesa ' + tot + ' kg; la famiglia ne ha mangiati [1/4 kg] (attenzione all\'unità di misura!). Quanti kg restano?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' e 1/4 kg'],
        'Classico trabocchetto verbale! «1/4 kg» ha l\'unità di misura, quindi indica un peso preciso e si usa la sottrazione: ' + tot + ' − 1/4 = ' + ans + ' (solo senza «kg» si usa la moltiplicazione per calcolare ' + wrong + '!)。',
        { mode: 'mc', trap: 'Frazioni: «con unità di misura (sottrazione)» vs «senza unità (moltiplicazione)»' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Nel calcolare «2 e 1/2 × 2 e 1/2», ha scritto «2 × 2 + 1/2 × 1/2 = 4 e 1/4». Di quanto è maggiore la risposta corretta rispetto al suo errore?',
        '2', ['0 (ha calcolato giusto)', '1 e 3/4', '1'],
        'Corretto: 5/2 × 5/2 = 25/4 = 6 e 1/4; è maggiore di 4 e 1/4 di 2 (per moltiplicare numeri misti bisogna prima trasformarli in frazioni improprie!).',
        { mode: 'mc', trap: 'Nella moltiplicazione di numeri misti non si separano interi e frazioni' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' In un fumetto di ' + tot + ' pagine, il primo giorno ne legge 1/3 del totale e il secondo giorno 1/4 [delle pagine rimanenti]. Quante pagine legge il secondo giorno?',
        day2 + ' pagine', [(tot / 4) + ' pagine', (tot / 3) + ' pagine', (tot / 2) + ' pagine'],
        'Dopo il primo giorno restano ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' pagine; il secondo giorno legge ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' pagine (non usare direttamente ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Frazione «della parte rimanente»' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 e 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Ogni lattina pesa 3/8 kg. Quanto pesa in kg [una dozzina] di lattine uguali?',
        ans, ['2 e 1/4 kg', '3 e 3/8 kg', '9 kg'],
        'Quantità nascosta «una dozzina = 12 pezzi»: 3/8 × 12 = 9/2 = 4 e 1/2 kg.',
        { mode: 'fill', trap: 'Quantità nascosta: una dozzina = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Calcola: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Applica la proprietà distributiva della moltiplicazione e semplifica: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Proprietà distributiva della moltiplicazione con le frazioni' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Calcola: 5/6 − 1/6 × 3 = ? (riduci ai minimi termini)',
        '1/3', ['2', '2/3', '1/2'],
        'Attenzione all\'ordine delle operazioni! Prima moltiplicazioni e divisioni, poi addizioni e sottrazioni: prima 1/6 × 3 = 1/2, poi 5/6 − 3/6 = 2/6 = 1/3 (non sottrarre prima ottenendo 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Prima moltiplicazione poi sottrazione per evitare l\'errore da sinistra a destra' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Un serbatoio contiene ' + tot + ' L d\'acqua; al mattino si usa 1/4 del totale e al pomeriggio 1/3 [dell\'acqua rimanente]. Quanti litri d\'acqua restano alla fine? (Scrivi l\'espressione con le parentesi)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Espressione: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Moltiplicazione consecutiva di frazioni sul resto successivo' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Calcolo veloce: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Raccogli il fattore comune ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Calcolo rapido con raccoglimento a fattor comune nelle frazioni' });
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
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Dividere per una frazione equivale a moltiplicare per il suo reciproco: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Calcola: ' + n + '/' + d + ' ÷ ' + k + ' = ? (riduci ai minimi termini)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Dividere per ' + k + ' equivale a moltiplicare per 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Lascia invariato il dividendo, trasforma «÷» in «×» e capovolgi il divisore (numeratore e denominatore), poi semplifica ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 e 2/5 ÷ 4', '3/5', '2 e 1/10', '9 e 3/5', '2/5'],
        ['3 e 1/3 ÷ 5', '2/3', '16 e 2/3', '3/5', '1 e 2/3'],
        ['4 e 1/2 ÷ 3', '1 e 1/2', '13 e 1/2', '1 e 1/6', '2 e 1/2']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Trasforma prima il numero misto in frazione impropria, poi moltiplica per il reciproco del numero intero e semplifica ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 e 1/4 ÷ 1 e 1/2', '1 e 1/2', '2 e 1/2', '3 e 3/8', '2/3'],
        ['3 e 1/3 ÷ 1 e 2/3', '2', '3', '1/2', '5 e 5/9'],
        ['2 e 2/5 ÷ 1 e 1/5', '2', '2 e 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Calcola: ' + pack[0] + ' = ? (riduci ai minimi termini)', pack[1], [pack[2], pack[3], pack[4]],
        'Trasforma entrambi i numeri misti in frazioni improprie, poi moltiplica per il reciproco e semplifica ottenendo ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 e 1/3', '3/7'], ['1 e 2/5', '5/7'], ['1 e 3/4', '4/7']]);
      return H.mkQ(1, 'Qual è il reciproco del numero misto « ' + pair[0] + ' »?',
        pair[1], ['2 e 3/1', '7/3', '1/2'],
        'Trasforma prima il numero misto in frazione impropria, poi scambia numeratore e denominatore ottenendo il reciproco ' + pair[1] + ' (il prodotto dei due numeri è sempre uguale a 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Un negozio ha ' + tot + ' kg di riso; confezionandone ' + cap[0] + '/' + cap[1] + ' kg per ogni sacchetto, quanti sacchetti si riempiono esattamente?',
        bags + ' sacchetti', [(bags + 2) + ' sacchetti', (bags - 1) + ' sacchetti', Math.round(bags / 2) + ' sacchetti'],
        'Numero di sacchetti = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' sacchetti.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Calcola: 3/4 × 2/5 ÷ 3/10 = ? (riduci ai minimi termini)',
        '1', ['9/100', '2', '1/2'],
        'Trasforma tutto in moltiplicazioni: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Calcola: 1/2 + 3/4 ÷ 3/2 = ? (riduci ai minimi termini)',
        '1', ['5/6', '1 e 1/4', '3/4'],
        'Esegui prima la divisione 3/4 × 2/3 = 1/2, poi calcola 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Calcola: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Calcola prima dentro le parentesi 4/6 + 1/6 = 5/6, poi dividi per 5/6 ottenendo 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Un\'aiuola rettangolare ha l\'area di 3 e 3/4 m² ed è lunga 2 e 1/2 m. Quanto è larga in metri?',
        '1 e 1/2 m', ['1 e 1/4 m', '9 e 3/8 m', '2 m'],
        'Larghezza = Area ÷ Lunghezza = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 e 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Quale delle seguenti espressioni dà un risultato [maggiore] di 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 e 1/4'],
        'Dividere per una frazione propria minore di 1 (2/3) equivale a moltiplicare per il reciproco maggiore di 1 (3/2): il quoziente è sempre maggiore del numero di partenza!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' Versando 2 L di succo in bottiglie da 3/5 L ciascuna, quante bottiglie si possono riempire al massimo e quanti litri di succo restano?',
        '3 bottiglie, restano 1/5 L', ['3 bottiglie, restano 1/3 L', '4 bottiglie, restano 0 L', '3 bottiglie, restano 2/5 L'],
        'Trabocchetto classico! 2 ÷ 3/5 = 3 e 1/3 bottiglie, dove «1/3» indica 1/3 di bottiglia e non 1/3 L! Il resto effettivo è 2 − 3 × 3/5 = 1/5 L (oppure 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Trabocchetto sul resto nella divisione tra frazioni (1/3 di bottiglia ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Calcola: 3/4 ÷ 1/2 ÷ 3/2 = ? (riduci ai minimi termini)',
        '1', ['2 e 1/4', '9/16', '1/2'],
        'Procedi da sinistra a destra trasformando entrambi i divisori nei rispettivi reciproci: 3/4 × 2/1 × 2/3 = 1 (la divisione non è associativa, non calcolare prima 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'Divisioni consecutive: non associare gli ultimi due termini' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Dopo aver letto i 3/5 di un libro di storie, ha letto esattamente ' + part + ' pagine. Quante pagine ha in tutto il libro?',
        tot + ' pagine', [H.fmt(H.rd(part * 3 / 5, 1)) + ' pagine', (tot - part) + ' pagine', (part + 20) + ' pagine'],
        'Per trovare l\'intero partendo da una frazione si usa la divisione: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' pagine (non moltiplicare direttamente per 3/5!).',
        { mode: 'fill', trap: 'Trovare l\'intero data una frazione' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Quale delle seguenti affermazioni sul «reciproco» è [ERRATA]?',
        'Il reciproco di 0 è 0',
        ['Il reciproco di 1 è 1', 'Il reciproco di una frazione propria è sempre maggiore di 1', 'Moltiplicando due numeri reciproci tra loro, il prodotto è sempre 1'],
        'Nessun numero moltiplicato per 0 fa 1 (e il denominatore non può essere 0), quindi 0 non ha un reciproco!',
        { mode: 'mc', trap: 'Concetto: 0 non ha reciproco' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Camminando per 3 km si impiegano 3/4 di ora; in media, quante ore servono [per ogni km]?',
        '1/4 di ora', ['4 ore', '2 e 1/4 ore', '3/4 di ora'],
        'Leggi bene che l\'unità richiesta è «ore»! Per trovare le ore metti le «ore» al dividendo: 3/4 ÷ 3 = 1/4 di ora (3 ÷ 3/4 = 4 significa 4 km all\'ora!).',
        { mode: 'mc', trap: 'Problema unitario con frazioni: distinguere dividendo e divisore' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Nel calcolare «2/3 ÷ 4/5», quale espressione trasformata è [CORRETTA]?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Regola della divisione tra frazioni: «il primo resta uguale, ÷ diventa ×, il secondo si capovolge», solo il divisore 4/5 si capovolge in 5/4.',
        { mode: 'mc', trap: 'Non capovolgere il dividendo' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Una squadra di operai sta costruendo una pista ciclabile: ha completato 3/8 della lunghezza totale e restano ' + left + ' km da costruire. Quanto è lunga in totale questa pista ciclabile? (Usa le parentesi nell\'espressione)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'I restanti ' + left + ' km corrispondono a (1 − 3/8) = 5/8 del totale; lunghezza totale = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Calcolare il totale dalla quantità rimanente' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Calcola: (3 e 1/2 − 1 e 3/4) ÷ 7/8 + 1/2 = ? (riduci ai minimi termini)',
        '2 e 1/2', ['2', '1 e 1/2', '3 e 1/2'],
        'Nelle parentesi: 3 e 2/4 − 1 e 3/4 = 1 e 3/4 = 7/4; poi dividi: 7/4 × 8/7 = 2; infine aggiungi 1/2 e ottieni 2 e 1/2.',
        { mode: 'word', trap: 'Espressione mista: sottrazione con prestito, divisione con reciproco e addizione' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Nel numero decimale «4.18 ' + d + ' », quale valore rappresenta la cifra « ' + d + ' »?',
        'millesimi', ['centesimi', 'decimi', 'decimillesimi'],
        'La 1ª cifra dopo il punto decimale è quella dei decimi, la 2ª dei centesimi, la 3ª dei millesimi.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In «7.05 ' + d + ' », quale valore rappresenta la cifra « ' + d + ' » che valore rappresenta?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' è nella posizione dei millesimi e rappresenta ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Qual è la lettura corretta del numero decimale «12.045»?',
        'dodici punto zero quattro cinque', ['dodici punto zero quarantacinque', 'dodici punto quattro cinque', 'uno due punto zero quattro cinque'],
        'La parte intera si legge normalmente «dodici», mentre le cifre decimali dopo il punto si leggono una per una «zero quattro cinque», non «quarantacinque».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Trasforma la frazione ' + n + '/8 in numero decimale:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (da ricordare: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Trasforma il numero misto ' + w + ' e ' + pair[0] + '/' + pair[1] + ' in numero decimale:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'La parte intera resta invariata; trasforma la frazione in decimale e unisci per ottenere ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Trasforma il numero decimale ' + pair[0] + ' in frazione ridotta ai minimi termini:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, che ridotta ai minimi termini dà ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Trasforma il numero decimale ' + pair[0] + ' in frazione ridotta ai minimi termini:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Dividi numeratore e denominatore per il loro MCD per ridurre ai minimi termini e ottieni ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Trasforma il numero decimale ' + (w + pair[0]) + ' in numero misto ridotto ai minimi termini:',
        w + ' e ' + pair[1], [w + ' e 1/2', (w + 1) + ' e ' + pair[1], pair[1]],
        'La parte intera si scrive ' + w + ', la parte decimale ' + pair[0] + ' diventa ' + pair[1] + ', quindi insieme si scrive ' + w + ' e ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Calcola: 4.325 + 1.875 = ? (elimina gli 0 superflui alla fine)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200; togliendo gli 0 finali si scrive 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Scomponi ' + ml + ' mL in L (come numero decimale):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Un sacchetto di mele pesa ' + g + ' g; quanti kg pesa? (esprimi in decimale)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg. Lo zaino di', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Trasforma la frazione ' + pair[0] + ' in numero decimale (arrotonda a 2 cifre decimali):',
        pair[1], [pair[2], pair[3], pair[4]], 'Dividi fino alla 3ª cifra decimale e poi arrotonda, ottenendo ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Ordina i seguenti quattro decimali dal maggiore al minore (tutti corretti per il punteggio): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Pareggia a tre cifre decimali per confrontare: 0.405 > 0.400 > 0.399 > 0.049 (non pensare che più cifre significhino un numero maggiore!).',
        { mode: 'mc', trap: 'Più cifre decimali non significa valore maggiore' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Ordina «3/8, 0.38, 2/5, 0.308» dal minore al maggiore (tutti corretti per il punteggio):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Converti tutti a tre cifre decimali: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Ordinamento misto di frazioni e decimali a tre cifre' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Arrotonda il numero decimale «3.996» ai [centesimi] (due cifre decimali): qual è la scrittura corretta?',
        '4.00', ['4', '3.99', '3.90'],
        'La cifra 6 ai millesimi fa scattare un riporto a catena dando 4.00; arrotondando ai centesimi, i due 0 finali indicano la precisione e vanno mantenuti scrivendo 4.00!',
        { mode: 'mc', trap: 'Nell\'arrotondamento vanno mantenuti gli 0 finali significativi' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Calcola: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Scrivi 10 come 10.000 e sottrai con i prestiti in catena: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Sottrazione di un decimale da un intero aggiungendo gli 0' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Scrivi « ' + kg + ' chilogrammi e ' + g + ' g» in kg come numero decimale:',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, quindi in totale ' + ans + ' kg (non dimenticare lo 0 ai decimi scrivendo ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Misure composte in decimali: non omettere lo 0 dei decimi' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Il numero decimale « ' + d + ' » quanti 0.001 (millesimi) contiene in totale?',
        cnt + ' mele', [Math.round(d * 100) + ' mele', Math.round(d * 10) + ' mele', '5 numeri'],
        d + ' ÷ 0.001 = ' + cnt + ' (non guardare solo la cifra dei millesimi rispondendo 0 o 5!).',
        { mode: 'fill', trap: 'Numero totale di millesimi contenuti nell\'intero numero' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Quale dei seguenti numeri è compreso tra «3/8» e «2/5»?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400: solo 0.385 è compreso tra 0.375 e 0.400.',
        { mode: 'mc', trap: 'Trovare un numero nell\'intervallo convertendo frazioni in decimali' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Un numero con tre cifre decimali arrotondato ai centesimi dà 2.50. Qual è la differenza tra il suo valore massimo e minimo possibile?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Il massimo è 2.504, il minimo è 2.495; la differenza è 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Differenza tra massimo e minimo di un valore arrotondato' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Calcola: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Moltiplicare per 10 sposta il punto decimale di 1 posto a destra, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Calcola: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Moltiplicare per 100 sposta il punto decimale di 2 posti a destra (aggiungi 0 se mancano cifre), ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Calcola: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Moltiplicare per 1000 sposta il punto decimale di 3 posti a destra (aggiungi 0 se necessario), ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Dividere per 10 sposta il punto decimale di 1 posto a sinistra, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Dividere per 100 sposta il punto decimale di 2 posti a sinistra (aggiungi 0 davanti se necessario), ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Calcola: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Dividere per 1000 sposta il punto decimale di 3 posti a sinistra, ottenendo ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = quanti cm?', ans + ' centimetri',
        [H.fmt(m * 10, 2) + ' centimetri', H.fmt(m * 1000, 1) + ' centimetri', H.fmt(m / 100, 4) + ' centimetri'],
        '1 m = 100 cm; da grande a piccolo moltiplica per 100: ' + m + ' × 100 = ' + ans + ' centimetri.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = quanti m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Da piccolo a grande dividi per 100: ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Un sentiero escursionistico è lungo ' + km + ' km; quanto misura in m?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Una risma di 100 fogli identici è spessa in totale ' + thick + ' cm; quanto è spesso in media 1 foglio in cm?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Inserisci il numero giusto: 0.72 × □ = 720, quanto vale □?',
        '1000', ['100', '10', '10000'],
        'Il punto decimale di 0.72 si sposta di 3 posti a destra per diventare 720, quindi si moltiplica per 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Ogni cartellina costa ' + H.money(p) + '; quanto spende in totale la scuola se ne ordina 100?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Calcola: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Trabocchetto: moltiplicare per 0.01 (cioè 1/100) riduce il numero, spostando il punto decimale di 2 posti a [SINISTRA] per ottenere ' + ans + ' (non spostare a destra solo perché vedi ×!).',
        { mode: 'mc', trap: 'Moltiplicare per 0.01 sposta il punto di 2 posti a sinistra' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Calcola: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Trabocchetto: dividere per 0.01 equivale a moltiplicare per 100, spostando il punto decimale di 2 posti a [DESTRA] per ottenere ' + ans + '!',
        { mode: 'mc', trap: 'Dividere per 0.01 sposta il punto di 2 posti a destra' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Scomponi ' + a + ' prima moltiplicato per 100 e poi diviso per 1000: qual è il numero finale?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 posti a destra poi 3 a sinistra = spostamento netto di 1 posto a sinistra, ottenendo ' + ans + '。',
        { mode: 'fill', trap: 'Spostamento netto consecutivo del punto decimale' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Scomponi ' + m + ' m convertiti in [millimetri (mm)]:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (non moltiplicare solo per 100!).',
        { mode: 'fill', trap: 'Per passare da m a mm moltiplica per 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Converti l\'area di ' + m2 + ' metri quadrati (m²) in centimetri quadrati (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Il fattore di conversione per l\'area è 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (non moltiplicare per errore per 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (non 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Calcola: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Moltiplica numeratore e denominatore per 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Dividere per 500 trasformandolo in divisione per 1000' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Spostando il punto decimale di un numero di un posto a destra, il nuovo numero è maggiore dell\'originale di ' + H.fmt(diff) + '. Qual era il numero originale?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Spostare il punto di 1 posto a destra moltiplica per 10, quindi la differenza è (10 − 1) = 9 volte l\'originale! Numero originale = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Problema differenza-multiplo con spostamento a destra (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Spostando il punto decimale di un numero di un posto a sinistra, la somma del nuovo numero e dell\'originale è ' + H.fmt(sum) + '. Qual era il numero originale?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Considera il nuovo numero come 1 parte e l\'originale come 10 parti: in totale 11 parti! Nuovo numero = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', numero originale = ' + orig + '。',
        { mode: 'word', trap: 'Problema somma-multiplo con spostamento a sinistra (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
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
      return H.mkQ(1, 'Calcola: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Prima calcola gli interi ' + a + ' × ' + k + ' = ' + (a * k) + ', il prodotto ha 1 cifra decimale, ottenendo ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Calcola: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Prima calcola ' + a + ' × ' + k + ' = ' + (a * k) + ', poi conta 2 cifre decimali da destra e ottieni ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Calcola: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Entrambi i fattori hanno 1 cifra decimale, quindi il prodotto ha 1 + 1 = 2 cifre decimali: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Senza calcolare il risultato esatto, quante cifre decimali dovrebbe avere il prodotto di « ' + a + ' × ' + b + ' »?',
        '3 cifre decimali', ['2 cifre decimali', '4 cifre decimali', '1 cifra decimale'],
        a + ' ha 2 cifre decimali, ' + b + ' ha 1 cifra decimale e il prodotto delle ultime cifre non è 0, quindi il prodotto ha 2 + 1 = 3 cifre decimali.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Sapendo che ' + a + ' × ' + b + ' = ' + prod + ', senza eseguire il calcolo in colonna, scrivi direttamente il risultato di ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'I due fattori hanno in totale 1 + 2 = 3 cifre decimali; sposta il punto decimale di ' + prod + ' di 3 posti verso sinistra per ottenere ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Ha comprato ' + qty + ' pezzi ' + item + ', al prezzo unitario di ' + price.toFixed(1) + ' dollari: quanti dollari bisogna pagare in tutto?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' euro.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Calcola: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', il prodotto deve avere 1 + 2 = 3 cifre decimali; se mancano cifre, aggiungi degli 0 davanti, ottenendo ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Un cartoncino rettangolare è lungo ' + L + ' cm e largo ' + W + ' cm. Qual è la sua area in cm²?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Area del rettangolo = lunghezza × larghezza = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Senza calcolare, indica quale delle seguenti espressioni ha un prodotto "minore di ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Moltiplicando un numero positivo per un numero decimale minore di 1 (' + b + '), il prodotto sarà minore del numero di partenza.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Calcola ' + a + ' × ' + b + ' e arrotonda il risultato ai "decimi":',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Il prodotto esatto è ' + exact + '; osservando la cifra dei centesimi, arrotondando ai decimi si ottiene ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Quale dei seguenti numeri è più vicino alla stima di "' + a + ' × ' + b + '"?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Scomponi ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', il prodotto stimato è circa ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Calcola con la proprietà commutativa della moltiplicazione: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Raggruppa prima per formare 1 (0.25 × 4 = 1 o 0.125 × 8 = 1), poi moltiplica per ' + mid + ', ottenendo ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 cifra decimale'],
        [2.5, 0.4, '1', '0 cifre decimali (numero intero)'],
        [0.16, 0.25, '0.04', '2 cifre decimali']
      ]);
      return H.mkQ(2, 'Calcola "' + pack[0] + ' × ' + pack[1] + '": eliminando gli zeri superflui alla fine, qual è la risposta più semplice?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' produce zeri finali; eliminando gli zeri superflui alla fine diventa ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Cifre decimali con zeri finali eliminati' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Ha comprato ' + q + ' pacchi ' + s + ', ciascun pacchetto costa ' + p.toFixed(1) + ' €. Ha pagato con una banconota da 50 €; quanto deve ricevere di resto?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Costo totale = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' €; resto = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' € (non rispondere direttamente con il totale).',
        { mode: 'fill', trap: 'Dimenticato di sottrarre il totale per trovare il resto' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['crostatina', 'pane', 'succo di frutta', 'mela']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'una dozzina' : 'mezza dozzina';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' ha comprato in negozio "' + lbl + '"' + snack + ', ciascuno costa ' + unitP.toFixed(1) + ' dollari: quanti dollari bisogna pagare in tutto?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' cioè ' + cnt + ' pezzi, bisogna pagare ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' euro.',
        { mode: 'fill', trap: 'Quantità implicita (dozzina/mezza dozzina)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Un nastro è lungo ' + lenM + ' m; per fare 1 fiocco ne serve uno. Per fare ' + n + ' fiocchi, quanti "cm" di nastro servono in totale?',
        cmAns + ' centimetri', [H.fmt(H.rd(lenM * n, 2), 2) + ' centimetri', (cmAns / 10) + ' centimetri', (cmAns * 10) + ' centimetri'],
        'Calcola prima la lunghezza totale: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' cm (attenzione: la domanda chiede i centimetri!).',
        { mode: 'fill', trap: 'Conversione di unità tra m e cm' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Calcolo veloce: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Raccogli il fattore comune ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Raggruppamento con la proprietà distributiva' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Dal fruttivendolo le mele costano ' + pApple.toFixed(1) + ' € al kg; nel negozio accanto il cioccolato costa ' + pChoc.toFixed(1) + ' euro. ' + name + ' ha comprato solo ' + kg + ' kg di mele; quanto deve pagare in €?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Il prezzo del cioccolato è un dato superfluo; costo totale delle mele = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' euro.',
        { mode: 'fill', trap: 'Distrazione con informazioni superflue' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Problema con espressione) ' + name + ' ha comprato in libreria ' + n1 + ' libri di storie (a ' + p1.toFixed(1) + ' € ciascuno) e ' + n2 + ' quaderni (a ' + p2.toFixed(1) + ' € ciascuno). Pagando con 100 €, quanto deve ricevere di resto? (Scrivi l\'espressione usando le parentesi)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Espressione: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' euro.',
        { mode: 'word', trap: 'Moltiplicazione decimale mista e resto con parentesi' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Problema con espressione) Un taxi costa 29 € per i primi 2 km, poi 1.9 € per ogni 0.2 km successivi (anche una frazione di 0.2 km conta come 0.2 km). Il signor Rossi ha percorso esattamente ' + totalKm + ' km; quanto deve pagare in totale in €?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Distanza eccedente = ' + totalKm + ' − 2 = ' + extraKm + ' km, cioè ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' scatti tariffari; tariffa = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' euro.',
        { mode: 'word', trap: 'Tariffa a scatti: sottrarre i km iniziali' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Esprimi nella forma algebrica più semplice "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Nell\'espressione algebrica il numero si scrive prima della lettera e si omette il segno "×", scrivendo ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Scrivi un\'espressione algebrica per "dividere ' + v + ' caramelle divise in parti uguali tra ' + k + ' compagni: quante ne riceve ciascuno":',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'La divisione nelle espressioni algebriche si scrive di solito come frazione: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Ci sono ' + v + ' €, ' + p[1] + ' supera ' + p[0] + ' più ' + d + ' euro. ' + p[1] + ' quanti euro ha?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'rispetto a ' + v + ' , più ' + d + ', l\'espressione è ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' aveva ' + tot + ' pezzi ' + item + ', dopo averne mangiate ' + v + ' pezzi, quanti ne restano?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Quantità rimanente = iniziale - mangiati = ' + tot + ' − ' + v + ' (non invertire scrivendo ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Ogni pezzo costa ' + item + ' costa ' + p + ' €; comprandone ' + v + ' pezzi, quanto si paga in totale in €?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Costo totale = prezzo unitario × quantità = ' + p + ' × ' + v + ' = ' + p + v + ' euro.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' moltiplicato per ' + k + ' più ' + b + '": quale espressione algebrica rappresenta?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Prima la moltiplicazione, poi l\'addizione: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Se a = ' + x + ', calcola il valore dell\'espressione ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a indica ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (non affiancare le cifre per formare un numero a due cifre!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Se y = ' + x + ', calcola il valore di ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Sostituendo y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Se m = ' + x + ', calcola m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Esegui prima la divisione: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Semplifica l\'espressione algebrica: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' volte ' + v + ' più ' + b + ' volte ' + v + ' è uguale a ' + (a + b) + ' volte ' + v + ', cioè ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Semplifica l\'espressione algebrica: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Una ' + v + ' da sola equivale a 1 ' + v + ', quindi 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Un quadrato ha il lato di ' + v + ' centimetri, qual è il suo perimetro in centimetri?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Il quadrato ha 4 lati uguali, perimetro = ' + v + ' × 4 = 4' + v + ' centimetri.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' aveva ' + v + ' caramelle, poi ne compra altre ' + d + ' e divide tutte le caramelle in parti uguali in ' + n + ' gruppi: quante caramelle ci sono in ogni gruppo?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Bisogna prima sommare e racchiudere tra parentesi prima di dividere per ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Parentesi omesse con ordine delle operazioni errato' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Ha comprato ' + cnt + ' pezzi ' + item + ', al prezzo unitario di ' + v + ' € e paga ' + paid + ' €, quanto resto deve ricevere?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'La spesa totale è ' + cnt + v + ' €; resto = importo pagato - spesa totale = ' + paid + ' − ' + cnt + v + ' euro.',
        { mode: 'mc', trap: 'Ordine invertito nel calcolo del resto' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Tra tre numeri interi consecutivi, il numero "centrale" è ' + v + '; qual è la somma di questi tre numeri interi consecutivi?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'I tre numeri sono rispettivamente (' + v + ' − 1), ' + v + ', (' + v + ' + 1); sommandoli, -1 e +1 si annullano, quindi somma = 3 ' + v + '。',
        { mode: 'mc', trap: 'Semplificazione usando il numero centrale nei numeri consecutivi' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' ha quest\'anno ' + v + ' anni, ' + p[1] + ' supera ' + p[0] + ' è più grande di ' + diff + ' anni. ' + yrs + ' anni dopo, ' + p[1] + ' quanti anni avrà?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' ha quest\'anno (' + v + ' + ' + diff + ') anni, ' + yrs + ' anni dopo si aggiunge ancora ' + yrs + ', si ottiene ' + v + ' + ' + (diff + yrs) + ' anni.',
        { mode: 'mc', trap: 'Doppia variazione di tempo/differenza d\'età' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Un rettangolo è lungo ' + v + ' cm e largo ' + w + ' cm. Qual è il suo perimetro in cm?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Perimetro del rettangolo = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (non moltiplicare per 2 solo la lunghezza dimenticando la larghezza!).',
        { mode: 'mc', trap: 'Perimetro del rettangolo: dimenticato di moltiplicare per 2 la larghezza' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Se a = ' + x + ', b = ' + y + ', calcola il valore di ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Calcola prima dentro le parentesi: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', poi moltiplica per ' + k + ' e ottieni ' + ans + '。',
        { mode: 'fill', trap: 'Distributiva sulle parentesi: dimenticato di moltiplicare il secondo termine' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Problema con espressione) In una scatola ci sono y perline blu; il numero di perline rosse è ' + k + ' volte quello delle blu più ' + b + ' perline. (1) Esprimi con un\'espressione algebrica il numero totale di perline nella scatola (nella forma più semplice); (2) Quando y = ' + x + ' , quante perline ci sono in totale? (Rispondi con il valore numerico del punto (2))',
        tot + ' pallini', [(k * x + b) + ' pallini', ((k + 1) * x - b) + ' pallini', (k * (x + b) + x) + ' pallini'],
        '(1) Totale y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' perline; (2) Sostituendo y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' pallini.',
        { mode: 'word', trap: 'Dopo aver sommato i termini simili, dimenticato di aggiungere le perline blu' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Problema con espressione) Con dei fiammiferi si formano quadrati uniti in fila: per 1 quadrato servono 4 fiammiferi, per 2 ne servono 7, per 3 ne servono 10, e così via; per n quadrati servono (3n + 1) fiammiferi. Volendo formare ' + n + ' quadrati uniti, quanti fiammiferi servono in totale?',
        ans + ' penne', [(4 * n) + ' penne', (3 * n) + ' penne', (3 * n + 4) + ' penne'],
        'Sostituendo n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' fiammiferi (i quadrati adiacenti condividono 1 lato, non si può usare direttamente 4n).',
        { mode: 'word', trap: 'Regola geometrica calcolata erroneamente come 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Osserva la bilancia in equilibrio e risolvi l\'equazione: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Sottrai da entrambi i piatti della bilancia ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Risolvi l\'equazione: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Aggiungi a entrambi i membri dell\'equazione ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Osserva la bilancia in equilibrio e risolvi l\'equazione: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Dividi entrambi i piatti della bilancia per ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Risolvi l\'equazione: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Moltiplica entrambi i membri dell\'equazione per ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Quale delle seguenti è un\'«equazione»?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Un\'equazione deve avere sia un\'«incognita» sia il «segno di uguale (=)»; solo ' + a + 'x = ' + b + ' corrisponde.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Quale dei seguenti valori è la soluzione dell\'equazione « ' + k + 'n = ' + rhs + ' »?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Verifica per sostituzione: membro sinistro = ' + k + ' × ' + x + ' = ' + rhs + ' = membro destro, quindi n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Risolvi l\'equazione: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Sottrai da entrambi i membri ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Risolvi l\'equazione: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Sottrai da entrambi i membri ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Risolvi l\'equazione: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (ridotta ai minimi termini)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Aggiungi a entrambi i membri ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'La bilancia nella figura a destra è in equilibrio e ogni cubetto pesa w grammi. Quale equazione rappresenta correttamente la relazione della bilancia?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Sul piatto sinistro ci sono ' + k + ' w (cioè ' + k + ' w), mentre il piatto destro pesa ' + tot + ' grammi, quindi l\'equazione è ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' aveva y euro e riceve dalla mamma altri ' + a + ' euro; ora ha in totale ' + tot + ' euro. Trova il valore di y (rispondi impostando un\'equazione):',
        x + ' €', [(tot + a) + ' €', (x + 4) + ' €', (x - 4) + ' €'],
        'Equazione: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' euro.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Dividendo n biglie in parti uguali tra ' + k + ' bambini: dopo che ciascuno ha ricevuto ' + each + ' biglie. Quante biglie c\'erano all\'inizio? (Rispondi impostando un\'equazione)',
        tot + ' pallini', [(each + k) + ' pallini', (each - k) + ' pallini', (tot + k) + ' pallini'],
        'Equazione: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' pallini.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Risolvi l\'equazione: ' + a + ' − x = ' + b + ' (Attenzione: l\'incognita è nella posizione del sottraendo!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Sottraendo = Minuendo - Differenza: x = ' + a + ' − ' + b + ' = ' + x + ' (non sommare per errore ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Addizione usata per errore con l\'incognita al sottraendo' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Risolvi l\'equazione: ' + a + ' ÷ y = ' + b + ' (Attenzione: l\'incognita è nella posizione del divisore!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Divisore = Dividendo ÷ Quoziente: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (non calcolare per errore ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Moltiplicazione usata per errore con l\'incognita al divisore' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' ha ' + a + ' figurine, rispetto a ' + p[1] + ' ne ha "di più": ' + d + ' figurine. Supponiamo che ' + p[1] + ' abbia k figurine: quale delle seguenti equazioni permette di trovare k e ottenere la risposta corretta?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' supera ' + p[1] + ' ne ha di più, cioè ' + p[1] + ' ne ha di meno: k + ' + d + ' = ' + a + ' → k = ' + b + ' (non farti ingannare da «di più» usando ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Confronto inverso (sottrazione errata vedendo «di più»)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Ci sono ' + a + ' alunni delle classi superiori, pari a ' + k + ' volte il numero di quelli delle classi inferiori. Posto che gli alunni delle classi inferiori siano m, trova m (scrivi l\'equazione):',
        b + ' persone', [(a * k) + ' persone', (a - k) + ' persone', (b + k) + ' persone'],
        'Equazione: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' alunni.',
        { mode: 'fill', trap: 'Errore: moltiplicare in un problema inverso con «volte»' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Prima riduci i termini simili, poi risolvi l\'equazione: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Riducendo i termini simili si ottiene ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Mancata somma dei coefficienti nella riduzione dei termini simili' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Una corda era lunga y cm; dopo averne tagliati ' + cutCm + ' cm, ne restano ' + leftM + ' m. Scrivi un\'equazione per trovare il valore di y:',
        origCm + ' centimetri', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' centimetri', (leftCm - cutCm) + ' centimetri', (origCm + 10) + ' centimetri'],
        'Prima uniforma le unità: ' + leftM + ' m = ' + leftCm + ' cm; equazione: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' centimetri.',
        { mode: 'fill', trap: 'Unità di misura non uniformate tra i due membri dell\'equazione' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Rispondi scrivendo l\'equazione) L\'area di un\'aiuola rettangolare è ' + area + ' m², e la larghezza è ' + W + ' m. Sia y m la lunghezza dell\'aiuola: scrivi l\'equazione per trovare la lunghezza e scrivi la risposta:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Sia y m la lunghezza dell\'aiuola. Equazione: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Risposta: la lunghezza dell\'aiuola è ' + L + ' m.',
        { mode: 'word', trap: 'Confusione tra la formula dell\'area e quella del perimetro' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Rispondi scrivendo l\'equazione) ' + name + ' ha comprato in un negozio sportivo ' + item + ', ha pagato 200 euro e il commesso ha dato di resto ' + change + ' euro. Supponiamo che ' + item + ' costi in origine p euro; scrivi l\'equazione per trovare p:',
        price + ' €', [(paid + change) + ' €', (price + 10) + ' €', (price - 10) + ' €'],
        'Sia p euro il prezzo originale. Equazione: 200 - p = ' + change + ' (oppure p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Risposta: ' + item + ' ha un prezzo originale di ' + price + ' euro.',
        { mode: 'word', trap: 'Equazione con l\'incognita nella posizione del sottraendo' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Osserva la figura a destra e calcola l\'area di questo parallelogramma:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Area del parallelogramma = base × altezza = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Osserva la figura e trova l\'area del parallelogramma (fai attenzione a distinguere l\'altezza dal lato obliquo):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'L\'altezza deve essere perpendicolare alla base, quindi l\'altezza è ' + h + ' cm(' + slant + ' cm è il lato obliquo), area = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Un prato a forma di parallelogramma ha la base di ' + b + ' m e l\'altezza corrispondente di ' + h + ' m. Qual è l\'area del prato in metri quadrati?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Area = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Tagliando un triangolo lungo l\'altezza di un parallelogramma e spostandolo dall\'altro lato si forma un rettangolo. A che cosa corrisponde la «larghezza» di questo rettangolo nel parallelogramma originale?',
        'Altezza', ['Lato obliquo', 'Base', 'Metà del perimetro'],
        'Dopo la scomposizione, la lunghezza del rettangolo = base del parallelogramma e la larghezza del rettangolo = altezza del parallelogramma; l\'area non cambia.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'L\'area di un parallelogramma è ' + area + ' centimetri quadrati e la base è ' + b + ' centimetri. Quanti centimetri misura l\'altezza corrispondente?',
        h + ' centimetri', [(h * 2) + ' centimetri', (area - b) + ' centimetri', (h + 2) + ' centimetri'],
        'Altezza = Area ÷ Base = ' + area + ' ÷ ' + b + ' = ' + h + ' centimetri.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'L\'area di un parallelogramma è ' + area + ' cm² e l\'altezza è ' + h + ' cm. Quanti cm misura la sua base?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Base = Area ÷ Altezza = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Un parallelogramma ha la base di ' + b + ' cm e l\'altezza di ' + h + ' cm, qual è la sua area in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Area = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'In un parallelogramma, prendendo come base la stessa coppia di lati opposti, quante altezze perpendicolari si possono tracciare?',
        'Infiniti assi', ['Se ne può tracciare solo 1', 'Se ne possono tracciare solo 2', 'Se ne possono tracciare solo 4'],
        'La distanza perpendicolare tra due lati opposti paralleli è sempre uguale in ogni punto, quindi si possono tracciare infinite altezze di uguale lunghezza.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Secondo la classificazione delle figure geometriche nella scuola primaria di Hong Kong, quale delle seguenti affermazioni è «corretta»?',
        'Tutti i rettangoli e i quadrati sono parallelogrammi',
        ['I quadrati non sono parallelogrammi', 'Tutti i parallelogrammi sono rettangoli', 'Il trapezio appartiene ai parallelogrammi'],
        'Qualsiasi quadrilatero con due coppie di lati opposti paralleli è un parallelogramma, quindi quadrati, rettangoli e rombi sono tutti parallelogrammi.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Il parallelogramma A e il parallelogramma B hanno entrambi la base di ' + b + ' cm e l\'altezza di ' + h + ' cm, ma A è più inclinato di B. Quale ha l\'area maggiore?',
        'Entrambi hanno la stessa area', ['L\'area di A è maggiore', 'L\'area di B è maggiore', 'Non si possono confrontare'],
        'L\'area di un parallelogramma dipende solo dalla base e dall\'altezza (a parità di base e altezza l\'area è uguale), non dall\'inclinazione.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Unendo 2 piastrelle identiche con base ' + b + ' cm e alta ' + h + ' cm a forma di parallelogramma senza sovrapporle, qual è l\'area totale in cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Area di una piastrella = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; area totale di due piastrelle = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'L\'area di un parallelogramma è ' + area + ' cm². Se sia la base sia l\'altezza vengono raddoppiate (× 2), qual è la nuova area in cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nuova area = (base × 2) × (altezza × 2) = area originale × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Un parallelogramma ha una base di ' + b1 + ' cm e l\'altezza corrispondente di ' + h1 + ' cm; l\'altro lato (preso come base) è lungo ' + b2 + ' cm; quanto misura l\'altezza corrispondente al lato di ' + b2 + ' cm (in cm)?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'L\'area dello stesso parallelogramma è uguale: area = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; l\'altra altezza = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Confusione nell\'abbinamento tra le due basi e le due altezze' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Inclinando leggermente una cornice rettangolare mobile fatta con delle cannucce fino a formare un parallelogramma, come cambiano il suo «perimetro» e la sua «area»?',
        'Il perimetro non cambia, l\'area diminuisce', ['Il perimetro non cambia, l\'area non cambia', 'Il perimetro aumenta, l\'area diminuisce', 'Il perimetro diminuisce, l\'area diminuisce'],
        'La lunghezza delle 4 cannucce non cambia, quindi il perimetro resta uguale; inclinandola però l\'altezza perpendicolare si riduce, quindi l\'area diminuisce!',
        { mode: 'mc', trap: 'Errore nel credere che l\'area non cambi inclinando la cornice' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Una tavola di legno a forma di parallelogramma ha la base lunga ' + bM + ' m e l\'altezza di ' + hCm + ' cm. Qual è la sua area in cm²?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Prima converti le unità: ' + bM + ' m = ' + Math.round(bM * 100) + ' cm; area = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Moltiplicazione diretta tra metri e centimetri senza conversione' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Il perimetro di un parallelogramma è ' + perim + ' cm, uno dei lati obliqui è lungo ' + slant + ' cm e l\'altezza relativa alla base è ' + h + ' cm. Calcola la sua area:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Prima trova la base dal perimetro: base = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; area = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Ricavare la lunghezza della base dal perimetro' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Osserva la figura e trova il «perimetro» di questo parallelogramma (fai attenzione a non usare l\'altezza per errore!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Il perimetro è la somma dei quattro lati esterni: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (la linea tratteggiata di ' + h + ' cm è l\'altezza interna e non si conta nel perimetro).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Uso errato dell\'altezza interna nel calcolo del perimetro' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Nel parco c\'è un\'aiuola a forma di parallelogramma con la base di ' + b + ' m, alto ' + h + ' metri. In ogni metro quadrato si possono piantare ' + rate + ' tulipani. Quanti tulipani si possono piantare in tutto nell\'aiuola?',
        cost + ' girasoli', [(area + rate) + ' girasoli', Math.round(cost / 2) + ' girasoli', ((b + h) * 2 * rate) + ' girasoli'],
        'Area dell\'aiuola = ' + b + ' × ' + h + ' = ' + area + ' m²; totale = ' + area + ' × ' + rate + ' = ' + cost + ' tulipani.',
        { mode: 'fill', trap: 'Confusione tra applicazione dell\'area e perimetro' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Problema con espressione) Un prato rettangolare è lungo ' + L + ' m e largo ' + W + ' metri; al centro passa un sentiero a forma di parallelogramma largo ' + roadW + ' metri (che attraversa il prato da un lato all\'altro). Qual è l\'area totale del prato rimanente in metri quadrati?',
        grass + ' m²', [(L * W) + ' m²', ((L - roadW) * (W - roadW)) + ' m²', (L * W - roadW) + ' m²'],
        'Base del sentiero = ' + roadW + ' metri, altezza = ' + W + ' metri, area = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; prato rimanente = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' metri quadrati.',
        { mode: 'word', trap: 'Problema del sentiero passante (metodo di traslazione)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Problema con espressione) Da un foglio colorato a forma di parallelogramma con base ' + b1 + ' centimetri e altezza ' + h + ' centimetri, si ritaglia un piccolo parallelogramma con la stessa altezza e base di ' + b2 + ' centimetri. Qual è l\'area della parte rimanente in centimetri quadrati? (Scrivere l\'espressione usando le parentesi)',
        diff + ' centimetri quadrati', [(b1 * h) + ' centimetri quadrati', ((b1 + b2) * h) + ' centimetri quadrati', Math.round(diff / 2) + ' centimetri quadrati'],
        'Espressione: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' centimetri quadrati.',
        { mode: 'word', trap: 'Necessario usare le parentesi nell\'espressione per semplificare il calcolo' });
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
      return H.mkQ(1, 'Osserva la figura e calcola l\'area di questo triangolo acutangolo:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Area del triangolo = base × altezza ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (ricorda di dividere per 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Osserva la figura e trova l\'area di questo triangolo rettangolo:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'In un triangolo rettangolo i due cateti fanno da base e da altezza (' + t[2] + ' cm è il lato obliquo), area = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Osserva la figura: l\'altezza di questo triangolo ottusangolo è tracciata all\'esterno della figura. Trova la sua area:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Che l\'altezza sia interna al triangolo o sul prolungamento esterno, la formula resta base × altezza ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Unendo due triangoli «congruenti» (identici), quale figura si ottiene sempre, permettendo così di ricavare la formula dell\'area del triangolo?',
        'Parallelogramma', ['Quadrato', 'Trapezio', 'Cerchio'],
        'Ruotando e unendo due triangoli congruenti qualsiasi si ottiene sempre un parallelogramma con la stessa base e la stessa altezza; quindi area del triangolo = area del parallelogramma ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Osserva la figura e calcola l\'area del triangolo (fai attenzione a scegliere l\'altezza perpendicolare):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'L\'altezza perpendicolare alla base di ' + b + ' cm misura ' + h + ' cm, area = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Un triangolo ha la base lunga ' + b + ' centimetri e l\'altezza di ' + h + ' cm. Qual è la sua area in cm²?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Area = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Un fazzoletto triangolare isoscele rettangolo ha entrambi i cateti lunghi ' + s + ' cm. Qual è la sua area in cm²?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Area = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'L\'area di un parallelogramma è ' + pa + ' cm²; qual è l\'area in cm² di un triangolo con «la stessa base e la stessa altezza»?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'L\'area di un triangolo con la stessa base e altezza è la metà di quella del parallelogramma: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'L\'area di un triangolo è ' + ta + ' m²; qual è l\'area in m² di un parallelogramma con la stessa base e la stessa altezza?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'L\'area di un parallelogramma con la stessa base e altezza è il doppio di quella del triangolo: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Quante altezze diverse ha in totale ogni triangolo (corrispondenti ai tre diversi lati presi come base)?',
        '3 lati', ['1 lato', '2 lati', 'Infiniti assi'],
        'Un triangolo ha 3 lati; prendendo ciascun lato come base corrisponde 1 altezza, quindi ci sono 3 altezze in totale.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Secondo la classificazione geometrica della matematica della scuola primaria di Hong Kong, quale delle seguenti affermazioni è «corretta»?',
        'Tutti i triangoli equilateri sono anche triangoli isosceli',
        ['I triangoli equilateri non appartengono ai triangoli isosceli', 'Un triangolo rettangolo ha sempre due altezze esterne', 'Un triangolo ottusangolo non ha altezze'],
        'Il triangolo isoscele è definito come avente «almeno due lati uguali»; poiché il triangolo equilatero ha tre lati uguali, rientra necessariamente nei triangoli isosceli.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Per l\'anniversario della scuola bisogna realizzare ' + n + ' bandierine triangolari identiche, ciascuna con base ' + b + ' cm e alta ' + h + ' cm; quanta stoffa serve in totale in cm²?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Area di ciascuna bandierina = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' bandierine richiedono in totale ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'L\'area di un triangolo è ' + area + ' cm² e la base è ' + b + ' cm; quanto misura la sua altezza in cm? (Attenzione a non dimenticare di moltiplicare per 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Altezza = area × 2 ÷ base = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (errore più frequente: dimenticare di moltiplicare prima per 2!).',
        { mode: 'fill', trap: 'Dimenticanza di moltiplicare per 2 nel calcolo inverso dell\'altezza del triangolo' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Un\'aiuola triangolare ha un\'area di ' + area + ' m² e un\'altezza di ' + h + ' m; quanto misura la sua base in m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Base = area × 2 ÷ altezza = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Dimenticanza di moltiplicare per 2 nel calcolo inverso della base del triangolo' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Tra due rette parallele distanti ' + h + ' cm sono stati disegnati due triangoli entrambi con base di ' + b + ' cm (uno acutangolo e uno ottusangolo). Qual è la differenza tra le aree dei due triangoli in cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'La distanza tra due rette parallele è ovunque uguale; i due triangoli hanno «stessa base e stessa altezza» ed entrambi hanno area ' + area + ' cm², quindi la differenza è 0 cm²!',
        { mode: 'mc', trap: 'Triangoli con stessa base e altezza tra rette parallele hanno area uguale' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Da un foglio rettangolare da disegno lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia il triangolo di area massima possibile; qual è l\'area di questo triangolo in cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Il triangolo più grande ha come base la lunghezza e come altezza la larghezza del rettangolo, quindi la sua area è esattamente la metà di quella del rettangolo: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'L\'area del triangolo massimo inscritto in un rettangolo è la metà' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Un triangolo rettangolo ha i due cateti rispettivamente di ' + t[0] + ' cm e ' + t[1] + ' cm e l\'ipotenusa lunga ' + t[2] + ' cm. Trova quanto misura l\'altezza perpendicolare relativa all\'ipotenusa in cm.',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Calcola prima l\'area dai due cateti = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; altezza relativa all\'ipotenusa = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Metodo dell\'equivalenza delle aree per trovare l\'altezza sull\'ipotenusa' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'La base di un cartello triangolare è ' + bM + ' metri e l\'altezza è ' + hCm + ' cm. Qual è la sua area in cm²?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' cm; area = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Doppio trabocchetto: equivalenza delle unità e divisione per 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Problema con espressione) Da un telo di stoffa rettangolare lungo ' + L + ' cm e largo ' + W + ' cm, si devono ritagliare bandierine a forma di triangolo rettangolo isoscele con entrambi i cateti di ' + side + ' cm (senza poter unire gli avanzi). Quante bandierine si possono ritagliare al massimo?',
        maxFlags + ' bandierine', [(nx * ny) + ' bandierine', Math.floor((L * W) / ((side * side) / 2)) + ' bandierine', (maxFlags + 2) + ' bandierine'],
        'Ogni 2 bandierine formano 1 quadrato di lato ' + side + ' cm! Lungo la lunghezza ci stanno ' + L + ' ÷ ' + side + ' = ' + nx + ' quadrati (avanzano 10 cm, insufficienti), lungo la larghezza ci stanno ' + W + ' ÷ ' + side + ' = ' + ny + ' quadrati (avanzano 8 cm, insufficienti), in totale ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' quadrati, cioè ' + (nx * ny) + ' × 2 = ' + maxFlags + ' bandierine (non dividere mai le aree totali!).',
        { mode: 'word', trap: 'Ritaglio senza unire avanzi (prima forma quadrati, poi arrotonda per difetto su ciascun lato)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Problema con espressione) Da un foglio quadrato per lavoretti di lato ' + S + ' centimetri si taglia via da un angolo un triangolo rettangolo lungo i punti medi dei due lati adiacenti. Qual è l\'area del foglio rimanente in centimetri quadrati?',
        rem + ' centimetri quadrati', [(S * S - cut * cut) + ' centimetri quadrati', triArea + ' centimetri quadrati', (S * S - S) + ' centimetri quadrati'],
        'Area del quadrato = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; entrambi i cateti del triangolo tagliato misurano ' + S + ' ÷ 2 = ' + cut + ' cm, area = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; rimanente = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' centimetri quadrati.',
        { mode: 'word', trap: 'I lati del triangolo tagliato dall\'angolo sono la metà fino al punto medio' });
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
      return H.mkQ(1, 'Osserva la figura e calcola l\'area di questo trapezio:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Area del trapezio = (base minore + base maggiore) × altezza ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Osserva la figura e calcola l\'area del trapezio (fai attenzione a distinguere l\'altezza dal lato obliquo):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'L\'altezza è il segmento perpendicolare alle due basi di ' + h + ' cm (non il lato obliquo di ' + slant + ' cm), area = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapezio rettangolo ha la base minore di ' + top + ' metri, la base maggiore di ' + bot + ' metri e il lato perpendicolare lungo ' + h + ' metri. Qual è la sua area in metri quadrati?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Nel trapezio rettangolo il lato perpendicolare alle basi è proprio l\'altezza: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Capovolgendo e unendo due trapezi identici si può formare un parallelogramma. A che cosa corrisponde la «base» di questo parallelogramma rispetto al trapezio originale?',
        'La somma della base minore e della base maggiore', ['La differenza tra la base maggiore e la base minore', 'Il prodotto della base minore per la base maggiore', 'Solo la base maggiore'],
        'Dopo averli capovolti e uniti, la base del parallelogramma = base minore + base maggiore del trapezio e l\'altezza non cambia; quindi l\'area di un singolo trapezio = (base minore + base maggiore) × altezza ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'La somma della base minore e della base maggiore di un trapezio è ' + sum + ' centimetri e l\'altezza è ' + h + ' cm. Qual è la sua area in cm²?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Sostituisci direttamente l\'intera somma «base minore + base maggiore»: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Un trapezio ha la base minore di ' + top + ' cm, base inferiore di ' + bot + ' cm e alta ' + h + ' cm; qual è la sua area in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Un\'insegna a forma di casetta è composta da un rettangolo in basso (lungo ' + w + ' cm e alta ' + hRect + ' cm) e da un tetto triangolare in alto (con base ' + w + ' cm e alta ' + hRoof + ' cm). Qual è l\'area totale in cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Metodo della scomposizione: rettangolo ' + (w * hRect) + ' + triangolo ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Da un foglio rettangolare lungo ' + bigL + ' cm e largo ' + bigW + ' cm di un cartoncino rettangolare si ritaglia un piccolo rettangolo lungo ' + cutL + ' cm e largo ' + cutW + ' cm; qual è l\'area del cartoncino a forma di L rimanente in cm²?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Metodo del completamento: rettangolo grande - rettangolo mancante all\'angolo = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Un quadrato grande ha il lato di ' + big + ' cm; esattamente al centro viene ritagliato un quadrato piccolo di lato ' + sm + ' cm. Qual è l\'area della cornice rimanente in cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Area della cornice = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Un trapezio è posto orizzontalmente; i due lati paralleli sinistro e destro (le basi) misurano rispettivamente ' + top + ' cm e ' + bot + ' cm e la distanza orizzontale tra i due lati paralleli è ' + h + ' cm. Qual è la sua area in cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Le basi sono la coppia di lati paralleli tra loro, e la distanza perpendicolare tra essi è l\'altezza: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Un esagono è formato unendo due trapezi identici lungo la base maggiore; ciascun trapezio ha la base minore di ' + top + ' cm, base inferiore di ' + bot + ' cm e alta ' + h + ' cm. Qual è l\'area totale dell\'esagono in cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Somma delle aree dei due trapezi identici = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Secondo la definizione del programma di matematica della scuola primaria di Hong Kong, quale delle seguenti caratteristiche possiede un trapezio?',
        'Ha solo una coppia di lati opposti paralleli', ['Ha due coppie di lati opposti paralleli', 'Tutti e quattro i lati devono essere uguali', 'Deve avere due angoli retti'],
        'Nel programma di Hong Kong, per trapezio si intende un quadrilatero con «una sola coppia di lati opposti paralleli» (i parallelogrammi non rientrano nei trapezi).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'L\'area di un trapezio è ' + area + ' cm², la base minore è ' + top + ' cm e la base maggiore è ' + bot + ' cm; quanto misura la sua altezza in cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Altezza = Area × 2 ÷ (base minore + base maggiore) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Dimenticato di moltiplicare per 2 nel calcolo inverso dell\'altezza del trapezio' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'L\'area di un trapezio è ' + area + ' cm² e l\'altezza è ' + h + ' cm e la base maggiore è ' + bot + ' cm, quanto misura la sua base minore in cm?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'base minore + base maggiore = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; base minore = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Dimenticato di sottrarre la base maggiore o di moltiplicare per 2 nel calcolo inverso della base minore' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Il signor Rossi usa una recinzione lunga ' + fence + ' m per recintare un orto a forma di trapezio rettangolo appoggiato a un muro (il lato contro il muro non necessita di recinzione; il lato perpendicolare al muro, cioè l\'altezza, è lungo ' + h + ' m). Qual è l\'area dell\'orto in metri quadrati?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'base minore + base maggiore = lunghezza totale della recinzione - altezza = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; area = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Per un trapezio appoggiato a un muro non serve conoscere singolarmente le due basi' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Da un trapezio con base minore di ' + top + ' cm, base inferiore di ' + bot + ' cm e alta ' + h + ' cm si ritaglia il parallelogramma più grande possibile. Qual è l\'area della parte restante in cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Base del parallelogramma più grande = base minore ' + top + ' cm; la parte restante è un triangolo (base ' + (bot - top) + ' cm e alta ' + h + ' cm), area = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Ritaglio del parallelogramma più grande da un trapezio: resta un triangolo' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Una segheria impila dei tronchi a forma di trapezio: nello strato più alto ci sono ' + top + ' tronchi, ogni strato successivo ne ha 1 in più di quello sopra e lo strato più in basso ne ha ' + bot + ' tronchi, per un totale di ' + layers + ' strati. Quanti tronchi ci sono in totale in questa catasta?',
        tot + ' lati', [((top + bot) * layers) + ' lati', (((top + bot) * (layers - 1)) / 2) + ' lati', (tot + layers) + ' lati'],
        'Totale tronchi = (strato superiore + strato inferiore) × numero di strati ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' zampe.',
        { mode: 'fill', trap: 'Errore comune nel calcolo degli strati di tronchi: sottrarre l\'alto dal basso' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Accostando senza sovrapposizioni due quadrati di lato ' + s1 + ' cm e di lato ' + s2 + ' cm sono appoggiati parzialmente sovrapposti; l\'area della parte sovrapposta è ' + ov + ' cm². Qual è l\'area totale del tavolo coperta dai due fogli in cm²?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Area coperta = somma delle aree dei due quadrati - area sovrapposta (sottratta 1 sola volta) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Area di figure sovrapposte: sovrapposizione sottratta due volte o dimenticata' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Problema con espressione) Una freccia direzionale è formata da un corpo rettangolare (lungo ' + bodyL + ' cm e largo ' + bodyW + ' cm) e da una punta a triangolo isoscele (base ' + headBase + ' cm e alta ' + headH + ' cm) uniti senza sovrapposizioni. Calcola l\'area dell\'intera freccia:',
        ans + ' centimetri quadrati', [(bodyL * bodyW + headBase * headH) + ' centimetri quadrati', (bodyL * headBase) + ' centimetri quadrati', (ans - bodyW) + ' centimetri quadrati'],
        'Corpo rettangolare = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; punta triangolare = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; area totale = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' centimetri quadrati.',
        { mode: 'word', trap: 'Dimenticato di dividere per 2 l\'area del triangolo dopo aver scomposto il poligono composto' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Problema con espressione) Da un cartoncino rettangolare lungo ' + L + ' cm e largo ' + W + ' cm si ritaglia una figura a forma di trapezio con base minore ' + top + ' cm, base inferiore di ' + bot + ' cm e alta ' + W + ' cm. Qual è l\'area totale della carta di scarto rimasta dopo il taglio in centimetri quadrati?',
        leftA + ' centimetri quadrati', [trapA + ' centimetri quadrati', (L * W - (top + bot) * W) + ' centimetri quadrati', (leftA + 10) + ' centimetri quadrati'],
        'Area del rettangolo = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; area del trapezio = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; rimanente = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' centimetri quadrati.',
        { mode: 'word', trap: 'Il problema chiede la carta rimasta e non il trapezio ritagliato' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['it'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Quanto misura lo spigolo di un cubetto il cui volume è esattamente 1 centimetro cubo (1 cm³)?',
        '1 centimetro', ['1 m', '10 centimetri', '1 millimetro'],
        '1 cm × 1 cm × 1 cm = 1 cm³, quindi lo spigolo è lungo 1 centimetro.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Qual è il volume di un grande container a forma di cubo con spigolo di 1 metro?',
        '1 metro cubo (1 m³)', ['1 metro quadrato (1 m²)', '100 centimetri cubi (100 cm³)', '1000 centimetri cubi (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (l\'unità di volume è cubica, non quadrata).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['lo spazio di un\'aula', 'metro cubo (m³)', 'centimetro cubo (cm³)', 'metri quadrati (m²)', 'Centimetri (cm)'],
        ['il volume di una gomma da cancellare', 'centimetro cubo (cm³)', 'metro cubo (m³)', 'centimetri quadrati (cm²)', 'millimetri (mm)'],
        ['il volume di un autobus a due piani', 'metro cubo (m³)', 'centimetro cubo (cm³)', 'metri quadrati (m²)', 'chilometri (km)'],
        ['il volume di un brick per bevande', 'centimetro cubo (cm³)', 'metro cubo (m³)', 'centimetri quadrati (cm²)', 'Metri (m)']
      ]);
      return H.mkQ(1, 'Per misurare « ' + pack[0] + ' », quale tra le seguenti unità di misura è più adatta?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Per grandi spazi (aule, autobus, container) si usa il metro cubo (m³); per piccoli oggetti (gomme, astucci, brick per bevande) si usa il centimetro cubo (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Un solido è costruito con cubetti da 1 cm³: lo strato inferiore ha ' + l1 + ' cubetti e lo strato superiore ha ' + l2 + ' cubetti. Qual è il volume di questo solido in cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Somma degli strati: ' + l1 + ' + ' + l2 + ' = ' + tot + ' cubetti = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Un solido a tre strati formato da cubetti da 1 cm³ ha, dal basso verso l\'alto, rispettivamente ' + l1 + ' cubetti, ' + l2 + ' cubetti e ' + l3 + ' cubetti. Qual è il volume totale in cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Volume totale = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' e ' + p[1] + ' hanno usato ciascuno ' + n + ' cubetti da 1 cm³: ' + p[0] + ' ha costruito un parallelepipedo e ' + p[1] + ' ha costruito una scalinata. Il solido di chi ha un volume maggiore?',
        'Sono uguali, entrambi sono ' + n + ' cm³', [p[0] + ' ha il volume maggiore', p[1] + ' ha il volume maggiore', 'Non si possono confrontare'],
        'Finché il numero di cubetti da 1 cm³ usati è lo stesso e non si sovrappongono, qualunque sia la disposizione il volume è sempre ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Costruendo un parallelepipedo con cubetti da 1 cm³: si mettono ' + r + ' cubetti per fila, su ' + c + ' file per formare uno strato, impilando in totale ' + h + ' strati. Qual è il volume in cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Ogni strato ha ' + r + ' × ' + c + ' = ' + (r * c) + ' cubetti; in totale ' + h + ' strati = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Ogni cubetto ha un volume di 8 cm³; usando ' + n + ' cubetti di questo tipo per formare un solido, qual è il volume totale in cm³?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Volume totale = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Ora ci sono ' + cur + ' cubetti da 1 cm³; quanti cubetti bisogna aggiungere come minimo per costruire un cubo pieno di spigolo ' + side + ' cm?',
        need + ' pallini', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' pallini', full + ' pallini', (need + 2) + ' pallini'],
        'Un cubo di spigolo ' + side + ' cm richiede in totale ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' cubetti; ne mancano ancora ' + full + ' − ' + cur + ' = ' + need + ' pallini.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Il solido A è formato da ' + v1 + ' cubetti da 1 cm³, mentre il solido B è formato da ' + v2 + ' cubetti da 1 cm³. Di quanti cm³ il volume di B è maggiore di quello di A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Differenza = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Un prisma pieno è formato da ' + layer + ' cubetti da 1 cm³ per strato e ha in totale ' + h + ' strati. Qual è il volume totale in cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Volume totale = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Quale delle seguenti descrizioni indica il «volume» di un oggetto?',
        'La quantità di spazio occupata dal libro', ['La grandezza della copertina del libro', 'La lunghezza totale dei quattro lati della copertina del libro', 'Il peso del libro'],
        'Lo spazio occupato da un oggetto si chiama «volume»; la grandezza della superficie è l\'area e la lunghezza del contorno è il perimetro.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' metri cubi (' + m3 + ' m³) a quanti centimetri cubi (cm³) equivalgono? (Attenzione: il fattore di conversione non è 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, quindi 1 m³ = 100 × 100 × 100 = 1,000,000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Errore nella conversione da m³ a cm³ usando 100 o 1000 invece di 1,000,000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Un solido pieno a due strati è formato da cubetti da 1 cm³ (nessun cubetto sospeso): lo strato superiore ha ' + top + ' cubetti e, guardando dall\'alto, nello strato inferiore si vedono «scoperti» ' + visibleBase + ' cubetti. Qual è il volume totale di questo solido in cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Sotto i ' + top + ' cubetti superiori ci sono sicuramente nascosti ' + top + ' cubetti dello strato inferiore! Quindi lo strato inferiore ha in totale ' + visibleBase + ' + ' + top + ' = ' + base + ' cubetti; volume totale = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Dimenticato di contare i cubetti dello strato inferiore nascosti dallo strato superiore' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Da un blocco a forma di parallelepipedo di dimensioni 4×4× ' + Hh + ' (unità: cm), viene scavato al centro da cima a fondo un foro passante di dimensioni 2×2× ' + Hh + ' cm. Qual è il volume del blocco restante in cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Blocco intero = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; parte scavata = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; restante = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Dimenticato di moltiplicare per l\'altezza il foro passante' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Una scala piena a 3 gradini è costruita con cubetti da 1 cm³: ogni gradino è largo ' + w + ' cubetti; il 1° gradino è alto 1 cubetto, il 2° è alto 2 cubetti e il 3° è alto 3 cubetti. Qual è il volume totale in cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Ogni sezione laterale ha 1 + 2 + 3 = 6 cubetti, ed è larga ' + w + ' sezioni; volume totale = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Dimenticato di contare i cubetti interni di supporto dei gradini' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Confronta «0.5 metri cubi» e «50,000 centimetri cubi»: quale volume è maggiore?',
        '0.5 metri cubi è maggiore', ['50,000 centimetri cubi è maggiore', 'Sono uguali', 'Non si possono confrontare'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, che è 10 volte 50,000 cm³!',
        { mode: 'mc', trap: 'Errore comune: pensare che 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Usando ' + cnt + ' cubetti «con spigolo di 2 cm» vengono uniti per formare un solido. Qual è il volume totale di questo solido in cm³? (Attenzione al volume di ogni cubetto!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volume di ogni cubo con spigolo di 2 cm = 2 × 2 × 2 = 8 cm³; volume totale = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Volume del cubo di spigolo 2 cm calcolato erroneamente come 2 o 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Problema con espressione) Con cubetti di spigolo ' + side + ' cm impilati verso l\'alto su una base a griglia 2×2, il numero di cubetti nelle quattro caselle è rispettivamente ' + a + ' cubetti, ' + b + ' cubetti, ' + c + ' cubetti e ' + d + ' cubetti. Qual è il volume totale dell\'intero solido in centimetri cubi?',
        ans + ' centimetri cubi', [sum + ' centimetri cubi', (sum * side) + ' centimetri cubi', (ans + unitVol) + ' centimetri cubi'],
        'Numero totale di cubetti = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' cubetti; volume di ogni cubetto = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; volume totale = ' + sum + ' × ' + unitVol + ' = ' + ans + ' centimetri cubi.',
        { mode: 'word', trap: 'Impilamento su più caselle e moltiplicazione per il volume del singolo cubetto' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Problema con espressione) Leonardo ha già ' + have + ' cubetti di legno da 1 cm³ e vuole comprarne altri per costruire un cubo pieno di 3 cm × 3 cm × 3 cm. Se ogni cubetto costa ' + price.toFixed(1) + ' euro, quanto deve spendere come minimo?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Per il cubo grande servono 3 × 3 × 3 = 27 cubetti; bisogna comprarne altri 27 - ' + have + ' = ' + need + ' cubetti; spesa = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' euro.',
        { mode: 'word', trap: 'Completare il cubo calcolando la differenza e poi moltiplicare per il prezzo unitario' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Osserva la figura e calcola il volume di questo parallelepipedo:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Volume del parallelepipedo = lunghezza × larghezza × altezza = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Una scatola regalo a forma di cubo ha lo spigolo di ' + s + ' cm. Qual è il suo volume in cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Volume del cubo = spigolo × spigolo × spigolo = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (non calcolare per errore la superficie totale 6×spigolo² o spigolo×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Un serbatoio d\'acqua a forma di parallelepipedo ha l\'area di base di ' + baseA + ' cm² e l\'altezza è ' + Hh + ' cm. Qual è il suo volume in cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volume = area di base × altezza = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Una cassa di legno a forma di parallelepipedo ha un volume di ' + vol + ' cm³, la lunghezza è ' + L + ' cm, la larghezza è ' + W + ' cm; quanto misura la sua altezza in cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Altezza = volume ÷ lunghezza ÷ larghezza = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Un blocchetto a forma di parallelepipedo ha un volume di ' + vol + ' cm³ e un\'area di base di ' + baseA + ' cm². Qual è la sua altezza in cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Altezza = volume ÷ area di base = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Un cubo ha un volume di ' + vol + ' cm³. Quanto misura il suo spigolo in cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Poiché ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', quindi lo spigolo del cubo è ' + s + ' cm (non dividere il volume per 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Un container a forma di parallelepipedo è lungo ' + L + ' m e largo ' + W + ' m, alto ' + Hh + ' metri. Qual è il suo volume in metri cubi?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Un parallelepipedo è lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm. Calcola il suo volume:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Una faccia di un cubo ha un\'area di ' + faceA + ' cm². Qual è il suo volume in cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Poiché ' + s + ' × ' + s + ' = ' + faceA + ', quindi lo spigolo è ' + s + ' cm; volume = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Il cubo A ha lo spigolo di ' + s + ' cm, mentre il parallelepipedo B è lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm. Qual è la differenza tra i due volumi in cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; differenza = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Unendo 2 mattoni identici lunghi ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm, qual è il volume totale in cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volume di un mattone = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; in totale per due mattoni: ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Il perimetro di base di un cubo è ' + perim + ' cm. Qual è il suo volume in cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Lato = ' + perim + ' ÷ 4 = ' + s + ' cm; volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'L\'interno di una scatola a forma di parallelepipedo è lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm. Quanti cubetti di spigolo ' + s + ' cm possono entrarci al massimo? (I cubetti non si possono tagliare)',
        exact + ' pallini', [wrong + ' pallini', (nx * ny) + ' pallini', (exact + nx) + ' pallini'],
        'Bisogna arrotondare per difetto su ogni lato: in lunghezza entrano ' + nx + ' cubetti (avanza 1 cm), in larghezza ' + ny + ' cubetti, in altezza ' + nz + ' cubetti; al massimo entrano ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' cubetti (non si può dividere il volume totale!).',
        { mode: 'fill', trap: 'Inserimento di cubetti con arrotondamento per ogni dimensione' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Se si porta lo spigolo di un cubo a ' + k + ' volte quello originale, quante volte diventa il suo volume?',
        mult + ' volte', [k + ' volte', (k * k) + ' volte', (k * 6) + ' volte'],
        'Nuovo volume = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, cioè ' + mult + ' volte quella iniziale!',
        { mode: 'mc', trap: 'Errore nel pensare che moltiplicando lo spigolo per k il volume si moltiplichi solo per k' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Da un blocco di legno a forma di parallelepipedo lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + s + ' cm, si ritaglia il cubo più grande possibile. Qual è il volume del legno rimanente in cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Lo spigolo del cubo massimo è limitato dal lato più corto di ' + s + ' cm, volume = ' + s + '³ = ' + cube + ' cm³; restante = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Lo spigolo del cubo massimo corrisponde al lato più corto' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Una trave di legno a forma di parallelepipedo è lunga ' + L_m + ' m e largo ' + W_cm + ' centimetri e altezza ' + H_cm + ' centimetri. Qual è il suo volume in centimetri cubi?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' centimetri; volume = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Unità di misura delle tre dimensioni del parallelepipedo non uniformate' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Rimodellando un blocco di plastilina a forma di parallelepipedo lungo ' + (L1 * scale) + ' cm e largo ' + W1 + ' cm e alta ' + H1 + ' cm in un nuovo parallelepipedo lungo ' + (L2 * scale) + ' cm e largo ' + W2 + ' cm, qual è l\'altezza del nuovo parallelepipedo in cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Volume invariato = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; nuova altezza = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Calcolo dell\'altezza inversa con conservazione del volume' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Una cassa di legno spessa «senza coperchio» è lunga esternamente ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm e lo spessore delle assi è di ' + t + ' cm. Qual è la capacità interna della cassa in cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Lunghezza interna = ' + L + ' − 2 = ' + inL + ' cm, larghezza interna = ' + W + ' − 2 = ' + inW + ' cm; poiché è «senza coperchio», l\'altezza interna si riduce solo dello spessore del fondo (1 strato): ' + Hh + ' − 1 = ' + inH + ' cm; capacità = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Cassa spessa senza coperchio: dall\'altezza si sottrae lo spessore 1 sola volta' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Problema con espressione) Una scultura in pietra massiccia a forma di L può essere vista come un grande parallelepipedo lungo ' + bigL + ' cm e largo ' + bigW + ' cm e alta ' + bigH + ' cm dalla cui parte superiore laterale è stato tolto un parallelepipedo più piccolo lungo ' + cutL + ' cm e largo ' + bigW + ' cm e alta ' + cutH + ' cm. Calcola il volume della scultura:',
        ans + ' centimetri cubi', [(bigL * bigW * bigH) + ' centimetri cubi', (bigL * bigW * bigH + cutL * bigW * cutH) + ' centimetri cubi', (ans - cutL * cutH) + ' centimetri cubi'],
        'Metodo per sottrazione: parallelepipedo grande - parallelepipedo tolto = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' centimetri cubi.',
        { mode: 'word', trap: 'Solidi composti: completamento e sottrazione' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Problema con espressione) Un parallelepipedo a base quadrata, tagliando ' + dh + ' cm dalla sua altezza, diventa esattamente un cubo di spigolo ' + s + ' cm. Qual era il volume iniziale del parallelepipedo in centimetri cubi?',
        origVol + ' centimetri cubi', [(s * s * s) + ' centimetri cubi', dVol + ' centimetri cubi', (origVol + s * s) + ' centimetri cubi'],
        'I lati della base del parallelepipedo iniziale misurano entrambi ' + s + ' cm, l\'altezza iniziale = ' + s + ' + ' + dh + ' = ' + origH + ' cm; volume iniziale = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' centimetri cubi.',
        { mode: 'word', trap: 'Ricostruire prima l\'altezza iniziale e poi calcolare il volume iniziale' });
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
      return H.mkQ(1, 'Osserva lo sviluppo piano del cubo nella figura: dopo averlo piegato a cubo, quale faccia è opposta a « ' + letters[2] + ' »?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Nella stessa fila dritta, le facce separate da un quadrato sono opposte: « ' + letters[2] + ' » e « ' + letters[4] + ' » è separata da « ' + letters[3] + ' », quindi sono opposte.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Osserva lo sviluppo piano del cubo nella figura: dopo averlo piegato a cubo, quale faccia è opposta a « ' + nums[0] + ' »?',
        nums[5], [nums[1], nums[2], nums[4]],
        'Nello sviluppo piano di tipo 1-4-1, le due facce nella riga superiore e nella riga inferiore (' + nums[0] + ' e ' + nums[5] + ') una volta piegate sono sempre opposte (sopra e sotto).',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Quante facce, quanti spigoli e quanti vertici ha in totale un cubo?',
        '6 facce, 12 spigoli, 8 vertici',
        ['6 facce, 8 spigoli, 12 vertici', '8 facce, 12 spigoli, 6 vertici', '6 facce, 12 spigoli, 6 vertici'],
        'Sia il cubo sia il parallelepipedo hanno 6 facce, 12 spigoli e 8 vertici.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Riguardo alle 6 facce di un parallelepipedo, quale delle seguenti affermazioni è «corretta»?',
        'Al massimo 2 facce opposte possono essere quadrati, mentre le altre 4 facce sono rettangoli',
        ['Tutte e 6 le facce devono essere rettangoli diversi', 'Al massimo 1 sola faccia può essere un quadrato', 'Possono esserci esattamente 4 facce quadrate e 2 facce rettangolari'],
        'Un parallelepipedo può avere tutte e 6 le facce rettangolari, oppure 2 facce opposte quadrate e 4 facce laterali rettangolari uguali; se ci sono 4 facce quadrate diventa per forza un cubo (tutte e 6 le facce quadrate).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Per piegare un filo di ferro e formare lo scheletro di un cubo di spigolo ' + s + ' centimetri, quanti centimetri di filo servono al minimo?',
        (s * 12) + ' centimetri', [(s * 6) + ' centimetri', (s * 8) + ' centimetri', (s * 4) + ' centimetri'],
        'Il cubo ha 12 spigoli di uguale lunghezza, lunghezza totale = ' + s + ' × 12 = ' + (s * 12) + ' centimetri.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Costruendo con cannucce e plastilina lo scheletro di un parallelepipedo lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm, qual è la lunghezza totale di tutti gli spigoli in cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Il parallelepipedo ha 4 spigoli per lunghezza, 4 per larghezza e 4 per altezza: lunghezza totale = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Osserva lo sviluppo piano del cubo di tipo 2-3-1 nella figura: dopo averlo piegato a cubo, quale faccia è opposta a « ' + ch[2] + ' »?',
        ch[4], [ch[0], ch[1], ch[3]],
        'Nella fila orizzontale centrale « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' », le facce separate da un quadrato « ' + ch[2] + ' » e « ' + ch[4] + ' » sono opposte.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Est', 'Sud', 'Ovest', 'Nord', 'Sopra', 'Sotto']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'La figura mostra uno sviluppo piano del cubo a scala di tipo 2-2-2: dopo averlo piegato a cubo, quale faccia è opposta a « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Nella forma a scala, secondo la regola degli estremi a Z: « ' + ch[0] + ' » è opposta a « ' + ch[3] + '", "' + ch[1] + ' » è opposta a « ' + ch[4] + '", "' + ch[2] + ' » è opposta a « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Escludendo le ripetizioni per rotazione e ribaltamento, quanti sviluppi piani diversi ha in totale un cubo?',
        '11 tipi', ['6 modi', '8 tipi', '12 tipi'],
        'Il cubo ha in totale 11 sviluppi piani: tipo 1-4-1 (6), tipo 2-3-1 (3), tipo 2-2-2 (1) e tipo 3-3 (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Una corda lunga ' + tot + ' cm di filo di ferro bastano esattamente per formare lo scheletro di un cubo. Quanto misura lo spigolo di questo cubo in cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Il cubo ha 12 spigoli, spigolo = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Riguardo alla relazione tra cubo e parallelepipedo, quale frase è «corretta»?',
        'Il cubo è un parallelepipedo speciale', ['Il parallelepipedo è un cubo speciale', 'Il cubo ha più spigoli del parallelepipedo', 'Il cubo ha meno vertici del parallelepipedo'],
        'Il cubo soddisfa tutte le condizioni del parallelepipedo (6 facce rettangolari, facce opposte uguali) e inoltre ha lunghezza = larghezza = altezza, quindi il cubo è un parallelepipedo speciale.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Per costruire con degli stecchini un parallelepipedo lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm, quanti stecchini servono per ciascuna delle tre lunghezze?',
        '4 per tipo, 12 in totale', ['2 per tipo, 6 in totale', '3 per tipo, 9 in totale', '6 per tipo, 18 in totale'],
        'Un parallelepipedo ha 3 gruppi di spigoli paralleli (lunghezza, larghezza, altezza), con 4 spigoli per gruppo, per un totale di 12 spigoli.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'La figura è composta da 6 quadrati uguali. Si può piegare per formare un cubo completo? Perché?',
        'No, perché nella figura è presente un blocco 2×2 che si sovrapporrebbe',
        ['Sì, perché ci sono esattamente 6 quadrati', 'No, perché manca una faccia', 'Sì, dopo aver piegato, 1 e 6 sono opposti'],
        'Se compare uno schema a «griglia 2×2», a «U» o a «5 in fila», piegandolo alcune facce si sovrappongono sempre e non si può formare un cubo!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Riconoscere falsi sviluppi piani a griglia 2×2' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'In un dado standard la somma dei punti su due facce opposte è sempre 7. Osserva lo sviluppo piano nella figura: quale numero va scritto sulla faccia con «?»?',
        '6', ['1', '4', '2'],
        '«?» e «1» sono separati da un quadrato nella riga orizzontale, quindi sono facce opposte: «?» = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Deduzione con somma delle facce opposte uguale a 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'La figura mostra lo sviluppo piano di una scatola cubica «senza coperchio» (a croce, 5 quadrati). Dopo averla piegata, quale faccia è la «base» (senza faccia opposta)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' opposto a ' + ch[4] + '，' + ch[1] + ' opposto a ' + ch[3] + ', quello al centro « ' + ch[2] + ' » non ha una faccia opposta ed è la base della scatola senza coperchio!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Trovare l\'unica base in un cubo senza coperchio' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Con adesivi rettangolari di lunghezza ' + tot + ' cm di filo di ferro bastano esattamente per formare lo scheletro di un parallelepipedo; sapendo che la lunghezza è ' + L + ' cm e largo ' + W + ' cm; quanto misura la sua altezza in cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Un gruppo (lunghezza + larghezza + altezza) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; altezza = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (errore più frequente: dimenticare di dividere prima per 4!).',
        { mode: 'fill', trap: 'Calcolare l\'altezza dalla somma degli spigoli del parallelepipedo dimenticando di dividere prima per 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Per un pacco regalo a forma di parallelepipedo lungo ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm legato con un nastro a croce (a croce sia sotto sia sopra), usando per il fiocco altri ' + bow + ' cm, quanti cm di nastro servono in tutto?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'La legatura a croce passa per 2 lunghezze, 2 larghezze e 4 altezze! Lunghezza totale = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Nastro a croce sul pacco: l\'altezza viene percorsa 4 volte' });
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
      return H.mkQ(2, 'Osserva lo sviluppo piano del cubo nella figura: dopo averlo piegato, rispetto a « ' + ch[0] + ' »?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Prima abbina le facce opposte nella colonna verticale: ' + ch[2] + ' opposto a ' + ch[4] + '; ali superiore e inferiore: ' + ch[1] + ' opposto a ' + ch[5] + '; i restanti ' + ch[0] + ' è per forza opposto a ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Trovare le facce opposte con il percorso a Z' });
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
      return H.mkQ(3, '(Problema con espressione) Si smonta lo scheletro in filo di ferro di un parallelepipedo lungo ' + pack[0] + ' cm e largo ' + pack[1] + ' cm e alta ' + pack[2] + ' cm e si usa tutto il filo per piegarlo di nuovo a formare lo scheletro di un cubo. Qual è il volume di questo cubo in centimetri cubi?',
        vol + ' centimetri cubi', [(pack[0] * pack[1] * pack[2]) + ' centimetri cubi', (tot) + ' centimetri cubi', (s * s * 6) + ' centimetri cubi'],
        'Lunghezza totale del filo = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; spigolo del cubo = ' + tot + ' ÷ 12 = ' + s + ' cm; volume del cubo = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' centimetri cubi.',
        { mode: 'word', trap: 'Conservazione degli spigoli (non del volume) per calcolare il nuovo volume' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Problema con espressione) A educazione artistica bisogna costruire una scatola a forma di parallelepipedo con coperchio lunga ' + L + ' cm e largo ' + W + ' cm e alta ' + Hh + ' cm (senza contare le linguette); quanti centimetri quadrati di cartoncino servono almeno per ritagliare lo sviluppo piano?',
        surf + ' centimetri quadrati', [(L * W + W * Hh + L * Hh) + ' centimetri quadrati', (L * W * Hh) + ' centimetri quadrati', (surf - L * W) + ' centimetri quadrati'],
        'Le 6 facce sono uguali a due a due: area = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' centimetri quadrati.',
        { mode: 'word', trap: 'Dimenticare di moltiplicare per 2 nell\'area totale dello sviluppo del parallelepipedo' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'triangolare', 4: 'quadrangolare', 5: 'pentagonale', 6: 'esagonale', 7: 'ettagonale', 8: 'ottagonale', 9: 'ennagonale', 10: 'decagonale' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)» quanti vertici ha in tutto?',
        (2 * n) + ' mele', [(n + 1) + ' mele', (3 * n) + ' mele', (n + 2) + ' mele'],
        'Un prisma a base n-gonale ha n vertici su ciascuna delle due basi, in totale 2n = 2 × ' + n + ' = ' + (2 * n) + ' vertici.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)» quanti spigoli ha in tutto?',
        (3 * n) + ' lati', [(2 * n) + ' lati', (n + 2) + ' lati', (3 * n + 1) + ' lati'],
        'Un prisma a base n-gonale ha n spigoli sulla base superiore, n su quella inferiore e n spigoli laterali, in totale 3n = 3 × ' + n + ' = ' + (3 * n) + ' spigoli.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (prisma)» quante facce ha in tutto?',
        (n + 2) + ' mele', [(n + 1) + ' mele', (2 * n) + ' mele', n + ' mele'],
        'Un prisma a base n-gonale ha 2 basi + n facce laterali = ' + n + ' + 2 = ' + (n + 2) + ' facce.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (piramide)» quanti vertici ha in tutto?',
        (n + 1) + ' mele', [(2 * n) + ' mele', n + ' mele', (n + 2) + ' mele'],
        'Una piramide a base n-gonale ha n vertici sulla base + 1 vertice in cima = ' + n + ' + 1 = ' + (n + 1) + ' vertici.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (piramide)» quanti spigoli ha in tutto?',
        (2 * n) + ' lati', [(3 * n) + ' lati', (n + 1) + ' lati', (2 * n + 1) + ' lati'],
        'Una piramide a base n-gonale ha n spigoli di base + n spigoli laterali = 2 × ' + n + ' = ' + (2 * n) + ' spigoli.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Un « ' + PRISM_NAMES[n] + ' (piramide)» quante facce ha in tutto?',
        (n + 1) + ' mele', [(n + 2) + ' mele', (2 * n) + ' mele', n + ' mele'],
        'Una piramide a base n-gonale ha 1 base + n facce laterali triangolari = ' + n + ' + 1 = ' + (n + 1) + ' facce.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Che forma hanno tutte le «facce laterali» di un prisma retto?',
        'Rettangolo (o quadrato)', ['Triangolo', 'Trapezio', 'Cerchio'],
        'Tutte le facce laterali di un prisma retto sono rettangoli (quadrati in casi particolari), mentre tutte le facce laterali di una piramide sono triangoli.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Che forma hanno tutte le «facce laterali» di una piramide?',
        'Triangolo', ['Rettangolo', 'Parallelogramma', 'Pentagono'],
        'Le facce laterali di una piramide convergono tutte in un unico vertice, quindi ogni faccia laterale è sempre un triangolo.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Un prisma ha in tutto ' + (n + 2) + ' facce: che tipo di prisma è?',
        PRISM_NAMES[n] + ' (prisma)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (prisma)', PRISM_NAMES[n - 1] + ' (prisma)', PRISM_NAMES[n] + ' (piramide)'],
        'Numero di facce del prisma = n + 2, quindi i lati della base sono n = ' + (n + 2) + ' − 2 = ' + n + ', quindi è ' + PRISM_NAMES[n] + ' (prisma).', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Una piramide ha in tutto ' + (2 * n) + ' spigoli: che tipo di piramide è?',
        PRISM_NAMES[n] + ' (piramide)', [PRISM_NAMES[Math.min(10, n + 1)] + ' (piramide)', PRISM_NAMES[Math.max(3, n - 1)] + ' (piramide)', PRISM_NAMES[n] + ' (prisma)'],
        'Numero di spigoli della piramide = 2n, quindi i lati della base sono n = ' + (2 * n) + ' ÷ 2 = ' + n + ', quindi è ' + PRISM_NAMES[n] + ' (piramide).', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisma ha in tutto ' + (3 * n) + ' spigoli: che poligono è la base di questo prisma?',
        n + ' lati (poligono)', [(n + 2) + ' lati (poligono)', (n - 1) + ' lati (poligono)', (2 * n) + ' lati (poligono)'],
        'Numero di spigoli del prisma = 3n, lati della base = ' + (3 * n) + ' ÷ 3 = ' + n + ', cioè ' + n + ' lati (poligono).', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Un prisma ha in tutto ' + (2 * n) + ' vertici: quante facce ha in tutto?',
        (n + 2) + ' mele', [(n + 1) + ' mele', (2 * n) + ' mele', (3 * n) + ' mele'],
        'Vertici = 2n → n = ' + n + '; facce = n + 2 = ' + (n + 2) + ' mele.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Quale delle seguenti figure solide ha «tutte le facce (compresa la base)» a forma di triangolo?',
        'piramide a base triangolare', ['prisma a base triangolare', 'piramide a base quadrangolare', 'prisma a base quadrangolare'],
        'La piramide triangolare ha la base e le 3 facce laterali tutte triangolari (4 facce triangolari in totale); la piramide quadrangolare ha per base un quadrilatero e il prisma triangolare ha facce laterali rettangolari.',
        { mode: 'mc', trap: 'Confondere la forma delle facce tra prisma triangolare e piramide triangolare' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Quale dei seguenti numeri «non può» essere il numero totale di spigoli di nessun prisma?',
        bad + ' lati', ['12 assi', '15 spigoli', '18 spigoli'],
        'Il numero totale di spigoli di qualsiasi prisma a base n-gonale è 3n, quindi è sempre un multiplo di 3, mentre ' + bad + ' non è divisibile per 3!',
        { mode: 'mc', trap: 'Il numero di spigoli di un prisma è sempre un multiplo di 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Una figura solida ha ' + v + ' facce e ' + v + ' vertici (il numero di facce è uguale al numero di vertici). Che solido è?',
        PRISM_NAMES[v - 1] + ' (piramide)', [PRISM_NAMES[v] + ' (piramide)', PRISM_NAMES[v - 2] + ' (prisma)', PRISM_NAMES[v - 1] + ' (prisma)'],
        'Solo nella piramide il numero di facce (n + 1) è uguale al numero di vertici (n + 1)! n = ' + v + ' − 1 = ' + (v - 1) + ', quindi è ' + PRISM_NAMES[v - 1] + ' (piramide).',
        { mode: 'mc', trap: 'Nella piramide il numero di facce è uguale a quello dei vertici (sottrai 1 per i lati della base)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '(prisma)' : '(piramide)');
      return H.mkQ(2, 'A lavoretti si usano palline di plastilina per i vertici e bastoncini per gli spigoli per costruire lo scheletro di « ' + name + ' »: quanti pezzi servono in totale tra palline di plastilina e bastoncini?',
        (balls + sticks) + ' pezzi', [sticks + ' pezzi', balls + ' pezzi', (balls + sticks + n) + ' pezzi'],
        name + ' Servono palline di plastilina (vertici) ' + balls + ' + bastoncini (spigoli) ' + sticks + ' = ' + (balls + sticks) + ' pezzi.',
        { mode: 'fill', trap: 'Trovare il numero totale di palline di plastilina e bastoncini' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'In un prisma gli spigoli sono più dei vertici di ' + n + ': quante facce ha in tutto questo prisma?',
        (n + 2) + ' mele', [(n + 1) + ' mele', (2 * n) + ' mele', n + ' mele'],
        'Spigoli del prisma - vertici = 3n - 2n = n, quindi n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), facce = ' + n + ' + 2 = ' + (n + 2) + ' !',
        { mode: 'fill', trap: 'Trovare i lati della base dalla differenza tra spigoli e vertici e poi le facce' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Quanti lati dritti ha un ' + PRISM_NAMES[n] + ' (prisma) e ' + PRISM_NAMES[n] + ' (piramide): qual è la differenza nel «numero totale di spigoli»?',
        n + ' lati', [(n + 1) + ' lati', (2 * n) + ' lati', (n - 1) + ' lati'],
        PRISM_NAMES[n] + ' (prisma) ha ' + (3 * n) + ' spigoli, ' + PRISM_NAMES[n] + ' (piramide) ha ' + (2 * n) + ' spigoli; differenza: ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' zampe.',
        { mode: 'fill', trap: 'Confondere le formule degli spigoli di prisma e piramide' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Problema con espressione) La somma di vertici, spigoli e facce di un prisma è ' + tot + '. Che prisma è? Quanti spigoli ha in tutto?',
        PRISM_NAMES[n] + ' (prisma), ' + (3 * n) + ' spigoli',
        [PRISM_NAMES[n + 1] + ' (prisma), ' + (3 * (n + 1)) + ' spigoli', PRISM_NAMES[n - 1] + ' (prisma), ' + (3 * (n - 1)) + ' spigoli', PRISM_NAMES[n] + ' (piramide), ' + (2 * n) + ' spigoli'],
        'Prisma: vertici + spigoli + facce = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' (prisma)), spigoli = 3 × ' + n + ' = ' + (3 * n) + ' zampe.',
        { mode: 'word', trap: 'Usare 6n + 2 per risalire al prisma' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Problema con espressione) Si appoggia la base di ' + PRISM_NAMES[n] + ' (piramide) facendola combaciare perfettamente con la faccia superiore di un ' + PRISM_NAMES[n] + ' (prisma) con la stessa base, formando una torretta. Quante facce esterne esposte ha in tutto questa torretta? Quanti spigoli ha in tutto?',
        faces + ' facce, ' + edges + ' spigoli',
        [(2 * n + 3) + ' facce, ' + (5 * n) + ' spigoli', (2 * n + 1) + ' facce, ' + (5 * n) + ' spigoli', (2 * n + 2) + ' facce, ' + edges + ' spigoli'],
        'Dopo l\'unione le 2 facce combacianti restano nascoste: facce = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' facce; i ' + n + ' spigoli di base coincidenti si contano una sola volta: spigoli = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' zampe.',
        { mode: 'word', trap: 'Nell\'unione di solidi bisogna sottrarre le facce nascoste e gli spigoli coincidenti' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 90° in senso orario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Tra 8 direzioni ogni passo adiacente è di 45°; girare di 90° in senso orario significa 2 passi: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 90° in senso antiorario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Girare di 90° in senso antiorario significa 2 passi indietro: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 45° in senso orario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Ogni rotazione di 45° equivale a 1 passo: da ' + DIRS8[start] + ' girando di 1 passo in senso orario si ottiene ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 45° in senso antiorario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Girare di 45° in senso antiorario significa 1 passo indietro: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 135° in senso orario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 passi: da ' + DIRS8[start] + ' contando 3 passi in senso orario si arriva a ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », dopo aver girato di 135° in senso antiorario, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° equivale a 3 passi: da ' + DIRS8[start] + ' contando 3 passi in senso antiorario si arriva a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'L\'ago della bussola puntava inizialmente verso « ' + DIRS8[start] + ' », verso quale direzione punterà dopo una rotazione di 180° (mezzo giro)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Ruotare di 180° significa spostarsi di 4 posizioni, puntando esattamente nella direzione opposta: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Qual è la direzione opposta a « ' + DIRS8[start] + ' », qual è la direzione esattamente opposta?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Est è opposto a Ovest e Sud è opposto a Nord, quindi ' + DIRS8[start] + ' ha come direzione opposta ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Rivolto verso « ' + DIRS8[start] + ' », dopo aver ruotato in senso orario di 3 angoli retti (270°), verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Ruotare in senso orario di 270° (6 posizioni) equivale a ruotare in senso antiorario di 90° (2 posizioni), quindi è rivolto verso ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Partendo da « ' + DIRS8[start] + ' » ruotando in senso orario fino a « ' + DIRS8[end] + ' », di quanti gradi ha ruotato in totale?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Da ' + DIRS8[start] + ' contando in senso orario fino a ' + DIRS8[end] + ' si passano in totale ' + steps + ' quadretti: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Rivolto verso « ' + DIRS8[start] + ' » in piedi; sentito il comando «gira a ' + (right ? 'destra' : 'sinistra') + ' » (rotazione di 90°), verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Girare a destra = ruotare in senso orario di 90°; girare a sinistra = ruotare in senso antiorario di 90°, quindi è rivolto verso ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Il robot era originariamente rivolto verso « ' + DIRS8[start] + ' », dopo una rotazione in senso orario di 225°, verso quale direzione è rivolto ora?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 posizioni; partendo da ' + DIRS8[start] + ' contando 5 posizioni in senso orario si arriva a ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Sulla mappa, ' + pl[0] + ' Tra ' + pl[1] + ' di « ' + DIRS8[d] + ' ». Quindi, ' + pl[1] + ' Tra ' + pl[0] + ' in quale direzione?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'cambiando il punto di osservazione da « ' + pl[1] + ' » a « ' + pl[0] + ' », la direzione sarà esattamente opposta: ' + DIRS8[d] + ' ha come opposto ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Scambiando il punto di riferimento la direzione si inverte' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' ha ruotato in senso orario di ' + deg + ' ° e ora è rivolto verso « ' + DIRS8[end] + ' ». Verso quale direzione era rivolto «all\'inizio»?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Per trovare la direzione iniziale bisogna «ruotare nel senso opposto»: da ' + DIRS8[end] + ' ruotare in senso antiorario di ' + deg + '°(' + steps + ' posizioni), tornando verso ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Errore nel risalire alla direzione iniziale ruotando nello stesso senso' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' guardava inizialmente verso « ' + DIRS8[start] + ' », prima ruota in senso orario di ' + (s1 * 45) + ' °, poi ruota in senso antiorario di ' + (s2 * 45) + ' °. Alla fine verso quale direzione è rivolto?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Rotazione netta = in senso orario di ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = in senso orario di ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' posizioni), arrivando a ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Sommare invece di sottrarre rotazioni opposte' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['a destra', 'sud', 'nord', 'ovest', 'est'],
        ['in basso', 'ovest', 'est', 'sud', 'nord']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'a destra'
        ? 'Su una mappa con una rosa dei venti speciale, il «Nord» punta 【a destra】 sul foglio. Allora quale direzione rappresenta la parte 【in basso】 del foglio?'
        : 'Su una mappa con una rosa dei venti speciale, il «Nord» punta 【in basso】 sul foglio. Allora quale direzione rappresenta la parte 【a destra】 del foglio?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Seguendo l\'ordine orario «Nord → Est → Sud → Ovest»: se il Nord è a destra, allora l\'Est è in basso, il Sud a sinistra… aspetta! Controlla con attenzione!',
        { mode: 'mc', trap: 'Calcolo delle direzioni su mappa non orientata a Nord' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'La banderuola puntava originariamente verso « ' + DIRS8[start] + ' »; dopo aver ruotato in senso antiorario di ' + deg + ' °, verso quale direzione punta?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'ruotare in senso antiorario di ' + deg + '°(' + steps + ' posizioni) = ruotare in senso orario di ' + (360 - deg) + '°(' + (8 - steps) + ' posizioni), puntando verso ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Rotazione antioraria di un angolo ampio' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Per girare da « ' + DIRS8[start] + ' » a « ' + DIRS8[end] + ' », qual è il modo per ruotare del numero «minimo» di gradi?',
        'ruotare in senso antiorario di ' + deg + '°', ['Ruotare in senso orario di ' + deg + '°', 'Ruotare in senso orario di ' + (360 - deg) + '°', 'ruotare in senso antiorario di ' + (360 - deg) + '°'],
        'Da ' + DIRS8[start] + ' In senso antiorario servono solo ' + Math.abs(steps) + ' posizioni (' + deg + ' °), che è meno di ' + (360 - deg) + ' ° in senso orario!',
        { mode: 'mc', trap: 'Scegliere l\'angolo minore anziché l\'angolo orario maggiore' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Problema) Leonardo parte da ' + pl[0] + ' e cammina prima verso « ' + DIRS8[d1] + ' » fino a ' + pl[1] + ', poi verso « ' + DIRS8[d2] + ' » fino a ' + pl[2] + '. Se torna indietro lungo lo stesso percorso da ' + pl[2] + ' a ' + pl[0] + ', verso quale direzione deve andare prima per raggiungere ' + pl[1] + ', e poi verso quale direzione per tornare a ' + pl[0] + '?',
        'prima verso ' + DIRS8[r2] + ', poi verso ' + DIRS8[r1],
        ['prima verso ' + DIRS8[r1] + ', poi verso ' + DIRS8[r2], 'prima verso ' + DIRS8[d2] + ', poi verso ' + DIRS8[d1], 'prima verso ' + DIRS8[d1] + ', poi verso ' + DIRS8[d2]],
        'Tornando indietro lungo lo stesso percorso bisogna non solo «invertire la direzione di ogni tratto», ma anche «invertire l\'ordine dei tratti»: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), poi ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Percorso di ritorno con direzioni opposte e ordine invertito' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 quadretti a Nord, poi 2 quadretti a Est', 'nord-est', 'nord-ovest', 'sud-est', 'sud-ovest'],
        ['3 quadretti a Sud, poi 3 quadretti a Ovest', 'sud-ovest', 'sud-est', 'nord-ovest', 'nord-est'],
        ['2 quadretti a Nord, poi 2 quadretti a Ovest', 'nord-ovest', 'nord-est', 'sud-ovest', 'sud-est'],
        ['2 quadretti a Sud, poi 2 quadretti a Est', 'sud-est', 'sud-ovest', 'nord-est', 'nord-ovest']
      ]);
      return H.mkQ(3, '(Problema) Su un foglio a quadretti, ' + name + ' parte dal punto O, si sposta di ' + pack[0] + ' fino a raggiungere il punto di arrivo P. In quale direzione si trova il punto P rispetto al punto O? (Scrivi la direzione guardando da O verso P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Il numero di quadretti verso Nord/Sud è uguale a quello verso Est/Ovest, formando una direzione diagonale a 45°: il punto P si trova rispetto al punto O a ' + pack[1] + '。',
        { mode: 'mc', trap: 'Distinguere «direzione di P rispetto a O» da «direzione di O rispetto a P»' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['a destra', 'in basso', 'est', 'sud', 'ovest', 'nord'],
      ['a destra', 'a sinistra', 'sud', 'est', 'ovest', 'nord'],
      ['in basso', 'a destra', 'ovest', 'est', 'sud', 'nord'],
      ['a sinistra', 'in alto', 'est', 'ovest', 'sud', 'nord']
    ]);
    return H.mkQ(2, 'Su una mappa ruotata, la rosa dei venti indica che il «Nord» punta 【 ' + pack[0] + ' 】 sul foglio. Seguendo l\'ordine orario «Nord → Est → Sud → Ovest», quale direzione rappresenta 【 ' + pack[1] + ' 】 sul foglio?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Abbinando i punti cardinali in senso orario (Nord → Est → Sud → Ovest): quando il Nord punta ' + pack[0] + ', verso ' + pack[1] + ' deve essere ' + pack[2] + '!',
      { mode: 'mc', trap: 'Abbinamento orario su mappa non orientata a Nord' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['coro', 'squadra di pallacanestro', 'corso di programmazione', 'corso di disegno', 'squadra di atletica', 'squadra di nuoto'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Maschi', v1, 'Femmine', v2, 50, 10, 'Persone');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Secondo il grafico a barre composto, per « ' + d.cats[idx] + ' », quanti sono i maschi?',
        d.v1[idx] + ' persone', [d.v2[idx] + ' persone', (d.v1[idx] + d.v2[idx]) + ' persone', (d.v1[idx] + 5) + ' persone'],
        'Osservando la legenda, la barra blu rappresenta i maschi; ' + d.cats[idx] + ' l\'altezza della barra blu corrisponde a ' + d.v1[idx] + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Secondo il grafico a barre composto, per « ' + d.cats[idx] + ' », quante sono le femmine?',
        d.v2[idx] + ' persone', [d.v1[idx] + ' persone', (d.v1[idx] + d.v2[idx]) + ' persone', (d.v2[idx] + 5) + ' persone'],
        'Osservando la legenda, la barra rossa rappresenta le femmine; ' + d.cats[idx] + ' l\'altezza della barra rossa corrisponde a ' + d.v2[idx] + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Secondo il grafico a barre composto, per « ' + d.cats[idx] + ' », quanti sono in totale maschi e femmine?',
        sum + ' persone', [Math.abs(d.v1[idx] - d.v2[idx]) + ' persone', d.v1[idx] + ' persone', (sum + 10) + ' persone'],
        d.cats[idx] + ' Totale = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Secondo il grafico a barre composto, per « ' + d.cats[idx] + ' », qual è la differenza tra il numero di maschi e quello di femmine?',
        diff + ' persone', [(d.v1[idx] + d.v2[idx]) + ' persone', (diff + 5) + ' persone', Math.max(d.v1[idx], d.v2[idx]) + ' persone'],
        'Differenza = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Secondo il grafico, quanti sono in totale i 【maschi】 nei tre corsi?',
        s1 + ' persone', [s2 + ' persone', (s1 + s2) + ' persone', (s1 + 10) + ' persone'],
        'Somma dei maschi dei tre corsi = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Secondo il grafico, quante sono in totale le 【femmine】 nei tre corsi?',
        s2 + ' persone', [s1 + ' persone', (s1 + s2) + ' persone', (s2 + 10) + ' persone'],
        'Somma delle femmine dei tre corsi = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' alunni.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['Lunedì', 'Martedì', 'Mercoledì'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Osservando il grafico a barre composto, quanti libri presi in prestito rappresenta ogni «1 divisione principale» sull\'asse verticale?',
        step + ' libri', [(step * 2) + ' libri', (step / 2) + ' libri', (step * 5) + ' libri'],
        'Osservando due tacche adiacenti sull\'asse verticale, si passa da 0 a ' + step + ', quindi ogni divisione principale rappresenta ' + step + ' libri.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Libri in cinese', v1, 'Libri in inglese', v2, step * 5, step, 'Numero di libri') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Secondo il grafico, quale corso ha il maggior numero di 【maschi】?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Tutti e tre uguali'],
        'Confrontando le tre barre blu, la più alta è ' + cats[bestIdx] + ' (45 persone).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Maschi', vals, 'Femmine', v2, 50, 10, 'Persone') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Secondo il grafico, quale corso ha il 【numero totale di partecipanti】 maggiore?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Tutti e tre uguali'],
        c2[bestIdx] + ' Ci sono in tutto ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 persone, il più alto tra i tre gruppi.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Maschi', a2, 'Femmine', b2, 50, 10, 'Persone') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Secondo il grafico, in ' + cats[0] + ' quanti maschi ci sono in più rispetto ai maschi di ' + cats[1] + '?',
        '20 persone', ['15 persone', '10 alunni', '70 persone'],
        cats[0] + ' Maschi 45 persone - ' + cats[1] + ' maschi 25 persone = 20 persone.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Maschi', v1, 'Femmine', v2, 50, 10, 'Persone') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Secondo il grafico, qual è il 【totale】 di presenze tra maschi e femmine nei tre corsi?',
        tot + ' presenze', [s1 + ' presenze', (tot - s1) + ' presenze', (tot + 10) + ' presenze'],
        'Maschi in totale ' + s1 + ' + femmine in totale ' + (tot - s1) + ' = ' + tot + ' presenze.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'In statistica, qual è il vantaggio principale di usare un «grafico a barre composto» (barre affiancate) rispetto a un grafico a barre semplice?',
        'Permette di confrontare fianco a fianco le differenze tra due serie di dati correlate nella stessa categoria',
        ['Permette di mostrare l\'andamento continuo della temperatura durante una giornata', 'Permette di mostrare con precisione l\'angolo al centro di ciascuna parte rispetto al totale', 'Non richiede di disegnare la scala sull\'asse verticale'],
        'Il grafico a barre composto è adatto per confrontare fianco a fianco due serie di dati (es. maschi e femmine, primo e secondo quadrimestre); per le variazioni continue si usa il grafico a linee, per le proporzioni l\'areogramma (grafico a torta).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Secondo il grafico, in quale corso la 【differenza tra maschi e femmine è maggiore】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'La differenza è uguale nei tre gruppi'],
        c2[bestIdx] + ' 45 maschi e 20 femmine, differenza di 25 persone, la più grande tra i tre gruppi (non guardare solo la barra più alta!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Maschi', a2, 'Femmine', b2, 50, 10, 'Persone'), trap: 'Confondere la differenza maggiore con il totale maggiore' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Secondo il grafico, in quale corso il numero di maschi e femmine è 【più vicino】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Nessuna differenza'],
        c2[bestIdx] + ' La differenza tra maschi e femmine è solo 35 - 30 = 5 persone, le due barre hanno altezze più vicine.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Maschi', a2, 'Femmine', b2, 50, 10, 'Persone'), trap: 'Più vicino significa minor differenza di altezza' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Classe 4A', 'Classe 4B', 'Classe 4C'], ['Classe 5A', 'Classe 5B', 'Classe 5C'], ['Gruppo A', 'Gruppo B', 'Gruppo C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Secondo il grafico, di quante persone il 【totale dei maschi】 supera il 【totale delle femmine】 nei tre gruppi?',
        diff + ' persone', [(diff - 5) + ' persone', (diff + 10) + ' persone', (s1 + s2) + ' persone'],
        'Maschi in totale ' + v1.join('+') + ' = ' + s1 + ' persone; femmine in totale ' + v2.join('+') + ' = ' + s2 + ' persone; in più ' + s1 + ' − ' + s2 + ' = ' + diff + ' alunni.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Maschi', v1, 'Femmine', v2, 50, 10, 'Persone'), trap: 'Confronto sul totale: facile sottrarre solo un gruppo' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['mela', 'arancia', 'Pera'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['mela', 'Mango', 'Anguria'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Uva', 'arancia', 'Fragola'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Il grafico a barre composte mostra le vendite di mattina e pomeriggio del fruttivendolo. Le vendite giornaliere di "' + set[0][idx] + '" che frazione rappresentano delle vendite totali giornaliere dei tre frutti? (Riduci ai minimi termini)',
        set[4], set[5],
        'Tutto il giorno ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' pezzi; totale = ' + tot + ' pezzi; rappresentano ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Mattina', set[1], 'Pomeriggio', set[2], 40, 10, 'Numero di pezzi'), trap: 'Dimenticato di sommare mattina e pomeriggio prima di ridurre ai minimi termini' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Gennaio', 'Febbraio', 'Marzo'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Il grafico mostra le vendite in cartoleria da gennaio a marzo di quaderni ( ' + p1 + ' € l\'uno) e cartelline ( ' + p2 + ' € l\'una). Nel mese di ' + cats[mIdx] + ', quanto si è incassato in totale per i due articoli?',
        rev + ' €', [((v1[mIdx] + v2[mIdx]) * p1) + ' €', ((v1[mIdx] + v2[mIdx]) * p2) + ' €', (rev + 50) + ' €'],
        cats[mIdx] + ' Quaderni ' + v1[mIdx] + ' pezzi × ' + p1 + ' € = ' + (v1[mIdx] * p1) + ' €; cartelline ' + v2[mIdx] + ' pezzi × ' + p2 + ' € = ' + (v2[mIdx] * p2) + ' €; totale ' + rev + ' € (attenzione: i prezzi unitari sono diversi!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Quaderni', v1, 'cartellina', v2, 40, 10, 'Quantità'), trap: 'Prezzi unitari diversi: non sommare le barre prima di moltiplicare' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Club di Matematica', 'Club di Scienze', 'Club di Arte', 'Club di Musica', 'Club di Teatro'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Secondo il grafico, quanti club hanno [più femmine che maschi]? Quante femmine ci sono in totale in questi club?',
        '2 club, in totale ' + sumF + ' persone', ['1 club, in totale ' + c + ' persone', '2 club, in totale ' + (a + b + c) + ' persone', '3 club, in totale ' + (a + b + c) + ' persone'],
        'I club con più femmine che maschi sono ' + cats[1] + '(' + b + '＞' + v1[1] + ') e ' + cats[2] + '(' + c + '＞' + v1[2] + '), 2 club in totale; femmine in totale ' + b + ' + ' + c + ' = ' + sumF + ' alunni.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Maschi', v1, 'Femmine', v2, 50, 10, 'Persone'), trap: 'Sommare solo i club che soddisfano la condizione' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1º trimestre', '2º trimestre', '3º trimestre'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Problema con espressione) Il grafico mostra le vendite di biciclette nei primi tre trimestri delle filiali A e B. Quante biciclette in più in media a trimestre ha venduto la filiale B rispetto alla filiale A?',
        dAvg + ' taxi', [(dAvg * 3) + ' taxi', (dAvg * 2) + ' taxi', (baseA + dAvg) + ' taxi'],
        'Vendite totali filiale A = ' + v1.join('+') + ' = ' + s1 + ' biciclette, media ' + baseA + ' biciclette; vendite totali filiale B = ' + v2.join('+') + ' = ' + s2 + ' biciclette, media ' + (baseA + dAvg) + ' biciclette; differenza = ' + dAvg + ' pullman.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Filiale A', v1, 'Filiale B', v2, 50, 10, 'Vendite (bici)'), trap: 'Dimenticato di dividere per 3 trimestri, rispondendo erroneamente con la differenza totale ' + (dAvg * 3) + ' taxi' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Problema con espressione) Il grafico mostra il numero di maschi e femmine delle tre classi superiori che partecipano alla giornata sportiva. Includendo la 3ª elementare, la scuola prevede in totale ' + target + ' maschi partecipanti. Quanti maschi della 3ª elementare partecipano? (Attenzione a non sommare per sbaglio le femmine!)',
        need + ' alunni', [Math.abs(target - s2) + ' alunni', (need + 10) + ' alunni', (need + 5) + ' alunni'],
        'Totale maschi classi superiori = ' + v1.join(' + ') + ' = ' + s1 + ' alunni; maschi 3ª elementare = ' + target + ' − ' + s1 + ' = ' + need + ' alunni.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Maschi', v1, 'Femmine', v2, 50, 10, 'Persone'), trap: 'Il grafico contiene dati distrattori sulle femmine' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Scrivi \"600 741 000\" in parole: ______","seicento milioni settecentoquarantunomila",[],"Raggruppa le cifre a tre a tre da destra: 600 | 741 | 000 -> seicento milioni settecentoquarantunomila (gli zeri finali non si leggono). | Criterio di valutazione: 0 punti se viene omessa una parola di valore posizionale o se vengono aggiunti erroneamente zeri finali.","fill","Lettura di numeri a più cifre con più zeri tra milioni e migliaia",null],[1,"Scrivi \"quattrocento milioni ventottomilatrecento\" in cifre arabe: ______","400 028 300 (o 400028300)",[],"Classe dei milioni: 400, classe delle migliaia: 028, classe delle unità: 300, uniti diventano 400 028 300. | Criterio di valutazione: 0 punti se viene omesso uno qualsiasi degli zeri segnaposto.","fill","Conversione di numeri in parole in cifre arabe con zeri segnaposto",null],[1,"Scrivi \"venti milioni sessantasettemilaquattro\" in cifre arabe: ______","20 067 004 (o 20067004)",[],"Classe dei milioni: 20, classe delle migliaia: 067, classe delle unità: 004, scritto come 20 067 004. | Criterio di valutazione: Assegnare il punto per il numero corretto.","fill","Zeri interni sia nella classe delle migliaia sia in quella delle unità",null],[1,"Quale dei seguenti numeri ha la cifra 4 alle decine di milioni e la cifra 3 alle decine di migliaia?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 è un numero di 8 cifre con 4 alle decine di milioni, 5 alle unità di milioni, 0 alle centinaia di migliaia e 3 alle decine di migliaia; 4 930 000 e 4 238 000 hanno solo 7 cifre (la posizione più alta sono i milioni). | Criterio di valutazione: Assegnare il punto per la scelta di 45 039 000.","mc","Doppio controllo del valore posizionale su decine di milioni e decine di migliaia",null],[1,"(a) Arrotonda 84 783 324 al milione più vicino: ______; (b) Arrotonda 217 763 alla decina di migliaia più vicina: ______.","(a) 85 000 000; (b) 220 000",[],"(a) La cifra delle centinaia di migliaia è 7 >= 5, quindi si arrotonda per eccesso a 85 000 000; (b) La cifra delle unità di migliaia è 7 >= 5, quindi si arrotonda per eccesso a 220 000. | Criterio di valutazione: 1 punto per spazio; non omettere gli zeri finali.","fill","Arrotondamento di numeri a più cifre alla decina di migliaia e al milione più vicini",null],[1,"Completa gli spazi secondo la sequenza (tutti devono essere corretti per ottenere il punteggio): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Aggiungi 1000 ogni volta, effettuando il riporto alle decine di migliaia da 389 000 a 390 000 e 391 000. | Criterio di valutazione: Tutte le risposte devono essere corrette per ottenere il punteggio.","fill","Conteggio per 1000 attraverso il cambio delle decine di migliaia",null],[1,"Scrivi in parole il \"più piccolo numero dispari di 7 cifre\": ______","un milione e uno",[],"Il più piccolo numero di 7 cifre è 1 000 000 (pari); aggiungendo 1 si ottiene il più piccolo numero dispari di 7 cifre, 1 000 001, che si legge \"un milione e uno\". | Criterio di valutazione: 0 punti se si risponde \"un milione\" (pari).","fill","Scrittura in parole del più piccolo numero dispari di 7 cifre",null],[2,"Scegli 7 carte tra le seguenti 8 carte numeriche \"5, 8, 4, 7, 1, 3, 2, 9\" per formare il più grande numero dispari di 7 cifre: ______","9 875 431",[],"Per massimizzare il numero di 7 cifre, metti le cifre più grandi 9, 8, 7, 5, 4, 3 nelle prime sei posizioni (scartando la cifra pari 2) e metti la cifra dispari più piccola 1 nelle unità, ottenendo 9 875 431 (che è maggiore di 9 875 423 ottenuto scartando 1!). | Criterio di valutazione: Errore comune: scartare abitualmente la cifra più piccola 1 ottenendo 9 875 423 (non accorgendosi che scartare 2 permette di mettere 3 alle decine), 0 punti.","fill","Scelta di 7 carte su 8 per formare il più grande numero dispari di 7 cifre",null],[2,"Qual è il numero più piccolo che bisogna aggiungere a \"9 999 997\" per ottenere un numero dispari di 8 cifre? ______","4",[],"Il più piccolo numero di 8 cifre è 10 000 000 (pari), quindi il più piccolo numero dispari di 8 cifre è 10 000 001; 10 000 001 - 9 999 997 = 4. | Criterio di valutazione: È facile non notare \"dispari\" e rispondere 3 (ottenendo il pari 10 000 000), 0 punti!","fill","Doppia trappola: passaggio al numero \"dispari\" di 8 cifre",null],[2,"Osserva attentamente l'abaco a 6 colonne (che mostra 235 904). In questo numero, il valore rappresentato dalla cifra delle decine di migliaia è ______ volte il valore rappresentato dalla cifra delle unità di migliaia.","6",[],"Il \"3\" nelle decine di migliaia vale 30 000, e il \"5\" nelle unità di migliaia vale 5000; 30 000 ÷ 5000 = 6 volte! | Criterio di valutazione: Molti studenti memorizzano meccanicamente \"posizioni adiacenti differiscono di 10 volte\" e rispondono erroneamente 10, 0 punti!","fill","Rapporto tra il valore della cifra delle decine di migliaia e quello delle unità di migliaia (30000 ÷ 5000 = 6, non 10!)",{"kind":"abacus_6col","columns":["hk","dak","uk","h","da","u"],"beads":[2,3,5,9,0,4]}],[2,"La spesa dell'Azienda A lo scorso anno è stata di $635 694. Arrotondando alle \"migliaia\" più vicine, l'Azienda A e l'Azienda B hanno avuto esattamente la stessa spesa. Quale delle seguenti potrebbe essere la spesa effettiva dell'Azienda B?","$636 423",["$635 204","$636 647","$634 780"],"Arrotondando i $635 694 dell'Azienda A alle migliaia più vicine si ottiene $636 000. Verificando ciascuna opzione: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Criterio di valutazione: Assegnare il punto per la scelta di $636 423.","mc","Deduzione del valore effettivo a partire dallo stesso valore arrotondato alle migliaia più vicine",null],[3,"Ordina i seguenti quattro numeri dal più grande al più piccolo (scrivi le lettere; tutte devono essere corrette per ottenere il punteggio):\nA. duecentoquaranta milioni e nove   B. il più piccolo numero dispari di 9 cifre   C. 231 500 000   D. novantotto milioni","A > C > B > D",[],"Converti in cifre arabe per confrontare: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; pertanto A > C > B > D. | Criterio di valutazione: Tutte devono essere corrette; spesso gli studenti mettono erroneamente novantotto milioni (8 cifre) prima del più piccolo numero dispari di 9 cifre.","fill","Ordinamento misto di numeri in parole, cifre arabe e definizioni verbali (tutto o niente)",null],[2,"Dato che un numero intero positivo K ha esattamente 3 divisori, cioè 1, 5 e K, allora K = ______.","25",[],"Avere un solo divisore (5) oltre a 1 e a se stesso significa che K = 5 × 5 = 25 (i suoi 3 divisori sono 1, 5 e 25). | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Ripasso dei divisori: un numero con esattamente 3 divisori deve essere il quadrato di un numero primo",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Dai la risposta ridotta ai minimi termini)","9 19/36",[],"Trova il denominatore comune 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Criterio di valutazione: La risposta deve essere espressa come numero misto ridotto ai minimi termini.","fill","Addizione di numeri misti con denominatori diversi e semplificazione",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Combina prima i due sottraendi: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Sottrazione consecutiva di due frazioni con denominatore diverso da un numero intero",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Converti al denominatore 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Addizione e sottrazione mista di numeri misti con denominatori diversi e prestito",null],[1,"Tra 3 9/11, 2 1/2 e 2 3/8, la frazione più piccola è ______.","2 3/8",[],"Confronta prima le parti intere: 3 9/11 è la più grande; poi confronta 1/2 (= 4/8) e 3/8: 3/8 è più piccola, quindi 2 3/8 è la più piccola. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Confronto delle grandezze di tre numeri misti",null],[1,"Il fratello maggiore partecipa a una maratona di 42 km. Corre per 15 5/6 km fino al primo punto di ristoro e poi corre altri 7 3/4 km fino al secondo punto di ristoro. Quanti km mancano alla fine della gara?","18 5/12 km",[],"Distanza rimanente: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nRisposta: Mancano 18 5/12 km alla fine della gara. | Criterio di valutazione: Sono richiesti l'espressione completa, i passaggi, la risposta semplificata e la frase conclusiva.","word","Problema verbale sul calcolo della distanza rimanente in km tramite sottrazione",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Dai la risposta ridotta ai minimi termini)","8 5/9",[],"Converti in frazioni improprie: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Criterio di valutazione: Errore comune: moltiplicare separatamente le parti intere e le parti frazionarie (scrivendo 6×1 + 2/9×3/8), 0 punti!","fill","Moltiplicazione di numeri misti convertendoli in frazioni improprie con semplificazione incrociata",null],[1,"5/12 × (3 - 1 1/5) = ? (Dai la risposta ridotta ai minimi termini)","3/4",[],"Dentro le parentesi: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Criterio di valutazione: Togliere punti se non ridotta ai minimi termini (scrivendo 9/12).","fill","Calcolo delle parentesi prima di moltiplicare le frazioni",null],[2,"Un romanzo è composto dal Volume 1 e dal Volume 2. Il Volume 1 ha 240 pagine e il Volume 2 ha 1 1/15 volte il numero di pagine del Volume 1. Quante pagine hanno i due volumi \"in totale\"?","496 pagine",[],"Pagine totali: 240 + 240 × 1 1/15 = 240 + 256 = 496 (pagine) (oppure 240 × (1 + 1 1/15) = 496 pagine)\nRisposta: I due volumi hanno 496 pagine in totale. | Criterio di valutazione: Trovare solo il Volume 2 (256 pagine) dimenticando di sommare il Volume 1 (240 pagine) comporta un'espressione errata e 0 punti.","word","Il Volume 2 è 1 1/15 volte il Volume 1; calcolo delle pagine totali di entrambi i volumi",null],[2,"Ogni cartone di tè al limone contiene 250 mL. Una bottiglia di tè al limone ha \"9/10 in più\" di capacità rispetto a un cartone (cioè 9/10 della capacità di un cartone in più). Una bottiglia di tè al limone contiene ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (oppure 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Criterio di valutazione: Non calcolare erroneamente 250 + 9/10 = 250 9/10 mL (dimenticando di moltiplicare per la base di 250 mL).","fill","\"9/10 in più\" è una proporzione frazionaria, non una quantità effettiva in mL",null],[3,"Per fare un fiocco di nastro serve 1 1/6 m di nastro. La mamma ha 12 1/2 m di nastro e vuole fare 10 fiocchi.\n(a) Le basta il nastro? (Sì / No): ______;\n(b) Perché? (Spiega usando un'espressione): ______.","(a) Sì; (b) Per fare 10 fiocchi servono solo 1 1/6 × 10 = 11 2/3 m, che è meno di 12 1/2 m (con 5/6 m di avanzo)",[],"Nastro necessario = (7/6) × 10 = 70/6 = 11 2/3 m; poiché 11 2/3 < 12 1/2, il nastro le basta. | Criterio di valutazione: La conclusione e la giustificazione matematica devono concordare pienamente per ottenere il punteggio pieno.","fill","Domanda aperta di giustificazione in stile HK: \"Basta? Perché?\"",null],[1,"Un cucciolo mangia 1/6 kg di cibo per cani ogni giorno. Quanti kg di cibo per cani mangia in una settimana? (Dai la risposta come numero misto)","1 1/6 kg",[],"Ci sono 7 giorni in una settimana.\nCibo per cani mangiato in totale: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nRisposta: Mangia 1 1/6 kg di cibo per cani in una settimana. | Criterio di valutazione: Deve essere espresso come numero misto 1 1/6 (non lasciato come frazione impropria 7/6).","word","Moltiplicazione di frazioni combinata con 1 settimana (7 giorni)",null],[1,"Un sacco di riso rosso pesa 2 kg, e un sacco di riso bianco pesa 4 1/2 volte quanto il sacco di riso rosso. La famiglia del signor Chan ha mangiato 1/6 di un sacco di riso bianco la scorsa settimana, il che significa che ha mangiato ______ kg di riso bianco.","1 1/2 (o 1.5)",[],"Un sacco di riso bianco pesa 2 × 4 1/2 = 9 kg; quantità mangiata = 9 × 1/6 = 9/6 = 1 1/2 kg. | Criterio di valutazione: Togliere punti se non semplificato.","fill","Moltiplicazione di frazioni in due passaggi (trovare il peso del riso bianco, poi moltiplicare per la frazione mangiata)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Dai la risposta ridotta ai minimi termini)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Criterio di valutazione: Togliere punti se non ridotta ai minimi termini (scrivendo 9/60).","fill","Divisione di una frazione per un numero intero usando il reciproco e la semplificazione",null],[1,"24 ÷ 3 3/13 = ? (Dai la risposta ridotta ai minimi termini)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Criterio di valutazione: La risposta deve essere un numero misto ridotto ai minimi termini.","fill","Divisione di un numero intero per un numero misto tramite il reciproco della frazione impropria",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Dai la risposta ridotta ai minimi termini)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Criterio di valutazione: Assegnare il punto per la risposta semplificata corretta.","fill","Moltiplicazione e divisione mista di frazioni (invertire solo il divisore)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Dai la risposta ridotta ai minimi termini)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Criterio di valutazione: Spesso gli studenti dimenticano di fare il reciproco anche del secondo divisore.","fill","Divisione consecutiva di frazioni moltiplicando per i reciproci di tutti i divisori",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Dai la risposta ridotta ai minimi termini)","3 1/6",[],"Parte sinistra: (25/12) × (4/5) = 5/3 = 1 2/3; parte destra: (11/3) × (9/22) = 3/2 = 1 1/2; somma = 1 4/6 + 1 3/6 = 3 1/6. | Criterio di valutazione: La risposta deve essere un numero misto ridotto ai minimi termini.","fill","Ordine delle operazioni: moltiplicazione e divisione prima dell'addizione con frazioni",null],[1,"Quale delle seguenti espressioni è più adatta per stimare il valore di \"5 7/10 ÷ 2 3/4\"?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 è vicino a 6 (7/10 > 1/2); 2 3/4 è vicino a 3 (3/4 > 1/2); pertanto 6 ÷ 3 è la stima più adatta. | Criterio di valutazione: Assegnare il punto per la scelta di 6 ÷ 3.","mc","Stima della divisione di numeri misti arrotondando all'intero più vicino",null],[1,"Quanti \"5/7\" sommati insieme danno una somma di 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Criterio di valutazione: Assegnare il punto per la scelta di 12.","mc","Dall'addizione ripetuta alla divisione: quanti 5/7 sommati danno 8 4/7",null],[1,"Una cassetta di fragole pesa 10 1/2 kg. Un negoziante divide 1/2 della cassetta in parti uguali in 3 porzioni. Quanti kg pesa ciascuna porzione? (Dai la risposta ridotta ai minimi termini)","1 3/4 kg",[],"Peso di ciascuna porzione: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nRisposta: Ciascuna porzione pesa 1 3/4 kg. | Criterio di valutazione: Sono richiesti l'espressione completa, i passaggi, la forma semplificata ai minimi termini e la frase di risposta.","word","Problema verbale di ripartizione in parti uguali con divisione di frazioni",null],[2,"Se 6/11 ÷ □ = 1/33, allora □ = ______.","18",[],"Divisore = Dividendo ÷ Quoziente = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Criterio di valutazione: Errore comune: calcolare (6/11) × (1/33), 0 punti.","fill","Ricerca del divisore incognito in una divisione di frazioni",null],[2,"Un negozio di alimentari ha 3 scatole di spaghetti di riso di peso uguale, che pesano 14 2/5 kg in totale. Se ogni confezione di spaghetti di riso pesa 2/5 kg, quante confezioni ci sono in \"una scatola\"?","12 confezioni",[],"Confezioni in una scatola: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (confezioni)\nRisposta: Ci sono 12 confezioni in una scatola. | Criterio di valutazione: Errore comune: dimenticare di dividere per 3 e trovare 36 confezioni per tutte e 3 le scatole (espressione errata, 0 punti!).","word","Divisione in due passaggi: dal peso totale di 3 scatole alle confezioni in \"1 scatola\"",null],[2,"Un cameriere versa 3 4/5 L di salsa di soia in bottiglie ciascuna della capacità di 3/8 L. \"Al massimo\" quante bottiglie possono essere riempite completamente?","10 bottiglie",["9 bottiglie","11 bottiglie","12 bottiglie"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (bottiglie); il resto non è sufficiente per riempire un'altra bottiglia, quindi si possono riempire al massimo 10 bottiglie. | Criterio di valutazione: Assegnare il punto per la scelta di 10 bottiglie.","mc","Divisione di frazioni con arrotondamento per difetto (quante bottiglie al massimo possono essere riempite)",null],[2,"La capacità di un acquario è di 30 L, e ciascun secchio contiene al massimo 8 1/2 L d'acqua. Per riempire l'acquario vuoto usando il secchio, \"almeno\" quanti secchi d'acqua sono necessari?","4 secchi",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (secchi)\n3 secchi non bastano per riempire l'acquario, quindi servono almeno 4 secchi.\nRisposta: Sono necessari almeno 4 secchi d'acqua. | Criterio di valutazione: Scrivere 3 9/17 secchi o 3 secchi fa perdere il punto della risposta.","word","Divisione di frazioni con arrotondamento per eccesso (quanti secchi almeno sono necessari)",null],[3,"La mamma versa 2 1/2 L di latte di soia in bottiglie ciascuna della capacità di 4/5 L:\n(a) Si possono riempire al massimo ______ bottiglie;\n(b) Dopo aver riempito le bottiglie, restano ______ L di latte di soia;\n(c) Se la mamma vuole riempire \"un'altra bottiglia\", deve aggiungere almeno ______ L di latte di soia.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 bottiglie, quindi si possono riempire al massimo 3 bottiglie;\n(b) Latte di soia rimanente = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Nota: NON 1/8 L! 1/8 significa \"1/8 di bottiglia\");\n(c) Quantità ancora necessaria = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Criterio di valutazione: In (b), l'errore più frequente a HK è scrivere 1/8 L (confondendo una frazione di bottiglia con i litri), 0 punti!","fill","Problema insidioso SSPA: resto effettivo in litri e quantità necessaria per riempire un'altra bottiglia",null],[3,"Ming Hin ha impiegato 1 3/4 ore per fare i compiti. Se ha iniziato alle `4:00 p.m.`, a che ora ha finito? ______. (Dai la risposta nel \"formato 24 ore\")","17:45",[],"1 3/4 ore = 1 ora e 45 minuti; 4:00 p.m. = 16:00; 16:00 + 1 ora e 45 minuti = 17:45. | Criterio di valutazione: Scrivere 5:45 p.m. (non nel formato 24 ore) vale 0 punti; trattare 3/4 d'ora come 34 min o 75 min vale 0 punti.","fill","Conversione di ore frazionarie in minuti più conversione da formato 12 ore a formato 24 ore",null],[1,"Esprimi ciascun quoziente come frazione ridotta ai minimi termini: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (come numero misto ai minimi termini).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Criterio di valutazione: Togliere punti se non ridotta ai minimi termini.","fill","Espressione della divisione di due numeri interi come frazione ai minimi termini",null],[1,"La classe 5A ha 14 ragazzi e 16 ragazze.\n(a) Il numero delle ragazze è ______ volte il numero dei ragazzi (numero misto ai minimi termini);\n(b) I ragazzi costituiscono ______ dell'intera classe (frazione ai minimi termini).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 volte; (b) Intera classe = 14 + 16 = 30 alunni, quindi i ragazzi costituiscono 14/30 = 7/15. | Criterio di valutazione: 1 punto per spazio; togliere punti se non semplificata.","fill","Calcolo della frazione dell'intera classe (sommare prima il totale degli alunni e semplificare)",null],[2,"La mamma divide 2 5/8 kg di caramelle gommose in parti uguali in 7 porzioni. Il fratello minore prende una porzione e mangia \"mezza porzione\". Il fratello minore mangia ______ kg di caramelle gommose. (Ridotto ai minimi termini)","3/16",[],"Ciascuna porzione pesa: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; mezza porzione = (3/8) × (1/2) = 3/16 kg. | Criterio di valutazione: Dimenticare di prendere \"mezza porzione\" (scrivendo 3/8) vale 0 punti.","fill","Divisione di frazioni in due passaggi: dividere in 7 porzioni poi prendere \"mezza porzione\"",null],[2,"Il serbatoio dell'auto del papà contiene 33 1/2 L di benzina. Andare e tornare dall'ufficio ogni giorno consuma 3 3/10 L di benzina. Al massimo quanti tragitti di andata e ritorno dall'ufficio può coprire la benzina nel serbatoio? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (tragitti); la benzina rimanente non è sufficiente per un altro tragitto di andata e ritorno, quindi al massimo 10 volte. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Arrotondamento per difetto nella divisione di frazioni per il numero massimo di tragitti di andata e ritorno",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; i due numeri hanno 2 + 1 = 3 cifre decimali in totale, dando 3.392. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Posizionamento del punto decimale nella moltiplicazione di un decimale con 2 cifre decimali per uno con 1 cifra decimale",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; i due numeri hanno 2 + 2 = 4 cifre decimali in totale, dando prima 0.0010, poi eliminando lo 0 finale per ottenere 0.001. | Criterio di valutazione: È molto facile scrivere erroneamente 0.01 o 0.0001 (0 punti).","fill","Moltiplicazione di decimali che richiede zeri iniziali ed eliminazione dello zero finale",null],[1,"24.8 × 25 = ?","620",[],"Scomponi 24.8 in 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Criterio di valutazione: Eliminare il .0 finale e scrivere il numero intero 620.","fill","Calcolo rapido: moltiplicare un decimale per 25 scomponendo 4 per ottenere 100",null],[1,"8.3 × 0.14 = ? (Arrotonda la risposta al decimo più vicino)","1.2",[],"8.3 × 0.14 = 1.162; arrotondando al decimo più vicino, la cifra dei centesimi è 6 >= 5, quindi si arrotonda per eccesso a 1.2. | Criterio di valutazione: Togliere punti se non arrotondato (scrivendo 1.162).","fill","Arrotondamento del prodotto di decimali al decimo più vicino",null],[1,"Quale delle seguenti espressioni è più adatta per stimare il valore di \"21.49 × 9.9\"?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 ha 4 nei decimi quindi si arrotonda per difetto a circa 21; 9.9 ha 9 nei decimi quindi si arrotonda per eccesso a circa 10; quindi 21 × 10 è la più adatta. | Criterio di valutazione: Assegnare il punto per la scelta di 21 × 10.","mc","Stima della moltiplicazione di decimali",null],[1,"L'aula di arte aveva inizialmente 5 rotoli di nastro, ciascuno lungo 4.83 m. Dopo averne usati 13.45 m, quanti m di nastro restano?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Criterio di valutazione: Assegnare il punto per la scelta di 10.7 m.","mc","Applicazione di moltiplicazione e sottrazione con decimali",null],[2,"Un negozio di frutti di mare essiccati confeziona calamari sfilacciati in sacchetti da 0.6 kg ciascuno. I calamari sfilacciati costano $32.4 al kg. La mamma compra 7 sacchetti di calamari sfilacciati. Quanto deve pagare in totale? (Arrotonda la risposta al decimo più vicino)","$136.1",[],"Importo totale da pagare: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dollari) ≈ 136.1 (dollari)\nRisposta: Deve pagare circa $136.1 in totale. | Criterio di valutazione: Espressione corretta; la risposta finale deve essere arrotondata al decimo più vicino ($136.1).","word","Moltiplicazione a catena di decimali per il prezzo totale e successivo arrotondamento al decimo più vicino",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, inserendo due cifre decimali si ottiene 11.25 (oppure 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Moltiplicazione di un numero con 2 cifre decimali per un numero intero di 1 cifra",null]],"MATH-P5-06-DECSHIFT":[[1,"Quale delle seguenti espressioni ha lo stesso valore di \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 ha 2 + 1 = 3 cifre decimali in totale; anche 5.4 × 0.53 ha 1 + 2 = 3 cifre decimali con le stesse cifre significative, quindi il prodotto non cambia. | Criterio di valutazione: Assegnare il punto per la scelta di 5.4 × 0.53.","mc","Invarianza del prodotto sotto spostamenti complementari del punto decimale",null]],"MATH-P5-05-DEC3":[[1,"Quale dei seguenti numeri è il più piccolo?","8.523",["8.53","9","8.8"],"Confronta nell'ordine unità, decimi e poi centesimi: 8.523 < 8.53 < 8.8 < 9. | Criterio di valutazione: Assegnare il punto per la scelta di 8.523.","mc","Confronto di decimali (più cifre decimali non significa numero più grande)",null],[2,"Il peso del fratello maggiore è 59.5997 kg. Qual è il risultato arrotondando il suo peso al \"centesimo\" più vicino?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Arrotondando al centesimo più vicino, la cifra dei millesimi 9 fa arrotondare per eccesso; 9 + 1 = 10 nei centesimi riporta 1 ai decimi ottenendo 6, e lo \"0 nei centesimi deve essere mantenuto\" per mostrare la precisione, scritto come 59.60 kg! | Criterio di valutazione: Scegliere 59.6 kg è una classica trappola scolastica di HK (non eliminare mai lo 0 finale nella posizione arrotondata)!","mc","Arrotondamento al centesimo più vicino: regola inderogabile di mantenere lo 0 finale!",null],[2,"Nel numero \"42.573\", la differenza tra i valori rappresentati dalla cifra \"5\" e dalla cifra \"3\" è ______.","0.497",[],"\"5\" nei decimi vale 0.5, e \"3\" nei millesimi vale 0.003; differenza = 0.500 - 0.003 = 0.497. | Criterio di valutazione: Assegnare il punto per la risposta corretta; spesso gli studenti calcolano erroneamente 0.5 - 0.3 = 0.2 o 5 - 3 = 2.","fill","Differenza tra due valori posizionali in un decimale (aggiunta di zeri per sottrarre)",null],[2,"La capacità di un secchio è 2.3 L e contiene già 1.25 L d'acqua. L'acqua di una bottiglia da 1.8 L viene versata nel secchio finché il secchio non è completamente pieno. Quanti L d'acqua restano nella bottiglia?","0.75 L",[],"Acqua necessaria per riempire il secchio: 2.3 - 1.25 = 1.05 (L)\nAcqua rimasta nella bottiglia: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nRisposta: Nella bottiglia restano 0.75 L d'acqua. | Criterio di valutazione: Usare le parentesi 1.8 - (2.3 - 1.25) o mostrare chiaramente i due passaggi.","word","Calcolo dell'acqua rimasta in una bottiglia dopo aver riempito un secchio parzialmente pieno",null],[3,"La sorella maggiore usa le carte numeriche \"6, 8, 4, 2\" e un punto decimale per formare il \"più grande numero con 2 cifre decimali\", mentre il fratello minore usa le stesse quattro carte per formare il \"più piccolo numero con 2 cifre decimali\". La differenza tra i loro due numeri è ______.","61.56",[],"Il più grande numero con 2 cifre decimali è 86.42, e il più piccolo numero con 2 cifre decimali è 24.86; differenza = 86.42 - 24.86 = 61.56. | Criterio di valutazione: Controllare attentamente i prestiti sia nei centesimi sia nei decimi durante la sottrazione decimale.","fill","Differenza tra il più grande e il più piccolo numero con 2 cifre decimali da 4 carte",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Sottrazione di un numero con 2 cifre decimali da un numero intero con prestito",null]],"MATH-P5-10-PARAAREA":[[2,"Trova l'area del parallelogramma. La sua area è ______ cm².","126",[],"Area del parallelogramma = base × altezza corrispondente = 14 × 9 = 126 cm² (il lato obliquo di 11 cm non è l'altezza; è un distrattore!). | Criterio di valutazione: Moltiplicare per il lato obliquo 14 × 11 = 154 vale 0 punti.","fill","Area del parallelogramma con lato obliquo come distrattore superfluo",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Un parallelogramma ha un'area di 702 m², un'altezza di 26 m e un lato obliquo di 30 m. La lunghezza della sua base corrispondente è ______ m.","27",[],"Base = Area ÷ Altezza = 702 ÷ 26 = 27 m (il lato obliquo di 30 m è un distrattore). | Criterio di valutazione: Togliere punti per unità mancante o errata.","fill","Calcolo della base di un parallelogramma dati area e altezza (con lato obliquo distrattore)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Un parallelogramma ha una base di 20 cm, un lato obliquo di 25 cm e un'area di 440 cm². Qual è la sua altezza in cm?","22 cm",["20 cm","25 cm","44 cm"],"Altezza = Area ÷ Base = 440 ÷ 20 = 22 cm. | Criterio di valutazione: Assegnare il punto per la scelta di 22 cm.","mc","Calcolo dell'altezza di un parallelogramma dati area e base",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Due lati adiacenti di un parallelogramma sono lunghi rispettivamente 15 cm e 10 cm. Sapendo che l'altezza corrispondente al lato di 15 cm è 8 cm, l'altezza corrispondente al lato di 10 cm è ______ cm.","12",[],"Trova prima l'area del parallelogramma = 15 × 8 = 120 cm²; poi dividi la stessa area per l'altra base di 10 cm: altezza corrispondente = 120 ÷ 10 = 12 cm. | Criterio di valutazione: Assegnare il punto per la risposta corretta; classico problema SSPA di doppia conversione base-altezza!","fill","Base e altezza corrispondenti di un parallelogramma: uso dell'area uguale per trovare l'altra altezza",null],[3,"Attraverso un prato rettangolare lungo 25 m e largo 16 m, viene costruito un sentiero di ciottoli obliquo a forma di parallelogramma largo 3 m (che taglia dal bordo superiore al bordo inferiore, con base 3 m e altezza perpendicolare 16 m). L'area totale del prato rimanente è ______ m².","352",[],"Area del sentiero = 3 × 16 = 48 m²; facendo scorrere insieme i pezzi di prato a sinistra e a destra si forma un rettangolo di lunghezza (25 - 3) = 22 m e larghezza 16 m, quindi area = 22 × 16 = 352 m². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Area avanzata: rimozione di un sentiero a parallelogramma da un rettangolo (stessa base e altezza)",null]],"MATH-P5-11-TRIAREA":[[1,"Un triangolo ha una base di 16 cm e un'altezza corrispondente di 11 cm. La sua area è ______ cm².","88",[],"Area del triangolo = base × altezza ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Criterio di valutazione: Dimenticare di dividere per 2 e scrivere 176 vale 0 punti.","fill","Area del triangolo: dimenticare di dividere per 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Osserva attentamente il triangolo ottusangolo. L'area di questo triangolo è ______ cm².","300",[],"La base di un triangolo ottusangolo conta solo il lato continuo di 25 cm (non aggiungere mai il prolungamento tratteggiato di 20 cm!). Area = 25 × 24 ÷ 2 = 300 cm². | Criterio di valutazione: Prendere come base 25 + 20 = 45 cm (ottenendo 540 cm²) vale 0 punti! Trappola super classica degli SSPA di HK.","fill","Altezza esterna del triangolo ottusangolo: non includere il prolungamento tratteggiato della base!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"I tre lati di un triangolo rettangolo sono lunghi 6 cm, 8 cm e 10 cm. La sua area è ______ cm².","24",[],"I due lati più corti adiacenti all'angolo retto (6 cm e 8 cm) sono perpendicolari e fungono da base e altezza; l'ipotenusa di 10 cm non si usa. Area = 6 × 8 ÷ 2 = 24 cm². | Criterio di valutazione: Usare l'ipotenusa di 10 cm vale 0 punti.","fill","Triangolo rettangolo: i due lati perpendicolari sono base e altezza (ipotenusa distrattore)",null],[1,"Un triangolo ha un'area di 108 cm² e una base di 18 cm. La sua altezza è ______ cm.","12",[],"Altezza = Area × 2 ÷ Base = 108 × 2 ÷ 18 = 12 cm. | Criterio di valutazione: L'errore più comune è dimenticare di moltiplicare per 2 (calcolando 108 ÷ 18 = 6 cm), 0 punti!","fill","Calcolo dell'altezza di un triangolo da area e base (bisogna prima moltiplicare per 2)",null],[1,"Due triangoli si trovano tra una coppia di rette parallele. Entrambi hanno le basi sulla stessa retta parallela con lunghezza uguale di 12 cm, e le due rette parallele distano 7 cm l'una dall'altra. La differenza di area tra i due triangoli è ______ cm².","0",[],"Le rette parallele sono equidistanti ovunque, quindi entrambi i triangoli hanno la stessa base (12 cm) e altezza uguale (7 cm), ciascuno con area 42 cm²; la differenza è 0 cm². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Concetto che triangoli con base uguale e altezza uguale hanno area uguale",null]],"MATH-P5-12-TRAPAREA":[[1,"Un trapezio ha una base superiore di 12 m, una base inferiore di 18 m e un'altezza di 10 m. L'area di questo trapezio è ______ m².","150",[],"Area del trapezio = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Formula dell'area del trapezio: (base minore + base maggiore) × altezza ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"La figura a destra è formata unendo un trapezio superiore e uno inferiore lungo un lato condiviso di 10 cm: il trapezio superiore ha base superiore 15 cm, base inferiore 10 cm e altezza 6 cm; il trapezio inferiore ha base superiore 10 cm, base inferiore 20 cm e altezza 8 cm. L'area dell'intera figura è ______ cm².","195",[],"Trapezio superiore = (15 + 10) × 6 ÷ 2 = 75 cm²; trapezio inferiore = (10 + 20) × 8 ÷ 2 = 120 cm²; area totale = 75 + 120 = 195 cm². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Area della figura composta di due trapezi sovrapposti",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"La figura a destra è formata affiancando due quadrati identici. Il perimetro dell'intera figura è 48 cm. Qual è l'area di \"un\" quadrato in cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Due quadrati affiancati hanno 6 lati esterni (non 8!); ciascun lato = 48 ÷ 6 = 8 cm; area di un quadrato = 8 × 8 = 64 cm². | Criterio di valutazione: Assegnare il punto per la scelta di 64 cm²; dividere per 8 ottenendo il lato di 6 cm porta alla scelta errata 36 cm².","mc","Due quadrati identici affiancati: il perimetro ha 6 lati (non 8!) per dedurre l'area",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"La figura a destra è un trapezio con base superiore 14 cm e base inferiore 38 cm. Il triangolo ombreggiato con base 38 cm e vertice sulla base superiore ha un'area di 380 cm².\n(a) L'altezza di questo trapezio è ______ cm;\n(b) L'area dell'intero trapezio è ______ cm².","(a) 20; (b) 520",[],"(a) Il triangolo e il trapezio condividono la \"stessa altezza\": altezza = 380 × 2 ÷ 38 = 20 cm;\n(b) Area del trapezio = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Criterio di valutazione: 1 punto per spazio; problema di geometria caratteristico ad alta frequenza negli SSPA di HK!","fill","Deduzione dell'altezza del trapezio e dell'area totale dall'area di un triangolo inscritto ombreggiato",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Un intaglio triangolare con base 16 cm e altezza 6 cm viene ritagliato dal bordo inferiore di un cartoncino rettangolare lungo 16 cm e largo 10 cm. L'area della parte ombreggiata rimanente è ______ cm².","112",[],"Area del rettangolo = 16 × 10 = 160 cm²; intaglio triangolare = 16 × 6 ÷ 2 = 48 cm²; area rimanente = 160 - 48 = 112 cm². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Metodo di riempimento/sottrazione per l'area di una figura composta ombreggiata",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Un trapezio ha un'area di 120 cm², un'altezza di 10 cm e una base superiore di 9 cm. La sua base inferiore è lunga ______ cm.","15",[],"Base superiore + base inferiore = Area × 2 ÷ Altezza = 120 × 2 ÷ 10 = 24 cm; base inferiore = 24 - 9 = 15 cm. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Calcolo della base inferiore di un trapezio dati area, altezza e base superiore",null],[2,"Un motivo a freccia è disegnato su carta quadrettata (composto da un'asta rettangolare lunga 8 cm e larga 4 cm unita a una punta triangolare di base 8 cm e altezza 5 cm). L'area dell'intero motivo a freccia è ______ cm².","52",[],"Area dell'asta = 8 × 4 = 32 cm²; area della punta = 8 × 5 ÷ 2 = 20 cm²; area totale = 32 + 20 = 52 cm². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Scomposizione di una figura composta a freccia in un rettangolo e un triangolo",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Un contadino usa 46 m di recinzione metallica contro un muro di pietra dritto per recintare un orto a forma di trapezio rettangolo (il lato obliquo poggia contro il muro di pietra, mentre la recinzione forma la base superiore, la base inferiore e l'altezza perpendicolare di 14 m). L'area di questo orto è ______ m².","224",[],"Base superiore + base inferiore = 46 - 14 = 32 m (non serve conoscere le singole lunghezze delle due basi!); area del trapezio = 32 × 14 ÷ 2 = 224 m². | Criterio di valutazione: Sostituire direttamente \"base superiore + base inferiore = 32\" come un tutt'uno.","fill","Trapezio recintato contro un muro (recinzione totale meno altezza dà la somma delle basi)",null],[1,"Nella figura a destra, il punto O è il centro del cerchio, OE è un raggio di 8 cm e il segmento CF passa per il centro O con entrambe le estremità sulla circonferenza. La lunghezza di CF è ______ cm.","16",[],"Il segmento CF passa per il centro con entrambe le estremità sulla circonferenza, quindi è un diametro; diametro = raggio × 2 = 8 × 2 = 16 cm. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Il diametro è uguale a 2 volte il raggio",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Riguardo alle proprietà di un cerchio, quale delle seguenti affermazioni è \"errata\"?","Un segmento che unisce due punti sulla circonferenza può essere più lungo del diametro",["Il diametro è il segmento più lungo in un cerchio","Si possono tracciare infiniti diametri in un cerchio","La somma delle lunghezze di due raggi equivale a un diametro"],"Nessun segmento che unisce due punti sulla circonferenza (corda) può essere più lungo del diametro, quindi quell'affermazione è errata. | Criterio di valutazione: Assegnare il punto per la scelta dell'affermazione errata.","mc","Identificare che il diametro è il segmento più lungo in un cerchio",null],[1,"Due cerchi identici tangenti stanno perfettamente affiancati all'interno del rettangolo ABCD. La larghezza BC del rettangolo è 12 cm. La lunghezza AB del rettangolo è ______ cm, e il raggio di ciascun cerchio è ______ cm.","24, 6",[],"La larghezza del rettangolo è uguale al diametro di un cerchio (12 cm), quindi raggio = 12 ÷ 2 = 6 cm; la lunghezza è uguale a due diametri = 12 × 2 = 24 cm. | Criterio di valutazione: 1 punto per spazio.","fill","Due cerchi identici inscritti affiancati in un rettangolo (lunghezza = 2 × larghezza)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Da un cartoncino a trapezio con base superiore 30 cm, base inferiore 60 cm e altezza 30 cm viene ritagliato il cerchio più \"grande\" possibile. Qual è il diametro di questo cerchio in cm?","30 cm",["15 cm","45 cm","60 cm"],"Il diametro del cerchio non può superare l'altezza del trapezio (30 cm), e la base superiore è abbastanza larga da contenerlo, quindi il diametro massimo è 30 cm. | Criterio di valutazione: Assegnare il punto per la scelta di 30 cm.","mc","Il cerchio più grande ritagliabile da un trapezio o rettangolo è limitato dall'altezza/larghezza minore",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"Il quadrato a destra contiene esattamente 4 cerchi identici al suo interno (2 righe × 2 colonne), ciascuno con un raggio di 5 cm. Qual è l'area di questo quadrato in cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Diametro di ciascun cerchio = 5 × 2 = 10 cm; 2 cerchi stanno lungo ciascun lato, quindi il lato del quadrato = 10 × 2 = 20 cm; area = 20 × 20 = 400 cm². | Criterio di valutazione: Assegnare il punto per la scelta di 400 cm²; è molto facile dimenticare di moltiplicare per 2 e confondere il diametro con il raggio, scegliendo erroneamente 100 cm².","mc","4 cerchi identici inscritti in un quadrato (lunghezza del lato = 4 raggi!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Un cerchio di raggio 4 cm è inscritto esattamente in un quadrato inclinato ABCD (la circonferenza tocca tutti e quattro i lati). L'area del quadrato ABCD è ______ cm².","64",[],"Che il quadrato sia inclinato o meno, la lunghezza del suo lato è uguale al diametro del cerchio = 4 × 2 = 8 cm; area = 8 × 8 = 64 cm². | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Il quadrato circoscritto a un cerchio (anche quando è inclinato) ha lato uguale al diametro",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Tre cerchi (grande, medio e piccolo) si toccano esternamente, con raggi rispettivamente di 15 cm, 10 cm e 5 cm. X, Y e Z sono i centri dei tre cerchi, uniti a formare il triangolo XYZ. Qual è il perimetro del triangolo XYZ in cm?","60 cm",[],"Le tre lunghezze dei lati sono (15 + 10), (10 + 5) e (15 + 5), quindi ciascun raggio viene contato due volte:\nPerimetro: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nRisposta: Il perimetro del triangolo XYZ è 60 cm. | Criterio di valutazione: Sono richiesti espressione, unità e frase di risposta; dimenticare di moltiplicare per 2 (30 cm) fa perdere punti.","word","Perimetro del triangolo dei centri di tre cerchi mutuamente tangenti = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching vuole usare un compasso per disegnare un cerchio di diametro 9 cm su un foglio da disegno. Le due punte del compasso devono essere aperte a una distanza di ______ cm.","4.5 (o 4 1/2)",[],"La distanza tra le due punte del compasso è uguale al raggio del cerchio: 9 ÷ 2 = 4.5 cm. | Criterio di valutazione: Scrivere 9 cm (confondendo il diametro con il raggio) vale 0 punti.","fill","L'apertura del compasso è uguale al \"raggio\", non al diametro",null],[3,"La figura a destra mostra 4 cerchi identici disposti in fila, dove la circonferenza di ciascun cerchio adiacente passa esattamente per il centro del cerchio vicino. Sapendo che la lunghezza totale AB dal punto più a sinistra A al punto più a destra B è 80 cm, qual è il raggio di ciascun cerchio in cm?","16 cm",["10 cm","20 cm","12 cm"],"I 4 cerchi hanno 3 intervalli da centro a centro (ciascuno 1r), più il raggio sinistro del cerchio più a sinistra (1r) e il raggio destro del cerchio più a destra (1r), quindi AB = 3r + 2r = 5r! Pertanto r = 80 ÷ 5 = 16 cm. | Criterio di valutazione: Assegnare il punto per la scelta di 16 cm; molti studenti suppongono erroneamente 4 diametri (8r) o 4 raggi (4r)!","mc","Domanda avanzata SSPA: 4 cerchi sovrapposti passanti per i centri vicini hanno lunghezza totale 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Un quadrato ha un cerchio grande (centro M) inscritto al suo interno; un cerchio medio (centro N) è inscritto nel cerchio grande e passa per M; un cerchio piccolo (centro O) è inscritto nel cerchio medio e passa per N. Sapendo che il raggio del cerchio piccolo è 3 cm, il perimetro del quadrato è ______ cm.","96",[],"Raggio cerchio piccolo 3 cm -> diametro 6 cm = raggio cerchio medio; diametro cerchio medio 12 cm = raggio cerchio grande; diametro cerchio grande 24 cm = lato del quadrato! Perimetro del quadrato = 24 × 4 = 96 cm. | Criterio di valutazione: Raddoppio graduale (3 -> 6 -> 12 -> 24 -> ×4 = 96), una classica sfida SSPA!","fill","Tre cerchi annidati con raddoppio graduale (diametro piccolo = raggio medio, diametro medio = raggio grande)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Mettendo insieme due \"trapezi\" esattamente della stessa forma e dimensione si formerà sempre un ______.","parallelogramma",["quadrato","rettangolo","rombo"],"Ruotando un trapezio di 180° e unendolo lungo un lato obliquo si ottengono due lati orizzontali paralleli ciascuno uguale a (base minore + base maggiore), formando sempre un parallelogramma (che è il modo in cui si ricava la formula dell'area del trapezio). | Criterio di valutazione: Assegnare il punto per la scelta di parallelogramma.","mc","Due trapezi identici possono sempre essere uniti per formare un parallelogramma",null]],"MATH-P5-16-PRISMPYR":[[1,"Una sfera ha centro O, e i punti A, B, C, D ed E giacciono tutti sulla superficie della sfera. La distanza tra quale coppia di punti \"non è necessariamente\" uguale alle altre?","D e E",["A e O","B e O","C e O"],"La distanza dal centro O a qualsiasi punto sulla superficie della sfera è uguale al raggio (OA = OB = OC); tuttavia, la distanza tra due punti sulla superficie D ed E dipende dalle loro posizioni e non è necessariamente uguale al raggio. | Criterio di valutazione: Assegnare il punto per la scelta di D e E.","mc","Le distanze dal centro della sfera ai punti sulla superficie sono uguali (ma non necessariamente tra due punti sulla superficie)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Una sfera viene tagliata orizzontalmente per ottenere tre sezioni circolari X, Y e Z, dove solo la sezione Y passa per il centro O. (a) Quale sezione ha l'area maggiore? La sezione ______; (b) Tutte le sezioni hanno la forma di ______.","(a) Y; (b) cerchi (o circolare)",[],"Ogni sezione di una sfera è un cerchio, e quella che passa per il centro ha il raggio maggiore e quindi l'area maggiore. | Criterio di valutazione: 1 punto per spazio.","fill","La sezione passante per il centro di una sfera ha l'area maggiore",{"kind":"sphere_cross_sections","sections":["X (vicino alla cima)","Y (passante per il centro)","Z (vicino al fondo)"]}],[1,"Un cubo ha in totale ______ vertici, ______ facce e ______ spigoli. (Tutti devono essere corretti per ottenere il punteggio)","8, 6, 12",[],"Un cubo (uno speciale prisma quadrangolare) ha 8 vertici, 6 facce quadrate e 12 spigoli uguali. | Criterio di valutazione: Tutte le risposte devono essere corrette per ottenere il punteggio.","fill","Proprietà di base di un cubo (vertici, facce, spigoli; tutto o niente)",null],[1,"Un prisma esagonale ha in totale ______ spigoli, ______ facce e ______ vertici.","18, 8, 12",[],"Per un prisma a base n-gonale: spigoli = 3n = 18, facce = n + 2 = 8, vertici = 2n = 12. | Criterio di valutazione: 1 punto per spazio.","fill","Formule del prisma esagonale per spigoli, facce e vertici (3n, n+2, 2n)",null],[1,"Una figura 3D ha 12 spigoli e 7 vertici. Il nome di questa figura 3D è ______.","piramide esagonale",[],"Controlla le formule: un prisma quadrangolare ha 12 spigoli ma 8 vertici; una piramide esagonale ha 2 × 6 = 12 spigoli e 6 + 1 = 7 vertici, quindi è una piramide esagonale! | Criterio di valutazione: Rispondere parallelepipedo / cubo (12 spigoli ma 8 vertici) vale 0 punti.","fill","Identificazione di una piramide da 12 spigoli e 7 vertici",null],[1,"Quando un cilindro dritto viene tagliato una volta \"parallelamente alla sua base\", quale figura 2D è la sezione risultante?","Cerchio",["Rettangolo","Quadrato","Triangolo"],"Tagliando un cilindro parallelamente alla sua base si ottiene una sezione identica per forma e dimensione alla sua base, che è un cerchio. | Criterio di valutazione: Assegnare il punto per la scelta di Cerchio.","mc","Sezione orizzontale di un cilindro (parallela alla base)",null],[1,"Quando un cono viene tagliato orizzontalmente parallelamente alla sua base, quale delle seguenti descrive meglio la sezione risultante rispetto alla base originale?","Sempre un cerchio, ma con un'area minore",["Sempre un cerchio, con la stessa area","Un triangolo","Un ovale"],"Un cono si restringe verso il vertice, quindi una sezione parallela alla base ha la stessa forma della base (un cerchio), ma un'area minore man mano che si avvicina al vertice. | Criterio di valutazione: Assegnare il punto per la scelta di \"Sempre un cerchio, ma con un'area minore\".","mc","La sezione orizzontale di un cono ha la stessa forma della base ma area minore",null],[1,"Una scatola per lavoretti contiene 5 rettangoli e 2 pentagoni, che sono esattamente tutte le facce di una figura 3D. Questa figura 3D è un ______.","prisma pentagonale",[],"2 pentagoni come le due basi + 5 rettangoli come facce laterali = prisma pentagonale. | Criterio di valutazione: Deve indicare chiaramente \"prisma pentagonale\".","fill","Identificazione di una figura 3D da 7 pezzi di facce (5 rettangoli + 2 pentagoni)",null],[1,"Tracciando una sola \"linea retta\" su un rettangolo e tagliando lungo di essa, quale delle seguenti coppie di figure è \"impossibile\" ottenere?","Due cerchi",["Due triangoli","Due rettangoli","Un triangolo e un trapezio"],"Tagliando un poligono lungo una linea retta si ottengono solo poligoni con lati dritti e non si possono mai ottenere cerchi curvi; due triangoli (lungo una diagonale), due rettangoli (parallela a un lato) e un triangolo più un trapezio (da un vertice a un lato opposto) sono tutti possibili. | Criterio di valutazione: Assegnare il punto per la scelta di Due cerchi.","mc","Suddivisione di un poligono con un solo taglio dritto",null],[2,"Su un tavolo ci sono 10 bastoncini di plastica identici (come spigoli) e 6 palline di plastica (come vertici). Usando questi materiali (non è necessario usarli tutti), quale delle seguenti strutture 3D può essere costruita?\nI. Piramide esagonale  II. Piramide a base quadrata  III. Prisma triangolare","Solo II e III",["Solo I","Solo II","I, II e III"],"Verifica i requisiti: I. La piramide esagonale richiede 12 bastoncini e 7 palline (non bastano!); II. La piramide a base quadrata richiede 8 bastoncini e 5 palline (bastano); III. Il prisma triangolare richiede 9 bastoncini e 6 palline (bastano). Pertanto solo II e III. | Criterio di valutazione: Elencare sempre gli spigoli e i vertici necessari per ciascuna opzione per confrontare!","mc","Sufficienza di bastoncini di plastica (spigoli) e palline (vertici) per strutture 3D (I/II/III)",null],[2,"Per una piramide regolare a base quadrata: (a) la sezione ottenuta tagliando parallelamente alla base è un ______; (b) la sezione ottenuta tagliando verticalmente attraverso il vertice perpendicolarmente alla base è un ______.","(a) quadrato (o quadrilatero); (b) triangolo",[],"La base di una piramide a base quadrata è un quadrato, quindi tagliando parallelamente alla base si ottiene un quadrato più piccolo; tagliando verticalmente attraverso il vertice si ottiene un triangolo isoscele. | Criterio di valutazione: 1 punto per spazio.","fill","Diverse sezioni di una piramide a base quadrata: parallela alla base vs verticale attraverso il vertice",null]],"MATH-P5-15-CUBENET":[[1,"Quale dei seguenti sviluppi piani composti da 6 quadrati \"può\" essere piegato per formare un cubo?","Figura A",["Figura B","Figura C","Figura D"],"Lo schema 1-4-1 può essere piegato in un cubo; gli sviluppi con un blocco 2×2, facce sovrapposte dallo stesso lato o 5 quadrati in fila non possono formare un cubo chiuso. | Criterio di valutazione: Assegnare il punto per la scelta di Figura A.","mc","Sviluppo piano valido del cubo (1-4-1 valido; blocco 2x2, 4-2 dallo stesso lato, cinque in fila non validi)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Per realizzare uno sviluppo piano completo di un \"cilindro\", quale dei seguenti insiemi di figure 2D è necessario?","1 rettangolo e 2 cerchi identici",["1 rettangolo e 1 cerchio","1 settore circolare e 1 cerchio","2 rettangoli e 2 cerchi"],"Aprendo la superficie curva di un cilindro si ottiene 1 rettangolo, e le basi superiore e inferiore sono 2 cerchi identici. | Criterio di valutazione: Assegnare il punto per la scelta di 1 rettangolo e 2 cerchi identici.","mc","Parti dello sviluppo piano di un cilindro (1 rettangolo + 2 cerchi identici)",null],[2,"Per costruire lo scheletro di un parallelepipedo rettangolo di lunghezza 8 cm, larghezza 5 cm e altezza 3 cm, qual è la lunghezza totale del filo metallico necessaria?","64 cm",["16 cm","32 cm","120 cm"],"Un parallelepipedo rettangolo ha 4 spigoli ciascuno per lunghezza, larghezza e altezza: lunghezza totale = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Criterio di valutazione: Assegnare il punto per la scelta di 64 cm; 120 cm è un distrattore derivante dal calcolo errato del volume!","mc","Lunghezza totale dei 12 spigoli dello scheletro di un parallelepipedo rettangolo (3 gruppi di 4 spigoli)",null],[2,"Una scatola di cartone a parallelepipedo rettangolo aperta sopra (lunghezza 10 cm, larghezza 6 cm, altezza 4 cm) ha in totale ______ facce; per realizzarla servono 1 base da 10×6, 2 facce laterali da 10×4 e ______ facce laterali da 6×4.","5, 2",[],"Un parallelepipedo rettangolo aperto sopra non ha la faccia superiore, dando 5 facce in totale: 1 base (10×6) + 2 facce anteriore/posteriore (10×4) + 2 facce sinistra/destra (6×4). | Criterio di valutazione: 1 punto per spazio.","fill","Abbinamento delle dimensioni delle facce opposte nello sviluppo piano di un parallelepipedo aperto sopra",null],[3,"Quando uno sviluppo piano \"1-4-1\" di un cubo (quadrato superiore A; fila centrale da sinistra a destra B, C, D, E; quadrato inferiore F) viene piegato in un cubo:\n(a) La faccia opposta ad \"A\" è la faccia ______;\n(b) La faccia opposta a \"B\" è la faccia ______;\n(c) La faccia opposta a \"C\" è la faccia ______.","(a) F; (b) D; (c) E",[],"In uno sviluppo 1-4-1, le facce separate da un quadrato nella stessa fila sono opposte (B opposta a D, C opposta a E), e le alette superiore e inferiore A e F sono opposte tra loro. | Criterio di valutazione: Tutte le risposte devono essere corrette per ottenere il punteggio.","fill","Ricerca delle facce opposte nello sviluppo piano di un cubo (saltare un quadrato per la faccia opposta)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Quale delle seguenti espressioni algebriche è la forma semplificata di \"y + y + y\"?","3y",["y + 3","y/3","3 - y"],"Sommare 3 volte y uguali equivale a 3 × y; in algebra il segno di moltiplicazione si omette, scrivendo 3y. | Criterio di valutazione: Assegnare il punto per la scelta di 3y.","mc","Semplificazione di espressione algebrica: y + y + y = 3y (non y + 3)",null],[1,"Rispondi usando espressioni algebriche: (a) C'erano 12 bottiglie di bibita in frigorifero. Papà e mamma ne hanno bevute F in totale. Restano ______ bottiglie di bibita; (b) Il salvadanaio di Ming Ming è vuoto. Ogni giorno ci mette $m. Dopo 5 giorni, ha $______ in totale.","(a) 12 - F; (b) 5m",[],"(a) Iniziali meno bevute = 12 - F; (b) $m al giorno × 5 giorni = 5m. | Criterio di valutazione: 1 punto per spazio; scrivere F - 12 per (a) vale 0 punti; omettere il segno di moltiplicazione e scrivere 5m per (b).","fill","Rappresentazione di sottrazioni e moltiplicazioni quotidiane con espressioni algebriche",null],[1,"Quale delle seguenti espressioni algebriche rappresenta \"6 diviso per y, poi sottrai 2\"?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 diviso per y\" si scrive 6/y, e \"poi sottrai 2\" sottrae 2 fuori dalla frazione, dando 6/y - 2; 6/(y - 2) significa 6 diviso per (y - 2). | Criterio di valutazione: Assegnare il punto per la scelta di 6/y - 2.","mc","Prima dividere poi sottrarre vs prima sottrarre poi dividere (effetto di raggruppamento della linea di frazione)",null],[1,"Trova il valore di \"m / 5\" in base al valore di m: (a) Quando m = 45, m / 5 = ______; (b) Quando m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Criterio di valutazione: 1 punto per spazio.","fill","Sostituzione in un'espressione algebrica",null],[2,"Quali delle seguenti sono \"equazioni\"? (Scrivi tutte le lettere corrispondenti alle risposte; tutte devono essere corrette per ottenere il punteggio)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Un'equazione deve contenere sia un'incognita sia il segno di uguale \"=\". A e D sono disuguaglianze; B non ha alcuna incognita; E non ha il segno di uguale (è solo un'espressione algebrica); solo C e F sono equazioni! | Criterio di valutazione: Tutte devono essere corrette; spesso gli studenti trascurano F perché l'incognita si trova al membro destro.","fill","Definizione di equazione: deve avere sia un'incognita sia un segno di uguale (tutto o niente)",null],[1,"Un trapezio isoscele ha una base superiore di 8 cm, una base inferiore di 12 cm e ciascun lato obliquo è lungo B cm. Esprimi il suo perimetro come espressione algebrica nella forma più semplice: ______ cm.","20 + 2B (o 2B + 20)",[],"Perimetro = 8 + 12 + B + B = 20 + 2B cm. | Criterio di valutazione: Togliere punti / 0 punti se non semplificata (8 + 12 + B + B) o se manca un lato obliquo (20 + B).","fill","Espressione algebrica per il perimetro di un trapezio isoscele (due lati obliqui = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Un parallelogramma ha una base di 9 m, un'altezza di Y m e un lato obliquo di 6 m. Esprimi la sua area come espressione algebrica: ______ m².","9Y",[],"Area del parallelogramma = base × altezza = 9 × Y = 9Y m² (il lato obliquo di 6 m è superfluo). | Criterio di valutazione: Scrivere 6Y o 54 vale 0 punti.","fill","Espressione algebrica per l'area del parallelogramma con lato obliquo distrattore",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Un'insegnante divide un barattolo di K stelline portafortuna in parti uguali tra Tsz Ching e 3 compagni di classe. Esprimi il numero di stelline portafortuna che riceve ciascuna persona come espressione algebrica: ______.","K / 4",[],"Tsz Ching più 3 compagni di classe fa 1 + 3 = 4 persone in totale, quindi ciascuna persona riceve K / 4 stelline portafortuna. | Criterio di valutazione: Scrivere K / 3 (dimenticando di includere Tsz Ching) vale 0 punti!","fill","Conteggio nascosto delle persone nell'espressione algebrica: protagonista più 3 compagni (dividere per 4, non per 3!)",null],[3,"L'indice UV di oggi è P, che è esattamente 2 volte l'indice UV di ieri; l'indice UV previsto per domani è 3 in più rispetto a quello di ieri. Esprimi l'indice UV previsto per domani come espressione algebrica: ______.","P / 2 + 3",[],"Oggi è 2 volte ieri, quindi l'indice UV di ieri era P / 2; domani è 3 in più rispetto a ieri, dando P / 2 + 3. | Criterio di valutazione: Errore comune del multiplo inverso è scrivere 2P + 3 (0 punti).","fill","Inversione di un multiplo per esprimere algebricamente la quantità di ieri (P ÷ 2, non 2P)",null],[1,"Ogni scatola di matite contiene Y matite. La signorina Lee compra 8 scatole e dà 5 matite ai suoi alunni. La signorina Lee ora ha ______ matite.","8Y - 5",[],"8 scatole contengono 8Y matite in totale; dopo aver dato via 5 matite, restano 8Y - 5 matite. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Espressione algebrica in due passaggi: comprare 8 scatole da Y matite e darne via 5",null]],"MATH-P5-09-EQUATION1":[[1,"Risolvi le seguenti equazioni: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Criterio di valutazione: Errore comune in (b): calcolare 24 ÷ 12 = 2 (0 punti).","fill","Risoluzione di equazioni a un passaggio con moltiplicazione e divisione",null],[1,"Risolvi l'equazione: y / 24 = 1 / 4, y = ______.","6",[],"Moltiplica entrambi i membri per 24: y = (1/4) × 24 = 6. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Risoluzione di un'equazione a un passaggio con una frazione",null],[1,"Risolvi le seguenti equazioni: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Criterio di valutazione: 1 punto per spazio; errore comune in (a): vedere due 22 ed eliderli erroneamente ottenendo 0!","fill","Risoluzione di equazioni a due passaggi: spostare prima il termine noto e poi dividere per il coefficiente",null],[1,"Il fratello maggiore ha k adesivi. La sorella minore ha 5 adesivi in più del doppio del numero di adesivi del fratello maggiore. Sapendo che la sorella minore ha 31 adesivi, quale delle seguenti equazioni può essere usata per trovare il numero di adesivi del fratello maggiore?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 in più di 2 volte gli adesivi del fratello maggiore è 2k + 5, che è uguale ai 31 adesivi della sorella minore, quindi l'equazione è 2k + 5 = 31. | Criterio di valutazione: Assegnare il punto per la scelta di 2k + 5 = 31.","mc","Scelta dell'equazione corretta a partire da una descrizione verbale",null],[1,"Il signor Wong compra 2 cartelline identiche e una scatola di penne a sfera che costa $30, pagando $100 in totale. Quanto costa ciascuna cartellina? (Risolvi con il metodo dell'equazione)","$35",[],"Sia $y il prezzo di ciascuna cartellina.\n2y + 30 = 100\n2y = 70\ny = 35\nRisposta: Ciascuna cartellina costa $35. | Criterio di valutazione: Regola inderogabile di HK: bisogna definire un'incognita e impostare un'equazione; usare l'aritmetica (100 - 30) ÷ 2 vale 0 punti per l'intera domanda!","word","Obbligo di risolvere con equazione (definire incognita, impostare equazione, risolvere, frase conclusiva)",null],[2,"La mamma compra una scatola di caramelle e le divide in parti uguali in due barattoli di vetro. Dopo che la sorella maggiore mette altre 10 caramelle in ciascun barattolo di vetro, ogni barattolo ha 38 caramelle. Quante caramelle c'erano inizialmente nella scatola? (Risolvi con il metodo dell'equazione)","56 caramelle",[],"Sia x il numero iniziale di caramelle nella scatola.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nRisposta: Inizialmente nella scatola c'erano 56 caramelle. | Criterio di valutazione: Risolvere con equazione; sottrarre prima 10 e poi moltiplicare per 2 (moltiplicare prima per 2 senza moltiplicare 10 ottenendo x + 10 = 76 vale 0 punti).","word","Problema con equazione di divisione a due passaggi (x/2 + 10 = 38)",null],[3,"Un rettangolo ha una lunghezza di y cm, una larghezza di 7 cm e un perimetro di 38 cm. Imposta un'equazione per trovare la lunghezza del rettangolo: y = ______ cm.","12",[],"Equazione: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Criterio di valutazione: Assegnare il punto per un'equazione valida e la soluzione corretta y = 12.","fill","Equazione a due passaggi con parentesi (2(y + 7) = 38) collegata al perimetro del rettangolo",null],[1,"Risolvi l'equazione: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Criterio di valutazione: Assegnare il punto per la risposta corretta.","fill","Risoluzione di un'equazione di addizione a due passaggi",null]],"MATH-P5-18-COMPBAR":[[1,"Osserva attentamente il grafico a barre composto affiancato \"Vendite di zuppe dolci in pasticceria (Gen–Apr)\" (Zuppa di fagioli rossi vs Zuppa di fagioli verdi, in ciotole): Gen (120, 100), Feb (90, 140), Mar (160, 200), Apr (150, 110).\n(a) Il numero di ciotole di Zuppa di fagioli verdi vendute a marzo è 2 volte quello venduto a ______;\n(b) I mesi in cui sono state vendute meno ciotole di Zuppa di fagioli verdi rispetto alla Zuppa di fagioli rossi sono ______ e ______ (tutti devono essere corretti per ottenere il punteggio);\n(c) Da gennaio ad aprile, sono state vendute in totale ______ ciotole di Zuppa di fagioli rossi.","(a) Gennaio (o Gen); (b) Gennaio, Aprile (o Gen, Apr); (c) 520",[],"(a) 200 ciotole di Zuppa di fagioli verdi a marzo sono 2 volte le 100 ciotole di gennaio; (b) Gennaio (100 < 120) e Aprile (110 < 150); (c) 120 + 90 + 160 + 150 = 520 ciotole. | Criterio di valutazione: Tutte le risposte in (b) devono essere corrette per ottenere il punteggio.","fill","Confronto di due serie in un grafico a barre composto affiancato",{"kind":"compound_bar_chart","style":"side_by_side","title":"Vendite di zuppe dolci in pasticceria (Gen–Apr)","series":["Zuppa di fagioli rossi","Zuppa di fagioli verdi"],"items":[{"label":"Gen","v1":120,"v2":100},{"label":"Feb","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Apr","v1":150,"v2":110}]}],[1,"Osserva attentamente il grafico a barre composto impilato \"Produzione annuale di smartphone (10 000 unità)\" (1º semestre, 2º semestre): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) Nel 2º semestre del ______, l'azienda non ha prodotto alcun smartphone;\n(b) La produzione del 1º semestre nel 2023 costituisce ______ della produzione totale di quell'anno (ridotta ai minimi termini).","(a) 2022; (b) 9/20",[],"(a) La produzione del 2º semestre nel 2022 è 0; (b) Produzione totale nel 2023 = 45 + 55 = 100 (diecimila unità), quindi 1º semestre = 45/100 = 9/20. | Criterio di valutazione: Togliere punti se (b) non è semplificata (45/100).","fill","Lettura dei totali e dell'anno di produzione zero da un grafico a barre composto impilato",{"kind":"compound_bar_chart","style":"stacked","title":"Produzione annuale di smartphone (10 000 unità)","series":["1º semestre","2º semestre"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Secondo il grafico a barre composto affiancato \"Utilizzo delle strutture scolastiche il mese scorso (Visite)\": Biblioteca (Ragazzi 60, Ragazze 90), Aula di informatica (Ragazzi 80, Ragazze 70), Aula di musica (Ragazzi 40, Ragazze 50), Aula magna (Ragazzi 75, Ragazze 45).\n(a) Quali due strutture hanno avuto lo stesso \"numero totale di visite\"? (Tutte devono essere corrette per ottenere il punteggio) ______ e ______;\n(b) Le ragazze hanno fatto ______ visite in più in Biblioteca rispetto all'Aula di musica.","(a) Biblioteca, Aula di informatica; (b) 40",[],"(a) Biblioteca: 60 + 90 = 150, Aula di informatica: 80 + 70 = 150, che sono uguali; (b) 90 - 50 = 40 visite. | Criterio di valutazione: Tutte le risposte in (a) devono essere corrette per ottenere il punteggio.","fill","Combinazione di ragazzi e ragazze in un grafico a barre composto per trovare le strutture con totali uguali",{"kind":"compound_bar_chart","style":"side_by_side","title":"Utilizzo delle strutture scolastiche il mese scorso (Visite)","series":["Ragazzi","Ragazze"],"items":[{"label":"Biblioteca","v1":60,"v2":90},{"label":"Aula di informatica","v1":80,"v2":70},{"label":"Aula di musica","v1":40,"v2":50},{"label":"Aula magna","v1":75,"v2":45}]}],[1,"Un ristorante cinese ha venduto dim sum il mese scorso: Piccolo 8588 piatti, Medio 2262 piatti, Grande 4896 piatti, Speciale 6933 piatti. Prima \"arrotonda tutti i dati alle migliaia più vicine\", poi disegna un pittogramma usando 1 ● per rappresentare 1000 piatti. Quanti ● devono essere disegnati complessivamente per i dim sum Piccolo e Grande? ______","14",[],"Piccolo: 8588 -> 9000 (9 ●); Grande: 4896 -> 5000 (5 ●); in totale 9 + 5 = 14 ●. | Criterio di valutazione: Arrotondare prima ciascuna categoria prima di contare i simboli (non sommare prima e poi arrotondare).","fill","Arrotondamento dei dati alle migliaia più vicine per realizzare un pittogramma con 1 simbolo che rappresenta 1000",null],[1,"Un commesso ha lavorato 8 1/5 ore lunedì, 7 ore martedì e 9 1/10 ore mercoledì. Qual è stato il suo tempo medio di lavoro al giorno in questi tre giorni? (Dai la risposta ridotta ai minimi termini)","8 1/10 ore",[],"Media al giorno: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (ore)\nRisposta: Il suo tempo medio di lavoro è stato di 8 1/10 ore al giorno. | Criterio di valutazione: Sono richiesti l'espressione completa, la forma ai minimi termini e la frase conclusiva.","word","Media di numeri misti (ore totali di lavoro in 3 giorni diviso 3)",null],[2,"A ottobre, la Gelateria Filiale A ha venduto 4 gusti di gelato: Vaniglia 240 coppette, Cioccolato 310 coppette, Fragola 190 coppette e Mango 260 coppette; la Filiale B ha venduto 920 coppette degli stessi 4 gusti in totale.\n(a) La Filiale A ha venduto in media ______ coppette per gusto;\n(b) La differenza nelle vendite totali tra le due filiali a ottobre è stata di ______ coppette.","(a) 250; (b) 80",[],"(a) Totale Filiale A = 240 + 310 + 190 + 260 = 1000 coppette, media per gusto = 1000 ÷ 4 = 250 coppette; (b) 1000 - 920 = 80 coppette. | Criterio di valutazione: 1 punto per spazio.","fill","Calcolo della media delle vendite per gusto per la Filiale A e della differenza nelle vendite totali",null],[2,"I voti dell'esame finale di Siu Mei in quattro materie (punteggio massimo 100 per materia): Cinese 82, Inglese 74, Matematica 91, Studi Generali 78. Se 75–84 punti corrispondono al Livello B:\n(a) Siu Mei ha ottenuto il Livello B in ______ materie;\n(b) In tutte e quattro le materie, Siu Mei ha perso ______ punti in totale.","(a) 2; (b) 75",[],"(a) I punteggi tra 75 e 84 sono Cinese (82) e Studi Generali (78), 2 materie (Inglese 74 è sotto 75); (b) Punteggio massimo per 4 materie = 400, totale ottenuto = 82 + 74 + 91 + 78 = 325, punti totali persi = 400 - 325 = 75. | Criterio di valutazione: 1 punto per spazio.","fill","Interpretazione delle fasce di valutazione (75-84) e calcolo dei punti totali persi dai voti d'esame",null],[3,"La scorsa settimana, due filiali di una pasticceria hanno venduto cheesecake ($45 ciascuna) e torte al mango ($38 ciascuna): la filiale di Central ha venduto 60 cheesecake e 50 torte al mango; la filiale di Causeway Bay ha venduto 48 cheesecake e 65 torte al mango. Il ricavo totale da questi due tipi di torte nelle due filiali differiva di $______.","30",[],"Filiale di Central = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; filiale di Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; differenza = 4630 - 4600 = $30. | Criterio di valutazione: Calcolare accuratamente ciascuna somma ponderata prima di sottrarre.","fill","Combinazione dei dati di vendita con i prezzi unitari per trovare la differenza di ricavo tra due filiali",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei è in piedi rivolta verso Sud-Est. Dopo aver girato a sinistra di un angolo retto, verso quale direzione è rivolta ora la sua \"schiena\"?","Sud-Ovest",["Sud-Est","Nord-Est","Nord-Ovest"],"Essere rivolta verso Sud-Est e girare a sinistra di 90° (in senso antiorario) la fa guardare verso Nord-Est; quando guarda verso Nord-Est, la sua \"schiena\" è rivolta verso Sud-Ovest! | Criterio di valutazione: Assegnare il punto per la scelta di Sud-Ovest; non notare \"schiena\" porta a scegliere erroneamente Nord-Est.","mc","Ripasso degli 8 punti cardinali: girare di un angolo retto e poi chiedere la direzione alle spalle",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "it") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
