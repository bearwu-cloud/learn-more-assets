(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['TD', 'duizend', 'honderd', 'T', 'E'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'gum') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Bovenzijde A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Onderzijde C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Noord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Aantal leerlingen') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Bekijk de kralen op de staven van het telraam en schrijf het vijfcijferige getal op (in cijfers):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Tel van links naar rechts de kralen op de staven voor tienduizendtallen, duizendtallen, honderdtallen, tientallen en eenheden (een lege staaf is 0), en je krijgt ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'dertigduizend vierhonderdvijf', 'drieduizend vierhonderdvijf', 'dertigduizend vierhonderdvijftig', 'vierendertigduizend vijf'],
        ['50 082', 'vijftigduizend tweeëntachtig', 'vijfduizend tweeëntachtig', 'vijftigduizend achthonderdtwee', 'achtenvijftigduizend twee'],
        ['74 006', 'vierenzeventigduizend zes', 'vierenzeventigduizend zestig', 'zeventigduizend vierhonderdzes', 'zevenduizend vierhonderdzes'],
        ['80 310', 'tachtigduizend driehonderdtien', 'achtduizend driehonderdtien', 'tachtigduizend driehonderdeen', 'drieëntachtigduizend tien']
      ]);
      return H.mkQ(1, 'Lees het vijfcijferige getal ‘' + pack[0] + '\' voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Nullen in het midden of aan het eind spreek je niet apart als ‘nul’ uit, dus je leest het als ‘' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['veertigduizend zestig', '40 060', '40 600', '4 060', '40 006'],
        ['vijfenzestigduizend drie', '65 003', '65 030', '60 503', '6 503'],
        ['negentigduizend achthonderdeen', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' in cijfers:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zet de vijf posities (TD, D, H, T, E) op een rij en vul lege plekken aan met 0, dan krijg je ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + d1 + '\' staat op welke positie?',
        'Tienduizendtallen', ['Duizendtallen', 'Honderdtallen', 'Honderdduizendtallen'],
        'Van rechts af geteld is de 5e plek de tienduizendtallen, dus ' + d1 + ' staat op de plek van de tienduizendtallen.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + a + '\'?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' staat op de plek van de tienduizendtallen en betekent ' + a + ' keer tienduizend, oftewel ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Bereken: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Bij de duizendtallen en tientallen staat niets, dus vul je 0 in; samen geeft dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 is gelijk aan hoeveel keer ‘' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 munten' : '10 getallen', isHun ? ['10 getallen', '1 000 keer', '10 000 keer'] : ['100 munten', '1 000 keer', '1 munt'],
        isHun ? '100 × 100 = 10 000, dus er zitten 100 keer 100 in.' : '10 × 1 000 = 10 000, dus er zitten 10 keer 1 000 in.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Tel volgens het patroon steeds met 1 000 verder: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Welk getal hoort er in het hokje?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Tel 1 bij de duizendtallen op, dat geeft ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Vergelijk \'' + a + '\' en \'' + b + '\': welk getal is groter?',
        String(b), [String(a), 'Beide getallen zijn gelijk', 'Niet te vergelijken'],
        'De tienduizendtallen zijn gelijk, vergelijk de duizendtallen: ' + b + ' heeft als duizendtal 1, wat groter is dan ' + a + ' met als duizendtal 0, dus ' + b + ' is groter.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Hoeveel groter is ‘het kleinste vijfcijferige getal’ dan ‘het grootste viercijferige getal’?',
        '1', ['10', '100', '1 000'],
        'Het kleinste vijfcijferige getal is 10 000, het grootste viercijferige getal is 9 999, het verschil is 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Wat is het grootste even vijfcijferige getal?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Het grootste vijfcijferige getal is 99 999 (oneven); trek er 1 van af en je krijgt het grootste even vijfcijferige getal: 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Een getal bestaat uit ' + w + ' keer tienduizend en ' + h + ' keer honderd. Welk getal is dit?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' keer tienduizend is ' + (w * 10000) + '，' + h + ' keer honderd is ' + (h * 100) + ', samen is dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Bij welk van de volgende vijfcijferige getallen hoef je bij het voorlezen geen enkele "nul" uit te spreken?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Alleen nullen aan het eind spreek je niet uit: 45 000 spreek je uit als "vijfenveertigduizend"; de andere drie getallen hebben een 0 in het midden die je wel moet uitspreken!',
        { mode: 'mc', trap: 'Nullen in het midden uitspreken, aan het eind niet' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Maak met de cijferkaarten "0, 2, 5, 7, 9" elk één keer het kleinste vijfcijferige getal. Wat is het antwoord? (Let op: het eerste cijfer mag geen 0 zijn!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'Op de plaats van de tienduizendtallen mag geen 0 staan, dus zet daar het kleinste cijfer ongelijk aan 0, namelijk 2, zet daarna direct 0 bij de duizendtallen en rangschik de rest van klein naar groot: 20 579!',
        { mode: 'fill', trap: 'Kleinste vijfcijferige getal: geen 0 op de eerste plaats' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Maak met de cijferkaarten "0, 3, 4, 7, 8" elk één keer het grootste oneven vijfcijferige getal. Wat is het antwoord?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Zet eerst van groot naar klein: 87 430 (even), maar de vraag vraagt om een "oneven" getal, dus verplaats het kleinste oneven cijfer 3 naar de eenheden: 87 403!',
        { mode: 'fill', trap: 'Grootste oneven vijfcijferige getal: eenheden aanpassen' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Als je alle 5 kralen op een telraam met vijf staven (TD, D, H, T, E) plaatst, wat is dan het "kleinste vijfcijferige getal" dat je kunt maken?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Bij een vijfcijferig getal moet er minstens 1 kraal op de tienduizendtallen (TD) staan; zet de overige 4 kralen bij de eenheden (E) voor het kleinste getal: 10 004!',
        { mode: 'fill', trap: 'Kleinste vijfcijferige getal op telraam (minstens 1 kraal bij TD)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Zet "60 509, 65 009, 60 590, 65 090" van groot naar klein (alleen punten als alles klopt):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Vergelijk eerst de duizendtallen (5 > 0) en daarna de tientallen en eenheden: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Vijfcijferige getallen met gelijke cijfers ordenen' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Van de vier getallen \'' + num + '": wat is het verschil in waarde tussen de "' + d + '" bij de tienduizendtallen en de "' + d + '" bij de honderdtallen?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Bij de tienduizendtallen: ' + d + ' staat voor ' + (d * 10000) + ', bij de honderdtallen: ' + d + ' staat voor ' + (d * 100) + ', het verschil is ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Verschil tussen gelijke cijfers op andere plaatsen (niet 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Denkvraag) Begin bij "' + n + '" en tel steeds met 1 af, ' + back + ' keer (dat is ' + n + ' − ' + back + '). Bij welk vijfcijferig getal kom je uit?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Aanhoudend lenen over de tienduizendtallen: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Lenen over de tienduizendtallen (999-regel)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Denkvraag) Maak met de cijferkaarten "1, 4, 6, 8, 9" elk één keer een vijfcijferig getal dat het dichtst bij 50 000 ligt. Wat is het antwoord?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Het grootste getal onder 50 000 is 49 861 (verschil slechts 139); het kleinste getal boven 50 000 is 61 489 (verschil 11 489). Dus 49 861 ligt het dichtst bij!',
        { mode: 'mc', trap: 'Dichtstbijzijnde getal: vergelijk zowel onder als boven het doel' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Zet onder elkaar vanaf de eenheden, tel op en onthoud: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Zet de cijfers onder elkaar en trek af vanaf de eenheden met lenen: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + '; tel er daarna ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Van links naar rechts: ' + a + ' − ' + b + ' = ' + (a - b) + '; tel er daarna ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Welk duizendtal ligt het dichtst bij de uitkomst van "' + a + ' + ' + b + '"?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', ongeveer ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Schat "' + a + ' − ' + b + '". Welk getal ligt het dichtst bij de uitkomst?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', het verschil is ongeveer ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' = (let op: eenheden onder eenheden!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Zet de honderdtallen van het driecijferige getal onder de honderdtallen van het viercijferige getal en tel op: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Handig rekenen: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Reken eerst met 1000 in plaats van 998 en trek daarna de 2 te veel er weer af: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Papa koopt een tablet van ' + p1 + ' euro en een printer van ' + p2 + ' euro. Hoeveel moet hij in totaal betalen?',
        tot + ' euro', [(tot - 100) + ' euro', (tot + 100) + ' euro', Math.abs(p1 - p2) + ' euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Op zaterdag kwamen er ' + sat + ' bezoekers naar de boekenbeurs en op zondag ' + sun + ' bezoekers. Hoeveel meer bezoekers kwamen er op zaterdag dan op zondag?',
        diff + ' kinderen', [(sat + sun) + ' kinderen', (diff + 100) + ' kinderen', (diff - 100) + ' kinderen'],
        sat + ' − ' + sun + ' = ' + diff + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Vul in: □ + ' + a + ' = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Mama heeft 4 000 euro bij zich en wil een bureau van ' + p1 + ' euro en een boekenkast van ' + p2 + ' euro kopen. Schat: heeft ze genoeg geld? Hoeveel houdt ze over of komt ze tekort?',
        'Genoeg, 60 euro over', ['Niet genoeg, 60 euro tekort', 'Genoeg, 160 euro over', 'Niet genoeg, 140 euro tekort'],
        '1 890 + 2 050 = 3 940 euro < 4 000 euro, dus genoeg en ze houdt 4 000 - 3 940 = 60 euro over.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Bereken: ' + th + ' − ' + sub + ' = (Let op: meerdere nullen in het midden bij het lenen!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Leen 1 duizendtal, dat wordt 990 + 10 (9 honderdtallen, 9 tientallen, 10 eenheden) en trek cijfer voor cijfer af: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Vergeten de middelste nullen in 9 te veranderen bij lenen' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Te weinig eenheden: leen 1 bij de duizendtallen; honderdtallen en tientallen worden 9 in plaats van 0: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Lenen over twee nullen in het midden' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Een boomgaard oogst dit jaar ' + a + ' appels. Dat zijn er ' + diff + ' "meer" dan vorig jaar. Hoeveel appels werden er vorig jaar geoogst?',
        b + ' appels', [(a + diff) + ' appels', (b + 100) + ' appels', (b - 100) + ' appels'],
        'Dit jaar is meer dan vorig jaar, dus vorig jaar was minder; gebruik aftrekken: ' + a + ' − ' + diff + ' = ' + b + ' appels (tel niet zomaar op als je "meer" ziet!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: aftrekken bij \'meer\'' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Bereken: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Reken eerst tussen haakjes: ' + b + ' + ' + c + ' = ' + (b + c) + ', en reken daarna ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Minteken voor haakjes fout uitgewerkt (teken niet omgekeerd)' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Vul in: ' + a + ' − □ = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Aftrekker = aftrektal - verschil: ' + a + ' − ' + b + ' = ' + x + ' (gebruik hier niet per ongeluk optellen!).',
        { mode: 'fill', trap: 'Onbekende aftrekker foutief opgeteld' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Een speelgoedauto kost 1 820 euro en een modelboot kost 2 140 euro. Als je snel zeker wilt weten dat 4 000 euro "zeker genoeg" is, hoe moet je beide prijzen dan schatten?',
        'Allebei naar boven afronden (1 900 + 2 200 = 4 100, of precies optellen op tientallen: 1 820 + 2 140 = 3 960)',
        ['Allebei naar beneden afronden op 1 000 + 2 000 = 3 000 om zeker te weten dat het genoeg is', 'Gewoon een willekeurig getal schatten', 'Alleen de duizendtallen bij elkaar optellen'],
        'Als je wilt controleren of je "zeker genoeg geld" hebt en naar beneden afrondt, onderschat je de totaalprijs en kom je misschien geld tekort; rond dus naar boven af (of reken het precies uit)!',
        { mode: 'mc', trap: 'Richting van schatten bij budget (naar beneden afronden geeft fouten)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Verhaalsom met somregel) In een elektronicawinkel krijg je bij besteding vanaf 2 500 euro ' + disc + ' euro korting. Meneer De Vries koopt een stofzuiger van ' + p1 + ' euro en een ventilator van ' + p2 + ' euro. Hij betaalt met 4 000 euro. Hoeveel wisselgeld krijgt hij terug? (Schrijf één som met haakjes)',
        change + ' euro', [net + ' euro', (paid - p1 - p2) + ' euro', (change - disc) + ' euro'],
        'Som: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Korting bij minimumbedrag en wisselgeld met haakjes' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Verhaalsom met somregel) Tijdens een sponsorloop haalt school A ' + a + ' euro op. School B haalt ' + d1 + ' euro minder op dan school A, en school C haalt ' + d2 + ' euro meer op dan school B. Hoeveel euro halen de drie scholen samen op?',
        tot + ' euro', [(a + b) + ' euro', (a + (a - d1) + (a + d2)) + ' euro', (tot - d1) + ' euro'],
        'School B = ' + a + ' − ' + d1 + ' = ' + b + ' euro; School C = ' + b + ' + ' + d2 + ' = ' + c + ' euro; Drie scholen samen = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' euro (let op: school C haalt meer op dan "School B", niet dan School A!).',
        { mode: 'word', trap: 'Let goed op waarmee wordt vergeleken bij meerstapsvergelijkingen' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Splitsen en onder elkaar vermenigvuldigen: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Vermenigvuldig cijfer voor cijfer vanaf de eenheden en tel het onthouden getal erbij op: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Bereken: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Reken eerst uit: ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', zet er daarna 2 nullen achter en je krijgt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + k + ' = (Let op: de tientallen zijn 0, vergeet niet het onthouden getal van de eenheden op te tellen!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Eenheden: ' + u + ' × ' + k + ' = ' + (u * k) + ' (onthoud ' + Math.floor(u * k / 10) + '), tientallen 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', honderdtallen ' + h + ' × ' + k + ' = ' + (h * k) + ', dus ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Reken eerst uit: ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', zet een 0 aan het eind en je krijgt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Bereken: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Elk getal × 0 = 0 en elk getal × 1 = het getal zelf, dus 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Reken eerst uit: ' + a + ' × ' + b + ' = ' + (a * b) + ', daarna × ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Schat "' + a + ' × ' + k + '". Welk getal ligt het dichtst bij de uitkomst?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', de schatting is ongeveer ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'De sportclub koopt ' + q + ' stuks ' + item + ', per stuk ' + p + ' dollar. Hoeveel dollar moet je samen betalen?',
        tot + ' euro', [(tot + p) + ' euro', (tot - 10) + ' euro', (p + q) + ' euro'],
        p + ' × ' + q + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Als je elke dag ' + pages + ' bladzijden uit een verhalenboek leest, hoeveel bladzijden lees je dan in een week (7 dagen)?',
        tot + ' bladzijden', [(pages * 5) + ' bladzijden', (tot + pages) + ' bladzijden', (pages + 7) + ' bladzijden'],
        pages + ' × 7 = ' + tot + ' bladzijden.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Bereken "' + a + ' × ' + k + '" door te splitsen. In welke twee sommen kun je dit opsplitsen en optellen?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Splits ' + a + ' wordt gesplitst in ' + tens + ' + ' + ones + ', vermenigvuldig elk deel met ' + k + ' en tel ze daarna op.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'In een kleine doos zitten ' + a + ' bouwblokjes. In een grote doos zitten ' + k + ' keer zoveel blokjes als in de kleine doos. Hoeveel bouwblokjes zitten er in de grote doos?',
        b + ' stippen', [(a + k) + ' stippen', (b + a) + ' stippen', (b - a) + ' stippen'],
        a + ' × ' + k + ' = ' + b + ' stippen.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 keer', '1 000'], [125, 8, '3 keer', '1 000'], [150, 6, '2 munten', '900'], [450, 2, '2 munten', '900']]);
      return H.mkQ(2, 'Hoeveel "nullen" heeft het product van "' + pack[0] + ' × ' + pack[1] + '" aan het eind?',
        pack[2], ['1 munt', pack[2] === '3 keer' ? '2 munten' : '3 keer', '4 getallen'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', met aan het eind ' + pack[2] + ' nullen (kijk niet alleen naar de ene 0 die al in de factor stond!).',
        { mode: 'mc', trap: 'Extra nul aan het eind door vermenigvuldiging van eindcijfers' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Vergelijk "0 × 999" en "0 + 999". Welke uitkomst is groter en hoeveel groter?',
        '0 + 999 is groter, 999 groter', ['Allebei gelijk', '0 × 999 is groter, 999 groter', '0 + 999 is groter, 1 groter'],
        '0 × 999 = 0, maar 0 + 999 = 999; het verschil is 999!', { mode: 'mc', trap: 'Vermenigvuldigen en optellen met 0 verwarren' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' en ' + friends + ' vrienden kopen samen buffetbonnen voor ' + price + ' euro per persoon. Hoeveel moeten ze in totaal betalen?',
        tot + ' euro', [(friends * price) + ' euro', (tot + price) + ' euro', (price * 2) + ' euro'],
        'Totaal aantal personen = ' + name + ' (1 persoon) + ' + friends + ' vrienden = ' + people + ' personen; totaal te betalen: ' + price + ' × ' + people + ' = ' + tot + ' dollar!',
        { mode: 'fill', trap: 'Hoofdpersoon en N vrienden (hoofdpersoon niet vergeten mee te tellen)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'In een mand zitten ' + a + ' appels. Er zijn ' + k + ' keer zoveel sinaasappels als appels. Hoeveel appels en sinaasappels zitten er samen in de mand?',
        tot + ' appels', [(a * k) + ' appels', (a * (k - 1)) + ' appels', (a + k) + ' appels'],
        'Sinaasappels = ' + a + ' × ' + k + ' = ' + (a * k) + ' stuks; samen = ' + a + ' + ' + (a * k) + ' = ' + tot + ' stuks (geef niet alleen het aantal sinaasappels als antwoord!).',
        { mode: 'fill', trap: 'Vergeten het oorspronkelijke aantal op te tellen bij een veelvoud-som' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Welk cijfer moet je minstens invullen op de plaats van □ zodat het product van "□35 × 3" een viercijferig getal is?',
        '4', ['3', '5', '2'],
        'Als je 3 invult: 335 × 3 = 1 005 (viercijferig! Let op: 335 × 3 = 1 005 is al viercijferig!). Reken goed na!',
        { mode: 'fill', trap: 'Onthouden bij de honderdtallen komt net boven de duizend uit' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Een standaardzwembad is 50 meter lang. Sem zwemt ' + roundTrips + ' keer "heen en terug" in het zwembad. Hoeveel meter heeft hij in totaal gezwommen?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 keer heen en terug = 50 × 2 = 100 meter; ' + roundTrips + ' keer heen en terug = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Vergeten te vermenigvuldigen met 2 bij heen en terug' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Verhaalsom met somregel) Papa neemt 500 euro mee en koopt ' + q + ' stuks ' + item + ', per stuk ' + p + ' euro. Hoeveel wisselgeld krijgt hij terug?',
        change + ' euro', [(p * q) + ' euro', (paid - p) + ' euro', (change + 10) + ' euro'],
        'Berekening: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Vermenigvuldigen gecombineerd met wisselgeld' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Denkvraag) Maak met de cijferkaarten "2, 5, 7, 9" elk één keer een keersom "driecijferig getal × eencijferig getal" met het grootst mogelijke product. Wat is dit grootste product?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Zet het grootste cijfer 9 als het eencijferige getal en zet de rest van groot naar klein: 752 × 9 = 6 768. Vergelijk met 952 × 7 = 6 664, dus 752 × 9 = 6 768 is het grootst!',
        { mode: 'mc', trap: 'Zet het grootste cijfer als factor van 1 cijfer voor het grootste product' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Welk cijfer moet je minstens in het vakje □ invullen zodat het product van de som \'□25 × 3\' een 【getal van vier cijfers】 is?',
      '4', ['3', '5', '2'],
      'Als je 3 invult: 325 × 3 = 975 (nog steeds 3 cijfers); als je 4 invult: 425 × 3 = 1 275 (4 cijfers), dus vul minstens 4 in!',
      { mode: 'fill', trap: 'Grenswaarde testen van 3 naar 4 cijfers' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Controle: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Deel cijfer voor cijfer vanaf de honderdtallen: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Het honderdtal is te klein om te delen, dus neem de eerste twee cijfers en deel door ' + d + ', schrijf het quotiënt bij de tientallen: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' = (geef het quotiënt en de rest)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', rest = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Reken eerst uit: ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', de eenheid 0 gedeeld door ' + d + ' geeft quotiënt 0, uitkomst ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Bereken: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Geen oplossing'],
        'Verdeel 0 eerlijk in ' + d + ' gelijke delen; elk deel is 0 (let op: 0 mag geen deler zijn, maar wel het deeltal).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Bepaal zonder cijferend te delen uit hoeveel cijfers het quotiënt van \'' + n + ' ÷ ' + d + '\' bestaat.',
        '2 cijfers', ['3 cijfers', '1 cijfer', '4 cijfers'],
        'Het honderdtal van het deeltal ' + Math.floor(n / 100) + ' is kleiner dan de deler ' + d + ', dus het quotiënt bestaat uit 2 cijfers.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Een getal gedeeld door ' + d + ', het quotiënt is ' + q + ', en de rest is ' + r + '. Wat is dat getal?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Deeltal = deler × quotiënt + rest = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'Wat is het [GROOTST] mogelijke deeltal □ in \'□ ÷ ' + d + ' = 48 rest ★\', wat is de grootst mogelijke rest ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'De rest moet kleiner zijn dan de deler, dus de grootste rest = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Splits ' + tot + ' potloden worden eerlijk verdeeld over ' + boxes + ' klassen. Hoeveel potloden krijgt elke klas?',
        each + ' pennen', [(each + 10) + ' pennen', (each - 1) + ' pennen', (tot - boxes) + ' pennen'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' stuks.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Voor ' + n + ' dezelfde ' + item + ' kosten samen ' + tot + ' euro. Hoeveel euro kost één ' + item + '?',
        p + ' euro', [(p + 2) + ' euro', (p - 2) + ' euro', (tot + n) + ' euro'],
        tot + ' ÷ ' + n + ' = ' + p + ' euro.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In één week (7 dagen) heb ik in totaal ' + tot + ' bladzijden gelezen. Hoeveel bladzijden lees ik gemiddeld per dag?',
        perDay + ' bladzijden', [(perDay + 2) + ' bladzijden', (perDay - 2) + ' bladzijden', (tot - 7) + ' bladzijden'],
        tot + ' ÷ 7 = ' + perDay + ' bladzijden.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Bereken: ' + n + ' ÷ ' + d + ' = (Veelgemaakte valkuil: let op dat je een 0 invult als het tiental te klein is om te delen!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Het honderdtal geeft ' + h + ' , daarna is het cijfer van de tientallen kleiner dan ' + d + ' (kleiner dan 1 keer), dus moet je bij de tientallen een \'0\' invullen en de eenheden erbij halen om te delen: ' + q + ' (vergeet de 0 niet, schrijf niet ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Een 0 vergeten in het midden van het quotiënt' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Bereken: ' + n + ' ÷ ' + d + ' = (Schrijf het quotiënt en de rest op, let goed op de eenheden van het quotiënt!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'De rest bij de eenheden ' + r + ' is te klein om te delen, dus bij de eenheden van het quotiënt moet een \'0\' staan; dat geeft ' + q + ' … ' + r + ' (schrijf dus niet ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Een 0 vergeten aan het eind van het quotiënt' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Voor het schoolfeest komen er ' + people + ' ouders. Aan elke lange tafel kunnen maximaal ' + cap + ' mensen zitten. Hoeveel lange tafels zijn er minstens nodig?',
        (full + 1) + ' stickers', [full + ' stickers', (full + 2) + ' stickers', r + ' stickers'],
        people + ' ÷ ' + cap + ' = ' + full + ' (stickers) … ' + r + ' (kinderen); voor de overige ' + r + ' personen is er nog 1 extra tafel nodig (naar boven afronden), dus in totaal ' + (full + 1) + ' stuks.',
        { mode: 'fill', trap: 'Omgaan met rest: naar boven afronden (minstens nodig)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Van elke ' + need + ' cm lint is nodig voor 1 strik. Er is een lint van ' + tot + ' cm lang. Hoeveel hele strikken kun je er maximaal mee maken?',
        q + ' appels', [(q + 1) + ' appels', r + ' appels', (q - 1) + ' appels'],
        tot + ' ÷ ' + need + ' = ' + q + ' (strikken) rest ' + r + ' (cm); er blijft ' + r + ' cm over, wat niet genoeg is voor 1 strik (naar beneden afronden), dus maximaal ' + q + ' appels.',
        { mode: 'fill', trap: 'Omgaan met rest: naar beneden afronden (maximaal te maken)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Om het quotiënt van de som \'□45 ÷ ' + d + '\' een 【getal van drie cijfers】 te laten zijn, welk cijfer moet je dan minstens invullen in vakje □?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Voor een quotiënt van 3 cijfers moet het honderdtal groter dan of gelijk aan de deler ' + d + ' zijn, dus vul minstens in: ' + d + '。',
        { mode: 'fill', trap: 'Als het honderdtal gelijk is aan de deler, is het quotiënt al 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Op een boerderij zijn er ' + a + ' kippen. Het aantal kippen is ' + k + ' keer zo groot als het aantal eenden. Hoeveel eenden zijn er op de boerderij?',
        b + ' eieren', [(a * k) + ' eieren', (a - k) + ' eieren', (b + k) + ' eieren'],
        'Er zijn meer kippen dan eenden, dus om het aantal eenden te vinden moet je delen: ' + a + ' ÷ ' + k + ' = ' + b + ' eenden (vermenigvuldig niet meteen als je \'keer\' ziet!).',
        { mode: 'fill', trap: 'Omgekeerd veelvoud foutief vermenigvuldigd' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Verhaalsom met één som) Een bakkerij bakt ' + tot + ' eiertaartjes en verpakt ze per ' + box + ' in een doos. (1) Hoeveel volle dozen kunnen er maximaal gemaakt worden? (2) Hoeveel eiertaartjes moeten er nog bijgebakken worden om nog een doos helemaal te vullen? (Beantwoord vraag (2))',
        need + ' appels', [r + ' appels', (full + 1) + ' appels', (box + r) + ' appels'],
        tot + ' ÷ ' + box + ' = ' + full + ' (dozen) rest ' + r + ' (stuks); er blijven ' + r + ' stuks over, dus er ontbreken er nog ' + box + ' − ' + r + ' = ' + need + ' om nog één extra doos te vullen.',
        { mode: 'word', trap: 'Rest aanvullen (deler min rest)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Verhaalsom met één som) ' + p[0] + ' typt in ' + t1 + ' minuten ' + w1 + ' woorden, en ' + p[1] + ' typt in ' + t2 + ' minuten ' + w2 + ' woorden. Wie typt er sneller? Hoeveel woorden typt die persoon gemiddeld meer per minuut?',
        p[1] + ' is sneller en typt 6 woorden per minuut meer', [p[0] + ' is sneller en typt 6 woorden per minuut meer', p[1] + ' is sneller en typt ' + (w2 - w1) + ' woorden per minuut meer', 'Beiden zijn even snel'],
        p[0] + ' typt per minuut ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' woorden; ' + p[1] + ' typt per minuut ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' woorden; ' + p[1] + ' typt meer per minuut: ' + r2 + ' − ' + r1 + ' = 6 woorden.',
        { mode: 'word', trap: 'Om snelheid te vergelijken, deel eerst door de tijd om het aantal per minuut te vinden' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Eerst vermenigvuldigen, dan optellen: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Reken eerst de vermenigvuldiging uit: ' + b + ' × ' + c + ' = ' + (b * c) + ', en reken daarna ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Eerst delen, dan optellen: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Eerst delen, dan aftrekken: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Bereken: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Reken eerst uit wat tussen haakjes staat: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Bereken: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Reken eerst tussen de haakjes: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Bereken: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Reken eerst tussen de haakjes: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Bereken: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Reken eerst tussen de haakjes: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Eerst vermenigvuldigen, dan optellen: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Reken eerst beide vermenigvuldigingen uit: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Welk deel moet je als eerste uitrekenen bij de som \'80 - (12 + 8) × 3\'?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Rekenregels: eerst tussen haakjes, dan vermenigvuldigen en delen, dan optellen en aftrekken. De eerste stap is dus 12 + 8 tussen de haakjes.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Je hebt 150 euro en koopt ' + q + ' dozen koekjes van ' + p + ' euro per doos. Hoeveel euro houd je over?',
        ans + ' euro', [(p * q) + ' euro', ((paid - p) * q) + ' euro', (ans + p) + ' euro'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Bereken: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Let op: ook binnen de haakjes gaat vermenigvuldigen voor optellen!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Binnen de haakjes eerst vermenigvuldigen, dan optellen: ' + a + ' + ' + (b * c) + ' = ' + inner + '; reken daarna uit: ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Vergeten om binnen de haakjes eerst te vermenigvuldigen/delen vóór optellen/aftrekken' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Bereken: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Let op: vermenigvuldigen en delen zijn gelijkwaardig, werk van links naar rechts!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', daarna × ' + c + ' geeft ' + ans + ' (vermenigvuldig niet eerst met ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Bij vermenigvuldigen en delen van links naar rechts ten onrechte eerst rechts vermenigvuldigd' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Zet \'① ' + a + ' + ' + b + ' = ' + (a + b) + '\' en \'② ' + (a + b) + ' ÷ ' + c + '\' samen in één samengestelde som. Welke optie is juist?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Om eerst op te tellen en daarna te delen, moeten er haakjes om de optelling staan: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Haakjes vergeten bij het samenvoegen tot één som' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Vergelijk \'' + a + ' + ' + b + ' × ' + c + '\' en \'(' + a + ' + ' + b + ') × ' + c + '\', hoeveel verschillen de uitkomsten van elkaar?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Zonder haakjes = ' + (a + b * c) + '; met haakjes = ' + target + '; het verschil is ' + (target - (a + b * c)) + ' (je ziet dus dat je haakjes nooit mag vergeten!).',
        { mode: 'fill', trap: 'Verschil in uitkomst met en zonder haakjes' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Bij welke van de volgende sommen verandert de uitkomst \'niet\' als je de haakjes weghaalt?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Bij \'8 × 6 + 25\' gaat vermenigvuldigen sowieso voor optellen, dus de haakjes om (8 × 6) zijn overbodig en het antwoord blijft hetzelfde! Bij de andere drie sommen verandert de rekenvolgorde wel.',
        { mode: 'mc', trap: 'Nodige haakjes en overbodige haakjes herkennen' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Een los pakje zakdoekjes kost ' + pSingle + ' euro; een voordeelpak van 4 pakjes kost samen ' + packP + ' euro. Hoeveel euro is één pakje in het voordeelpak gemiddeld goedkoper dan los?',
        savePerOne + ' euro', ['12 euro', (packP / packN) + ' euro', (savePerOne + 2) + ' euro'],
        'Bewerking: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' euro (antwoord niet dat het in totaal 12 euro goedkoper is!).',
        { mode: 'fill', trap: 'Vraagt hoeveel één stuk gemiddeld goedkoper is, niet het totale verschil' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Verhaalsom met één som, gebruik verplicht haakjes) ' + name + ' heeft ' + a + ' aardbeiensnoepjes en ' + b + ' citroensnoepjes. Ze mengt alle snoepjes en verdeelt ze eerlijk over ' + kids + ' klasgenoten. Hoeveel snoepjes krijgt elke klasgenoot?',
        each + ' stippen', [Math.round(a + b / kids) + ' stippen', (a + b) + ' stippen', (each + 2) + ' stippen'],
        'Som: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' stippen.',
        { mode: 'word', trap: 'Haakjes zijn verplicht in de som (foute som = 0 punten voor de hele vraag)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Verhaalsom met één som) Een museumkaartje kost ' + pAdult + ' euro voor een volwassene en ' + pKid + ' euro voor een kind. Meneer en mevrouw De Vries gaan met hun 3 kinderen naar binnen en betalen met 300 euro. Hoeveel euro krijgen ze terug?',
        change + ' euro', [tot + ' euro', (paid - pAdult - pKid * 3) + ' euro', (change + pAdult) + ' euro'],
        'Er zijn 2 volwassenen (meneer en mevrouw De Vries!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Verborgen aantal personen (meneer en mevrouw = 2 volwassenen)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'De cirkel hiernaast is eerlijk verdeeld. Welke breuk van de hele cirkel is ingekleurd?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'De cirkel is verdeeld in ' + d + ' gelijke delen (noemer), en ' + n + ' delen zijn ingekleurd (teller), dat is ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'drie zevende', 'zeven derde', 'drie van zeven', 'zeven van drie'], ['5/8', 'vijf achtste', 'acht vijfde', 'vijf van acht', 'vijf achtste'], ['4/9', 'vier negende', 'negen vierde', 'vier negen', 'negen van de vier']]);
      return H.mkQ(1, 'Wat is de juiste uitspraak van de breuk \'' + pack[0] + '\'?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Bij het lezen van een breuk noem je eerst de teller en daarna de noemer: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Wat zijn de teller en de noemer in de breuk \'' + n + '/' + d + '\'?',
        'De teller is ' + n + ', de noemer is ' + d,
        ['De teller is ' + d + ', de noemer is ' + n, 'De teller is ' + (d - n) + ', de noemer is ' + d, 'De teller is 1, de noemer is ' + d],
        'Boven de breukstreep staat de teller (' + n + '), onder de breukstreep staat de noemer (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Vergelijk \'' + a + '/' + d + '\' en \'' + b + '/' + d + '\', welke breuk is groter?',
        b + '/' + d, [a + '/' + d, 'Allebei gelijk', 'Niet te vergelijken'],
        'Als de noemers gelijk zijn, is de breuk met de grootste teller het grootst: ' + b + ' ＞ ' + a + ', dus ' + b + '/' + d + ' is groter.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Vergelijk \'' + n + '/' + d1 + '\' en \'' + n + '/' + d2 + '\', welke breuk is groter?',
        n + '/' + d1, [n + '/' + d2, 'Allebei gelijk', 'Niet te vergelijken'],
        'Als je dezelfde taart in minder stukken snijdt, is elk stuk groter! Bij gelijke tellers is de breuk met de kleinste noemer het grootst, dus ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'In een doos chocolaatjes zitten in totaal ' + tot + ' stuks. Hoeveel stuks is \'1/' + d + '\' daarvan?',
        each + ' stippen', [d + ' stippen', (tot - d) + ' stippen', (each * 2) + ' stippen'],
        'Splits ' + tot + ' stuks eerlijk verdeeld in ' + d + ' gelijke delen geeft per deel ' + tot + ' ÷ ' + d + ' = ' + each + ' stippen.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'In de fruitmand liggen ' + tot + ' sinaasappels. Hoeveel sinaasappels is \'' + n + '/' + d + '\' daarvan?',
        ans + ' appels', [each + ' appels', (tot - ans) + ' appels', (n * d) + ' appels'],
        'Bereken eerst 1 deel: ' + tot + ' ÷ ' + d + ' = ' + each + ' stuks; neem ' + n + ' delen: ' + each + ' × ' + n + ' = ' + ans + ' appels.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '\' bevat in totaal hoeveel keer \'1/' + d + '"?',
        n + ' appels', [d + ' appels', (d - n) + ' appels', '1 munt'],
        'De teller is ' + n + ', dat is opgebouwd uit ' + n + ' keer 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Welke van de volgende breuken is precies gelijk aan \'1\'?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Verdeel het geheel in ' + d + ' delen en neem alle ' + d + ' delen, dus ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Zet \'5/' + d + ', 2/' + d + ', 8/' + d + '\' in volgorde van [klein naar groot] (alleen punten als alles goed is):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Bij gelijke noemers vergelijk je de tellers: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Een week heeft 7 dagen. Welke breuk van een week zijn ' + days + ' dagen?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Het geheel is 7 dagen; neem je ' + days + ' dagen, dan is het aantal zevenden ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'In een dozijn (12 stuks) eieren zitten ' + k + ' bruine eieren. Welk deel van het dozijn eieren zijn de bruine eieren?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Een dozijn heeft 12 stuks, dus het deel is ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Daan breekt een grote koek zomaar in een groot en een klein stuk en eet het kleine stuk op. Mag hij zeggen dat hij precies \'1/2\' van de koek heeft gegeten?',
        'Nee, want de koek is niet \'eerlijk verdeeld\' in 2 even grote stukken',
        ['Ja, want als je hem in 2 stukken breekt en 1 stuk neemt is dat 1/2', 'Ja, zolang het maar 2 stukken zijn', 'Nee, hij heeft 2/1 gegeten'],
        'De regel voor breuken is \'eerlijk verdelen\' (elk deel moet precies even groot zijn)! Twee ongelijke stukken mag je geen 1/2 noemen.',
        { mode: 'mc', trap: 'Vergeten dat delen even groot moeten zijn' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Schrijf \'' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4\' in volgorde van [groot naar klein] (alleen punten als alles goed is):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Bij gelijke tellers is de breuk met de kleinste noemer het grootst: 4 < 5 < 7 < 9, dus ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Bij gelijke tellers denken dat een grotere noemer een grotere breuk geeft' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Bekijk de afbeelding. Welk deel van de hele figuur is [wit (niet gekleurd)]? (Let op: de vraag gaat over het witte deel!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'De figuur is eerlijk verdeeld in ' + d + ' delen, waarvan er ' + blank + ' wit zijn, dus het deel is ' + blank + '/' + d + ' (antwoord niet per ongeluk het gekleurde deel ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Vraag naar het witte (niet-gekleurde) deel in plaats van het gekleurde' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' drinkt 1/2 van een fles van 500 mL sap, en ' + p[1] + ' drinkt 1/2 van een fles van 1 L sap. Wie heeft meer sap gedronken?',
        p[1] + ' heeft meer gedronken', ['Beiden hebben evenveel gedronken', p[0] + ' heeft meer gedronken', 'Niet te vergelijken'],
        'De hele flessen zijn niet even groot, dus 1/2 ervan is ook niet gelijk! ' + p[0] + ' dronk 250 mL, ' + p[1] + ' dronk 500 mL, dus ' + p[1] + ' had meer!',
        { mode: 'mc', trap: '1/2 van verschillende gehelen aan elkaar gelijkstellen' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Er zijn twee even grote taarten. ' + p[0] + ' eet 1/4 taart en ' + p[1] + ' eet 1/6 taart. Wie houdt het meeste taart [over]?',
        p[1] + ' houdt het meeste over', [p[0] + ' houdt het meeste over', 'Beiden houden evenveel over', 'Niet te vergelijken'],
        p[0] + ' eet 1/4 > ' + p[1] + ' eet 1/6. Wie minder eet, houdt meer over, dus ' + p[1] + ' houdt meer over!',
        { mode: 'mc', trap: 'Wie minder eet, houdt meer over' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Als \'1/6 < 1/□ < 1/3\', welke twee hele getallen kun je op de plek van □ invullen? (Alleen punten als beide goed zijn)',
        '4 en 5', ['2 en 3', '7 en 8', '3 en 6'],
        'Als de tellers allebei 1 zijn, moet de noemer tussen 3 en 6 liggen (hoe groter de noemer, hoe kleiner de breuk), dus alleen 4 en 5 kunnen.',
        { mode: 'mc', trap: 'Bij gelijke tellers draait de volgorde van de noemers om' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Verhaaltjessom met berekening) In een kist zitten in totaal ' + tot + ' peren. Mama geeft ' + eatenN + '/' + d + ' daarvan aan de buren. Hoeveel peren [blijven er over] in de kist?',
        left + ' appels', [eaten + ' appels', (tot / d) + ' appels', (left - eatenN) + ' appels'],
        'Weggegeven = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' peren; over = ' + tot + ' − ' + eaten + ' = ' + left + ' peren (antwoord niet per ongeluk het aantal weggegeven peren: ' + eaten + ' !).',
        { mode: 'word', trap: 'Gevraagd wordt hoeveel er overblijft, niet hoeveel er weg is' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Verhaaltjessom met berekening) In een doos zitten 24 snoepjes. ' + p[0] + ' neemt 1/3 van de doos en ' + p[1] + ' neemt 1/4 van de doos. Hoeveel snoepjes blijven er uiteindelijk over in de doos?',
        rem + ' stippen', [(a + b) + ' stippen', a + ' stippen', (rem + 2) + ' stippen'],
        p[0] + ' neemt 24 ÷ 3 = 8 snoepjes, ' + p[1] + ' neemt 24 ÷ 4 = 6 snoepjes; er blijft over: 24 - 8 - 6 = ' + rem + ' stippen.',
        { mode: 'word', trap: 'Twee breuken met verschillende noemers van een aantal aftrekken' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Bij het optellen van breuken met gelijke noemers blijft de noemer gelijk en tel je de tellers op: ' + a + ' + ' + b + ' = ' + (a + b) + ', dus ' + (a + b) + '/' + d + ' (tel de noemers nooit bij elkaar op!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'De noemer blijft gelijk, trek de tellers van elkaar af: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (als heel getal)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Bereken: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Schrijf 1 eerst als ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Vul in: ' + a + '/' + d + ' + □/' + d + ' = 1, welk getal moet er op de plek van □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', dus □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'De noemer blijft gelijk, tel de tellers op: 1 + 2 + 4 = 7, dat geeft ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Bereken: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Zet 1 om naar ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Reken de tellers van links naar rechts uit: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', dus ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Een pizza wordt eerlijk verdeeld in ' + d + ' stukken. ' + p[0] + ' eet ' + a + '/' + d + ' pizza en ' + p[1] + ' eet ' + b + '/' + d + ' pizza. Hoeveel pizza hebben ze samen gegeten?',
        (a + b) + '/' + d + ' appels', [(a + b) + '/' + (2 * d) + ' appels', (d - a - b) + '/' + d + ' appels', Math.abs(a - b) + '/' + d + ' appels'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' appels.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Een touw is ' + a + '/' + d + ' meter lang. Je knipt er ' + b + '/' + d + ' m, hoeveel meter blijft er over?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Welke van de volgende sommen heeft precies \'1\' als uitkomst?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; bij de andere drie is de som van de tellers niet gelijk aan de noemer.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Lucas maakt de som \'' + a + '/' + d + ' + ' + b + '/' + d + '\' en schrijft als antwoord \'' + (a + b) + '/' + (2 * d) + '\'. Wat doet hij fout? En wat is het juiste antwoord?',
        'Bij optellen met gelijke noemers mag je de noemers niet optellen; het juiste antwoord is ' + (a + b) + '/' + d,
        ['Hij heeft het goed uitgerekend, het antwoord is inderdaad ' + (a + b) + '/' + (2 * d), 'De tellers moeten niet worden opgeteld; het juiste antwoord is ' + a + '/' + (2 * d), 'Het juiste antwoord is 1'],
        'Gelijknamige breuken optellen betekent: \'het aantal delen (noemer) blijft gelijk, je telt alleen de genomen delen (tellers) op\', dus het is ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Bij gelijknamige breuken per ongeluk de noemers optellen' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Er is een taart. ' + p[0] + ' eet ' + a + '/' + d + ' pizza en ' + p[1] + ' eet ' + b + '/' + d + ' taart. Welk deel van deze taart [blijft er over]?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Samen eten ze ' + (a + b) + '/' + d + ', dus er blijft over: 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (antwoord niet per ongeluk hoeveel ze samen hebben gegeten!).',
        { mode: 'fill', trap: 'Gevraagd wordt welk deel er overblijft nadat er is gegeten' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Bereken: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Als je twee gelijke getallen van elkaar aftrekt, krijg je altijd 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Bij het aftrekken van gelijke breuken per ongeluk 1 of 0/0 opschrijven' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Bereken: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Bereken eerst wat tussen haakjes staat: ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', en trek dat af van 1 (' + d + '/' + d + ') om te krijgen: ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Minteken voor haakjes fout uitgewerkt (teken niet omgekeerd)' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Vul in: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Trek de tellers af: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Onbekend getal vinden bij het aftrekken van breuken' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'De rode papierstrook is ' + a + '/' + d + ' m, en is ' + diff + '/' + d + ' m \'langer\' dan de gele strook. Hoe lang is de gele strook?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'De rode strook is langer, dus de gele strook is korter. Trek af: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Omgekeerde vergelijking: \'langer\' zien maar toch aftrekken' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Berekeningssom) Van de klas gaat ' + w + '/' + d + ' lopend naar school en ' + bus + '/' + d + ' met de bus naar school; de rest gaat met de metro. Welk deel van de klas gaat met de metro? (Schrijf de berekening met haakjes)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Berekening: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Zie de hele klas als geheel 1 en trek met haakjes af' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Berekeningssom) In een drinkfles zat eerst ' + start + '/' + d + ' liter water, tijdens de gymles werd er ' + drink + '/' + d + ' liter gedronken, en in de pauze werd er weer ' + add + '/' + d + ' liter bijgevuld. Hoeveel liter water zit er nu in de fles? Hoeveel liter ontbreekt er nog tot 1 liter?',
        'Nu is er ' + ans + '/' + d + ' liter, en er ontbreekt nog ' + (d - ans) + '/' + d + ' liter',
        ['Nu is er ' + (start - drink) + '/' + d + ' liter, en er ontbreekt nog ' + (d - start + drink) + '/' + d + ' liter',
         'Nu is er 1 liter, en er ontbreekt 0 liter',
         'Nu is er ' + (ans - 1) + '/' + d + ' liter, en er ontbreekt nog ' + (d - ans + 1) + '/' + d + ' liter'],
        'Nu = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' liter; tot 1 liter ontbreekt er nog 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' liter.',
        { mode: 'word', trap: 'Tweevoudige vraag: breuken optellen/aftrekken en aanvullen tot 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Kijk naar de liniaal in de afbeelding. Hoe lang is dit gummetje in millimeter (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Vanaf 0 cm gemeten tot ' + Math.floor(mm / 10) + ' cm en ' + (mm % 10) + ' kleine streepjes verder, dat is ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'gum') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' centimeter (cm) is gelijk aan hoeveel millimeter (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, dus ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm\' is gelijk aan hoeveel mm?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, plus ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm is gelijk aan hoeveel cm en hoeveel mm?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm en ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' kilometer (km) is gelijk aan hoeveel meter (m)?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1000 m, dus ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m\' is gelijk aan hoeveel m?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m is gelijk aan hoeveel km en hoeveel m?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Elke 1000 m is 1 km, dus ' + tot + ' m = ' + km + ' km ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['de dikte van een muntstuk van 1 euro', 'millimeter (mm)', 'centimeter (cm)', 'meter (m)', 'kilometer (km)'],
        ['de lengte van een onderzeese tunnel', 'kilometer (km)', 'centimeter (cm)', 'millimeter (mm)', 'decimeter'],
        ['de dikte van een rekenboek', 'millimeter (mm)', 'meter (m)', 'kilometer (km)', 'liter (L)'],
        ['de totale afstand van een marathon', 'kilometer (km)', 'millimeter (mm)', 'centimeter (cm)', 'gram (g)']
      ]);
      return H.mkQ(1, 'Welke lengte-eenheid is het meest geschikt om \'' + pack[0] + '\' te meten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Gebruik millimeter (mm) voor heel dunne of kleine voorwerpen; gebruik kilometer (km) voor lange afstanden, tunnels en een marathon.', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m is gelijk aan hoeveel millimeter?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1000 mm, dus ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Eén ronde op de atletiekbaan is 400 m. Hoeveel ronden moet je lopen om ' + km + ' km af te leggen?',
        laps + ' ronden', [(laps * 2) + ' ronden', (laps - 1) + ' ronden', (km * 4) + ' ronden'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' ronden.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Een rood lint is ' + a + ' mm lang en een blauw lint is ' + b + ' mm lang. Hoe lang zijn beide linten samen in millimeters?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Hoeveel meter is \'een halve kilometer\'?',
        '500 m', ['50 m', '5000 m', '100 m'],
        '1 km = 1000 m, een halve kilometer = 1000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Kijk naar de afbeelding: de paperclip ligt niet bij het 0 cm-streepje! Hij begint bij 2 cm. Wat is de echte lengte in millimeter (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Trek het beginpunt af van het eindpunt: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (lees niet zomaar het eindpunt af als ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'paperclip'), trap: 'Vergeten het beginpunt af te trekken bij meten vanaf een ander streepje' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m\' is gelijk aan hoeveel meter? (Let op de nul bij de honderdtallen!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m (niet ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Nul vergeten bij de honderdtallen bij omrekenen van km naar m' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Zet \'800 mm, 2 m, 150 cm, 1 km\' van KORT NAAR LANG (alleen punten als alles goed is):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Reken alles om naar cm om te vergelijken: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Let bij het ordenen van gemengde lengte-eenheden niet alleen op de getallen' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Een potlood was eerst ' + cm + ' cm lang. Nadat er ' + mm + ' mm is gebruikt, hoeveel \'millimeter\' blijft er over?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Centimeters en millimeters direct van elkaar afgetrokken zonder om te rekenen' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Vergelijk \'' + km + ' km ' + m + ' m\' en \'' + v2 + ' m\', welke is langer? Hoeveel meter is het verschil?',
        v2 + ' m is langer, met een verschil van ' + (v2 - v1) + ' m',
        ['Ze zijn allebei even lang', km + ' km ' + m + ' m is langer, met een verschil van ' + (v2 - v1) + ' m', v2 + ' m is langer, met een verschil van ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m; vergeleken met ' + v2 + ' m is dat ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m korter!',
        { mode: 'mc', trap: '3 km 80 m ten onrechte opgevat als 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Elk stripboek is ' + mm + ' mm dik. Als je ' + n + ' dezelfde stripboeken op elkaar stapelt, wat is de totale dikte in \'centimeter\'?',
        totCm + ' centimeter', [totMm + ' centimeter', (totMm * 10) + ' centimeter', (totCm + 1) + ' centimeter'],
        'Totale dikte = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (let op: er wordt naar centimeters gevraagd!).',
        { mode: 'fill', trap: 'Vergeten het antwoord in millimeters om te rekenen naar centimeters' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Berekeningssom) Een wandelpad is in totaal ' + targetKm + ' km lang. Daan heeft al ' + walked + ' m gelopen. Hoeveel meter moet hij nog lopen om het eindpunt te bereiken?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; nog te gaan: ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Km omrekenen naar m en daarna aftrekken met lenen' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Berekeningssom) Twee stroken gekleurd papier van elk ' + len + ' mm worden aan elkaar geplakt tot één lange strook. De overlap in het midden is ' + ov + ' mm lang. Hoe lang is de hele strook papier in millimeters na het plakken?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Bewerking: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (trek de overlap maar 1 keer af!).',
        { mode: 'word', trap: 'Bij overlappend plakken moet je de overlaplengte 1 keer aftrekken' });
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
      return H.mkQ(1, 'Schrijf \'n.m. ' + h + ':' + pad2(m) + '\' om naar de 24-uursnotatie (alleen punten als alles goed is):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), '\'s middags ' + ans],
        'Tel 12 op bij het uur van de namiddag (n.m.) en laat \'n.m.\' weg: ' + h + ' + 12 = ' + (h + 12) + ', dus ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Schrijf \'v.m. ' + h + ':' + pad2(m) + '\' om naar de 24-uursnotatie (alleen punten als alles goed is):',
        ans, [pad2(h + 12) + ':' + pad2(m), '\'s ochtends ' + ans, h + ':' + pad2(m) + '0'],
        'Voor 1 tot 11 uur (v.m.) blijft het uur gelijk (zet er een 0 voor als het één cijfer is), laat \'v.m.\' weg en schrijf: ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Kijk naar de digitale 24-uursklok in de afbeelding en schrijf de tijd om naar de 12-uursnotatie (vermeld v.m./n.m., alleen punten als alles goed is):',
        '\'s middags ' + h12 + ':' + pad2(m),
        ['\'s ochtends ' + h12 + ':' + pad2(m), '\'s middags ' + h24 + ':' + pad2(m), '\'s middags ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, trek er 12 af, dat geeft n.m. ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minuten is gelijk aan hoeveel seconden?',
        (min * 60) + ' seconden', [(min * 100) + ' seconden', (min * 10) + ' seconden', (min + 60) + ' seconden'],
        '1 minuut = 60 seconden, dus ' + min + ' × 60 = ' + (min * 60) + ' seconden.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s\' is samen hoeveel seconden?',
        tot + ' seconden', [(min * 100 + sec) + ' seconden', (min + sec) + ' seconden', (tot + 60) + ' seconden'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' seconden.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' seconden is gelijk aan hoeveel minuten en hoeveel seconden?',
        min + ' min ' + sec + ' seconden', [(min - 1) + ' min ' + (sec + 60) + ' seconden', (min + 1) + ' min ' + sec + ' seconden', '1 min ' + (tot - 100) + ' seconden'],
        tot + ' ÷ 60 = ' + min + ' min en ' + sec + ' seconden.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'De secondewijzer op de klok draait met de klok mee van cijfer 12 naar cijfer ' + big + '. Hoeveel seconden zijn er verstreken?',
        (big * 5) + ' seconden', [big + ' seconden', (big * 10) + ' seconden', (big * 60) + ' seconden'],
        '1 groot vakje voor de secondewijzer is 5 seconden, dus ' + big + ' grote vakjes = ' + big + ' × 5 = ' + (big * 5) + ' seconden.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'De film begint om ' + pad2(h1) + ':' + pad2(m1) + ' en eindigt om ' + pad2(h2) + ':' + pad2(m2) + ' . Hoe lang duurt de film?',
        dh + ' uur ' + dm + ' minuten', [(dh + 1) + ' uur ' + dm + ' minuten', dh + ' uur ' + (dm + 15) + ' minuten', (dh - 1) + ' uur ' + dm + ' minuten'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' uur ' + dm + ' minuten.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Het concert begint om ' + pad2(h1) + ':' + pad2(m1) + ' en duurt ' + dh + ' uur ' + dm + ' minuten. Hoe laat is het concert afgelopen? (Geef het antwoord in de 24-uursnotatie)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Uren bij uren en minuten bij minuten optellen: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['een sprint van 100 meter lopen', 'seconden', 'minuten', 'uur', 'dagen'],
        ['één keer in je handen klappen', 'seconden', 'minuten', 'uur', 'weken'],
        ['een rekenles volgen', 'minuten', 'seconden', 'uur', 'dagen']
      ]);
      return H.mkQ(1, 'Welke lengte-eenheid is het meest geschikt om \'' + pack[0] + '\' duurt, welke tijdseenheid past daar het best bij?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Gebruik \'seconden\' voor hele korte acties of een sprint; gebruik \'minuten\' voor een les van ongeveer 35 minuten.', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Welke van de volgende tijden is op dezelfde dag het \'vroegst\'?',
        '08:45', ['13:10', '09:05', '18:00'],
        'Vergelijk bij de 24-uursnotatie direct de getallen: 08:45 is het kleinst, dus het vroegst.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Als de kleine wijzer precies \'2 hele rondjes\' op de klok draait, hoeveel tijd is er dan verstreken?',
        '1 dag (24 uur)', ['12 uur', '2 uur', '60 minuten'],
        '1 rondje van de kleine wijzer is 12 uur, dus 2 rondjes = 24 uur = 1 dag.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Zet \'s nachts "12: ' + pad2(m) + '" om naar de 24-uursklok (alleen punten als alles goed is, let op middernacht!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Middernacht 12 uur is het begin van de dag en schrijven we in de 24-uursklok als \'00\' uur! Daarom is \'s nachts 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' is \'s middags!).',
        { mode: 'mc', trap: 'Middernacht 12 uur omzetten naar 24-uursklok is 00 uur' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Zet \'s middags "12: ' + pad2(m) + '\' om naar de 24-uursnotatie (alleen punten als alles goed is):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '\'s middags 12: ' + pad2(m)],
        'Tussen 12:00 en 12:59 \'s middags blijft het in de 24-uursklok \'12\' zonder er 12 bij op te tellen, dus 12: ' + pad2(m) + ' (er bestaat geen 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Bij 12 uur \'s middags ten onrechte 12 optellen naar 24 uur' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Bekijk de digitale klok hierbij en schrijf deze tijd in de 12-uursnotatie (alleen punten als alles goed is):',
        '\'s nachts 12: ' + pad2(m), ['\'s middags 12: ' + pad2(m), '\'s ochtends 00: ' + pad2(m), '\'s avonds 00: ' + pad2(m)],
        '00:' + pad2(m) + ' is vlak na middernacht en wordt in de 12-uursnotatie geschreven als "\'s nachts 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX omzetten naar 12-uursnotatie wordt \'s nachts 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Een tentoonstelling is geopend van " ' + h1 + ':30 \'s ochtends" tot " ' + h2 + ':30 \'s middags". Hoeveel uur is de tentoonstelling in totaal open?',
        diffH + ' uur', [Math.abs(h1 - h2) + ' uur', (diffH - 1) + ' uur', (diffH + 1) + ' uur'],
        'Zet eerst om naar de 24-uursklok: ' + h1 + ':30 = ' + pad2(h1) + ':30 \'s ochtends, ' + h2 + ':30 = ' + (h2 + 12) + ':30 \'s middags; aftrekken geeft ' + diffH + ' uur (reken nooit met ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Tijdsduur over de middag vergeten eerst naar 24-uursklok om te zetten' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Een rekenwedstrijd begint om 14:45 en eindigt om 16:20. Hoelang duurt de wedstrijd? (Let op: 1 uur = 60 minuten!)',
        '1 uur en 35 minuten', ['2 uur en 25 minuten', '1 uur en 75 minuten', '1 uur en 25 minuten'],
        'Van 20 minuten kun je geen 45 minuten aftrekken. Leen 1 uur (= 60 minuten) bij de uren: 15:80 - 14:45 = 1 uur en 35 minuten (je mag geen 100 lenen!).',
        { mode: 'mc', trap: 'Bij tijd aftrekken ten onrechte met 100tallen lenen in plaats van 60' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Bij de 400 m hardlopen: ' + p[0] + ' heeft er 1 minuut en 15 seconden voor nodig en ' + p[1] + ' heeft er 80 seconden voor nodig. Wie loopt er sneller? Hoeveel seconden sneller?',
        p[0] + ' is sneller, 5 seconden sneller', [p[1] + ' is sneller, 5 seconden sneller', p[0] + ' is sneller, 35 seconden sneller', 'Beiden zijn even snel'],
        '1 minuut en 15 seconden = 60 + 15 = 75 seconden < 80 seconden. Hoe minder tijd, hoe sneller, dus ' + p[0] + ' is 80 - 75 = 5 seconden sneller!',
        { mode: 'mc', trap: 'Minuten omzetten naar seconden en kortere tijd is sneller' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Vraagstuk) Een toneelvoorstelling duurt 1 uur en 45 minuten en is om 20:15 afgelopen. Hoe laat begon het toneelstuk? (Geef je antwoord in de 24-uursnotatie)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 wordt na 1 uur lenen 19:75; min 1 uur en 45 minuten = het begon om 18:30.',
        { mode: 'word', trap: 'Begintijd terugrekenen met lenen bij 60 minuten' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Vraagstuk) Sem gaat \'s avonds om 22:30 naar bed en staat de volgende ochtend om 06:15 op. Hoelang heeft hij in totaal geslapen?',
        '7 uur en 45 minuten', ['8 uur en 15 minuten', '16 uur en 15 minuten', '8 uur en 45 minuten'],
        'Reken in stukjes: van 22:30 tot 24:00 (middernacht) = 1 uur en 30 minuten; plus van 00:00 tot 06:15 = 6 uur en 15 minuten; samen 7 uur en 45 minuten!',
        { mode: 'word', trap: 'Tijdsduur over middernacht in stukjes berekenen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Bekijk de maatbeker hierbij. Hoeveel milliliter (mL) water zit er in de beker?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Het wateroppervlak staat precies bij het streepje van ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' liter (L) is gelijk aan hoeveel milliliter (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 liter = 1 000 milliliter, dus ' + L + ' liter = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' liter en ' + ml + ' milliliter" is gelijk aan hoeveel milliliter?',
        tot + ' milliliter', [(L * 100 + ml) + ' milliliter', (L + ml) + ' milliliter', (tot + 100) + ' milliliter'],
        L + ' liter = ' + (L * 1000) + ' milliliter, plus ' + ml + ' milliliter = ' + tot + ' milliliter.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL is gelijk aan hoeveel liter en hoeveel milliliter?',
        L + ' liter en ' + ml + ' milliliter', [(L * 10) + ' liter en ' + ml + ' milliliter', L + ' liter en ' + (ml / 10) + ' milliliter', (L + 1) + ' liter en ' + ml + ' milliliter'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' liter en ' + ml + ' milliliter.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Een pakje citroenthee (250 eenheid)', 'milliliter (mL)', 'liter (L)', 'gram (g)', 'millimeter (mm)'],
        ['Het water in een aquarium (40 eenheid)', 'liter (L)', 'milliliter (mL)', 'kilogram (kg)', 'meter (m)'],
        ['Een flesje oogdruppels (15 eenheid)', 'milliliter (mL)', 'liter (L)', 'centimeter (cm)', 'kilogram (kg)'],
        ['De inhoud van een badkuip (180 eenheid)', 'liter (L)', 'milliliter (mL)', 'kilometer (km)', 'millimeter (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", welke inhoudsmaat past het beste tussen de haakjes?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Voor kleine pakjes drinken en druppels gebruik je milliliter (mL); voor een aquarium, emmer en badkuip gebruik je liter (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Bekijk de maatbeker van 500 mL hierbij. Hoeveel milliliter vloeistof zit er in de beker?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Het vloeistofoppervlak wijst precies naar ' + val + ' mL op de schaalverdeling.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Hoeveel bekers met een inhoud van ' + cup + ' milliliter kun je precies vullen met 1 liter verse melk?',
        cnt + ' appels', [(cnt * 2) + ' appels', (cnt + 1) + ' appels', '10 getallen'],
        '1 liter = 1 000 milliliter; 1 000 ÷ ' + cup + ' = ' + cnt + ' appels.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'In één blikje frisdrank zit ' + each + ' mL. Als je ' + n + ' blikjes koopt, hoeveel mL frisdrank heb je dan in totaal?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'In een maatbeker zit al ' + a + ' milliliter water. Hoeveel milliliter water moet je er nog bij gieten om precies 1 liter te hebben?',
        need + ' milliliter', [(100 - a > 0 ? 100 - a : need + 100) + ' milliliter', (need - 100) + ' milliliter', (1000 + a) + ' milliliter'],
        '1 liter = 1 000 milliliter; 1 000 - ' + a + ' = ' + need + ' milliliter.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Waterkan A heeft een inhoud van 2 500 milliliter en waterkan B heeft een inhoud van 3 liter. Welke waterkan heeft een grotere inhoud en hoeveel milliliter meer?',
        'Waterkan B is groter, 500 milliliter groter', ['Waterkan A is groter, 500 milliliter groter', 'Beide hebben dezelfde inhoud', 'Waterkan B is groter, 1 500 milliliter groter'],
        '3 liter = 3 000 milliliter > 2 500 milliliter, dus 3 000 - 2 500 = 500 milliliter groter.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'Hoeveel milliliter is \'een halve liter\' vruchtensap?',
        '500 milliliter', ['50 milliliter', '5 milliliter', '250 milliliter'],
        '1 liter = 1 000 milliliter, een halve liter = 1 000 ÷ 2 = 500 milliliter.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Je giet 500 mL water helemaal in een lege waterkan, en de kan is precies vol. Als je al het water uit deze kan in een grote teil giet, is de teil maar voor de helft gevuld. Wat is de \'inhoud\' van deze grote teil?',
        '1 liter (1 000 mL)', ['500 mL', '250 mL', '2 liter'],
        '500 mL vult maar de helft van de grote teil, dus als de grote teil vol is past er 500 × 2 = 1 000 mL = 1 liter in!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Bekijk de maatbeker hierbij (elk groot deel is 200 mL). Het wateroppervlak staat precies midden tussen twee streepjes. Hoeveel mL water zit er in de beker?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Elk groot deel is 200 mL, een half deel is 100 mL, dus het wateroppervlak wijst naar ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Maatbeker op een half deel aflezen (de helft van 200 is 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' liter en ' + ml + ' milliliter" is gelijk aan hoeveel milliliter? (Let op de 0 bij de honderdtallen!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' liter = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (niet ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Bij liter naar milliliter de 0 van de honderdtallen vergeten' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'In een vat mineraalwater zit ' + L + ' liter. Nadat er ' + drink + ' milliliter uit wordt gegoten, hoeveel milliliter blijft er over in het vat?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' liter = ' + (L * 1000) + ' milliliter; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Bij liter min milliliter eerst omrekenen naar duizendtallen en lenen' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Bekijk de maatbeker van 500 mL hierbij (elk groot deel is 100 mL). Er zit nu ' + val + ' mL water in. Hoeveel mL moet je er nog bij gieten om de beker precies tot 500 mL te vullen?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (let op: de hoogste maatstreep van de maatbeker is 500 mL, geen 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Maatbeker van 500 mL ten onrechte als 1 L rekenen' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Mama wil 1 liter soep helemaal verdelen over soepkommen met een inhoud van 300 milliliter. Hoeveel soepkommen heeft ze minstens nodig voor alle soep?',
        '4 getallen', ['3 keer', '5 getallen', '10 getallen'],
        '1 000 ÷ 300 = 3 (kommen) rest 100 (mL); voor de overgebleven 100 mL is nog 1 extra kom nodig (naar boven afronden), dus in totaal 4 kommen!',
        { mode: 'fill', trap: 'Bij verdelen van inhoud de rest naar boven afronden' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Zet \'1 liter en 80 milliliter, 1 800 milliliter, 2 liter, 950 milliliter\' van groot naar klein (alleen punten als alles goed is):',
        '2 liter > 1 800 milliliter > 1 liter en 80 milliliter > 950 milliliter',
        ['2 liter > 1 liter en 80 milliliter > 1 800 milliliter > 950 milliliter', '1 800 milliliter > 950 milliliter > 2 liter > 1 liter en 80 milliliter', '950 milliliter > 1 liter en 80 milliliter > 1 800 milliliter > 2 liter'],
        'Alles omzetten naar milliliter: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 liter en 80 milliliter (1080 mL) is kleiner dan 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Vraagstuk met berekening) Mama mengt 1 liter sinaasappelsap met ' + apple + ' milliliter appelsap tot vruchtenpunch en deelt dit uit aan ' + n + ' kinderen. Elk kind drinkt ' + cup + ' milliliter. Hoeveel milliliter vruchtenpunch blijft er over?',
        rem + ' milliliter', [(cup * n) + ' milliliter', tot + ' milliliter', (rem + 250) + ' milliliter'],
        'Totale hoeveelheid = 1 000 + ' + apple + ' = ' + tot + ' mL; opgedronken: ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; er blijft over: ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' milliliter.',
        { mode: 'word', trap: 'Liter omzetten naar milliliter, dan optellen, vermenigvuldigen en aftrekken' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Denkvraag) Emmer A heeft 2 liter en 400 milliliter water, en emmer B heeft 1 liter en 200 milliliter water. Hoeveel milliliter water moet je van emmer A in emmer B gieten zodat beide emmers evenveel water hebben?',
        move + ' milliliter', ['1 200 milliliter', '1 800 milliliter', '400 milliliter'],
        'A heeft meer dan B: 2 400 - 1 200 = 1 200 mL; giet de helft van het verschil in B zodat ze gelijk zijn: 1 200 ÷ 2 = 600 milliliter (giet nooit 1 200 mL over!).',
        { mode: 'word', trap: 'Eerlijk verdelen door alleen de helft van het verschil te verplaatsen' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Bekijk de weegschaal hierbij (elk groot deel is 1 kg, elk klein deel is 100 g). Hoeveel gram (g) weegt het voorwerp?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'De wijzer staat op ' + Math.floor(g / 1000) + ' kg en ' + ((g % 1000) / 100) + ' kleine streepjes = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kilogram (kg) is gelijk aan hoeveel gram (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kilogram = 1 000 gram, dus ' + kg + ' kilogram = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kilogram en ' + g + ' gram" is gelijk aan hoeveel gram?',
        tot + ' gram', [(kg * 100 + g) + ' gram', (kg + g) + ' gram', (tot + 100) + ' gram'],
        kg + ' kilogram = ' + (kg * 1000) + ' gram, plus ' + g + ' gram = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' gram is gelijk aan hoeveel kilogram en hoeveel gram?',
        kg + ' kilogram en ' + g + ' gram', [(kg * 10) + ' kilogram en ' + g + ' gram', kg + ' kilogram en ' + (g / 10) + ' gram', (kg + 1) + ' kilogram en ' + g + ' gram'],
        tot + ' gram = ' + (kg * 1000) + ' gram + ' + g + ' gram = ' + kg + ' kilogram en ' + g + ' gram.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Het gewicht van een leerling uit groep 5 (ongeveer 30 eenheid)', 'kilogram (kg)', 'gram (g)', 'millimeter (mm)', 'milliliter (mL)'],
        ['Het gewicht van één aardbei (ongeveer 20 eenheid)', 'gram (g)', 'kilogram (kg)', 'liter (L)', 'meter (m)'],
        ['Een familiezak witte rijst (5 eenheid)', 'kilogram (kg)', 'gram (g)', 'centimeter (cm)', 'milliliter (mL)'],
        ['Het gewicht van een potlood (ongeveer 8 eenheden)', 'gram (g)', 'kilogram (kg)', 'liter (L)', 'kilometer (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\': welke gewichtseenheid past het best tussen de haakjes?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Voor lichtere voorwerpen (aardbei, potlood, koekje) gebruik je gram (g); voor zwaardere voorwerpen (lichaamsgewicht, zak rijst, watermeloen) gebruik je kilogram (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kilogram') : (Math.floor(g / 1000) + ' kilogram en ' + (g % 1000) + ' gram');
      return H.mkQ(1, 'Bekijk de weegschaal van 5 kg op de afbeelding (elk streepje staat voor 100 g). Hoeveel weegt deze zak fruit?',
        lbl, [(g / 100) + ' kilogram', (Math.floor(g / 1000) + 1) + ' kilogram', g + ' kilogram'],
        'De wijzer wijst naar ' + lbl + ' (dat is ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Elk pak bloem weegt ' + packG + ' gram. Hoeveel van zulke pakken bloem wegen samen precies 1 kilogram?',
        cnt + ' pakken', [(cnt * 2) + ' pakken', (cnt + 1) + ' pakken', '10 pakken'],
        '1 kilogram = 1000 gram; 1000 ÷ ' + packG + ' = ' + cnt + ' pakken.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Elke appel weegt ' + g + ' gram, ' + n + ' dezelfde appels: hoeveel gram wegen ze samen?',
        tot + ' gram', [(tot + g) + ' gram', (g + n) + ' gram', (tot - g) + ' gram'],
        g + ' × ' + n + ' = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Een pak suiker weegt ' + a + ' gram, een pak zout weegt ' + b + ' gram. Hoeveel kilogram en hoeveel gram wegen beide pakken samen?',
        '1 kilogram ' + (tot - 1000) + ' gram', ['1 kilogram ' + tot + ' gram', '2 kilogram ' + (tot - 1000) + ' gram', (tot - 1000) + ' gram'],
        a + ' + ' + b + ' = ' + tot + ' gram = 1 kilogram ' + (tot - 1000) + ' gram.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Van een pak van 1 kilogram rode bonen wordt ' + sub + ' gram gebruikt om bonensoep te maken. Hoeveel gram blijft er over?',
        rem + ' gram', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' gram', (rem - 100) + ' gram', (1000 + sub) + ' gram'],
        '1 000 − ' + sub + ' = ' + rem + ' gram.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Vergelijk \'1 kilogram ijzer\' en \'1000 gram watten\'. Welke is zwaarder?',
        'Ze zijn even zwaar', ['1 kilogram ijzer is zwaarder', '1000 gram watten is zwaarder', 'Niet te vergelijken'],
        '1 kilogram = 1000 gram. Of het nu ijzer of watten is, het gewicht is precies gelijk!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Hoeveel gram is \'een halve kilogram\' varkensvlees?',
        '500 gram', ['50 gram', '5 gram', '250 gram'],
        '1 kilogram = 1000 gram, een halve kilogram = 500 gram.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kilogram en ' + g + ' gram\' is gelijk aan hoeveel gram? (Let op de 0 bij de honderdtallen!)',
        tot + ' gram', [(kg * 100 + g) + ' gram', (kg * 1000 + g * 10) + ' gram', (kg + g) + ' gram'],
        kg + ' kilogram = ' + (kg * 1000) + ' gram, plus ' + g + ' gram = ' + tot + ' gram (vergeet de 0 bij de honderdtallen niet, anders wordt het ' + (kg * 100 + g) + ' gram!).',
        { mode: 'fill', trap: 'Kilogram naar gram: 0 bij honderdtallen vergeten' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Een mand sinaasappels weegt samen met de mand ' + tot + ' gram. De lege fruitmand weegt ' + basket + ' gram. Wat is het nettogewicht van de sinaasappels in gram?',
        net + ' gram', [(tot + basket) + ' gram', tot + ' gram', (net - basket) + ' gram'],
        'Nettogewicht = totaalgewicht met mand - gewicht lege mand = ' + tot + ' − ' + basket + ' = ' + net + ' gram.',
        { mode: 'fill', trap: 'Nettogewicht berekenen bij wegen met verpakking' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Leg een watermeloen van ' + known + ' g samen met een tros druiven op de weegschaal op de afbeelding (elk streepje is 100 g). De weegschaal toont het totaalgewicht. Hoeveel gram weegt deze tros druiven?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Afgelezen totaalgewicht van de weegschaal = ' + totG + ' g; gewicht van de druiven = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Weegschaal aflezen en bekend voorwerp aftrekken' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Zet \'2 kilogram 40 gram, 2400 gram, 3 kilogram, 980 gram\' op volgorde van [licht naar zwaar] (alleen punten als alles goed is):',
        '980 gram < 2 kilogram 40 gram < 2400 gram < 3 kilogram',
        ['980 gram < 2400 gram < 2 kilogram 40 gram < 3 kilogram', '3 kilogram < 2 kilogram 40 gram < 980 gram < 2400 gram', '2 kilogram 40 gram < 980 gram < 2400 gram < 3 kilogram'],
        'Alles omrekenen naar gram om te vergelijken: 980 g < 2040 g < 2400 g < 3000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) is kleiner dan 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Een herbruikbare draagtas kan maximaal ' + limitKg + ' kilogram dragen. Als je ' + n + ' pakken koekjes van elk ' + boxG + ' gram erin stopt, is de draagtas dan te zwaar? Hoeveel gram is het te zwaar, of hoeveel gram kan er nog bij?',
        'Te zwaar, overschreden met ' + (totG - limitKg * 1000) + ' gram',
        ['Niet te zwaar, er kan nog 250 gram bij', 'Precies gelijk aan 2 kilogram', 'Te zwaar, overschreden met 450 gram'],
        '5 × 450 = 2250 gram > 2000 gram (2 kilogram), dus 2250 - 2000 = 250 gram te zwaar!',
        { mode: 'mc', trap: 'Gewichtslimiet vergelijken: alles omrekenen naar gram' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Pakket A weegt 1 kilogram 250 gram; dat is ' + diff + ' gram \'lichter\' dan pakket B. Hoeveel gram weegt pakket B?',
        b + ' gram', [(a - diff) + ' gram', (b + 100) + ' gram', (a + 1000) + ' gram'],
        'A is lichter dus B is zwaarder, dus optellen: 1250 + ' + diff + ' = ' + b + ' gram (niet per ongeluk aftrekken bij \'lichter\'!).',
        { mode: 'fill', trap: 'Omgekeerde vergelijking: optellen bij \'lichter\'' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Verhaaltjessom met berekening) In een geschenkdoos zitten ' + n + ' even grote appels. Samen met de doos weegt dit ' + tot + ' gram. De lege geschenkdoos weegt ' + box + ' gram. Hoeveel gram weegt elke appel gemiddeld? (Gebruik haakjes in de berekening)',
        each + ' gram', [Math.round(tot / n) + ' gram', (tot - box) + ' gram', (each + 20) + ' gram'],
        'Som: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' gram (vergeet niet eerst het gewicht van de lege doos af te trekken voordat je deelt!).',
        { mode: 'word', trap: 'Eerst lege doos aftrekken en dan verdelen (haakjes gebruiken)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Denkvraag) Een balans laat zien dat 1 watermeloen precies even zwaar is als 4 gelijke appels. Als elke appel ' + apple + ' gram weegt, hoeveel gram wegen 1 watermeloen en 2 appels dan samen?',
        tot + ' gram', [melon + ' gram', (apple * 5) + ' gram', (apple * 8) + ' gram'],
        '1 watermeloen + 2 appels = gewicht van 4 + 2 = 6 appels: ' + apple + ' × 6 = ' + tot + ' gram!',
        { mode: 'word', trap: 'Vervangen door gelijke waarde om totaalgewicht te vinden' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Schrijf \'' + d + ' dollar ' + c + ' dubbeltjes\' als prijskaartje (met twee decimalen):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 dubbeltje = 10 cent = $0.10, dus ' + d + ' dollar ' + c + ' dubbeltjes schrijf je als ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Op het prijskaartje van schrijfwaren staat \'$' + d + '.' + c + ' 0\'. Hoeveel dollar en hoeveel dubbeltjes is dat?',
        d + ' dollar ' + c + ' dubbeltjes', [d + ' dollar ' + (c * 10) + ' dubbeltjes', c + ' dollar ' + d + ' dubbeltjes', d + ' dollar ' + c + ' cent'],
        'Het eerste cijfer achter de punt staat voor \'dubbeltjes\' (tiencenten), dus het is ' + d + ' dollar ' + c + ' dubbeltjes.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Een balpen kost ' + d1 + ' dollar ' + c1 + ' dubbeltjes, een schrift kost ' + d2 + ' dollar ' + c2 + ' dubbeltjes. Hoeveel dollar moet je samen betalen?',
        tot.toFixed(1) + ' euro', [H.rd(tot + 1, 1).toFixed(1) + ' euro', H.rd(tot - 1, 1).toFixed(1) + ' euro', H.rd(tot + 0.2, 1).toFixed(1) + ' euro'],
        'Dollars bij dollars en dubbeltjes bij dubbeltjes optellen: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' euro.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Berekening: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' dubbeltjes + ' + c2 + ' dubbeltjes = ' + (c1 + c2) + ' dubbeltjes (1 dollar erbij en ' + (c1 + c2 - 10) + ' dubbeltjes over), totaal $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Berekening: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' dubbeltjes is te weinig om ' + c2 + ' dubbeltjes af te trekken; leen 1 dollar (= 10 dubbeltjes): $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Hoeveel munten van \'50 cent ($0.50)\' zijn samen precies ' + dollars + ' dollar?',
        (dollars * 2) + ' appels', [dollars + ' appels', (dollars * 5) + ' appels', (dollars * 10) + ' appels'],
        '2 munten van 50 cent = 1 dollar, dus voor ' + dollars + ' dollar heb je ' + dollars + ' × 2 = ' + (dollars * 2) + ' munten van 50 cent nodig.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Een bankbiljet van ' + note + ' Hongkongdollar kun je precies omwisselen voor hoeveel biljetten van ' + small + ' dollar?',
        cnt + ' stickers', [(cnt * 2) + ' stickers', (cnt + 1) + ' stickers', (cnt - 1) + ' stickers'],
        note + ' ÷ ' + small + ' = ' + cnt + ' stuks.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'In de portemonnee zitten ' + n5 + ' munten van 5 dollar, ' + n2 + ' munten van 2 dollar en ' + n50c + ' munten van 50 cent. Hoeveel dollar is dat samen?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Je koopt een verhalenboek van $' + price.toFixed(2) + ' en betaalt met een biljet van 50 dollar. Hoeveel dollar krijg je terug?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Dezelfde drinkfles kost in winkel A $' + p1.toFixed(2) + ' en in winkel B $' + p2.toFixed(2) + '. Hoeveel dollar is winkel B goedkoper dan winkel A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Welke van de volgende muntwaarden bestaat [NIET] bij de wettige munten in Hongkong?',
        '3 dollar', ['2 dollar', '5 dubbeltjes', '10 euro'],
        'In Hongkong zijn er munten van 10 cent, 20 cent, 50 cent, 1 dollar, 2 dollar, 5 dollar en 10 dollar; er bestaat geen munt van 3 dollar.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Emma kocht een eiertaartje van $' + a.toFixed(2) + ', vruchtensap van $' + b.toFixed(2) + ' en een broodje van $' + c.toFixed(2) + '. Hoeveel dollar moet ze samen betalen?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Je koopt een schooltas van $' + price.toFixed(2) + ' en betaalt met een biljet van 100 dollar. Hoeveel dollar krijg je terug? (Let op bij het lenen van dollars voor centen!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Schrijf $100 als $100.00 en leen 1 dollar: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (reken niet per ongeluk $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Bij aftrekken van heel bedrag vergeten 1 dollar te lenen' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Een prentenboek kost ' + a + ' dollar, een doos kleurpotloden kost $' + b.toFixed(2) + '. Hoeveel dollar kosten beide artikelen samen?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dollar is $' + a + '.00; tel op met de decimalen recht onder elkaar: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Decimale punt bij heel bedrag en bedrag met centen niet uitgelijnd' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Een speelgoedmodel kost $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' heeft nu maar $' + have.toFixed(2) + '. Hoeveel dollar komt hij nog tekort om het te kopen?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Komt tekort = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Lenen bij bedragen om het tekort te berekenen' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Prijslijst kantine: sandwich $12.80, warme chocolademelk $9.50, salade $25.00. Sem koopt alleen een sandwich en een beker warme chocolademelk. Hoeveel dollar moet hij samen betalen?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'De prijs van de salade is overbodige informatie; totaalprijs = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Afleiding door overbodige informatie op prijslijst' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Schrijf \'' + d + ' dollar ' + c + ' dubbeltjes\' als prijskaartje schreef Daan \'$' + d + '.0' + c + '\'. Klopt dat? Hoe moet je het wel schrijven?',
        'Fout, je schrijft het als $' + d + '.' + c + '0',
        ['Goed, het is inderdaad $' + d + '.0' + c, 'Fout, je schrijft het als $' + d + '.00' + c, 'Fout, je schrijft het als $0. ' + d + c],
        c + ' dubbeltjes = ' + (c * 10) + ' cent; het moet op de plaats van de tienden als $' + d + '.' + c + '0($' + d + '.0' + c + ' is ' + c + ' cent!).',
        { mode: 'mc', trap: 'Dollars en dubbeltjes verward met dollars en centen ($X.0Y vs. $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'De schrijfwaren kosten samen $' + price.toFixed(2) + '. Sophie betaalt met [twee biljetten van 20 dollar]. Hoeveel dollar krijgt ze terug?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Twee biljetten van 20 dollar is samen $40.00; wisselgeld = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Totaal betaald bedrag met meerdere biljetten berekenen' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Verhaaltjessom met berekening) Supermarktaanbieding: \'Bij besteding vanaf $50 krijg je $5 korting\'. Mama koopt voor $28.50 aan fruit en voor $26.80 aan verse melk en betaalt met een biljet van 100 dollar. Hoeveel dollar krijgt ze terug? (Gebruik haakjes in de berekening)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Berekening: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Korting vanaf minimumbedrag en wisselgeld van 100 dollar met decimalen' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Verhaaltjessom met berekening) Elke doos chocolade kost $' + p.toFixed(2) + ', papa heeft 2 dozen gekocht en betaalt met een biljet van $50. Hoeveel krijgt hij terug?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 dozen kosten samen $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; wisselgeld: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Totaal van twee gelijke artikelen en daarna wisselgeld' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Bekijk de twee rechte lijnen A en B in de afbeelding. Hoe liggen ze ten opzichte van elkaar?',
        'Evenwijdig aan elkaar (een paar evenwijdige lijnen)', ['Loodrecht op elkaar', 'Ze snijden elkaar onder een scherpe hoek', 'Gebogen lijnen'],
        'Hoe ver je rechte lijnen A en B aan beide kanten ook verlengt, ze snijden elkaar nooit en de loodrechte afstand blijft overal gelijk; het zijn evenwijdige lijnen.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'In de afbeelding snijden twee rechte lijnen elkaar onder een rechte hoek (90°). Hoe noem je deze twee lijnen?',
        'Loodlijnen (loodrecht op elkaar)', ['Evenwijdige lijnen (evenwijdig aan elkaar)', 'gebogen lijn', 'Gebogen lijn'],
        'Twee rechte lijnen die elkaar onder een rechte hoek snijden heten \'loodrechte lijnen\'; lijnen die elkaar nooit snijden heten \'evenwijdige lijnen\'.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Welke omschrijving van \'een paar evenwijdige lijnen\' in hetzelfde vlak klopt het best?',
        'Twee rechte lijnen die elkaar nooit snijden en waartussen de loodrechte afstand overal gelijk is',
        ['Twee lijnstukken die elkaar nu nog niet raken zijn al evenwijdig', 'Twee lijnstukken die precies even lang moeten zijn', 'Twee rechte lijnen die horizontaal moeten liggen'],
        'Het belangrijkste bij evenwijdige lijnen is dat ze \'bij oneindig verlengen elkaar nooit snijden\' en dat \'de loodrechte afstand overal gelijk is\', ongeacht de lengte of horizontale ligging.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['De twee spoorstaven van een recht treinspoor', 'De boven- en onderrand van een rechte liniaal', 'De witte strepen van een zebrapad', 'De boven- en onderrand van een rechthoekig schoolbord']);
      return H.mkQ(1, 'Welk voorbeeld uit het dagelijks leven stelt het best \'evenwijdige lijnen\' voor?',
        good, ['De twee bladen van een geopende schaar', 'De grote en kleine wijzer van een klok om precies 3 uur', 'De twee lijnen van de letter \'V\''],
        good + ' liggen overal op gelijke afstand van elkaar en snijden elkaar niet; dit is een voorbeeld van evenwijdige lijnen.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Hoeveel paar evenwijdige overstaande zijden heeft een rechthoek?',
        '2 paar', ['1 paar', '4 paar', '0 paar'],
        'Een rechthoek heeft 1 paar (boven en onder) en 1 paar (links en rechts), dus in totaal 2 paar evenwijdige overstaande zijden.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Bekijk het trapezium in de afbeelding. Hoeveel paar evenwijdige zijden heeft het, en welke twee zijn dat?',
        'Maar 1 paar (bovenzijde A en onderzijde C)', ['2 paar (A met C, en B met D)', '4 paar', 'Geen evenwijdige zijden'],
        'Een trapezium heeft maar één paar evenwijdige overstaande zijden (A // C); als je de benen B en D naar boven verlengt, snijden ze elkaar uiteindelijk.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Hoeveel paar evenwijdige zijden kan een driehoek hoogstens hebben?',
        '0 paar (geen evenwijdige zijden)', ['1 paar', '2 paar', '3 paar'],
        'Elke twee zijden van een driehoek snijden elkaar in een hoekpunt, dus een driehoek kan nooit evenwijdige zijden hebben!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Hoeveel paar evenwijdige overstaande zijden heeft een \'regelmatige zeshoek\'?',
        '3 paar', ['2 paar', '6 paar', '1 paar'],
        'De 6 zijden van een regelmatige zeshoek liggen twee aan twee evenwijdig tegenover elkaar, dus 6 ÷ 2 = 3 paar evenwijdige lijnen.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Rechte lijn A en rechte lijn B zijn evenwijdig aan elkaar. Als de loodrechte afstand tussen beide lijnen aan de linkerkant ' + d + ' cm is, hoeveel cm is de loodrechte afstand dan als je 20 cm naar rechts schuift?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Evenwijdige lijnen liggen overal op gelijke afstand van elkaar; hoe ver je ook naar rechts gaat, de loodrechte afstand blijft ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Welke combinatie van tekengereedschap gebruik je meestal door te verschuiven om nauwkeurig een lijn evenwijdig aan een gegeven lijn te tekenen?',
        'Een liniaal en een rechthoekige tekendriehoek', ['Alleen een passer', 'Alleen een gum', 'Alleen een gradenboog'],
        'Door één rechthoekszijde van de tekendriehoek strak langs de liniaal te schuiven, kun je nauwkeurig een evenwijdige lijn tekenen.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Welke van de volgende gedrukte hoofdletters bevat een paar \'evenwijdige lijnen\'?',
        good, ['L', 'T', 'V'],
        'De letter ' + good + ' bevat evenwijdige lijnen; L en T hebben alleen loodrechte lijnen, en bij V snijden de twee benen elkaar.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Twee rechte lijnen lopen 45° schuin naar rechtsboven en de afstand ertussen is overal gelijk. Zijn dit evenwijdige lijnen?',
        'Ja, evenwijdige lijnen kunnen horizontaal, verticaal of onder elke schuine hoek lopen',
        ['Nee, evenwijdige lijnen moeten horizontale lijnen zijn', 'Nee, schuine lijnen kunnen nooit evenwijdig zijn', 'Alleen verticale lijnen zijn evenwijdige lijnen'],
        'Zolang lijnen in hetzelfde vlak elkaar nooit snijden, kunnen ze in elke richting (horizontaal, verticaal of schuin) evenwijdig zijn!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Bekijk de twee groene lijnstukken in de afbeelding. Ze snijden elkaar nu niet. Zijn ze evenwijdig? Waarom?',
        'Nee, want de afstand ertussen wordt steeds kleiner; als je ze naar rechts verlengt, zullen ze elkaar zeker snijden',
        ['Ja, want de twee lijnen op de tekening raken elkaar niet', 'Ja, want het zijn allebei rechte lijnen', 'Niet te bepalen'],
        'Om te bepalen of lijnen evenwijdig zijn, moet je kijken of ze elkaar na \'oneindig verlengen\' snijden! In de tekening is het links breder en rechts smaller, dus na verlengen snijden ze elkaar: ze zijn niet evenwijdig!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Korte lijnstukken die elkaar nog niet snijden ten onrechte als evenwijdig zien' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Lijnstuk A is 3 cm lang en lijnstuk B is 10 cm lang. Beide lijnstukken liggen horizontaal en de afstand ertussen is overal 4 cm. Zijn ze evenwijdig aan elkaar?',
        'Evenwijdig aan elkaar (evenwijdigheid heeft niets te maken met de lengte van de lijnstukken)', ['Niet evenwijdig, want ze zijn niet even lang', 'Niet evenwijdig, want één lijnstuk is te kort', 'Ze staan alleen loodrecht op elkaar'],
        'Of lijnstukken evenwijdig zijn hangt alleen af van of ze dezelfde richting hebben en elkaar bij verlengen nooit snijden; het heeft niets met hun lengte te maken!',
        { mode: 'mc', trap: 'Ten onrechte denken dat evenwijdige lijnstukken even lang moeten zijn' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'In hetzelfde vlak staat rechte lijn A loodrecht op rechte lijn C, en rechte lijn B staat ook loodrecht op rechte lijn C (A en B zijn verschillende lijnen). Hoe liggen lijn A en lijn B ten opzichte van elkaar?',
        'Ze zijn evenwijdig aan elkaar', ['Loodrecht op elkaar', 'Ze snijden elkaar onder een scherpe hoek', 'Ze hebben geen enkel verband'],
        'In hetzelfde vlak zijn twee lijnen die allebei loodrecht op dezelfde derde lijn staan altijd \'evenwijdig aan elkaar\' (zoals de twee stijlen van een ladder die loodrecht op een sport staan).',
        { mode: 'mc', trap: 'Twee lijnen die loodrecht op een derde lijn staan zijn altijd evenwijdig' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'De loodrechte afstand tussen twee evenwijdige lijnen is ' + d + ' cm. Als je een \'schuin lijnstuk\' tekent dat de twee evenwijdige lijnen verbindt, wat weet je dan zeker over de lengte van dat schuine lijnstuk?',
        'Groter dan ' + d + ' cm', ['Gelijk aan ' + d + ' cm', 'Kleiner dan ' + d + ' cm', 'Altijd gelijk aan ' + (d * 2) + ' cm'],
        'Tussen twee evenwijdige lijnen is \'het loodrechte lijnstuk het kortst\'; elk schuin verbindingslijnstuk is altijd langer dan de loodrechte afstand van ' + d + ' cm!',
        { mode: 'mc', trap: 'Het loodrechte lijnstuk tussen evenwijdige lijnen is het kortst' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'In de hoofdletter \'E\' zijn de bovenste, middelste en onderste horizontale lijnstukken allemaal evenwijdig aan elkaar. Hoeveel paar evenwijdige lijnen vormen ze samen?',
        '3 paar (boven met midden, midden met onder, boven met onder)', ['1 paar', '2 paar', '6 paar'],
        '3 onderling evenwijdige lijnen vormen tweetallen: de 1e met de 2e, de 2e met de 3e en de 1e met de 3e, dus 3 paar in totaal!',
        { mode: 'mc', trap: '3 evenwijdige lijnen vormen 3 paar, niet 2 paar' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Tussen twee horizontale evenwijdige lijnen worden 3 loodrechte lijnstukken getekend die de boven- en onderlijn verbinden. Wat geldt voor de lengte en ligging van deze 3 loodrechte lijnstukken?',
        'Ze zijn precies even lang en ook evenwijdig aan elkaar',
        ['Ze hebben verschillende lengtes, maar zijn evenwijdig aan elkaar', 'Ze zijn even lang, maar snijden elkaar', 'Alleen het middelste lijnstuk is het langst'],
        'Evenwijdige lijnen liggen overal even ver uit elkaar, en lijnstukken die allebei loodrecht op dezelfde lijn staan zijn evenwijdig. De 3 loodrechte lijnstukken zijn dus zowel even lang als evenwijdig aan elkaar!',
        { mode: 'mc', trap: 'Alle loodrechte lijnstukken tussen evenwijdige lijnen zijn even lang en evenwijdig' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Denkvraag) In hetzelfde vlak kruisen \'twee paren evenwijdige lijnen in verschillende richtingen\' elkaar. Welk soort figuur vormt de vierhoek in het midden \'altijd\'?',
        'Parallellogram', ['Trapezium', 'vierkant', 'Driehoek'],
        'De ingesloten vierhoek heeft precies \'twee paar evenwijdige overstaande zijden\' en is dus altijd een parallellogram (als ze loodrecht op elkaar staan is het een rechthoek of vierkant, maar dat blijft een parallellogram)!',
        { mode: 'mc', trap: 'Twee snijdende paren evenwijdige lijnen sluiten altijd een parallellogram in' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Denkvraag) Hoeveel paar evenwijdige zijden heeft een regelmatige vijfhoek in totaal? (Let op regelmatige veelhoeken met een oneven aantal zijden!)',
        '0 paar (geen evenwijdige zijden)', ['1 paar', '2 paar', '5 paar'],
        'Alleen regelmatige veelhoeken met een \'even\' aantal zijden (vierkant, regelmatige zeshoek, regelmatige achthoek…) hebben evenwijdige overstaande zijden; een regelmatige vijfhoek heeft geen enkele evenwijdige zijde!',
        { mode: 'mc', trap: 'Regelmatige veelhoeken met een oneven aantal zijden hebben geen evenwijdige overstaande zijden' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Welke eigenschap heeft een \'parallellogram\' altijd?',
        'Twee paar evenwijdige overstaande zijden die ook even lang zijn',
        ['Maar één paar evenwijdige overstaande zijden', 'Alle vier de zijden zijn altijd even lang', 'Alle vier de hoeken zijn altijd rechte hoeken'],
        'Een parallellogram heeft twee paar evenwijdige en gelijke overstaande zijden en gelijke overstaande hoeken; maar het heeft niet per se rechte hoeken of vier gelijke zijden.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Hoe noem je een vierhoek die \'maar één paar evenwijdige overstaande zijden\' heeft?',
        'Trapezium', ['Parallellogram', 'rechthoek', 'vierkant'],
        'Een vierhoek met maar één paar evenwijdige overstaande zijden is een trapezium.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Twee aangrenzende zijden van een parallellogram zijn ' + a + ' cm en ' + b + ' cm lang. Hoeveel cm lang zijn de andere twee zijden?',
        a + ' cm en ' + b + ' cm', [a + ' cm en ' + a + ' cm', b + ' cm en ' + b + ' cm', (a + b) + ' cm en ' + b + ' cm'],
        'Bij een parallellogram zijn de overstaande zijden gelijk, dus de twee overstaande zijden zijn ook ' + a + ' cm en ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Twee aangrenzende zijden van een parallellogram zijn ' + a + ' centimeter en ' + b + ' centimeter. Wat is de totale lengte van de vier zijden (de omtrek) in centimeter?',
        p + ' centimeter', [(a + b) + ' centimeter', (a * b) + ' centimeter', (2 * a + b) + ' centimeter'],
        'Overstaande zijden zijn gelijk, dus de totale lengte = (' + a + ' + ' + b + ') × 2 = ' + p + ' centimeter.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Hoeveel rechte hoeken heeft een \'rechthoekig trapezium\' in totaal?',
        '2 munten', ['1 munt', '3 keer', '4 getallen'],
        'De boven- en onderzijde van een trapezium zijn evenwijdig. Als één been loodrecht op de basis staat, maakt het zowel met de boven- als de onderzijde een rechte hoek, dus samen 2 rechte hoeken!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Welke bijzondere eigenschap heeft een \'gelijkbenig trapezium\' naast het hebben van maar één paar evenwijdige overstaande zijden?',
        'De twee niet-evenwijdige benen zijn even lang', ['De bovenzijde en onderzijde zijn even lang', 'Alle vier de zijden zijn even lang', 'Alle vier de hoeken zijn rechte hoeken'],
        'Bij een gelijkbenig trapezium zijn de twee schuine benen even lang (maar de boven- en onderzijde mogen niet gelijk zijn, anders wordt het een parallellogram!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Welke van de volgende vierhoeken 【behoort tot】 de parallellogrammen?',
        'Zowel een rechthoek als een vierkant is een parallellogram',
        ['Alleen een schuine figuur telt als parallellogram, een rechthoek niet', 'Een trapezium is een parallellogram', 'Alleen een vierkant telt mee, een rechthoek niet'],
        'Zowel een rechthoek als een vierkant heeft twee paar evenwijdige overstaande zijden en voldoet dus helemaal aan de definitie van een parallellogram!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Daan wil met 4 rietjes een parallellogram leggen. Met welk setje rietjeslengtes 【kan】 hij een parallellogram maken?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Bij een parallellogram moeten de overstaande zijden gelijk zijn, dus de 4 rietjes moeten twee paar gelijke lengtes hebben (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Welke set zijlengtes is het meest geschikt om een \'gelijkbenig trapezium\' te maken?',
        'Bovenzijde 5 cm, onderzijde 9 cm, beide benen elk 6 cm',
        ['Bovenzijde 7 cm, onderzijde 7 cm, beide benen elk 6 cm', 'Alle vier de zijden zijn 6 cm', 'Bovenzijde 5 cm, onderzijde 9 cm, benen van 4 cm en 7 cm'],
        'Een gelijkbenig trapezium moet \'twee gelijke benen\' hebben en een \'ongelijke boven- en onderzijde\' (als boven- en onderzijde allebei 7 cm zijn, wordt het een parallellogram!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Hoe noem je de twee tegenoverliggende zijden die evenwijdig zijn in een trapezium?',
        'De bovenzijde en onderzijde', ['De twee benen', 'De diagonalen', 'De hoogte en de schuine zijde'],
        'De twee evenwijdige zijden in een trapezium heten de \'bovenzijde\' en \'onderzijde\' (zelfs als het trapezium gedraaid ligt!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Schaarhekken en uitklapbare rekjes hebben vaak een ruitjespatroon van parallellogrammen. Welke eigenschap van het parallellogram wordt hierbij gebruikt?',
        'Het kan makkelijk schuiven en van vorm veranderen (niet vormvast)', ['Het verandert nooit van vorm (vormvast)', 'Het heeft maar één paar evenwijdige zijden', 'De vier hoeken zijn altijd rechte hoeken'],
        'Een driehoek is vormvast en buigt niet makkelijk door; een parallellogram kan makkelijk schuiven en van vorm veranderen, waardoor het geschikt is voor schaarhekken.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Hoeveel zijden en hoeveel hoeken hebben zowel een parallellogram als een trapezium?',
        '4 zijden en 4 hoeken', ['3 zijden en 3 hoeken', '4 zijden en 2 hoeken', '5 zijden en 5 hoeken'],
        'Allebei zijn het vierhoeken: ze hebben elk 4 rechte lijnstukken als zijden en 4 hoeken.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Op een spijkerbord maak je met een elastiekje een rechthoek (bovenzijde 5 vakjes, onderzijde 5 vakjes). Als je alleen de hoek rechtsboven 2 vakjes naar rechts trekt (bovenzijde 7 vakjes, onderzijde 5 vakjes), welke vierhoek wordt het dan?',
        'Een rechthoekig trapezium', ['Parallellogram', 'vierkant', 'Een ruit'],
        'De boven- en onderzijde blijven evenwijdig maar zijn niet meer even lang (7 ≠ 5), en links blijven er twee rechte hoeken over. Het wordt dus een \'rechthoekig trapezium\'!',
        { mode: 'mc', trap: 'Één hoekpunt verschuiven op een spijkerbord verandert een parallellogram in een trapezium' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Hoeveel rechte hoeken kan een trapezium \'maximaal\' hebben?',
        '2 munten', ['1 munt', '3 keer', '4 getallen'],
        'Als een vierhoek 3 rechte hoeken heeft, moet de 4e hoek ook recht zijn en wordt het een rechthoek (twee paar evenwijdige zijden, dus geen trapezium meer!). Een trapezium heeft dus maximaal 2 rechte hoeken!',
        { mode: 'mc', trap: 'Een trapezium kan geen 3 of 4 rechte hoeken hebben' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Hoeveel zijden van een trapezium kunnen \'maximaal\' even lang zijn?',
        '3 zijden', ['2 zijden', '4 zijden', '0 zijden'],
        'Als alle 4 de zijden even lang zijn, is het een ruit of vierkant (twee paar evenwijdige zijden, geen trapezium). Maar bij een gelijkbenig trapezium kunnen \'bovenzijde = linkerbeen = rechterbeen\' 3 gelijke zijden zijn!',
        { mode: 'mc', trap: 'Een trapezium heeft maximaal 3 gelijke zijden (bij 4 wordt het een ruit)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Je draait een trapezium 90° zodat de evenwijdige zijden links en rechts komen te liggen. Is het nog steeds een trapezium?',
        'Ja, de vorm van een figuur verandert niet door te draaien', ['Nee, de evenwijdige zijden van een trapezium moeten boven en onder liggen', 'Dan wordt het een parallellogram', 'Dan wordt het een rechthoek'],
        'Zolang er \'precies één paar evenwijdige zijden\' is, blijft het een trapezium, hoe je de figuur ook draait!',
        { mode: 'mc', trap: 'Een gedraaide figuur behoudt dezelfde vorm' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Je duwt een rechthoekig frame schuin tot een gewoon parallellogram. Wat gebeurt er met de lengte van de vier zijden en met de vier hoeken?',
        'De vier zijden blijven even lang; de vier rechte hoeken worden twee scherpe en twee stompe hoeken',
        ['De vier zijden worden korter; de vier hoeken blijven recht', 'De tegenoverliggende zijden zijn niet meer gelijk; het wordt een trapezium', 'De vier zijden worden langer; er ontstaan twee rechte hoeken'],
        'De zijden van het frame veranderen niet van lengte, dus blijven tegenoverliggende zijden gelijk en evenwijdig; maar de 4 hoeken van 90° worden 2 scherpe en 2 stompe hoeken.',
        { mode: 'mc', trap: 'Bij schuinduwen blijven zijden even lang maar veranderen de hoeken' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Hoeveel van de volgende figuren hebben \'twee paar evenwijdige zijden\': vierkant, rechthoek, gewoon parallellogram, rechthoekig trapezium, gelijkbenig trapezium? (Alleen volledig goed telt)',
        '3 soorten (vierkant, rechthoek, gewoon parallellogram)', ['1 soort (alleen het gewone parallellogram)', '2 soorten (rechthoek en vierkant)', 'Alle 5 de soorten'],
        'Beide soorten trapezia hebben maar één paar evenwijdige zijden; het vierkant, de rechthoek en het gewone parallellogram hebben alle 3 twee paar evenwijdige zijden.',
        { mode: 'mc', trap: 'Bij het indelen van vierhoeken worden het vierkant en de rechthoek vaak vergeten' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Redactiesom) De bovenzijde van een gelijkbenig trapezium is ' + top + ' cm, de onderzijde is ' + bot + ' cm en een van de benen is ' + leg + ' cm. Je legt een lint van 30 cm precies één keer om dit gelijkbenig trapezium heen. Is het lint lang genoeg? Hoeveel cm blijft er over of kom je tekort?',
        'Genoeg, over: ' + (30 - p) + ' cm', ['Niet lang genoeg, tekort: ' + (30 - p) + ' cm', 'Genoeg, over: ' + (30 - top - bot - leg) + ' cm', 'Precies opgebruikt'],
        'Beide benen van het gelijkbenig trapezium zijn elk ' + leg + ' cm lang, omtrek = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, over: 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Tel bij een gelijkbenig trapezium beide benen op voor de omtrek' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Denkvraag) Uit een trapezium met een bovenzijde van ' + top + ' cm, een onderzijde van ' + bot + ' cm en een linkerbeen van ' + leg + ' cm knip je één keer evenwijdig aan het linkerbeen, zodat er een parallellogram en een driehoek ontstaan. Hoe lang is de basis van deze driehoek in cm?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'De boven- en onderzijde van het afgeknipte parallellogram zijn allebei ' + top + ' cm, dus het overgebleven deel van de onderzijde (de basis van de driehoek) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Verband tussen de basis van een driehoek en een parallellogram bij het splitsen van een trapezium' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Bekijk de drie zijden van de driehoek in de afbeelding. Wat voor soort driehoek is dit?',
        'Gelijkzijdige driehoek', ['Ongelijkzijdige driehoek', 'Rechthoekige driehoek', 'Stomphoekige driehoek'],
        'Alle drie de zijden zijn ' + s + ' cm (drie gelijke zijden), dus het is een gelijkzijdige driehoek.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Bekijk de zijden van de driehoek in de afbeelding. Wat voor soort driehoek is dit?',
        'Gelijkbenige driehoek', ['Gelijkzijdige driehoek', 'Ongelijkzijdige driehoek', 'Rechthoekige driehoek'],
        'Er zijn twee zijden even lang (elk ' + leg + ' cm) en de andere zijde is anders, dus het is een gelijkbenige driehoek.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Bekijk de afbeelding. Deze driehoek heeft één rechte hoek en drie verschillende zijden (6 cm, 8 cm, 10 cm). Hoe noem je deze driehoek?',
        'Rechthoekige driehoek', ['Gelijkzijdige driehoek', 'Gelijkbenige driehoek', 'Gelijkbenige rechthoekige driehoek'],
        'Hij heeft één rechte hoek en drie verschillende zijden, dus het is een rechthoekige driehoek (niet gelijkbenig).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Bekijk de afbeelding. Deze driehoek heeft één rechte hoek en de twee zijden rondom de rechte hoek zijn allebei ' + s + ' cm lang. Welke twee eigenschappen van een driehoek heeft deze figuur tegelijk?',
        'Gelijkbenige rechthoekige driehoek (zowel gelijkbenig als rechthoekig)',
        ['Gelijkzijdige rechthoekige driehoek', 'Ongelijkzijdige rechthoekige driehoek', 'Alleen een gelijkbenige driehoek, geen rechthoekige driehoek'],
        'Als een driehoek twee gelijke zijden én één rechte hoek heeft, heet hij een \'gelijkbenige rechthoekige driehoek\'.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Eén zijde van een gelijkzijdige driehoek is ' + s + ' centimeter. Wat is de omtrek in centimeter?',
        p + ' centimeter', [(s * 4) + ' centimeter', (s * 2) + ' centimeter', (s + 3) + ' centimeter'],
        'Een gelijkzijdige driehoek heeft drie gelijke zijden: ' + s + ' × 3 = ' + p + ' centimeter.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Met een stuk ijzerdraad van ' + p + ' cm maak je precies een gelijkzijdige driehoek. Hoe lang is elke zijde in cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Zijde = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'De basis van een gelijkbenige driehoek is ' + base + ' cm en een van de benen is ' + leg + ' cm. Wat is de omtrek in cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Beide benen zijn ' + leg + ' cm lang, omtrek = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'De omtrek van een gelijkbenige driehoek is ' + p + ' cm en de basis is ' + base + ' cm. Hoe lang is elk been in cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Lengte van één been = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Fietsframes en stalen bruggen zijn vaak opgebouwd uit \'driehoeken\'. Welke eigenschap van de driehoek wordt daarbij gebruikt?',
        'Stevig en niet makkelijk te vervormen (vormvast)', ['Makkelijk uit te rekken en in te duwen', 'Alle drie de zijden zijn altijd even lang', 'Er zit altijd een rechte hoek in'],
        'Als de drie zijden van een driehoek vastliggen, kan de vorm niet meer veranderen; hij is heel vormvast.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Wat is er bijzonder aan de drie hoeken van een gelijkzijdige driehoek?',
        'Alle drie de hoeken zijn even groot (allemaal scherpe hoeken)', ['Hij heeft één rechte hoek en twee scherpe hoeken', 'Hij heeft één stompe hoek en twee scherpe hoeken', 'De drie hoeken zijn verschillend van grootte'],
        'Een gelijkzijdige driehoek heeft drie gelijke zijden én drie gelijke hoeken (allemaal scherpe hoeken van 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Welke groep zijden vormt een \'ongelijkzijdige driehoek\'?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7 en 9 zijn drie verschillende lengtes, dus vormen ze een ongelijkzijdige driehoek.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Op tafel liggen vier rietjes van 4 cm, 7 cm, 7 cm en 10 cm. Je wilt er 3 kiezen om een gelijkbenige driehoek te maken. Welke kun je kiezen?',
        'Kies 7 cm, 7 cm en 4 cm (of 7 cm, 7 cm en 10 cm)',
        ['Kies 4 cm, 7 cm en 10 cm', 'Je moet alle 4 de rietjes tegelijk gebruiken', 'Je kunt er geen gelijkbenige driehoek mee maken'],
        'Je hebt de twee gelijke rietjes van 7 cm nodig als benen, en kunt 4 cm of 10 cm als basis gebruiken (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Volgens de definities bij het rekenen op de basisschool: welke uitspraak is \'juist\'?',
        'Alle gelijkzijdige driehoeken zijn ook gelijkbenige driehoeken',
        ['Gelijkzijdige driehoeken zijn geen gelijkbenige driehoeken', 'Alle gelijkbenige driehoeken zijn gelijkzijdige driehoeken', 'Een gelijkzijdige driehoek kan een rechthoekige driehoek zijn'],
        'Een gelijkbenige driehoek wordt gedefinieerd als \'minstens twee gelijke zijden\'. Een gelijkzijdige driehoek heeft drie gelijke zijden en voldoet dus altijd aan \'minstens twee gelijke zijden\'!',
        { mode: 'mc', trap: 'Verzamelingenindeling: gelijkzijdig hoort bij gelijkbenig' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Hoeveel rechte hoeken kan een driehoek \'maximaal\' hebben?',
        '1 munt', ['2 munten', '3 keer', '0 vlakken'],
        'Bij 2 rechte hoeken zouden twee zijden evenwijdig lopen en elkaar nooit snijden om een derde hoekpunt te vormen (en de som van de hoeken wordt groter dan 180°). Er is dus maximaal 1 rechte hoek mogelijk!',
        { mode: 'mc', trap: 'Een driehoek heeft maximaal 1 rechte hoek' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Sophie zegt: \'Ik kan een [gelijkzijdige rechthoekige driehoek] tekenen.\' Ben je het daarmee eens? Waarom?',
        'Oneens: alle drie de hoeken van een gelijkzijdige driehoek zijn gelijk (scherpe hoeken), dus er kan geen rechte hoek in zitten',
        ['Eens: als je een gelijkzijdige driehoek recht trekt, krijg je een rechte hoek', 'Eens: een vierkant doormidden knippen geeft een gelijkzijdige rechthoekige driehoek', 'Oneens: een gelijkzijdige driehoek heeft een stompe hoek'],
        'Een vierkant doormidden knippen geeft een \'gelijkbenige\' rechthoekige driehoek (de schuine zijde is langer dan de rechthoekszijden), nooit een gelijkzijdige! Bij een gelijkzijdige driehoek zijn alle drie de hoeken altijd scherpe hoeken van 60°!',
        { mode: 'mc', trap: 'Gelijkbenig rechthoekig verward met gelijkzijdig rechthoekig' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Met welk groepje rietjes kun je \'geen\' driehoek maken? (Let op de som van de twee kortste zijden!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8. De twee kortste zijden zijn samen korter dan de langste zijde, dus ze kunnen niet bij elkaar komen om een driehoek te sluiten!',
        { mode: 'mc', trap: 'De som van de twee kortste zijden moet groter zijn dan de derde zijde' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Kun je met drie rietjes van 4 cm, 5 cm en 9 cm een driehoek maken door ze met de uiteinden aan elkaar te leggen?',
        'Nee, want 4 + 5 = 9, ze vallen precies samen op één rechte lijn',
        ['Ja, een ongelijkzijdige driehoek', 'Ja, een rechthoekige driehoek', 'Ja, een gelijkbenige driehoek'],
        'De som van de twee kortste zijden moet \'echt groter\' zijn dan de derde zijde (bij 4 + 5 = 9 liggen de rietjes helemaal plat op één rechte lijn en krijg je geen driehoek!).',
        { mode: 'mc', trap: 'Als de som van twee zijden gelijk is aan de derde zijde, vormt het geen driehoek' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Twee zijden van een gelijkbenige driehoek zijn 3 cm en 7 cm lang. Wat is de omtrek van deze gelijkbenige driehoek in cm? (Controleer eerst of je er een driehoek van kunt maken!)',
        '17 cm', ['13 cm', 'Zowel 13 cm als 17 cm kan', '10 cm'],
        'Als een been 3 cm zou zijn: 3 + 3 = 6 < 7, dat vormt geen driehoek! Het been moet dus 7 cm zijn, zodat de zijden 7, 7 en 3 zijn. Omtrek = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Bij het berekenen van de omtrek van een gelijkbenige driehoek met twee zijden moet de driehoeksongelijkheid valse oplossingen uitsluiten' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Rekenvraag met bewerking) Een stuk ijzerdraad dat precies een vierkant met een zijde van ' + sqS + ' cm vormt, wordt losgemaakt en omgebogen tot een gelijkzijdige driehoek. Hoeveel cm is een zijde van deze gelijkzijdige driehoek?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Totale lengte van het ijzerdraad = ' + sqS + ' × 4 = ' + p + ' cm; zijde gelijkzijdige driehoek = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Behoud van omtrek bij omvorming tussen figuren' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Denkvraag) In een envelop zit een driehoek verstopt, en je ziet alleen \'één scherpe hoek\'. Wat voor driehoek kan dit zijn?',
        'Een scherphoekige, rechthoekige of stomphoekige driehoek zijn allemaal mogelijk',
        ['Het is zeker een scherphoekige driehoek', 'Het is zeker een gelijkzijdige driehoek', 'Het is zeker geen stomphoekige driehoek'],
        'Elke driehoek heeft minstens 2 scherpe hoeken! Met alleen 1 zichtbare scherpe hoek kun je dus niet bepalen wat de andere twee hoeken zijn; alle drie de soorten driehoeken zijn mogelijk!',
        { mode: 'mc', trap: 'Elke driehoek heeft minstens twee scherpe hoeken' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['schoolpoort', 'speelplaats', 'bibliotheek', 'muzieklokaal', 'Paviljoen', 'kantine', 'tekenlokaal', 'aula', 'tuin'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'noorden'], [7, 'zuiden'], [5, 'oosten'], [3, 'westen']]);
      return H.mkQ(1, 'Bekijk de schoolplattegrond: \'' + m.items[pack[0]] + '\' staat bij \'' + m.items[4] + '\' — in welke richting?',
        pack[1], ['noorden', 'zuiden', 'oosten', 'westen'].filter(function (x) { return x !== pack[1]; }),
        'met ' + m.items[4] + ' als middelpunt, ' + m.items[pack[0]] + ' gelegen ten ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'noorden'], [7, 'zuiden'], [5, 'oosten'], [3, 'westen']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Bekijk de afbeelding. Welke plaats ligt bij \'' + m.items[4] + '\' — [' + pack[1] + '], welke plaats is dat?',
        m.items[pack[0]], bads,
        'Vanaf ' + m.items[4] + ' staat en kijkt naar ' + pack[1] + ' is precies ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Op een gewone standaardkaart: als bovenaan \'noord\' is, welke windrichtingen zijn dan links en rechts?',
        'Links is west, rechts is oost', ['Links is oost, rechts is west', 'Links is zuid, rechts is noord', 'Links is noord, rechts is zuid'],
        'Ezelsbruggetje voor een standaardkaart: \'boven noord, onder zuid, links west, rechts oost\'.', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['oosten', 'westen'], ['westen', 'oosten'], ['noorden', 'zuiden'], ['zuiden', 'noorden']]);
      return H.mkQ(1, 'Welke richting is precies tegengesteld aan \'' + pack[0] + '\'? Welke richting ligt daar precies tegenover?',
        pack[1], [pack[0], pack[0] === 'oosten' || pack[0] === 'westen' ? 'noorden' : 'oosten', pack[0] === 'oosten' || pack[0] === 'westen' ? 'zuiden' : 'westen'],
        'Oost hoort bij west en zuid bij noord, dus het tegenovergestelde is ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Bekijk de afbeelding. Daan loopt eerst van \'' + m.items[0] + '\', loop eerst 1 vakje naar het oosten en dan 1 vakje naar het zuiden. Waar komt hij uit?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (naar het oosten) ' + m.items[1] + ' → (naar het zuiden) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Bekijk de afbeelding. Emma vertrekt vanaf \'' + m.items[6] + '\', loop eerst 2 vakjes naar het noorden en dan 1 vakje naar het oosten. Waar kom je uit?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 vakjes naar het noorden naar ' + m.items[0] + ', en dan 1 vakje naar het oosten naar ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Bekijk de afbeelding. Vertrek vanuit \'' + m.items[6] + '\' en loop langs de roosterlijnen (niet schuin) om bij \'' + m.items[2] + '\' te komen. Welke van de volgende routes is juist?',
        'Loop 2 vakjes naar het oosten en dan 2 vakjes naar het noorden',
        ['Loop 2 vakjes naar het westen en dan 2 vakjes naar het noorden', 'Loop 2 vakjes naar het oosten en dan 2 vakjes naar het zuiden', 'Loop 1 vakje naar het oosten en dan 2 vakjes naar het noorden'],
        m.items[6] + ' ligt linksonder, ' + m.items[2] + ' ligt rechtsboven; je moet dus 2 vakjes naar het oosten en 2 vakjes naar het noorden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Als je buiten een kompas gebruikt om de richting te bepalen, naar welke richting wijst de punt met de \'N\' altijd?',
        'noorden', ['zuiden', 'oosten', 'westen'],
        'De Engelse N staat voor North (noord), S voor South (zuid), E voor East (oost) en W voor West (west).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Op de roosterkaart stelt 1 vakje in werkelijkheid een afstand van ' + stepM + ' meter voor. Julia loopt eerst 2 vakjes naar het noorden en daarna ' + (steps - 2) + ' vakjes naar het oosten. Hoeveel meter heeft ze in totaal gelopen?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'In totaal gelopen: ' + steps + ' vakjes: ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Noord', 'oost'], ['oost', 'zuid'], ['zuid', 'west'], ['west', 'Noord']]);
      return H.mkQ(1, 'Je kijkt eerst naar het \'' + pack[0] + ' en\'. Als je een rechte hoek (kwartslag) naar rechts draait, welke kant kijk je nu op?',
        pack[1] + ' en', [pack[0] + ' en', pack[1] === 'oost' || pack[1] === 'west' ? 'zuiden' : 'westen', pack[1] === 'oost' ? 'westen' : 'oosten'],
        'Naar rechts draaien = 90° met de klok mee draaien (noord → oost → zuid → west → noord), van het ' + pack[0] + ' en naar het ' + pack[1] + ' en.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.items[8] + '\' staat bij \'' + m.items[2] + '\' — in welke richting?',
        'zuiden', ['noorden', 'oosten', 'westen'],
        m.items[8] + ' Tussen ' + m.items[2] + ' — recht eronder, dus in het zuiden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.items[3] + '\' staat bij \'' + m.items[5] + '\' — in welke richting?',
        'westen', ['oosten', 'noorden', 'zuiden'],
        m.items[3] + ' Tussen ' + m.items[5] + ' — recht links ervan, dus in het westen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Bekijk de afbeelding. Sem vertrekt vanuit \'' + m.items[0] + '\', loopt eerst 2 vakjes naar het oosten, dan 2 vakjes naar het zuiden en ten slotte 1 vakje naar het westen. Waar stopt hij?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (oost 2) ' + m.items[2] + ' → (zuid 2) ' + m.items[8] + ' → (west 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Positie bepalen na drie richtingsveranderingen' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Bekijk de afbeelding. Lucas vertrekt ergens, loopt eerst 1 vakje naar het oosten, dan 1 vakje naar het zuiden en komt uiteindelijk aan bij \'' + m.items[5] + '\'. Vanaf welke plaats is hij [oorspronkelijk] vertrokken?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Om terug te rekenen, ga je in omgekeerde volgorde en richting: vanaf ' + m.items[5] + ' 1 vakje naar het noorden naar ' + m.items[2] + ', en dan 1 vakje naar het westen terug naar het startpunt ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Startpunt terugrekenen in omgekeerde volgorde en richting' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Op weg naar school vertrekt Daan van huis. Hij loopt eerst 300 meter naar het [noorden] en daarna 200 meter naar het [oosten] om bij school te komen. Na school loopt hij dezelfde weg terug naar huis. Hoe moet hij lopen?',
        'Eerst 200 meter naar het westen en daarna 300 meter naar het zuiden',
        ['Eerst 300 meter naar het zuiden en daarna 200 meter naar het westen', 'Eerst 200 meter naar het oosten en daarna 300 meter naar het noorden', 'Eerst 300 meter naar het westen en daarna 200 meter naar het zuiden'],
        'Langs dezelfde weg teruglopen betekent \'eerst het laatste stuk en dan het eerste stuk\' en \'telkens in de tegenovergestelde richting\': eerst 200 meter naar het westen, en dan 300 meter naar het zuiden!',
        { mode: 'mc', trap: 'Volgorde vergeten om te draaien op de terugweg' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Tussen ' + pl[1] + ' — 400 meter pal ten zuiden daarvan. Vraag: ' + pl[1] + ' Tussen ' + pl[0] + ' in welke richting?',
        'Pal ten noorden', ['Pal ten zuiden', 'Pal ten oosten', 'Pal ten westen'],
        'Als je het startpunt omdraait, keert de richting om: ' + pl[1] + ' Tussen ' + pl[0] + ' — pal ten noorden daarvan.',
        { mode: 'mc', trap: 'Richting keert om bij het wisselen van referentiepunt' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Als je met je gezicht naar het \'zuiden\' staat, welke richting is dan aan je [linkerkant]? (Pas op dat je niet zomaar \'links west, rechts oost\' opzegt!)',
        'oosten', ['westen', 'noorden', 'zuiden'],
        '\'Links west, rechts oost\' geldt alleen als je naar het noorden kijkt! Als je naar het zuiden kijkt, ben je 180° gedraaid: links wordt dan het oosten en rechts het westen!',
        { mode: 'mc', trap: 'Verkeerd toepassen van \'links west, rechts oost\' bij kijken naar het zuiden' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Een robot vertrekt vanaf het startpunt, gaat eerst 4 vakjes naar het noorden, dan 3 vakjes naar het oosten en daarna 4 vakjes naar het zuiden. Hoe moet de robot lopen om rechtstreeks terug naar het startpunt te gaan?',
        '3 vakjes naar het westen', ['3 vakjes naar het oosten', '4 vakjes naar het zuiden', '4 vakjes naar het noorden'],
        '4 vakjes naar het noorden en 4 vakjes naar het zuiden heffen elkaar op. De robot staat nu 3 vakjes pal ten oosten van het startpunt, dus met 3 vakjes naar het westen is hij terug bij het startpunt!',
        { mode: 'mc', trap: 'Terugweg naar het startpunt bepalen nadat noord en zuid elkaar opheffen' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Rekenvraag) Op een rechte boulevard die van west naar oost loopt, vertrekt Bram vanaf de pier en jogt eerst ' + e + ' meter naar het oosten. Daarna draait hij zich om en rent ' + w + ' meter naar het westen. Hoeveel meter is hij nu van de pier verwijderd en aan welke kant van de pier is hij?',
        'Op ' + net + ' meter van de pier, ten oosten van de pier',
        ['Op ' + (e + w) + ' meter van de pier, ten oosten van de pier', 'Op ' + net + ' meter van de pier, ten westen van de pier', 'Op 200 meter van de pier, ten westen van de pier'],
        'Eerst ' + e + ' meter naar het oosten en daarna terug naar het westen ' + w + ' meter; netto verplaatsing = ' + e + ' − ' + w + ' = ' + net + ' meter, nog steeds ten oosten van de pier (let op: de vraag is hoe ver hij van de pier is, niet de totale gelopen afstand van 700 meter!).',
        { mode: 'mc', trap: 'Onderscheid tussen \'afstand tot het startpunt\' en \'totale afgelegde weg\'' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Rekenvraag) Bekijk de afbeelding: 1 vakje opzij is 40 meter (niet schuin lopen). Emma wil van \'' + m.items[0] + '\' en loopt naar \'' + m.items[8] + '\', en moet onderweg eerst langs \'' + m.items[4] + '\' om iets op te halen. Hoeveel vakjes moet ze minstens lopen en hoeveel meter is dat in totaal?',
        'Minstens 4 vakjes, in totaal 160 meter', ['Minstens 2 vakjes, in totaal 80 meter', 'Minstens 3 vakjes, in totaal 120 meter', 'Minstens 5 vakjes, in totaal 200 meter'],
        'Van linksboven naar het midden is minstens 2 vakjes (1 oost, 1 zuid), en van het midden naar rechtsonder minstens 2 vakjes (1 oost, 1 zuid), samen 4 vakjes = 4 × 40 = 160 meter.',
        { mode: 'word', svg: m.svg, trap: 'Kortste route over het rooster omrekenen naar meters' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['appel', 'sinaasappel', 'banaan', 'druiven', 'Watermeloen', 'mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Aantal leerlingen', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Bekijk het staafdiagram (1 vakje stelt 1 leerling voor). Hoeveel leerlingen vinden \'' + b.cats[idx] + '\' het lekkerst?',
        b.vals[idx] + ' kinderen', [(b.vals[idx] + 1) + ' kinderen', (b.vals[idx] - 1) + ' kinderen', (b.vals[idx] * 2) + ' kinderen'],
        b.cats[idx] + ': de hoogte van de staaf staat gelijk met ' + b.vals[idx] + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Bekijk het staafdiagram (1 vakje stelt 2 leerlingen voor). Hoeveel leerlingen houden van \'' + b.cats[idx] + '\'?',
        b.vals[idx] + ' kinderen', [(b.vals[idx] / 2) + ' kinderen', (b.vals[idx] + 2) + ' kinderen', (b.vals[idx] - 2) + ' kinderen'],
        'Op de verticale as stelt 1 vakje 2 leerlingen voor, ' + b.cats[idx] + ' is ' + (b.vals[idx] / 2) + ' vakjes = ' + b.vals[idx] + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Bekijk het staafdiagram (1 vakje stelt 5 leerlingen voor). Hoeveel leerlingen houden van \'' + b.cats[idx] + '\'?',
        b.vals[idx] + ' kinderen', [(b.vals[idx] / 5) + ' kinderen', (b.vals[idx] + 5) + ' kinderen', (b.vals[idx] - 5) + ' kinderen'],
        '1 vakje stelt 5 leerlingen voor, dus ' + b.cats[idx] + ' heeft ' + b.vals[idx] + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Bekijk het staafdiagram. Hoeveel leerlingen stelt \'1 vakje\' op de verticale as voor?',
        step + ' kinderen', [step === 1 ? '2 mensen' : '1 leerling', step === 5 ? '10 leerlingen' : '5 leerlingen', (step * 4) + ' kinderen'],
        'Op de verticale as springt de schaal van 0 naar de eerste roosterlijn op ' + step + ', dus elk vakje stelt voor: ' + step + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Welk fruit is volgens de afbeelding het populairst bij de leerlingen?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' heeft de hoogste staaf (' + mx + ' leerlingen), en is dus het populairst.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Welk fruit is volgens de afbeelding het minst gekozen door de leerlingen?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' heeft de laagste staaf (' + mn + ' leerlingen).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Hoeveel leerlingen zijn er volgens de afbeelding in totaal ondervraagd bij dit onderzoek?',
        tot + ' kinderen', [(tot - b.vals[0]) + ' kinderen', (tot + step) + ' kinderen', (tot / step) + ' kinderen'],
        'Tel de aantallen van de vier groepen bij elkaar op: ' + b.vals.join(' + ') + ' = ' + tot + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Hoeveel mensen schelen de populairste en de minst populaire fruitsoort volgens de afbeelding?',
        (mx - mn) + ' kinderen', [(mx + mn) + ' kinderen', mx + ' kinderen', ((mx - mn) / step) + ' kinderen'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'In een staafdiagram waarin \'1 vakje = 5 boeken\' geldt: hoeveel vakjes moet de staaf voor ' + val + ' verhalenboeken hoog zijn?',
        grids + ' hokjes', [val + ' hokjes', (grids + 1) + ' hokjes', (grids * 2) + ' hokjes'],
        val + ' ÷ 5 = ' + grids + ' hokjes lang.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Hoeveel leerlingen houden volgens de afbeelding samen van \'' + b.cats[0] + '\' en \'' + b.cats[1] + '\'?',
        sum + ' kinderen', [Math.abs(b.vals[0] - b.vals[1]) + ' kinderen', (sum + 5) + ' kinderen', (b.vals[2] + b.vals[3]) + ' kinderen'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' leerlingen.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Een volledig staafdiagram moet een titel, categorienamen en een schaalverdeling op de verticale as hebben. Hoe moet de breedte van de staven zijn?',
        'Elke staaf moet even breed zijn en de tussenruimte tussen de staven moet ook gelijk zijn',
        ['De staaf met meer personen moet breder getekend worden', 'Je mag ze willekeurig in verschillende breedtes tekenen', 'Een staafdiagram heeft geen titel nodig'],
        'Een staafdiagram mag alleen de lengte (hoogte) gebruiken om waarden weer te geven; de breedte en tussenruimte van alle staven moeten gelijk zijn om de lezer niet te misleiden.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Basketbal', 'voetbal', 'Zwemteam', 'Atletiek'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Bekijk de afbeelding. Hoeveel keer zoveel leerlingen doen er mee aan \'Voetbal\' als aan \'Basketbal\'?',
        '2 keer', ['10 keer', '3 keer', '4 keer'],
        'Voetbal 20 leerlingen ÷ Basketbal 10 leerlingen = 2 keer.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Aantal leerlingen', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['maandag', 'dinsdag', 'woensdag', 'donderdag'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Bekijk het staafdiagram (elk vakje op de verticale as stelt 2 boeken voor, zonder getallen boven de staven). De staaf van \'' + cats[idx] + '\' eindigt precies midden tussen twee lijnen (een half vakje). Hoeveel boeken zijn er uitgeleend?',
        vals[idx] + ' boeken', [(vals[idx] - 1) + ' boeken', (vals[idx] + 1) + ' boeken', ((vals[idx] - 1) / 2) + ' boeken'],
        'Eén vakje stelt 2 boeken voor, dus een \'half vakje\' stelt 1 boek voor! ' + cats[idx] + ' Hoogte ' + ((vals[idx] - 1) / 2) + ' en een half vakje = ' + vals[idx] + ' boeken.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Aantal boeken', true), trap: 'Half vakje aflezen bij 1 vakje = 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'In een staafdiagram waarin \'1 vakje = 2 personen\' geldt: hoeveel vakjes hoog moet de staaf zijn voor ' + val + ' personen?',
        whole + ' en een half vakje', [val + ' hokjes', (whole + 1) + ' hokjes', whole + ' hokjes'],
        val + ' ÷ 2 = ' + whole + ' vakjes en 1 persoon over; 1 persoon is een half vakje, dus je tekent ' + whole + ' en een half vakje!',
        { mode: 'mc', trap: 'Oneven aantal vereist een half vakje bij schaal 1 vakje = 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Tekenen', 'Kalligrafie', 'Go', 'Zingen'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Hoeveel leerlingen moeten er volgens de afbeelding bij de club \'Tekenen\' komen zodat er evenveel leden zijn als bij de populairste club?',
        '15 leerlingen', ['10 leerlingen', '25 leerlingen', '35 leerlingen'],
        'De grootste is Kalligrafie met 25 leerlingen, Tekenen heeft er nu 10, dus er moeten 25 - 10 = 15 leerlingen bij.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Aantal leerlingen', false), trap: 'Het verschil aanvullen tot de hoogste groep' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Rood', 'Blauw', 'Geel', 'Groen'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Hoeveel meer leerlingen houden er volgens de afbeelding in totaal van \'rood en blauw\' dan van \'geel\'?',
        '5 leerlingen', ['25 leerlingen', '10 leerlingen', '15 leerlingen'],
        'Rood + blauw = 15 + 10 = 25 leerlingen; dat is 25 - 20 = 5 leerlingen meer dan geel (20).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Aantal leerlingen', false), trap: 'Diagram aflezen in twee stappen: eerst optellen, dan aftrekken' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['bus', 'Metro', 'minibus', 'Lopend'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Bekijk het staafdiagram (elk vakje op de verticale as stelt 2 leerlingen voor). Hoeveel leerlingen zijn er [in totaal] geteld voor de vier vervoermiddelen? (Let op: elk vakje is 2 leerlingen!)',
        '28 leerlingen', ['14 leerlingen', '24 leerlingen', '30 leerlingen'],
        'Het aantal per groep is 6 + 10 + 4 + 8 = 28 leerlingen (tel niet alleen de vakjes 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Aantal leerlingen', true), trap: 'Vergeten dat elk vakje 2 voorstelt en alleen de vakjes geteld' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Hoeveel boeken hebben de klassen die [meer dan 12 boeken] hebben geleend volgens de afbeelding samen geleend?',
        '35 boeken', ['55 boeken', '20 boeken', '25 boeken'],
        'Meer dan 12 boeken hebben 3B (15) en 3C (20), samen 15 + 20 = 35 boeken.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Aantal boeken', false), trap: 'Filteren op voorwaarde en dan optellen' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['eiertaartje', 'Ananasbroodje', 'Kokosbroodje', 'Worstenbroodje'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Vraagstuk met berekening) De afbeelding toont hoeveel broodjes van vier soorten er in één uur bij de bakker zijn verkocht. Elk broodje kost ' + p + ' euro. Hoeveel euro heeft de bakker in dit uur in totaal ontvangen?',
        tot + ' euro', [(20 * p) + ' euro', (60 + p) + ' euro', ((60 - 10) * p) + ' euro'],
        'Totaal aantal = 20 + 15 + 10 + 15 = 60 stuks; totale opbrengst = 60 × ' + p + ' = ' + tot + ' euro.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Aantal', false), trap: 'Diagram aflezen, optellen en vermenigvuldigen met de stuksprijs' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Lente', 'Zomer', 'Herfst'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Vraagstuk met berekening) In klas 3A zitten in totaal ' + totalClass + ' leerlingen, en iedereen kiest één favoriet seizoen. De afbeelding toont al de aantallen voor lente, zomer en herfst (1 vakje = 2 leerlingen). Hoeveel leerlingen kozen voor \'winter\'? En hoeveel vakjes hoog moet de staaf in het staafdiagram worden getekend?',
        winter + ' leerlingen, teken ' + (winter / 2) + ' hokjes',
        [winter + ' leerlingen, teken ' + winter + ' hokjes', '8 leerlingen, teken 4 vakjes', '12 leerlingen, teken 6 vakjes'],
        'Lente + zomer + herfst = 6 + 10 + 8 = 24 leerlingen; winter = ' + totalClass + ' − 24 = ' + winter + ' leerlingen; 1 vakje = 2 leerlingen, dus teken ' + winter + ' ÷ 2 = ' + (winter / 2) + ' vakjes!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Aantal leerlingen', false), trap: 'Ontbrekende groep terugrekenen en omrekenen naar vakjes' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["nl"] = root.LM_MATH_BANKS_BY_LANG["nl"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Schrijf \"60028\" in woorden: ______","zestigduizend achtentwintig",[],"Het cijfer van de tienduizendtallen is 6 (zestigduizend), de duizendtallen en honderdtallen zijn beide 0, en de tientallen en eenheden vormen achtentwintig, dus je leest het als \"zestigduizend achtentwintig\". | Opmerking bij het nakijken: Een spelfout of verkeerde spaties levert 0 punten op.","fill","Getallen met opeenvolgende nullen ertussenin lezen en schrijven",null],[1,"Schrijf \"drieënnegentigduizend veertig\" in cijfers: ______","93040",[],"9 op de plaats van de tienduizendtallen, 3 bij de duizendtallen, 0 bij de honderdtallen, 4 bij de tientallen en 0 bij de eenheden geeft 93040. | Opmerking bij het nakijken: 0 punten als een cijfer fout is.","fill","Nullen in het midden en aan het eind bij het schrijven van cijfers",null],[1,"In het getal \"74815\": (a) staat het cijfer \"4\" op de plaats van de ______; (b) heeft het cijfer \"7\" de waarde ______.","(a) duizendtallen; (b) 70000",[],"Van rechts naar links zijn de plaatsen: eenheden, tientallen, honderdtallen, duizendtallen en tienduizendtallen. \"4\" staat op de plaats van de duizendtallen; \"7\" staat op de plaats van de tienduizendtallen en heeft de waarde 70000. | Opmerking bij het nakijken: Bij (b) levert \"tienduizendtallen\" in plaats van \"70000\" 0 punten op.","fill","Onderscheid maken tussen plaatsnaam en getalwaarde",null],[1,"Welk van de volgende getallen heeft een \"8\" op de plaats van de tienduizendtallen en een \"0\" op de plaats van de honderdtallen?","83045",["80345","38045","83405"],"83045 heeft een 8 bij de tienduizendtallen en een 0 bij de honderdtallen; 80345 heeft een 0 bij de duizendtallen; 38045 heeft een 3 bij de tienduizendtallen; 83405 heeft een 0 bij de tientallen. | Opmerking bij het nakijken: Ken punten toe voor 83045.","mc","Getallen filteren op twee voorwaarden voor plaatswaarde",null],[1,"Zet de volgende getallen in oplopende volgorde (alles moet goed zijn): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Vergelijk eerst het aantal cijfers: het 4-cijferige getal 9986 is het kleinst. Vergelijk daarna de duizendtallen en honderdtallen van de drie 5-cijferige getallen: 76240 < 76420 < 78015. | Opmerking bij het nakijken: Alles moet goed zijn; een veelgemaakte fout is alleen naar het eerste cijfer \"9\" kijken en 9986 als grootste plaatsen.","fill","4-cijferige afleider bij het ordenen van 5-cijferige getallen; alles-of-niets",null],[1,"Lees het telraam af en schrijf het afgebeelde getal op:\n(a) In cijfers: ______; (b) In woorden: ______.","(a) 40520; (b) veertigduizend vijfhonderdtwintig",[],"Tienduizendtallen: 4, duizendtallen: 0, honderdtallen: 5, tientallen: 2, eenheden: 0, dat geeft 40520, gelezen als \"veertigduizend vijfhonderdtwintig\". | Opmerking bij het nakijken: (a) en (b) zijn elk de helft van de punten waard.","fill","Nul als plaatsaanduiding op een telraam met 5 staven",{"kind":"abacus_5col","columns":["TD","D","H","T","E"],"beads":[4,0,5,2,0]}],[2,"Tel terug volgens het patroon en vul de ontbrekende getallen in: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Trek telkens 1 af; 50000 min 1 gaat over het tienduizendtal heen naar 49999, gevolgd door 49998 en 49997. | Opmerking bij het nakijken: Alles moet goed zijn; veelgemaakte fouten zijn 59999 of 4999.","fill","Terugtellen over tienduizendtallen en duizendtallen met lenen",null],[2,"Gebruik de cijferkaartjes \"0, 3, 5, 7, 8\" elk één keer om het kleinste even 5-cijferige getal te maken: ______","30578",[],"Het cijfer van de tienduizendtallen mag geen 0 zijn, dus kies het kleinste cijfer ongelijk aan nul: 3. Het cijfer van de eenheden moet even zijn: 0 op de eenheden geeft 35780, wat groter is dan 8 op de eenheden en 0 bij de duizendtallen zetten, wat 30578 geeft. | Opmerking bij het nakijken: 35780 of 03578 levert 0 punten op.","fill","0 mag niet op de tienduizendtallen staan; voorwaarde voor even eenheden",null],[2,"Gebruik de cijferkaartjes \"0, 2, 4, 6, 9\" om een oneven 5-cijferig getal te maken dat groter is dan 60000 en kleiner dan 62000: ______","60249 (of 60429)",[],"Om groter dan 60000 en kleiner dan 62000 te zijn, moet het tienduizendtal 6 zijn en het duizendtal 0. Voor een oneven 5-cijferig getal moet de eenheid het enige oneven cijfer zijn, namelijk 9. De overige cijfers 2 en 4 komen op de honderdtallen en tientallen, wat 60249 of 60429 oplevert. | Opmerking bij het nakijken: Ken punten toe voor zowel 60249 als 60429.","fill","Bereikvoorwaarde gecombineerd met voorwaarde voor oneven getal",null],[3,"Met lucifers worden aaneengeschakelde gelijkzijdige driehoeken gelegd: Figuur 1 gebruikt 3 lucifers, Figuur 2 gebruikt 5 lucifers, Figuur 3 gebruikt 7 lucifers en Figuur 4 gebruikt 9 lucifers. Volgens dit patroon zijn voor Figuur 8 in totaal ______ lucifers nodig.","17",[],"Elke extra driehoek heeft slechts 2 extra lucifers nodig (1 zijde wordt gedeeld). Figuur n heeft 2 × n + 1 lucifers nodig, dus Figuur 8 heeft 2 × 8 + 1 = 17 lucifers nodig. | Opmerking bij het nakijken: Het antwoord 3 × 8 = 24 levert 0 punten op.","fill","Redeneren met een getalpatroon en gedeelde zijden",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Vul de juiste getallen in op de open plekken: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 bestaat uit 4 tienduizendtallen, 2 duizendtallen, 5 tientallen en 9 eenheden, dus de ontbrekende getallen zijn 2000 en 9. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Uitgebreide schrijfwijze van een 5-cijferig getal",null],[2,"Gebruik de cijferkaartjes \"0, 2, 4, 7, 9\" elk één keer om het grootste oneven 5-cijferige getal te maken: ______","94207",[],"Om het getal zo groot mogelijk te maken, zet je het grootste cijfer 9 op de tienduizendtallen. Omdat de eenheden oneven moeten zijn, bewaar je het kleinere oneven cijfer 7 voor de eenheden en zet je 4, 2, 0 van groot naar klein op de duizendtallen, honderdtallen en tientallen, wat 94207 oplevert. | Opmerking bij het nakijken: 74209 schrijven of de oneven voorwaarde negeren (97420) levert 0 punten op.","fill","Het grootste oneven 5-cijferige getal vormen met vijf kaartjes",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Tel kolom voor kolom op vanaf de eenheden met onthouden: 3867 + 2594 = 6461. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","4-cijferig optellen met opeenvolgend onthouden",null],[1,"5003 - 1768 = ?","3235",[],"Trek af met opeenvolgend lenen over nullen heen: 5003 - 1768 = 3235. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord; leerlingen vergeten vaak om de honderdtallen en tientallen na het lenen te verlagen.","fill","Aftrekken over opeenvolgende nullen in het midden",null],[1,"1425 - 678 - 349 = ?","398",[],"Reken van links naar rechts: 1425 - 678 = 747; 747 - 349 = 398. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Herhaald aftrekken met lenen",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Eenheden: 8 × 7 = 56 (5 onthouden); tientallen: 0 × 7 + 5 = 5; honderdtallen: 4 × 7 = 28, dat geeft 2856. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","3-cijferig keer 1-cijferig getal met een nul in het midden",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, plak daarna 3 nullen erachter om 42000 te krijgen. | Opmerking bij het nakijken: Te weinig of te veel nullen levert 0 punten op.","fill","Een veelvoud van 1000 vermenigvuldigen met een 1-cijferig getal",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Honderdtallen: 8 ÷ 8 = 1; tientallen: 5 kan niet door 8 worden gedeeld, dus schrijf 0; 56 ÷ 8 = 7. Het quotiënt is 107. | Opmerking bij het nakijken: De veelgemaakte fout 17 (de 0 bij de tientallen weglaten) levert 0 punten op.","fill","De nul in het midden van het quotiënt vergeten",null],[1,"619 ÷ 6 = ? (Geef het quotiënt en de rest)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 rest 1, dus 619 ÷ 6 = 103 … 1. | Opmerking bij het nakijken: Zowel het quotiënt als de rest moeten juist zijn; de 0 in het quotiënt weglaten (13 … 1) levert 0 punten op.","fill","Notatie van delen met rest",null],[2,"Welke van de volgende delingen heeft \"geen rest\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (gaat precies op); 314 ÷ 5 heeft rest 4; 429 ÷ 4 heeft rest 1; 265 ÷ 3 heeft rest 1. | Opmerking bij het nakijken: Ken punten toe voor 512 ÷ 8.","mc","Deelbaarheid en rest nul controleren",null],[3,"In de deling \"★ ÷ 7 = 28 … ▲\", als de rest ▲ het grootst mogelijke hele getal is, dan is het deeltal ★ = ______.","202",[],"De rest moet kleiner zijn dan de deler 7, dus de grootste rest is ▲ = 6. Het deeltal is ★ = 28 × 7 + 6 = 196 + 6 = 202. | Opmerking bij het nakijken: 7 als rest gebruiken om 203 te krijgen levert 0 punten op.","fill","Het grootste deeltal vinden via rest < deler",null],[2,"Elke bladzijde van een postzegelalbum biedt plaats aan hoogstens 8 postzegels. Anson wil alle 139 postzegels in het album stoppen. Hoeveel bladzijden heeft hij minstens nodig? (Schrijf de berekening, het antwoord en een slotzin op)","18 bladzijden",[],"139 ÷ 8 = 17 (bladzijden) … 3 (postzegels)\nVoor de overgebleven 3 postzegels is nog 1 extra bladzijde nodig: 17 + 1 = 18 (bladzijden)\nHij heeft minstens 18 bladzijden nodig. | Opmerking bij het nakijken: Berekening 139 ÷ 8 = 17 … 3 (1 punt), 1 bladzijde optellen en slotzin voor 18 bladzijden (2 punten); alleen 17 bladzijden antwoorden verliest de antwoordpunten.","word","Logica bij rest: naar boven afronden (minstens nodig)",null],[2,"Een knutseljuf knipt een lint van 1 m in korte stukjes van elk 8 cm. Er kunnen hoogstens ______ stukjes worden geknipt, en er blijft ______ cm lint over.","12, 4",[],"Zet eerst om naar dezelfde eenheid: 1 m = 100 cm; 100 ÷ 8 = 12 (stukjes) … 4 (cm). De resterende 4 cm is niet genoeg voor nog een stukje. | Opmerking bij het nakijken: Alles moet goed zijn; vergeten om 1 m naar 100 cm om te rekenen is een veelgemaakte fout.","fill","Logica bij rest: naar beneden afronden met eenheidsomrekening (m naar cm)",null],[3,"De tekenjuf heeft 189 kleurpotloden. Nadat ze die eerlijk over 8 groepjes heeft verdeeld, geeft ze alle overgebleven kleurpotloden aan Groepje 1. Hoeveel kleurpotloden heeft Groepje 1 in totaal? ______","28",[],"189 ÷ 8 = 23 (potloden) … 5 (potloden). Groepje 1 krijgt 23 potloden plus de overgebleven 5 potloden: 23 + 5 = 28 potloden. | Opmerking bij het nakijken: Alleen het quotiënt 23 of de rest 5 geven levert 0 punten op.","fill","Logica bij rest: alle overgebleven spullen aan één groep geven",null],[1,"Een fruitteler verpakt 144 peren in zakken van elk 6 peren, en doet vervolgens elke 4 zakken in een doos. Hoeveel dozen heeft de fruitteler in totaal nodig? (Schrijf de berekening, het antwoord en een slotzin op)","6 dozen",[],"Aantal benodigde dozen: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (dozen)\nDe fruitteler heeft in totaal 6 dozen nodig. | Opmerking bij het nakijken: Zowel 144 ÷ 6 ÷ 4 als 144 ÷ (6 × 4) wordt goedgekeurd; een onjuiste berekening levert 0 punten op.","word","Tweestapsverpakking met herhaald delen",null],[2,"Een kermiskraam biedt een \"Groep van 4-actie voor $76\". Jayden en 3 klasgenoten spelen het spel samen. Gemiddeld moet iedereen $______ betalen.","19",[],"Jayden en 3 klasgenoten zijn samen 1 + 3 = 4 personen, wat past bij de actie voor een groep van 4: 76 ÷ 4 = $19. | Opmerking bij het nakijken: Delen door 3 levert 0 punten op.","fill","Verborgen hoeveelheid: hoofdpersoon plus 3 vrienden",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Vermenigvuldig vóór het aftrekken: 48 × 9 = 432; 620 - 432 = 188. | Opmerking bij het nakijken: Van links naar rechts rekenen als (620 - 48) × 9 levert 0 punten op.","fill","Rekenvolgorde: vermenigvuldigen gaat voor aftrekken",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Reken eerst uit tussen de haakjes: 134 - 58 = 76; vermenigvuldig daarna: 7 × 76 = 532; trek ten slotte af: 850 - 532 = 318. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Eerst haakjes, daarna vermenigvuldigen",null],[2,"2348 - 3000 + 852 = ?","200",[],"Verplaats de getallen met hun rekenteken zodat je eerst optelt en daarna aftrekt: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Opmerking bij het nakijken: Negatieve getallen worden in groep 5 nog niet behandeld; neem de twee op te tellen getallen samen voordat je 3000 aftrekt.","fill","Termen met hun teken herschikken om negatieve tussenuitkomsten te vermijden",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Haal de gemeenschappelijke factor 7 buiten haakjes: (36 + 64) × 7 = 100 × 7 = 700. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","De distributieve eigenschap gebruiken om een rond getal te maken",null],[1,"Een tablet kost $4280. Kelvin heeft $1895 gespaard en zijn jongere zus heeft $1460 gespaard. Als ze hun spaargeld samenleggen om deze tablet te kopen, hoeveel geld komen ze dan nog tekort? (Gebruik haakjes om één samengestelde som te schrijven)","$925",[],"Bedrag dat nog nodig is: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dollar)\nZe komen nog $925 tekort. | Opmerking bij het nakijken: De vraag vereist haakjes; herhaald aftrekken zonder haakjes verliest punten voor de rekenwijze.","word","Haakjes verplicht; het tekort berekenen na het samenvoegen van spaargeld",null],[2,"Sportschoenen kostten oorspronkelijk $385 per paar en zijn nu in de uitverkoop voor $298 per paar. Het basketbalteam koopt 6 paar sportschoenen. Hoeveel goedkoper is dat in totaal? (Gebruik haakjes om de som te schrijven)","$522",[],"Totaal bespaard bedrag: (385 - 298) × 6 = 87 × 6 = 522 (dollar)\nHet is in totaal $522 goedkoper. | Opmerking bij het nakijken: Som (385 - 298) × 6 (1 punt), uitrekening en slotzin (2 punten); de totale actieprijs 298 × 6 berekenen levert 0 punten op.","word","Prijsverschil keer aantal (hoeveel goedkoper); haakjes verplicht",null],[1,"Een keramieken mok kost $58. Een waterkoker kost $45 minder dan 4 keramieken mokken. Hoeveel kost de waterkoker?","$187",[],"Prijs van de waterkoker: 58 × 4 - 45 = 232 - 45 = 187 (dollar)\nDe waterkoker kost $187. | Opmerking bij het nakijken: Ken punten toe voor de juiste som en het juiste antwoord.","word","Gemengd vermenigvuldigen en aftrekken (veelvoud min verschil)",null],[2,"In een kist sinaasappels zitten 54 sinaasappels, dat zijn er 38 meer dan in een kist honingmeloenen. Een fruitwinkel koopt 7 kisten honingmeloenen. Hoeveel honingmeloenen zijn dat in totaal?","112",["266","378","644"],"In een kist sinaasappels zitten er 38 meer dan in een kist honingmeloenen, dus in een kist honingmeloenen zitten er minder: 54 - 38 = 16 meloenen. 7 kisten hebben 16 × 7 = 112 meloenen. | Opmerking bij het nakijken: Ken punten toe voor 112; afleider 644 = (54 + 38) × 7 test de valkuil \"bij 'meer' meteen optellen\".","mc","Omgekeerde vergelijking gecombineerd met vermenigvuldigen",null],[1,"Een schoolaula is verdeeld in 5 vakken, met 125 zitplaatsen in elk vak. Tijdens de ouderavond blijven er 48 lege zitplaatsen over in de aula. Hoeveel ouders zijn er in de aula?","577 ouders",[],"Aantal ouders: 125 × 5 - 48 = 625 - 48 = 577 (ouders)\nEr zijn 577 ouders in de aula. | Opmerking bij het nakijken: Ken punten toe voor de juiste som, het antwoord en de eenheid.","word","Eerst vermenigvuldigen en dan aftrekken om het aantal bezette plaatsen te vinden",null],[2,"Een modelauto kost $95 en is daarmee $25 goedkoper dan een knuffel. Een cadeauwinkel verkoopt gemiddeld 5 knuffels per dag. Hoeveel ontvangt de winkel in één week door de verkoop van knuffels? $______","4200",[],"Een modelauto is $25 goedkoper dan een knuffel, dus een knuffel kost meer: 95 + 25 = $120. Er zitten 7 dagen in één week, dus de totale opbrengst is 120 × 5 × 7 = $4200. | Opmerking bij het nakijken: Veelgemaakte fouten zijn 95 - 25 berekenen of vergeten dat één week 7 dagen telt.","fill","Omgekeerde vergelijking plus verborgen hoeveelheid (7 dagen in een week)",null],[3,"Als ♥ - 18 + 35 = 82, wat is ♥ dan?","65",["47","99","135"],"Reken terug: 82 - 35 = 47; 47 + 18 = 65. Controle: 65 - 18 + 35 = 47 + 35 = 82. | Opmerking bij het nakijken: Ken punten toe voor 65.","mc","Terugrekenen om een symboolvergelijking op te lossen",null],[3,"Frisdrank kost $9 per blikje bij een buurtwinkel, met een actie \"3 halen, 1 gratis erbij\". Papa wil 12 blikjes frisdrank hebben. Wat is het laagste bedrag dat hij moet betalen? $______","81",[],"Elke bundel van \"3 halen, 1 gratis erbij\" geeft 4 blikjes. 12 ÷ 4 = 3 bundels, en papa betaalt maar voor 3 blikjes per bundel, dus hij betaalt voor 3 × 3 = 9 blikjes: 9 × 9 = $81. | Opmerking bij het nakijken: 9 × 12 = 108 antwoorden of slechts 1 blikje aftrekken (99) levert 0 punten op.","fill","Groeperingslogica bij acties van het type \"N halen, 1 gratis erbij\"",null],[1,"(145 + 55) × 6 = ?","1200",[],"Reken eerst uit tussen de haakjes: 145 + 55 = 200; vermenigvuldig daarna met 6: 200 × 6 = 1200. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Optellen tussen haakjes gevolgd door vermenigvuldigen met 1 cijfer",null],[1,"1800 - (1120 + 295) = ?","385",[],"Reken eerst uit tussen de haakjes: 1120 + 295 = 1415; trek daarna af: 1800 - 1415 = 385. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Aftrekken waarbij haakjes eerst worden uitgerekend",null],[1,"Elke doos koekjes bevat 8 pakjes, en elk pakje bevat 15 koekjes. Een supermarkt koopt 5 dozen koekjes. Hoeveel koekjes zijn dat in totaal?","600 koekjes",[],"Totaal aantal koekjes: 15 × 8 × 5 = 15 × 40 = 600 (koekjes)\nEr zijn in totaal 600 koekjes. | Opmerking bij het nakijken: Ken punten toe voor de juiste som; 8 × 5 = 40 samennemen maakt hoofdrekenen makkelijker.","word","Herhaald vermenigvuldigen om het totaal te vinden",null],[2,"In een supermarkt kosten 6 blikken smac samen $138. Mama koopt 4 blikken van dezelfde smac. Hoeveel moet ze in totaal betalen?","$92",[],"Te betalen bedrag: 138 ÷ 6 × 4 = 23 × 4 = 92 (dollar)\nZe moet in totaal $92 betalen. | Opmerking bij het nakijken: Som 138 ÷ 6 × 4 (1 punt), berekening en slotzin (2 punten).","word","Eenheidsmethode: eerst de prijs per stuk vinden, daarna vermenigvuldigen",null]],"MATH-P3-12-MONEY3":[[2,"Een middagtheemenu bij een fastfoodrestaurant kost $42. Er is een speciale actie: \"Koop één menu en krijg het tweede menu voor de halve prijs\". Sonia en haar nicht kopen samen 2 middagtheemenu's. Hoeveel moeten ze in totaal betalen? $______","63",[],"Het eerste menu kost $42, en het tweede menu voor de halve prijs kost 42 ÷ 2 = $21. Totale kosten = 42 + 21 = $63. | Opmerking bij het nakijken: Alleen de halve prijs ($21) of 42 × 2 = $84 antwoorden levert 0 punten op.","fill","Actielogica \"Tweede artikel voor de halve prijs\"",null],[1,"(a) 2 biljetten van $50 kunnen worden gewisseld voor ______ munten van $5; (b) 1 biljet van $1000 kan worden gewisseld voor ______ biljetten van $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, en 100 ÷ 5 = 20 munten; (b) 1000 ÷ 20 = 50 biljetten. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Grote bankbiljetten wisselen",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 is ______ keer 1/12; (b) 9 keer 1/9 is gelijk aan het hele getal ______.","(a) 7; (b) 1",[],"7/12 bestaat uit 7 delen van 1/12; een breuk waarvan de teller gelijk is aan de noemer, 9/9, is gelijk aan 1. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Begrip van stambreuken",null],[2,"De rechthoek hiernaast is verdeeld in 10 gelijke delen, waarvan 3 delen zijn gekleurd. Welk deel van de hele figuur is \"niet gekleurd (wit)\"? ______ (Geef je antwoord als breuk)","7/10",[],"Er zijn in totaal 10 gelijke delen en 3 delen zijn gekleurd. De vraag gaat over het witte (niet-gekleurde) deel: 10 - 3 = 7 delen, dat is 7/10 van de hele figuur. | Opmerking bij het nakijken: De vraag verkeerd lezen en de gekleurde breuk 3/10 opschrijven levert 0 punten op.","fill","Vragen naar het niet-gekleurde deel in plaats van het gekleurde deel",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"In welke van de volgende figuren stelt het gekleurde deel 1/3 van de hele figuur voor?","Figuur B",["Figuur A","Figuur C","Figuur D"],"Voor een breuk moet het geheel in gelijke delen zijn verdeeld. Alleen Figuur B is verdeeld in 3 gelijke delen met 1 deel gekleurd. | Opmerking bij het nakijken: Ken punten toe voor Figuur B.","mc","Voorwaarde van gelijke delen voor een geldige breuk",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"In een lade liggen 5 sterrenstickers en 8 maanstickers. Welk deel van alle stickers zijn sterrenstickers? ______ (Geef je antwoord als breuk)","5/13",[],"Er zijn in totaal 5 + 8 = 13 stickers, dus sterrenstickers vormen 5/13 van alle stickers. | Opmerking bij het nakijken: 8 als noemer gebruiken (5/8) levert 0 punten op.","fill","Deel van een totale verzameling (eerst optellen voor de noemer)",null],[1,"Welke van de volgende vergelijkingen van breuken is juist?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Bij breuken met dezelfde teller geldt: hoe kleiner de noemer, hoe groter de breuk, dus 3/5 > 3/11 is juist. De ongelijkheidstekens bij de andere drie opties staan allemaal verkeerd om. | Opmerking bij het nakijken: Ken punten toe voor 3/5 > 3/11.","mc","Zelfde teller: grotere noemer betekent kleinere breuk",null],[1,"Zet de volgende breuken in oplopende volgorde (alles moet goed zijn): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"De tellers zijn allemaal gelijk (4). Hoe groter de noemer, hoe kleiner de breuk, dus 4/11 < 4/7 < 4/5. | Opmerking bij het nakijken: Alles moet goed zijn.","fill","Breuken met dezelfde teller ordenen; alles-of-niets",null],[2,"Vul een passend heel getal tussen de haakjes in zodat \"5 / ( ___ ) > 5 / 9\" klopt (het moet een echte breuk zijn): ______","6, 7 of 8 (één van deze)",[],"Met dezelfde teller 5 moet de noemer kleiner zijn dan 9 om groter te zijn dan 5/9. Om een echte breuk te blijven, moet de noemer groter zijn dan 5, dus 6, 7 of 8 zijn allemaal juist. | Opmerking bij het nakijken: Ken punten toe voor 6, 7 of 8; getallen >= 9 leveren 0 punten op.","fill","Een geldige noemer vinden voor breuken met dezelfde teller",null],[1,"De twee stroken papier van gelijke lengte hieronder stellen hetzelfde geheel voor. Schrijf de gelijkwaardige breuk op aan de hand van de gekleurde delen: 4/6 = ( ___ ) / 3.","2",[],"De gekleurde lengtes van de twee stroken zijn precies gelijk: de bovenste strook toont 4/6 en de onderste strook toont 2/3, dus 4/6 = 2/3. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Gelijkwaardige breuken herkennen uit strookdiagrammen",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Een bloemist heeft 24 tulpen, waarvan 5/8 rood is. Hoeveel rode tulpen zijn er? ______","15",[],"Verdeel 24 tulpen in 8 gelijke groepjes: 24 ÷ 8 = 3 tulpen per groepje. Rode tulpen vormen 5 groepjes: 3 × 5 = 15 tulpen. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Een breukdeel van een aantal voorwerpen berekenen",null],[3,"Een doos chocolaatjes bevat 20 stuks. Pure chocolaatjes vormen 2/5 van de hele doos, en witte chocolaatjes vormen 3/4 van \"de rest\". Hoeveel witte chocolaatjes zijn er? ______","9",[],"Pure chocolaatjes: 20 ÷ 5 × 2 = 8 stuks. Overgebleven chocolaatjes: 20 - 8 = 12 stuks. Witte chocolaatjes zijn 3/4 van de rest: 12 ÷ 4 × 3 = 9 stuks. | Opmerking bij het nakijken: 3/4 van 20 (15 stuks) berekenen door \"de rest\" over het hoofd te zien levert 0 punten op.","fill","Tweestapsvalkuil \"breuk van de rest\"",null],[3,"Marcus at 1/2 van zijn pizza, en Chloe at ook 1/2 van haar pizza. Moeten de hoeveelheden pizza die ze aten gelijk zijn?","Niet per se; het hangt ervan af of de twee oorspronkelijke pizza's even groot waren",["Ja, ze moeten gelijk zijn want 1/2 = 1/2","Marcus at meer","Chloe at meer"],"Een breuk stelt een deel van een geheel voor. Als de twee oorspronkelijke pizza's (de gehelen) verschillend van grootte zijn, is 1/2 van elke pizza in werkelijkheid anders van grootte. | Opmerking bij het nakijken: Kernvraag over het begrip dat breuken van verschillende gehelen afhangen.","mc","Dezelfde breuk van verschillende gehelen kan niet direct in grootte worden vergeleken",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Bij het optellen van breuken met dezelfde noemer laat je de noemer 11 staan en tel je de tellers op: 3 + 2 + 4 = 9, dat geeft 9/11. | Opmerking bij het nakijken: De noemers optellen tot 9/33 levert 0 punten op.","fill","Breuken met dezelfde noemer optellen (nooit noemers optellen)",null],[2,"Een oudere broer kocht een pizza om te delen met zijn jongere zus. Ze aten \"elk\" 2/7 van de pizza op. Welk deel van de pizza is er nog over?","3/7 van een pizza",[],"\"Elk 2/7 opeten\" betekent twee keer 2/7 aftrekken.\nPizza over: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (van een pizza)\nEr is nog 3/7 van de pizza over. | Opmerking bij het nakijken: Slechts één keer 2/7 aftrekken (\"elk\" missen) levert 0 punten op.","word","Gelijknamige breuken aftrekken van 1 geheel; verborgen \"elk\" (twee porties)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Laat de gemeenschappelijke noemer 15 staan en trek de tellers van elkaar af: 13 - 6 = 7, dat geeft 7/15. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Aftrekken van breuken met dezelfde noemer",null],[1,"Hayden heeft 5/12 uur gejogd en daarna 7/12 uur touwtjespringen gedaan. Hoeveel uur heeft hij in totaal gesport?","1 uur",[],"Totale sporttijd: 5/12 + 7/12 = 12/12 = 1 (uur)\nHij heeft in totaal 1 uur gesport. | Opmerking bij het nakijken: 12/12 moet worden vereenvoudigd tot 1 uur voor de volle punten.","word","Som van breuken die samen 1 heel uur vormen",null]],"MATH-P3-08-MMKM":[[2,"Eenheden omrekenen: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, dus 6000 + 35 = 6035 m; 1 kg = 1000 g, dus 4000 + 8 = 4008 g; 1 cm = 10 mm, dus 70 ÷ 10 = 7 cm. | Opmerking bij het nakijken: 1 punt per open plek; 635 bij (a) of 408 / 48 bij (b) levert 0 punten op.","fill","Valkuil met nullen ertussenin bij omrekenen met factor 1000",null],[1,"Vul de open plekken in met passende maateenheden (mm / cm / m / km / g / kg):\n(a) De dikte van een munt van $10 is ongeveer 3 ______;\n(b) De totale lengte van de Hongkong-Zhuhai-Macao-brug is ongeveer 55 ______;\n(c) Het gewicht van een leerling in groep 5 is ongeveer 28 ______.","(a) mm; (b) km; (c) kg",[],"De dikte van een munt is heel klein en wordt gemeten in millimeters (mm); de lengte van een zeebrug wordt gemeten in kilometers (km); het gewicht van een leerling wordt gemeten in kilogrammen (kg). | Opmerking bij het nakijken: 1 punt per open plek; standaard metrische eenheden moeten worden gebruikt.","fill","Gevoel voor alledaagse maateenheden",null],[2,"Welke van de volgende lengtes is het langst?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Zet alles om naar meters om te vergelijken: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Dus 3 km 450 m is het langst. | Opmerking bij het nakijken: Ken punten toe voor 3 km 450 m.","mc","Lengtes vergelijken in samengestelde eenheden",null],[2,"Bekijk de tekening van de liniaal (elk groot streepje is 1 cm; elk klein streepje is 1 mm):\n(a) De markeerstift is ______ mm lang; (b) De paperclip is ______ mm korter dan de markeerstift.","(a) 72; (b) 45",[],"Lengte van de markeerstift = 82 - 10 = 72 mm; lengte van de paperclip = 82 - 55 = 27 mm; verschil = 72 - 27 = 45 mm. | Opmerking bij het nakijken: 1 punt per open plek; vergeten de beginwaarde af te trekken of in cm antwoorden levert 0 punten op.","fill","Beginpunt ongelijk aan nul op de liniaal; aflezing in cm omzetten naar mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Markeerstift","startMm":10,"endMm":82},{"name":"Paperclip","startMm":55,"endMm":82}]}],[1,"Welk meetinstrument is het meest geschikt om de dikte van een gum nauwkeurig te meten?","Centimeterliniaal",["Meetwiel","Meetlint","Meterlat"],"Een gum is slechts enkele tot ruim tien millimeter dik. Een centimeterliniaal heeft fijne millimeterstreepjes en is het meest geschikt. | Opmerking bij het nakijken: Ken punten toe voor Centimeterliniaal.","mc","Het juiste meetinstrument kiezen voor een kleine dikte",null],[1,"Bekijk de routekaart met afstanden (in km): Er zijn twee routes van de Woonwijk naar het Zwembad — via de Bushalte (4 km + 5 km), of via het Park (6 km + 4 km). Papa rijdt van de Woonwijk naar het Zwembad. De kortste afstand is ______ km.","9",[],"Via Bushalte: 4 + 5 = 9 km; via Park: 6 + 4 = 10 km; de kortste afstand is 9 km. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Meerdere routeafstanden vergelijken om het kortste pad te vinden",{"kind":"route_distance_map","nodes":["Woonwijk","Bushalte","Park","Zwembad"],"edges":[["Woonwijk","Bushalte",4],["Bushalte","Zwembad",5],["Woonwijk","Park",6],["Park","Zwembad",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, dus 800 + 60 = 860 cm; 1 km = 1000 m, dus 35 × 1000 = 35000 m. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Samengestelde eenheden (m en cm) en km omrekenen naar enkele eenheden",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (alles moet goed zijn)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Opmerking bij het nakijken: Alles moet goed zijn.","fill","Enkele gewichtseenheid omrekenen naar samengestelde eenheden",null],[1,"Een papaja weegt 1680 g. Die is 1450 g lichter dan een watermeloen. Hoeveel gram weegt de watermeloen?","3130 g",[],"De papaja is lichter dan de watermeloen, dus de watermeloen is zwaarder.\nGewicht van de watermeloen: 1680 + 1450 = 3130 (g)\nDe watermeloen weegt 3130 g. | Opmerking bij het nakijken: Aftrekken bij het zien van het woord \"lichter\" levert 0 punten op.","word","Omgekeerde gewichtsvergelijking (lichter dan)",null],[3,"Bekijk de tekening van de weegschaal in balans. Elke peer weegt ______ g.","120",[],"Totale massa van de gewichtjes = 200 + 100 + 50 + 10 = 360 g; elke peer weegt 360 ÷ 3 = 120 g. | Opmerking bij het nakijken: Het totaalgewicht 360 g geven zonder te delen door 3 levert 0 punten op.","fill","Gewichtjes op een balans optellen en daarna delen om het gewicht per stuk te vinden",{"kind":"balance_scale","left":[{"item":"Peer","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Volgens de tekening van de balans is het gewicht van 1 ▲ gelijk aan het gewicht van ______ ■.","4",[],"2 ▲ = 8 ■, dus 1 ▲ = 8 ÷ 2 = 4 ■. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Gelijkwaardige gewichtsvervanging met symbolen op een balans",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Een blik maancakes (inclusief het blik) weegt 1 kg 250 g op een weegschaal. Gegeven dat het lege blik 380 g weegt, is het nettogewicht van de maancakes erin ______ g.","870",[],"1 kg 250 g = 1250 g; nettogewicht van de maancakes = 1250 - 380 = 870 g. | Opmerking bij het nakijken: Reken samengestelde eenheden eerst om naar grammen voordat je aftrekt.","fill","Brutogewicht min gewicht van de lege verpakking",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Opmerking bij het nakijken: Elk onderdeel moet volledig juist zijn; 805 of 85 voor (a) levert 0 punten op.","fill","Dubbele nullen ertussenin bij het omrekenen van L naar mL",null],[1,"Vul de open plekken in met passende inhoudsmaten (L / mL):\n(a) Een pakje citroenthee bevat ongeveer 250 ______;\n(b) De inhoud van een gewone soeppan is ongeveer 4 ______;\n(c) De inhoud van een waterkoker is ongeveer 2000 ______.","(a) mL; (b) L; (c) mL",[],"Een pakje drinken wordt gemeten in mL; een soeppan bevat ongeveer 4 L; 2000 mL is gelijk aan 2 L, wat past bij een waterkoker (2000 L zou veel te groot zijn). | Opmerking bij het nakijken: 1 punt per open plek; (c) gebruikt opzettelijk 2000 om het koppelen van getalgrootte en eenheid te testen.","fill","Standaard inhoudsmaten (L / mL) met gevoel voor getal en eenheid",null],[1,"Welke van de volgende alledaagse voorwerpen heeft een inhoud van meer dan 1 L?","Emmer",["Koffiekopje","Blikje frisdrank","Rijstkom"],"Een koffiekopje, een blikje frisdrank (ongeveer 330 mL) en een rijstkom bevatten allemaal minder dan 1 L; een emmer bevat ongeveer 8–10 L, wat meer is dan 1 L. | Opmerking bij het nakijken: Ken punten toe voor Emmer.","mc","Alledaags besef van vergelijking met 1 L inhoud",null],[1,"Bekijk de tekening van de maatbeker van 500 mL (elke grote verdeling is 100 mL, verdeeld in 2 kleine streepjes van elk 50 mL). Er zit ______ mL water in de maatbeker.","350",[],"300 mL plus 1 kleine verdeling (50 mL) = 350 mL. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Kleine schaalverdelingen aflezen op een maatbeker",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Een kan en een thermosfles worden elk tot de rand gevuld met water, en al het water wordt in maatbekers gegoten. Het verschil in inhoud tussen de kan en de thermosfles is ______ mL.","750",[],"Inhoud van de kan = 1400 mL; inhoud van de thermosfles = 650 mL; verschil = 1400 - 650 = 750 mL. | Opmerking bij het nakijken: Let goed op de verschillende maximumschalen en maatstreepjes van de twee maatbekers.","fill","Aflezingen aftrekken van twee maatbekers met verschillende schalen",{"kind":"measuring_cup_compare","cupA":{"name":"Kan","maxMl":2000,"waterMl":1400},"cupB":{"name":"Thermosfles","maxMl":1000,"waterMl":650}}],[1,"Een grote emmer wordt tot de rand gevuld met water en al het water wordt in twee maatbekers van 2 L gegoten. De eerste maatbeker is helemaal vol en het waterniveau in de tweede maatbeker staat bij het streepje van 800 mL. De inhoud van de grote emmer is ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Opmerking bij het nakijken: \"2 L 800 mL\" antwoorden in plaats van omrekenen naar de gevraagde eenheid \"mL\" kost punten.","fill","Totale inhoud over meer dan één maatbeker",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"Met 1 L vruchtensap kunnen 4 identieke glazen helemaal worden gevuld. De inhoud van elk glas is ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Gelijke verdeling van 1 L inhoud",null],[3,"Beker P, die een inhoud heeft die \"kleiner is dan 1 L\", wordt gevuld met water en al het water wordt in een lege kan Q gegoten. Kan Q zit nog steeds niet vol. Welke van de volgende conclusies \"moet juist zijn\"?","De inhoud van beker P is kleiner dan die van kan Q",["De inhoud van kan Q is groter dan 1 L","De inhoud van kan Q is kleiner dan 1 L","Beker P en kan Q hebben dezelfde inhoud"],"Omdat al het water uit P kan Q niet kan vullen, moet de inhoud van Q groter zijn dan die van P (dus P is kleiner). Q kan echter 800 mL zijn (kleiner dan 1 L) of 1500 mL (groter dan 1 L), dus geen van beide vergelijkingen met 1 L is zeker. | Opmerking bij het nakijken: Klassieke logische redeneervalkuil van hoog niveau.","mc","Logische gevolgtrekking wanneer een bak niet helemaal gevuld wordt",null],[1,"Een fles sinaasappelsap bevat 2 L. Ethan dronk er 450 mL van op. Hoeveel milliliter sinaasappelsap zit er nog in de fles?","1550 mL",[],"2 L = 2000 mL.\nOvergebleven sinaasappelsap: 2000 - 450 = 1550 (mL)\nEr zit nog 1550 mL sinaasappelsap in de fles. | Opmerking bij het nakijken: 2 L niet omrekenen naar 2000 mL en 450 - 2 uitrekenen levert 0 punten op.","word","L en mL gelijkmaken vóór het aftrekken",null]],"MATH-P3-09-TIME24":[[1,"Als de secondewijzer op een wijzerplaat 60 kleine streepjes vooruitgaat (1 heel rondje), hoeveel tijd is er dan verstreken?","1 minuut",["1 seconde","1 uur","60 minuten"],"1 klein streepje voor de secondewijzer is 1 seconde, dus 60 kleine streepjes is 60 seconden = 1 minuut. | Opmerking bij het nakijken: Ken punten toe voor 1 minuut.","mc","Secondewijzer die 1 heel rondje draait is gelijk aan 1 minuut",null],[1,"Cyrus begon zijn veters te strikken toen de stopwatch `00:14` aangaf en was klaar toen hij `00:41` aangaf. Hij deed er ______ seconden over om zijn veters te strikken.","27",[],"41 - 14 = 27 seconden. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Verstreken seconden op een stopwatch",null],[1,"Welke van de volgende tijden is hetzelfde als `21:08` in de 24-uursnotatie?","9:08 's avonds",["9:08 's ochtends","1:08 's middags","11:08 's avonds"],"21 - 12 = 9, dat is in de avond, dus het is 9:08 's avonds. | Opmerking bij het nakijken: Ken punten toe voor 9:08 's avonds.","mc","24-uursnotatie omzetten naar 12-uursnotatie",null],[2,"Schrijf de volgende tijden in de \"24-uursnotatie\" (alles moet goed zijn):\n(a) 4:05 's middags = ______;\n(b) 12:25 's nachts (na middernacht) = ______;\n(c) 12:30 's middags = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Tel 12 op bij 4 uur 's middags om 16:05 te krijgen; 12:25 's nachts (na middernacht) schrijf je in de 24-uursnotatie als 00:25; 12:30 's middags blijft 12:30 zonder er 12 bij op te tellen. | Opmerking bij het nakijken: Alles moet goed zijn; 12:25 bij (b), of 24:30 / 00:30 bij (c) levert 0 punten op.","fill","Omrekeningen rond middernacht 00:xx en middag 12:xx; alles-of-niets",null],[1,"Een buurtbibliotheek is geopend van `09:30` tot `20:30`. Hoeveel uur is de bibliotheek op een dag geopend? ______ uur","11",[],"20:30 min 09:30 = 11 uur. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Totale openingstijd over de middag heen",null],[1,"De vertrektijden van de veerboot van Central naar Lamma Island zijn: `07:15, 07:45, 08:15, 08:45`. Er vertrekt elke ______ minuten een veerboot. De volgende veerboot vertrekt om ______ (geef je antwoord in de 24-uursnotatie).","30, 09:15",[],"Opeenvolgende veerboten varen om de 30 minuten; 08:45 plus 30 minuten is 09:15. | Opmerking bij het nakijken: 1 punt per open plek; de 24-uursnotatie moet met 4 cijfers worden geschreven (09:15).","fill","Dienstregeling van een veerboot met vast interval",null],[2,"De dienstregeling van de luchthavenbus is: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) De tussentijd tussen de bussen van `21:18` en `22:05` is ______ minuten;\n(b) Papa komt om 9:25 's avonds bij de bushalte aan. Hij moet minstens ______ minuten wachten op de volgende bus.","(a) 47; (b) 40",[],"(a) Van 21:18 tot 22:00 is 42 minuten, plus 5 minuten geeft 47 minuten; (b) 9:25 's avonds is 21:25, dus papa heeft de bus van 21:18 gemist en moet wachten op de bus van 22:05: 35 + 5 = 40 minuten. | Opmerking bij het nakijken: 1 punt per open plek; reken voor (b) om naar de 24-uursnotatie en zie dat de bus van 21:18 al vertrokken is.","fill","Tussentijd in busdienstregeling over het hele uur heen en wachttijdberekening",null],[2,"Een film duurt 1 uur en 50 minuten en eindigt om `15:20`. Hoe laat begon de film in de 12-uursnotatie (vermeld 's ochtends of 's middags)? ______ (Alles moet goed zijn)","1:30 's middags",[],"15:20 min 1 uur 50 minuten = 13:30, wat 1:30 's middags is in de 12-uursnotatie. | Opmerking bij het nakijken: Alles moet goed zijn; \"'s middags\" weglaten of niet omrekenen naar de 12-uursnotatie levert 0 punten op.","fill","Terugrekenen om de begintijd in 12-uursnotatie te vinden",null],[3,"Een nachtbus vertrekt vanuit de stad om `23:35` en de rit duurt 50 minuten. Hoe laat komt de bus aan bij het eindstation? ______ (Geef je antwoord in de 24-uursnotatie)","00:25",[],"23:35 plus 25 minuten bereikt middernacht 00:00, plus de overige 25 minuten geeft 00:25. | Opmerking bij het nakijken: 24:25 schrijven levert 0 punten op volgens de 24-uursnotatie (00:00–23:59).","fill","Tijdsberekening in 24-uursnotatie over middernacht heen",null],[1,"(a) 2026 is een gewoon jaar. Februari van dat jaar heeft ______ dagen; (b) De eerste dag van elke week is ______.","(a) 28; (b) zondag",[],"Februari heeft 28 dagen in een gewoon jaar; in dit leerplan is de eerste dag van de week zondag. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Gewoon jaar versus schrikkeljaar en eerste dag van de week",null]],"MATH-P3-13-PARALLEL":[[1,"Welke hoofdletters onder `E  H  K  M  V  Z` bevatten \"evenwijdige lijnen\"? ______ (Alles moet goed zijn)","E, H, M, Z",[],"E heeft drie evenwijdige horizontale lijnen; H heeft twee evenwijdige verticale lijnen; M heeft twee evenwijdige buitenste zijden; Z heeft een evenwijdige boven- en onderlijn; K en V hebben geen evenwijdige lijnen. | Opmerking bij het nakijken: Alles moet goed zijn.","fill","Evenwijdige lijnen herkennen in letters; alles-of-niets",null]],"MATH-P3-15-TRIS":[[1,"Een stuk wol van 24 cm wordt in drie gelijke stukken geknipt. Als je deze drie stukken met de uiteinden tegen elkaar legt, welk soort driehoek ontstaat er dan?","Gelijkzijdige driehoek",["Rechthoekige driehoek","Ongelijkzijdige driehoek","Gelijkbenige rechthoekige driehoek"],"In 3 gelijke stukken knippen geeft drie zijden van elk 8 cm. Een driehoek met drie gelijke zijden is een gelijkzijdige driehoek. | Opmerking bij het nakijken: Ken punten toe voor Gelijkzijdige driehoek.","mc","Een draad in drie gelijke stukken knippen om een driehoek te vormen",null],[1,"Bekijk de vier driehoeken.\n(a) Gelijkbenige rechthoekige driehoek: ______; (b) Ongelijkzijdige driehoek: ______; (c) Gelijkzijdige driehoek: ______.","(a) B; (b) C; (c) A",[],"B heeft twee gelijke zijden en één rechte hoek; C heeft drie zijden die allemaal verschillend van lengte zijn; A heeft drie gelijke zijden. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Driehoeken classificeren waaronder gelijkbenig rechthoekig en inclusieve definities",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Welk van de volgende drietallen rietjes \"kan geen\" driehoek vormen?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"De som van de twee kortste zijden van een driehoek moet groter zijn dan de langste zijde. Bij 3 cm, 4 cm, 8 cm geldt 3 + 4 = 7 < 8, dus ze kunnen geen driehoek vormen. | Opmerking bij het nakijken: Ken punten toe voor 3 cm, 4 cm, 8 cm.","mc","Driehoeksongelijkheid: som van twee zijden > derde zijde",null],[3,"Als je een vierkant langs een van de diagonalen doorknipt, ontstaan er twee driehoeken van welk type?","Gelijkbenige rechthoekige driehoeken",["Gelijkzijdige driehoeken","Ongelijkzijdige rechthoekige driehoeken","Stomphoekige driehoeken"],"Een vierkant heeft vier gelijke zijden en vier rechte hoeken. Langs een diagonaal knippen geeft twee driehoeken, elk met twee gelijke zijden die een rechte hoek vormen, dat wil zeggen gelijkbenige rechthoekige driehoeken. | Opmerking bij het nakijken: Ken punten toe voor Gelijkbenige rechthoekige driehoeken; een rechthoek langs een diagonaal knippen geeft ongelijkzijdige rechthoekige driehoeken.","mc","Een vierhoek langs de diagonaal doorknippen in twee congruente driehoeken",null]],"MATH-P3-14-QUADS2":[[1,"De figuur hiernaast is een parallellogram ABCD met AB = 7 cm en BC = 5 cm (niet op schaal getekend). Zonder een liniaal te gebruiken is de lengte van AD ______ cm en de lengte van CD ______ cm.","5, 7",[],"Overstaande zijden van een parallellogram zijn even lang, dus AD = BC = 5 cm en CD = AB = 7 cm. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Overstaande zijden van een parallellogram zijn gelijk",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Bekijk de volgende vierhoeken (alles moet goed zijn):\n(a) Alle parallellogrammen: ______;\n(b) Parallellogrammen zonder rechte hoeken: ______;\n(c) Vierhoek met slechts één paar evenwijdige overstaande zijden (trapezium): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Volgens de inclusieve indeling hebben vierkanten, rechthoeken en ruiten allemaal twee paar evenwijdige overstaande zijden en zijn het dus parallellogrammen. Daarvan hebben C en E geen rechte hoeken; trapezium D heeft slechts één paar evenwijdige overstaande zijden. | Opmerking bij het nakijken: Elk onderdeel moet volledig juist zijn; vierkant A, rechthoek B of ruit E weglaten bij (a) levert 0 punten op.","fill","Inclusieve hiërarchie: vierkanten, rechthoeken en ruiten zijn parallellogrammen",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Een gelijkbenig trapezium heeft een bovenzijde van 4 cm, één been van 5 cm en een onderzijde die 3 keer zo lang is als de bovenzijde. Het andere been is ______ cm lang en de onderzijde is ______ cm lang.","5, 12",[],"De twee benen van een gelijkbenig trapezium zijn even lang, dus het andere been is 5 cm; onderzijde = 4 × 3 = 12 cm. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Gelijke benen van een gelijkbenig trapezium plus veelvoud voor de onderzijde",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"De juf geeft Kylie twee geo-strips van 8 cm en twee geo-strips van 5 cm. Welke vierhoek kan ze \"niet\" maken door deze vier geo-strips aan de uiteinden aan elkaar te verbinden?","Ruit",["Rechthoek","Parallellogram","Vlieger"],"Alle vier de zijden van een ruit moeten even lang zijn, terwijl deze strips twee verschillende lengtes hebben (8 cm en 5 cm), dus er kan geen ruit mee worden gevormd. | Opmerking bij het nakijken: Ken punten toe voor Ruit.","mc","Vierhoeken vormen met 4 geo-strips",null],[2,"Op een spijkerbord van 5×5 worden drie hoekpunten A(1,3), B(3,3) en C(2,1) verbonden tot twee zijden AB en AC. Om met twee rechte lijnen een parallellogram ABDC af te maken, op welk roosterpunt moet het vierde hoekpunt D worden geplaatst? (Verschuif horizontaal evenveel eenheden)","(4, 1) (2 eenheden rechts van C)",[],"Zijde AB gaat 2 eenheden naar rechts van (1,3) naar (3,3). De overstaande zijde CD moet evenwijdig en gelijk zijn aan AB, dus 2 eenheden naar rechts vanaf C(2,1) geeft D(4,1). | Opmerking bij het nakijken: Ken punten toe voor het tekenen van D(4,1) en het verbinden van de lijnen met een liniaal op het spijkerbord/werkblad.","fill","Een hoekpunt van een parallellogram aanvullen op een spijkerbord / rooster",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Een 3D-figuur heeft in totaal 7 vlakken. Welke van de volgende namen \"zou\" het kunnen hebben?","Vijfzijdig prisma",["Vierzijdige piramide","Vijfzijdige piramide","Zeszijdig prisma"],"Een vijfzijdig prisma heeft 5 + 2 = 7 vlakken (een zeszijdige piramide heeft ook 6 + 1 = 7 vlakken). Een vierzijdige piramide heeft 5 vlakken, een vijfzijdige piramide heeft 6 vlakken en een zeszijdig prisma heeft 8 vlakken. | Opmerking bij het nakijken: Ken punten toe voor Vijfzijdig prisma.","mc","Een prisma of piramide herkennen aan het totale aantal vlakken",null],[1,"Een 3D-figuur heeft in totaal 8 vlakken: (a) als het een piramide is, dan is het een ______ piramide; (b) als het een prisma is, dan is het een ______ prisma.","(a) zevenzijdige; (b) zeszijdig",[],"Aantal zijden van het grondvlak van een piramide = vlakken - 1 = 7 (zevenzijdige piramide); aantal zijden van het grondvlak van een prisma = vlakken - 2 = 6 (zeszijdig prisma). | Opmerking bij het nakijken: 1 punt per open plek.","fill","Onderscheid maken tussen regels voor het aantal vlakken bij prisma's en piramides",null],[1,"Welke van de volgende 3D-figuren heeft \"helemaal geen gebogen oppervlakken\"?","Driezijdig prisma",["Cilinder","Kegel","Bol"],"Een cilinder, kegel en bol hebben allemaal gebogen oppervlakken; een driezijdig prisma bestaat uit 2 driehoeken en 3 rechthoeken, wat allemaal platte vlakken zijn. | Opmerking bij het nakijken: Ken punten toe voor Driezijdig prisma.","mc","Onderscheid maken tussen gebogen oppervlakken en platte vlakken bij 3D-figuren",null],[1,"Het grondvlak van een zevenzijdige piramide is een ______, en deze heeft ______ driehoekige zijvlakken.","zevenhoek, 7",[],"Een n-zijdige piramide heeft een n-hoek als grondvlak en n driehoekige zijvlakken, dus een zevenzijdige piramide heeft een zevenhoek als grondvlak en 7 driehoekige zijvlakken. | Opmerking bij het nakijken: 1 punt per open plek.","fill","De vorm van het grondvlak en de zijvlakken van een piramide benoemen",null],[1,"Een vierkant heeft ______ paar evenwijdige overstaande zijden, ______ gelijke zijden en ______ rechte hoeken.","2, 4, 4",[],"Een vierkant heeft 2 paar evenwijdige overstaande zijden, 4 gelijke zijden en 4 rechte hoeken. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Eigenschappen van vierkanten en rechthoeken",null],[2,"Een \"cilindervormig\" frisdrankblikje wordt rechtop op een wit vel papier gezet en langs de onderkant omgetrokken. Welke 2D-figuur wordt er getekend?","Cirkel",["Vierkant","Rechthoek","Ovaal"],"Beide grondvlakken van een cilinder zijn identieke cirkels, dus langs de onderrand omtrekken geeft een cirkel. | Opmerking bij het nakijken: Ken punten toe voor Cirkel.","mc","Een 2D-figuur afleiden door het grondvlak van een 3D-figuur om te trekken",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie keek oorspronkelijk naar het oosten. Nadat ze twee rechte hoeken naar links draait, welke windrichting ligt dan \"achter haar\"?","Oost",["Zuid","West","Noord"],"Als je naar het oosten kijkt en 1 rechte hoek naar links draait, kijk je naar het noorden; 2 rechte hoeken (180°) naar links draaien laat je naar het westen kijken. De vraag vraagt naar de richting achter haar: als ze naar het westen kijkt, ligt het oosten (Oost) achter haar! | Opmerking bij het nakijken: Ken punten toe voor Oost; veel leerlingen zien \"achter haar\" over het hoofd en kiezen per ongeluk West.","mc","Dubbele valkuil: twee rechte hoeken naar links draaien en daarna vragen naar de richting erachter",null],[2,"Bekijk de buurtkaart (Let op: de noordpijl wijst naar \"links\"!):\n[Bovenste rij: Aanlegsteiger, Fontein, Minibushalte | Middelste rij: Buurtwinkel, Park, Toilet | Onderste rij: Taxistandplaats, School, Postkantoor]\n(a) De Fontein ligt ten ______ van het Park;\n(b) De Buurtwinkel ligt ten ______ van het Park;\n(c) Het Toilet ligt ten ______ van het Park.","(a) oosten; (b) noorden; (c) zuiden",[],"Omdat de noordpijl naar links wijst (Links = Noord, Rechts = Zuid, Boven = Oost, Onder = West): de Fontein ligt boven het Park (oosten); de Buurtwinkel ligt links van het Park (noorden); het Toilet ligt rechts van het Park (zuiden). | Opmerking bij het nakijken: 1 punt per open plek; aannemen dat \"boven is noord\" maakt elk antwoord fout!","fill","Windrichtingen heroriënteren wanneer Noord naar links wijst",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Aanlegsteiger","Fontein","Minibushalte"],["Buurtwinkel","Park","Toilet"],["Taxistandplaats","School","Postkantoor"]]}],[1,"Hillary staat met haar gezicht naar het zuiden, en haar jongere nichtje staat links van haar. Haar nichtje staat ten ______ van Hillary.","oosten",[],"Als je naar het zuiden kijkt, is het oosten links, het westen rechts en het noorden achter je. | Opmerking bij het nakijken: Ken punten toe voor het juiste antwoord.","fill","Links/rechts windrichtingen bepalen als je naar het zuiden kijkt",null]],"MATH-P3-17-BARCHART":[[1,"Bekijk het horizontale staafdiagram \"Favoriete opendagprogramma's van leerlingen in groep 5\" (elk vakje stelt 2 leerlingen voor): Zang 12, Toneel 24, Goochelen 18, Dans 16.\n(a) Het aantal leerlingen dat van Toneel houdt is ______ keer het aantal dat van Zang houdt;\n(b) Er houden ______ meer leerlingen van Goochelen dan van Dans;\n(c) In totaal hebben ______ leerlingen van groep 5 gestemd.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 keer; (b) 18 - 16 = 2 leerlingen; (c) 12 + 24 + 18 + 16 = 70 leerlingen. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Horizontaal staafdiagram met 1 vakje = 2 leerlingen en meervoudige vergelijking",{"kind":"bar_chart","orientation":"horizontal","title":"Favoriete opendagprogramma's van leerlingen in groep 5","unitPerGrid":2,"items":[{"label":"Zang","value":12},{"label":"Toneel","value":24},{"label":"Goochelen","value":18},{"label":"Dans","value":16}]}],[2,"Volgens het staafdiagram \"Favoriete reisbestemmingen van leerlingen in klas 3C\" (1 stem per leerling: Japan 10, Zuid-Korea 5, Taiwan 6, Singapore 5):\n(a) Welke twee bestemmingen hebben hetzelfde aantal stemmen? (Alles moet goed zijn) ______ en ______;\n(b) Gegeven dat klas 3C in totaal 30 leerlingen heeft, hebben die dag ______ leerlingen niet gestemd.","(a) Zuid-Korea, Singapore; (b) 4",[],"(a) Zuid-Korea en Singapore hebben allebei 5 stemmen; (b) Totaal aantal stemmen = 10 + 5 + 6 + 5 = 26 leerlingen, dus 30 - 26 = 4 leerlingen hebben niet gestemd. | Opmerking bij het nakijken: (a) Alles moet goed zijn; (b) tel alle 4 de staven op en trek het af van 30.","fill","Aantal afwezigen berekenen uit klastotaal min stemmen; gelijke waarden (alles-of-niets)",{"kind":"bar_chart","orientation":"vertical","title":"Favoriete reisbestemmingen van leerlingen in klas 3C","unitPerGrid":1,"items":[{"label":"Japan","value":10},{"label":"Zuid-Korea","value":5},{"label":"Taiwan","value":6},{"label":"Singapore","value":5}]}],[1,"Bekijk het staafdiagram \"Gisteren verkochte drankjes in de schoolkantine\" (elk vakje stelt 5 pakjes voor): Verse melk 25, Sojamelk 35, Sinaasappelsap 15, Water 40.\n(a) Het totaal verkochte aantal pakjes van ______ en ______ is gelijk aan de verkoop van Water (alles moet goed zijn);\n(b) Het verschil tussen het meest verkochte en het minst verkochte drankje is ______ pakjes.","(a) Verse melk, Sinaasappelsap; (b) 25",[],"(a) Verse melk (25) + Sinaasappelsap (15) = 40 pakjes, gelijk aan Water (40 pakjes); (b) 40 - 15 = 25 pakjes. | Opmerking bij het nakijken: (a) Alles moet goed zijn.","fill","Staafdiagram met 1 vakje = 5 eenheden en som van twee staven gelijk aan een andere",{"kind":"bar_chart","orientation":"vertical","title":"Gisteren verkochte drankjes in de schoolkantine","unitPerGrid":5,"items":[{"label":"Verse melk","value":25},{"label":"Sojamelk","value":35},{"label":"Sinaasappelsap","value":15},{"label":"Water","value":40}]}],[2,"De schoolregels bepalen dat er voor een naschoolse activiteit alleen een extra groep wordt geopend als het aantal inschrijvingen \"meer dan 15 leerlingen\" is. Volgens het staafdiagram (elk vakje stelt 2 leerlingen voor): Koor 14, Wiskundeolympiade 18, Zwemmen 15 (7 en een half vakje), Dans 22. Welke activiteiten openen een extra groep? (Alles moet goed zijn)","Wiskundeolympiade, Dans",[],"\"Meer dan 15 leerlingen\" geldt niet voor Zwemmen, dat precies 15 leerlingen heeft. Daarom komen alleen Wiskundeolympiade (18) en Dans (22) in aanmerking. | Opmerking bij het nakijken: Alles moet goed zijn; Zwemmen (15 leerlingen) meenemen levert 0 punten op.","fill","\"Meer dan 15\" sluit 15 uit; halve vakjes aflezen (1 vakje = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Inschrijvingen voor naschoolse activiteiten","unitPerGrid":2,"items":[{"label":"Koor","value":14},{"label":"Wiskundeolympiade","value":18},{"label":"Zwemmen","value":15},{"label":"Dans","value":22}]}],[1,"Enquête over hoe leerlingen van klas 3B naar school gaan: Schoolbus 9, Metro 7, Bus 6, Te voet 5.\n(a) Als 1 icoon 1 leerling voorstelt, moeten er ______ iconen worden getekend voor Schoolbus;\n(b) ______ leerlingen reizen in totaal met het openbaar vervoer (Metro en Bus);\n(c) Een geschikte titel voor dit pictogram is: \"______\".","(a) 9; (b) 13; (c) Hoe leerlingen van klas 3B naar school gaan (elke gelijkwaardige titel)",[],"(a) 9 leerlingen voor Schoolbus betekent 9 iconen; (b) 7 + 6 = 13 leerlingen; (c) De titel moet de doelgroep (leerlingen van klas 3B) en het onderwerp van de enquête (manieren om naar school te gaan) vermelden. | Opmerking bij het nakijken: Exact nakijken voor (a) en (b); trek punten af bij (c) als de doelgroep of het onderwerp ontbreekt.","fill","Een 1-op-1-pictogram opstellen en een goede diagramtitel schrijven",{"kind":"pictogram_1to1","title":"Hoe leerlingen van klas 3B naar school gaan","unitPerIcon":1,"items":[{"label":"Schoolbus","count":9},{"label":"Metro","count":7},{"label":"Bus","count":6},{"label":"Te voet","count":5}]}],[1,"Bekijk het staafdiagram \"In één week geleende boeken uit de bibliotheek\" (elk vakje stelt 10 boeken voor): Verhalenboeken 60, Wetenschapsboeken 40, Stripboeken 80, Naslagwerken 20.\n(a) Het meest geleende type is ______, met ______ boeken;\n(b) Het aantal geleende Stripboeken is ______ keer dat van Naslagwerken.","(a) Stripboeken, 80; (b) 4",[],"(a) Stripboeken heeft de hoogste staaf met 80 boeken; (b) 80 ÷ 20 = 4 keer. | Opmerking bij het nakijken: 1 punt per open plek.","fill","Staafdiagram met 1 vakje = 10 boeken en meervoudige vergelijking",{"kind":"bar_chart","orientation":"vertical","title":"In één week geleende boeken uit de bibliotheek","unitPerGrid":10,"items":[{"label":"Verhalenboeken","value":60},{"label":"Wetenschapsboeken","value":40},{"label":"Stripboeken","value":80},{"label":"Naslagwerken","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "nl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
