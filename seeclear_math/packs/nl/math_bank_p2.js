(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (max. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Noord</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Elke ● staat voor 1 ' + (legendTxt || 'persoon') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Bekijk de kralen op het telraam in het plaatje en schrijf het driecijferige getal op:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Honderdtallen ' + d[0] + ' kralen, tientallen ' + d[1] + ' kralen, eenheden ' + d[2] + ' kralen, samen is dat ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['honderd', 'T', 'E']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'driehonderdvijf', 'driehonderd-nul-vijf', 'driehonderdvijftig', 'vijfendertig'],
        ['608', 'zeshonderdacht', 'zeshonderd-nul-acht', 'zeshonderdtachtig', 'achtenzestig'],
        ['409', 'vierhonderdnegen', 'vierhonderd-nul-negen', 'vierhonderdnegentig', 'negenenveertig'],
        ['702', 'zevenhonderdtwee', 'zevenhonderd-nul-twee', 'zevenhonderdtwintig', 'tweeënzeventig']
      ]);
      return H.mkQ(1, 'Schrijf het driecijferige getal \'' + pack[0] + '\' voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Bij 0 tientallen noem je geen tiental, dus lees je het als \'' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['vijfhonderdzeven', '507', '570', '57', '5007'],
        ['achthonderdveertig', '840', '804', '84', '480'],
        ['negenhonderdtwaalf', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' in cijfers:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zet honderdtallen, tientallen en eenheden op de juiste plek en vul lege plekken met 0: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + a + '\' staat op welke positie?',
        'Honderdtallen', ['Tientallen', 'Eenheden', 'Duizendtallen'],
        'De 3e plek van rechts zijn de honderdtallen, dus ' + a + ' staat voor ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + b + '\' heeft welke waarde?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' staat op de tientallen en betekent ' + b + ' tientallen, dus ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'wordt omsloten door ' + h + ' honderdtallen, ' + t + ' tientallen en ' + u + ' eenheden. Welk getal vormt dit?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Vergelijk \'' + a + '\' en \'' + b + '\': welk getal is groter?',
        String(b), [String(a), 'Even groot', 'Niet te vergelijken'],
        'De honderdtallen zijn gelijk, allebei ' + h + '; vergelijk de tientallen: 5 > 4, dus ' + b + ' is groter.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Vul de getallenrij aan: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Welk getal hoort er in □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Telkens + 50: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Tel terug volgens het patroon: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Welk getal hoort er in □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Telkens - 100, het honderdtal wordt 1 minder: ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Hoeveel is 10 keer \'100\' samen?',
        '1 000', ['100', '110', '10 000'],
        '10 keer honderd is precies duizend (1000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Welk van deze driecijferige getallen is een \'even getal\'?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Kijk naar de eenheden: getallen die eindigen op 0, 2, 4, 6 of 8 zijn even. Alleen ' + even + ' klopt.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Wat zijn het \'grootste driecijferige getal\' en het \'kleinste driecijferige getal\'?',
        '999 en 100', ['999 en 101', '998 en 100', '1000 en 100'],
        'Het kleinste driecijferige getal is 100 en het grootste is 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Gebruik de cijferkaartjes \'0, 4, 7\' elk één keer om het [kleinste driecijferige getal] te maken. Wat is het antwoord? (Let op: op de plek van de honderdtallen mag geen 0 staan!)',
        '407', ['047', '470', '704'],
        'Het honderdtal mag geen 0 zijn, dus kies het kleinste andere cijfer (4) en zet de 0 bij de tientallen: 407!',
        { mode: 'fill', trap: 'Kleinste driecijferige getal: geen 0 als honderdtal' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Gebruik de cijferkaartjes \'2, 5, 8\' elk één keer om het [grootste oneven driecijferige getal] te maken. Wat is het antwoord?',
        '825', ['852', '582', '285'],
        'Voor een oneven getal moet het oneven cijfer 5 bij de eenheden staan. Zet 8 en 2 van groot naar klein ervoor: 825 (852 is even en klopt niet!).',
        { mode: 'fill', trap: 'Grootste oneven getal: eenheid moet oneven zijn' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Begin bij \'' + start + '\' en tel 4 stappen van 1 terug. Op welk getal kom je uit?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Fout bij terugtellen over het honderdtal' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Plaats alle [4 kralen] op een telraam met honderdtallen, tientallen en eenheden. Wat is het \'kleinste driecijferige getal\' dat je kunt maken?',
        '103', ['400', '130', '004'],
        'Voor een driecijferig getal moet er minstens 1 kraal bij de honderdtallen; de overige 3 gaan naar de eenheden voor het kleinste getal: 103!',
        { mode: 'fill', trap: 'Telraam kleinste driecijferige getal: minstens 1 kraal bij honderdtallen' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Zet \'508, 580, 805, 850\' van [groot naar klein] (alles goed voor punten):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Let op de volgorde van \'groot naar klein\': 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Verwissel groot-naar-klein niet met klein-naar-groot' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Tel voor \'' + num + '\'? Hoeveel keer \'10\' zit er [in totaal] in dit getal? (Let op: wissel ook de honderdtallen in voor tientallen!)',
        tens + ' appels', [(tens % 10) + ' appels', Math.floor(tens / 10) + ' appels', num + ' appels'],
        'Elke 100 heeft 10 tientallen, dus ' + num + ' heeft in totaal ' + tens + ' keer 10 (kijk niet alleen naar het cijfer van de tientallen: ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Alleen naar tientallen kijken en honderdtallen vergeten' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Redactiesom) Knutselpapier zit per 50 vel in een pak. De juf heeft 320 vel nodig voor de leerlingen. Hoeveel pakken moet ze minstens kopen en hoeveel vel houdt ze over?',
        'Minstens 7 pakken, 30 vel over', ['Minstens 6 pakken, 20 vel over', 'Minstens 7 pakken, 20 vel over', 'Minstens 8 pakken, 80 vel over'],
        '6 pakken is maar 300 vel (te weinig); 7 pakken is 350 vel (genoeg), en je houdt 350 - 320 = 30 vel over!',
        { mode: 'mc', trap: 'Niet genoeg in hele pakken: 1 pak extra kopen' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Denksommen) Raad een driecijferig getal: ① Het is even; ② Het honderdtal is het grootste cijfer van één cijfer; ③ Het tiental is 2 groter dan de eenheid; ④ De som van de cijfers is 15. Welk getal is dit?',
        '942', ['924', '951', '960'],
        'Het honderdtal is 9, dus tiental + eenheid = 15 - 9 = 6. Het tiental is 2 groter dan de eenheid, dus tiental 4 en eenheid 2 (even). Antwoord: 942!',
        { mode: 'mc', trap: 'Getal afleiden uit meerdere voorwaarden' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Zet onder elkaar vanaf de eenheden en tel op met onthouden: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Bij 10 eenheden 1 tiental onthouden, bij 10 tientallen 1 honderdtal onthouden: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Zet onder elkaar en trek af met lenen: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' = (let op: eenheden onder eenheden!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Eenheden onder eenheden, tientallen onder tientallen: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' honderdtallen plus ' + (b / 100) + ' honderdtallen = ' + ((a + b) / 100) + ' honderdtallen = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Gegeven: ' + a + ' + ' + b + ' = ' + sum + ', hoeveel is dan ' + sum + ' − ' + b + ' ?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Optellen en aftrekken zijn elkaars omgekeerde: de som min één term geeft de andere term ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Een speelgoedauto kost ' + p1 + ' euro en een doos bouwblokken kost ' + p2 + ' euro. Hoeveel betaal je in totaal voor dit speelgoed?',
        tot + ' euro', [Math.abs(p1 - p2) + ' euro', (tot - 10) + ' euro', (tot + 100) + ' euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Op de bovenste plank van de boekenkast staan ' + a + ' voorleesboeken en op de onderste plank ' + b + ' boeken. Hoeveel boeken staan er boven meer dan onder?',
        diff + ' boeken', [(a + b) + ' boeken', (diff + 10) + ' boeken', (diff - 10) + ' boeken'],
        a + ' − ' + b + ' = ' + diff + ' boeken.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Vul in: □ + ' + a + ' = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Eenheden en tientallen gaan allebei over de 10 en vullen zo samen precies aan tot 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Na het aftrekken wordt het honderdtal 0 (schrijf je niet op), dus het antwoord is het tweecijferige getal ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Bereken: ' + h + ' − ' + b + ' = (let op: bij 0 tientallen leen je 1 van het honderdtal en wordt het tiental 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' heeft te weinig eenheden om af te trekken; na lenen van het honderdtal worden de tientallen 9 en de eenheden 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Vergeten dat tiental 9 wordt bij lenen van honderdtal' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' = (let op het lenen bij 0 tientallen!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Te weinig eenheden om af te trekken; leen 1 van de tientallen (bij 0 eerst lenen van het honderdtal zodat het tiental 9 wordt): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Lenen over een nul in het midden' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' heeft spaargeld van ' + a + ' euro, vergeleken met ' + p[1] + '\' meer\' met ' + diff + ' euro. ' + p[1] + ' heeft hoeveel euro spaargeld?',
        b + ' euro', [(a + diff) + ' euro', (b + 10) + ' euro', (b - 10) + ' euro'],
        p[0] + ' heeft meer, dus ' + p[1] + ' heeft minder; trek af: ' + a + ' − ' + diff + ' = ' + b + ' euro (tel niet zomaar op omdat je \'meer\' ziet!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: aftrekken bij \'meer\'' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Er zijn ' + a + ' jongens, dat zijn er \'minder\' dan bij de meisjes: ' + diff + ' minder. Hoeveel meisjes zijn er?',
        b + ' kinderen', [(a - diff) + ' kinderen', (b - 10) + ' kinderen', (a + b) + ' kinderen'],
        'Er zijn minder jongens, dus meer meisjes; tel op: ' + a + ' + ' + diff + ' = ' + b + ' leerlingen (trek niet zomaar af omdat je \'minder\' ziet!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: optellen bij \'minder\'' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Vul in: ' + a + ' − □ = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Aftrekker = aftrektal - verschil = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Onbekende aftrekker foutief opgeteld' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'In de winkel liggen ' + apples + ' appels, ' + oranges + ' sinaasappels en ' + chocs + ' dozen chocolade. Hoeveel stuks [fruit] zijn er in totaal in de winkel?',
        tot + ' appels', [(tot + chocs) + ' appels', (apples + chocs) + ' appels', (oranges + chocs) + ' appels'],
        'Chocolade is geen fruit (overbodige informatie). Totaal aantal fruit = ' + apples + ' + ' + oranges + ' = ' + tot + ' stuks!',
        { mode: 'fill', trap: 'Afleiding door overbodige info (chocolade is geen fruit)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Redactiesom) Papa neemt 500 euro mee en koopt een paar sportschoenen van ' + p1 + ' euro en een rugzak van ' + p2 + ' euro. Hoeveel euro krijgt hij terug?',
        change + ' euro', [tot + ' euro', (500 - p1) + ' euro', (change + 10) + ' euro'],
        'Berekening: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Aankoop in twee stappen: wisselgeld berekenen' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Denksommen) Daan rekent \'' + a + ' + ' + b + '\' uit, maar leest per ongeluk bij ' + b + ' het tiental \'5\' als \'8\'. Hoeveel groter is zijn foute uitkomst dan het juiste antwoord?',
        '30', ['3', '300', '80'],
        'Bij de tientallen las hij 8 - 5 = 3 tientallen te veel, dus de uitkomst is 30 groter!',
        { mode: 'mc', trap: 'Verkeerd gelezen tiental geeft verschil in tientallen' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + '; tel er daarna ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Trek van links naar rechts af: ' + a + ' − ' + b + ' = ' + (a - b) + ', daarna min ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Van links naar rechts: ' + a + ' + ' + b + ' = ' + (a + b) + ', daarna min ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Van links naar rechts: ' + a + ' − ' + b + ' = ' + (a - b) + '; tel er daarna ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'In de bus zitten ' + start + ' passagiers. Bij de halte stappen er ' + off + ' uit en stappen er ' + on + ' in. Hoeveel passagiers zitten er nu in de bus?',
        ans + ' kinderen', [(start - off - on > 0 ? start - off - on : start) + ' kinderen', (start + off + on) + ' kinderen', (ans + 2) + ' kinderen'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Handig rekenen: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Vul eerst aan tot een tiental: ' + a + ' + ' + c + ' = 100, en tel daarbij op: ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'In de bibliotheek stonden eerst ' + orig + ' boeken. \'s Ochtends worden er ' + out + ' uitgeleend en \'s middags brengen leerlingen er ' + ret + ' terug. Hoeveel boeken zijn er nu in totaal?',
        ans + ' boeken', [(orig - out - ret) + ' boeken', (orig + out + ret) + ' boeken', (ans + 10) + ' boeken'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' boeken.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Mama heeft 300 euro bij zich. Ze geeft ' + p1 + ' euro uit aan groenten en ' + p2 + ' euro aan fruit. Hoeveel euro houdt ze over?',
        ans + ' euro', [(p1 + p2) + ' euro', (tot - p1 + p2) + ' euro', (ans + 10) + ' euro'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'Klas 2A heeft ' + c1 + ' leerlingen, klas 2B heeft ' + c2 + ' leerlingen en klas 2C heeft ' + c3 + ' leerlingen. Hoeveel leerlingen zitten er in totaal in deze drie klassen van leerjaar 2?',
        ans + ' kinderen', [(c1 + c2) + ' kinderen', (ans + 10) + ' kinderen', (ans - 10) + ' kinderen'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Wat is de juiste rekenvolgorde bij het uitrekenen van \'120 - 40 + 30\'?',
        'Van links naar rechts: eerst 120 - 40 = 80, dan 80 + 30 = 110',
        ['Eerst 40 + 30 = 70, dan 120 - 70 = 50', 'Eerst 120 + 30 = 150, en min 40 moet veranderd worden in min 70', 'Welke het makkelijkst is, eerst het achterste deel uitrekenen'],
        'Bij gemengd optellen en aftrekken zonder haakjes moet je \'van links naar rechts\' rekenen! Als je eerst 40 + 30 uitrekent, krijg je het foute antwoord 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Een bloemenwinkel had 400 rozen. \'s Ochtends zijn er ' + sold + ' verkocht en \'s middags zijn er ' + restock + ' nieuwe rozen geleverd. Hoeveel rozen heeft de bloemenwinkel nu?',
        ans + ' pennen', [(start - sold) + ' pennen', (start + sold - restock) + ' pennen', (ans + 10) + ' pennen'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' stuks.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Er zijn ' + a + ' euro, ' + p[1] + ' Er zijn ' + b + ' euro. Samen kopen ze een verjaardagscadeau van ' + price + ' euro. Hoeveel euro houden ze samen over?',
        ans + ' euro', [(a + b) + ' euro', (a + b + price) + ' euro', (ans + 10) + ' euro'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' + ' + c + ' = (Veelgemaakte valkuil: reken nooit eerst ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Van links naar rechts rekenen: ' + a + ' − ' + b + ' = ' + (a - b) + '; tel er daarna ' + c + ' geeft ' + ans + ' (als je per ongeluk eerst optelt ' + b + '+' + c + ' krijg je foutief ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Bij a - b + c per ongeluk eerst b + c afronden' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' + ' + c + ' = (Tip: je mag \'+ ' + c + '\' met het plusteken naar voren verplaatsen en eerst uitrekenen!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Getal met teken verplaatsen: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Volgorde aanpassen door getal met teken te verplaatsen' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Bij een halte stappen er ' + off + ' mensen uit en ' + on + ' mensen in. Nu zitten er in totaal ' + now + ' mensen in de bus. Hoeveel passagiers zaten er OORSPRONKELIJK in de bus?',
        orig + ' kinderen', [(now - off + on) + ' kinderen', (now + off + on) + ' kinderen', (orig + 2) + ' kinderen'],
        'Terugrekenen: instappers aftrekken, uitstappers erbij optellen: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' kinderen!',
        { mode: 'fill', trap: 'Bij terugrekenen draaien plus en min om' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Handig rekenen: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Twee getallen achter elkaar aftrekken = de som van beide aftrekken: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Verschil tussen herhaald aftrekken en a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'Doos B heeft ' + b + ' knikkers. Doos A heeft ' + d1 + ' knikkers meer dan doos B, en doos C heeft ' + d2 + ' knikkers minder dan doos A. Hoeveel knikkers zitten er in doos C?',
        c + ' stippen', [(b - d2) + ' stippen', (b + d1 + d2) + ' stippen', a + ' stippen'],
        'Bereken eerst doos A = ' + b + ' + ' + d1 + ' = ' + a + ' knikkers; bereken dan doos C = ' + a + ' − ' + d2 + ' = ' + c + ' stippen.',
        { mode: 'fill', trap: 'Tweestapsvergelijking: let goed op waarmee je vergelijkt' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Bereken: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', daarna min ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Lenen van een honderdtal en daarna verder aftrekken' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Redactiesom met bewerking) Leerjaar 1 heeft ' + a + ' leerlingen, leerjaar 2 heeft ' + b + ' leerlingen en leerjaar 3 heeft ' + c + ' leerlingen. Hoeveel leerlingen hebben leerjaar 1 en 2 samen meer dan leerjaar 3?',
        diff + ' kinderen', [(a + b) + ' kinderen', (a + b + c) + ' kinderen', (diff + 10) + ' kinderen'],
        'Bewerking: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' leerlingen.',
        { mode: 'word', trap: 'Som van twee groepen en dan het verschil met de derde groep' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Denkvraag) Mand A had oorspronkelijk meer appels dan mand B. Mama pakt ' + move + ' appels uit mand A en legt ze in mand B. Daarna hebben beide manden precies evenveel appels. Hoeveel appels had mand A OORSPRONKELIJK meer dan mand B?',
        diff + ' appels', [move + ' appels', (move + 10) + ' appels', (move * 4) + ' appels'],
        'Mand A verliest ' + move + ' appels en mand B krijgt er ' + move + ' bij; het verschil wordt dus ' + move + ' + ' + move + ' = ' + diff + ' kleiner, dus oorspronkelijk meer: ' + diff + ' stuks!',
        { mode: 'mc', trap: 'Verdelen om gelijk te maken: oorspronkelijk verschil is 2 keer het verplaatste aantal' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Schrijf de herhaalde optelling \'' + expr + '\' als een vermenigvuldiging en geef het antwoord:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Er zijn ' + times + ' keer ' + n + ' bij elkaar optellen schrijf je als ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Vul in: □ × ' + a + ' = ' + prod + ', welk getal moet er in het vakje □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'De tafel van ' + a + ' opzeggen: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Welke som heeft hetzelfde antwoord als \'' + a + ' × ' + b + '\'?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Wisseleigenschap van vermenigvuldigen: als je de factoren omwisselt, blijft het product gelijk (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Bereken: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 keer ' + a + ' optellen is 0; elk getal keer 0 is 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Bereken: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 munt van ' + a + ' is precies ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'In elke doos zitten ' + per + ' taartjes. Mama koopt ' + boxes + ' dozen. Hoeveel taartjes zijn er in totaal?',
        tot + ' appels', [(per + boxes) + ' appels', (tot + per) + ' appels', (tot - boxes) + ' appels'],
        per + ' × ' + boxes + ' = ' + tot + ' appels.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'mieren (6 poten per stuk)' : 'hondjes (4 poten per stuk)';
      return H.mkQ(1, 'Op het grasveld zijn er ' + n + ' eieren ' + ani + '. Hoeveel poten hebben ze samen?',
        (legs * n) + ' zijden', [(legs + n) + ' zijden', (legs * (n + 1)) + ' zijden', (legs * (n - 1)) + ' zijden'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' poten.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' weken zijn in totaal hoeveel dagen?',
        days + ' dagen', [(weeks * 5) + ' dagen', (weeks + 7) + ' dagen', (days + 7) + ' dagen'],
        '1 week = 7 dagen, ' + weeks + ' × 7 = ' + days + ' dagen.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'In één stickeralbum passen 10 stickers. In ' + n + ' stickeralbums passen in totaal hoeveel stickers?',
        (n * 10) + ' stickers', [(n + 10) + ' stickers', (n * 5) + ' stickers', (n * 10 + 10) + ' stickers'],
        '10 × ' + n + ' = ' + (n * 10) + ' stuks.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Er zijn ' + base + ' rode kralen. Het aantal blauwe kralen is ' + k + ' keer zoveel als de rode kralen. Hoeveel blauwe kralen zijn er?',
        ans + ' stippen', [(base + k) + ' stippen', (ans + base) + ' stippen', (ans - k) + ' stippen'],
        base + ' × ' + k + ' = ' + ans + ' stippen.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Tijdens de ochtendbijeenkomst staan de leerlingen in ' + r + ' rijen, met in elke rij ' + c + ' leerlingen. Hoeveel leerlingen zijn er in totaal?',
        tot + ' kinderen', [(r + c) + ' kinderen', (tot + r) + ' kinderen', (tot - c) + ' kinderen'],
        c + ' × ' + r + ' = ' + tot + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '\' is gelijk aan \'' + a + ' × □\', welk getal moet er in het vakje □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' keer ' + a + ' plus nog 1 keer ' + a + ', dat geeft in totaal ' + (b + 1) + ' keer ' + a + ', oftewel ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Betekenis van vermenigvuldigen: 1 groepje erbij is vermenigvuldiger plus 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Vergelijk \'0 × ' + n + '\' en \'0 + ' + n + '\': welke uitkomst is groter?',
        '0 + ' + n + ' is groter', ['0 × ' + n + ' is groter', 'Allebei gelijk', 'Allebei zijn 0'],
        '0 × ' + n + ' = 0, maar 0 + ' + n + ' = ' + n + ', dus 0 + ' + n + ' is groter!',
        { mode: 'mc', trap: '0 keer elk getal is 0; bij 0 optellen verandert het getal niet' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' en ' + friends + ' vrienden kopen ieder ' + each + ' visballetjes. Hoeveel visballetjes kopen ze samen?',
        tot + ' stippen', [(friends * each) + ' stippen', (each + friends) + ' stippen', (tot + each) + ' stippen'],
        'Totaal aantal personen = ' + name + ' (1 persoon) + ' + friends + ' vrienden = ' + people + ' personen! Samen gekocht: ' + each + ' × ' + people + ' = ' + tot + ' stippen.',
        { mode: 'fill', trap: 'Hoofdpersoon en N vrienden (hoofdpersoon niet vergeten mee te tellen)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'In de schoenenkast staan ' + pairs + ' paar gympen. Hoeveel LOSSE gympen staan er in totaal in de kast?',
        tot + ' eieren', [pairs + ' eieren', (pairs + 2) + ' eieren', (pairs * 4) + ' eieren'],
        '1 paar = 2 stuks, ' + pairs + ' paar = 2 × ' + pairs + ' = ' + tot + ' eieren!',
        { mode: 'fill', trap: 'Verborgen aantal (1 paar = 2 stuks)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Elke pen kost ' + p + ' euro. Daan koopt er ' + q + ' en betaalt met 60 euro. Hoeveel euro krijgt hij terug?',
        change + ' euro', [(p * q) + ' euro', (paid - p) + ' euro', (change + p) + ' euro'],
        'Totaalprijs = ' + p + ' × ' + q + ' = ' + (p * q) + ' euro; wisselgeld = 60 - ' + (p * q) + ' = ' + change + ' euro (geef niet per ongeluk de totaalprijs als antwoord!).',
        { mode: 'fill', trap: 'Na vermenigvuldigen vergeten af te trekken voor het wisselgeld' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Elk zoet broodje kost ' + p + ' euro. Papa koopt een \'half dozijn\' zoete broodjes. Hoeveel euro moet hij in totaal betalen?',
        tot + ' euro', [(p * 12) + ' euro', (p * 5) + ' euro', (p + 6) + ' euro'],
        'Een half dozijn = 6 stuks, te betalen: ' + p + ' × 6 = ' + tot + ' euro.',
        { mode: 'fill', trap: 'Verborgen aantal (half dozijn = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Denkvraag) Langs een rechte weg voor de schoolpoort staan ' + trees + ' bomen, met tussen elke twee bomen een afstand van ' + gap + ' m. Hoeveel meter is de afstand van de 1e boom tot de laatste (de ' + trees + ' e) boom? (Tel de tussenruimtes goed!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' bomen hebben maar (' + trees + ' − 1) = ' + (trees - 1) + ' tussenruimtes! Afstand = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (vermenigvuldig niet zomaar met ' + trees + '!)。',
        { mode: 'word', trap: 'Bomenrij: aantal tussenruimtes = aantal bomen min 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 en 3 × 4', '2 × 5 en 3 × 4', '2 × 6 en 3 × 5', '2 × 7 en 3 × 4'],
        [18, '2 × 9 en 3 × 6', '2 × 8 en 3 × 6', '2 × 9 en 4 × 5', '3 × 5 en 2 × 9'],
        [24, '3 × 8 en 4 × 6', '3 × 7 en 4 × 6', '3 × 8 en 4 × 5', '4 × 7 en 3 × 8']
      ]);
      return H.mkQ(3, '(Denkvraag) Van welk paar keersommen zijn beide producten precies gelijk aan "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' hebben allebei als product ' + pack[0] + '。',
        { mode: 'mc', trap: 'Keersommen met hetzelfde product koppelen' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Denk aan de tafel: ' + d + ' × ' + q + ' = ' + n + ', dus het quotiënt is ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Splits ' + n + ' snoepjes eerlijk verdeeld over ' + d + ' kinderen. Hoeveel snoepjes krijgt elk kind?',
        q + ' stippen', [(q + 1) + ' stippen', (n - d) + ' stippen', (q - 1) + ' stippen'],
        n + ' ÷ ' + d + ' = ' + q + ' stippen.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Er zijn ' + tot + ' appels; als je telkens ' + per + ' appels in één zak doet, hoeveel zakken kun je dan precies vullen?',
        bags + ' zakken', [per + ' zakken', (bags + 1) + ' zakken', (tot - per) + ' zakken'],
        tot + ' ÷ ' + per + ' = ' + bags + ' zakken.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Bij de keersom "' + a + ' × ' + b + ' = ' + prod + '", welke deelsom hoort daarbij?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Product gedeeld door één factor is gelijk aan de andere factor: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'In de deelsom "' + n + ' ÷ ' + d + ' = ' + q + '", wat zijn de deler en het quotiënt?',
        'De deler is ' + d + ', het quotiënt is ' + q,
        ['De deler is ' + n + ', het quotiënt is ' + d, 'De deler is ' + q + ', het quotiënt is ' + d, 'De deler is ' + d + ', het quotiënt is ' + n],
        n + ' is het deeltal, ' + d + ' is de deler en ' + q + ' is het quotiënt.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Splits ' + a + ' voorwerpen eerlijk verdeeld over ' + a + ' personen: iedereen krijgt er 1!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Elk getal gedeeld door 1 blijft hetzelfde getal ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Bereken: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Op een leeg bord liggen 0 snoepjes; verdeeld over ' + d + ' personen krijgt iedereen 0 snoepjes.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Voor ' + q + ' dezelfde balpennen betaal je in totaal ' + tot + ' euro. Hoeveel euro kost één balpen gemiddeld?',
        p + ' euro', [(p + 1) + ' euro', (tot - q) + ' euro', (p - 1) + ' euro'],
        tot + ' ÷ ' + q + ' = ' + p + ' euro.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Als je van ' + n + ' steeds ' + d + ' aftrekt, hoe vaak moet je aftrekken om precies op 0 uit te komen?',
        q + ' keer', [d + ' keer', (q + 1) + ' keer', (n - d) + ' keer'],
        'Delen is een snelle manier van herhaald aftrekken: ' + n + ' ÷ ' + d + ' = ' + q + ' keer.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'In een mand zitten ' + a + ' sinaasappels en ' + b + ' appels. Hoeveel keer zoveel sinaasappels als appels zijn er?',
        k + ' keer', [(a - b) + ' keer', (k + 1) + ' keer', b + ' keer'],
        a + ' ÷ ' + b + ' = ' + k + ' keer.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' dagen is gelijk aan hoeveel weken?',
        w + ' weken', [(w + 1) + ' weken', (days - 7) + ' weken', (w - 1) + ' weken'],
        days + ' ÷ 7 = ' + w + ' weken.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Vul in: □ ÷ ' + a + ' = ' + b + '. Welk getal moet in □? (Pas op: gebruik geen deling!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Deeltal = deler × quotiënt = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Deeltal berekenen met vermenigvuldigen' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Vul in: ' + a + ' ÷ □ = ' + b + ', welk getal moet er in het vakje □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Deler = deeltal ÷ quotiënt = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Onbekende deler foutief berekend met aftrekken of vermenigvuldigen' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' en ' + friends + ' vrienden verdelen samen eerlijk ' + tot + ' stickers. Hoeveel stickers krijgt ieder?',
        each + ' stickers', [Math.round(tot / friends) + ' stickers', (each + 1) + ' stickers', (tot - friends) + ' stickers'],
        'Er zijn in totaal ' + name + ' (1 persoon) + ' + friends + ' vrienden = ' + people + ' personen! Ieder krijgt ' + tot + ' ÷ ' + people + ' = ' + each + ' stuks.',
        { mode: 'fill', trap: 'Hoofdpersoon en N vrienden delen samen (deler is N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Er zijn ' + a + ' voorleesboeken; dat is ' + k + ' keer zoveel als het aantal stripboeken. Hoeveel stripboeken zijn er?',
        b + ' boeken', [(a - k) + ' boeken', (a + k) + ' boeken', (b + 1) + ' boeken'],
        'Er zijn meer voorleesboeken dan stripboeken, dus om het aantal stripboeken te vinden moet je delen: ' + a + ' ÷ ' + k + ' = ' + b + ' stripboeken (niet zomaar vermenigvuldigen bij "keer zoveel"!).',
        { mode: 'fill', trap: 'Omgekeerd veelvoud foutief vermenigvuldigd' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Welke som is geldig en heeft als uitkomst 0?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 mag wel het deeltal zijn (0 ÷ 6 = 0), maar 0 mag nooit de deler zijn (6 ÷ 0 is ongeldig)!',
        { mode: 'mc', trap: 'Delen door 0 is niet toegestaan' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Een lint van ' + len + ' centimeter wordt één keer dubbelgevouwen en daarna nog een keer dubbelgevouwen (twee keer in totaal). Hoe lang is elk stuk na het doorknippen?',
        ans + ' centimeter', [(len / 2) + ' centimeter', (len - 2) + ' centimeter', (ans + 2) + ' centimeter'],
        '1 keer dubbelvouwen geeft 2 stukken, 2 keer dubbelvouwen geeft 2 × 2 = 4 stukken! Elk stuk is ' + len + ' ÷ 4 = ' + ans + ' centimeter lang (niet delen door 2!).',
        { mode: 'fill', trap: 'Twee keer dubbelvouwen geeft 4 stukken, geen 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Redactiesom) De meester heeft ' + a + ' rode appels en ' + b + ' groene appels en verdeelt alle appels eerlijk over ' + d + ' borden. Hoeveel appels liggen er op elk bord?',
        each + ' appels', [tot + ' appels', (each + 1) + ' appels', (each - 1) + ' appels'],
        'Totaal = ' + a + ' + ' + b + ' = ' + tot + ' appels; per bord = ' + tot + ' ÷ ' + d + ' = ' + each + ' appels.',
        { mode: 'word', trap: 'Tweestapsopgave: eerst optellen, dan verdelen' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Denkvraag) Een houten lat van ' + tot + ' centimeter wordt in gelijke stukken gezaagd met ' + cuts + ' zaagsneden. Hoeveel centimeter is elk stuk lang? (Let op: hoeveel stukken krijg je bij ' + cuts + ' zaagsneden?)',
        each + ' centimeter', [Math.round(tot / cuts) + ' centimeter', (each + 1) + ' centimeter', (tot - cuts) + ' centimeter'],
        'Met ' + cuts + ' zaagsneden ontstaan er ' + cuts + ' + 1 = ' + segs + ' stukken! Elk stuk is ' + tot + ' ÷ ' + segs + ' = ' + each + ' centimeter lang (deel dus niet direct door ' + cuts + '!)。',
        { mode: 'word', trap: 'Aantal stukken bij zagen = aantal zaagsneden plus 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' = (geef het quotiënt en de rest)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', rest ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'In de deelsom met rest "□ ÷ ' + d + ' = 6 … ★", wat is de grootste mogelijke rest ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'De rest moet kleiner zijn dan de deler, dus de grootste rest = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Welke van de volgende deelsommen met rest is FOUT?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Bij 31 ÷ 6 = 4 … 7 is de rest 7 groter dan de deler 6, dus het quotiënt is te klein (het moet 5 zijn met rest 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Splits ' + n + ' knikkers worden eerlijk verdeeld over ' + d + ' kinderen. Als ieder ' + q + ' knikkers krijgt, hoeveel knikkers blijven er dan over?',
        r + ' stippen', [q + ' stippen', (d - r) + ' stippen', (r + 1) + ' stippen'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', met als rest ' + r + ' stippen.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Er zijn ' + n + ' sinaasappels; als er telkens ' + per + ' in één zak gaan, hoeveel zakken kunnen er maximaal helemaal vol? En hoeveel blijven er over?',
        q + ' zakken, rest ' + r + ' appels', [r + ' zakken, rest ' + q + ' appels', (q + 1) + ' zakken, rest 0', (q - 1) + ' zakken, rest ' + (r + per) + ' appels'],
        n + ' ÷ ' + per + ' = ' + q + ' (zakken) … ' + r + ' (stuks).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Een getal gedeeld door ' + d + ', het quotiënt is ' + q + ', en de rest is ' + r + '. Wat is dat getal?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Deeltal = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' dagen is gelijk aan hoeveel weken en hoeveel dagen?',
        w + ' weken en ' + r + ' dagen', [(w + 1) + ' weken en ' + r + ' dagen', r + ' weken en ' + w + ' dagen', w + ' weken en ' + (7 - r) + ' dagen'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Welk van de volgende getallen heeft bij delen door ' + d + ' geen rest?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', dat gaat precies op zonder rest.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'In "□ ÷ ▲ = 5 … ' + r + '", wat is het KLEINSTE getal voor deler ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'De deler moet groter zijn dan de rest ' + r + ', dus de deler is minstens ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Als je een oneven getal (bijvoorbeeld ' + odd + ') deelt door 2, wat is dan altijd de rest?',
        '1', ['0', '2', '3'],
        'Een even getal gedeeld door 2 geeft rest 0, een oneven getal gedeeld door 2 geeft altijd rest 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Wat is het grootste gehele getal voor □ zodat "□ × ' + d + ' ＜ ' + n + '" klopt?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', terwijl ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', dus het grootste getal dat past is ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Elke sticker kost ' + p + ' euro. Emma heeft ' + money + ' euro. Hoeveel stickers kan ze maximaal kopen en hoeveel euro houdt ze over?',
        q + ' stickers, rest ' + r + ' euro', [(q + 1) + ' stickers, rest 0 euro', r + ' stickers, rest ' + q + ' euro', q + ' stickers, rest ' + (p - r) + ' euro'],
        money + ' ÷ ' + p + ' = ' + q + ' (stickers) … ' + r + ' (euro).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Er zijn ' + people + ' kinderen gaan met de taxi naar het park. In elke taxi passen maximaal ' + cap + ' kinderen. Hoeveel taxi\'s zijn er minstens nodig?',
        (full + 1) + ' taxi\'s', [full + ' taxi\'s', (full + 2) + ' taxi\'s', r + ' taxi\'s'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxi\'s) … ' + r + ' (kinderen); voor de overige ' + r + ' kinderen is nog 1 extra taxi nodig (naar boven afronden), dus minstens ' + (full + 1) + ' taxi\'s!',
        { mode: 'fill', trap: 'Rest naar boven afronden (minstens nodig)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Van elke ' + need + ' bloemen wordt één boeket gemaakt. De bloemenwinkel heeft ' + tot + ' bloemen. Hoeveel hele boeketten kunnen er maximaal worden gemaakt?',
        q + ' boeketten', [(q + 1) + ' boeketten', r + ' boeketten', (q - 1) + ' boeketten'],
        tot + ' ÷ ' + need + ' = ' + q + ' (boeketten) … ' + r + ' (bloemen); de overige ' + r + ' bloemen zijn niet genoeg voor 1 boeket (naar beneden afronden), dus maximaal ' + q + ' boeketten!',
        { mode: 'fill', trap: 'Rest weglaten / naar beneden afronden (maximaal te maken)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'De meester heeft ' + tot + ' snoepjes en wil ze eerlijk verdelen over ' + d + ' leerlingen zonder rest. Hoeveel snoepjes moet de leerkracht minstens \'bijkopen\'?',
        add + ' stippen', [r + ' stippen', d + ' stippen', (add + d) + ' stippen'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; er is al een rest van ' + r + ' snoepjes, dus als je nog ' + d + ' − ' + r + ' = ' + add + ' snoepjes bijkoopt, kun je precies één ronde extra uitdelen!',
        { mode: 'fill', trap: 'De rest aanvullen (deler min rest)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'In een doos zitten ' + tot + ' koekjes, verpakt per ' + d + ' koekjes per pakje. Hoeveel koekjes moet je minstens \'weghalen\' zodat de overige koekjes precies hele pakjes vullen?',
        r + ' koekjes', [(d - r) + ' koekjes', q + ' koekjes', d + ' koekjes'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; haal de extra rest van ' + r + ' koekjes weg, dan is het precies deelbaar!',
        { mode: 'fill', trap: 'Onderscheid tussen weghalen (rest) en bijdoen (deler min rest)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'Wat is het [GROOTST] mogelijke deeltal □ in \'□ ÷ ' + d + ' = ' + q + ' … ★\'?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Voor het grootste deeltal moet de rest maximaal zijn (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Het grootste deeltal krijgt de grootste rest: d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Rood', 'Geel', 'Blauw', 'Groen'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'De vlaggetjes in de aula hangen in een herhalend patroon van 4 kleuren: \'rood, geel, blauw, groen, rood, geel, blauw, groen…\'. Welke kleur heeft het ' + n + ' e vlaggetje?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Groepjes van 4: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' groepjes, rest ' + r + ' vlaggetje(s); rest ' + r + ' hoort bij kleur ' + (r || 4) + ' in elk groepje — ' + ans + '!',
        { mode: 'mc', trap: 'Patroonproblemen oplossen met de rest voor de positie' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Rode kraal', 'Gele kraal', 'Blauwe kraal', 'Witte kraal', 'Groene kraal'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Denkvraag) Een armband wordt geregen in een herhalend patroon van 5 kralen: \'rood, geel, blauw, wit, groen\'. Welke kleur heeft kraal nummer ' + n + ' ? (Let op als er geen rest is!)',
        'Groene kraal', ['Rode kraal', 'Gele kraal', 'Witte kraal'],
        n + ' ÷ 5 = ' + (n / 5) + ' groepjes precies zonder rest; dat betekent dat deze kraal de [laatste kraal] van groepje ' + (n / 5) + ' is — een groene kraal (zeg dus niet de 1e, rode kraal!).',
        { mode: 'mc', trap: 'Geen rest (rest 0) bij een patroon hoort bij het laatste item van het groepje' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Redactiesom) In klas 2A gaan ' + boys + ' jongens en ' + girls + ' meisjes roeien. In elk bootje passen maximaal ' + cap + ' kinderen. Hoeveel bootjes moet de klas minstens huren?',
        boats + ' bootjes', [Math.floor(tot / cap) + ' bootjes', (boats + 1) + ' bootjes', (tot % cap) + ' bootjes'],
        'Totaal aantal personen = ' + boys + ' + ' + girls + ' = ' + tot + ' leerlingen; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (bootjes) … ' + (tot % cap) + ' (leerlingen); naar boven afronden geeft minstens ' + boats + ' bootjes.',
        { mode: 'word', trap: 'Eerst het totaal aantal leerlingen optellen en daarna naar boven afronden voor de bootjes' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Kijk naar de kralen op het telraam hiernaast en schrijf het getal van vier cijfers op:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Duizendtallen ' + d[0] + ', honderdtallen ' + d[1] + ', tientallen ' + d[2] + ', eenheden ' + d[3] + ', geschreven als ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['duizend', 'honderd', 'T', 'E']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'drieduizend vijfenveertig', 'drieduizend nul vijfenveertig', 'drieduizend vier vijf', 'driehonderd vijfenveertig'],
        ['5 208', 'vijfduizend tweehonderd acht', 'vijfduizend twee acht', 'vijfduizend nul tweehonderd acht', 'vijfduizend tweehonderd tachtig'],
        ['7 060', 'zevenduizend zestig', 'zevenduizend zes nul', 'zevenduizend zes', 'zevenduizend zeshonderd']
      ]);
      return H.mkQ(1, 'Het getal van vier cijfers \'' + pack[0] + '\' voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Een 0 in het midden spreek je uit als \'nul\', een 0 aan het eind spreek je niet uit: \'' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'vierduizend zes', 'vierduizend nul nul zes', 'vierduizend zestig', 'vierduizend zeshonderd'],
        ['6 009', 'zesduizend negen', 'zesduizend nul nul negen', 'zesduizend negentig', 'zeshonderd negen'],
        ['8 003', 'achtduizend drie', 'achtduizend nul nul drie', 'achtduizend dertig', 'achtduizend driehonderd']
      ]);
      return H.mkQ(1, 'Het getal van vier cijfers \'' + pack[0] + '\' voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Twee opeenvolgende nullen in het midden spreek je één keer uit als \'nul\': \'' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['tweeduizend vijftig', '2 050', '2 500', '2 005', '250'],
        ['vijfduizend driehonderd vier', '5 304', '5 340', '5 034', '534'],
        ['negenduizend acht', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' in cijfers:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zet de cijfers bij D, H, T en E en vul lege plekken aan met 0; dat geeft ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + a + '\' staat op welke positie?',
        'Duizendtallen', ['Honderdtallen', 'Tientallen', 'Tienduizendtallen'],
        'Het 4e cijfer van rechts is de plaats van de duizendtallen; ' + a + ' staat voor ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + b + '\' heeft welke waarde?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' staat bij de honderdtallen en betekent ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Bereken: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Er staan geen honderdtallen, dus daar komt een 0; samen geeft dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Vergelijk \'' + a + '\' en \'' + b + '\', welk getal is groter?',
        String(b), [String(a), 'Even groot', 'Niet te vergelijken'],
        'De duizendtallen zijn gelijk, bij de honderdtallen is 9 > 8, dus ' + b + ' is groter.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Tel verder volgens het patroon: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Welk getal hoort er in □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Elke keer + 500: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Hoeveel keer \'' + unit + '\' samen is precies gelijk aan 1 000?',
        cnt + ' appels', [(cnt * 2) + ' appels', (cnt + 1) + ' appels', (cnt === 10 ? 100 : 10) + ' appels'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Hoeveel groter is \'het kleinste getal van vier cijfers\' dan \'het grootste getal van drie cijfers\'?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'wordt omsloten door ' + th + ' duizendtallen en ' + t + ' tientallen samen?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (vul de honderdtallen en eenheden aan met 0).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Welk van de volgende getallen van vier cijfers spreek je in Chinese cijfers uit [zonder een \'nul\' te noemen]?',
        '3 400', ['3 040', '3 404', '3 004'],
        'Bij 3 400 staan beide nullen aan het eind en spreek je ze niet uit (\'drieduizend vierhonderd\'); bij de andere drie getallen staat een 0 in het midden die je wel als \'nul\' uitspreekt!',
        { mode: 'mc', trap: 'Nullen aan het eind spreek je niet uit, nullen in het midden wel' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Gebruik elk cijferkaartje \'0, 3, 6, 8\' precies één keer. Wat is het [kleinste getal van vier cijfers] dat je kunt maken?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Bij de duizendtallen mag geen 0 staan: begin met het kleinste cijfer ongelijk aan 0 (3), zet 0 bij de honderdtallen en orden de rest van klein naar groot: 3 068!',
        { mode: 'fill', trap: 'Bij het kleinste getal van vier cijfers mag het duizendtal geen 0 zijn' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Gebruik elk cijferkaartje \'1, 4, 7, 9\' precies één keer. Wat is het [grootste even getal van vier cijfers] dat je kunt maken?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Voor een even getal moet het even cijfer 4 bij de eenheden staan; zet 9, 7, 1 van groot naar klein vooraan: 9 714 (9 741 is oneven!).',
        { mode: 'fill', trap: 'Voor het grootste even getal moet het eenhedencijfer even zijn' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Begin bij \'' + start + '\' en tel 4 keer telkens 1 terug. Op welk getal kom je uit?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Terugtellen over het duizendtal heen met herhaald lenen' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Zet \'4 080, 4 008, 4 800, 4 088\' van [klein naar groot] (alleen punten als alles goed is):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Vergelijk eerst de honderdtallen en daarna de tientallen en eenheden: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Getallen van vier cijfers met veel nullen van klein naar groot ordenen' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Tel voor \'' + num + '\' zitten [in totaal]?',
        h + ' appels', [(h % 10) + ' appels', Math.floor(h / 10) + ' appels', (h * 10) + ' appels'],
        'Elke 1 000 bevat 10 keer 100, dus ' + num + ' bevat in totaal ' + h + ' keer 100 (kijk niet alleen naar het cijfer van de honderdtallen!).',
        { mode: 'fill', trap: 'Alleen naar de honderdtallen kijken en de honderdtallen in de duizendtallen vergeten' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Denkvraag) Je plaatst alle [5 kralen] op een telraam met duizendtallen, honderdtallen, tientallen en eenheden. Wat zijn het \'grootste getal van vier cijfers\' en het \'kleinste getal van vier cijfers\' die je kunt maken?',
        'Grootste 5 000, kleinste 1 004', ['Grootste 5 000, kleinste 1 040', 'Grootste 5 555, kleinste 1 004', 'Grootste 4 100, kleinste 1 004'],
        'Alle kralen bij de duizendtallen geeft het grootste getal 5 000; 1 kraal bij de duizendtallen en de overige 4 bij de eenheden geeft het kleinste getal 1 004!',
        { mode: 'mc', trap: 'Grootste en kleinste getal van vier cijfers maken met een vast aantal kralen op het telraam' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Denkvraag) Gebruik elk cijferkaartje \'1, 5, 8, 9\' precies één keer om een getal van vier cijfers te maken dat [het dichtst bij 6 000] ligt. Wat is het antwoord?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 verschilt maar 19 van 6 000 en ligt van alle mogelijkheden het dichtst bij 6 000!',
        { mode: 'mc', trap: 'Om het dichtst bij 6 000 te komen, moet je 59XX zo groot mogelijk maken' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' meter (m) is gelijk aan hoeveel centimeter (cm)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, dus ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' cm is gelijk aan hoeveel meter?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Elke 100 cm is 1 m, dus ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm\' is gelijk aan hoeveel centimeter?',
        tot + ' centimeter', [(m * 10 + cm) + ' centimeter', (m + cm) + ' centimeter', (tot + 10) + ' centimeter'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' centimeter.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cm is gelijk aan hoeveel meter en hoeveel centimeter?',
        m + ' m ' + cm + ' centimeter', [cm + ' m ' + m + ' centimeter', (m * 10) + ' m ' + cm + ' centimeter', (m + 1) + ' m ' + cm + ' centimeter'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' centimeter.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['De lengte van een potlood (ongeveer 16 eenheden)', 'centimeter (cm)', 'meter (m)', 'gram (g)', 'liter (L)'],
        ['De lengte van het schoolbord (ongeveer 4 eenheden)', 'meter (m)', 'centimeter (cm)', 'kilogram (kg)', 'milliliter (mL)'],
        ['De hoogte van een dubbeldekkerbus (ongeveer 4 eenheden)', 'meter (m)', 'centimeter (cm)', 'gram (g)', 'minuten'],
        ['De breedte van een leesboek (ongeveer 18 eenheden)', 'centimeter (cm)', 'meter (m)', 'kilogram (kg)', 'uur']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\', welke lengtemaat past het best tussen de haakjes?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Korte voorwerpen in centimeter (cm); een schoolbord, bus, vlaggenmast en zwembad in meter (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Hoeveel centimeter is een \'halve meter\'?',
        '50 centimeter', ['5 centimeter', '500 centimeter', '10 centimeter'],
        '1 meter = 100 centimeter, halve meter = 100 ÷ 2 = 50 centimeter.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Het rode touw is ' + a + ' cm en het blauwe touw is ' + b + ' cm lang. Hoeveel meter en hoeveel centimeter zijn de twee touwen samen lang?',
        '1 meter ' + (tot - 100) + ' centimeter', ['1 meter ' + tot + ' centimeter', '2 meter ' + (tot - 100) + ' centimeter', (tot - 100) + ' centimeter'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 meter ' + (tot - 100) + ' centimeter.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Van een lint van 1 meter knip je ' + cut + ' centimeter af. Hoeveel centimeter blijft er over?',
        rem + ' centimeter', [(cut - 1) + ' centimeter', (rem + 10) + ' centimeter', (100 + cut) + ' centimeter'],
        '1 meter = 100 centimeter; 100 - ' + cut + ' = ' + rem + ' centimeter.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' is 1 meter 35 centimeter lang, ' + p[1] + ' is 128 centimeter lang. Wie is langer? Hoeveel centimeter langer?',
        p[0] + ' is langer, ' + diff + ' centimeter', [p[1] + ' is langer, ' + diff + ' centimeter', p[0] + ' is langer, 17 centimeter', 'Beiden zijn even lang'],
        '1 meter 35 centimeter = 135 centimeter > 128 centimeter, verschil 135 - 128 = ' + diff + ' centimeter.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Welk meetinstrument is het handigst om de lengte van de renbaan op het schoolplein te meten?',
        'Een meetwiel (of lang meetlint)', ['Een korte liniaal van 15 centimeter', 'Een geodriehoek', 'Een weegschaal'],
        'Voor langere afstanden is een meetwiel of een lang meetlint geschikt.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Touw A is ' + a + ' cm lang, touw B is ' + b + ' cm lang. Hoeveel cm moet touw C lang zijn zodat de drie touwen samen precies 2 meter zijn?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 meter = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Elke stap van Daan is 50 centimeter lang. Hoeveel stappen moet hij zetten voor precies ' + m + ' meter?',
        steps + ' stappen', [m + ' stappen', (steps * 2) + ' stappen', (steps + 1) + ' stappen'],
        m + ' m = ' + (m * 100) + ' centimeter; ' + (m * 100) + ' ÷ 50 = ' + steps + ' stappen.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' centimeter\' — hoeveel centimeter is dat? (Let op de 0 bij de tientallen!)',
        tot + ' centimeter', [(m * 10 + cm) + ' centimeter', (m * 100 + cm * 10) + ' centimeter', (m + cm) + ' centimeter'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' centimeter (niet ' + (m * 10 + cm) + ' of ' + (m * 100 + cm * 10) + ' centimeter!).',
        { mode: 'fill', trap: 'Vergeten 0 bij tientallen (meter naar centimeter)' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Vergelijk \'' + m + ' m ' + cm + ' centimeter\' en \'' + v2 + ' centimeter\': welke is langer?',
        v2 + ' centimeter is langer', ['Ze zijn allebei even lang', m + ' m ' + cm + ' centimeter is langer', 'Niet te vergelijken'],
        m + ' m ' + cm + ' cm = ' + v1 + ' centimeter < ' + v2 + ' centimeter!',
        { mode: 'mc', trap: 'X meter Y centimeter foutief gelezen als XY0 centimeter' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Zet \'2 meter 5 centimeter, 250 centimeter, 198 centimeter, 3 meter\' van [kort naar lang] (alles goed voor punten):',
        '198 centimeter < 2 meter 5 centimeter < 250 centimeter < 3 meter',
        ['198 centimeter < 250 centimeter < 2 meter 5 centimeter < 3 meter', '2 meter 5 centimeter < 198 centimeter < 250 centimeter < 3 meter', '3 meter < 250 centimeter < 2 meter 5 centimeter < 198 centimeter'],
        'Alles in centimeter: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Volgorde bepalen met meters en centimeters door elkaar' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Een lap stof is ' + m + ' meter lang. Je knipt er ' + cut + ' centimeter af om te knutselen. Hoeveel \'centimeter\' blijft er over?',
        rem + ' centimeter', [(cut - m) + ' centimeter', (rem + 100) + ' centimeter', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' centimeter'],
        m + ' m = ' + (m * 100) + ' centimeter; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' centimeter.',
        { mode: 'fill', trap: 'Meters en centimeters zonder omrekenen van elkaar afgetrokken' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Hoogte ' + a + ' centimeter. Vergeleken met ' + p[1] + '\' korter\' met ' + diff + ' centimeter. ' + p[1] + ' is hoeveel centimeter lang?',
        b + ' centimeter', [(a - diff) + ' centimeter', (b + 10) + ' centimeter', (a + 100) + ' centimeter'],
        p[0] + ' is korter, dus ' + p[1] + ' is langer. Gebruik optellen: ' + a + ' + ' + diff + ' = ' + b + ' centimeter!',
        { mode: 'fill', trap: 'Omgekeerde vergelijking: bij \'korter\' moet je juist optellen' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Nadat een touw precies in tweeën is gevouwen, is de gemeten lengte ' + half + ' centimeter. Hoeveel meter en hoeveel centimeter was het touw oorspronkelijk lang?',
        '1 meter ' + (full - 100) + ' centimeter', [half + ' centimeter', '2 meter ' + (full - 100) + ' centimeter', '1 meter ' + half + ' centimeter'],
        'Oorspronkelijke lengte = ' + half + ' + ' + half + ' = ' + full + ' centimeter = 1 meter ' + (full - 100) + ' centimeter.',
        { mode: 'mc', trap: 'Van dubbelgevouwen terug naar oorspronkelijke lengte en omrekenen naar meter en centimeter' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Verhaalsom) Sem sprong bij zijn eerste sprong 1 meter 28 centimeter en bij zijn tweede sprong 1 meter 35 centimeter. Hoeveel centimeter komt hij met beide sprongen samen tekort voor 3 meter?',
        rem + ' centimeter', [tot + ' centimeter', (rem + 100) + ' centimeter', (300 - j1) + ' centimeter'],
        'Beide sprongen samen = 128 + 135 = 263 centimeter; tot 300 centimeter is het verschil 300 - 263 = ' + rem + ' centimeter.',
        { mode: 'word', trap: 'Samengestelde maten eerst omrekenen naar centimeter en daarna aftrekken' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Verhaalsom) Een bamboestok van 1 meter 20 centimeter en een bamboestok van 1 meter 10 centimeter worden aan elkaar vastgebonden. Het overlappende stuk in het midden is 15 centimeter lang. Hoeveel centimeter is de totale lengte van de stok na het vastbinden?',
        ans + ' centimeter', [(a + b) + ' centimeter', (a + b + ov) + ' centimeter', (a + b - 2 * ov) + ' centimeter'],
        '120 + 110 − 15 = ' + ans + ' centimeter (het overlappende stuk maar één keer aftrekken!).',
        { mode: 'word', trap: 'Overlapping bij het aan elkaar maken: de overlap één keer aftrekken' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Kijk naar de klok op de afbeelding. Hoe laat is het nu?',
        h + ' uur ' + m + ' minuten', [(h + 1) + ' uur ' + m + ' minuten', h + ' uur ' + (m / 5) + ' minuten', Math.round(m / 5) + ' uur ' + (h * 5) + ' minuten'],
        'De kleine wijzer (uurwijzer) is net voorbij de ' + h + ', en de grote wijzer (minutenwijzer) wijst naar het cijfer ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' minuten), dus het is ' + h + ' uur ' + m + ' minuten.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Kijk naar de klok op de afbeelding. Hoe laat is het?',
        h + ' uur 30 minuten', [h + ' uur 6 minuten', (h + 1) + ' uur 30 minuten', '6 uur ' + (h * 5) + ' minuten'],
        'De kleine wijzer staat tussen ' + h + ' en ' + (h === 12 ? 1 : h + 1) + ' precies in het midden en de grote wijzer wijst naar 6, dus het is ' + h + ' uur 30 minuten (een half uur na ' + h + ' uur).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' uur is gelijk aan hoeveel minuten?',
        (hrs * 60) + ' minuten', [(hrs * 100) + ' minuten', (hrs * 30) + ' minuten', (hrs + 60) + ' minuten'],
        '1 uur = 60 minuten, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minuten.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '\'1 uur en ' + m + ' minuten\' is gelijk aan hoeveel minuten?',
        tot + ' minuten', [(100 + m) + ' minuten', (m + 1) + ' minuten', (tot + 10) + ' minuten'],
        '60 + ' + m + ' = ' + tot + ' minuten.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' minuten is gelijk aan hoeveel uur en hoeveel minuten?',
        '1 uur en ' + m + ' minuten', ['1 uur en ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minuten', '2 uur en ' + m + ' minuten', '1 uur en ' + (60 - m) + ' minuten'],
        tot + ' − 60 = ' + m + ', dus het is 1 uur en ' + m + ' minuten.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'De grote wijzer draait met de klok mee van het cijfer 12 naar het cijfer ' + g + '. Hoeveel minuten zijn er in totaal verstreken?',
        (g * 5) + ' minuten', [g + ' minuten', (g * 10) + ' minuten', (g * 60) + ' minuten'],
        'Voor elk groot vakje dat de grote wijzer verplaatst, gaan er 5 minuten voorbij; bij ' + g + ' grote vakjes = ' + g + ' × 5 = ' + (g * 5) + ' minuten.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'De taalles begint om ' + h + ' uur ' + m1 + ' minuten en eindigt om ' + h + ' uur ' + m2 + ' minuten. Hoeveel minuten duurt deze les?',
        (m2 - m1) + ' minuten', [(m2 + m1) + ' minuten', m2 + ' minuten', (m2 - m1 + 10) + ' minuten'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minuten.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Het is nu ' + h + ' uur ' + m + ' minuten. Hoe laat is het 1 uur later?',
        (h + 1) + ' uur ' + m + ' minuten', [h + ' uur ' + (m + 1) + ' minuten', (h + 2) + ' uur ' + m + ' minuten', (h + 1) + ' uur ' + (m + 10) + ' minuten'],
        'Na 1 uur verplaatst de kleine wijzer 1 vakje verder en blijven de minuten gelijk: ' + (h + 1) + ' uur ' + m + ' minuten.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Hoeveel minuten zijn respectievelijk \'een half uur\' en \'een uur\'?',
        '30 minuten en 60 minuten', ['50 minuten en 100 minuten', '15 minuten en 30 minuten', '20 minuten en 60 minuten'],
        '1 uur = 60 minuten, een half uur = 30 minuten.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Een tekenfilm begint om ' + h + ' uur ' + m1 + ' minuten en duurt ' + dur + ' minuten. Hoe laat is de tekenfilm afgelopen?',
        h + ' uur ' + (m1 + dur) + ' minuten', [(h + 1) + ' uur ' + (m1 + dur) + ' minuten', h + ' uur ' + dur + ' minuten', h + ' uur ' + (m1 + dur - 10) + ' minuten'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' minuten, dus het wordt ' + h + ' uur ' + (m1 + dur) + ' minuten.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Als de grote wijzer op de klok met de klok mee \'1 heel rondje\' draait, hoeveel grote vakjes verplaatst de kleine wijzer dan?',
        '1 groot vakje (1 uur)', ['5 grote vakjes', '12 grote vakjes', '60 grote vakjes'],
        '1 rondje van de grote wijzer = 60 minuten = 1 uur; de kleine wijzer schuift precies 1 groot vakje op.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Kijk naar de klok op de afbeelding. Welke tijd hieronder klopt het best?',
        h + ' uur ' + m + ' minuten', [(h + 1) + ' uur ' + m + ' minuten', h + ' uur ' + (m + 5) + ' minuten', h + ' uur ' + (m - 5) + ' minuten'],
        'De kleine wijzer is net voorbij de ' + h + ', en de grote wijzer is voorbij de ' + (Math.floor(m / 5) * 5) + ' minuten en nog ' + (m % 5) + ' kleine streepjes verder, dat is ' + h + ' uur ' + m + ' minuten.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Kijk naar de klok op de afbeelding. Hoe laat is het nu? (Veelvoorkomende valkuil: let op, de kleine wijzer is nog niet bij de ' + (h + 1) + '!)',
        h + ' uur 55 minuten', [(h + 1) + ' uur 55 minuten', (h + 1) + ' uur 11 minuten', h + ' uur 11 minuten'],
        'De grote wijzer wijst naar 11 (55 minuten), bijna een heel uur; hoewel de kleine wijzer heel dicht bij de ' + (h + 1) + ' staat, is hij nog niet voorbij de ' + (h + 1) + ', dus het is nog steeds ' + h + ' uur 55 minuten!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Bij 55 minuten staat de kleine wijzer dicht bij het volgende uur, waardoor je makkelijk 1 uur te laat afleest' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Het voorleesuurtje begint om ' + h + ' uur 40 minuten en eindigt om ' + (h + 1) + ' uur 15 minuten. Hoeveel minuten duurt het in totaal? (Over het hele uur heen!)',
        '35 minuten', ['25 minuten', '55 minuten', '75 minuten'],
        'In stapjes via het hele uur rekenen: ' + h + ':40 → ' + (h + 1) + ':00 is 20 minuten; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 is 15 minuten; samen 20 + 15 = 35 minuten!',
        { mode: 'fill', trap: 'Bij verstreken tijd over het hele uur heen mag je niet zomaar groot min klein doen' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'De tekenles begint om ' + h + ' uur 45 begint de les en duurt 35 minuten. Hoe laat is de les afgelopen?',
        (h + 1) + ' uur 20', [h + ' uur 80', (h + 1) + ' uur 10', (h + 1) + ' uur 35'],
        '45 + 35 = 80 min = 1 uur 20 min, dus na doorschuiven krijg je ' + (h + 1) + ' uur 20!',
        { mode: 'mc', trap: 'Na 60 minuten komt er 1 uur bij (niet na 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'De bus komt om ' + h + ' uur 10 aan bij het eindpunt. De rit duurde 30 minuten. Hoe laat is de bus vertrokken?',
        (h - 1) + ' uur 40', [h + ' uur 40', (h - 1) + ' uur 20', (h - 1) + ' uur 80'],
        '10 min is te weinig om 30 min af te trekken; leen 1 uur (= 60 min): ' + (h - 1) + ' uur 70 - 30 min = ' + (h - 1) + ' uur 40!',
        { mode: 'mc', trap: 'Terugrekenen over een heel uur (60 min lenen)' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'De wandklok in de afbeelding loopt 10 minuten voor op de juiste tijd. Hoe laat is het nu echt?',
        h + ' uur 15', [h + ' uur 35', (h - 1) + ' uur 15', h + ' uur 25'],
        'De klok geeft ' + h + ' uur 25. Omdat de klok 10 minuten \'voorloopt\', moet je 10 minuten aftrekken voor de juiste tijd: ' + h + ' uur 15 (niet optellen!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Als de klok voorloopt, moet je aftrekken voor de juiste tijd' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' heeft 1 uur en 10 minuten geleerd, ' + p[1] + ' heeft 75 minuten geleerd. Wie heeft het langst geleerd en hoeveel minuten langer?',
        p[1] + ' heeft langer geleerd, 5 minuten langer', [p[0] + ' heeft langer geleerd, 35 minuten langer', p[1] + ' heeft langer geleerd, 65 minuten langer', 'Beiden even lang'],
        '1 uur 10 min = 60 + 10 = 70 minuten < 75 minuten, ' + p[1] + ' heeft 75 - 70 = 5 minuten langer geleerd.',
        { mode: 'mc', trap: '1 uur 10 min onterecht als 110 minuten rekenen' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Verhaalsom) Om 8 uur 30 \'s ochtends begint de eerste les (35 minuten), daarna is er 15 minuten pauze en vervolgens de tweede les (35 minuten). Hoe laat eindigt de tweede les?',
        '9 uur 55', ['9 uur 40', '10 uur 05', '9 uur 15'],
        'Totale duur = 35 + 15 + 35 = 85 minuten = 1 uur 25 minuten; 8 uur 30 + 1 uur 25 min = 9 uur 55!',
        { mode: 'word', trap: 'Drie tijdsduren optellen en omrekenen naar uren' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Verhaalsom) Een bezoek aan het wetenschapsmuseum begint om 8 uur 45 \'s ochtends en eindigt om 11 uur 20 \'s ochtends. Hoeveel uur en minuten duurt het bezoek in totaal?',
        '2 uur en 35 minuten', ['3 uur en 25 minuten', '2 uur en 25 minuten', '3 uur en 35 minuten'],
        '8:45 → 10:45 is 2 uur; 10:45 → 11:20 is 35 minuten; samen 2 uur en 35 minuten!',
        { mode: 'word', trap: 'Tijdsverschil over meerdere uren met minuten lenen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Welk deel van de dag betekenen de Engelse afkortingen \'a.m.\' en \'p.m.\'?',
        'a.m. betekent \'s ochtends (voor de middag), p.m. betekent \'s middags/\'s avonds (na de middag)',
        ['a.m. betekent \'s middags/\'s avonds, p.m. betekent \'s ochtends', 'Beide betekenen \'s ochtends', 'a.m. betekent \'s avonds, p.m. betekent \'s middags'],
        'De ochtend (van 12 uur \'s nachts tot vóór 12 uur \'s middags) gebruikt a.m.; de middag/avond (van 12 uur \'s middags tot vóór 12 uur \'s nachts) gebruikt p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Daan ontbijt elke ochtend om 7 uur 30 voordat hij naar school gaat. Hoe schrijf je deze tijd?',
        '7:30 a.m. (7 uur 30 \'s ochtends)', ['7:30 p.m. (7 uur 30 \'s avonds)', '19:30 a.m.', '7 uur 30 \'s avonds'],
        'De vroege ochtend hoort bij de ochtend (a.m.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Het gezin eet om 7 uur \'s avonds avondeten. Hoe schrijf je dat in het 12-uursformaat?',
        '7:00 p.m. (7 uur \'s avonds)', ['7:00 a.m. (7 uur \'s ochtends)', '7 uur \'s ochtends', '7:00 noon'],
        'Vanaf 12 uur \'s middags tot vóór middernacht hoort bij p.m.; 7 uur \'s avonds schrijf je als 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Hoeveel uur zitten er in één dag (etmaal)? Hoeveel rondjes draait de kleine wijzer op de klok?',
        '24 uur, 2 rondjes', ['12 uur, 1 rondje', '24 uur, 1 rondje', '60 uur, 2 rondjes'],
        '12 uur a.m. + 12 uur p.m. = 24 uur; de kleine wijzer draait 2 hele rondjes.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' dagen hebben in totaal hoeveel uur?',
        (d * 24) + ' uur', [(d * 12) + ' uur', (d * 60) + ' uur', (d + 24) + ' uur'],
        '1 dag = 24 uur, ' + d + ' dagen = ' + d + ' × 24 = ' + (d * 24) + ' uur.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Welke van de volgende tijden is op dezelfde dag het \'vroegst\'?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'De ochtend (a.m.) is vroeger dan de middag/avond (p.m.), dus 8:15 a.m. is het vroegst.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Welke van de volgende tijden is op dezelfde dag het \'laatst\'?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. \'s avonds ligt het dichtst bij middernacht en is dus het laatst.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Na school kijkt Emma naar de wandklok op de afbeelding voordat ze haar huiswerk maakt. Hoe schrijf je deze tijd?',
        '3:45 p.m. (3 uur 45 \'s middags)', ['3:45 a.m. (3 uur 45 \'s nachts)', '4:45 p.m.', '3:09 p.m.'],
        'Na schooltijd is in de middag (p.m.). De klok wijst 3 uur 45 aan, dus dat is 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'De bibliotheek gaat om ' + h + ' uur \'s ochtends open. Hoe laat is het ' + add + ' uur later?',
        '\'s ochtends ' + (h + add) + ' uur', ['\'s middags ' + (h + add) + ' uur', '\'s ochtends ' + (h + add + 1) + ' uur', '\'s ochtends ' + (h - add) + ' uur'],
        h + ' + ' + add + ' = ' + (h + add) + ', het is nog vóór 12 uur \'s middags, dus \'s ochtends ' + (h + add) + ' uur.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, '\'s middags ' + h + ' uur precies begint de zwemtraining. Hoe laat is het ' + add + ' uur later?',
        '\'s middags ' + (h + add) + ' uur', ['\'s ochtends ' + (h + add) + ' uur', '\'s middags ' + (h + add + 1) + ' uur', '\'s middags ' + (h + 1) + ' uur'],
        '\'s middags ' + (h + add) + ' uur.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Hoeveel uur is \'een halve dag\'?',
        '12 uur', ['6 uur', '24 uur', '30 uur'],
        '1 dag = 24 uur, een halve dag = 24 ÷ 2 = 12 uur.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Op welk tijdstip begint een nieuwe dag?',
        '12 uur \'s nachts (middernacht)', ['12 uur \'s middags (middaguur)', '6 uur \'s ochtends (zonsopkomst)', '6 uur \'s avonds (zonsondergang)'],
        'Elke dag begint om 12 uur \'s nachts (middernacht) en eindigt de volgende nacht om 12 uur \'s nachts (samen 24 uur).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Als je \'s middags luncht en de klok staat op 12 uur 30, schrijf je dan \'a.m.\' of \'p.m.\'?',
        '12 uur 30 \'s middags (12:30 p.m.)', ['12 uur 30 \'s nachts (12:30 a.m.)', 'Geen van beide (noch a.m. noch p.m.)', '1 uur 30 \'s middags'],
        'Na 12 uur \'s middags begint p.m.! 12 uur 30 \'s middags schrijf je als 12:30 p.m.; 12:30 a.m. is midden in de nacht!',
        { mode: 'mc', trap: '12:30 \'s middags onterecht als a.m. schrijven' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Diep in de nacht, als iedereen slaapt, is het 15 minuten na middernacht (12 uur 15). Schrijf je \'a.m.\' of \'p.m.\'?',
        '12:15 a.m. (12 uur 15 \'s nachts)', ['12:15 p.m. (12 uur 15 \'s middags)', '1:15 p.m.', '12:15 noon'],
        '12 uur \'s nachts (middernacht) is het begin van een nieuwe dag, dus 15 minuten na middernacht is 12:15 a.m.!',
        { mode: 'mc', trap: '12:15 \'s nachts onterecht als p.m. schrijven' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Het is nu \'s ochtends ' + h + ' uur precies. Hoe laat is het over ' + add + ' uur? (Let op: je gaat over 12 uur \'s middags heen!)',
        '\'s middags ' + end + ' uur', ['\'s ochtends ' + end + ' uur', '\'s middags ' + (h + add) + ' uur', '\'s ochtends ' + (h + add) + ' uur'],
        'Van \'s ochtends ' + h + ' uur tot 12 uur \'s middags is ' + (12 - h) + ' uur; de overige ' + end + ' uur vallen in de middag, dus het wordt \'s middags ' + end + ' uur!',
        { mode: 'mc', trap: 'Over 12 uur \'s middags heen vergeten a.m. te veranderen in p.m.' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Een winkel is open van \'s ochtends ' + h1 + ' uur tot \'s middags ' + h2 + ' uur. Hoeveel uur is de winkel in totaal open?',
        diff + ' uur', [Math.abs(h1 - h2) + ' uur', (diff + 1) + ' uur', (diff - 1) + ' uur'],
        '\'s ochtends ' + h1 + ' uur tot 12 uur \'s middags is ' + (12 - h1) + ' uur, en van 12 uur \'s middags tot \'s middags ' + h2 + ' uur is ' + h2 + ' uur, samen ' + diff + ' uur (je mag niet ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Over 12 uur \'s middags heen mag je de uren niet zomaar van elkaar aftrekken' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Zet deze vier tijden op dezelfde dag van [vroeg naar laat] (alleen punten als alles goed is): 12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. (\'s nachts) is het vroegst! Daarna 9:00 a.m., dan 12:30 p.m. (\'s middags) en als laatste 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. is het vroegste tijdstip van de dag' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Vanaf "\'s ochtends ' + h + ' uur precies" duurt het precies 12 uur. Hoe laat is het dan?',
        '\'s middags ' + h + ' uur', ['\'s ochtends ' + h + ' uur', 'De volgende ochtend ' + h + ' uur', '12 uur \'s middags precies'],
        'Na 12 uur wisselt het van de ochtend naar hetzelfde uur in de middag/avond: \'s middags/\'s avonds ' + h + ' uur!',
        { mode: 'mc', trap: 'Na 12 uur blijft het uurgetal gelijk, maar wisselt a.m. en p.m.' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Verhaalsom) Sophie gaat \'s avonds om ' + bed + ' uur precies (' + bed + ':00 p.m.) naar bed en staat de volgende ochtend om ' + wake + ' uur precies (' + wake + ':00 a.m.) op. Hoeveel uur heeft ze in totaal geslapen?',
        hrs + ' uur', [Math.abs(bed - wake) + ' uur', (hrs + 2) + ' uur', (hrs - 1) + ' uur'],
        '\'s Avonds van ' + bed + ' uur tot 12 uur \'s nachts is ' + (12 - bed) + ' uur, en van middernacht tot \'s ochtends ' + wake + ' uur is ' + wake + ' uur, samen ' + hrs + ' uur!',
        { mode: 'word', trap: 'Slaapuren over middernacht heen in twee stukken optellen' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Verhaalsom) Een tentoonstellingshal is open van 10 uur 30 \'s ochtends tot 2 uur \'s middags precies. Hoeveel uur en minuten is de hal in totaal open?',
        '3 uur en 30 minuten', ['4 uur en 30 minuten', '8 uur en 30 minuten', '2 uur 30 minuten'],
        '10:30 uur → 12:00 uur (\'s middags) = 1 uur 30 minuten; plus 12:00 uur → 14:00 uur = 2 uur; samen 3 uur 30 minuten!',
        { mode: 'word', trap: 'Totale openingstijd over de middag heen met een half uur' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Welke van de volgende is een wettig bankbiljet dat in Hongkong in omloop is?',
        '50 dollar', ['5 dollar', '2 dollar', '30 dollar'],
        'Bankbiljetten in Hongkong hebben een waarde van 10, 20, 50, 100, 500 en 1000 dollar; 5 dollar en 2 dollar zijn munten, en een biljet van 30 dollar bestaat niet.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 biljet van ' + pack[0] + ' dollar kun je precies omwisselen voor hoeveel biljetten van ' + pack[1] + ' dollar?',
        pack[2] + ' stickers', [(pack[2] * 2) + ' stickers', (pack[2] + 1) + ' stickers', (pack[2] - 1 || 10) + ' stickers'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' stuks.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'In een rode envelop zitten ' + n100 + ' biljetten van 100 dollar, ' + n50 + ' biljetten van 50 dollar en ' + n20 + ' biljetten van 20 dollar. Hoeveel dollar is dat samen?',
        tot + ' euro', [(tot + 20) + ' euro', (tot - 50) + ' euro', (n100 + n50 + n20) + ' euro'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Op het prijskaartje bij het speelgoedrek staat \'$' + d + '.' + c + ' 0\'. Hoeveel dollar en hoeveel keer 10 cent is dat?',
        d + ' dollar ' + c + ' dubbeltjes', [d + ' dollar ' + (c * 10) + ' dubbeltjes', c + ' dollar ' + d + ' dubbeltjes', (d + c) + ' euro'],
        'Voor de punt staan de dollars (' + d + ' dollar), het eerste cijfer na de punt is het aantal keer 10 cent (' + c + ' keer 10 cent).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Een doos kleurpotloden kost \'' + d + ' dollar ' + c + ' keer 10 cent\'. Hoe schrijf je dat op een prijskaartje?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dollar ' + c + ' keer 10 cent schrijf je op een prijskaartje als $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Je koopt een etui van ' + price + ' dollar en betaalt met 1 biljet van 100 dollar. Hoeveel dollar krijg je terug?',
        change + ' euro', [(change + 10) + ' euro', (change - 10) + ' euro', price + ' euro'],
        '100 − ' + price + ' = ' + change + ' euro.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Een boek kost ' + p1 + ' dollar en een puzzel kost ' + p2 + ' dollar. Hoeveel dollar moet je samen betalen voor deze twee artikelen?',
        tot + ' euro', [Math.abs(p1 - p2) + ' euro', (tot - 10) + ' euro', (tot + 10) + ' euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Emma koopt een doosje sushi van $' + price.toFixed(2) + ' en betaalt met 1 biljet van 50 dollar. Hoeveel dollar krijgt ze terug?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50 dollar min ' + d + ' dollar blijft ' + (50 - d) + ' dollar, en nog min 50 cent geeft $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'In een portemonnee zitten 1 biljet van 50 dollar, ' + n10 + ' munten van 10 dollar en ' + n5 + ' munten van 5 dollar. Hoeveel dollar is dat samen?',
        tot + ' euro', [(tot + 5) + ' euro', (tot - 10) + ' euro', (50 + n10 + n5) + ' euro'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Welk van de huidige bankbiljetten in Hongkong heeft de grootste waarde?',
        '1 000 dollar', ['500 dollar', '100 dollar', '2 000 dollar'],
        'Het grootste bankbiljet in Hongkong is 1 000 dollar (in de volksmond de \'gouden os\' genoemd).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Brood kost $' + d1 + '.30 en melk kost $' + d2 + '.50. Hoeveel kosten ze samen in dollars?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Dollars plus dollars geeft ' + (d1 + d2) + ' dollar, 30 cent plus 50 cent geeft 80 cent, samen $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Welk van de volgende artikelen is het goedkoopst?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Vergelijk eerst de dollars (19 < 20) en daarna de tientallen centen (80 cent < 90 cent), dus $19.80 is het goedkoopst.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Vergelijk de twee prijskaartjes \'$' + d + '.50\' en \'$' + d + '.05\'. Welke uitspraak is juist?',
        '$' + d + '.50 is ' + d + ' dollar en 50 cent, en is duurder dan $' + d + '.05(' + d + ' dollar en 5 cent)',
        ['Beide prijskaartjes zijn even duur, allebei ' + d + ' dollar en 50 cent', '$' + d + '.05 is duurder', '$' + d + '.50 is ' + d + ' dollar en 5 cent'],
        'Het 1e cijfer na de punt is 10 cent (50 cent = 5 × 10 cent), het 2e cijfer is 1 cent (05 cent). Het verschil is 45 cent!',
        { mode: 'mc', trap: 'Verwarring tussen .50 (50 cent) en .05 (5 cent)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Je koopt speelgoed van $' + price.toFixed(2) + ' en betaalt met een biljet van 50 dollar. Hoeveel dollar krijg je terug? (Let op: 1 dollar wisselen naar 100 cent!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (reken niet per ongeluk $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Vergeten 1 dollar te lenen bij aftrekken van dollars en centen' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Sem heeft alleen maar biljetten van \'20 dollar\' bij zich. Hij wil speelgoed kopen van ' + price + ' dollar. Hoeveel biljetten van 20 dollar moet hij minimaal geven?',
        notes + ' stickers', [(notes - 1) + ' stickers', (notes + 1) + ' stickers', price + ' stickers'],
        (notes - 1) + ' biljetten zijn maar ' + ((notes - 1) * 20) + ' dollar en dat is niet genoeg; je moet minimaal ' + notes + ' biljetten geven (samen ' + (notes * 20) + ' dollar)!',
        { mode: 'fill', trap: 'Aantal bankbiljetten naar boven afronden bij betalen' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Een schooltas kost ' + p + ' dollar. Mama betaalt met 2 biljetten van 50 dollar. Hoeveel dollar krijgt ze terug?',
        change + ' euro', [(p - 50) + ' euro', (change + 10) + ' euro', (50 + change) + ' euro'],
        '2 biljetten van 50 dollar = 100 dollar; wisselgeld = 100 - ' + p + ' = ' + change + ' euro.',
        { mode: 'fill', trap: 'Eerst het totaalbedrag van meerdere bankbiljetten berekenen' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Een sapje kost $' + d1 + '.50 en een taartje kost $' + d2 + '.50. Hoeveel dollar moet je samen betalen?',
        tot + ' euro', [(d1 + d2) + ' euro', '$' + (d1 + d2) + '.50', (tot + 1) + ' euro'],
        '50 cent + 50 cent = 1 dollar, dus ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dollar!',
        { mode: 'fill', trap: 'Twee keer 50 cent wordt samen 1 dollar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Lucas heeft maar 1 biljet van 50 dollar. Hij wil een voorleesboek van ' + p1 + ' dollar en een doos bouwblokken van ' + p2 + ' dollar kopen. Heeft hij genoeg geld? Hoeveel dollar komt hij tekort?',
        'Niet genoeg, mist ' + need + ' euro', ['Genoeg, over: ' + need + ' euro', 'Niet genoeg, mist 22 dollar', 'Precies genoeg'],
        'Totaalprijs = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dollar > 50 dollar, mist ' + (p1 + p2) + ' − 50 = ' + need + ' euro.',
        { mode: 'mc', trap: 'Bepalen of er genoeg geld is en het verschil berekenen' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Vraagstuk met berekening) Een doosje klei kost ' + p + ' dollar. Tante Julia koopt 3 doosjes en betaalt met 1 biljet van 100 dollar. Hoeveel dollar krijgt ze terug?',
        change + ' euro', [tot + ' euro', (100 - p) + ' euro', (change + 10) + ' euro'],
        'Totale prijs voor 3 doosjes = ' + p + ' × 3 = ' + tot + ' dollar; wisselgeld = 100 - ' + tot + ' = ' + change + ' euro.',
        { mode: 'word', trap: 'Eerst de totaalprijs vermenigvuldigen en dan aftrekken van 100 dollar' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Denkvraag) Hoeveel bankbiljetten heb je minimaal nodig om met de huidige Hongkongse biljetten (10, 20, 50 en 100 dollar) precies \'80 dollar\' te maken? Welke zijn dat?',
        '3 biljetten (elk 1 biljet van 50, 20 en 10 dollar)',
        ['4 biljetten (4 biljetten van 20 dollar)', '2 biljetten (50 dollar en 30 dollar)', '8 biljetten (8 biljetten van 10 dollar)'],
        'Er bestaat geen biljet van 30 dollar! Je hebt minimaal 1 biljet van 50 dollar + 1 biljet van 20 dollar + 1 biljet van 10 dollar = 3 biljetten nodig.',
        { mode: 'mc', trap: 'Minimaal aantal bankbiljetten kiezen (geen biljet van 30 dollar)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Kijk naar de balansweegschaal in de afbeelding. Wat is zwaarder: de appel of de peer?',
        leftHeavy ? 'De appel is zwaarder' : 'De peer is zwaarder',
        [leftHeavy ? 'De peer is zwaarder' : 'De appel is zwaarder', 'Ze zijn even zwaar', 'Niet te vergelijken'],
        'De kant van de weegschaal die naar beneden zakt is zwaarder, de kant die omhoog gaat is lichter; dus ' + (leftHeavy ? 'appel' : 'peer') + ' is zwaarder.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('appel', 'peer', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Kijk naar de weegschaal in de afbeelding (elk groot streepje is 100 g). Hoeveel gram (g) weegt dit pak koekjes?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'De wijzer wijst precies naar ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Hoeveel gram (g) is gelijk aan 1 kilogram (kg)?',
        '1 000 gram', ['100 gram', '10 gram', '500 gram'],
        '1 kilogram = 1 000 gram.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kilogram is gelijk aan hoeveel gram?',
        (kg * 1000) + ' gram', [(kg * 100) + ' gram', (kg * 10) + ' gram', (kg + 1000) + ' gram'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' gram.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Een zakje chips (ongeveer 60 eenheden)', 'gram (g)', 'kilogram (kg)', 'centimeter (cm)', 'meter (m)'],
        ['Een grote watermeloen (ongeveer 4 eenheden)', 'kilogram (kg)', 'gram (g)', 'centimeter (cm)', 'uur'],
        ['Een muntstuk (ongeveer 5 eenheden)', 'gram (g)', 'kilogram (kg)', 'meter (m)', 'liter (L)'],
        ['Het gewicht van een basisschoolleerling (ongeveer 25 eenheden)', 'kilogram (kg)', 'gram (g)', 'centimeter (cm)', 'milliliter (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\': welke gewichtseenheid past het best tussen de haakjes?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Voor lichtere voorwerpen gebruik je gram (g); voor zwaardere voorwerpen of het lichaamsgewicht gebruik je kilogram (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Kijk naar de afbeelding: de twee schalen van de balansweegschaal zijn precies in evenwicht. Op de linkerschaal ligt 1 sinaasappel en op de rechterschaal staat een gewichtje van 200 g. Hoeveel gram weegt deze sinaasappel?',
        '200 gram', ['100 gram', '400 gram', '0 gram'],
        'Een horizontale weegschaal betekent dat links en rechts even zwaar zijn, dus de sinaasappel weegt 200 gram.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 sinaasappel', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Hoeveel gram is \'een halve kilogram\'?',
        '500 gram', ['50 gram', '5 gram', '250 gram'],
        'De helft van 1 000 gram is 500 gram.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Een pak koekjes weegt ' + a + ' gram en een zakje pinda\'s weegt ' + b + ' gram. Hoeveel gram wegen de twee verpakkingen samen?',
        tot + ' gram', [Math.abs(a - b) + ' gram', (tot + 100) + ' gram', (tot - 100) + ' gram'],
        a + ' + ' + b + ' = ' + tot + ' gram.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Elk pakje boter weegt ' + g + ' gram. Hoeveel pakjes boter wegen samen precies 1 kilogram?',
        cnt + ' pakjes', [(cnt * 2) + ' pakjes', (cnt + 1) + ' pakjes', '10 pakjes'],
        '1 kilogram = 1 000 gram, ' + cnt + ' × ' + g + ' = 1 000 gram.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Van een pak suiker van 1 kilogram wordt voor een taart ' + use + ' gram gebruikt. Hoeveel gram blijft er over?',
        rem + ' gram', [(use - 100) + ' gram', (rem + 100) + ' gram', (1000 + use) + ' gram'],
        '1 000 − ' + use + ' = ' + rem + ' gram.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'In de schooltas weegt een leesboek ' + a + ' gram en een schrift weegt ' + b + ' gram. Hoeveel gram is het leesboek zwaarder dan het schrift?',
        diff + ' gram', [(a + b) + ' gram', (diff + 100) + ' gram', (diff - 10) + ' gram'],
        a + ' − ' + b + ' = ' + diff + ' gram.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Vergelijk \'1 kilogram\' en \'950 gram\'. Welke is zwaarder en hoeveel gram zwaarder?',
        '1 kg is zwaarder, 50 g zwaarder', ['950 g is zwaarder, 949 g zwaarder', 'Ze zijn even zwaar', '1 kg is zwaarder, 150 g zwaarder'],
        '1 kg = 1 000 g > 950 g, het verschil is 1 000 - 950 = 50 g.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Bekijk de weegschaal op de afbeelding (elke grote streep is 100 g, elke kleine streep is 50 g). De wijzer staat precies tussen twee grote strepen in. Hoeveel gram weegt deze tros bananen?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Elke kleine streep is 50 g, de wijzer wijst naar ' + g + ' g (let op: niet 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Half streepje aflezen op weegschaal (helft van 100 g is 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Als je \'1 kg watten\' en een \'blok ijzer van 1 000 g\' op de twee schalen van een balans legt, wat gebeurt er dan?',
        'Hij blijft horizontaal in balans (ze zijn even zwaar)', ['De kant van het blok ijzer zakt', 'De kant van de watten zakt', 'De watten vliegen omhoog'],
        '1 kg = 1 000 g, beide gewichten zijn precies gelijk, ongeacht het volume of het materiaal!',
        { mode: 'mc', trap: 'Gewicht verkeerd beoordelen op basis van materiaal of volume' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Fruit wegen op een balans: een appel is zwaarder dan een sinaasappel, een peer is zwaarder dan een appel. Welk stuk fruit is het [LICHTST]? (Let op: er wordt gevraagd naar het lichtst!)',
        'sinaasappel', ['appel', 'peer', 'Niet te vergelijken'],
        'Van zwaar naar licht: peer > appel > sinaasappel, dus de \'sinaasappel\' is het lichtst (antwoord niet per ongeluk de zwaarste peer!).',
        { mode: 'mc', trap: 'Drie voorwerpen vergelijken en vragen naar de lichtste' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Bekijk de balans in evenwicht: 1 ananas weegt evenveel als 3 gelijke citroenen. Als elke citroen ' + sm + ' g weegt, hoeveel gram weegt 1 ananas dan?',
        big + ' gram', [sm + ' gram', (sm * 2) + ' gram', (sm + 3) + ' gram'],
        sm + ' × 3 = ' + big + ' gram.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananas', '3 citroenen', 0), trap: 'Gelijke gewichten vervangen op een balans' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Een schaal met druiven weegt op de weegschaal samen ' + tot + ' g. De lege schaal weegt ' + bowl + ' g. Hoeveel gram is het nettogewicht van de druiven?',
        net + ' gram', [(tot + bowl) + ' gram', tot + ' gram', (net - bowl) + ' gram'],
        'Nettogewicht = ' + tot + ' − ' + bowl + ' = ' + net + ' gram.',
        { mode: 'fill', trap: 'Vergeten de lege schaal af te trekken bij het wegen' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Zak A met fruit weegt ' + a + ' g en is ' + diff + ' g \'zwaarder\' dan zak B. Hoeveel gram weegt het fruit in zak B?',
        b + ' gram', [(a + diff) + ' gram', (b + 100) + ' gram', (a - 100) + ' gram'],
        'Zak A is zwaarder, dus zak B is lichter; gebruik aftrekken: ' + a + ' − ' + diff + ' = ' + b + ' gram.',
        { mode: 'fill', trap: 'Omgekeerde vergelijking: aftrekken bij \'zwaarder\'' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Redactiesom) Leg ' + n + ' even zware sinaasappels op de weegschaal; samen wegen ze ' + tot + ' g. Hoeveel gram weegt elke sinaasappel?',
        each + ' gram', [(tot * n) + ' gram', (tot - n) + ' gram', (each + 50) + ' gram'],
        'Gewicht per sinaasappel = ' + tot + ' ÷ ' + n + ' = ' + each + ' gram.',
        { mode: 'word', trap: 'Totaalgewicht delen om gewicht per stuk te vinden' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Denkvraag) De balans laat zien: 1 meloen is even zwaar als 2 peren, en 1 peer is even zwaar als 3 perziken. Met hoeveel perziken is 1 meloen even zwaar?',
        '6 getallen', ['5 getallen', '3 keer', '4 getallen'],
        '2 peren = 2 × 3 = 6 perziken, dus 1 meloen is even zwaar als 6 perziken (tel niet 2 + 3 = 5 op!).',
        { mode: 'mc', trap: 'Dubbele vervanging op balans vereist vermenigvuldigen, niet optellen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Bekijk de afbeelding. Wat voor hoek is dit?',
        'Rechte hoek', ['Scherpe hoek', 'Stompe hoek', 'Gestrekte hoek'],
        'De twee benen staan loodrecht op elkaar (past precies op de rechte hoek van een geodriehoek); dit is een rechte hoek.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Bekijk de afbeelding. Deze hoek is kleiner dan een rechte hoek. Hoe heet deze hoek?',
        'Scherpe hoek', ['Rechte hoek', 'Stompe hoek', 'gebogen lijn'],
        'Een hoek die kleiner is dan een rechte hoek heet een \'scherpe hoek\'.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Bekijk de afbeelding. Deze hoek is groter dan een rechte hoek. Hoe heet deze hoek?',
        'Stompe hoek', ['Scherpe hoek', 'Rechte hoek', 'Gestrekte hoek'],
        'Een hoek die groter is dan een rechte hoek (maar nog geen rechte lijn is) heet een \'stompe hoek\'.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Waaruit bestaat een \'hoek\'?',
        '1 hoekpunt en 2 rechte benen', ['2 hoekpunten en 1 recht been', '1 hoekpunt en 2 gebogen lijnen', '3 hoekpunten en 3 rechte benen'],
        'Elke hoek heeft 1 scherp hoekpunt en 2 rechte benen die vanuit het hoekpunt vertrekken.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Zet \'stompe hoek, scherpe hoek, rechte hoek\' van [KLEIN NAAR GROOT] (alleen punten als alles goed is):',
        'Scherpe hoek < Rechte hoek < Stompe hoek', ['Rechte hoek < Scherpe hoek < Stompe hoek', 'Stompe hoek < Rechte hoek < Scherpe hoek', 'Scherpe hoek < Stompe hoek < Rechte hoek'],
        'Een scherpe hoek is kleiner dan een rechte hoek en een stompe hoek is groter dan een rechte hoek, dus scherpe hoek < rechte hoek < stompe hoek.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Bekijk de klok op de afbeelding (' + h + ' uur precies). Wat voor hoek is de kleinste hoek tussen de kleine en de grote wijzer?',
        'Rechte hoek', ['Scherpe hoek', 'Stompe hoek', 'Geen hoek'],
        'Om 3 uur en om 9 uur staan de kleine en grote wijzer precies loodrecht op elkaar en vormen een rechte hoek!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Bekijk de klok op de afbeelding (' + h + ' uur precies). Wat voor hoek is de kleinste hoek tussen de kleine en de grote wijzer?',
        'Scherpe hoek', ['Rechte hoek', 'Stompe hoek', 'Cirkel'],
        'De opening is kleiner dan de rechte hoek van 3 uur, dus het is een scherpe hoek.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Bekijk de klok op de afbeelding (' + h + ' uur precies). Wat voor hoek is de kleinste hoek tussen de kleine en de grote wijzer?',
        'Stompe hoek', ['Scherpe hoek', 'Rechte hoek', 'Geen hoek'],
        'De opening is groter dan de rechte hoek van 3 uur, dus het is een stompe hoek.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Hoeveel rechte hoeken heeft de voorkant van een rechthoekig rekenboek in totaal?',
        '4 getallen', ['2 munten', '3 keer', '1 munt'],
        'Alle vier de hoeken van een rechthoek zijn rechte hoeken.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Wat voor hoeken zijn de drie hoeken van een geodriehoek in je etui?',
        '1 rechte hoek en 2 scherpe hoeken', ['Alle 3 zijn rechte hoeken', '1 rechte hoek, 1 scherpe hoek en 1 stompe hoek', '2 rechte hoeken en 1 scherpe hoek'],
        'Een rechthoekige geodriehoek heeft altijd 1 rechte hoek en 2 scherpe hoeken.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Als je geen gradenboog bij de hand hebt, hoe controleer je het nauwkeurigst of een hoek een \'rechte hoek\' is?',
        'Vergelijken met de rechte hoek van een geodriehoek (of een rechte hoek van een vel papier)',
        ['De lengte van beide benen meten met een liniaal', 'Gewoon op het oog gokken', 'Meten hoe zwaar de hoek is'],
        'Leg het hoekpunt en de benen van de rechte hoek van de geodriehoek langs de hoek; als ze precies samenvallen, is het een rechte hoek.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Als je de twee bladen van een schaar steeds verder opent, wat gebeurt er dan met de hoek ertussen?',
        'Steeds groter', ['Steeds kleiner', 'Blijft helemaal gelijk', 'Wordt een gebogen lijn'],
        'De grootte van een hoek hangt af van hoe ver de twee benen \'openstaan\': hoe verder open, hoe groter de hoek!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Als je de twee rechte benen van een scherpe hoek met een liniaal elk 5 cm langer tekent, wat gebeurt er dan met de grootte van de hoek?',
        'Blijft helemaal gelijk', ['Wordt groter', 'Wordt kleiner', 'Wordt een rechte hoek'],
        'De grootte van een hoek hangt alleen af van de opening tussen de benen, niet van hoe lang of kort de benen zijn getekend!',
        { mode: 'mc', trap: 'Ten onrechte denken dat langere benen een grotere hoek geven' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Daan bekijkt een rechte hoek in een boek door een \'vergrootglas dat 5 keer vergroot\'. Wat voor hoek ziet hij door het vergrootglas?',
        'Nog steeds een rechte hoek', ['Wordt een stompe hoek', 'Wordt 5 rechte hoeken', 'Wordt een scherpe hoek'],
        'Een vergrootglas maakt de lijnen alleen dikker en langer, maar verandert de opening tussen de benen niet, dus het blijft een rechte hoek!',
        { mode: 'mc', trap: 'Ten onrechte denken dat een hoek groter wordt door een vergrootglas' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Vergelijk een \'rechte hoek van het grote schoolbord\' met een \'rechte hoek van een kleine geodriehoek\'. Welke hoek is groter?',
        'Beide rechte hoeken zijn even groot', ['De rechte hoek van het grote schoolbord is groter', 'De rechte hoek van de kleine geodriehoek is groter', 'Niet te vergelijken'],
        'Alle rechte hoeken ter wereld staan precies even ver open en zijn dus even groot!',
        { mode: 'mc', trap: 'Alle rechte hoeken zijn even groot' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Hoeveel stompe hoeken mag een stomphoekige driehoek maximaal hebben onder zijn 3 hoeken, en wat voor hoeken zijn de andere?',
        'Maar 1 stompe hoek, de andere 2 zijn beide scherpe hoeken', ['Mag 2 stompe hoeken hebben', '1 stompe hoek, 1 rechte hoek en 1 scherpe hoek', 'Alle 3 zijn stompe hoeken'],
        'Een driehoek kan maximaal 1 stompe hoek (of 1 rechte hoek) hebben; de andere 2 zijn altijd scherpe hoeken!',
        { mode: 'mc', trap: 'Een driehoek heeft maximaal 1 stompe hoek' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Bekijk de klok op \'3:30\'. Is de hoek tussen de kleine en grote wijzer een rechte, scherpe of stompe hoek? (Let op: de kleine wijzer is al voorbij de 3!)',
        'Scherpe hoek', ['Rechte hoek', 'Stompe hoek', 'Gestrekte hoek'],
        'Om 3:30 staat de kleine wijzer precies tussen 3 en 4. Hij staat maar 2.5 uurstrepen van de grote wijzer op 6 af (minder dan 3 uurstrepen voor een rechte hoek), dus het is een scherpe hoek!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Half 4 aanzien voor rechte hoek (is een scherpe hoek)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Welke van de volgende figuren heeft volgens de wiskunde \'geen\' hoek?',
        'Cirkel', ['vierkant', 'Driehoek', 'rechthoek'],
        'De twee benen van een hoek moeten \'rechte lijnen\' zijn; een cirkel heeft alleen een gebogen lijn en geen rechte benen, dus geen hoek.',
        { mode: 'mc', trap: 'Benen van een hoek moeten recht zijn' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Denkvraag) Vanuit hetzelfde hoekpunt O worden 3 rechte lijnen in verschillende richtingen getekend (zoals een open waaier met 3 ribben). Hoeveel hoeken kun je in totaal tellen? (Vergeet niet de samengestelde grote hoek mee te tellen!)',
        '3 keer', ['2 munten', '1 munt', '6 getallen'],
        '1 kleine hoek links + 1 kleine hoek rechts + 1 grote samengestelde hoek = 2 + 1 = 3 hoeken!',
        { mode: 'mc', trap: 'Vergeten de samengestelde grote hoek mee te tellen' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Denkvraag) Knip langs een rechte lijn één hoek van een rechthoekig knutselblaadje af (de kniplijn gaat niet door andere hoekpunten). Hoeveel \'rechte hoeken\' blijven er over in de vijfhoek die overblijft?',
        '3 rechte hoeken (en er komen 2 stompe hoeken bij)', ['4 rechte hoeken', '2 rechte hoeken', '5 rechte hoeken'],
        'Van de oorspronkelijke 4 rechte hoeken is er 1 afgeknipt, dus er blijven 3 rechte hoeken over, en bij de nieuwe kniprand ontstaan 2 stompe hoeken!',
        { mode: 'mc', trap: 'Na afknippen van 1 hoek van rechthoek blijven 3 rechte hoeken over' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Bekijk de afbeelding. Hoe heten twee rechte lijnen die elkaar onder een rechte hoek snijden?',
        'Loodlijnen (loodrecht op elkaar)', ['Evenwijdige lijnen', 'gebogen lijn', 'Schuine lijnen'],
        'Twee rechte lijnen die elkaar onder een rechte hoek snijden, zijn loodlijnen die loodrecht op elkaar staan.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Bekijk de twee snijdende rechte lijnen op de afbeelding. Staan ze loodrecht op elkaar?',
        'Nee, want ze snijden elkaar niet onder een rechte hoek', ['Ja, als lijnen elkaar snijden staan ze altijd loodrecht', 'Ja, want het zijn allebei rechte lijnen', 'Niet te bepalen'],
        'Ze snijden elkaar met scherpe en stompe hoeken in plaats van rechte hoeken, dus ze staan niet loodrecht op elkaar!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Twee aangrenzende rechte randen van een rekenboek', 'De horizontale en verticale rand naast elkaar van een schoolbord', 'Waar de horizontale en verticale balk van een kruis elkaar snijden', 'Twee aangrenzende zijden van een vierkante vloertegel']);
      return H.mkQ(1, 'Welk van de volgende voorbeelden past het best bij \'lijnen die loodrecht op elkaar staan\'?',
        good, ['De twee evenwijdige spoorstaven van een recht spoor', 'De twee benen van de letter \'V\'', 'De twee leuningen van een schuine glijbaan'],
        good + ' snijden elkaar onder een rechte hoek en vormen een paar loodrechte lijnen.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Hoeveel paar aangrenzende zijden die loodrecht op elkaar staan (dus hoeveel rechte hoeken) heeft een rechthoek in totaal?',
        '4 paar', ['2 paar', '1 paar', '8 paar'],
        'Een rechthoek heeft 4 rechte hoeken; elke rechte hoek hoort bij 1 paar aangrenzende zijden die loodrecht op elkaar staan, dus 4 paar in totaal.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Welke van de volgende standaard gedrukte hoofdletters bevat \'loodrechte lijnstukken\'?',
        good, ['V', 'W', 'Z'],
        'De letter ' + good + ' heeft een horizontale en een verticale streep die loodrecht op elkaar staan in een rechte hoek; V, W en Z hebben alleen schuine scherpe hoeken.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['T', '工', '土', '王', '田']);
      return H.mkQ(1, 'Welk van de volgende Chinese karakters (in standaard drukletter) bevat strepen die loodrecht op elkaar staan?',
        good, ['persoon', '八', '入'],
        '"' + good + '" heeft horizontale en verticale strepen die elkaar onder een rechte hoek snijden en loodrecht op elkaar staan.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Welk hulpmiddel is het meest geschikt om vanuit een punt een nauwkeurige loodlijn op een rechte lijn te tekenen?',
        'Geodriehoek', ['Passer', 'gum', 'Een touwtje'],
        'Leg één rechthoekszijde van de geodriehoek langs de gegeven lijn en teken een lijn langs de andere rechthoekszijde om een loodlijn te krijgen.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Welk symbool tekenen we in de wiskunde meestal bij het snijpunt van twee loodrechte lijnen om aan te geven dat ze loodrecht op elkaar staan?',
        'Een klein vierkantje (het rechtehoeksignaal)', ['Een cirkeltje', 'Een golflijntje', 'Een sterretje'],
        'Door een klein vierkantje (rechtehoekteken) in de hoek bij het snijpunt te tekenen, geef je aan dat de twee lijnen een rechte hoek vormen en loodrecht op elkaar staan.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Als twee rechte lijnen elkaar loodrecht kruisen zoals een plusteken (+), hoeveel rechte hoeken worden er dan in totaal rond het snijpunt gevormd?',
        '4 getallen', ['1 munt', '2 munten', '3 keer'],
        'Alle vier de hoeken van een kruisvormig snijpunt zijn rechte hoeken, dus 4 in totaal!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'De horizontale en verticale lijn van de hoofdletter \'T\' staan loodrecht op elkaar. Hoeveel rechte hoeken zijn er bij het snijpunt?',
        '2 munten', ['1 munt', '4 getallen', '0 vlakken'],
        'Links en rechts van het snijpunt van de \'T\' zit elk 1 rechte hoek, dus 2 rechte hoeken in totaal.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'De verticale lijn en de onderste horizontale lijn van de hoofdletter \'L\' staan loodrecht op elkaar. Hoeveel rechte hoeken zitten er in de hoek?',
        '1 munt', ['2 munten', '4 getallen', '0 vlakken'],
        'De letter \'L\' heeft alleen aan de binnenkant 1 rechte hoek.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Heeft een \'gelijkzijdige driehoek\' zijden die loodrecht op elkaar staan?',
        'Nee (want alle drie de hoeken zijn scherpe hoeken)', ['Ja, 1 paar', 'Ja, 2 paar', 'Ja, 3 paar'],
        'Een gelijkzijdige driehoek heeft geen rechte hoek en daarom geen zijden die loodrecht op elkaar staan.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Bekijk de afbeelding: deze twee schuin geplaatste rechte lijnen snijden elkaar onder een rechte hoek. Zijn dit \'loodrechte lijnen\'?',
        'Ja, zolang lijnen elkaar onder een rechte hoek snijden, staan ze loodrecht op elkaar; ze hoeven niet horizontaal en verticaal te zijn',
        ['Nee, loodrechte lijnen moeten één horizontale en één verticale lijn zijn', 'Nee, want de lijnen liggen schuin', 'Ze tellen alleen als lijnen met een scherpe hoek'],
        '\'Loodrecht op elkaar\' betekent dat de hoek tussen twee lijnen een rechte hoek (90°) is; ook als de hele figuur gedraaid of schuin staat, blijven ze loodrecht op elkaar!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Schuin geplaatste loodrechte lijnen ten onrechte als niet-loodrecht beoordelen' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Een vierkant wordt door twee kruisende diagonalen in vier delen verdeeld. Hoe verhouden de \'twee diagonalen\' van het vierkant zich tot elkaar?',
        'Ze staan loodrecht op elkaar (snijden elkaar in 4 rechte hoeken)', ['Ze zijn evenwijdig aan elkaar', 'Ze snijden elkaar niet', 'Ze snijden elkaar onder een stompe hoek'],
        'De twee diagonalen van een vierkant snijden elkaar in het midden loodrecht!',
        { mode: 'mc', trap: 'Diagonalen van een vierkant staan loodrecht op elkaar' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Sophie staat op 3 meter afstand van de rechte rand van het zwembad en wil via de \'kortste route\' naar de rand lopen. Welke route moet zij nemen?',
        'In een rechte lijn loodrecht op de rand van het zwembad lopen', ['Schuin naar links lopen', 'Schuin naar rechts lopen', 'Een kronkelende weg lopen'],
        'Van alle verbindingslijnen van een punt naar een rechte lijn is het \'loodrechte lijnstuk het kortst\'!',
        { mode: 'mc', trap: 'Het loodrechte lijnstuk van een punt naar een lijn is het kortst' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Bij de standaard gedrukte hoofdletter \'H\' staat de middelste horizontale streep loodrecht op zowel de linker- als de rechter verticale streep. Hoeveel rechte hoeken worden er in totaal gevormd?',
        '4 getallen', ['2 munten', '1 munt', '8 rechte hoeken'],
        'Bij het linker snijpunt zit boven en onder elk 1 rechte hoek (2), en bij het rechter snijpunt ook boven en onder elk 1 rechte hoek (2), dus 4 rechte hoeken in totaal!',
        { mode: 'fill', trap: 'Bij het tellen van rechte hoeken in de letter H gemakkelijk de boven- of onderkant vergeten' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Hoeveel loodlijnen kun je maximaal vanuit een punt P buiten een rechte lijn op die lijn tekenen?',
        'Je kunt er maar 1 tekenen', ['Je kunt er 2 tekenen', 'Je kunt er oneindig veel tekenen', 'Je kunt er geen enkele tekenen'],
        'Door een punt buiten een lijn gaat er precies 1 lijn die loodrecht op de gegeven lijn staat!',
        { mode: 'mc', trap: 'Door een punt buiten een lijn gaat slechts 1 loodlijn' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Lijn A en lijn B snijden elkaar onder een rechte hoek. Welke uitspraak is het meest juist?',
        'Lijn A staat loodrecht op lijn B, en lijn B staat ook loodrecht op lijn A (ze staan loodrecht op elkaar)',
        ['Alleen lijn A is een loodlijn, lijn B niet', 'Alleen de horizontale lijn heet een loodlijn', 'De twee lijnen zijn evenwijdig aan elkaar'],
        'Loodrecht staan is een \'wederzijdse\' relatie tussen twee lijnen; je kunt niet zeggen dat slechts één lijn op zichzelf loodrecht is.',
        { mode: 'mc', trap: 'Loodrechtheid is een wederzijdse relatie' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Denkvraag) Teken met een liniaal een raster van 4 kleine vierkantjes (zoals het teken 田). Hoeveel rechte hoeken van 90° hebben de 4 kleine vierkantjes samen? (Elk klein vierkantje heeft 4 hoeken)',
        '16 rechte hoeken', ['4 getallen', '8 rechte hoeken', '12 getallen'],
        'Elk klein vierkantje heeft 4 rechte hoeken vanbinnen, dus 4 × 4 = 16 rechte hoeken!',
        { mode: 'fill', trap: '2×2-raster: 4 × 4 = 16 rechte hoeken vanbinnen' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Denkvraag) Teken op papier eerst twee loodrechte lijnstukken AB en BC (die samenkomen in punt B) en verbind daarna punt A en punt C met een rechte lijn. Welke figuur ontstaat er?',
        'Rechthoekige driehoek', ['vierkant', 'rechthoek', 'Gelijkzijdige driehoek'],
        'Drie rechte zijden vormen een driehoek, en omdat hoek B een rechte hoek is, ontstaat er altijd een rechthoekige driehoek!',
        { mode: 'mc', trap: 'Twee loodrechte lijnstukken waarvan de uiteinden verbonden worden, vormen een rechthoekige driehoek' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Welke beschrijving van een \'vierkant\' is helemaal juist?',
        'Alle vier de zijden zijn even lang en alle vier de hoeken zijn rechte hoeken',
        ['Alleen de overstaande zijden zijn twee aan twee even lang en alle vier de hoeken zijn rechte hoeken', 'Alle vier de zijden zijn even lang, maar er zijn geen rechte hoeken', 'Er zijn maar drie rechte hoeken'],
        'Een vierkant voldoet aan beide eigenschappen: 4 gelijke zijden + 4 rechte hoeken.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Welke beschrijving van een \'rechthoek\' is \'juist\'?',
        'De overstaande zijden zijn even lang en alle vier de hoeken zijn rechte hoeken',
        ['Alle vier de zijden zijn altijd even lang', 'Er zijn maar twee rechte hoeken', 'Er zijn geen evenwijdige zijden'],
        'Bij een rechthoek zijn beide paren overstaande zijden even lang en zijn alle vier de hoeken rechte hoeken.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Eén zijde van een vierkant is ' + s + ' cm lang. Hoe lang is elk van de andere drie zijden in cm?',
        'Allemaal ' + s + ' cm', ['Allemaal ' + (s * 2) + ' cm', 'Niet te bepalen', 'Respectievelijk ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Alle vier de zijden van een vierkant zijn even lang, dus elke zijde is ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'De bovenzijde van een rechthoek is ' + L + ' cm en de linkerzijde is ' + W + ' cm lang. Hoe lang zijn de onderzijde en de rechterzijde in cm?',
        'Onderzijde ' + L + ' cm, rechterzijde ' + W + ' cm',
        ['Onderzijde ' + W + ' cm, rechterzijde ' + L + ' cm', 'Beide zijn ' + L + ' cm', 'Beide zijn ' + W + ' cm'],
        'De overstaande zijden van een rechthoek zijn even lang: onderzijde = bovenzijde = ' + L + ' cm, rechterzijde = linkerzijde = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Wat hebben een vierkant en een rechthoek met elkaar \'gemeen\'?',
        'Ze hebben allebei 4 rechte zijden, gelijke overstaande zijden en 4 rechte hoeken',
        ['Alle 4 de zijden zijn altijd even lang', 'Ze hebben allebei maar 2 rechte hoeken', 'Het zijn allebei geen vierhoeken'],
        'Beide zijn vierhoeken met 4 rechte hoeken en overstaande zijden die even lang en evenwijdig zijn.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Welke set van 4 rietjes moet je kiezen om een \'rechthoek\' te leggen?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Bij een rechthoek zijn de overstaande zijden even lang, dus je hebt twee paar even lange rietjes nodig (5, 5 en 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Hoe moeten de lengtes van 4 rietjes zijn als je er een vierkant mee wilt leggen?',
        'Alle 4 even lang', ['2 lang en 2 kort', '3 even lang en 1 anders', 'Alle 4 verschillend van lengte'],
        'Alle vier de zijden van een vierkant moeten precies even lang zijn.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Hoeveel cm ijzerdraad heb je in totaal nodig om een vierkant te vormen met een zijde van ' + s + ' cm?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Alle vier de zijden zijn even lang: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Een rechthoekig kaartje is ' + L + ' cm lang en ' + W + ' cm breed. Wat is de totale lengte van de vier zijden in cm?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Je spant een vierkant op een vierkant spijkerbord (geobord). Als de bovenzijde ' + g + ' hokjes lang is, hoeveel hokjes moet de linkerzijde dan lang zijn?',
        g + ' hokjes', [(g * 2) + ' hokjes', (g - 1) + ' hokjes', (g + 1) + ' hokjes'],
        'De vier zijden van een vierkant zijn even lang, dus elke zijde is ' + g + ' hokjes lang.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Hoeveel rechte zijden en hoeveel hoekpunten heeft elke vierhoek altijd?',
        '4 rechte zijden, 4 hoekpunten', ['3 rechte zijden, 3 hoekpunten', '4 rechte zijden, 2 hoekpunten', '5 rechte zijden, 5 hoekpunten'],
        'Een vierhoek heeft, zoals de naam al zegt, 4 rechte zijden en 4 hoeken (hoekpunten).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Als je twee precies even grote vierkanten naast elkaar legt, welke figuur krijg je dan?',
        'rechthoek', ['vierkant', 'Driehoek', 'Cirkel'],
        'Naast elkaar wordt de lengte 2 keer zo groot terwijl de breedte gelijk blijft en de vier hoeken recht blijven, dus krijg je een rechthoek!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Welke van de volgende uitspraken over de indeling van vierhoeken op de basisschool is \'juist\'?',
        'Een vierkant is een bijzondere rechthoek (een vierkant hoort bij de rechthoeken)',
        ['Een vierkant hoort niet bij de rechthoeken', 'Alle rechthoeken zijn vierkanten', 'Een rechthoek is geen vierhoek'],
        'De definitie van een rechthoek is \'vier rechte hoeken en gelijke overstaande zijden\'. Een vierkant voldoet hier volledig aan, dus een vierkant is een bijzondere rechthoek!',
        { mode: 'mc', trap: 'Definitie (verzamelingenleer): een vierkant hoort bij de rechthoeken' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Als je een vierkant stuk papier 45° draait zodat er een punt omhoog wijst (als een ruit), is het dan nog steeds een vierkant?',
        'Het is nog steeds een vierkant (draaien verandert de vorm niet)',
        ['Nee, het is een driehoek geworden', 'Nee, een vierkant moet recht liggen', 'Het wordt een figuur zonder rechte hoeken'],
        'Draaien verandert de zijden en de rechte hoeken niet! Alle vier de zijden zijn nog even lang en alle vier de hoeken zijn recht, dus het blijft een vierkant!',
        { mode: 'mc', trap: 'Een 45° gedraaid vierkant blijft een vierkant' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Uit een rechthoekig stuk papier van ' + L + ' cm lang en ' + W + ' cm knip je een \'grootst mogelijk vierkant\'. Wat is de zijde van dit vierkant in cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Alle vier de zijden van een vierkant zijn even lang; je kunt hoogstens de kortere \'breedte\' als zijde nemen: ' + W + ' cm (als je ' + L + ' cm neemt, is het papier niet breed genoeg!).',
        { mode: 'fill', trap: 'Grootste vierkant uit rechthoek: zijde is de breedte' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Van een rechthoekig stuk papier van ' + L + ' cm lang en ' + W + ' cm knip je het grootste vierkant weg (zijde ' + W + ' cm). Wat zijn de lengte en breedte van het overgebleven rechthoekje in cm?',
        W + ' cm en ' + (L - W) + ' cm',
        [L + ' cm en ' + (L - W) + ' cm', (L - W) + ' cm en ' + (L - W) + ' cm', W + ' cm en ' + W + ' cm'],
        'Oorspronkelijke lengte ' + L + ' cm min ' + W + ' cm geeft ' + (L - W) + ' cm, de andere zijde blijft ' + W + ' cm!',
        { mode: 'mc', trap: 'Afmetingen overgebleven rechthoek na wegknippen grootste vierkant' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Hoeveel even grote vierkante kaartjes heb je minimaal nodig om zonder overlap een \'groter vierkant\' te leggen?',
        '4 kaartjes (2 × 2)', ['2 kaartjes', '3 kaartjes', '6 kaartjes'],
        'Met 2 kaartjes maak je een rechthoek, met 3 een L-vorm of een strook; je hebt minimaal 2 × 2 = 4 kaartjes nodig om een groter vierkant te maken!',
        { mode: 'mc', trap: 'Groter vierkant leggen vraagt minimaal 4 stuks (niet 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Een touw van ' + tot + ' centimeter vormt precies een vierkant. Hoe lang is een zijde van dit vierkant in centimeter?',
        s + ' centimeter', [(tot / 2) + ' centimeter', (tot - 4) + ' centimeter', (s + 2) + ' centimeter'],
        'Een vierkant heeft vier gelijke zijden: ' + tot + ' ÷ 4 = ' + s + ' centimeter.',
        { mode: 'fill', trap: 'Zijde van vierkant berekenen uit totale lengte' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Denkvraag) Met 4 even grote kleine vierkantjes maak je een 2 × 2-vierkant. Hoeveel vierkanten kun je in totaal in de hele figuur tellen? (Vergeet het grote buitenvierkant niet!)',
        '5 getallen', ['4 getallen', '6 getallen', '8 rechte hoeken'],
        '4 kleine vierkantjes + 1 groot buitenvierkant = 5 vierkanten!',
        { mode: 'fill', trap: 'Grote buitenvierkant vergeten bij tellen van samengestelde figuur' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Denkvraag) Leg 3 kleine rechthoeken naast elkaar op een rij (zoals drie gekoppelde treinwagons). Hoeveel grote en kleine rechthoeken kun je in totaal in de figuur tellen?',
        '6 getallen', ['3 keer', '4 getallen', '5 getallen'],
        '3 losse + 2 van twee delen + 1 grote van drie delen = 3 + 2 + 1 = 6 rechthoeken!',
        { mode: 'fill', trap: 'Samengestelde rechthoeken van 2 en 3 delen vergeten te tellen' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['school', 'park', 'winkelcentrum', 'zwembad', 'bibliotheek', 'Station', 'Postkantoor', 'Paviljoen'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.N + '\' staat bij \'' + m.C + '\' — in welke richting?',
        'noorden', ['zuiden', 'oosten', 'westen'],
        'De windroos geeft aan dat boven het noorden is; ' + m.N + ' Tussen ' + m.C + ' erboven, dus in het noorden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.S + '\' staat bij \'' + m.C + '\' — in welke richting?',
        'zuiden', ['noorden', 'oosten', 'westen'],
        'Boven is noord, onder is zuid; ' + m.S + ' Tussen ' + m.C + ' eronder, dus in het zuiden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.E + '\' staat bij \'' + m.C + '\' — in welke richting?',
        'oosten', ['westen', 'noorden', 'zuiden'],
        'Links is west, rechts is oost; ' + m.E + ' Tussen ' + m.C + ' rechts ervan, dus in het oosten.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.W + '\' staat bij \'' + m.C + '\' — in welke richting?',
        'westen', ['oosten', 'noorden', 'zuiden'],
        'Links is west, rechts is oost; ' + m.W + ' Tussen ' + m.C + ' links ervan, dus in het westen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['noorden', m.N], ['zuiden', m.S], ['oosten', m.E], ['westen', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Bekijk de afbeelding. Welke plaats ligt bij \'' + m.C + '"【' + pack[0] + ']?',
        pack[1], bads,
        'Vanaf ' + m.C + ' richting ' + pack[0] + ' kijken, dan zie je precies ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'In welke richting komt de zon elke ochtend op? En in welke richting gaat ze \'s avonds onder?',
        'Op in het oosten, onder in het westen', ['Op in het westen, onder in het oosten', 'Op in het noorden, onder in het zuiden', 'Op in het zuiden, onder in het noorden'],
        'De zon komt op in het oosten en gaat onder in het westen.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['oosten', 'westen'], ['westen', 'oosten'], ['noorden', 'zuiden'], ['zuiden', 'noorden']]);
      return H.mkQ(1, 'Welke richting is precies tegengesteld aan \'' + pack[0] + '\'?',
        pack[1], [pack[0], pack[0] === 'oosten' || pack[0] === 'westen' ? 'noorden' : 'oosten', pack[0] === 'oosten' || pack[0] === 'westen' ? 'zuiden' : 'westen'],
        'Oost is tegengesteld aan west, en zuid aan noord.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Als je met je gezicht naar het \'noorden\' staat, welke drie richtingen liggen er dan achter je, links van je en rechts van je?',
        'Achter is zuid, links is west, rechts is oost',
        ['Achter is zuid, links is oost, rechts is west', 'Achter is oost, links is west, rechts is zuid', 'Achter is west, links is zuid, rechts is oost'],
        'Als je naar het noorden kijkt: voor is noord, achter is zuid, links is west, rechts is oost.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, '\'s Ochtends staat Daan met zijn gezicht naar de opkomende zon (het oosten). Welke richting ligt er achter hem?',
        'westen', ['oosten', 'noorden', 'zuiden'],
        'Als je naar het oosten kijkt, ligt het tegenovergestelde recht achter je: het westen.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Welke richtingen kom je op een kompas achter elkaar tegen als je bij \'noord\' begint en \'met de klok mee\' gaat?',
        'Noord → Oost → Zuid → West', ['Noord → West → Zuid → Oost', 'Noord → Zuid → Oost → West', 'Oost → Noord → West → Zuid'],
        'Volgorde met de klok mee: \'Noord, Oost, Zuid, West\'.', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Welk hulpmiddel helpt ons de richtingen oost, zuid, west en noord te bepalen als we verdwalen tijdens een wandeling?',
        'Kompas', ['liniaal', 'Een weegschaal', 'Maatbeker'],
        'Een kompas gebruikt het aardmagnetisme om noord en zuid aan te wijzen.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Bekijk de afbeelding. Emma vertrekt vanaf \'' + m.S + '\', gaat langs \'' + m.C + '\' en loopt naar \'' + m.N + '\'. In welke richting loopt zij steeds?',
        'noorden', ['zuiden', 'oosten', 'westen'],
        'Ze loopt recht van onder naar boven, dat is naar het noorden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Tussen ' + pl[1] + ' in het oosten. Dan ligt ' + pl[1] + ' Tussen ' + pl[0] + ' in welke richting?',
        'westen', ['oosten', 'noorden', 'zuiden'],
        'Als je de plekken omdraait, keert de richting ook om: ' + pl[1] + ' Tussen ' + pl[0] + ' in het westen!',
        { mode: 'mc', trap: 'Referentiepunt omdraaien betekent omgekeerde richting' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Sophie staat met haar gezicht naar het \'zuiden\'. Welke richting ligt aan haar [rechterkant]? (Let op: zeg niet zomaar oost!)',
        'westen', ['oosten', 'noorden', 'zuiden'],
        'Als je naar het zuiden kijkt, ben je een halve slag gedraaid: links is oost en rechts wordt west!',
        { mode: 'mc', trap: 'Naar het zuiden kijken draait links en rechts om' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, '\'s Avonds staat Sem met zijn gezicht naar de ondergaande zon (het westen). Welke richting ligt aan zijn [rechterkant]?',
        'noorden', ['zuiden', 'oosten', 'westen'],
        'Als je naar het westen kijkt, ga je met de klok mee van west → noord: rechts is dus het noorden!',
        { mode: 'mc', trap: 'Naar het westen kijken: rechts is noord' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Bekijk de afbeelding. \'' + m.C + '\' staat bij \'' + m.E + '\'? (Let op: kijk vanuit \'' + m.E + '\' als middelpunt!)',
        'westen', ['oosten', 'noorden', 'zuiden'],
        'Als je bij ' + m.E + ' staat en kijkt naar ' + m.C + ', ligt dat links, dus in het westen!',
        { mode: 'mc', svg: m.svg, trap: 'Het middelpunt ligt niet in het midden van de kaart' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Bekijk de afbeelding. Daan loopt eerst van \'' + m.E + '\' naar \'' + m.C + '\' en daarna naar \'' + m.S + '\'. In welke twee richtingen loopt hij achtereenvolgens?',
        'Eerst naar het westen, dan naar het zuiden', ['Eerst naar het oosten, dan naar het zuiden', 'Eerst naar het westen, dan naar het noorden', 'Eerst naar het zuiden, dan naar het westen'],
        m.E + ' → ' + m.C + ' is naar links (west), ' + m.C + ' → ' + m.S + ' is naar beneden (zuid).',
        { mode: 'mc', svg: m.svg, trap: 'Twee opeenvolgende richtingen bepalen' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'In de winter waait de \'noordenwind\' (de wind komt uit het noorden). In welke richting wappert de vlag op het schoolplein?',
        'zuiden', ['noorden', 'oosten', 'westen'],
        'Een noordenwind waait van het noorden naar het zuiden, dus de vlag wappert naar het zuiden!',
        { mode: 'mc', trap: 'Windrichting geeft de herkomst aan; de vlag wappert de andere kant op' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Puzzelvraag) Vier winkels staan op een rij van west naar oost: de bakkerij ligt ten westen van de boekhandel, de speelgoedwinkel ligt ten oosten van de boekhandel en de bloemenwinkel ligt ten westen van de bakkerij. Welke winkel ligt het meest [westelijk]?',
        'Bloemenwinkel', ['bakkerij', 'boekwinkel', 'speelgoedwinkel'],
        'Van west naar oost: Bloemenwinkel → Bakkerij → Boekhandel → Speelgoedwinkel. Het meest westelijk ligt de bloemenwinkel!',
        { mode: 'mc', trap: 'Volgorde van west naar oost beredeneren met meerdere aanwijzingen' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Denkvraag) Daan kijkt eerst naar het \'noorden\'. Hij draait eerst \'naar rechts\' en maakt daarna \'rechtsomkeert\'. Naar welke richting kijkt hij uiteindelijk?',
        'westen', ['oosten', 'zuiden', 'noorden'],
        'Naar noord kijken → naar rechts draaien wordt \'oost\' → rechtsomkeert (tegengesteld) wordt \'west\'!',
        { mode: 'mc', trap: 'Eerst naar rechts draaien en daarna rechtsomkeert' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['appel', 'sinaasappel', 'banaan', 'druiven', 'Watermeloen', 'Aardbei'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'persoon') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Bekijk het pictogram (elke ● staat voor 1 persoon). Hoeveel mensen houden van \'' + p.cats[idx] + '\'?',
        p.vals[idx] + ' kinderen', [(p.vals[idx] + 1) + ' kinderen', (p.vals[idx] - 1) + ' kinderen', (p.vals[idx] + 2) + ' kinderen'],
        'Tel de stippen op de rij van \'' + p.cats[idx] + '\': in totaal ' + p.vals[idx] + ' stuks = ' + p.vals[idx] + ' leerlingen.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Bekijk het pictogram. Welke fruitsoort is het populairst bij de leerlingen?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' heeft in totaal ' + mx + ' ●, het meeste van de vier.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Bekijk het pictogram. Welke fruitsoort vinden de minste leerlingen lekker?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' heeft slechts ' + mn + ' ●, het minste van de vier.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Hoeveel mensen schelen de populairste en de minst populaire fruitsoort volgens de afbeelding?',
        (mx - mn) + ' kinderen', [(mx + mn) + ' kinderen', mx + ' kinderen', mn + ' kinderen'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' leerlingen.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Hoeveel leerlingen zijn er volgens de afbeelding [in totaal] ondervraagd?',
        tot + ' kinderen', [(tot - 2) + ' kinderen', (tot + 2) + ' kinderen', (tot - p.vals[0]) + ' kinderen'],
        p.vals.join(' + ') + ' = ' + tot + ' leerlingen.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Hoeveel leerlingen houden volgens de afbeelding samen van \'' + p.cats[0] + '\' en \'' + p.cats[1] + '\'?',
        sum + ' kinderen', [Math.abs(p.vals[0] - p.vals[1]) + ' kinderen', (sum + 1) + ' kinderen', (p.vals[2] + p.vals[3]) + ' kinderen'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' leerlingen.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Hoeveel leerlingen houden volgens de afbeelding samen van \'' + p.cats[1] + '\' en \'' + p.cats[2] + '\'?',
        diff + ' kinderen', [(p.vals[1] + p.vals[2]) + ' kinderen', (diff + 1) + ' kinderen', Math.max(p.vals[1], p.vals[2]) + ' kinderen'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' leerlingen.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Welke fruitsoort staat volgens de afbeelding op de \'2e plaats\' qua populariteit?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Van meest naar minst: 8, 6, 5, 3; op de 2e plaats met 6 leerlingen staat ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Waarom moeten bij het tekenen van een \'pictogram\' alle plaatjes even groot zijn en de tussenruimtes steeds gelijk blijven?',
        'Zo kun je de lengte van de rijen eerlijk en direct vergelijken, zonder een vertekend beeld te geven',
        ['Omdat plaatjes voor grotere aantallen groter getekend moeten worden', 'Alleen zodat het er mooi uitziet; uitlijnen is eigenlijk niet nodig', 'Verschillende groottes tekenen is makkelijker te tellen'],
        'Alleen als de plaatjes even groot zijn en op gelijke afstand netjes op één lijn staan, kun je aan de lengte van de rijen goed zien waar er meer of minder zijn!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['hondje', 'katje', 'Hamster', 'Goudvis'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'De afbeelding toont het aantal huisdieren van de leerlingen in klas 2B (elke ● staat voor 1 dier). Hoeveel ‘' + cats[idx] + '"?',
        vals[idx] + ' eieren', [(vals[idx] + 1) + ' eieren', (vals[idx] - 1) + ' eieren', (vals[idx] + 2) + ' eieren'],
        'Tel voor \'' + cats[idx] + '’ telt in de rij in totaal ' + vals[idx] + ' dieren.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'dieren') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Rood', 'Blauw', 'Geel', 'Groen'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Kijk naar het pictogram. Welke twee kleuren worden door ‘evenveel’ leerlingen gekozen?',
        'Rood en geel', ['Rood en blauw', 'Blauw en groen', 'Geel en groen'],
        'Rood en geel hebben allebei 5 ● (5 leerlingen).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persoon') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['voetbal', 'Basketbal', 'Zwemmen', 'Hardlopen'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Kijk naar de afbeelding. Hoeveel keer zoveel leerlingen houden van ‘voetbal’ als van ‘basketbal’?',
        '2 keer', ['4 keer', '3 keer', '12 keer'],
        'Voetbal 8 leerlingen ÷ basketbal 4 leerlingen = 2 keer.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persoon') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['appel', 'sinaasappel', 'banaan', 'druiven'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Kijk naar de afbeelding. Als er vandaag 3 nieuwe leerlingen bijkomen die van ‘appel’ houden, welk fruit is dan nu het populairst? Hoeveel leerlingen houden ervan?',
        'Appel, 9 leerlingen', ['Sinaasappel, 7 leerlingen', 'Appel, 6 leerlingen', 'Sinaasappel, 10 leerlingen'],
        'Appel had eerst 6 leerlingen + 3 leerlingen = 9 leerlingen, en haalt daarmee sinaasappel (7 leerlingen) in als meeste!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'persoon'), trap: 'Nieuwe aantallen veranderen de ranglijst' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['bus', 'Metro', 'Schoolbus', 'Lopend'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Kijk naar de afbeelding. Hoeveel leerlingen moeten er nog bij ‘bus’ komen zodat er evenveel leerlingen met de bus gaan als met het meest gekozen vervoermiddel?',
        '4 leerlingen', ['5 leerlingen', '9 leerlingen', '14 leerlingen'],
        'Het meest gekozen is de metro met 9 leerlingen; de bus heeft 5 leerlingen, dus het verschil is 9 - 5 = 4 leerlingen.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persoon'), trap: 'Het verschil aanvullen tot de hoogste groep' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Tekenen', 'Dansen', 'Zingen', 'Schaken'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Kijk naar de afbeelding. Hoeveel leerlingen zitten er in totaal bij de hobbyclubs met 【meer dan 5 leerlingen】 (precies 5 leerlingen telt niet mee)?',
        '13 leerlingen', ['18 leerlingen', '22 leerlingen', '7 leerlingen'],
        '‘Meer dan 5 leerlingen’ telt schaken met precies 5 leerlingen niet mee! Alleen tekenen (7) en zingen (6), samen 7 + 6 = 13 leerlingen!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persoon'), trap: '‘Meer dan 5’ is zonder 5 zelf' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Zonnig', 'Bewolkt', 'Regenachtig', 'Stormachtig'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'De afbeelding toont het weer van de afgelopen 16 dagen. Hoeveel van deze 16 dagen was het ‘stormachtig’? Hoeveel dagen meer was het zonnig dan regenachtig?',
        'Stormachtig 0 dagen; 5 dagen meer zonnig dan regenachtig',
        ['Stormachtig 1 dag; 5 dagen meer zonnig dan regenachtig', 'Stormachtig 0 dagen; 3 dagen meer zonnig dan regenachtig', 'Stormachtig 0 dagen; 11 dagen meer zonnig dan regenachtig'],
        'De rij voor stormachtig heeft geen plaatjes, dus dat zijn 0 dagen; zonnig 8 - regenachtig 3 = 5 dagen meer.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'dagen'), trap: 'Een lege rij betekent 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['eiertaartje', 'brood', 'Taart', 'koekje'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Kijk naar de afbeelding. Hoeveel meer mensen kochten samen ‘eiertaartje’ en ‘brood’ dan ‘taart’?',
        '3 mensen', ['11 mensen', '19 mensen', '2 mensen'],
        'Eiertaartje 6 + brood 5 = 11 mensen; dat is 11 - 8 = 3 mensen meer dan taart (8 mensen).',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persoon'), trap: 'Eerst twee groepen optellen en dan het verschil met de derde groep berekenen' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Lente', 'Zomer', 'Herfst', 'Winter'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'In klas 2A zitten in totaal 26 leerlingen. De afbeelding toont het favoriete seizoen van de leerlingen die vandaag op school waren (ieder kiest maar 1 seizoen). Hoeveel leerlingen waren vandaag 【afwezig】 en hebben niet gestemd?',
        '4 kinderen', ['22 leerlingen', '5 kinderen', '6 leerlingen'],
        'Gestemd = 5 + 7 + 4 + 6 = 22 leerlingen; afwezig = 26 - 22 = 4 leerlingen!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'persoon'), trap: 'Trek het aantal getelde leerlingen in de grafiek af van het totaal aantal leerlingen in de klas om de afwezigen te vinden' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['balpen', 'Potlood', 'liniaal', 'gum'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Redactiesom) De afbeelding toont hoeveel stuks van vier soorten schrijfwaren de winkel vanmorgen heeft verkocht (elke ● staat voor 1 stuk). Als elk stuk in de aanbieding ' + p + ' euro kost, hoeveel euro is er vanmorgen in totaal ontvangen?',
        tot + ' euro', ['18 euro', (6 * p) + ' euro', (tot + p) + ' euro'],
        'Totaal aantal stuks = 4 + 6 + 3 + 5 = 18 stuks; totale opbrengst = ' + p + ' × 18 = ' + tot + ' euro.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'stuks'), trap: 'Tel het totaal aantal stuks en vermenigvuldig met de stuksprijs' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['verhalenboek', 'Stripboeken', 'Wetenschapsboeken'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Redactiesom) Emma heeft in totaal 25 boeken, verdeeld in vier soorten: verhalenboeken, stripboeken, wetenschapsboeken en encyclopedieën. De afbeelding toont de aantallen van de eerste drie soorten (elke ● staat voor 1 boek). Hoeveel ‘encyclopedieën’ heeft Emma?',
        fourth + ' boeken', ['18 boeken', (fourth + 1) + ' boeken', (fourth - 1) + ' boeken'],
        'De eerste drie soorten samen = 7 + 6 + 5 = 18 boeken; encyclopedieën = 25 - 18 = ' + fourth + ' boeken!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'boeken'), trap: 'Trek de drie gegeven groepen af van het totaal om de vierde groep te vinden' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Schrijf 608 in woorden: ______","zeshonderdacht",[],"Het cijfer van de honderdtallen is 6 (zeshonderd), het cijfer van de tientallen is 0 en het cijfer van de eenheden is 8 (acht), wat 'zeshonderdacht' geeft. | Beoordelingsregel: Spelfouten of het weglaten van een deel geven 0 punten.","fill","Getallen met een nul op de plaats van de tientallen lezen en schrijven",null],[1,"Schrijf 'achthonderdvijftig' in cijfers: ______","850",[],"Achthonderd betekent 8 op de plaats van de honderdtallen, vijftig betekent 5 op de plaats van de tientallen, en op de plaats van de eenheden komt een 0, wat 850 geeft. | Beoordelingsregel: Geef de volledige punten voor het exact juiste antwoord.","fill","Nul als plaatsaanduiding aan het eind",null],[1,"In het getal 839: (a) staat het cijfer '3' op de plaats van de ______; (b) heeft het cijfer '8' de waarde ______.","(a) tientallen; (b) 800",[],"Van rechts naar links zijn de plaatsen: eenheden, tientallen en honderdtallen. '3' staat op de plaats van de tientallen; '8' staat op de plaats van de honderdtallen, dus de waarde is 800. | Beoordelingsregel: (a) en (b) leveren evenveel punten op; 'honderdtallen' schrijven in plaats van '800' bij (b) geeft 0 punten.","fill","Plaatsnaam verwarren met cijferwaarde",null],[1,"Vul de ontbrekende getallen in: 574 = 70 + ______ + ______","500, 4 (in willekeurige volgorde)",[],"574 bestaat uit 500, 70 en 4. Omdat 70 al gegeven is, zijn de overige delen 500 en 4. | Beoordelingsregel: Beide antwoorden moeten juist zijn om punten te krijgen; de twee antwoorden mogen in willekeurige volgorde staan.","fill","Uitgebreide schrijfwijze in gehusselde volgorde",null],[1,"Zet de volgende getallen van groot naar klein: 472, 742, 427, 724 (alles moet juist zijn voor punten)","742 > 724 > 472 > 427",[],"Vergelijk eerst de cijfers van de honderdtallen (7 > 4) en vergelijk daarna de cijfers van de tientallen (742 > 724; 472 > 427). | Beoordelingsregel: Moet volledig van groot naar klein gerangschikt zijn; elk fout getal of omgekeerde volgorde geeft 0 punten.","fill","Alles-of-niets volgorde",null],[1,"Vul de ontbrekende getallen in volgens het patroon: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Tel vooruit door telkens 50 op te tellen; (b) Tel achteruit door telkens 100 af te trekken. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Vooruit tellen en achteruit tellen door elkaar halen",null],[1,"Wat is het grootste even getal van 3 cijfers?","998",["900","990","999"],"Het grootste getal van 3 cijfers is 999 (oneven). Als je er 1 aftrekt, krijg je het grootste even getal van 3 cijfers, namelijk 998. | Beoordelingsregel: Geef de volledige punten voor het kiezen van 998.","mc","Begrip grootste/kleinste even en oneven getal",null],[2,"Gebruik de cijferkaartjes '0, 4, 7' om het kleinste oneven getal van 3 cijfers te vormen: ______","407",[],"0 kan niet op de plaats van de honderdtallen staan, en een oneven getal moet een oneven cijfer op de plaats van de eenheden hebben (alleen 7 is oneven). Zet dus 4 bij de honderdtallen, 0 bij de tientallen en 7 bij de eenheden om 407 te krijgen. | Beoordelingsregel: '047' of '470' schrijven geeft 0 punten.","fill","Nul kan niet bij de honderdtallen staan; voorwaarde voor even/oneven",null],[1,"Bekijk het telraam:\n(a) Schrijf het getal op het telraam in woorden: ______; (b) Het cijfer op de plaats van de tientallen is ______, en dat staat voor ______.","(a) zeshonderdvijf; (b) 0, 0",[],"Er zitten 6 kralen op de staaf van de honderdtallen, 0 kralen op de staaf van de tientallen en 5 kralen op de staaf van de eenheden. Dit toont 605, wat je leest als 'zeshonderdvijf'. | Beoordelingsregel: (a) Moet in woorden geschreven zijn; (b) beide antwoorden moeten juist zijn voor punten.","fill","Nul als plaatsaanduiding bij een lege staaf voor de tientallen",{"kind":"abacus_3col","columns":["H","T","E"],"beads":[6,0,5]}],[3,"Voeg nog 2 kralen toe aan het telraam (dat nu 524 toont) om het grootst mogelijke oneven getal van 3 cijfers te vormen. Dit getal is ______.","625",[],"Om het getal zo groot mogelijk te maken, plaats je eerst kralen bij de honderdtallen. Het cijfer van de eenheden is nu echter 4 (even), dus moeten we 1 kraal toevoegen bij de eenheden om er 5 (oneven) van te maken, en de overige 1 kraal bij de honderdtallen om er 6 van te maken, wat 625 geeft. | Beoordelingsregel: Het antwoord 724 (de voorwaarde voor een oneven getal negeren) geeft 0 punten.","fill","Kralen toevoegen op een telraam voor het grootste oneven getal",{"kind":"abacus_3col","columns":["H","T","E"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Eenheden: 7 + 6 = 13 (1 onthouden); Tientallen: 8 + 5 + 1 = 14 (1 onthouden); Honderdtallen: 4 + 3 + 1 = 8, wat 843 geeft. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Opeenvolgend onthouden",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Herhaald optellen van drie getallen van 3 cijfers",null],[1,"82 - 37 = ?","45",[],"Bij de eenheden is 2 kleiner dan 7, dus leen 1 tiental van de tientallen: 12 - 7 = 5; bij de tientallen: 7 - 3 = 4, wat 45 geeft. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Aftrekken met lenen",null],[1,"91 - 36 - 28 = ?","27",[],"Reken van links naar rechts: 91 - 36 = 55; 55 - 28 = 27. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord; leerlingen rekenen vaak ten onrechte eerst 36 - 28 uit.","fill","Herhaald aftrekken van getallen van 2 cijfers",null],[2,"348 + □ = 523, □ = ______","175",[],"Trek de bekende optelterm af van de som: 523 - 348 = 175. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Een ontbrekende optelterm vinden",null],[2,"Welke van de volgende sommen is het meest geschikt om de uitkomst van 289 + 412 te schatten?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 ligt het dichtst bij 300 en 412 ligt het dichtst bij 400, dus 300 + 400 is de beste schatting. | Beoordelingsregel: Geef de volledige punten voor het kiezen van 300 + 400.","mc","Afronden op het dichtstbijzijnde honderdtal om te schatten",null],[3,"Vul de ontbrekende cijfers in de cijfersom in zodat de berekening klopt: 2□7 + △68 = 645. Dan geldt □ = ______, △ = ______.","□ = 7, △ = 3",[],"Eenheden: 7 + 8 = 15 (schrijf 5, 1 onthouden); Tientallen: □ + 6 + 1 eindigt op 4, dus □ = 7 (1 onthouden); Honderdtallen: 2 + △ + 1 = 6, dus △ = 3. Controle: 277 + 368 = 645. | Beoordelingsregel: Beide vakjes moeten juist zijn voor de volledige punten; een veelgemaakte fout is het vergeten van de onthouden 1 van de eenheden.","fill","Terugwerken bij kolomsgewijs optellen met onthouden",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Een bakkerij verkocht gisteren 368 eiertaartjes en vandaag 275 eiertaartjes. Hoeveel eiertaartjes zijn er in die twee dagen samen verkocht?","643 eiertaartjes",[],"Totaal aantal eiertaartjes verkocht in de twee dagen:\n368 + 275 = 643 (eiertaartjes)\nAntwoord: Er zijn in de twee dagen samen 643 eiertaartjes verkocht. | Beoordelingsregel: Bewerking 1.5 punt, uitkomst 1 punt, antwoordzin en eenheid 0.5 punt; een foute bewerking geeft 0 punten voor de hele vraag.","word","Beoordelingsregel voor verhaaltjessommen (HK)",null],[1,"Een bloemist had oorspronkelijk 94 tulpen. In de ochtend werden 28 tulpen verkocht en in de middag 37 tulpen. Hoeveel tulpen zijn er nog over bij de bloemist?","29 tulpen",[],"Aantal tulpen dat over is:\n94 - 28 - 37 = 29 (tulpen)\nAntwoord: Er zijn nog 29 tulpen over bij de bloemist. | Beoordelingsregel: Geef punten voor een juiste bewerking; eerst het totaal aantal verkochte tulpen berekenen en dat aftrekken wordt ook goedgekeurd.","word","De rest berekenen na twee verkopen",null],[2,"Er liggen 24 koekjes, 38 aardbeien en 126 druiven in een fruitmand. Hoeveel stuks fruit liggen er in totaal in de mand?","164 stuks",[],"Koekjes zijn geen fruit, dus 24 is overbodige informatie.\nTotaal aantal stuks fruit: 38 + 126 = 164 (stuks)\nAntwoord: Er liggen in totaal 164 stuks fruit in de mand. | Beoordelingsregel: Als je de 24 koekjes meetelt, is de bewerking fout en krijg je 0 punten voor de hele vraag!","word","Afleider met overbodige informatie: filteren op categorie",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Reken van links naar rechts: 420 - 38 = 382; 382 + 75 = 457. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord; leerlingen rekenen vaak ten onrechte eerst 38 + 75 uit.","fill","Gemengd optellen en aftrekken van links naar rechts",null],[2,"84 - □ = 39, □ = ______","45",[],"Aftrekker = Aftrektal - Verschil = 84 - 39 = 45. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord; leerlingen tellen de twee getallen vaak ten onrechte bij elkaar op.","fill","Een ontbrekende aftrekker vinden",null],[2,"Een modelbouwwinkel verkocht gisteren 178 dozen bouwblokken, wat 36 dozen minder was dan vandaag. Hoeveel dozen bouwblokken zijn er vandaag verkocht?","214 dozen",[],"Gisteren was minder dan vandaag, wat betekent dat vandaag meer was dan gisteren, dus we moeten optellen.\nAantal dozen vandaag verkocht:\n178 + 36 = 214 (dozen)\nAntwoord: Er zijn vandaag 214 dozen bouwblokken verkocht. | Beoordelingsregel: Een foute bewerking (178 - 36 opschrijven) geeft 0 punten voor de hele vraag!","word","Omgekeerde vergelijking",null],[2,"Nadat Wing Sze $245 had uitgegeven aan een paar sportschoenen, had ze nog $168 over. Hoeveel geld had Wing Sze oorspronkelijk?","$413",[],"Oorspronkelijk bedrag = Uitgegeven bedrag + Overgebleven bedrag.\nBedrag dat Wing Sze oorspronkelijk had:\n245 + 168 = 413 (dollar)\nAntwoord: Wing Sze had oorspronkelijk $413. | Beoordelingsregel: 245 - 168 als bewerking opschrijven geeft 0 punten voor de hele vraag.","word","Terugwerken om het oorspronkelijke bedrag te vinden",null],[2,"Mijn nicht kocht 45 eieren. Nadat ze twee dozijn eieren heeft gebruikt om pudding te maken, hoeveel eieren zijn er nog over?","21 eieren",[],"Eén dozijn = 12 eieren, dus twee dozijn = 24 eieren.\nAantal eieren dat over is: 45 - 24 = 21 (eieren)\nAntwoord: Er zijn nog 21 eieren over. | Beoordelingsregel: Twee dozijn aanzien voor 2 of 20 maakt de bewerking fout en geeft 0 punten.","word","Verborgen hoeveelheid: half dozijn / twee dozijn",null],[3,"Als ★ + ★ = 16 en ★ + ▲ = 15, dan is ▲ = ?","7",["6","8","9"],"Uit ★ + ★ = 16 volgt ★ = 8. Invullen in 8 + ▲ = 15 geeft ▲ = 7. | Beoordelingsregel: Geef de volledige punten voor het kiezen van 7.","mc","Beeldend algebraïsch denken",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Uit de tafel van 8: 8 × 7 = 56. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Vlotheid met de tafels van vermenigvuldiging",null],[1,"9 × 0 = ______; als 100 × □ = 0, dan is □ = ______.","0; 0",[],"Elk getal vermenigvuldigd met 0 is gelijk aan 0; 100 vermenigvuldigd met 0 is gelijk aan 0. | Beoordelingsregel: 1 punt per leeg vakje; leerlingen antwoorden vaak ten onrechte 9 of 1.","fill","Elk getal vermenigvuldigen met 0 geeft 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, dus vul 8 in; (b) 7 × 9 = 63, dus vul 7 in. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Omgekeerde tafel van vermenigvuldiging",null],[1,"Welke van de volgende uitdrukkingen heeft dezelfde uitkomst als 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 betekent 7 vier keer optellen, dat is 7 + 7 + 7 + 7 = 28. | Beoordelingsregel: Geef de volledige punten voor het kiezen van 7 + 7 + 7 + 7.","mc","Omzetten tussen herhaald optellen en vermenigvuldigen",null],[1,"Vul het juiste getal in: 9 × 4 = 4 × □, □ = ______.","9",[],"Door de commutatieve eigenschap van de vermenigvuldiging is 9 × 4 = 4 × 9 = 36, dus vul 9 in. | Beoordelingsregel: 36 antwoorden (het product schrijven in plaats van de factor) geeft 0 punten.","fill","Commutatieve eigenschap van de vermenigvuldiging",null],[1,"Bekijk de afbeelding en vul in:\n(a) ______ groepjes van ______; (b) Vermenigvuldiging: ______ × ______ = ______ sterren.","(a) 5 groepjes van 6; (b) 6 × 5 = 30 sterren (5 × 6 wordt ook goedgekeurd)",[],"Op elk bord liggen 6 sterren en er zijn in totaal 5 borden, dat zijn 5 groepjes van 6: 6 × 5 = 30 sterren. | Beoordelingsregel: Alle vakjes moeten juist zijn voor punten.","fill","Begrip: aantal per groep × aantal groepen",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Vul twee passende getallen in (mogen niet 0 zijn): 8 × ______ = 4 × ______","bijv. 1 en 2 (of 2 en 4, 3 en 6, 4 en 8 enz., waarbij het tweede getal het dubbele is van het eerste)",[],"Omdat 8 het dubbele is van 4, moet als de linker factor k is, de rechter factor 2k zijn (bijv. 8 × 3 = 4 × 6 = 24). | Beoordelingsregel: Geef punten voor elk paar ongelijk aan 0 dat beide kanten gelijk maakt.","fill","Gelijkwaardigheid door verdubbelen en halveren",null],[1,"Elke doos kleurkrijtjes bevat 50 krijtjes. De bibliotheek kocht 6 dozen. Er zijn ______ groepjes van 50, wat in totaal ______ krijtjes is.","6; 300",[],"6 dozen betekent 6 groepjes van 50; 50 × 6 = 300 krijtjes. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Veelvouden van 50 en 100",null],[2,"Een wetenschapsverhalenboek heeft 135 bladzijden. Een detectiveverhalenboek heeft 48 bladzijden meer dan het wetenschapsverhalenboek. Hoeveel bladzijden hebben de twee boeken samen?","318 bladzijden",[],"Bereken eerst het aantal bladzijden van het detectiveverhalenboek: 135 + 48 = 183 (bladzijden)\nTotaal aantal bladzijden in de twee boeken: 135 + 183 = 318 (bladzijden)\n(Of bewerking: 135 + 48 + 135 = 318)\nAntwoord: De twee boeken hebben samen 318 bladzijden. | Beoordelingsregel: Leerlingen vergeten heel vaak het eerste boek erbij op te tellen (ze antwoorden alleen 183 bladzijden), waardoor ze de punten voor de bewerking verliezen of slechts deelpunten krijgen.","word","Tweestapsvergelijking en daarna optellen",null],[2,"Chun Hei en 5 klasgenoten kopen elk een pakje sap van $8. Ze moeten in totaal $______ betalen.","48",[],"Chun Hei plus 5 klasgenoten zijn 1 + 5 = 6 personen in totaal; $8 × 6 = $48. | Beoordelingsregel: Het antwoord 40 (vergeten Chun Hei zelf mee te tellen) geeft 0 punten.","fill","Verborgen hoeveelheid: hoofdpersoon en N vrienden",null],[2,"Lok Yi oefent elke dag 6 pianostukken. Hoeveel stukken oefent ze in een week?","42 stukken",[],"Er zitten 7 dagen in een week.\nAantal stukken geoefend in een week: 6 × 7 = 42 (stukken)\nAntwoord: Ze oefent 42 stukken in een week. | Beoordelingsregel: Bewerking 6 × 7 = 42 (stukken), met volledige antwoordzin en eenheid.","word","Verborgen hoeveelheid: één week",null],[2,"Een doos eierrolletjes bevat 8 eierrolletjes en kost $15. Papa kocht 4 dozen. Hoeveel eierrolletjes heeft hij in totaal gekocht?","32 eierrolletjes",[],"De vraag luidt 'hoeveel eierrolletjes', dus de prijs $15 is overbodige informatie.\nTotaal aantal gekochte eierrolletjes: 8 × 4 = 32 (eierrolletjes)\nAntwoord: Hij heeft in totaal 32 eierrolletjes gekocht. | Beoordelingsregel: Ten onrechte 15 × 4 uitrekenen geeft 0 punten voor de hele vraag.","word","Afleider met overbodige informatie: prijs vs. aantal",null],[3,"Er staat een rij van 9 straatlantaarns langs een parkpad, met telkens 5 meter tussen twee naast elkaar staande straatlantaarns. De afstand van de 1e straatlantaarn tot de 9e straatlantaarn is ______ meter.","40",[],"Er zijn 9 - 1 = 8 tussenruimtes tussen 9 straatlantaarns; 5 × 8 = 40 meter. | Beoordelingsregel: De meest gemaakte fout is 5 × 9 = 45 meter uitrekenen (0 punten).","fill","Tussenruimteprobleem (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"De 8-jarige Tsz Long bezoekt een aquarium met zijn papa en mama. Een ticket voor een volwassene kost $295 en een kinderticket kost $160. Hoeveel moet het gezin van Tsz Long in totaal voor de tickets betalen?","$750",[],"'8-jarige' vertelt ons alleen dat Tsz Long een kinderticket nodig heeft; papa en mama zijn 2 volwassenen.\nTotaal te betalen bedrag: 295 + 295 + 160 = 750 (dollar)\nAntwoord: Het gezin van Tsz Long moet in totaal $750 voor de tickets betalen. | Beoordelingsregel: Veelgemaakte fouten zijn slechts 1 volwassenenticket optellen (295 + 160) of ten onrechte 8 optellen.","word","Verborgen hoeveelheid: gezinsleden; overbodige informatie: leeftijd",null],[3,"Een ananasbroodje kost $6. Er is nu een actie '5 kopen, 1 gratis'. Grote broer wil 6 ananasbroodjes kopen. Hij hoeft maar $______ te betalen.","30",[],"Als je 5 broodjes koopt, krijg je 1 broodje gratis (6 broodjes in totaal), dus hij hoeft maar voor 5 broodjes te betalen: $6 × 5 = $30. | Beoordelingsregel: Het antwoord 36 geeft 0 punten.","fill","Actielogica: N kopen, 1 gratis",null],[1,"$24.60 is gelijk aan ______ dollar en ______ muntstukken van 10 cent.","24, 6",[],"Het getal voor de punt is 24 dollar, en het eerste cijfer na de punt (.60 = 60 cent) is gelijk aan 6 muntstukken van 10 cent. | Beoordelingsregel: 60 schrijven in plaats van 6 voor de muntstukken van 10 cent geeft 0 punten.","fill","Decimale prijskaartjes omzetten naar dollar en eenheden van 10 cent",null],[1,"Een pak melk kost $20. Siu Ki betaalt alleen met muntstukken van $5. Ze moet ______ muntstukken van $5 betalen.","4",[],"5 × 4 = 20, dus ze moet 4 muntstukken van $5 betalen. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Benodigde muntstukken tellen",null],[1,"Verse melk kost $14 per pak en een broodje kost $19 per stuk. Mama betaalt met $50 om één pak verse melk en één broodje te kopen. Hoeveel wisselgeld moet ze terugkrijgen?","$17",[],"Wisselgeld dat ze moet terugkrijgen:\n50 - 14 - 19 = 17 (dollar)\nAntwoord: Ze moet $17 wisselgeld terugkrijgen. | Beoordelingsregel: Moet 'wisselgeld' vermelden; de bewerking moet juist zijn voor punten.","word","Tweestaps herhaald aftrekken voor wisselgeld",null],[2,"Een rugzak kost $288, een waterfles kost $165 en een broodtrommel kost $215. Tsz Hin heeft $400. Welke twee artikelen kan hij tegelijk kopen?","Waterfles en broodtrommel",[],"Controleer elk paar: rugzak + waterfles = $453 (meer dan $400); rugzak + broodtrommel = $503 (meer dan $400); waterfles + broodtrommel = $165 + $215 = $380 (≤ $400). | Beoordelingsregel: Beide artikelen moeten juist zijn voor punten.","fill","Budgetcombinatie controleren",null]],"MATH-P2-08-METER":[[2,"Vul in met enkelvoudige of samengestelde eenheden: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Beoordelingsregel: Bij (a) schrijven leerlingen heel gemakkelijk 47 cm (ze vergeten de nul als plaatsaanduiding); alle onderdelen van elke deelvraag moeten juist zijn.","fill","Gemengde eenheidsomzetting met een nul als plaatsaanduiding",null],[1,"Vul de juiste lengte-eenheden (cm / m) in: (a) De klasdeur is ongeveer 210 ______ hoog; (b) Een standaard basketbalveld is ongeveer 28 ______ lang.","(a) cm; (b) m",[],"Een deur is ongeveer 2 m hoog, dat is ongeveer 210 cm (210 m zou veel te hoog zijn); een basketbalveld is ongeveer 28 m lang. | Beoordelingsregel: 1 punt per leeg vakje; moet standaard metrieke eenheden gebruiken (centimeter / meter).","fill","Praktisch gevoel voor lengte (centimeter vs. meter)",null],[1,"Welk van de volgende meetinstrumenten is het meest geschikt om de lengte van een loopbaan op het schoolplein te meten?","Meetwiel",["Centimeterliniaal","Meterliniaal","Meetlint"],"Een loopbaan op het schoolplein is lang en heeft bochten, dus een meetwiel is het meest geschikte hulpmiddel om die te meten. | Beoordelingsregel: Geef de volledige punten voor het kiezen van Meetwiel.","mc","Een geschikt meetinstrument kiezen",null],[2,"Kijk goed naar de afbeelding met de liniaal:\n(a) De viltstift is ______ cm lang; (b) De paperclip is ______ cm korter dan de viltstift.","(a) 9; (b) 5",[],"De viltstift begint bij 2 cm in plaats van 0 cm, dus de lengte is 11 - 2 = 9 cm; het verschil is 9 - 4 = 5 cm. | Beoordelingsregel: Direct het eindstreepje 11 cm aflezen bij (a) geeft 0 punten.","fill","Meten vanaf een punt ongelijk aan nul op een liniaal",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Viltstift","startCm":2,"endCm":11},{"name":"Paperclip","startCm":0,"endCm":4}]}],[1,"Een voet van Ming Hin is ongeveer 18 cm lang. Hij meet de lengte van een schoenenkast met zijn voeten, en die is precies 5 voetlengtes lang. De schoenenkast is ongeveer ______ cm lang.","90",[],"18 × 5 = 90 (of 18 + 18 + 18 + 18 + 18 = 90) cm. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Lengte schatten met een eigen maateenheid",null],[1,"Zet de volgende voorwerpen van dikst naar dunst volgens hun werkelijke dikte (schrijf de letters; alles moet juist zijn voor punten):\nA. Doos zakdoekjes  B. Octopus-kaart  C. Rekenboek","A > C > B",[],"Een doos zakdoekjes is het dikst, gevolgd door een rekenboek, en een Octopus-kaart is het dunst. | Beoordelingsregel: Alles moet juist zijn om punten te krijgen.","fill","Rangschikken op werkelijke dikte; alles-of-niets",null]],"MATH-P2-09-TIME3":[[1,"Schrijf de tijd op de wijzerplaat:\n______ : ______ (in uren en minuten)","4:48 (4 uur 48 minuten)",[],"De kleine wijzer is voorbij de 4 maar heeft de 5 nog niet bereikt, dus het uur is 4; de grote wijzer staat 3 kleine streepjes voorbij de 9 (45 minuten), wat 48 minuten is. | Beoordelingsregel: Leerlingen lezen dit heel gemakkelijk verkeerd af als 5:48 (0 punten voor de hele vraag).","fill","Het volgende uur verkeerd aflezen wanneer de grote wijzer bij de 12 in de buurt staat",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing begon om 7:16 's ochtends met ontbijten en was om 7:49 's ochtends klaar. Ze heeft ______ minuten ontbeten.","33",[],"49 - 16 = 33 minuten. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Tijdsduur binnen hetzelfde uur",null],[1,"1 uur en 35 minuten is in totaal gelijk aan ______ minuten.","95",[],"1 uur = 60 minuten; 60 + 35 = 95 minuten. | Beoordelingsregel: Ten onrechte het tientallig stelsel gebruiken en 135 minuten schrijven geeft 0 punten.","fill","Uren omrekenen naar minuten (60-tallig stelsel)",null]],"MATH-P2-10-AMPM":[[2,"Een concert begint om `11:25 a.m.` en duurt 1 uur en 45 minuten. Het concert eindigt om ______ (vermeld a.m. of p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 uur 10 minuten; 11:00 a.m. + 1 uur + 1 uur 10 minuten = 1:10 p.m. | Beoordelingsregel: Alle onderdelen moeten juist zijn; vergeten a.m. te veranderen in p.m. kost punten of geeft 0 punten.","fill","De middag passeren (a.m. naar p.m.) en overdracht in het 60-tallig stelsel",null],[1,"(a) 2024 is een schrikkeljaar. Dit jaar heeft ______ dagen, februari heeft ______ dagen en het volgende schrikkeljaar is ______.\n(b) De eerste dag van een week is ______; 12 uur ______ is het einde van een dag (vul 'middag' of 'middernacht' in).","(a) 366, 29, 2028; (b) zondag, middernacht",[],"Een schrikkeljaar heeft 366 dagen (29 dagen in februari) en komt elke 4 jaar voor (2024 + 4 = 2028); de eerste dag van een week is zondag; 12 uur middernacht is het einde van een dag. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Gewoon jaar, schrikkeljaar en kalenderfeiten",null],[2,"De school organiseert een 4-daagse boekenbeurs vanaf 14 mei. De laatste dag van de boekenbeurs is ______.","17 mei",[],"Inclusief tellen: 14, 15, 16 en 17 mei zijn samen 4 dagen (14 + 4 - 1 = 17). | Beoordelingsregel: Leerlingen antwoorden het vaakst 18 mei (14 + 4), wat 0 punten geeft.","fill","Inclusief dagen tellen (dagen optellen min 1)",null],[3,"Het Wetenschapsmuseum is wegens onderhoud gesloten van 30 juli tot en met 2 augustus. Het Wetenschapsmuseum is in totaal ______ dagen gesloten.","4",[],"Juli is een maand met 31 dagen, dus de sluitingsdagen zijn 30 juli, 31 juli, 1 augustus en 2 augustus, wat samen 4 dagen is. | Beoordelingsregel: Onthoud dat juli 31 dagen heeft (als je rekent met 30 dagen mis je 1 dag).","fill","Inclusief dagen tellen over maandgrenzen heen",null],[2,"Bekijk de kalender van mei 2026 (1 mei is een vrijdag en de maand heeft 31 dagen):\n(a) De tweede zaterdag van deze maand is ______;\n(b) Er zijn ______ vrijdagen in mei.","(a) 9 mei; (b) 5",[],"1 mei is een vrijdag, dus de zaterdagen zijn 2, 9, 16, 23 en 30 mei (de tweede is 9 mei); de vrijdagen zijn 1, 8, 15, 22 en 29 mei, wat in totaal 5 vrijdagen geeft. | Beoordelingsregel: Elke deelvraag moet volledig juist zijn om punten te krijgen.","fill","Redeneren met weekdagen op een kalender; alles-of-niets",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Kijk goed naar de volgende letters: `H  O  P  T  S  B` (alles moet juist zijn voor punten)\n(a) Letters die alleen uit rechte lijnen bestaan: ______; (b) Letters die uit zowel rechte als gebogen lijnen bestaan: ______.","(a) H, T; (b) P, B",[],"H en T bestaan alleen uit rechte lijnen; O en S bestaan alleen uit gebogen lijnen; P en B bevatten zowel rechte als gebogen lijnen. | Beoordelingsregel: Een letter vergeten of een extra letter toevoegen in een deelvraag geeft 0 punten.","fill","Alles-of-niets classificatie",null],[1,"Schrijf alle letters hieronder op die loodrechte lijnen bevatten (alles moet juist zijn voor punten): `A  E  L  N  H  S`","E, L, H",[],"E, L en H bevatten allemaal horizontale en verticale lijnen die elkaar onder een rechte hoek snijden (loodrechte lijnen); A en N hebben schuine lijnen die samenkomen, en S is gebogen. | Beoordelingsregel: Alles moet juist zijn om punten te krijgen.","fill","Loodrechte lijnen herkennen",null]],"MATH-P2-13-ANGLES":[[1,"Vergelijk de grootte van de drie hoeken hieronder en zet ze van groot naar klein (schrijf de letters; alles moet juist zijn voor punten):\n______ > ______ > ______","B > C > A",[],"De grootte van een hoek hangt af van hoe ver de twee benen openstaan, niet van de lengte van de benen. Stompe hoek B (125°) > rechte hoek C (90°) > scherpe hoek A (55°). | Beoordelingsregel: Alles moet juist zijn om punten te krijgen; de scherpe hoek is bewust getekend met langere benen om echt begrip te toetsen.","fill","De grootte van een hoek is onafhankelijk van de beenlengte; alles-of-niets",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Bekijk de vierhoek in de tekening:\nDeze figuur heeft ______ rechte hoek(en), ______ scherpe hoek(en) en ______ stompe hoek(en).","2, 1, 1",[],"De hoek linksboven en de hoek linksonder zijn rechte hoeken (2), de hoek rechtsboven is een stompe hoek (1) en de hoek rechtsonder is een scherpe hoek (1). | Beoordelingsregel: 1 punt per leeg vakje.","fill","Binnenhoeken per soort tellen in een veelhoek",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"Op welk van de volgende hele uren vormen de kleine wijzer en de grote wijzer van een klok een scherpe hoek?","2 uur",["3 uur","5 uur","6 uur"],"Om 2 uur staan de wijzers 2 grote delen uit elkaar (60°, scherpe hoek); 3 uur vormt een rechte hoek van 90°; 5 uur vormt een stompe hoek van 150°; 6 uur vormt een gestrekte hoek van 180°. | Beoordelingsregel: Geef de volledige punten voor het kiezen van 2 uur.","mc","Scherpe, rechte en stompe hoeken gevormd door wijzers van een klok",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Een vijfhoekige piramide heeft in totaal ______ zijvlakken. Het grondvlak is een ______ en alle opstaande zijvlakken zijn ______.","6, vijfhoek, driehoeken",[],"Een n-hoekige piramide heeft n + 1 zijvlakken (1 n-hoekig grondvlak + n driehoekige opstaande zijvlakken), dus een vijfhoekige piramide heeft 6 zijvlakken. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Aantal zijvlakken en vorm van het grondvlak van een piramide",null],[1,"Een zeshoekig prisma heeft in totaal ______ zijvlakken. Beide grondvlakken zijn ______ en de opstaande zijvlakken zijn ______.","8, zeshoeken, rechthoeken (of vierhoeken)",[],"Een n-hoekig prisma heeft n + 2 zijvlakken (2 n-hoekige grondvlakken + n rechthoekige opstaande zijvlakken), dus een zeshoekig prisma heeft 8 zijvlakken. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Aantal zijvlakken en eigenschappen van grond- en zijvlakken van een prisma",null],[2,"In de knutselles zijn er 1 zeshoekige kaart en 6 driehoekige kaarten. Als je ze precies aan elkaar plakt, welke ruimtelijke figuur vormt dit dan? Een ______.","zeshoekige piramide",[],"1 zeshoek als grondvlak en 6 driehoeken als opstaande zijvlakken vormen een zeshoekige piramide. | Beoordelingsregel: Moet duidelijk 'zeshoekige piramide' schrijven (alleen 'piramide' geeft niet de volledige punten).","fill","Een 3D-figuur herkennen aan de 2D-zijvlakken",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Welke van de volgende 3D-figuren heeft 'alleen een gebogen oppervlak en geen platte vlakken', en kan in elke richting rollen?","Bol",["Cilinder","Kegel","Driehoekig prisma"],"Een cilinder heeft 2 platte vlakken en 1 gebogen oppervlak; een kegel heeft 1 plat vlak en 1 gebogen oppervlak; alleen een bol heeft uitsluitend een gebogen oppervlak. | Beoordelingsregel: Geef de volledige punten voor het kiezen van Bol.","mc","Gebogen oppervlakken en roleigenschappen van 3D-figuren",null],[1,"Bekijk de figuren en deel ze in (alles moet juist zijn voor punten):\n(a) Vierhoeken: ______; (b) Vijfhoeken: ______; (c) Zeshoeken: ______.","(a) B, E; (b) C; (c) D",[],"Zowel een vierkant als een rechthoek heeft 4 rechte zijden, dus beide zijn vierhoeken (volgens de inclusieve HK-definitie). | Beoordelingsregel: Vierkant B weglaten bij (a) geeft 0 punten.","fill","Inclusieve verzamelingsdefinitie: een vierkant is een vierhoek",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu staat met haar gezicht naar het westen. Haar rug wijst naar het ______.","oosten",[],"Het oosten ligt tegenover het westen, en het zuiden ligt tegenover het noorden; als ze naar het westen kijkt, wijst haar rug naar het oosten. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord.","fill","Tegenovergestelde windrichtingen",null],[2,"Long Hin kijkt naar het oosten. Nadat hij een rechte hoek naar rechts draait, kijkt hij naar het ______.","zuiden",[],"De volgorde met de klok mee is noord → oost → zuid → west. Als je naar het oosten kijkt en 90° naar rechts (met de klok mee) draait, kijk je naar het zuiden. | Beoordelingsregel: Geef de volledige punten voor het juiste antwoord; leerlingen halen linksaf en rechtsaf draaien vaak door elkaar.","fill","Windrichting na een kwartslag naar links/rechts",null],[2,"Bekijk de buurtkaart (het noorden ligt bovenaan):\n[Bovenste rij: Bibliotheek, Park, Zwembad | Middelste rij: Postkantoor, Centraal Plein, School | Onderste rij: Bakkerij, Metrostation, Supermarkt]\n(a) De School ligt ten ______ van het Centraal Plein;\n(b) Het Centraal Plein ligt ten ______ van het Metrostation;\n(c) Siu Ching vertrekt vanaf de Bakkerij, loopt 1 vakje naar het oosten en daarna 2 vakjes naar het noorden. Ze komt aan bij het ______.","(a) oosten; (b) noorden; (c) Park",[],"(a) Met het Centraal Plein als referentiepunt ligt de School rechts ervan, wat het oosten is; (b) Met het Metrostation als referentiepunt ligt het Centraal Plein erboven, wat het noorden is; (c) Vanaf de Bakkerij naar het oosten lopen brengt haar bij het Metrostation, en daarna 2 vakjes naar het noorden lopen gaat voorbij het Centraal Plein en bereikt het Park. | Beoordelingsregel: 1 punt per deelvraag; bij (b) is een veelgemaakte fout het omdraaien van het referentiepunt en 'zuiden' antwoorden.","fill","Valstrik met omgekeerd referentiepunt",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Bibliotheek","Park","Zwembad"],["Postkantoor","Centraal Plein","School"],["Bakkerij","Metrostation","Supermarkt"]]}]],"MATH-P2-17-PICTO":[[1,"Bekijk het pictogram 'Favoriete buitenschoolse activiteiten van klas 2B' (elk icoon staat voor 1 leerling): Badminton 7, Tekenen 9, Zwemmen 6, Schaken 4, Fietsen 5.\n(a) De populairste activiteit is ______, met ______ leerlingen;\n(b) ______ meer leerlingen houden van Tekenen dan van Schaken;\n(c) Er zitten in totaal ______ leerlingen in klas 2B.","(a) Tekenen, 9; (b) 5; (c) 31",[],"(a) De populairste activiteit is Tekenen (9 leerlingen); (b) 9 - 4 = 5 leerlingen; (c) 7 + 9 + 6 + 4 + 5 = 31 leerlingen. | Beoordelingsregel: 1 punt per leeg vakje.","fill","Totale frequentie optellen zonder een categorie over te slaan",{"kind":"pictogram_1to1","title":"Favoriete buitenschoolse activiteiten van klas 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Tekenen","count":9},{"label":"Zwemmen","count":6},{"label":"Schaken","count":4},{"label":"Fietsen","count":5}]}],[3,"Bekijk het pictogram van de fruitkraam (elk icoon staat voor 1 stuk fruit: Appels 8, Sinaasappels 6, Peren 5, Mango's 9). Als er in de middag nog 4 sinaasappels worden verkocht, welke fruitsoort heeft dan de hoogste totale verkoop over de hele dag? Hoeveel zijn er in totaal verkocht?","Sinaasappels, 10",[],"Er waren oorspronkelijk 6 sinaasappels verkocht; als je er in de middag 4 bij optelt, geeft dat 10 sinaasappels, waarmee het de mango's (9) voorbijstreeft en het hoogst wordt. | Beoordelingsregel: Beide onderdelen moeten juist zijn om punten te krijgen.","fill","Pictogram gecombineerd met voorwaardelijk redeneren",{"kind":"pictogram_1to1","title":"Fruit verkocht bij de fruitkraam in de ochtend","unitPerIcon":1,"items":[{"label":"Appels","count":8},{"label":"Sinaasappels","count":6},{"label":"Peren","count":5},{"label":"Mango's","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "nl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
