(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Daan', 'Emma', 'Sem', 'Sophie', 'Lucas', 'Julia', 'Bram', 'Tess', 'Noah', 'Lotte', 'Finn', 'Mila', 'Luuk', 'Zoë', 'Jesse', 'Sara'];
  var ADULTS = ['Meester Bakker', 'Juf De Vries', 'Directeur Van Dijk', 'Mama', 'Papa', 'Mevrouw De Vries', 'Tante Lisa', 'Oom Karel', 'Oom Bas', 'Meneer Jansen'];
  var SHOPS = ['kantoorboekhandel', 'supermarkt', 'sportwinkel', 'boekwinkel', 'speelgoedwinkel', 'warenhuis', 'elektronicawinkel', 'bakkerij', 'fruitwinkel', 'kledingwinkel'];
  var PLACES = ['school', 'bibliotheek', 'sporthal', 'park', 'metrostation', 'buurthuis', 'zwembad', 'winkelcentrum', 'fietspark', 'pier'];
  var ITEMS_STATIONERY = ['balpen', 'schrift', 'markeerstift', 'liniaal', 'etui', 'viltstift', 'map', 'gum'];
  var ITEMS_SNACK = ['koekje', 'chocolade', 'vruchtensap', 'melk', 'eiertaartje', 'brood', 'appel', 'sinaasappel', 'waterijsje', 'sandwich'];
  var ITEMS_SPORT = ['sportschoenen', 'schooltas', 'voetbal', 'badmintonracket', 'sportshirt', 'drinkfles', 'fietshelm', 'zwembril'];
  var CLUBS = ['koor', 'basketbalteam', 'programmeerclub', 'wiskundeteam', 'tekenclub', 'atletiekteam', 'zwemteam', 'schaakclub'];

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
      return r ? (w + ' en ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' euro') : (v.toFixed(1).replace(/\.0$/, '') + ' euro');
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
    var DIRS8 = ['noorden', 'noordoosten', 'oosten', 'zuidoosten', 'zuiden', 'zuidwesten', 'westen', 'noordwesten'];
    var SOLIDS8 = ['driehoekige piramide', 'vierhoekige piramide', 'vijfhoekige piramide', 'zeshoekige piramide', 'driehoekig prisma', 'vierhoekig prisma', 'vijfhoekig prisma', 'zeshoekig prisma'];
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
          cand = 'Eerst naar het ' + DIRS8[(i1 + guard) % 8] + ', en dan naar het ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Voor het plaatsen</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Lengte ' + L + ' cm × breedte ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Voorwerp') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Na het plaatsen (volledig ondergedompeld)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Diameter ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Diameter ' + rOrD + ' ' + u) : ('Straal ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Recht stuk ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Breedte (diameter) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Straal grote cirkel ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Zijde vierkant ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Afstand(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Tijd(' + (tUnit || 'uur') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">inspringende hoek a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Verkoop') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Diameter ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Hoogte ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Zijvlak (rechthoek)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['nl'] = root.LM_MATH_BANKS_BY_LANG['nl'] || {};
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
      var vals = [tens, ones], lbls = ['T', 'E'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'waskrijtje') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Links</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Rechts →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Bekijk het tienveld op de afbeelding. Hoeveel stippen zijn er in totaal?',
        n + ' stippen', [(n + 1) + ' stippen', (n - 1) + ' stippen', (n - 10) + ' stippen'],
        'Het linker tienveld is vol met 10 stippen, het rechter heeft ' + (n - 10) + ' stippen, samen ' + n + ' stippen.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Vul de ontbrekende waarde in door vooruit te tellen: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + '. Welk getal hoort er in □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Tel vooruit met stappen van 1: ' + (start + 1) + ' wordt gevolgd door ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Vul de ontbrekende waarde in door achteruit te tellen: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Welk getal hoort er in □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Tel steeds 1 terug, dan krijg je ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Welk van de volgende getallen is een oneven getal?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Als je per twee groepeert en er blijft 1 over, is het een oneven getal (eindigt op 1, 3, 5, 7 of 9), dus ' + odd + ' is oneven.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Welk van de volgende getallen is een even getal?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Als je per twee groepeert en er blijft niets over, is het een even getal (eindigt op 0, 2, 4, 6 of 8), dus ' + even + ' is even.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Tel vooruit met sprongen van 2: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Welk getal hoort er in □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Tel er steeds 2 bij op: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Vul in volgens het patroon van oneven getallen: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Welk getal hoort er in □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Opeenvolgende oneven getallen tellen er telkens 2 bij op: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Van de vier getallen \'' + a + ', ' + b + ', 9, ' + (a - 2) + '\', welk getal is het 【grootst】?',
        String(b), [String(a), '9', String(a - 2)],
        'Bij vooruit tellen geldt: hoe verder naar achteren een getal staat, hoe groter het is, dus ' + b + ' is het grootst.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Welke twee buurgetallen staan direct voor en na \'' + n + '\'?',
        (n - 1) + ' en ' + (n + 1), [(n - 2) + ' en ' + (n + 2), n + ' en ' + (n + 1), (n - 1) + ' en ' + (n + 2)],
        'Het getal ervoor is ' + n + ' − 1 = ' + (n - 1) + ', en het getal erna is ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 tiental en ' + u + ' eenheden samen, hoeveel is dat?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Uit hoeveel \'tientallen\' bestaat het getal \'20\'?',
        '2 tientallen', ['20 tientallen', '1 tiental', '10 tientallen'],
        '10 + 10 = 20, dus 20 bestaat uit 2 tientallen.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'veertien', 'veertig', 'eentienvier', 'elf'], ['17', 'zeventien', 'zeventig', 'eenzeven', 'elf'], ['19', 'negentien', 'negentig', 'eennegen', 'twaalf']]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' wordt uitgesproken als \'' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Hoeveel \'even getallen\' zijn er van 1 tot en met 10?',
        '5 getallen', ['4 getallen', '6 getallen', '10 getallen'],
        'De even getallen zijn 2, 4, 6, 8 en 10, dus precies 5 getallen!',
        { mode: 'fill', trap: 'Eindgetal 10 vergeten mee te tellen bij de even getallen' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Er is een getal dat groter is dan 15, maar kleiner dan 19, en het is een \'oneven getal\'. Welk getal is dit?',
        '17', ['16', '18', '15'],
        'Tussen 15 en 19 liggen 16, 17 en 18; daarvan is alleen 17 een oneven getal!',
        { mode: 'fill', trap: 'Meerdere voorwaarden: even/oneven en getalbereik' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 kinderen staan in de rij voor een ijsje. Daan staat op de \'5e plek\'. Hoeveel kinderen staan er 【voor】 Daan?',
        '4 kinderen', ['5 kinderen', '3 kinderen', '8 kinderen'],
        'Op de 5e plek staan betekent dat er 5 - 1 = 4 kinderen voor hem staan (de 1e, 2e, 3e en 4e)!',
        { mode: 'fill', trap: 'Op plek N staan er N - 1 kinderen voor' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' kinderen staan in een rij. Vanaf vooraan geteld staat Emma op de ' + pos + ' e plek. Hoeveel kinderen staan er 【achter】 Emma?',
        behind + ' kinderen', [(behind + 1) + ' kinderen', (pos - 1) + ' kinderen', pos + ' kinderen'],
        'Trek Emma en de ' + pos + ' kinderen voor haar ervan af: ' + tot + ' − ' + pos + ' = ' + behind + ' kinderen!',
        { mode: 'fill', trap: 'Aantal achteraan = totaal min positie in de rij' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '【Tel terug】 in sprongen van 2: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Welk getal hoort er in □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Bij terugtellen haal je er telkens 2 af: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (let op dat je er niet per ongeluk 2 bij optelt!).',
        { mode: 'fill', trap: 'Per ongeluk vooruit geteld in plaats van teruggeteld' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Zet \'13, 9, 20, 16\' van 【groot naar klein】 (alleen punten als alles goed is):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Van groot naar klein: 20 > 16 > 13 > 9 (let op dat de vraag van groot naar klein vraagt!).',
        { mode: 'mc', trap: 'Volgorde van groot naar klein niet goed gelezen' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Denkvraag) Kinderen staan in de rij voor een prijs. Voor Sem staan ' + front + ' kinderen en achter hem staan ' + back + ' kinderen. Hoeveel kinderen staan er 【in totaal】 in deze rij? (Vergeet Sem zelf niet mee te tellen!)',
        tot + ' kinderen', [(front + back) + ' kinderen', (front + back - 1) + ' kinderen', (tot + 1) + ' kinderen'],
        front + ' + ' + back + ' + 1 (Sem zelf) = ' + tot + ' kinderen!',
        { mode: 'word', trap: 'Hoofdpersoon zelf vergeten mee te tellen bij het totaal' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Denkvraag) Kinderen staan naast elkaar voor een groepsfoto. Vanaf links geteld staat Sophie op de ' + L + ' e plek, en vanaf rechts geteld staat Sophie op de ' + R + ' e plek. Hoeveel kinderen staan er in totaal in deze rij? (Let op: Sophie is twee keer geteld!)',
        tot + ' kinderen', [(L + R) + ' kinderen', (L + R + 1) + ' kinderen', (tot - 1) + ' kinderen'],
        L + ' + ' + R + ' − 1 = ' + tot + ' kinderen (Sophie is dubbel geteld, dus trek er 1 af!).',
        { mode: 'word', trap: 'Tel posities van links en rechts op en trek de dubbel getelde persoon af' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Splits 10 in twee delen: 10 kun je splitsen in ' + a + ' en □. Wat is □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' en ' + b + ' vormen samen 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' en ' + b + ' zijn samen hoeveel?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' kun je splitsen in ' + a + ' en hoeveel?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' kun je splitsen in ' + a + ' en hoeveel?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', dus je splitst het in ' + a + ' en ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' kun je gelijk verdelen in twee dezelfde getallen: ' + tot + ' = □ + □. Wat is □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 en ' + u + ' zijn samen hoeveel?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Er zijn ' + tot + ' appels verdeeld over een rode en een gele mand. In de rode mand liggen ' + a + ' appels. Hoeveel appels liggen er in de gele mand?',
        b + ' appels', [(b + 1) + ' appels', (b - 1) + ' appels', (tot + a) + ' appels'],
        tot + ' splits je in ' + a + ' en ' + b + ', dus in de gele mand liggen ' + b + ' appels.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Welk tweetal getallen is samen precies \'' + tot + '"?',
        a + ' en ' + b, [a + ' en ' + (b + 1), (a - 1) + ' en ' + b, (a + 1) + ' en ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Bekijk het tienveld (de eierdoos van 10) hierbij. Er liggen al ' + n + ' stippen in. Hoeveel stippen moeten er nog bij om precies 10 te hebben?',
        need + ' stippen', [n + ' stippen', (need + 1) + ' stippen', (need - 1) + ' stippen'],
        'Tel de lege vakjes (of reken 10 - ' + n + ')= ' + need + ' stippen.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' en ' + b + ' zijn samen hoeveel?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15 snoepjes worden verdeeld tussen broer en zus. De broer krijgt ' + a + ' snoepjes. Hoeveel snoepjes krijgt de zus?',
        b + ' stippen', [(b + 1) + ' stippen', (b - 1) + ' stippen', (tot + a) + ' stippen'],
        '15 splits je in ' + a + ' en ' + b + ', dus de zus krijgt ' + b + ' stippen.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Welk paar getallen vormt samen 【niet】 10?',
        '4 en 7', ['3 en 7', '2 en 8', '4 en 6'],
        '4 + 7 = 11 ≠ 10; de andere drie paren vormen samen wel 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Splits ' + tot + ' in drie delen: ' + a + ', ' + b + ' en □. Welk getal moet er in □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Tel eerst de twee bekende delen op: ' + a + ' + ' + b + ' = ' + (a + b) + '; het derde deel = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Vergeten het tweede deel af te trekken bij het splitsen in drieën' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'Verdeel 6 snoepjes tussen een grote broer en een kleine broer (ieder krijgt minstens 1 snoepje). Op hoeveel verschillende manieren kan dat?',
        '5 manieren (1 en 5, 2 en 4, 3 en 3, 4 en 2, 5 en 1)', ['3 manieren', '6 manieren', '4 manieren'],
        'De grote broer kan 1, 2, 3, 4 of 5 snoepjes krijgen, dus in totaal 5 manieren!',
        { mode: 'mc', trap: 'Alle geordende verdelingen over twee personen onderscheiden' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Kun je ' + odd + ' knikkers eerlijk verdelen over twee personen (zonder een knikker doormidden te breken), zodat beiden precies evenveel knikkers krijgen?',
        'Nee, want ' + odd + ' is een oneven getal, dus bij eerlijk verdelen blijft er altijd 1 knikker over',
        ['Ja, ieder krijgt ' + Math.floor(odd / 2) + ' knikkers zonder rest', 'Ja, want elk getal groter dan 10 kun je eerlijk verdelen', 'Ja, ieder krijgt 5 knikkers'],
        'Alleen even getallen kunnen gelijk verdeeld worden in twee dezelfde hele getallen; bij een oneven getal blijft er altijd 1 over!',
        { mode: 'mc', trap: 'Een oneven getal is niet gelijk in twee hele delen te verdelen' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Een getal kun je splitsen in ' + a + ' en ' + b + '. Als je dit getal in plaats daarvan splitst in 10 en □, wat is □ dan?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Het oorspronkelijke getal is ' + a + ' + ' + b + ' = ' + tot + ', en dat splits je opnieuw in 10 en ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Eerst het oorspronkelijke getal samenstellen en daarna opnieuw splitsen' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'In een doos zitten ' + n + ' pennen, verdeeld over een rode zak en een blauwe zak. Als er in het rode zakje ' + n + ' pennen zitten, hoeveel pennen zitten er dan in het blauwe zakje?',
        '0 pennen', ['1 pen', n + ' pennen', (n - 1) + ' pennen'],
        n + ' kun je splitsen in ' + n + ' en 0, dus het blauwe zakje is leeg (0 pennen).',
        { mode: 'fill', trap: 'Splitsen met 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Verdeel 10 snoepjes tussen Daan en Emma, waarbij Daan \'2 snoepjes meer\' krijgt dan Emma. Hoeveel snoepjes krijgt ieder?',
        'Daan 6 snoepjes, Emma 4 snoepjes', ['Daan 7 snoepjes, Emma 3 snoepjes', 'Daan 5 snoepjes, Emma 5 snoepjes', 'Daan 8 snoepjes, Emma 2 snoepjes'],
        '6 + 4 = 10 en 6 - 4 = 2, dat klopt precies!',
        { mode: 'mc', trap: 'Splitsen met voorwaarde (som 10 en verschil 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Denkvraag) Zet \'' + pack[0] + '\' splitsen in drie \'opeenvolgende hele getallen\' (elk getal verschilt telkens 1) die je bij elkaar optelt. Welke drie getallen zijn dat?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' verschillen telkens 1 en zijn samen precies ' + pack[0] + '!',
        { mode: 'mc', trap: 'Splitsen in drie opeenvolgende hele getallen' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Denkvraag) Gegeven is ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', en ● = ' + b + '. Hoeveel is ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Tweestaps symboolsubstitutie' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Bereken: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Aanvullen tot 10: splits ' + b + ' in 1 en ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Aanvullen tot 10: ' + a + ' + ' + (10 - a) + ' = 10, plus ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Bereken: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Aftrekken via 10: splits ' + a + ' in 10 en ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Aftrekken via 10: 10 - ' + b + ' = ' + (10 - b) + ', plus de eenheden ' + (a - 10) + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Eenheden optellen: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', plus 10 geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Eenheden aftrekken, het tiental 1 blijft staan: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Reken eerst uit: ' + a + ' + ' + c + ' = 10, plus ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Reken eerst uit: ' + a + ' − ' + b + ' = 10, reken dan uit: 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Als je 8 + ' + b + ' uitrekent door aan te vullen tot 10, in welke twee getallen moet je ' + b + ' dan eerst splitsen om van 8 een 10 te maken?',
        '2 en ' + (b - 2), ['1 en ' + (b - 1), '3 en ' + (b - 3), '8 en ' + b],
        'Bij 8 moet 2 bij voor 10, dus splits ' + b + ' in 2 en ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' had eerst ' + a + ' snoepjes, en mama geeft haar er nog ' + b + ' bij. Hoeveel snoepjes heeft ze nu in totaal?',
        tot + ' stippen', [(tot - 1) + ' stippen', (tot + 1) + ' stippen', Math.abs(a - b) + ' stippen'],
        a + ' + ' + b + ' = ' + tot + ' stippen.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Op het bord liggen ' + a + ' koekjes. Het hondje eet er stiekem ' + b + ' op. Hoeveel koekjes liggen er nog op het bord?',
        rem + ' koekjes', [(rem + 1) + ' koekjes', (rem - 1) + ' koekjes', (a + b) + ' koekjes'],
        a + ' − ' + b + ' = ' + rem + ' koekjes.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Vul in: ' + a + ' + □ = ' + tot + ', welk getal moet er in het vakje □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Onbekende opteller vinden met aftrekken' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Vul in: ' + a + ' − □ = ' + b + ', welk getal moet er in het vakje □? (Let op: gebruik niet per ongeluk optellen!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Aftrekker = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Onbekende aftrekker foutief opgeteld' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Er zijn ' + a + ' stickers, vergeleken met ' + p[1] + '\' meer\' met ' + diff + ' stuks. ' + p[1] + ' heeft hoeveel stickers?',
        b + ' stickers', [(a + diff) + ' stickers', (b + 1) + ' stickers', (b - 1) + ' stickers'],
        p[0] + ' heeft meer, dus ' + p[1] + ' heeft minder: ' + a + ' − ' + diff + ' = ' + b + ' stickers (let op: bij \'meer\' niet meteen optellen!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: aftrekken bij \'meer\'' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Er zijn ' + a + ' kleurpotloden, vergeleken met ' + p[1] + '\' minder\' met ' + diff + ' stuks. ' + p[1] + ' heeft hoeveel kleurpotloden?',
        b + ' pennen', [Math.abs(a - diff) + ' pennen', (b - 1) + ' pennen', (b + 1) + ' pennen'],
        p[0] + ' heeft minder, dus ' + p[1] + ' heeft meer: ' + a + ' + ' + diff + ' = ' + b + ' kleurpotloden (let op: bij \'minder\' niet meteen aftrekken!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: optellen bij \'minder\'' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Op tafel liggen ' + a + ' appels, ' + b + ' sinaasappels en ' + c + ' speelgoedauto\'s. Hoeveel stuks [fruit] liggen er in totaal op tafel?',
        tot + ' appels', [(tot + c) + ' appels', (a + c) + ' appels', (b + c) + ' appels'],
        'Speelgoedauto\'s zijn geen fruit! Er ligt in totaal aan fruit: ' + a + ' + ' + b + ' = ' + tot + ' appels.',
        { mode: 'fill', trap: 'Afleiding door overbodige informatie' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Maak beide kanten gelijk: ' + a + ' + ' + b + ' = ' + c + ' + □. Welk getal moet er in het vakje □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Linkerkant = ' + sum + ', rechterkant ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (vul niet zomaar de som ' + sum + ' rechtstreeks in bij □!).',
        { mode: 'fill', trap: 'Gelijkheidsbalans: linkersom foutief direct rechts ingevuld' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Redactiesom) In de schoolbus zaten eerst ' + start + ' leerlingen. Bij de halte stapten er ' + off + ' uit, en stapten er ' + on + ' in. Hoeveel leerlingen zitten er nu in de schoolbus?',
        ans + ' kinderen', [(start - off) + ' kinderen', (start + off + on) + ' kinderen', (ans + 1) + ' kinderen'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' leerlingen.',
        { mode: 'word', trap: 'Tweestaps redactiesom: eerst aftrekken, dan optellen' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Denkvraag) Daan heeft ' + eaten + ' aardbeien opgegeten en er liggen er nog ' + left + ' op het bord. Hoeveel aardbeien lagen er [oorspronkelijk] op het bord?',
        orig + ' stippen', [Math.abs(eaten - left) + ' stippen', (orig - 1) + ' stippen', (orig + 1) + ' stippen'],
        'Tel de opgegeten en de overgebleven aardbeien bij elkaar op: ' + eaten + ' + ' + left + ' = ' + orig + ' aardbeien (let op: bij \'opgegeten\' niet blindelings aftrekken!).',
        { mode: 'word', trap: 'Terugrekenen naar beginhoeveelheid (optellen bij \'opgegeten\')' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Er lagen eerst 5 koekjes op het bord. Ze zijn allemaal opgegeten. Hoeveel koekjes liggen er nu op het bord?',
        '0 koekjes', ['1 koekje', '5 koekjes', '10 koekjes'],
        'Alles is op, dus er is \'niets\' meer; dat schrijf je met het cijfer 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Bereken: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Elk getal plus 0 blijft hetzelfde getal ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Bereken: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Bereken: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Min 0 betekent dat er niets wordt weggehaald, dus het antwoord blijft ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Als je twee dezelfde getallen van elkaar aftrekt, is het antwoord altijd 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Wat betekent het streepje \'0\' helemaal links op een liniaal?',
        'Het \'beginpunt\' om lengte te meten', ['Deze liniaal is kapot', 'De lengte is 10 centimeter', 'Een plek die je niet hoeft uit te lijnen'],
        'Behalve \'niets\' betekent 0 op een liniaal ook het \'beginpunt\' van het meten.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Welk van de vier getallen \'0, 3, 1, 5\' is het [kleinst]?',
        '0', ['1', '3', '5'],
        '0 is kleiner dan 1, dus 0 is het kleinst.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Bereken: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 min 0 blijft 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Vul het ontbrekende getal in op volgorde: 0, □, 2, 3, 4. Wat moet er in het vakje □?',
        '1', ['0', '5', '10'],
        'Het volgende getal na 0 is 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Wat is de functie van de \'0\' op de plaats van de eenheden in het getal \'20\'?',
        'Het geeft aan dat er 0 losse eenheden zijn en houdt de plaats bezet (als je hem weghaalt wordt het 2!)',
        ['Hij heeft geen functie en mag gewoon worden weggelaten', 'Het betekent dat er 20 eenheden zijn', 'Het betekent dat er 1 minder is'],
        'De 0 bij de eenheden werkt als \'plaatshouder\', zodat de 2 bij de tientallen blijft staan voor 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Is het getal \'0\' in de wiskunde oneven of even?',
        'Even', ['Oneven', 'Zowel oneven als even', 'Een getal groter dan 1'],
        '0 is deelbaar door 2 en ligt net als 2, 4, 6 steeds 2 stappen uit elkaar, dus 0 is even!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Een pen kost ' + p + ' euro. Daan betaalt precies ' + p + ' euro. Hoeveel euro krijgt hij terug van de verkoper?',
        '0 euro', ['1 euro', p + ' euro', '10 euro'],
        p + ' − ' + p + ' = 0 euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Vul in: ' + a + ' - □ = 0. Welk getal moet er in het vakje □?',
        String(a), ['0', '1', String(a - 1)],
        'Als je een getal van zichzelf aftrekt, krijg je 0: ' + a + ' − ' + a + ' = 0 (vul niet per ongeluk 0 in!).',
        { mode: 'fill', trap: 'Bij a - □ = 0 foutief 0 ingevuld' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Vul in: ' + a + ' − □ = ' + a + ', welk getal moet er in het vakje □?',
        '0', [String(a), '1', String(a - 1)],
        'Alleen als je 0 aftrekt blijft de waarde gelijk: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Bij a - □ = a foutief a ingevuld' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'In de winter geeft de thermometer op een besneeuwde berg \'0°C\' aan. Wat betekent dat?',
        'De temperatuur is precies het vriespunt waarop water bevriest (erg koud)',
        ['Er is helemaal geen temperatuur', 'Het is erg warm weer', 'De thermometer is kapot'],
        'Op een thermometer is 0°C het vriespunt (ijspunt), niet \'geen temperatuur\'!',
        { mode: 'mc', trap: '0 op een thermometer is het vriespunt, niet \'niets\'' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Vergelijk \'9 - 9\' en \'0 + 1\'. Welke som heeft een grotere uitkomst?',
        '0 + 1 is groter', ['9 - 9 is groter', 'Allebei gelijk', 'Allebei zijn 0'],
        '9 - 9 = 0 en 0 + 1 = 1, dus 0 + 1 is groter.',
        { mode: 'mc', trap: 'Uitkomsten van sommen met 0 vergelijken' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Vul in: ' + a + ' − ' + b + ' - □ = 0. Welk getal moet er in het vakje □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', en trek er dan af: ' + c + ' zodat het precies 0 wordt!',
        { mode: 'fill', trap: 'Foutief 0 invullen bij herhaald aftrekken tot 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Als je telt van \'0\' tot en met \'10\', hoeveel hele getallen tel je dan in totaal?',
        '11 getallen', ['10 getallen', '9 getallen', '12 getallen'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10: de 0 komt erbij, dus het zijn 11 getallen!',
        { mode: 'fill', trap: 'De 0 zelf vergeten bij het tellen van 0 tot en met 10' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Denkvraag) Je maakt een getal van twee cijfers met de cijferkaarten \'0\' en \'6\'. Welk getal kun je alleen maken? Waarom mag je niet \'06\' schrijven?',
        'Alleen 60, want het tiental (eerste cijfer) van een tweecijferig getal mag geen 0 zijn',
        ['Je kunt zowel 60 als 06 maken', 'Alleen 06', 'Je kunt geen enkel getal van twee cijfers maken'],
        '\'06\' begint met een 0 en is eigenlijk gewoon het eencijferige getal 6, geen tweecijferig getal. Je kunt dus alleen 60 maken!',
        { mode: 'mc', trap: 'Bij een getal van twee cijfers mag op de tientallen geen 0 staan' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Verhaalsom) In een kist zaten ' + a + ' rode ballen en ' + b + ' gele ballen. De gymleraar neemt alle ballen mee naar de les en legt er 0 ballen terug. Hoeveel ballen zitten er aan het eind nog in de kist? Hoeveel ballen heeft de leraar in totaal meegenomen?',
        'Nog 0 over, meegenomen: ' + tot + ' appels', ['Nog ' + tot + ' over, meegenomen: 0', 'Nog 0 over, meegenomen: ' + a + ' appels', 'Nog 1 over, meegenomen: ' + (tot - 1) + ' appels'],
        'Totaal aantal ballen = ' + a + ' + ' + b + ' = ' + tot + ' ballen worden allemaal meegenomen, dus er blijven 0 over.',
        { mode: 'mc', trap: 'Dubbele vraag naar overgebleven en meegenomen aantal' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Bekijk de kralen op het telraam hiernaast en schrijf het tweecijferige getal op dat wordt afgebeeld:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Op de tientallen zitten ' + t + ' kralen, op de eenheden ' + u + ' kralen; dat betekent ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' tientallen en ' + u + ' eenheden samen, hoeveel is dat?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'In het tweecijferige getal \'' + num + '\', wat zijn dan de cijfers voor de tientallen en de eenheden?',
        'Tientallen is ' + t + ', eenheden is ' + u, ['Tientallen is ' + u + ', eenheden is ' + t, 'Tientallen is ' + (t * 10) + ', eenheden is ' + u, 'Tientallen is 1, eenheden is ' + u],
        'Links staan de tientallen (' + t + '), rechts staan de eenheden (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + t + '\'?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' staat op de tientallen en betekent ' + t + ' tientallen, dus ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Tel in sprongen van 10: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Welk getal hoort er in □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Telkens + 10: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Tel in sprongen van 5: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Welk getal hoort er in □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Telkens + 5: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Hoeveel is 10 keer \'tien\' samen?',
        '100', ['10', '20', '1 000'],
        '10 tientallen = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Vergelijk \'' + a + '\' en \'' + b + '\': welk getal is groter?',
        String(b), [String(a), 'Even groot', 'Niet te vergelijken'],
        'Vergelijk eerst de tientallen: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', dus ' + b + ' is groter (kijk niet alleen naar de 9 bij de eenheden!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Welk getal komt direct na \'99\'?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (het kleinste getal van drie cijfers).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Welk van de volgende getallen is een oneven getal?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Getallen die eindigen op 1, 3, 5, 7 of 9 zijn oneven, dus ' + odd + ' is oneven.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'zevenenveertig', 'vierenzeventig', 'vier-zeven', 'vierhonderdzeven'], ['80', 'tachtig', 'nul-acht', 'acht-nul', 'achthonderd'], ['93', 'drieënnegentig', 'negenendertig', 'negen-drie', 'negenhonderddrie']]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' wordt uitgesproken als \'' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Wat zijn het \'grootste getal van twee cijfers\' en het \'kleinste getal van twee cijfers\'?',
        '99 en 10', ['100 en 10', '99 en 11', '98 en 10'],
        'Het kleinste tweecijferige getal is 10, het grootste is 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Welke twee buurgetallen staan direct voor en na \'' + tens + '\': welk heel getal staat er [direct voor]? (Let op het tiental!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (antwoord niet per ongeluk ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: '10 afgetrokken bij het getal vóór een tiental' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Maak tweecijferige getallen met de cijferkaarten \'' + a + '\' en \'' + b + '\'. Hoeveel groter is het grootste getal dan het kleinste getal dat je kunt maken?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Het grootste is ' + (b * 10 + a) + ', het kleinste is ' + (a * 10 + b) + ', het verschil is ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Grootste en kleinste tweecijferige getal maken en verschil berekenen' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'In het tweecijferige getal \'' + d + '' + d + '\', hoeveel meer is de linker \'' + d + '\' waard dan de rechter \'' + d + '\'?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'De linker ' + d + ' staat op de tientallen en is ' + (d * 10) + ' waard; de rechter ' + d + ' staat op de eenheden en is ' + d + ' waard, een verschil van ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Zelfde cijfer heeft een andere waarde op tientallen en eenheden' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Je plaatst alle [5 kralen] op de staven voor de tientallen en eenheden van het telraam. Wat is het kleinste tweecijferige getal dat je kunt maken?',
        '14', ['50', '05', '23'],
        'Bij een tweecijferig getal moet er minstens 1 kraal op de tientallen; de overige 4 gaan op de eenheden. Het kleinste getal is 14 (05 is geen tweecijferig getal!).',
        { mode: 'fill', trap: 'Minstens 1 kraal op de tientallen voor het kleinste tweecijferige getal' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Welk van de volgende getallen ligt het [dichtst bij 70]?',
        '68', ['62', '75', '80'],
        '68 verschilt slechts 2 van 70 (dichterbij dan 75 met 5 verschil en 62 met 8 verschil!).',
        { mode: 'mc', trap: 'Het verschil berekenen om het dichtstbijzijnde getal te vinden' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Zet \'58, 85, 50, 80\' van [klein naar groot] (alleen punten als alles goed is):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Vergelijk eerst de tientallen, daarna de eenheden: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Tweecijferige getallen met omgedraaide cijfers ordenen' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Denkvraag) Op het honderdveld van 1 t/m 100 met 10 getallen per rij: onder ' + n + ' staat het getal ' + (n + 10) + '. Welk getal staat schuin rechtsonder ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '1 vakje omlaag is + 10 (' + (n + 10) + '), en 1 vakje naar rechts is + 1, dus ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Op het honderdveld: omlaag is +10, naar rechts is +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Denkvraag) Bij een tweecijferig getal is \'het cijfer van de eenheden 3 groter dan het cijfer van de tientallen\'. Wat is het [grootste] tweecijferige getal dat hieraan voldoet?',
        '69', ['96', '58', '79'],
        'De eenheden kunnen maximaal 9 zijn, dan zijn de tientallen = 9 - 3 = 6. Het grootste getal is dus 69 (bij 96 zijn de tientallen 3 groter dan de eenheden, precies andersom!).',
        { mode: 'mc', trap: 'Eenheden 3 groter dan tientallen: niet omdraaien naar 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Eenheden bij eenheden, tientallen bij tientallen: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Tel de eenheden bij de eenheden op: ' + a + ' + ' + b + ' = ' + ans + ' (tel het niet bij de tientallen op!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Tel alleen de tientallen op, de eenheden blijven gelijk: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Eenheden: ' + u + ' + ' + b + ' = ' + (u + b) + ' (10 vormt een nieuw tiental), dat geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'De eenheden zijn 10 of meer, onthoud 1 bij de tientallen: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Eenheden: ' + u1 + ' + ' + u2 + ' = 10; schrijf 0 bij de eenheden en onthoud 1 bij de tientallen, dat geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Zonder uit te rekenen: welke som heeft dezelfde uitkomst als \'' + a + ' + ' + b + '\'?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Wisseleigenschap bij optellen: als je de getallen omwisselt, blijft de som gelijk.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Vul eerst aan tot een tiental: ' + a + ' + ' + c + ' = 40, en tel erbij ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Een boek kost ' + p1 + ' euro en een etui kost ' + p2 + ' euro. Hoeveel kosten ze samen?',
        tot + ' euro', [(tot - 10) + ' euro', Math.abs(p1 - p2) + ' euro', (tot + 10) + ' euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'In klas 1A zitten ' + c1 + ' leerlingen, in klas 1B zitten ' + c2 + ' leerlingen. Hoeveel leerlingen zitten er in beide klassen samen?',
        tot + ' kinderen', [(tot - 10) + ' kinderen', (tot + 10) + ' kinderen', (tot - 1) + ' kinderen'],
        c1 + ' + ' + c2 + ' = ' + tot + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'In een pak koekjes zitten ' + a + ' koekjes. Hoeveel koekjes zijn er in 2 pakken samen?',
        ans + ' koekjes', [(a + 2) + ' koekjes', (ans - 10) + ' koekjes', (ans + 2) + ' koekjes'],
        a + ' + ' + a + ' = ' + ans + ' koekjes.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Zowel bij de eenheden als de tientallen moet je onthouden; het antwoord is precies 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Daan berekende \'' + a + ' + ' + b + '\', maar maakte de fout om \'' + wrong + '\' uit te rekenen, omdat hij ' + b + ' per ongeluk bij de tientallen optelde! Wat is het juiste antwoord?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' is een eencijferig getal en hoort onder de eenheden; ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Eencijferig getal per ongeluk onder de tientallen opgeteld' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Bereken: ' + a + ' + ' + b + ' = (let op: tel bij de tientallen de onthouden 1 van de eenheden erbij!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Eenheden: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' (onthoud 1); tientallen: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', dus ' + ans + '。',
        { mode: 'fill', trap: 'Onthouden 1 vergeten bij de tientallen' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Er zijn ' + a + ' sterstickers; vergeleken met ' + p[1] + '\' minder\' met ' + diff + ' stippen. ' + p[1] + ' heeft hoeveel sterstickers?',
        b + ' stippen', [(a - diff) + ' stippen', (b - 10) + ' stippen', (b + 10) + ' stippen'],
        p[0] + ' heeft minder, dus ' + p[1] + ' heeft er meer, dus optellen: ' + a + ' + ' + diff + ' = ' + b + ' stuks (zie je \'minder\', trek dan niet zomaar af!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: optellen bij \'minder\'' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Een bloemenwinkel verkocht ' + out + ' zonnebloemen en had er nog ' + left + ' over. Hoeveel zonnebloemen had de bloemenwinkel [oorspronkelijk]?',
        orig + ' bloemen', [Math.abs(left - out) + ' bloemen', (orig - 10) + ' bloemen', (orig + 10) + ' bloemen'],
        'Tel de verkochte en de overgebleven bloemen bij elkaar op: ' + out + ' + ' + left + ' = ' + orig + ' bloemen!',
        { mode: 'fill', trap: 'Afgetrokken bij \'verkocht\' (voor het oorspronkelijke aantal moet je optellen)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Vul in: □ - ' + a + ' = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Aftrektal = verschil + aftrekker = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Voor het aftrektal moet je optellen' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Mama had eerst ' + a + ' eieren en kocht vandaag \'een dozijn\' eieren erbij. Hoeveel eieren zijn er nu in totaal?',
        tot + ' eieren', [(a + 6) + ' eieren', (a + 10) + ' eieren', (tot - 10) + ' eieren'],
        'Een dozijn = 12 stuks; ' + a + ' + 12 = ' + tot + ' eieren!',
        { mode: 'fill', trap: 'Verborgen getal (een dozijn = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Vraagstuk) Sem betaalde ' + a + ' euro voor een doos kleurpotloden, ' + b + ' euro voor een tekenboek en ' + c + ' euro voor een gum. Hoeveel euro moet hij in totaal betalen?',
        tot + ' euro', [(a + b) + ' euro', (tot - 10) + ' euro', (tot + 10) + ' euro'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' euro.',
        { mode: 'word', trap: 'Drie getallen van twee cijfers optellen met meerdere keren onthouden' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Denkvraag) In de optelsom \'3★ + ▲7 = 85\' (waarbij ★ en ▲ elk een cijfer voorstellen), wat zijn ★ en ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Kijk naar de eenheden: ★ + 7 eindigt op 5, dus ★ = 8 (8 + 7 = 15, 1 onthouden); kijk naar de tientallen: 3 + ▲ + 1 = 8 → ▲ = 4 (controle: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Bij cijferpuzzel vergeten de onthouden 1 bij de tientallen op te tellen' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Eenheden min eenheden, tientallen min tientallen: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Trek de eenheden van elkaar af; de tientallen blijven gelijk: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Trek alleen de tientallen van elkaar af; de eenheden blijven staan: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Te weinig eenheden om af te trekken, leen 1 tiental (= 10): ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Eenheden lenen 1 en worden ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', tientallen worden na 1 lenen ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', dus ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Bereken: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Leen 1 tiental: 10 - ' + b + ' = ' + (10 - b) + ', tiental wordt 1 minder, geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Bereken: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Er zijn ' + a + ' rode ballonnen en ' + b + ' blauwe ballonnen. Hoeveel rode ballonnen zijn er meer dan blauwe?',
        diff + ' appels', [(a + b) + ' appels', (diff + 10) + ' appels', (diff - 10) + ' appels'],
        a + ' − ' + b + ' = ' + diff + ' appels.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Een prentenboek kost ' + p + ' euro. Je betaalt met 50 euro. Hoeveel euro krijg je terug?',
        change + ' euro', [(change + 10) + ' euro', p + ' euro', (change - 1) + ' euro'],
        '50 − ' + p + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Na het lenen worden de tientallen 0 en hoef je die niet op te schrijven; het antwoord is een getal van één cijfer: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', daarna min ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Een verhalenboek heeft in totaal ' + tot + ' bladzijden. Daan heeft al ' + read + ' bladzijden gelezen. Hoeveel bladzijden moet hij nog lezen?',
        rem + ' bladzijden', [(rem + 10) + ' bladzijden', (tot + read) + ' bladzijden', (rem - 1) + ' bladzijden'],
        tot + ' − ' + read + ' = ' + rem + ' bladzijden.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' = (Veelgemaakte fout: bij te weinig eenheden moet je een tiental lenen, draai niet om naar ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Eenheden: ' + u1 + ' is te klein voor min ' + u2 + ', leen 1 bij de tientallen: ' + a + ' − ' + b + ' = ' + ans + ' (omgekeerd aftrekken geeft foutief ' + wrong + '!)。',
        { mode: 'fill', trap: 'Bij aftrekken met lenen groot min klein omgedraaid' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Bereken: 100 - ' + b + ' = (Let op: de tientallen worden 9 na het lenen!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Splits 100 bij het lenen in 90 + 10; eenheden: 10 - ' + (b % 10) + ', tientallen: 9 - ' + Math.floor(b / 10) + ', dus ' + ans + '。',
        { mode: 'fill', trap: 'Bij 100 min een tweecijferig getal vergeten de tientallen naar 9 te veranderen' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Er zijn ' + a + ' euro, vergeleken met ' + p[1] + '\' meer\' met ' + diff + ' euro. ' + p[1] + ' heeft hoeveel euro?',
        b + ' euro', [(a + diff) + ' euro', (b + 10) + ' euro', (b - 10) + ' euro'],
        p[0] + ' heeft meer, dus ' + p[1] + ' heeft minder: ' + a + ' − ' + diff + ' = ' + b + ' euro (tel niet zomaar op als je \'meer\' ziet!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: aftrekken bij \'meer\'' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Vul in: ' + a + ' − □ = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Onbekende aftrekker foutief opgeteld' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Mama is dit jaar ' + mom + ' jaar oud en Emma is dit jaar ' + kid + ' jaar oud. Hoeveel jaar ouder dan Emma is mama [over 5 jaar]?',
        diff + ' jaar', [(diff + 5) + ' jaar', (diff - 5) + ' jaar', (diff + 10) + ' jaar'],
        'Beiden worden tegelijk 5 jaar ouder; het leeftijdsverschil blijft altijd gelijk! ' + mom + ' − ' + kid + ' = ' + diff + ' jaar (tel er geen 5 meer bij op!).',
        { mode: 'fill', trap: 'Leeftijdsverschil verandert niet met de jaren' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Papa betaalde met 50 euro voor een kop koffie van ' + p1 + ' euro en een sandwich van ' + p2 + ' euro. Hoeveel euro krijgt hij terug?',
        rem + ' euro', [(p1 + p2) + ' euro', (50 - p1) + ' euro', (rem + 10) + ' euro'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' euro.',
        { mode: 'fill', trap: 'Twee aankopen achtereen aftrekken om het wisselgeld te vinden' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Vraagstuk) In de kantoorboekhandel kost een schooltas ' + p1 + ' euro en een drinkfles ' + p2 + ' euro. Mama heeft 100 euro bij zich en koopt beide spullen. Hoeveel euro krijgt ze terug?',
        rem + ' euro', [(p1 + p2) + ' euro', (100 - p1) + ' euro', (rem + 10) + ' euro'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' euro.',
        { mode: 'word', trap: 'Twee artikelen achtereen aftrekken van 100 euro' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Denkvraag) Wat stellen ★ en ▲ voor in de aftreksom \'7★ - 28 = ▲5\'?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Kijk naar de eenheden: ★ - 8 = 5, dus je moet 1 lenen van de tientallen zodat 13 - 8 = 5, dus ★ = 3; de tientallen 7 worden 6, 6 - 2 = 4, dus ▲ = 4 (controle: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Bij aftrekpuzzel vergeten 1 geleend tiental af te trekken' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Kijk naar de liniaal op de afbeelding. Hoeveel centimeter (cm) lang is dit waskrijtje?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Het linkeruiteinde ligt gelijk met 0 cm en het rechteruiteinde met ' + len + ' cm; de lengte is ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'waskrijtje') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Wat is de afkorting voor de veelgebruikte lengte-eenheid \'centimeter\'?',
        'cm', ['kg', 'mL', 'km'],
        'De afkorting voor centimeter is cm (centimeter).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Welk van de volgende voorwerpen is ongeveer \'1 centimeter (1 cm)\' lang?',
        'De breedte van de vingernagel van een basisschoolleerling', ['De lengte van een bus', 'De lengte van een schoolbord', 'De hoogte van een bureau'],
        'De breedte van een vingernagel is ongeveer 1 cm, een handig hulpmiddel om 1 cm te schatten!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Kijk naar de liniaal op de afbeelding. Hoeveel centimeter lang is dit potlood?',
        len + ' centimeter', [(len + 1) + ' centimeter', (len - 1) + ' centimeter', '9 centimeter'],
        'Gemeten van 0 cm tot ' + len + ' cm, dat is ' + len + ' centimeter.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Potlood') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'De rode papierstrook is ' + a + ' cm lang en de gele papierstrook is ' + b + ' cm lang. Hoeveel cm zijn ze samen lang als je ze zonder overlap achter elkaar legt?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Lint A is ' + a + ' centimeter lang en lint B is ' + b + ' centimeter lang. Hoeveel centimeter is lint A langer dan lint B?',
        diff + ' centimeter', [(a + b) + ' centimeter', (diff + 1) + ' centimeter', (diff - 1) + ' centimeter'],
        a + ' − ' + b + ' = ' + diff + ' centimeter.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Een lint was eerst ' + a + ' cm lang. Nadat er ' + cut + ' cm is afgeknipt, hoeveel cm blijft er over?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Als je de lengte van een potlood meet met een liniaal, waar leg je één uiteinde het beste tegen aan om makkelijk af te lezen?',
        'Gelijk met het streepje \'0\' (en houd de liniaal recht tegen het potlood)',
        ['Gelijk met het streepje \'1\' en rechts direct het getal aflezen', 'De liniaal schuin neerleggen', 'Gelijk met de rand van de liniaal waar geen schaalverdeling staat'],
        'Leg bij het meten altijd één uiteinde gelijk met de \'0\' en houd de liniaal recht!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'De rode pen is 12 cm, de blauwe pen is 9 cm en de groene pen is 15 cm lang. Welke pen is het langst en welke het kortst?',
        'De groene pen is het langst, de blauwe pen het kortst', ['De groene pen is het langst, de rode pen het kortst', 'De rode pen is het langst, de blauwe pen het kortst', 'De blauwe pen is het langst, de groene pen het kortst'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Daan meet een bureau met zijn \'handspan\' en telt 5 handspannen; papa meet hetzelfde bureau en telt 3 handspannen. Waarom zijn de uitkomsten verschillend?',
        'Omdat ieders hand een andere grootte heeft; we hebben een vaste standaardmaat (zoals centimeter) nodig',
        ['Omdat het bureau gekrompen is', 'Omdat papa verkeerd geteld heeft', 'Omdat Daan verkeerd gemeten heeft'],
        'Eigen maten verschillen per persoon, daarom moeten we standaardmaten zoals \'centimeter (cm)\' gebruiken!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Elke paperclip is 3 cm lang. Op een rij gelegd zijn ' + n + ' paperclips precies even lang als een tandenborstel. Hoeveel cm lang is deze tandenborstel?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' keer 3 cm opgeteld = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Ongeveer hoeveel centimeter lang is een gewone kleine gum?',
        '4 centimeter', ['40 centimeter', '100 centimeter', '0 centimeter'],
        'Een gewone gum is ongeveer 3 tot 5 centimeter lang.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Kijk naar de afbeelding: deze liniaal is links afgebroken! De gum begint bij \'' + start + ' cm\' en het rechteruiteinde staat bij \'' + end + ' cm\'. Hoeveel cm lang is de gum echt?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Met een afgebroken liniaal moet je \'eindpunt min beginpunt\' doen: ' + end + ' − ' + start + ' = ' + len + ' cm (lees niet zomaar het rechtergetal ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'gum'), trap: 'Bij afgebroken liniaal direct de eindstreep afgelezen' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Kijk naar de afbeelding: Lucas legt \'1 cm\' van de liniaal gelijk met het linkeruiteinde van het potlood, en het rechteruiteinde stopt bij \'' + end + ' cm\'. Hoeveel cm lang is dit potlood echt?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Meten vanaf 1 cm is niet vanaf 0! Werkelijke lengte = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Potlood'), trap: 'Bij meten vanaf 1 cm vergeten 1 af te trekken' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Twee touwtjes liggen met beide uiteinden gelijk bij 0 cm en 8 cm, maar touw A is \'strakgetrokken\' en touw B ligt \'kronkelig\'. Welk touwtje is in werkelijkheid langer?',
        'Touw B (het kronkelige touw) is langer', ['Beide zijn even lang', 'Touw A (het strakgetrokken touw) is langer', 'Niet te bepalen'],
        'Als je het kronkelige touw B straktrekt, wordt het zeker langer dan 8 cm; dus touw B is in werkelijkheid langer!',
        { mode: 'mc', trap: 'Bij gelijke uiteinden is het kronkelige touw langer' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Van school naar het park zijn er 3 wegen: weg A is kaarsrecht, weg B en weg C zijn kronkelig. Welke weg heeft de kortste afstand?',
        'Weg A (de rechte weg)', ['Weg B', 'Weg C', 'Alle drie even kort'],
        'De kortste afstand tussen twee punten is een \'rechte lijn\'!',
        { mode: 'mc', trap: 'Rechte lijn tussen twee punten is het kortst' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Het rode touw is ' + a + ' cm lang, dat is ' + diff + ' cm \'korter\' dan het blauwe touw. Hoe lang is het blauwe touw (in cm)?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Het rode touw is korter, dus het blauwe touw is langer: ' + a + ' + ' + diff + ' = ' + b + ' cm (trek niet af als je \'korter\' ziet!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: bij \'korter\' juist optellen' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Een potlood is langer dan een gum, en een liniaal is langer dan een potlood. Welk van deze drie voorwerpen is het [kortst]?',
        'gum', ['Potlood', 'liniaal', 'Even lang'],
        'Liniaal > potlood > gum, dus de gum is het kortst.',
        { mode: 'mc', trap: 'Drie voorwerpen vergelijken en vragen naar het kortste' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Verhaaltjessom) Een paperclip wordt gemeten van 2 cm tot 6 cm, en een waskrijtje van 3 cm tot 9 cm. Hoeveel cm is het waskrijtje langer dan de paperclip?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'De paperclip is 6 - 2 = 4 cm lang; het waskrijtje is 9 - 3 = 6 cm lang; het waskrijtje is dus 6 - 4 = 2 cm langer!',
        { mode: 'word', trap: 'Beide lengtes apart op de liniaal aftrekken en daarna vergelijken' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Denkvraag) Een lint wordt dubbelgevouwen in twee gelijke helften. Met een liniaal meet je een lengte van ' + half + ' centimeter. Hoeveel centimeter was dit lint oorspronkelijk toen het was uitgevouwen?',
        full + ' centimeter', [half + ' centimeter', (half + 2) + ' centimeter', (half - 2) + ' centimeter'],
        'Dubbelgevouwen zijn de twee helften elk ' + half + ' centimeter; uitgevouwen is de oorspronkelijke lengte = ' + half + ' + ' + half + ' = ' + full + ' centimeter!',
        { mode: 'word', trap: 'Dubbelgevouwen lint terugrekenen naar de dubbele lengte' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Voor hoeveel munten van \'1 dubbeltje\' kun je 1 munt van \'1 dollar\' wisselen?',
        '10 getallen', ['2 munten', '5 getallen', '100 munten'],
        '1 dollar = 10 dubbeltjes, dus je kunt het wisselen voor 10 munten van 1 dubbeltje.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 munt van \'1 dollar\' kun je precies wisselen voor hoeveel munten van \'' + (is5 ? '5 dubbeltjes' : '2 dubbeltjes') + '\'?',
        is5 ? '2 munten' : '5 getallen', is5 ? ['5 getallen', '10 getallen', '1 munt'] : ['2 munten', '10 getallen', '4 getallen'],
        is5 ? '5 dubbeltjes + 5 dubbeltjes = 10 dubbeltjes = 1 dollar (2 munten).' : '5 munten van 2 dubbeltjes = 10 dubbeltjes = 1 dollar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Welke munt in Hongkong heeft een bijzondere \'gegolfde rand (twaalfkantige golfrand)\'?',
        '2 dollar', ['1 euro', '5 dollar', '10 euro'],
        'De munt van 2 dollar (en ook de munt van 2 dubbeltjes) in Hongkong heeft een gegolfde rand, zodat je hem makkelijk herkent!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Welke Hongkongse munt is een \'tweekleurige munt\' met een zilveren buitenrand en een gouden binnenkant, en heeft de hoogste waarde?',
        '10 euro', ['5 dollar', '2 dollar', '1 euro'],
        'De munt van 10 dollar is de goud-zilveren tweekleurige munt met de hoogste waarde in Hongkong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 munt van \'10 dollar\' kun je wisselen voor hoeveel munten van \'' + (is5 ? '5 dollar' : '2 dollar') + '\'?',
        is5 ? '2 munten' : '5 getallen', is5 ? ['5 getallen', '10 getallen', '4 getallen'] : ['2 munten', '10 getallen', '4 getallen'],
        is5 ? '5 + 5 = 10 dollar, dus 2 munten.' : '5 munten van 2 dollar = 10 dollar, dus 5 munten.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'In de spaarpot zitten ' + n5 + ' munten van 5 dollar, ' + n2 + ' munten van 2 dollar en ' + n1 + ' munten van 1 dollar. Hoeveel dollar is dat samen?',
        tot + ' euro', [(n5 + n2 + n1) + ' euro', (tot + 2) + ' euro', (tot - 1) + ' euro'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Op tafel liggen 1 munt van 5 dubbeltjes, 1 munt van 2 dubbeltjes en 1 munt van 1 dubbeltje. Hoeveel dubbeltjes is dat samen?',
        totC + ' dubbeltjes', ['3 dubbeltjes', '10 dubbeltjes', '7 dubbeltjes'],
        '5 + 2 + 1 = 8 dubbeltjes.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Een gum kost ' + p + ' dollar. Daan betaalt met 1 munt van 10 dollar. Hoeveel dollar krijgt hij terug?',
        change + ' euro', [p + ' euro', (change + 1) + ' euro', (10 + p) + ' euro'],
        '10 − ' + p + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Een broodje kost ' + p1 + ' dollar en een pak melk kost ' + p2 + ' dollar. Hoeveel dollar moet je samen betalen?',
        tot + ' euro', [Math.abs(p1 - p2) + ' euro', (tot + 1) + ' euro', (tot - 1) + ' euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Welke van de volgende muntwaarden bestaat in Hongkong [niet]?',
        '3 dollar', ['2 dollar', '5 dubbeltjes', '2 dubbeltjes'],
        'Hongkong heeft munten van 1 dubbeltje, 2 dubbeltjes, 5 dubbeltjes, 1 dollar, 2 dollar, 5 dollar en 10 dollar; er is geen munt van 3 dollar.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 munt van ' + d + ' dollar en 1 munt van ' + c + ' dubbeltjes, hoeveel is dat samen?',
        d + ' dollar ' + c + ' dubbeltjes', [(d + c) + ' euro', (d + c) + ' dubbeltjes', c + ' dollar ' + d + ' dubbeltjes'],
        'Dollar en dubbeltjes schrijf en lees je apart, samen ' + d + ' dollar ' + c + ' dubbeltjes (tel ' + d + ' + ' + c + ' niet zomaar bij elkaar op!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' munten van \'5 dollar\' zijn samen hoeveel dollar?',
        (n * 5) + ' euro', [(n + 5) + ' euro', (n * 2) + ' euro', (n * 10) + ' euro'],
        n + ' keer 5 opgeteld = ' + (n * 5) + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Daan heeft \'5 munten van 1 dubbeltje\', Emma heeft \'1 munt van 1 dollar\'. Wie heeft meer geld? Hoeveel dubbeltjes meer?',
        'Emma heeft meer, 5 dubbeltjes meer', ['Daan heeft meer, want hij heeft 5 munten', 'Beiden hebben evenveel', 'Emma heeft meer, 1 dubbeltje meer'],
        'Daan heeft 5 dubbeltjes, Emma heeft 1 dollar = 10 dubbeltjes. Emma heeft 10 - 5 = 5 dubbeltjes meer dan Daan (tel niet alleen het aantal munten!).',
        { mode: 'mc', trap: 'Bedrag verkeerd inschatten op basis van het aantal munten' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Hoeveel dollar en hoeveel dubbeltjes zijn 3 munten van \'5 dubbeltjes\' samen?',
        '1 dollar 5 dubbeltjes', ['15 dollar', '3 dollar 5 dubbeltjes', '8 dubbeltjes'],
        '5 dubbeltjes + 5 dubbeltjes + 5 dubbeltjes = 15 dubbeltjes = 1 dollar 5 dubbeltjes!',
        { mode: 'mc', trap: '15 dubbeltjes moet je herleiden naar 1 dollar 5 dubbeltjes' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Een snoepje kost ' + c + ' dubbeltjes. Sophie betaalt met 1 munt van \'1 dollar\'. Hoeveel dubbeltjes krijgt ze terug?',
        ch + ' dubbeltjes', [(c - 1) + ' dubbeltjes', '1 dollar ' + c + ' dubbeltjes', (10 + c) + ' dubbeltjes'],
        'Wissel 1 dollar om in 10 dubbeltjes: 10 dubbeltjes - ' + c + ' dubbeltjes = ' + ch + ' dubbeltjes!',
        { mode: 'fill', trap: 'Bij dollar min dubbeltjes eerst omwisselen naar 10 dubbeltjes' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Een schrift kost ' + p + ' dollar. Sem betaalt met [2 munten van 5 dollar]. Hoeveel dollar krijgt hij terug?',
        ch + ' euro', [(p - 5) + ' euro', (ch + 5) + ' euro', p + ' euro'],
        '2 munten van 5 dollar = 10 dollar; wisselgeld is 10 - ' + p + ' = ' + ch + ' euro.',
        { mode: 'fill', trap: 'Bij meerdere munten eerst het betaalde totaal optellen' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Hoeveel munten heb je [minimaal] nodig om met Hongkongse munten precies \'8 dollar\' te maken?',
        '3 munten (elk 1 van 5 dollar, 2 dollar en 1 dollar)', ['4 munten (4 van 2 dollar)', '8 munten (8 van 1 dollar)', '2 munten (5 dollar en 3 dollar)'],
        'Hongkong heeft geen munt van 3 dollar, dus heb je minimaal 5 dollar + 2 dollar + 1 dollar = 3 munten nodig!',
        { mode: 'mc', trap: 'Zo min mogelijk munten gebruiken (geen munt van 3 dollar)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Lucas heeft 15 dollar en wil een pen van ' + p1 + ' dollar en een gum van ' + p2 + ' dollar kopen. Heeft hij genoeg geld bij zich? Hoeveel dollar komt hij tekort?',
        'Niet genoeg, tekort: ' + need + ' euro', ['Genoeg, over: ' + need + ' euro', 'Niet genoeg, tekort: 3 dollar', 'Precies genoeg'],
        '9 + 8 = 17 dollar > 15 dollar, tekort is 17 - 15 = ' + need + ' euro.',
        { mode: 'mc', trap: 'Totaal van twee artikelen vergelijken met het beschikbare geld' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Denkvraag) In een portemonnee zitten 1 munt van 5 dollar, 3 munten van 2 dollar en 4 munten van 1 dollar. Je moet precies \'7 dollar\' gepast betalen. Welke van de volgende manieren is [niet goed]?',
        '1 munt van 5 dollar + 2 munten van 2 dollar',
        ['1 munt van 5 dollar + 1 munt van 2 dollar', '3 munten van 2 dollar + 1 munt van 1 dollar', '1 munt van 5 dollar + 2 munten van 1 dollar'],
        '1 munt van 5 dollar + 2 munten van 2 dollar = 9 dollar (geen 7 dollar!), de andere drie zijn precies 7 dollar!',
        { mode: 'mc', trap: 'Verschillende muntcombinaties voor een vast bedrag' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Verhaaltjessom) Elk stokje met visballetjes kost ' + p + ' dollar. Emma koopt 2 stokjes en betaalt met 1 munt van 10 dollar. Hoeveel dollar krijgt ze terug?',
        change + ' euro', ['6 dollar', '8 dollar', '4 dollar'],
        '2 stokjes kosten samen 4 + 4 = 8 dollar; wisselgeld is 10 - 8 = ' + change + ' euro.',
        { mode: 'word', trap: 'Twee dezelfde artikelen kopen en wisselgeld terugkrijgen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Kijk naar de klok op de afbeelding. Hoe laat is het nu?',
        h + ' uur', [h + ' uur 30', '12 uur', (h === 11 ? 10 : h + 1) + ' uur'],
        'De lange wijzer (minutenwijzer) wijst naar 12, de korte wijzer (uurwijzer) wijst naar ' + h + ', dus het is ' + h + ' uur.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Kijk naar de klok op de afbeelding. Hoe laat is het nu?',
        h + ' uur 30', [h + ' uur', (h + 1) + ' uur 30', '6 uur'],
        'De lange wijzer wijst naar 6, de korte wijzer staat precies tussen ' + h + ' en ' + (h + 1) + ' in, dus het is ' + h + ' uur 30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Hoe heten de \'korte\' wijzer en de \'lange\' wijzer op een analoge klok?',
        'De korte is de uurwijzer, de lange is de minutenwijzer', ['De korte is de minutenwijzer, de lange is de uurwijzer', 'Beide heten uurwijzer', 'De korte is de secondewijzer, de lange is de uurwijzer'],
        'Ezelsbruggetje: \'kort en dik is de uurwijzer, lang en dun is de minutenwijzer\'.', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Welk cijfer wijst de grote wijzer altijd aan als de klok een \'heel uur\' laat zien?',
        '12', ['6', '3', '9'],
        'Op een heel uur wijst de grote wijzer altijd recht omhoog naar de 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Welk cijfer wijst de grote wijzer altijd aan als de klok een \'half uur\' laat zien?',
        '6', ['12', '3', '9'],
        'Op een half uur heeft de grote wijzer precies een halve ronde gemaakt en wijst hij recht naar beneden naar de 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Kijk naar de afbeelding. De uurwijzer en de minutenwijzer liggen precies op elkaar en wijzen samen naar \'12\'. Hoe laat is het nu?',
        '12 uur', ['12 uur 30', '6 uur', '1 uur'],
        'De uurwijzer en de minutenwijzer wijzen allebei naar 12, dus het is 12 uur!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Kijk naar de afbeelding: de grote wijzer wijst naar 12 en de kleine wijzer naar 6. De twee wijzers vormen een rechte verticale lijn. Hoe laat is het?',
        '6 uur', ['12 uur 30', 'half 7', '12 uur'],
        'Als de grote wijzer naar 12 wijst, is het een heel uur. De kleine wijzer wijst naar 6, dus het is 6 uur.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Het is nu ' + h + ' uur. Hoe laat is het 1 uur later?',
        (h + 1) + ' uur', [h + ' uur 30', (h + 2) + ' uur', (h - 1) + ' uur'],
        h + ' + 1 = ' + (h + 1) + ' uur.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Het voorleesuurtje begint om ' + h + ' :30 en eindigt 2 uur later. Hoe laat is het afgelopen?',
        (h + 2) + ' uur 30', [(h + 2) + ' uur', (h + 1) + ' uur 30', (h + 3) + ' uur 30'],
        'Na 2 uur blijft de grote wijzer gelijk en komt er 2 bij de kleine wijzer: ' + (h + 2) + ' :30.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'De bibliotheek is open van ' + h1 + ' uur tot ' + h2 + ' uur. Hoeveel uur is de bibliotheek in totaal open?',
        dur + ' uur', [(dur + 1) + ' uur', (dur - 1) + ' uur', h2 + ' uur'],
        h2 + ' − ' + h1 + ' = ' + dur + ' uur.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Het is nu ' + h + ' uur. Hoe laat is het over een \'half uur\'?',
        h + ' uur 30', [(h + 1) + ' uur', (h + 1) + ' uur 30', (h - 1) + ' uur 30'],
        h + ' uur plus een half uur is ' + h + ' :30.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Op de afbeelding zie je hoe laat Daan \'s ochtends op tijd op school aankomt voor de les. Hoe laat is het?',
        '8 uur', ['half 9', '12 uur', '9 uur'],
        'De grote wijzer wijst naar 12 en de kleine wijzer naar 8, dus het is 8 uur.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Kijk naar de afbeelding: de kleine wijzer staat precies tussen \'' + h + '\' en \'' + (h + 1) + '\' en de grote wijzer wijst naar 6. Hoe laat is het? (Let op: lees het niet als ' + (h + 1) + ' :30!)',
        h + ' uur 30', [(h + 1) + ' uur 30', h + ' uur', (h + 1) + ' uur'],
        'De kleine wijzer is net voorbij ' + h + ' en nog niet bij ' + (h + 1) + ', dus je moet het getal lezen waar hij net voorbij is: ' + h + ' uur 30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Half uur verkeerd afgelezen als het volgende grotere getal' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Kijk naar de afbeelding: de kleine wijzer staat tussen \'12\' en \'1\' en de grote wijzer wijst naar 6. Hoe laat is het? (Veelgemaakte valkuil!)',
        '12 uur 30', ['half 2', '6 uur', '12 uur'],
        'De kleine wijzer is net voorbij 12 en nog niet bij 1, dus het is half 1 (12:30). Lees het niet als 1:30 alleen omdat 1 kleiner is!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12:30 (half 1) verward met 1:30 (half 2)' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Het is nu ' + h + ' :30. Hoe laat is het over een \'half uur\'?',
        (h + 1) + ' uur', [h + ' uur', (h + 1) + ' uur 30', (h + 2) + ' uur'],
        'Een half uur + een half uur = 1 uur. De grote wijzer gaat van 6 naar 12 en het wordt een heel uur: ' + (h + 1) + ' uur!',
        { mode: 'mc', trap: 'Half uur plus een half uur verspringt naar het volgende hele uur' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Kijk naar de klok op de afbeelding: de grote wijzer wijst naar 6 en de kleine wijzer staat tussen 6 en 7. Hoe laat is het?',
        'half 7', ['half 8', '6 uur', '12 uur 30'],
        'De kleine wijzer is net voorbij 6 en de grote wijzer wijst naar 6, dus het is half 7 (6:30).',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Half 7 (6:30) verward met 6 uur' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Het is nu \'1 uur\'. Hoe laat was het [1 uur geleden]?',
        '12 uur', ['0 uur', '2 uur', '11 uur'],
        'Op de wijzerplaat staat 12 vóór 1, dus 1 uur geleden was het 12 uur!',
        { mode: 'mc', trap: '1 uur vóór 1 uur gaat over de 12 heen' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' en ' + p[1] + ' vertrekken allebei om 2 uur naar het park. ' + p[0] + ' komt om half 3 (2:30) aan en ' + p[1] + ' komt om 3 uur aan. Wie loopt er sneller?',
        p[0] + ' is sneller', [p[1] + ' is sneller', 'Beiden zijn even snel', 'Niet te vergelijken'],
        p[0] + ' deed er maar een half uur over, terwijl ' + p[1] + ' er 1 uur over deed. Wie eerder aankomt / minder tijd nodig heeft, is sneller!',
        { mode: 'mc', trap: 'Eerder aankomen betekent een hogere snelheid' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Rekenvraag) Een middagfeestje begint om \'half 12 (11:30)\' en duurt 2 uur. Hoe laat is het feestje afgelopen?',
        'half 2', ['13 uur', '12 uur 30', 'half 3'],
        '11:30 → 12:30 (1 uur later) → 1:30 (2 uur later)!',
        { mode: 'mc', trap: 'Klok rond over de 12 heen' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Denkvraag) De klok op de afbeelding [loopt een half uur achter]. Hoe laat is het nu echt?',
        (h + 1) + ' uur', [h + ' uur', (h + 1) + ' uur 30', (h - 1) + ' uur 30'],
        'De klok geeft ' + h + ' :30 aan. Omdat hij een half uur achterloopt, zetten we de tijd een half uur vooruit → ' + (h + 1) + ' uur!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Als een klok achterloopt, moet je hem vooruitzetten voor de juiste tijd' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P1 = B.P1 || {};

  var DOWS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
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
      return H.mkQ(1, 'Hoeveel dagen zitten er in een week?',
        '7 dagen', ['5 dagen', '6 dagen', '10 dagen'],
        'Een week loopt van zondag tot en met zaterdag en heeft 7 dagen.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Hoeveel maanden zitten er in een jaar?',
        '12 maanden', ['10 maanden', '7 maanden', '14 maanden'],
        'Een jaar loopt van januari tot en met december en heeft 12 maanden.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Vandaag is het ' + DOWS[d] + '. Welke dag is het morgen?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' wordt gevolgd door ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Vandaag is het ' + DOWS[d] + '. Welke dag was het gisteren?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' wordt voorafgegaan door ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Tussen ' + DOWS[before] + ' en ' + DOWS[after] + ': welke dag ligt daartussen?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'De volgorde is ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' e maand: wat is de ' + (askNext ? 'volgende maand' : 'vorige maand') + '?',
        ans + ' e maand', [w1 + ' e maand', w2 + ' e maand', m + ' e maand'],
        m + ' e maand ' + (askNext ? 'wordt gevolgd door de ' : 'wordt voorafgegaan door de ') + ans + ' e maand.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' e maand is een lange maand. Hoeveel dagen heeft deze maand in totaal?',
        '31 dagen', ['30 dagen', '28 dagen', '29 dagen'],
        'Januari (1e), maart (3e), mei (5e), juli (7e), augustus (8e), oktober (10e) en december (12e) zijn lange maanden en hebben elk 31 dagen.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' e maand is een korte maand. Hoeveel dagen heeft deze maand in totaal?',
        '30 dagen', ['31 dagen', '28 dagen', '29 dagen'],
        'April (4e), juni (6e), september (9e) en november (11e) zijn korte maanden en hebben elk 30 dagen.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Bekijk de kalender van de ' + m + ' e maand hieronder. ' + m + ' e maand, dag 1: welke dag van de week is dat?',
        DOWS[sd], wr,
        'Zoek het getal \'1\' op de kalender en kijk bovenaan die kolom: dat is ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' e maand', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Bekijk de kalender van de ' + m + ' e maand hieronder. ' + m + ' e maand, dag ' + day + ' : welke dag van de week is dat?',
        DOWS[ansDow], wr,
        'Zoek dag ' + day + ' op de kalender en kijk bovenaan die kolom: dat is ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' e maand', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Bekijk de kalender van de ' + m + ' e maand hieronder. Op welke datum valt de eerste ' + DOWS[targetDow] + ' van deze maand?',
        firstDay + ' e', [(firstDay + 7) + ' e', (firstDay + 1) + ' e', (firstDay === 1 ? 2 : firstDay - 1) + ' e'],
        'Kijk in de kolom van ' + DOWS[targetDow] + ' naar de bovenste datum: dat is de ' + firstDay + ' e.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' e maand', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'De pauzetentoonstelling duurt 1 week en ' + extra + ' dagen extra. Hoeveel dagen duurt de tentoonstelling in totaal?',
        tot + ' dagen', [(extra + 5) + ' dagen', (tot + 1) + ' dagen', (tot - 1) + ' dagen'],
        '1 week = 7 dagen, 7 + ' + extra + ' = ' + tot + ' dagen.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Bekijk de kalender hieronder. De ' + m + ' e maand, dag ' + d1 + ' e is een ' + DOWS[dow] + '. Op welke datum valt de volgende ' + DOWS[dow] + ' van de ' + m + ' e maand?',
        d2 + ' e', [(d1 + 6) + ' e', (d1 + 8) + ' e', (d1 + 10) + ' e'],
        'Elke week komt er 7 dagen bij: ' + d1 + ' + 7 = ' + d2 + ' e (tel er niet per ongeluk 6 of 10 bij op!).',
        { mode: 'fill', trap: 'Bij volgende week per ongeluk 6 of 10 dagen opgeteld', svg: H.SVG1.miniCal(m + ' e maand', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Gisteren] was het ' + DOWS[yest] + '. Welke dag is het [morgen]?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Gisteren was het ' + DOWS[yest] + ' → vandaag is het ' + DOWS[today] + ' → morgen is het ' + DOWS[tom] + ' (tel er niet maar 1 dag bij op voor vandaag!).',
        { mode: 'mc', trap: 'Bij gisteren → morgen vandaag vergeten mee te tellen' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Morgen] is het ' + DOWS[tom] + '. Welke dag was het [gisteren]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Morgen is het ' + DOWS[tom] + ' → vandaag is het ' + DOWS[today] + ' → gisteren was het ' + DOWS[yest] + ' (je moet 2 dagen terugtellen!).',
        { mode: 'mc', trap: 'Bij morgen → gisteren maar 1 dag teruggeteld' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Schrikkeljaar' : 'Gewoon jaar') + ': hoeveel dagen heeft februari?',
        (isLeap ? '29 dagen' : '28 dagen'), [(isLeap ? '28 dagen' : '29 dagen'), '30 dagen', '31 dagen'],
        'Februari is de kortste maand: een gewoon jaar heeft 28 dagen en een schrikkeljaar 29 dagen (zeker geen 30 dagen!).',
        { mode: 'mc', trap: 'Denken dat februari 30 dagen heeft of gewoon jaar en schrikkeljaar verwarren' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Vanaf ' + DOWS[sd] + ' (inclusief ' + DOWS[sd] + ') ga je ' + dur + ' dagen achter elkaar zwemmen. Welke dag van de week is de laatste dag?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Vanaf ' + DOWS[sd] + ' neem je als dag 1 en tel je ' + dur + ' dagen door; de laatste dag is ' + DOWS[endDow] + ' (let op: tel er niet zomaar ' + dur + '!)。',
        { mode: 'mc', trap: 'De eerste dag niet meetellen bij opeenvolgende dagen' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Welke maand komt er na december?',
          'Januari', ['Maand 13', 'November', 'Februari'],
          'Een jaar heeft maar 12 maanden. Na december begint januari van het nieuwe jaar (er is geen maand 13!).',
          { mode: 'mc', trap: 'Na december foutief maand 13 antwoorden' });
      }
      return H.mkQ(2, 'Welke maand komt er vóór januari?',
        'December', ['Maand 0', 'Februari', 'November'],
        'Vóór januari komt december van het vorige jaar (er is geen maand 0!).',
        { mode: 'mc', trap: 'Vóór januari foutief maand 0 antwoorden' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 getallen' : '4 getallen';
      return H.mkQ(3, m + ' e maand heeft 31 dagen en de 1e valt op ' + DOWS[sd] + ' (zie hieronder). Hoeveel dagen in deze hele ' + m + ' e maand zijn een ' + DOWS[target] + '?',
        ans, [askFive ? '4 getallen' : '5 getallen', '3 keer', '6 getallen'],
        'Tel vanaf de 1e telkens 7 dagen door: de 1e, 8e, 15e, 22e en 29e zijn allemaal ' + DOWS[sd] + ' (5 keer in totaal), terwijl de ' + DOWS[(sd + 4) % 7] + ' valt op de 5e, 12e, 19e en 26e (4 keer in totaal).',
        { mode: 'mc', trap: 'Gevorderd kalenderrekenen voor een hele maand (29e/30e/31e geeft een 5e keer)', svg: H.SVG1.miniCal(m + ' e maand', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '[Overmorgen] is het ' + DOWS[d] + '. Welke dag van de week is het over ' + k + ' dagen vanaf [vandaag]?',
        DOWS[ans], wr,
        'Overmorgen is het ' + DOWS[d] + ' → tel 2 dagen terug, dus vandaag is het ' + DOWS[today] + '; tel er daarna ' + k + ' dagen bij op, dat is ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Meteen vanaf overmorgen tellen zonder eerst \'vandaag\' te bepalen' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Welke ruimtefiguur is hieronder afgebeeld?',
        'Prisma', ['Cilinder', 'Piramide', 'Bol'],
        'De boven- en onderkant hebben dezelfde vorm en grootte, en de zijvlakken zijn platte vierhoeken: dit is een prisma.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Welke ruimtefiguur is hieronder afgebeeld?',
        'Cilinder', ['Prisma', 'Kegel', 'Bol'],
        'De boven- en onderkant zijn even grote cirkels en daartussen zit een gebogen vlak: dit is een cilinder.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Welke ruimtefiguur is hieronder afgebeeld?',
        'Piramide', ['Prisma', 'Kegel', 'Cilinder'],
        'Er is één spitse punt en alle vlakken zijn plat (de zijvlakken zijn driehoeken): dit is een piramide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Welke ruimtefiguur is hieronder afgebeeld?',
        'Kegel', ['Piramide', 'Cilinder', 'Bol'],
        'Er is één spitse punt, één cirkelvormig grondvlak en een gebogen zijvlak: dit is een kegel.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Welke ruimtefiguur is hieronder afgebeeld?',
        'Bol', ['Cilinder', 'Kegel', 'Prisma'],
        'Het hele oppervlak is een glad gebogen vlak, zonder platte vlakken of spitse punt: dit is een bol.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Basketbal', 'Tafeltennisbal', 'voetbal', 'Glazen knikker']);
      return H.mkQ(1, '"' + obj + '\' lijkt qua vorm het meest op welke ruimtefiguur?',
        'Bol', ['Cilinder', 'Kegel', 'Prisma'],
        obj + ' is helemaal rond en is een bol.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Frisdrankblikje', 'Wc-rol', 'Ronde chipsbus', 'Ronde batterij']);
      return H.mkQ(1, '"' + obj + '\' lijkt qua vorm het meest op welke ruimtefiguur?',
        'Cilinder', ['Prisma', 'Kegel', 'Bol'],
        obj + ' heeft onder en boven een platte cirkel en daartussen een gebogen vlak, en is dus een cilinder.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Tissuedoos', 'Schoenendoos', 'Rubiks kubus', 'Rechthoekige baksteen']);
      return H.mkQ(1, '"' + obj + '\' lijkt qua vorm het meest op welke ruimtefiguur?',
        'Prisma', ['Cilinder', 'Piramide', 'Kegel'],
        obj + ' heeft alleen platte vlakken met dezelfde onder- en bovenkant, en is dus een prisma.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['IJshoorntje', 'Puntig feestmutsje', 'Verkeerskegel', 'Puntige kerstmuts']);
      return H.mkQ(1, '"' + obj + '\' lijkt qua vorm het meest op welke ruimtefiguur?',
        'Kegel', ['Piramide', 'Cilinder', 'Bol'],
        obj + ' heeft een ronde onderkant en een spitse punt bovenaan, en is dus een kegel.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Als je er zachtjes tegenaan duwt op een vlakke tafel, welke ruimtefiguur rolt dan het makkelijkst in [alle richtingen]?',
        'Bol', ['Prisma', 'Piramide', 'Kubus'],
        'Een bol heeft alleen maar een gebogen oppervlak en geen platte vlakken, dus hij rolt het makkelijkst alle kanten op.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisma' : 'Piramide';
      return H.mkQ(1, 'Welke van de volgende ruimtefiguren heeft [alleen maar platte vlakken] en helemaal geen gebogen vlak?',
        ans, ['Cilinder', 'Kegel', 'Bol'],
        ans + ' heeft alleen maar platte vlakken; een cilinder, kegel en bol hebben allemaal een gebogen vlak.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Hoeveel [platte vlakken] heeft een cilinder?',
        '2 munten', ['1 munt', '0 vlakken', '3 keer'],
        'Een cilinder heeft alleen aan de boven- en onderkant in totaal 2 ronde platte vlakken; daartussen zit 1 gebogen vlak.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Welke uitspraak over de \'cilinder\' hieronder is [juist]?',
        'Zet je hem op een plat vlak, dan kun je hem stevig stapelen; leg je hem op het gebogen vlak, dan kan hij rollen',
        ['Hij kan helemaal niet rollen, alleen maar gestapeld worden', 'Hij kan alleen maar rollen en kan nooit stevig blijven staan', 'Hij heeft één spitse punt'],
        'Een cilinder heeft 2 platte vlakken en 1 gebogen vlak: rechtop kun je hem hoog stapelen, liggend kan hij rollen!',
        { mode: 'mc', trap: 'Denken dat een cilinder alleen kan rollen of alleen gestapeld kan worden', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Zowel een piramide als een kegel heeft een spitse punt, maar welke ruimtefiguur heeft [helemaal geen gebogen vlak]?',
        'Piramide', ['Kegel', 'Geen van beide heeft een gebogen vlak', 'Allebei hebben een gebogen vlak'],
        'De zijvlakken en het grondvlak van een piramide zijn allemaal plat; het zijvlak van een kegel is gebogen!',
        { mode: 'mc', trap: 'Verwarren of een piramide of kegel een gebogen vlak heeft', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Kegel', 'cone', 'Als je een ijshoorntje (kegel) ondersteboven houdt met de punt naar beneden'],
        ['Cilinder', 'cylinder', 'Als je een frisdrankblikje (cilinder) plat op zijn kant op tafel legt'],
        ['Prisma', 'prism', 'Als je een tissuedoos (prisma) rechtop zet']
      ]);
      var others = ['Prisma', 'Cilinder', 'Kegel', 'Bol'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', wat voor ruimtefiguur is het dan nu?',
        pair[0], others,
        'De stand veranderen verandert de vorm van een ruimtefiguur niet; het blijft een ' + pair[0] + '!',
        { mode: 'mc', trap: 'Denken dat een andere stand de soort ruimtefiguur verandert', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Hoeveel [platte vlakken] heeft een bol?',
        '0 vlakken', ['1 munt', '2 munten', '4 getallen'],
        'Het hele oppervlak van een bol is gebogen en er is geen enkel plat vlak, dus het aantal platte vlakken is 0!',
        { mode: 'mc', trap: 'Het ene gebogen vlak van een bol aanzien voor 1 plat vlak' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Een kind wil een hoge toren bouwen met blokken. Welke ruimtefiguur is het [minst geschikt] om helemaal onderop te zetten als je er andere blokken op wilt plaatsen?',
        'Bol', ['Kubus (prisma)', 'Balk (prisma)', 'Rechtopstaande cilinder'],
        'Een bol heeft geen platte vlakken: onderop rolt hij weg en kan hij de blokken erboven niet stevig dragen!',
        { mode: 'mc', trap: 'Er geen rekening mee houden dat het draagvlak plat moet zijn' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Wat hebben een \'cilinder\' en een \'kegel\' met elkaar gemeen?',
        'Ze hebben allebei een cirkelvormig grondvlak en een gebogen vlak',
        ['Ze hebben allebei een spitse punt', 'Ze hebben allebei 2 platte vlakken', 'Ze bestaan allebei helemaal uit platte vlakken'],
        'Zowel een cilinder als een kegel heeft een gebogen vlak en een plat cirkelvormig grondvlak (een cilinder heeft 2 ronde vlakken zonder punt; een kegel heeft 1 rond grondvlak en 1 spitse punt).',
        { mode: 'mc', trap: 'Gemeenschappelijke kenmerken van cilinders/prisma\'s en kegels/piramides verwarren' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' bouwde een kasteel met ' + nPrism + ' prisma\'s, ' + nPyr + ' piramides, ' + nCyl + ' cilinders, ' + nCone + ' kegels en ' + nSph + ' bollen. Hoeveel van deze ruimtefiguren hebben [een gebogen vlak]?',
        curved + ' appels', [tot + ' appels', (nCyl + nSph) + ' appels', (nPrism + nPyr) + ' appels'],
        'De figuren met een gebogen vlak zijn cilinders, kegels en bollen: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' in totaal (prisma\'s en piramides hebben alleen platte vlakken, dus die tellen niet mee!).',
        { mode: 'fill', trap: 'Gevorderd sorteren: kegels vergeten of prisma\'s/piramides per ongeluk meetellen' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Het heeft 1 spitse punt, een plat rond grondvlak en een gebogen zijkant', ans: 'Kegel', wr: ['Piramide', 'Cilinder', 'Bol'] },
        { clue: 'Het heeft geen spitse punt, 2 even grote ronde platte vlakken en als je het neerlegt rolt het', ans: 'Cilinder', wr: ['Kegel', 'Prisma', 'Bol'] },
        { clue: 'Het heeft 1 spitse punt en voelt helemaal plat aan, zonder enig gebogen vlak', ans: 'Piramide', wr: ['Kegel', 'Prisma', 'Cilinder'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'In de mysteriedoos zit een ruimtefiguur. Daan steekt zijn hand erin, voelt eraan en zegt: "' + r.clue + '." Welke ruimtefiguur is dit?',
        r.ans, r.wr,
        'Volgens de aanwijzing "' + r.clue + '" kun je afleiden dat dit zeker een ' + r.ans + '!',
        { mode: 'mc', trap: 'Gevorderd redeneren met meerdere kenmerken' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Welke vlakke figuur is hieronder afgebeeld?',
        'Driehoek', ['Vierhoek', 'Vijfhoek', 'Cirkel'],
        'De figuur wordt begrensd door 3 rechte lijnen en heeft 3 hoeken: het is een driehoek.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Welke vlakke figuur is hieronder afgebeeld?',
        'Vierhoek', ['Driehoek', 'Vijfhoek', 'Zeshoek'],
        'De figuur wordt begrensd door 4 rechte lijnen: het is een vierhoek.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Tel het aantal rechte zijden. Welke vlakke figuur is hieronder afgebeeld?',
        'Vijfhoek', ['Vierhoek', 'Zeshoek', 'Driehoek'],
        'Je telt 5 rechte zijden, dus het is een vijfhoek.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Tel het aantal rechte zijden. Welke vlakke figuur is hieronder afgebeeld?',
        'Zeshoek', ['Vijfhoek', 'Vierhoek', 'Driehoek'],
        'Je telt 6 rechte zijden, dus het is een zeshoek.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Welke vlakke figuur is hieronder afgebeeld?',
        'Cirkel', ['Bol', 'Driehoek', 'Vierhoek'],
        'Dit is een platte cirkel (let op: een bol is een ruimtefiguur; een vlakke figuur heet een cirkel).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Driehoek', 3], ['Vierhoek', 4], ['Vijfhoek', 5], ['Zeshoek', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' zijden'; });
      return H.mkQ(1, 'Hoeveel rechte zijden heeft een ' + p[0] + '?',
        p[1] + ' zijden', wr,
        p[0] + ' wordt omsloten door ' + p[1] + ' rechte zijden.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Driehoek', 3], ['Vierhoek', 4], ['Vijfhoek', 5], ['Zeshoek', 6]]);
      var wr = ['Driehoek', 'Vierhoek', 'Vijfhoek', 'Zeshoek'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Een gesloten vlakke figuur wordt precies begrensd door ' + p[1] + ' rechte lijnen. Welke figuur is dat?',
        p[0], wr,
        'wordt omsloten door ' + p[1] + ' rechte lijnen begrenzen een gesloten figuur: dat is een ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Hoeveel [rechte zijden] heeft een cirkel?',
        '0 zijden', ['1 zijde', '2 zijden', '4 zijden'],
        'Een cirkel wordt begrensd door slechts 1 gesloten gebogen lijn en heeft geen rechte zijden (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['het oppervlak van een OV-chipkaart', 'Vierhoek', ['Driehoek', 'Cirkel', 'Vijfhoek']],
        ['het oppervlak van een muntstuk van 1 euro', 'Cirkel', ['Vierhoek', 'Driehoek', 'Zeshoek']],
        ['het oppervlak van een geodriehoek', 'Driehoek', ['Vierhoek', 'Cirkel', 'Vijfhoek']],
        ['elk vakje van een honingraat', 'Zeshoek', ['Vierhoek', 'Driehoek', 'Cirkel']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + '"? Wat is de vorm hiervan?',
        it[1], it[2],
        it[0] + ' heeft de vorm van een ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Driehoek', 4: 'Vierhoek', 5: 'Vijfhoek', 6: 'Zeshoek' };
      var wr = ['Driehoek', 'Vierhoek', 'Vijfhoek', 'Zeshoek'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Met ' + n + ' rechte rietjes die je met de uiteinden tegen elkaar legt tot een gesloten figuur: welke vorm krijg je dan?',
        map[n], wr,
        n + ' rechte rietjes zijn ' + n + ' rechte zijden; daarmee maak je een ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Driehoek', 3], ['Vijfhoek', 5], ['Zeshoek', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' eieren'; });
      return H.mkQ(1, 'Je maakt op een spijkerbord met een elastiekje een ' + p[0] + '. Hoeveel hoeken heeft deze figuur in totaal?',
        p[1] + ' eieren', wr,
        p[0] + ' Er zijn ' + p[1] + ' zijden en ' + p[1] + ' hoeken.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Vijfhoek', 'Zeshoek', 'Driehoek', 'Cirkel']);
      return H.mkQ(1, 'Welke van de volgende is een vlakke figuur (en geen ruimtefiguur)?',
        ans, ['Bol', 'Cilinder', 'Piramide'],
        ans + ' is een vlakke figuur; een bol, cilinder en piramide zijn allemaal ruimtefiguren.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cilinder', 'cylinder', 'Cirkel', ['Driehoek', 'Vierhoek', 'Vijfhoek']],
        ['Kegel', 'cone', 'Cirkel', ['Driehoek', 'Vierhoek', 'Zeshoek']],
        ['balk (vierzijdig prisma)', 'prism', 'Vierhoek', ['Cirkel', 'Driehoek', 'Vijfhoek']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Je doopt de platte onderkant van een "' + c[0] + '" in stempelinkt en drukt deze op een wit vel papier. Welke vlakke figuur druk je af?',
        c[2], c[3],
        c[0] + ' heeft als grondvlak een ' + c[2] + ', dus de afgedrukte figuur is een ' + c[2] + '!',
        { mode: 'mc', trap: 'Verwart de naam van de ruimtefiguur met de vlakke vorm van het grondvlak', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Als je een vierkant schuin draait (met een punt naar boven), is het dan nog steeds een vierhoek?',
        'Ja, het is nog steeds een vierkant (en dus ook een vierhoek)',
        ['Nee, het is een driehoek geworden', 'Nee, het is een vijfhoek geworden', 'Nee, het is een cirkel geworden'],
        'Een figuur draaien verandert het aantal zijden en de vorm niet; het blijft een vierkant en een vierhoek!',
        { mode: 'mc', trap: 'Denkt ten onrechte dat een gedraaid vierkant geen vierkant of vierhoek meer is' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Sophie tekent 4 rechte lijnen, maar twee ervan sluiten niet op elkaar aan (er blijft een opening). Is deze figuur een vierhoek?',
        'Nee, want de figuur is niet gesloten',
        ['Ja, want er zijn 4 rechte lijnen', 'Ja, want er zijn rechte zijden', 'Ja, het is een vijfhoek'],
        'Een veelhoek moet bestaan uit rechte lijnen die helemaal op elkaar aansluiten en gesloten zijn. Met een opening is het geen vierhoek!',
        { mode: 'mc', trap: 'Vergeet dat een veelhoek gesloten moet zijn' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Een pizzapunt wordt begrensd door "2 rechte lijnen en 1 gebogen lijn" (een cirkelsector). Is dit een driehoek?',
        'Nee, want een driehoek moet helemaal uit rechte lijnen bestaan',
        ['Ja, want er zijn precies 3 zijden', 'Ja, het is een vierhoek', 'Ja, want hij heeft een scherpe punt'],
        'De 3 zijden van een driehoek moeten allemaal rechte lijnen zijn; zodra er een gebogen lijn bij zit, is het geen driehoek!',
        { mode: 'mc', trap: 'Vergeet dat alle zijden van een veelhoek rechte lijnen moeten zijn' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Als je 2 even grote vierkanten strak naast elkaar legt, welke figuur vormt de buitenrand dan samen?',
        'rechthoek (vierhoek)', ['achthoek', 'Zeshoek', 'Driehoek'],
        'Als je twee vierkanten naast elkaar legt, heeft de buitenrand nog steeds maar 4 rechte zijden: het is een rechthoek (vierhoek), zeker geen achthoek!',
        { mode: 'mc', trap: 'Telt ten onrechte de zijden bij elkaar op en antwoordt achthoek' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Volgens de indeling bij rekenen op de basisschool: welke van de volgende uitspraken is juist?',
        'Zowel een vierkant als een rechthoek zijn vierhoeken',
        ['Alleen een rechthoek is een vierhoek, een vierkant niet', 'Alleen een vierkant is een vierhoek, een rechthoek niet', 'Vierkanten, rechthoeken en cirkels zijn allemaal vierhoeken'],
        'Elke gesloten vlakke figuur die uit 4 rechte lijnen bestaat is een vierhoek, dus zowel vierkanten als rechthoeken zijn vierhoeken!',
        { mode: 'mc', trap: 'Ziet over het hoofd dat zowel vierkanten als rechthoeken vierhoeken zijn' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Een rechthoekig vouwblaadje heeft oorspronkelijk 4 hoeken. Als je er langs een rechte lijn 1 klein hoekje afknipt, welke figuur blijft er dan over?',
        'Vijfhoek', ['Driehoek', 'Vierhoek', 'Zeshoek'],
        'Als je 1 hoekje afknipt, komt er 1 nieuwe schuine zijde bij. Van 4 zijden worden het er 5, dus het wordt een vijfhoek!',
        { mode: 'mc', trap: 'Ruimtelijk inzicht: denkt ten onrechte dat er na het afknippen van 1 hoek 3 hoeken overblijven (een driehoek)' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Je tekent 2 gelijke kleine vierkanten strak naast elkaar, zodat er links en rechts een vakje ontstaat. Hoeveel vierhoeken kun je in totaal tellen?',
          '3 keer', ['2 munten', '4 getallen', '1 munt'],
          '1 klein vierkant links + 1 klein vierkant rechts + 1 grote rechthoek samen = in totaal 3 vierhoeken!',
          { mode: 'fill', trap: 'Samengestelde figuren tellen: vergeet de grote buitenste vierhoek mee te tellen' });
      }
      return H.mkQ(3, 'Vanuit de bovenste hoek van een grote driehoek teken je een rechte lijn naar de onderkant, zodat hij in 2 kleine driehoeken (links en rechts) wordt verdeeld. Hoeveel driehoeken kun je in totaal tellen?',
        '3 keer', ['2 munten', '4 getallen', '1 munt'],
        '1 kleine driehoek links + 1 kleine driehoek rechts + 1 grote driehoek samen = in totaal 3 driehoeken!',
        { mode: 'fill', trap: 'Samengestelde figuren tellen: vergeet de grote buitenste driehoek mee te tellen' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Wat voor lijn is hieronder getekend?',
        'rechte lijn', ['gebogen lijn', 'Cirkel', 'Piramide'],
        'Deze lijn is helemaal recht en niet gebogen, dus het is een rechte lijn.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Wat voor lijn is hieronder getekend?',
        'gebogen lijn', ['rechte lijn', 'vierkant', 'Driehoek'],
        'Deze lijn loopt krom en bochtig, dus het is een gebogen lijn.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Bekijk de omtrek van de halve cirkel hieronder. Uit wat voor lijnen bestaat deze?',
        'Zowel een rechte als een gebogen lijn', ['Alleen rechte lijnen', 'Alleen gebogen lijnen', 'Geen lijnen'],
        'De onderkant van de halve cirkel is een rechte lijn en de boog erboven is een gebogen lijn, dus er zijn zowel een rechte als een gebogen lijn.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Welk schoolspul moet je gebruiken om een kaarsrechte lijn in je schrift te tekenen?',
        'liniaal', ['ronde munt', 'gum', 'puntenslijper'],
        'Met de rechte rand van een liniaal kun je een kaarsrechte lijn tekenen.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['de rechte rand van een boek', 'de rechte rand van het schoolbord', 'een strakgetrokken schoenveter', 'de rand van een deurkozijn']);
      return H.mkQ(1, 'Welk voorbeeld uit het dagelijks leven lijkt het meest op een rechte lijn?',
        straightObj, ['een regenboog in de lucht', 'een ronde hoelahoep', 'de kromme vorm van een banaan'],
        straightObj + ' is kaarsrecht en niet gebogen, dus een voorbeeld van een rechte lijn.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['een regenboog in de lucht', 'een ronde hoelahoep', 'een golvend lint', 'de rand van een banaan']);
      return H.mkQ(1, 'Welk voorbeeld uit het dagelijks leven lijkt het meest op een gebogen lijn?',
        curveObj, ['de rand van een liniaal', 'de rand van een rekenboek', 'een strakgespannen elastiekje'],
        curveObj + ' is krom en hoort bij de gebogen lijnen.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Uit wat voor lijn bestaat de rand van een "cirkel"?',
        'Alleen gebogen lijnen', ['Alleen rechte lijnen', 'Zowel een rechte als een gebogen lijn', 'Alleen 4 rechte lijnen'],
        'Een cirkel wordt gevormd door 1 vloeiende gebogen lijn en heeft geen rechte lijnen.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Driehoek', 'vierkant', 'rechthoek', 'Vijfhoek']);
      return H.mkQ(1, '"' + shape + '"? Uit wat voor lijnen bestaat de rand hiervan?',
        'Alleen rechte lijnen', ['Alleen gebogen lijnen', 'Zowel een rechte als een gebogen lijn', 'Geen rechte lijnen'],
        shape + ' heeft alleen maar rechte zijden.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'De gedrukte hoofdletter "' + ch + '" bestaat uit wat voor lijnen?',
        'Alleen rechte lijnen', ['Alleen gebogen lijnen', 'Zowel een rechte als een gebogen lijn', 'Alleen cirkels'],
        'De letter ' + ch + ' bestaat helemaal uit kaarsrechte lijnen.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'De gedrukte hoofdletter "' + ch + '" bestaat uit wat voor lijnen?',
        'Alleen gebogen lijnen', ['Alleen rechte lijnen', 'Zowel een rechte als een gebogen lijn', 'Alleen 2 rechte lijnen'],
        'De letter ' + ch + ' is helemaal gebogen en heeft alleen maar gebogen lijnen.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Het gedrukte cijfer "' + num + '" bestaat uit wat voor lijnen?',
        isCur ? 'Alleen gebogen lijnen' : 'Alleen rechte lijnen',
        [isCur ? 'Alleen rechte lijnen' : 'Alleen gebogen lijnen', 'Zowel een rechte als een gebogen lijn', 'Helemaal geen lijnen'],
        'Het cijfer ' + num + (isCur ? ' bestaat helemaal uit gebogen lijnen.' : ' bestaat helemaal uit kaarsrechte lijnen.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Van huis naar school zijn er twee wegen: weg A is een rechte lijn en weg B is een bochtige gebogen lijn. Welke weg is korter?',
        'Weg A (de rechte lijn is korter)', ['Weg B (de gebogen lijn is korter)', 'Beide wegen zijn even lang', 'Niet te vergelijken'],
        'De kortste afstand tussen twee punten is een rechte lijn!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'De lijn hieronder loopt schuin (niet horizontaal en niet verticaal). Wat voor soort lijn is dit?',
        'rechte lijn', ['gebogen lijn', 'Half recht, half gebogen', 'Een cirkelboog'],
        'Zolang een lijn zelf kaarsrecht is en niet buigt, is het altijd een rechte lijn — of hij nu horizontaal, verticaal of schuin ligt!',
        { mode: 'mc', trap: 'Denkt ten onrechte dat een schuine lijn geen rechte lijn is', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'De gedrukte hoofdletter "' + ch + '" bestaat uit wat voor lijnen?',
        'Zowel een rechte als een gebogen lijn', ['Alleen gebogen lijnen', 'Alleen rechte lijnen', 'Alleen 1 rechte lijn'],
        'De letter ' + ch + ' Links is een kaarsrechte lijn en rechts is een gebogen lijn; beide zijn aanwezig!',
        { mode: 'mc', trap: 'Ziet het rechte stuk over het hoofd en antwoordt ten onrechte dat er alleen gebogen lijnen zijn' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Emma tekent met een liniaal een zigzaglijn in de vorm van een "Z", net als een bliksemschicht. Zit er een gebogen lijn in deze figuur?',
        'Nee, alles bestaat uit rechte lijnen', ['Ja, want er zitten knikken in', 'Alles bestaat uit gebogen lijnen', 'Er zijn 2 gebogen lijnen en 1 rechte lijn'],
        'Een gebroken lijn met scherpe hoeken bestaat uit verschillende rechte lijnen die aan elkaar vastzitten; er zit helemaal geen gebogen lijn in!',
        { mode: 'mc', trap: 'Ziet een gebroken lijn met hoeken ten onrechte aan voor een gebogen lijn' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Een stuk wol ligt golvend op tafel (een gebogen lijn). Als je de twee uiteinden strak aantrekt, wat voor soort lijn is het dan geworden?',
        'rechte lijn', ['Het is nog steeds een gebogen lijn', 'Cirkel', 'Zowel een rechte als een gebogen lijn'],
        'Als je een slap draadje strak en recht trekt, verandert de gebogen lijn in een rechte lijn!',
        { mode: 'mc', trap: 'Let er niet op dat een lijn verandert als je het voorwerp straktrekt' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Bekijk de halve cirkel hieronder. Hoeveel rechte lijnen en hoeveel gebogen lijnen heeft de omtrek in totaal?',
        '1 rechte lijn en 1 gebogen lijn', ['0 rechte lijnen en 1 gebogen lijn', '2 rechte lijnen en 1 gebogen lijn', '1 rechte lijn en 2 gebogen lijnen'],
        'De onderkant van een halve cirkel is 1 rechte lijn, de boog aan de bovenkant is 1 gebogen lijn!',
        { mode: 'mc', trap: 'Vergeten de 1 rechte lijn aan de onderkant van de halve cirkel mee te tellen', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'De atletiekbaan van de school heeft twee lange rechte stukken en twee gebogen bochten aan de uiteinden. Uit welke lijnen bestaat de buitenrand van de baan?',
        '2 rechte lijnen en 2 gebogen lijnen', ['Slechts 1 gebogen lijn', '4 rechte lijnen', '1 rechte lijn en 1 gebogen lijn'],
        'De linker- en rechterkant van de baan zijn 2 rechte lijnen en de voor- en achterkant zijn 2 gebogen lijnen; samen zijn er dus zowel rechte als gebogen lijnen!',
        { mode: 'mc', trap: 'De hele baan ten onrechte aangezien voor een cirkel met alleen gebogen lijnen' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['T', '工', '王', '土']);
      return H.mkQ(3, 'Welk van de volgende Chinese tekens bestaat in drukletters 【alleen uit rechte lijnen】, zonder enige gebogen lijn?',
        '"' + straightChar + '"', ['\'九\'', '\'心\'', '\'乙\''],
        '"' + straightChar + '\' bestaat alleen uit rechte horizontale en verticale strepen; \'九\', \'心\' en \'乙\' hebben allemaal gebogen lijnen!',
        { mode: 'mc', trap: 'Moeilijkere meetkundige observatie van tekens' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'De 【buitenrand】 van een raam vormt een boog die naadloos bestaat uit \'1 rechthoek onderaan\' en \'1 halve cirkel bovenaan\' (zonder lijn ertussen). Hoeveel rechte lijnen en hoeveel gebogen lijnen heeft de 【buitenrand】 van deze boog in totaal?',
        '3 rechte lijnen en 1 gebogen lijn', ['4 rechte lijnen en 1 gebogen lijn', '2 rechte lijnen en 2 gebogen lijnen', '3 rechte lijnen en 2 gebogen lijnen'],
        'De buitenrand van de boog heeft alleen links, rechts en onderaan 3 rechte lijnen (de bovenkant van de rechthoek zit aan de binnenkant en hoort niet bij de buitenrand), plus 1 gebogen lijn van de halve cirkel bovenaan!',
        { mode: 'mc', trap: 'Moeilijkere samengestelde rand: een verborgen lijn aan de binnenkant ten onrechte meegeteld als 4e rechte lijn' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['appel', 'banaan', 'sinaasappel', 'peer', 'druiven'],
    ['katje', 'hondje', 'konijntje', 'beertje', 'eendje'],
    ['Potlood', 'gum', 'liniaal', 'schaar', 'schooltas'],
    ['bus', 'taxi', 'tram', 'minibus', 'fiets']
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
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Welke staat 【helemaal links】?',
        items[0], [items[4], items[1], items[2]],
        'Het vakje dat het dichtst bij de pijl \'← Links\' staat, is \'' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Welke staat 【helemaal rechts】?',
        items[4], [items[0], items[3], items[2]],
        'Het vakje dat het dichtst bij de pijl \'Rechts →\' staat, is \'' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Kijk naar \'' + items[k] + '\' — welk voorwerp staat daar direct 【links】 van?',
        items[k - 1], wr,
        'Van de vier getallen \'' + items[k] + '\' — één vakje naar links is \'' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Kijk naar \'' + items[k] + '\' — welk voorwerp staat daar direct 【rechts】 van?',
        items[k + 1], wr,
        'Van de vier getallen \'' + items[k] + '\' — één vakje naar rechts is \'' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Kijk naar \'' + items[k - 1] + '\' en \'' + items[k + 1] + '\' — wat staat er 【tussenin】?',
        items[k], wr,
        'Tussen \'' + items[k - 1] + '\' en \'' + items[k + 1] + '\' staat \'' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Welk van de 5 voorwerpen staat precies 【in het midden】?',
        items[2], [items[1], items[3], items[0]],
        'Het midden van 5 voorwerpen is het 3e, dus \'' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Vanaf 【links】 geteld: welke is de ' + n + ' e?',
        items[n - 1], wr,
        'Tel van links naar rechts tot het ' + n + ' e vakje: dat is \'' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Vanaf 【rechts】 geteld: welke is de ' + n + ' e?',
        items[idx], wr,
        'Tel vanaf rechts naar links tot het ' + n + ' e vakje: dat is \'' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['verhalenboek', 'rekenboek', 'prentenboek'], ['knuffel', 'bouwblokken', 'voetbal']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'De speelgoedkast heeft drie planken: \'' + books[0] + '\' staat boven \'' + books[1] + '\' en onder \'' + books[2] + '\' staat boven \'' + books[1] + '\'. Wat staat er 【 ' + (askTop ? 'helemaal bovenaan' : 'helemaal onderaan') + ' 】?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Even hoog'],
        'De volgorde van boven naar beneden is: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'In de rij voor een kaartje staat ' + ps[0] + ' vóór ' + ps[1] + ' en achter ' + ps[2] + ' vóór ' + ps[1] + '. Wie staat er 【 ' + (askFront ? 'helemaal vooraan' : 'helemaal achteraan') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Niet te bepalen'],
        'De volgorde van voor naar achter is: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' appels'; });
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Kijk naar \'' + items[k] + '\' — hoeveel voorwerpen staan er 【links】 van?',
        k + ' appels', wr,
        'Tel voor \'' + items[k] + '\' alle vakjes aan de linkerkant (zonder het voorwerp zelf): dat zijn er ' + k + ' appels.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' appels'; });
      return H.mkQ(1, 'Bekijk het plaatje hieronder. Kijk naar \'' + items[k] + '\' — hoeveel voorwerpen staan er 【rechts】 van?',
        ans + ' appels', wr,
        'Tel voor \'' + items[k] + '\' alle vakjes aan de rechterkant (zonder het voorwerp zelf): dat zijn er ' + ans + ' appels.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Kijk goed naar de richting! Bekijk het plaatje hieronder. Vanaf 【rechts】 geteld: welke is de ' + n + ' e?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Je moet vanaf het rechteruiteinde \'' + items[4] + '\' als 1e naar links tellen; de ' + n + ' e is \'' + items[rightIdx] + '\' (tel niet per ongeluk vanaf links naar \'' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Over het hoofd gezien dat er \'vanaf rechts geteld\' stond, en uit gewoonte vanaf links geteld', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lees de vraag goed! Bekijk het plaatje hieronder: \'' + items[k] + '\' staat direct 【links】 van welk voorwerp?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '\' staat bij \'' + items[ansIdx] + '\' aan de linkerkant (let op: de vraag is niet wat er links van \'' + items[k] + '\' staat!).',
        { mode: 'mc', trap: 'Omgekeerde vraag \'links van wie staat A?\' verward met \'wie staat er links van A?\'', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lees de vraag goed! Bekijk het plaatje hieronder: \'' + items[k] + '\' staat direct 【rechts】 van welk voorwerp?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '\' staat bij \'' + items[ansIdx] + '\' aan de rechterkant (let op: de vraag is niet wat er rechts van \'' + items[k] + '\' staat!).',
        { mode: 'mc', trap: 'Omgekeerde vraag \'rechts van wie staat A?\' verward met \'wie staat er rechts van A?\'', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'De leerlingen staan in de rij voor de schoolbus. ' + name + ' heeft ' + a + ' kinderen vóór zich en ' + b + ' kinderen achter zich. Hoeveel kinderen staan er 【in totaal】 in de rij?',
        tot + ' kinderen', [(a + b) + ' kinderen', (tot + 1) + ' kinderen', (a + b - 1) + ' kinderen'],
        'Ervoor ' + a + ' kinderen + ' + name + ' 1 voor zichzelf + erachter ' + b + ' kinderen = ' + tot + ' kinderen (vergeet niet om jezelf mee te tellen!).',
        { mode: 'fill', trap: 'Bij het tellen van de rij vergeten de hoofdpersoon zelf mee te tellen' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'De leerlingen staan in de rij voor een prijs. Vanaf voren geteld is ' + name + ' de ' + n + ' appels. ' + name + ' — hoeveel leerlingen staan er 【vóór】 hem of haar?',
        ans + ' kinderen', [n + ' kinderen', (n + 1) + ' kinderen', (ans - 1) + ' kinderen'],
        'de ' + n + ' e plek betekent dat er met zichzelf erbij ' + n + ' kinderen zijn, dus staan er ervoor ' + n + ' − 1 = ' + ans + ' leerlingen!',
        { mode: 'fill', trap: '\'De zoveelste plek\' verward met \'hoeveel mensen ervoor staan\'' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Je bent eerst op verdieping ' + startF + ' en gaat met de lift ' + up + ' verdiepingen omhoog. Op welke verdieping kom je nu aan?',
        endF + ' e verdieping', [(endF - 1) + ' e verdieping', (endF + 1) + ' e verdieping', Math.abs(startF - up) + ' e verdieping'],
        'wordt omsloten door ' + startF + ' e verdieping, ' + up + ' verdiepingen omhoog: ' + startF + ' + ' + up + ' = ' + endF + ' e verdieping.',
        { mode: 'fill', trap: 'Optellen en aftrekken van verdiepingen door elkaar gehaald of verdiepingen vergeten mee te tellen' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Een rij kinderen maakt een groepsfoto. Vanaf links geteld is ' + name + ' de ' + a + ' e, en vanaf rechts geteld ' + name + ' de ' + b + ' e. Hoeveel kinderen staan er 【in totaal】 in deze rij?',
        tot + ' kinderen', [(a + b) + ' kinderen', (a + b + 1) + ' kinderen', (tot - 1) + ' kinderen'],
        name + ' is van beide kanten dubbel geteld, dus we moeten die 1 dubbele telling aftrekken: ' + a + ' + ' + b + ' − 1 = ' + tot + ' kinderen!',
        { mode: 'fill', trap: 'Moeilijkere rijvraag: de hoofdpersoon twee keer geteld zonder er 1 af te trekken' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'rechterhand' : 'linkerhand';
      var opp = hand === 'rechterhand' ? 'linkerkant' : 'rechterkant';
      var same = hand === 'rechterhand' ? 'rechterkant' : 'linkerkant';
      return H.mkQ(3, 'Juf Bakker staat 【met haar gezicht naar】 de klas voor de ochtendgymnastiek. Ze steekt haar 【 ' + hand + ' 】 omhoog. Aan welke kant zit de opgestoken hand van de juf gezien vanaf de zittende leerlingen?',
        opp, [same, 'voorkant', 'achterkant'],
        'Als twee mensen 【tegenover elkaar】 staan, zijn links en rechts precies omgekeerd: de ' + hand + ' van de juf is voor de leerlingen aan de ' + opp + '!',
        { mode: 'mc', trap: 'Moeilijker ruimtelijk inzicht: vergeten dat links en rechts omkeren als je tegenover elkaar staat' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
