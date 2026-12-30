(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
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
      return H.mkQ(1, 'Bereken: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Vermenigvuldig zowel deler als deeltal met 10 om met gehele getallen te delen: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Bereken: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Verplaats de decimale punt bij beide één plaats naar rechts: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Bereken: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'De deler heeft twee cijfers achter de punt; vermenigvuldig deeltal en deler beide met 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Bereken: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Als je de tienden niet kunt delen, moet je een \'0\' als plaatshouder opschrijven; sla de tienden niet over door ' + noZero + ' te schrijven; het juiste quotiënt is ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Bereken ' + a + ' ÷ ' + d + ' (rond af op twee decimalen):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Deel door tot drie decimalen (' + (a / d).toFixed(3) + '), en rond daarna af op honderdsten: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Bereken: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Volgens de rekenvolgorde (eerst vermenigvuldigen en delen, dan optellen en aftrekken), bereken eerst ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + '; tel er daarna ' + H.fmt(b) + ' geeft ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Bereken: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Reken eerst tussen haakjes: ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', en deel daarna door ' + d + ' geeft ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Splits ' + H.fmt(total) + ' L sap wordt gelijkmatig geschonken in glazen van elk ' + cap + ' L. Hoeveel glazen kunnen precies worden gevuld?',
        cups + ' glazen', [(cups - 1) + ' glazen', (cups + 2) + ' glazen', (cups * 10) + ' glazen'],
        'Bewerking: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (glazen).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Tussen ' + H.pick(H.SHOPS) + ' Je koopt ' + qty + ' dezelfde ' + item + ', en betaalde in totaal ' + H.money(total) + ', gemiddeld per stuk ' + item + '?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Stuksprijs = totaalprijs ÷ aantal = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Voor handvaardigheid is er een lint van ' + H.fmt(total) + ' m lang. Elke ' + lenEach + ' m wordt afgeknipt voor een strik. Hoeveel stukken kunnen er in totaal worden geknipt?',
        segs + ' stukken', [(segs + 1) + ' stukken', (segs - 2) + ' stukken', (segs * 10) + ' stukken'],
        'Aantal stukken = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (stukken).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Welke van de volgende sommen heeft een uitkomst groter dan ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Als je een positief getal deelt door een positief decimaal getal kleiner dan 1 (zoals 0.8), wordt het quotiënt groter dan het oorspronkelijke getal; delen door meer dan 1 of vermenigvuldigen met minder dan 1 maakt het kleiner.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Welke van de volgende sommen heeft hetzelfde quotiënt als \'' + H.fmt(a) + ' ÷ ' + b + '\'?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Eigenschap van gelijkblijvend quotiënt: deeltal en deler moeten beide met hetzelfde getal (100) worden vermenigvuldigd om het quotiënt gelijk te houden.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Splits ' + H.fmt(total) + ' L sojamelk wordt in flessen van ' + cap + ' L per fles gevuld. Hoeveel flessen kunnen maximaal gevuld worden en hoeveel L sojamelk blijft er over?',
        full + ' flessen, rest ' + H.fmt(rem) + ' liter',
        [full + ' flessen, rest ' + H.fmt(rem * 10) + ' liter', (full + 1) + ' flessen, rest 0 L', (full - 1) + ' flessen, rest ' + H.fmt(H.rd(rem + cap, 1)) + ' liter'],
        'Naar beneden afronden geeft maximaal ' + full + ' flessen; veelgemaakte fout: na het rekenen met gehele getallen vergeten de decimale punt in de rest terug te zetten en per ongeluk ' + H.fmt(rem * 10) + ' L rest schrijven! De juiste rest is ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' liter.',
        { mode: 'mc', trap: 'Decimale punt terugzetten bij de rest van een kommadeling' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Een supermarkt verdeelt ' + H.fmt(total) + ' kg noten in zakjes. In elk zakje past maximaal ' + cap + ' kg. Hoeveel zakjes zijn er minimaal nodig om alle noten in te pakken?',
        need + ' appels', [full + ' appels', (need + 1) + ' appels', (full - 1) + ' appels'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' zakjes en ' + H.fmt(extra) + ' kg over; voor de overgebleven noten is nog 1 extra zakje nodig (naar boven afronden), dus minimaal ' + need + ' appels.',
        { mode: 'word', trap: 'Restlogica: naar boven afronden' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Er is een grote kan met ' + H.fmt(totalL) + ' L ijsthee. Als er in elk glas ' + cupMl + ' mL wordt geschonken, hoeveel glazen kunnen er maximaal worden gevuld?',
        full + ' glazen', [Math.floor(totalL / cupMl) + ' glazen', (full + 1) + ' glazen', (full * 10) + ' glazen'],
        'Maak eerst de eenheden gelijk: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (of ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), deel ze daarna en rond naar beneden af op ' + full + ' glazen.',
        { mode: 'fill', trap: 'Liter en milliliter door elkaar gebruiken' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' kocht een dozijn dezelfde pennen en betaalde met een briefje van ' + pay + ' euro, en kreeg als wisselgeld ' + H.money(change) + '. Hoeveel euro kostte één pen gemiddeld? (Schrijf één berekening met haakjes)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Verborgen aantal: \'een dozijn = 12 stuks\'. Berekening: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Verborgen aantal (dozijn = 12) + wisselgeld' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': volgens het gegevenskaartje weegt haar bagage ' + H.fmt(a) + ' kg; dat is precies ' + p[1] + '\' s bagage, en wel ' + mult + ' keer. ' + p[1] + '\' s bagage weegt hoeveel kg?',
        H.fmt(b) + ' kilogram', [H.fmt(H.rd(a * mult, 2)) + ' kilogram', H.fmt(H.rd(a - mult, 2)) + ' kilogram', H.fmt(H.rd(b + 1, 1)) + ' kilogram'],
        'Omgekeerd vergelijken met veelvoud: het grootste (' + H.fmt(a) + ') is ' + mult + ' keer het kleinste; deel om het kleinste te vinden: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (vermenigvuldig niet zomaar bij het woord \'keer\'!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken met veelvouden' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'In de bakkerij weegt elk pakje koekjes 0.25 kg en kost een doos chocolade ' + H.money(extraPrice) + '。' + nm + ' Je koopt ' + qty + ' pakjes koekjes, en betaalde in totaal ' + H.money(total) + '. Hoeveel euro kost één pakje koekjes gemiddeld?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '\'0.25 kg\' en \'prijs van de chocolade\' zijn allebei overbodige gegevens. Gebruik direct totaalprijs ÷ aantal pakjes: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Afleiding door overbodige informatie' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Een supermarkt verkoopt twee verpakkingen verse melk van hetzelfde merk: pak A met 6 pakjes kost ' + H.money(priceA) + ', pak B met 8 pakjes kost ' + H.money(priceB) + '. Hoeveel euro bespaar je gemiddeld per pakje als je de goedkoopste koopt?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Pak A per pakje: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; pak B per pakje: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; besparing per pakje: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Stuksprijs vergelijken tussen verpakkingen' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' had eerst ' + H.fmt(total) + ' kg bloem. Na het gebruiken van ' + H.fmt(used) + ' kg voor een taart wordt de rest verdeeld in zakjes van 0.4 kg. Hoeveel zakjes kunnen maximaal worden gevuld en hoeveel kg bloem blijft er over?',
        bags + ' zakjes, rest ' + H.fmt(left) + ' kilogram',
        [(bags + 1) + ' zakjes, rest 0 kg', bags + ' zakjes, rest ' + H.fmt(H.rd(left * 10, 1)) + ' kilogram', Math.floor(total / pack) + ' zakjes, rest ' + H.fmt(left) + ' kilogram'],
        'Trek eerst het gebruikte af: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; deel daarna: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' zakjes en ' + H.fmt(left) + ' kg. Voor',
        { mode: 'word', trap: 'Eerst aftrekken, dan delen + decimale punt terugzetten in de rest' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Splits ' + p + '% omzetten naar een decimaal getal:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Haal \'%\' weg en verplaats de decimale punt twee plaatsen naar links: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Zet het kommagetal ' + d + ' omzetten naar een percentage:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Verplaats de decimale punt twee plaatsen naar rechts en zet er \'%\' achter: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Zet de breuk ' + pair[0] + '/' + pair[1] + ' omzetten naar een percentage:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Splits ' + p + '% omzetten naar een breuk (vereenvoudig het antwoord tot de eenvoudigste vorm):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; deel teller en noemer door de ggd ' + H.gcd(p, 100) + ', vereenvoudigd geeft dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Zet de breuk ' + n + '/8 omzetten naar een percentage:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Onthoud dat 1/8 = 12.5%, dus ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Zet het gemengd getal ' + w + ' en ' + pair[0] + '/' + pair[1] + ' omzetten naar een percentage:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Het gehele deel ' + w + ' = ' + (w * 100) + '%, plus ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, samen ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Zet het kommagetal ' + d + ' omzetten naar een percentage:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (decimale punt twee plaatsen naar rechts).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Splits ' + p + '% omzetten naar een decimaal getal:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Verplaats de decimale punt twee plaatsen naar links: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'In een honderdveld van 100 gelijke vakjes zijn er ' + shaded + ' vakjes gekleurd. Hoeveel procent van de hele figuur is ongekleurd?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Let goed op dat er naar het \'ongekleurde deel\' wordt gevraagd: 100 − ' + shaded + ' = ' + (100 - shaded) + ' vakjes, dat is ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Leen 1 van het hele getal ' + k + ' als percentage is:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, dus ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Bereken: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Als beide procenten zijn, kun je de getallen direct optellen: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Bereken: 1 − ' + p + '% = ? (Geef het antwoord in procenten)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Zet eerst 1 om naar 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Wat is het eencijferige percentage \'' + p + '%\' als decimaal getal?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Veelgemaakte fout: ' + p + '% = ' + p + '/100 = 0.0' + p + ', schuif niet maar één plaats op naar 0. ' + p + '(0.' + p + ' is ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Eencijferig percentage: punt verschuiven en 0 aanvullen' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Splits ' + p + '% omzetten naar een decimaal getal:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Decimale punt twee plaatsen naar links: ' + p + '% = ' + ans + ' (niet te verwarren met ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Minder dan 1% naar decimaal: twee nullen toevoegen' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Zet de breuk ' + pair[0] + '/' + pair[1] + ' in procenten (als gemengd getal en vereenvoudigd):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (de breuk moet zo ver mogelijk vereenvoudigd worden).',
        { mode: 'fill', trap: 'Breuk naar gemengd percentage en vereenvoudigen' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Alles omzetten naar procenten: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Alles omzetten naar procenten: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Alles omzetten naar procenten: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Schrijf \'' + pack.arr.join(', ') + '\' van klein naar groot (alleen punten als alles klopt):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', en zet ze daarna in de oorspronkelijke vorm op volgorde.',
        { mode: 'mc', trap: 'Breuken, decimalen en procenten gemengd ordenen (alles goed vereist)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Splits ' + pair[0] + '% als vereenvoudigde breuk:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, vereenvoudig teller en noemer tot ' + pair[1] + '。',
        { mode: 'fill', trap: 'Decimaal percentage uitbreiden en vereenvoudigen' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Welk van de volgende getallen is [NIET gelijk] aan \'' + pack.q + '\'?', pack.neq, pack.eq,
        'Let goed op: [NIET gelijk]! ' + pack.eq.join(', ') + ' zijn allemaal gelijk aan ' + pack.q + ', behalve ' + pack.neq + ' is niet gelijk.',
        { mode: 'mc', trap: 'Leesvalkuil met ontkenning \'niet gelijk\'' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Welk van de volgende percentages ligt tussen ' + lo[0] + ' en ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Zet beide uiteinden om naar procenten om te vergelijken: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', alleen ' + ans + ' valt binnen dit interval.',
        { mode: 'mc', trap: 'Schatten binnen een interval' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Bereken: ' + w + ' en ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Geef het antwoord in procenten)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Reken alles om naar procenten en bereken: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Gemengd rekenen met breuken, decimalen en procenten' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Er zijn in totaal ' + tot + ' teamleden, waarvan de bovenbouw ' + pct + '% uitmaakt. Hoeveel teamleden zitten er in de bovenbouw?',
        H.fmt(ans) + ' kinderen', [H.fmt(tot - ans) + ' kinderen', H.fmt(ans + 10) + ' kinderen', H.fmt(H.rd(tot / pct, 1)) + ' kinderen'],
        'Deel = totaal × percentage = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'In een klas van groep 8 zitten ' + tot + ' leerlingen. Vandaag doen er ' + part + ' leerlingen mee aan de voordracht bij de ochtendbijeenkomst. Hoeveel procent van de klas doet mee?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Percentage = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Een stripboek heeft ' + tot + ' bladzijden; daarvan is al ' + used + '% gelezen. Hoeveel bladzijden moeten nog gelezen worden?',
        H.fmt(ans) + ' bladzijden', [H.fmt(tot - ans) + ' bladzijden', (100 - used) + ' bladzijden', H.fmt(ans + 20) + ' bladzijden'],
        'Ongelezen bladzijden = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' bladzijden.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'De bibliotheek leende vorige maand ' + orig + ' boeken uit. Deze maand is het aantal uitleningen met ' + inc + '% gestegen. Hoeveel boeken zijn er deze maand uitgeleend?',
        H.fmt(ans) + ' boeken', [H.fmt(orig + inc) + ' boeken', H.fmt(H.rd(orig * inc / 100, 1)) + ' boeken', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' boeken'],
        'Nieuwe waarde = oorspronkelijke waarde × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' boeken.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Het elektriciteitsverbruik van de school deze maand is ten opzichte van vorige maand ( ' + orig + ' kWh) gedaald met ' + dec + '%. Hoeveel kWh is het verbruik deze maand?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Verbruik deze maand = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'De prijs van een tijdschrift is verhoogd van ' + orig + ' euro naar ' + now + ' euro. Met hoeveel procent is de prijs gestegen?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Procentuele stijging = (nieuwe waarde − oude waarde) ÷ oude waarde × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (de noemer is altijd de oude waarde!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'De watervoorraad in het stuwmeer is gedaald van ' + orig + ' × 10 000 m³ naar ' + now + ' × 10 000 m³. Met hoeveel procent is het gedaald?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Procentuele daling = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'Groep 8 heeft in totaal ' + tot + ' leerlingen. Vandaag doen er ' + absent + ' leerlingen zijn afwezig met verlof. Wat is het aanwezigheidspercentage vandaag?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Bereken eerst het aantal aanwezige leerlingen: ' + tot + ' − ' + absent + ' = ' + present + ' leerlingen; aanwezigheidspercentage = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Bij de kraam op de boekenbeurs liggen in totaal ' + tot + ' boeken. Verhalenboeken vormen ' + p1 + '% en wetenschapsboeken ' + p2 + '%. Hoeveel boeken zijn deze twee soorten samen?',
        ans + ' boeken', [H.rd(tot * p1 / 100, 0) + ' boeken', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' boeken', (ans + 20) + ' boeken'],
        'Samen vormen ze (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, in totaal ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' boeken.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Op de plantdag van school zijn er in totaal ' + tot + ' potplanten. Rozen zijn ' + p1 + '% en zonnebloemen ' + p2 + '%. Hoeveel potten rozen zijn er meer dan zonnebloemen?',
        ans + ' potten', [(p1 - p2) + ' potten', H.rd(tot * (p1 + p2) / 100, 0) + ' potten', (ans + 10) + ' potten'],
        'Het verschil is ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' potten.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' heeft ' + part + ' stickers verzameld; dat is precies ' + pct + '% van de hele set. Hoeveel stickers zitten er in de hele set?',
        tot + ' stickers', [H.rd(part * pct / 100, 1) + ' stickers', (part + pct) + ' stickers', (tot + 40) + ' stickers'],
        'Totaal = deel ÷ percentage = ' + part + ' ÷ ' + pct + '% = ' + tot + ' stuks.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Het koor heeft in totaal ' + tot + ' leden. Jongens zijn ' + boysPct + '%. Hoeveel meisjes zijn er?',
        girls + ' kinderen', [(tot - girls) + ' kinderen', (100 - boysPct) + ' kinderen', (girls + 10) + ' kinderen'],
        'Meisjes zijn 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, het aantal meisjes is ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' leerlingen.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' heeft als zakgeld ' + a + ' euro, vergeleken met ' + p[1] + ' meer ' + pct + '%。' + p[1] + ' hoeveel euro zakgeld heeft?',
        b + ' euro', [H.fmt(a * (1 - pct / 100)) + ' euro', (a - pct) + ' euro', H.fmt(a * (1 + pct / 100)) + ' euro'],
        'Bekende toetsvalkuil (omgekeerd vergelijken)! De basiswaarde (100%) is ' + p[1] + ', dus ' + p[0] + ' is (1 + ' + pct + '%); om ' + p[1] + ' te vinden moet je delen: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' euro (reken niet ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Omgekeerd vergelijken: A is X% meer dan B, vind B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Een paar sportschoenen kost nu ' + a + ' euro. Dat is ' + pct + '% goedkoper dan de oorspronkelijke prijs. Wat was de oorspronkelijke prijs in euro?',
        b + ' euro', [H.fmt(a * (1 + pct / 100)) + ' euro', (a + pct) + ' euro', H.fmt(a / (pct / 100)) + ' euro'],
        'De huidige prijs is (1 − ' + pct + '%) = ' + (100 - pct) + '% van de oorspronkelijke prijs; oorspronkelijke prijs = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' euro (vermenigvuldig de huidige prijs niet direct met 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Omgekeerd vergelijken: X% minder dan oorspronkelijke prijs, vind oorspronkelijke prijs' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' had eerst ' + tot + ' euro, gebruikt op de eerste dag ' + p1 + '% van het totaal, en op de tweede dag ' + p2 + '% [van de rest]. Hoeveel euro wordt er op de tweede dag uitgegeven?',
        H.fmt(day2) + ' euro', [H.fmt(wrong) + ' euro', H.fmt(rem1 - day2) + ' euro', H.fmt(tot - rem1 + day2) + ' euro'],
        'Klassieke valkuil \'van de rest ' + p2 + '%\'! Na de eerste dag blijft er ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' euro over, op de tweede dag wordt uitgegeven: ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' euro (gebruik niet direct ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Percentage \'X% van de rest\'' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Getal A is ' + pack.up + '% meer dan getal B. Hoeveel procent is getal B minder dan getal A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Stel B = 100, dan is A = ' + (100 + pack.up) + '; B is minder dan A met ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (de noemer is nu getal A, het antwoord is zeker niet ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Valkuil bij het verwisselen van de basiswaarde' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Op de feesttafel liggen ' + apples + ' appels, ' + oranges + ' sinaasappels en ' + choc + ' chocolaatjes. Hoeveel procent van al het [fruit] zijn de appels?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Afleidende extra informatie: chocolade is geen fruit! Totaal aantal fruit = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' stuks, appels zijn ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Afleiding door overbodige info (chocolade is geen fruit)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'De fruitwinkel krijgt ' + dozens + ' dozijn eieren geleverd. Na controle blijkt ' + badPct + '% gebroken te zijn. Hoeveel hele eieren zijn er?',
        good + ' eieren', [(total - good) + ' eieren', (dozens * 3) + ' eieren', (good + 6) + ' eieren'],
        'Reken eerst de verborgen hoeveelheid om: ' + dozens + ' dozijn = ' + total + ' stuks; hele maken 1 − 25% = 75% uit, in totaal ' + total + ' × 75% = ' + good + ' dieren.',
        { mode: 'fill', trap: 'Verborgen aantal (dozijn = 12) + vraagt naar hele, niet kapotte' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Een paar sportschoenen kost oorspronkelijk ' + orig + ' euro. De prijs stijgt eerst met ' + pct + '% en daalt een maand later op de nieuwe prijs met ' + pct + '%. Hoeveel euro is de uiteindelijke verkoopprijs lager dan de oorspronkelijke prijs?',
        H.fmt(orig - finalP) + ' euro', ['0 euro (gelijk aan de oorspronkelijke prijs)', H.fmt(orig * pct / 100) + ' euro', H.fmt(orig - finalP + 10) + ' euro'],
        'Na prijsverhoging: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' euro; na prijsverlaging: × (1 − ' + pct + '%) = ' + finalP + ' euro, goedkoper dan oorspronkelijk met ' + (orig - finalP) + ' euro (netto daling van ' + diffPct + '%, zeker niet onveranderd!).',
        { mode: 'word', trap: 'Eerst stijgen en dan dalen met hetzelfde percentage geeft altijd een daling' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Ze besteedt ' + p1 + '% van haar zakgeld aan boeken en ' + p2 + '% van de rest aan schrijfwaren. Uiteindelijk houdt ze ' + left + ' euro over. Hoeveel euro had ze oorspronkelijk? (Noteer de berekening)',
        tot + ' euro', [H.fmt(H.rd(left / 0.55, 1)) + ' euro', (left * 2) + ' euro', (tot + 50) + ' euro'],
        'De rest is (1 − 20%) × (1 − 25%) = 80% × 75% = 60% van het totaal; oorspronkelijk bedrag = ' + left + ' ÷ 60% = ' + tot + ' euro (trek niet foutief af als 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: '\'X% van de rest\' terugrekenen naar het totaal' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% korting (80%)', 0.8], [7, '30% korting (70%)', 0.7], [9, '10% korting (90%)', 0.9], [6, '40% korting (60%)', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Hoeveel rechte zijden heeft een ' + H.pick(H.ITEMS_SPORT) + ' Oorspronkelijke prijs ' + mp + ' euro, nu te koop met ' + disc[1] + '. Wat is de kortingsprijs in euro?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Dat betekent verkocht voor ' + (disc[2] * 100) + '% van de oorspronkelijke prijs: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% korting (85%)', 0.85], ['25% korting (75%)', 0.75], ['5% korting (95%)', 0.95], ['35% korting (65%)', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Er is grote uitverkoop: artikelen met een oorspronkelijke prijs van ' + mp + ' euro krijgen allemaal ' + disc[0] + '. Wat is de huidige verkoopprijs in euro?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; verkoopprijs = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% korting (80%)', 0.8], ['30% korting (70%)', 0.7], ['15% korting (85%)', 0.85], ['25% korting (75%)', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Een paar sportschoenen kost oorspronkelijk ' + mp + ' euro wordt nu verkocht met ' + disc[0] + '. Hoeveel euro bespaart de klant bij aankoop van deze jas?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Besparing = oorspronkelijke prijs × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% korting (80%)'], [0.7, '30% korting (70%)'], [0.75, '25% korting (75%)'], [0.85, '15% korting (85%)'], [0.6, '40% korting (60%)']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Een paar sportschoenen met een oorspronkelijke prijs van ' + mp + ' euro wordt nu afgeprijsd naar ' + sp + ' euro. Tegen welk kortingstarief worden deze schoenen verkocht?',
        pair[1], ['80% korting (20%)', '70% korting (30%)', pair[1] === '20% korting (80%)' ? '25% korting (75%)' : '20% korting (80%)'],
        'Betaalpercentage = verkoopprijs ÷ oorspronkelijke prijs × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, dat is ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% korting (80%)', 0.8], ['10% korting (90%)', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Prijs per ' + item + ' Oorspronkelijke prijs ' + mp + ' euro, ' + nm + ' Je koopt ' + qty + ' stuks koopt met ' + disc[0] + ' -korting, hoeveel euro moet je in totaal betalen?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Totaalprijs = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Splits ' + p + ' euro op de bank met een jaarrente van ' + r + '%. Hoeveel euro rente ontvang je na 1 jaar?',
        inter + ' euro', [(p + inter) + ' euro', (inter * 10) + ' euro', (inter / 2) + ' euro'],
        'Enkelvoudige rente = beginkapitaal × jaarrente × aantal jaar = ' + p + ' × ' + r + '% × 1 = ' + inter + ' euro.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Splits ' + p + ' euro als 2-jarig deposito op de bank met een jaarrente van ' + r + '%. Hoeveel euro kun je aan het eind in totaal (kapitaal + rente) opnemen?',
        (p + inter) + ' euro', [inter + ' euro', (p + inter / 2) + ' euro', (p + inter * 2) + ' euro'],
        'Rente voor 2 jaar = ' + p + ' × ' + r + '% × 2 = ' + inter + ' euro; eindbedrag = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' euro.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Een speelgoedwinkel koopt een modelbouwdoos in voor de inkoopprijs van ' + cost + ' euro en verkoopt deze met ' + prof + '% winst. Wat is de verkoopprijs in euro?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Verkoopprijs = inkoopprijs × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'De winkelier koopt een artikel in voor ' + cost + ' euro en verkoopt het tijdens de opruiming met ' + loss + '% verlies. Wat is de verkoopprijs van dit artikel in euro?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Verkoopprijs = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Een gezin luncht in een restaurant. Het eten kost in totaal ' + bill + ' euro, plus 10% servicekosten. Hoeveel euro bedraagt de totale rekening?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Servicekosten (10%) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' euro; totaalbedrag = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Koopt een boekentas met een oorspronkelijke prijs van ' + mp + ' euro, nu met 25% korting (75%), en betaalt met een biljet van 200 euro. Hoeveel euro wisselgeld moet teruggegeven worden?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Kortingsprijs = ' + mp + ' × 75% = ' + H.money(sp) + '; wisselgeld = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3 + 1 gratis', ans: '25% korting (75%)', w: ['70% korting (30%)', '75% korting (25%)', '33% korting (67%)'], note: 'Betaal 3 stuks, krijg er 4: 3 ÷ 4 = 75% = 25% korting (75%)' },
        { txt: '4 + 1 gratis', ans: '20% korting (80%)', w: ['80% korting (20%)', '25% korting (75%)', '15% korting (85%)'], note: 'Betaal 4 stuks, krijg er 5: 4 ÷ 5 = 80% = 20% korting (80%)' },
        { txt: '1 + 1 gratis', ans: '50% korting (50%)', w: ['90% korting (10%)', '10% korting (90%)', '25% korting (75%)'], note: 'Betaal 1 stuk, krijg er 2: 1 ÷ 2 = 50% = 50% korting (50%)' }
      ]);
      return H.mkQ(1, 'Een supermarkt heeft voor drankjes de actie \'' + pack.txt + '\' (elke fles dezelfde prijs). Met welk kortingstarief komt deze actie overeen?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Op een poster in het winkelcentrum staat \'Alles ' + offPct + '% korting\'. Een sporttrui met een oorspronkelijke prijs van ' + mp + ' euro, wat is de kortingsprijs in euro?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Veelgemaakte kortingsvalkuil! \'' + offPct + '% korting\' betekent dat er ' + offPct + '% afgaat (je betaalt dus ' + (100 - offPct) + '%), zeker niet vermenigvuldigen met ' + offPct + '%! Verkoopprijs = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Verschil tussen betaalpercentage en \'% korting\'' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% korting (80%)', 0.8], ['25% korting (75%)', 0.75], ['40% korting (60%)', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Een koffer wordt verkocht met ' + disc[0] + ' en de kortingsprijs is ' + H.money(sp) + ' euro. Wat is de oorspronkelijke prijs in euro?',
        mp + ' euro', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' euro'],
        'Oorspronkelijke prijs = kortingsprijs ÷ betaalfactor = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' euro.',
        { mode: 'fill', trap: 'Oorspronkelijke prijs terugrekenen uit kortingsprijs' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% korting (80%)', 0.8, 20], ['25% korting (75%)', 0.75, 25], ['30% korting (70%)', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Een gebonden woordenboek wordt verkocht met ' + disc[0] + ' en is daarmee ' + save + ' euro goedkoper dan de oorspronkelijke prijs. Wat is de oorspronkelijke prijs in euro?',
        mp + ' euro', [H.fmt(H.rd(save / disc[1], 1)) + ' euro', (save * 2) + ' euro', (mp - save) + ' euro'],
        'Leesgoed-tip: ' + save + ' euro is de besparing en hoort bij het kortingspercentage (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Oorspronkelijke prijs = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' euro.',
        { mode: 'word', trap: 'Oorspronkelijke prijs terugrekenen uit besparing' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Een donsjas met een oorspronkelijke prijs van ' + mp + ' euro wordt eerst verkocht met 20% korting (80%). Leden krijgen daarna nog eens 10% extra korting (90%) (\'korting op korting\'). Hoeveel euro moet een lid uiteindelijk betalen?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Korting-op-korting-valkuil: 80% en daarna 90% is × 80% × 90% = 72% (28% korting), zeker niet 70%! Verkoopprijs = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Gestapelde korting (\'korting op korting\')' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Splits ' + p + ' euro op de bank met een jaarrente van ' + r + '%. Hoeveel euro rente ontvang je na \'een half jaar\'?',
        inter + ' euro', [(inter * 2) + ' euro', (inter * 12) + ' euro', (p + inter) + ' euro'],
        'Verborgen tijd-valkuil: \'een half jaar\' = 0.5 jaar (6/12 jaar)! Rente = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' euro (vergeet niet met 0.5 te vermenigvuldigen).',
        { mode: 'fill', trap: 'Verborgen getal: een half jaar = 0.5 jaar' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Dezelfde boekentas van 400 euro heeft verschillende acties in vier winkels. Bij welke winkel is de kortingsprijs [het goedkoopst]?',
        'Winkel C: 30% korting',
        ['Winkel A: 25% korting (75%)', 'Winkel B: 20% korting', 'Winkel D: 20% korting (80%) en daarna nog 25 euro eraf'],
        'Bereken per winkel: Winkel A 400×75%=300 euro; Winkel B 400×80%=320 euro; Winkel C 400×70%=280 euro; Winkel D 400×80%−25=295 euro; Winkel C is dus het goedkoopst!',
        { mode: 'mc', trap: 'Kortingen van vier winkels vergelijken' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Een winkelier koopt een koptelefoon in voor ' + cost + ' euro, verhoogt de prijs eerst met 50% om de winkelprijs vast te stellen en verkoopt hem daarna met 20% korting (80%). Hoeveel euro winst is er uiteindelijk gemaakt (of hoeveel procent winst)?',
        'Winst van ' + profit + ' euro (20%)',
        ['Winst van ' + (mp - cost) + ' euro (30%)', 'Verlies van ' + profit + ' euro', 'Geen winst en geen verlies (0 euro)'],
        'Stappen: (1) Winkelprijs = ' + cost + ' × (1 + 50%) = ' + mp + ' euro; (2) Verkoopprijs = ' + mp + ' × 80% = ' + sp + ' euro; (3) Winst = ' + sp + ' − ' + cost + ' = ' + profit + ' euro (20%).',
        { mode: 'word', trap: 'Inkoopprijs → winkelprijs → korting → nettowinst' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'De oorspronkelijke prijs van het eten in een restaurant is ' + bill + ' euro. Leden krijgen 20% korting (80%) op het eten, maar de \'10% servicekosten\' worden berekend over de [oorspronkelijke prijs]. Wat is het totaalbedrag in euro?',
        total + ' euro', [(discSp * 1.1) + ' euro', (bill * 0.9) + ' euro', (discSp + 10) + ' euro'],
        'Let goed op: de servicekosten worden over de oorspronkelijke prijs berekend! Kortingsprijs eten = ' + bill + ' × 80% = ' + discSp + ' euro, 10% servicekosten = ' + bill + ' × 10% = ' + svc + ' euro, totaal = ' + total + ' euro.',
        { mode: 'word', trap: '10% servicekosten over oorspronkelijke prijs' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Los de vergelijking op: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Eerst optellen/aftrekken wegwerken: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; daarna vermenigvuldigen/delen wegwerken: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Los de vergelijking op: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Tel aan beide kanten op: ' + b + ' geeft ' + a + 'x = ' + (c + b) + ', en deel beide kanten door ' + a + ' , dan is x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Los de vergelijking op: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Haal er eerst af: ' + b + ' , dan krijg je x/' + a + ' = ' + q + ', daarna × ' + a + ' , dan is x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Los de vergelijking op: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Tel er eerst bij op: ' + b + ' , dan krijg je x/' + a + ' = ' + q + ', daarna × ' + a + ' , dan is x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Los de vergelijking op: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Zie de haakjes eerst als één geheel en deel beide kanten door ' + a + ' , dan krijg je x + ' + b + ' = ' + (x + b) + ', dus x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Los de vergelijking op: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Deel beide kanten door ' + a + ' geeft x − ' + b + ' = ' + (x - b) + '; tel er daarna ' + b + ' , dan is x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Los de vergelijking op: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Voeg eerst gelijksoortige termen samen: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', dus x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Los de vergelijking op: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Voeg eerst samen: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Los de vergelijking op: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Vermenigvuldig beide kanten met het omgekeerde ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Los de vergelijking op: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Je koopt ' + qty + ' dezelfde ' + item + ' en een etui van ' + extra + ' euro, en betaalde in totaal ' + tot + ' euro. Hoeveel kost elke ' + item + '? (Los op met een vergelijking)',
        unit + ' euro', [Math.round((tot + extra) / qty) + ' euro', (unit + 2) + ' euro', (tot - extra) + ' euro'],
        'Stel dat elke ' + item + ' x euro kost: ' + qty + 'x + ' + extra + ' = ' + tot + ', dus x = ' + unit + '. Antwoord: elk stuk kost ' + unit + ' euro.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'De omtrek van een rechthoekig bloemperk is ' + P + ' m en de lengte is ' + L + ' m. Wat is de breedte in m? (Los op met een vergelijking)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Stel dat de breedte y m is: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Als ' + a + 'x − ' + b + ' = ' + c + ', wat is dan de waarde van \'x + ' + askAdd + '\'?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Let op de valkuil! Los eerst op: x = ' + x + ', maar de vraag is x + ' + askAdd + ', stop dus niet bij x! Antwoord = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Vul x na het oplossen weer in om de uitdrukking te berekenen' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Los de vergelijking op: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Als de onbekende achter het minteken staat, tel ' + c + ' en ' + b + ' niet bij elkaar op! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', dus k = ' + x + '。',
        { mode: 'fill', trap: 'Onbekende staat op de plaats van de aftrekker' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Er zijn ' + a + ' stickers, vergeleken met ' + p[1] + ' keer ' + m + ' min ' + less + ' stuks. ' + p[1] + ' heeft hoeveel stickers? (Los op met een vergelijking)',
        b + ' stickers', [Math.round((a - less) / m) + ' stickers', (a * m - less) + ' stickers', (b + 4) + ' stickers'],
        'Stel dat ' + p[1] + ' x stickers heeft: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (trek niet zomaar af als je \'minder\' ziet!).',
        { mode: 'word', trap: 'Omgekeerde vergelijking: X minder dan N keer B, vind B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' en ' + friends + ' vrienden hebben samen hetzelfde lunchmenu besteld. Na gebruik van een kortingsbon van ' + disc + ' euro betaalden ze samen ' + paid + ' euro. Wat was de oorspronkelijke prijs per menu in euro? (Los op met een vergelijking)',
        each + ' euro', [Math.round((paid + disc) / friends) + ' euro', Math.round((paid - disc) / people) + ' euro', (each + 5) + ' euro'],
        'Valkuil verborgen aantal personen: \'' + nm + ' en ' + friends + ' vrienden\' zijn er in totaal ' + people + ' personen! Stel dat de oorspronkelijke prijs x euro is: ' + people + 'x − ' + disc + ' = ' + paid + ', dus x = ' + each + '。',
        { mode: 'word', trap: 'Verborgen aantal: de hoofdpersoon en N vrienden zijn samen N+1 personen' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'De oppervlakte van een trapezium is ' + area + ' cm², de onderbasis is ' + b + ' cm en de hoogte is ' + h + ' cm. Hoe lang is de bovenbasis in cm? (Los op met een vergelijking)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Stel dat de bovenbasis y cm is: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', vermenigvuldig eerst met 2 om te krijgen: (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', dus y = ' + a + ' cm。',
        { mode: 'word', trap: 'Vergeten met 2 te vermenigvuldigen bij het terugrekenen van de trapeziumformule' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' en ' + p[1] + ' hebben samen ' + tot + ' knikkers, ' + p[0] + ' heeft het aantal van ' + p[1] + ' keer ' + m + ' keer. ' + p[0] + ' heeft hoeveel knikkers?',
        (m * b) + ' stippen', [b + ' stippen', Math.round(tot / m) + ' stippen', (m * b - b) + ' stippen'],
        'Stel dat ' + p[1] + ' heeft x knikkers, dan heeft ' + p[0] + ' Er zijn ' + m + ' x knikkers; x + ' + m + 'x = ' + tot + ' , dan is x = ' + b + '. Let op, de vraag gaat over [' + p[0] + '], dus het antwoord is ' + m + ' × ' + b + ' = ' + (m * b) + ' knikkers!',
        { mode: 'mc', trap: 'Som-en-veelvoud-vergelijking + vraag naar het grootste getal (niet x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Los de vergelijking op: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Gelijknamig maken en samenvoegen: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Ongelijknamige breuken in een vergelijking gelijknamig maken en samenvoegen' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'De som van drie opeenvolgende even getallen is ' + tot + '. Wat is het [grootste] even getal? (Los op met een vergelijking)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Stel het kleinste even getal is x, dan zijn de andere twee (x + 2) en (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; het grootste getal is ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Opeenvolgende even getallen verschillen 2 en de vraag is het grootste getal' });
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
      return H.mkQ(1, 'Zoals in de afbeelding te zien is, heeft een balkvormig aquarium een lengte van ' + L + ' cm lang en ' + W + ' cm en een oorspronkelijke waterdiepte van ' + h1 + ' cm. Nadat een steen volledig onder water is gelegd, stijgt het waterpeil naar ' + h2 + ' cm. Wat is het volume van de steen in cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volume steen = grondvlak aquarium × stijging waterpeil = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'steen') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Een balkvormig aquarium heeft een lengte van ' + L + ' cm lang en ' + W + ' cm. Nadat er ' + n + ' even grote glazen knikkers in zijn gelegd (allemaal volledig onder water), stijgt de waterdiepte van ' + h1 + ' cm naar ' + h2 + ' cm. Wat is het gemiddelde volume per knikker in cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Bereken eerst het totale volume van ' + n + ' knikkers: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; deel daarna door ' + n + ' om per knikker te krijgen: ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' knikkers') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'In een maatbeker zit ' + v1 + ' mL water. Nadat een ijzeren bal volledig onder water is gelegd, stijgt het waterpeil tot ' + v2 + ' mL. Wat is het volume van deze ijzeren bal in cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, dus het volume van de ijzeren bal = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Splits ' + L + ' liter (L) omrekenen naar kubieke centimeter (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 liter = 1000 mL = 1000 cm³, dus ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'De inhoud van een aquarium is ' + cm3 + ' cm³. Hoeveel liter (L) is dat?', L + ' liter',
        [H.fmt(cm3 / 100, 1) + ' liter', H.fmt(cm3 / 10, 1) + ' liter', cm3 + ' liter'],
        cm3 + ' ÷ 1000 = ' + L + ' liter.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'De binnenafmetingen van een balkvormig waterreservoir zijn lengte ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Hoeveel liter water past er maximaal in?',
        capL + ' liter', [(L * W * Hh) + ' liter', H.fmt((L * W * Hh) / 100, 1) + ' liter', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' liter'],
        'Inhoud = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' liter.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Een balkvormig aquarium heeft een lengte van ' + L + ' cm lang en ' + W + ' cm en bevat een volledig ondergedompeld stuk koraal. De waterdiepte is dan ' + h2 + ' cm. Nadat het koraal eruit is gehaald, daalt de waterdiepte naar ' + h1 + ' cm. Wat is het volume van het koraal in cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Het volume van het gedaalde water is het volume van het koraal: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Lengte ' + L + ' cm lang en ' + W + ' cm bevat een hoeveelheid water. Nadat een metalen blok met een volume van ' + vol + ' cm³ is geplaatst (volledig onder water zonder overstromen), hoeveel cm is het waterpeil gestegen?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Stijging = volume voorwerp ÷ oppervlakte grondvlak = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'In een [volledig met water gevulde] overloopbeker wordt een massief houten poppetje gelegd (volledig onder water). Het overgelopen water vult precies een maatbeker van ' + overflow + ' mL. Wat is het volume van dit houten poppetje in cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Bij een vol reservoir geldt: volume overgelopen water = volume ondergedompeld voorwerp = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Splits ' + Ltr + ' liter water wordt in een leeg balkvormig aquarium gegoten met een lengte van ' + L + ' cm lang en ' + W + ' cm. Hoe diep staat het water in het aquarium in cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; waterdiepte = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Een kubusvormige plastic bak heeft een binnenribbe van ' + s + ' cm. Hoeveel liter water kan er maximaal in?',
        capL + ' liter', [(s * s * s) + ' liter', (s * 3) + ' liter', (capL * 10) + ' liter'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' liter.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Aan welke voorwaarde moet [verplicht] worden voldaan om het volume van een onregelmatige steen nauwkeurig te meten met de \'verplaatsingsmethode\'?',
        'De steen moet volledig onder water zijn ondergedompeld',
        ['De steen moet op het wateroppervlak drijven', 'Het waterreservoir moet vooraf tot de rand gevuld zijn', 'Het waterreservoir moet een kubus zijn', ],
        'Als een voorwerp maar half onder water is, is het verplaatste water alleen gelijk aan het ondergedompelde deel en kun je het totale volume niet meten; daarom moet het volledig ondergedompeld zijn.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Een dikke houten kist [zonder deksel] is gemaakt van planken met een dikte van ' + th + ' cm. Aan de buitenkant gemeten is de lengte ' + outL + ' cm lang en ' + outW + ' cm en hoogte ' + outH + ' cm. Wat is de inhoud in cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Let op deze valkuil! \'Zonder deksel\' betekent dat alleen de bodem een plank heeft en de bovenkant open is: binnenlengte = ' + outL + ' − 2×' + th + ' = 20 cm, binnenbreedte = ' + outW + ' − 2×' + th + ' = 15 cm, en voor de binnenhoogte trek je maar 1 keer de dikte af = ' + outH + ' − ' + th + ' = 10 cm! Inhoud = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Dikke houten kist zonder deksel (hoogte verminderen met 1 keer de dikte)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'De binnenafmetingen van een balkvormige kartonnen doos zijn lengte ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Hoeveel kubusvormige blokken met ribbe ' + s + ' cm passen er maximaal in?',
        ans + ' appels', [wrong + ' appels', (ans + 4) + ' appels', (ans * 2) + ' appels'],
        'Bekende valkuil: per zijde naar beneden afronden! Je mag de volumes niet direct door elkaar delen (dan krijg je foutief ' + wrong + ' stuks). Kijk per zijde hoeveel er passen: lengte 11÷3=3 stuks, breedte 7÷3=2 stuks, hoogte 8÷3=2 lagen, dus maximaal 3 × 2 × 2 = ' + ans + ' appels.',
        { mode: 'mc', trap: 'Kubusblokjes plaatsen: per zijde naar beneden afronden' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Lengte ' + L + ' cm lang en ' + W + ' cm en hoogte ' + boxH + ' cm zit oorspronkelijk water met een diepte van ' + h1 + ' cm. Nadat een grote steen volledig onder water is gelegd, raakt het reservoir vol en stroomt er ' + overflow + ' mL water over. Wat is het volume van de grote steen in cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Valkuil bij deels gevuld reservoir dat overstroomt: volume steen = eerst de lege ruimte opvullen + het overgelopen water = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Voorwerp in niet-vol waterreservoir dat overstroomt' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Een balkvormig waterreservoir heeft binnenafmetingen \'lengte 0.5 m\' en \'breedte 20 cm\'. Nadat een model volledig onder water is gelegd, stijgt het waterpeil met \'' + (dhCm * 10) + ' mm\'. Wat is het volume van het model in cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Reken eerst alles om naar cm: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; volume = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Gemengde eenheden: meter, centimeter en millimeter' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Lengte ' + L + ' cm lang en ' + W + ' cm heeft een oorspronkelijke waterdiepte van ' + h1 + ' cm. Nadat een siersteen met een volume van ' + vol + ' cm³ (volledig onder water zonder overstromen) is geplaatst, tot hoeveel cm [stijgt] de waterdiepte nu?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Let op de valkuil! \'Is gestegen met\' is ' + dh + ' cm, maar de vraag is \'stijgt tot\', dus de nieuwe waterdiepte = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Woordvalkuil: \'gestegen met\' vs. \'gestegen tot\'' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Een waterreservoir met een grondvlak van 100 cm² heeft een oorspronkelijke waterdiepte van ' + h0 + ' cm. Nadat eerst een grote bal is geplaatst, stijgt de waterdiepte naar ' + h1 + ' cm; nadat daarna een kleine bal is geplaatst (beide onder water), stijgt de waterdiepte naar ' + h2 + ' cm. Wat is het volume van het balletje in cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Het balletje doet het waterpeil slechts stijgen van ' + h1 + ' cm naar ' + h2 + ' cm, dus volume van het balletje = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (niet verminderen met de oorspronkelijke waterdiepte ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Bij twee voorwerpen na elkaar alleen het tweede verschil in waterpeil rekenen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'In een tot de rand gevulde overloopbak stroomt er bij 1 grote ijzeren bal en 2 kleine ijzeren ballen ' + w1 + ' mL water over; bij 1 grote ijzeren bal en 5 kleine ijzeren ballen stroomt er ' + w2 + ' mL water over. Wat is het volume van één grote ijzeren bal in cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Het verschil is 3 kleine ijzeren ballen: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; grote ijzeren bal = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Volume van grote en kleine ballen terugrekenen via verplaatsing' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Waterbak A heeft een lengte van ' + L1 + ' cm lang en ' + W1 + ' cm en een waterdiepte van ' + h1 + ' cm. Al het water uit bak A wordt overgegoten in een lege bak B met lengte ' + L2 + ' cm lang en ' + W2 + ' cm. Wat is de waterdiepte in bak B in cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Het watervolume blijft gelijk: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; waterdiepte in bak B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Het watervolume blijft gelijk bij het overgieten' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Zoals op de figuur te zien is, is de diameter van de cirkel ' + d + ' cm. Bereken de omtrek van deze cirkel. (Neem π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Omtrek = π × diameter = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Zoals op de figuur te zien is, is de straal van de cirkel ' + r + ' cm. Bereken de omtrek van deze cirkel. (Neem π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Bereken eerst de diameter uit de straal: ' + r + ' × 2 = ' + (2 * r) + ' cm; omtrek = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Een rond bord heeft een diameter van ' + d + ' cm. Wat is de omtrek ervan in cm? (Neem π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'De diameter is een veelvoud van 7, dus vereenvoudigen met π = 22/7 is het nauwkeurigst: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Een rond bloemperk heeft een straal van ' + r + ' m. Rondom het perk wordt één keer gaas gespannen. Hoeveel m lang is het gaas? (Neem π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Omtrek = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'De omtrek van een cirkel is ' + H.fmt(c) + ' cm. Wat is de diameter in cm? (Neem π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diameter = omtrek ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Een touw van ' + c + ' cm ijzerdraad wordt precies in één cirkel gebogen. Wat is de straal van deze cirkel in cm? (Neem π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diameter = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; straal = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Het wiel van een fiets heeft een diameter van ' + d + ' cm. Het wiel rolt ' + turns + ' keer vooruit. Hoeveel m legt de fiets in totaal af? (Neem π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Afstand van 1 omwenteling = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' omwentelingen = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (vergeet niet om te rekenen naar m!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Welke uitspraak over de eigenschappen van een cirkel is [JUIST]?',
        'In eenzelfde cirkel is de diameter 2 keer de straal, en een cirkel heeft oneindig veel symmetrieassen',
        ['De exacte waarde van het getal π is precies gelijk aan 3.14', 'Het getal π van een grote cirkel is groter dan dat van een kleine cirkel', 'Een cirkel heeft slechts 4 symmetrieassen'],
        'Ongeacht de grootte van de cirkel is π altijd een vast oneindig niet-repeterend decimaal getal (ongeveer 3.14159…), 3.14 is slechts een benadering; een cirkel heeft oneindig veel symmetrieassen.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'De diameter van de grote cirkel is ' + d1 + ' cm, en de diameter van de kleine cirkel is ' + d2 + ' cm. Hoeveel cm langer is de omtrek van de grote cirkel dan die van de kleine? (Neem π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Verschil in omtrek = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'De minutenwijzer van een wandklok is ' + r + ' cm lang. Hoeveel cm legt de punt van de minutenwijzer af in 1 uur? (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'De lengte van de minutenwijzer is de straal ' + r + ' cm; in 1 uur draait hij precies 1 volledige ronde: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Als de straal van een cirkel ' + k + ' keer zo groot wordt gemaakt, hoeveel keer zo groot wordt dan de omtrek?',
        k + ' keer', [(k * k) + ' keer', (k * 2) + ' keer', 'Blijft gelijk'],
        'Omdat C = 2πr is de omtrek recht evenredig met de straal: wordt de straal ' + k + ' keer zo groot, dan wordt de omtrek ook ' + k + ' keer zo groot (de oppervlakte wordt ' + (k * k) + ' keer zo groot!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Met een stuk ijzerdraad van ' + H.fmt(rope) + ' cm touw wordt precies ' + wraps + ' keer om een ronde boomstam gewikkeld. Wat is de diameter van de doorsnede van de boomstam in cm? (Neem π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Bereken eerst de omtrek van 1 winding: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; diameter = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Met een stuk ijzerdraad van ' + total + ' cm touw wordt ' + wraps + ' keer om een cilindervormig blik gewikkeld, en er blijft ' + extra + ' cm over. Wat is de diameter van de onderkant van het blik in cm? (Neem π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Trek eerst het overgebleven stuk van ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm af; diameter = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Eerst het resttouw aftrekken en daarna delen door het aantal windingen' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Uit een rechthoekig stuk papier van ' + L + ' cm lang en ' + W + ' cm rechthoekig knutselpapier wordt een [GROOTST MOGELIJKE] cirkel geknipt. Wat is de omtrek van deze cirkel in cm? (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'De diameter van de grootste cirkel wordt beperkt door de kortste zijde van de rechthoek (breedte ' + W + ' cm, zeker niet de lengte ' + L + ' cm)! Omtrek = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Grootste cirkel in een rechthoek knippen (diameter = breedte)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Een meetwiel (trundle wheel) heeft een straal van ' + r + ' cm en rolt langs een rechte baan over een afstand van ' + H.fmt(distM) + ' m. Hoeveel omwentelingen maakt het meetwiel in totaal? (Neem π = 22/7)',
        turns + ' ronden', [(turns * 2) + ' ronden', H.fmt(turns / 100) + ' ronden', (turns + 10) + ' ronden'],
        'Omtrek van 1 omwenteling = 2 × 35 × 22/7 = 220 cm = 2.2 m; aantal omwentelingen = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' omwentelingen (dubbele valkuil: straal gegeven + omrekenen m/cm).',
        { mode: 'word', trap: 'Straal × 2 + omrekenen tussen m en cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'De minutenwijzer van een grote klok is ' + r + ' cm lang en beweegt van 2.00 uur \'s middags tot 2 uur ' + mins + ' minuten. Hoeveel cm heeft de punt van de minutenwijzer afgelegd? (Neem π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Er verstrijken ' + mins + ' minuten, dat is ' + H.frac(mins, 60) + ' ronde; afstand = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Aantal rondes uit de minuten op de wijzerplaat bepalen' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Een ijzerdraad vormt precies een vierkant met zijde ' + side + ' cm. Nadat hij rechtgetrokken is, wordt er een cirkel mee gevormd. Wat is de diameter van deze cirkel in cm? (Neem π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'De totale lengte van de draad blijft gelijk = ' + side + ' × 4 = ' + c + ' cm; diameter van de cirkel = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Omtrek blijft gelijk van vierkant naar cirkel' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Zoals te zien op de figuur, past een cirkel precies in een vierkant met zijde ' + s + ' cm. Bereken de omtrek van deze cirkel. (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'De diameter van de ingeschreven cirkel is gelijk aan de zijde van het vierkant ' + s + ' cm (niet de straal!), omtrek = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Zijde vierkant = diameter ingeschreven cirkel' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Met een touw worden 2 cilindervormige blikjes met elk een diameter van ' + d + ' cm strak samengebonden in één lus (zonder knoop). Hoeveel cm touw is er minimaal nodig? (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'De twee halve cirkels links en rechts vormen samen precies 1 omtrek (' + H.fmt(H.rd(d * pi, 2)) + ' cm), en de twee rechte stukken boven en onder zijn elk 1 diameter lang (2 × ' + d + ' = ' + (2 * d) + ' cm), samen ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Twee ronde blikjes samenbinden = 1 omtrek + 2 diameters' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Een ronde atletiekbaan heeft een binnen- en een buitenbaan die ' + gap + ' m uit elkaar liggen (straal binnenbaan is 20 m). Hoeveel m is de buitenbaan na één ronde langer dan de binnenbaan? (Neem π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'De straal van de buitenbaan is ' + gap + ' m groter dan die van de binnenbaan, dus het verschil in omtrek = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (de straal van 20 m van de binnenbaan doet er niet toe!).',
        { mode: 'word', trap: 'Verschil in omtrek concentrische cirkels = 2π × breedte' });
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
      return H.mkQ(1, 'De diameter van een halve cirkel is ' + d + ' cm. Bereken de [BOOGLENGTE] van deze halve cirkel (zonder de diameter, neem π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Let op, er wordt alleen naar de \'booglengte\' gevraagd: booglengte halve cirkel = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Zoals op de figuur, bereken van deze halve cirkel met diameter ' + d + ' cm de [OMTREK]. (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Omtrek halve cirkel = booglengte halve cirkel + diameter = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Zoals te zien op de figuur, is de straal van de halve cirkel ' + r + ' cm. Bereken de omtrek van deze halve cirkel. (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Omtrek halve cirkel = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (vergeet niet de twee stralen, dus de diameter, erbij op te tellen!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Zoals op de figuur, bereken van deze kwartcirkel met straal ' + r + ' cm de omtrek. (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Omtrek kwartcirkel = 1/4 cirkelomtrek + twee stralen = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Zoals op de figuur bestaat de atletiekbaan uit een rechthoek in het midden en twee halve cirkels links en rechts. De rechte stukken zijn ' + straight + ' m lang, de breedte (diameter van de halve cirkel) is ' + d + ' m. Hoeveel m is de totale lengte van één ronde op de baan? (Neem π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'De twee halve cirkels links en rechts vormen samen 1 hele cirkelomtrek (' + d + ' × 22/7 = ' + c + ' m), plus de twee rechte stukken boven en onder (' + straight + ' × 2 = ' + (2 * straight) + ' m), samen ' + ans + ' m (tel de gestippelde diameters niet mee!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Van een ronde pizza (straal ' + r + ' cm) is 1/4 weggesneden. Wat is de omtrek van de overgebleven 3/4 pizza in cm? (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Omtrek = 3/4 cirkelomtrek + de twee stralen van de snede = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Een cirkelsector met een middelpuntshoek van 60° en een straal van ' + r + ' cm: wat is de booglengte ervan in cm? (Neem π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 van een cirkel; booglengte = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Een cirkelsector met een middelpuntshoek van 120° en een straal van ' + r + ' cm: wat is de [OMTREK] ervan in cm? (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 cirkelomtrek = ' + H.fmt(arc) + ' cm, tel daarbij de twee stralen op ' + (2 * r) + ' cm lang, omtrek = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Een boogdeur bestaat onderaan uit een rechthoek van ' + d + ' cm en hoogte ' + sideH + ' cm breed, met daarbovenop een halve cirkel met diameter ' + d + ' cm. Bereken de buitenomtrek van de hele boogdeur. (Neem π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'De buitenomtrek bestaat uit: de booglengte van de halve cirkel (' + H.fmt(arc) + ') + de twee rechte zijkanten (' + (2 * sideH) + ') + de onderkant (' + d + ')= ' + H.fmt(ans) + ' cm (de binnenste naad niet dubbel tellen).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Een boer zet langs een rechte muur een hek om een halve cirkelvormige moestuin met een diameter van ' + d + ' m aan te leggen (langs de muur is geen hek nodig). Hoeveel m hek is er nodig? (Gebruik π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'De diameter ligt tegen de muur, dus alleen de booglengte van de halve cirkel is nodig: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Twee halve cirkelbogen met elk een diameter van ' + d + ' cm worden aan elkaar gelegd tot een S-vormige lijn. Hoe lang is deze lijn in totaal in cm? (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Twee gelijke halve cirkelbogen vormen samen precies 1 volledige cirkelomtrek: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Een ronde papieren kaart met een diameter van ' + d + ' cm wordt langs de diameter in twee halve cirkels geknipt. Hoeveel cm is de totale omtrek van deze twee halve cirkels groter dan de oorspronkelijke cirkelomtrek?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (de totale omtrek blijft gelijk)', (d / 2) + ' cm'],
        'Door te knippen komen er twee extra snijranden bij, elk zo lang als de diameter. De totale omtrek neemt dus toe met 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Een halfrond houten bord heeft een straal van ' + r + ' cm. Wat is de omtrek ervan in cm? (Gebruik π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Veelgemaakte fout! Bij de omtrek van een halve cirkel moet je de diameter (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (als je maar 1 straal optelt of de diameter vergeet, is het hele antwoord fout).',
        { mode: 'mc', trap: 'Omtrek halve cirkel: vergeet de diameter (2r) niet' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'De omtrek van een halve cirkel is ' + H.fmt(p) + ' cm. Bereken de straal van deze halve cirkel. (Gebruik π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Omtrek halve cirkel = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (deel niet zomaar door π!).',
        { mode: 'word', trap: 'Straal berekenen uit omtrek halve cirkel (÷ (π + 2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Ze rent rond een standaard atletiekbaan met rechte stukken van 90 m en aan beide uiteinden halve cirkels met een diameter van 70 m. Na ' + laps + ' rondjes, hoeveel km heeft ze in totaal gelopen? (Gebruik π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 rondje = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' rondjes = ' + (400 * laps) + ' m = ' + totalKm + ' km (let op: van m naar km is ÷ 1000!).',
        { mode: 'word', trap: 'Meerdere rondjes op een baan + omrekenen van m naar km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Een figuur wordt omsloten door bovenaan 1 grote halve cirkelboog met een diameter van ' + D + ' cm en onderaan 2 kleine halve cirkelbogen met elk een diameter van ' + (D / 2) + ' cm (zonder rechte zijden). Wat is de omtrek van deze figuur in cm? (Gebruik π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Grote halve cirkelboog = ' + (ans / 2) + ' cm; twee kleine halve cirkelbogen vormen samen precies 1 cirkelomtrek met een diameter van ' + (D / 2) + ' cm: ' + (ans / 2) + ' cm; totale omtrek = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Grote halve cirkelboog + twee kleine halve cirkelbogen (geen rechte zijden)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Uit een ronde pizza met een diameter van ' + d + ' cm wordt een cirkelsector met een middelpuntshoek van 90° gesneden. Wat is de omtrek van dit stuk in cm? (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'De opgave geeft de diameter ' + d + ' cm (straal ' + r + ' cm): booglengte = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, plus de twee stralen (samen ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Omtrek van een 90°-cirkelsector berekenen vanuit de diameter' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Welke formule is juist om de buitenomtrek te berekenen van een standaard atletiekbaan die bestaat uit een rechthoek met links en rechts een halve cirkel? (Recht stuk = L, diameter halve cirkel = D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'De twee binnendiameters liggen binnenin de figuur en horen niet bij de buitenomtrek. Je berekent dus alleen: 1 volledige cirkelomtrek (πD) + 2 rechte stukken (2L).',
        { mode: 'mc', trap: 'Binnenlijnen niet meetellen bij de buitenomtrek' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Een papieren waaier in de vorm van een kwart cirkelring heeft een grote straal van 14 cm en een kleine straal van 7 cm. Bereken de omtrek van deze waaier. (Gebruik π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Buitenboog = 2 × 14 × 22/7 ÷ 4 = 22 cm; binnenboog = 2 × 7 × 22/7 ÷ 4 = 11 cm; de twee rechte zijden zijn elk (14 − 7) = 7 cm, dus in totaal 22 + 11 + 7 × 2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Omtrek cirkelringsector = buitenboog + binnenboog + 2 × ringbreedte' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Op de vier zijden van een vierkant met een zijde van ' + s + ' cm worden als diameter naar buiten toe 4 halve cirkels getekend, zodat er een vierbladige bloem ontstaat. Bereken de buitenomtrek van deze bloem. (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'De buitenomtrek bestaat uit 4 halve cirkelbogen (= 2 volledige cirkelomtrekken); de vier zijden van het vierkant liggen binnenin en tellen niet mee! Omtrek = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Buitenomtrek vierbladige bloem = 2 cirkelomtrekken (zonder het binnenvierkant)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Zoals op de figuur te zien is, is de straal van de cirkel ' + r + ' cm. Bereken de oppervlakte van deze cirkel. (Gebruik π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Oppervlakte cirkel = π × straal × straal = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (schrijf geen cm!).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Zoals op de figuur te zien is, is de diameter van de cirkel ' + d + ' cm. Bereken de oppervlakte van deze cirkel. (Gebruik π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Bereken eerst de straal: ' + d + ' ÷ 2 = ' + r + ' cm; oppervlakte = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Een ronde vijver heeft een straal van ' + r + ' m. Wat is de oppervlakte van het wateroppervlak in m²? (Gebruik π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Oppervlakte = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Zoals te zien op de figuur, is de straal van de halve cirkel ' + r + ' cm. Bereken de oppervlakte van deze halve cirkel. (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Oppervlakte halve cirkel = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (bij oppervlakte hoef je geen diameter op te tellen!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Bereken zoals afgebeeld de oppervlakte van deze kwartcirkel met een straal van ' + r + ' cm. (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Oppervlakte kwartcirkel = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Zoals afgebeeld heeft een concentrische cirkelring een grote straal van ' + R + ' cm en een kleine straal van ' + r + ' cm. Bereken de oppervlakte van de gekleurde ring. (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Oppervlakte cirkelring = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (reken niet per ongeluk π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Een cirkel met een straal van ' + r + ' cm wordt in heel veel gelijke kleine sectoren verdeeld en neergelegd als een figuur die lijkt op een rechthoek. Waar komen de lengte en breedte van deze benaderde rechthoek ongeveer mee overeen?',
        'Lengte = helft van de omtrek (πr), breedte = straal (r)',
        ['Lengte = volledige omtrek (2πr), breedte = straal (r)', 'Lengte = diameter (2r), breedte = straal (r)', 'Lengte = helft van de omtrek (πr), breedte = diameter (2r)'],
        'Na het vormen van de rechthoek bestaan de boven- en onderkant elk uit de halve cirkelboog, dus lengte = πr en breedte = r. Hieruit volgt: oppervlakte cirkel = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'De omtrek van een rond bloemperk is ' + H.fmt(c) + ' m. Wat is de oppervlakte ervan in m²? (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Stappen: (1) Straal = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) Oppervlakte = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Zoals afgebeeld is de zijde van het vierkant ' + s + ' cm, met daarin de grootst mogelijke cirkel. Bereken de oppervlakte van het grijs gekleurde deel. (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Gekleurde oppervlakte = oppervlakte vierkant − oppervlakte cirkel = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Bereken de oppervlakte van een cirkelsector met een straal van ' + r + ' cm en een middelpuntshoek van ' + deg + ' °. (Gebruik π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Oppervlakte cirkelsector = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Zoals afgebeeld bestaat een sportveld uit een rechthoek in het midden met een lengte van ' + L + ' meter lang en ' + d + ' m en links en rechts twee halve cirkels. Bereken de oppervlakte van het hele sportveld. (Gebruik π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'De twee halve cirkels vormen samen 1 cirkel met straal 7 m (154 m²) + de middelste rechthoek (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Een schaap zit met een touw van ' + rope + ' m vast aan een paaltje midden op een vlak grasveld. Hoeveel oppervlakte gras kan het schaap maximaal eten? (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Touwlengte ' + rope + ' m is de straal van de cirkel: oppervlakte = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Als de diameter van een cirkel ' + k + ' keer zo groot wordt, hoeveel keer zo groot wordt dan de oppervlakte?',
        (k * k) + ' keer', [k + ' keer', (k * 2) + ' keer', (k * k * k) + ' keer'],
        'De oppervlakte is evenredig met het kwadraat van de straal (diameter)! Als die ' + k + ' keer zo groot wordt, wordt de oppervlakte ' + k + ' × ' + k + ' = ' + (k * k) + ' keer zo groot (verwar dit niet met de omtrek en kies niet per ongeluk ' + k + ' keer).',
        { mode: 'mc', trap: 'Oppervlakte schaalt met het kwadraat van de straal (k² keer)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Rondom een ronde vijver met een straal van ' + r + ' m wordt een rond pad aangelegd met een breedte van ' + road + ' m. Wat is de oppervlakte van dit pad in m²? (Gebruik π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Bereken eerst de buitenstraal R = ' + r + ' + ' + road + ' = ' + R + ' m; oppervlakte van het pad = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Buitenstraal cirkelring = binnenstraal + padbreedte' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Bij het berekenen van de oppervlakte van een cirkel met een straal van ' + r + ' cm rekende ' + H.pick(H.NAMES) + ' per ongeluk \'3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '\' uit. Hoeveel cm² is het juiste antwoord groter dan haar uitkomst? (Gebruik π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Juiste cirkeloppervlakte = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², wat de foutief berekende omtrek overtreft met ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Onderscheid maken tussen r² (oppervlakte) en 2r (omtrek)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Nadat een cirkel in gelijke delen is verdeeld en tot een benaderde rechthoek is neergelegd, blijkt de omtrek van deze rechthoek ' + (2 * r) + ' cm groter te zijn dan de oorspronkelijke cirkelomtrek. Wat was de oppervlakte van de oorspronkelijke cirkel in cm²? (Gebruik π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'De twee extra breedten van de rechthoek zijn precies gelijk aan \'2 stralen\'! Dus r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, en cirkeloppervlakte = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Extra omtrek bij rechthoek = 2r gebruiken om oppervlakte te vinden' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'In een cirkel met een diameter van ' + d + ' cm wordt het grootst mogelijke vierkant getekend (de diagonaal is gelijk aan de diameter). Wat is de oppervlakte van het overgebleven deel in de cirkel buiten het vierkant in cm²? (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Oppervlakte cirkel = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; het ingeschreven vierkant kan worden verdeeld in twee driehoeken met basis ' + d + ' en hoogte ' + r + ' , dus oppervlakte = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; overgebleven = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Oppervlakte grootste vierkant in een cirkel = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Met drie precies even lange ijzerdraden worden een cirkel, een vierkant en een rechthoek gemaakt. Welke figuur heeft de grootste oppervlakte?',
        'Cirkel', ['vierkant', 'rechthoek', 'Alle drie de figuren hebben dezelfde oppervlakte'],
        'Bij gelijke omtrek geldt: hoe meer zijden een regelmatige veelhoek heeft, hoe groter de oppervlakte. De cirkel heeft de grootste oppervlakte (cirkel > vierkant > rechthoek).',
        { mode: 'mc', trap: 'Oppervlaktes vergelijken bij gelijke omtrek (cirkel is het grootst)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'In een vierkant met een zijde van ' + r + ' cm worden vanuit twee tegenoverliggende hoekpunten als middelpunt twee kwartcirkels getekend met een straal van ' + r + ' cm. De twee kwartcirkels overlappen en vormen een gekleurd bladvormig gebied. Bereken de oppervlakte van dit bladvormige gebied. (Gebruik π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Klassieke overlapopgave! Overlappend blad = 2 × oppervlakte kwartcirkel − oppervlakte vierkant = oppervlakte halve cirkel − oppervlakte vierkant = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Oppervlakte overlappend blad (halve cirkel − vierkant)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'De oppervlakte van een vierkant is ' + sq + ' cm². Als je de zijde van dit vierkant als straal gebruikt om een cirkel te tekenen, wat is dan de oppervlakte van deze cirkel in cm²? (Gebruik π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Slimme substitutie: oppervlakte vierkant = zijde × zijde = r² = ' + sq + ' cm²! Je hoeft r niet te berekenen, maar vult het direct in: oppervlakte cirkel = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Direct invullen van r² voor de oppervlakte van de cirkel' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Een bus rijdt op de snelweg ' + d + ' km en doet daar ' + t + ' uur over. Wat is de gemiddelde snelheid van de bus in km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Snelheid = afstand ÷ tijd = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' Met een snelheid van ' + v + ' m/s hardlopen op een atletiekbaan gedurende ' + t + ' seconden: hoeveel meter is er in totaal gelopen?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Afstand = snelheid × tijd = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Een veerboot vaart met ' + v + ' km/h vaart en een afstand van ' + H.fmt(d) + ' km aflegt, hoeveel uur duurt dat?',
        H.fmt(t) + ' uur', [H.fmt(t + 1) + ' uur', H.fmt(d * v) + ' uur', H.fmt(H.rd(t / 2, 2)) + ' uur'],
        'Tijd = afstand ÷ snelheid = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' uur.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Hiernaast zie je de reisgrafiek van ' + H.pick(H.NAMES) + ' die aan het fietsen is. Hoeveel minuten heeft hij onderweg gerust (stilgestaan)?',
        restMin + ' minuten', [Math.round(t1 * 60) + ' minuten', Math.round(t3 * 60) + ' minuten', '0 minuten'],
        'Een horizontaal lijnstuk in de grafiek betekent dat de afstand gelijk blijft (rust/stilstaan): van ' + t1 + ' uur tot ' + t2 + ' uur, in totaal ' + H.fmt(t2 - t1) + ' uur = ' + restMin + ' minuten.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'uur', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Bekijk de grafiek hieronder. Wat is de gemiddelde snelheid in de eerste ' + t1 + ' uur (in km/h)?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'In de eerste ' + t1 + ' uur is de afstand ' + d1 + ' km, dus snelheid = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'uur', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Reken de snelheid ' + ms + ' m/s om naar km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 uur = 3600 seconden, 1 km = 1000 m: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Een metrotrein rijdt met een snelheid van ' + kmh + ' km/h. Hoeveel meter rijdt hij per seconde (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Een auto rijdt met een snelheid van ' + v + ' km/h gedurende ' + mins + ' minuten. Hoeveel km legt de auto in totaal af?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Vul eerst ' + mins + ' minuten omrekenen naar uren: ' + mins + '/60 = ' + H.frac(mins, 60) + ' uur; afstand = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Auto A en auto B vertrekken tegelijk vanuit twee steden die ' + d + ' km uit elkaar liggen en rijden naar elkaar toe. Auto A rijdt ' + v1 + ' km/h en auto B rijdt ' + v2 + ' km/h. Na hoeveel uur ontmoeten ze elkaar?',
        t + ' uur', [(t + 1) + ' uur', H.fmt(H.rd(d / v1, 1)) + ' uur', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' uur'],
        'Tijd tot ontmoeting = totale afstand ÷ som van de snelheden = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' uur.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Een vrachtwagen en een auto vertrekken tegelijk vanaf hetzelfde station in dezelfde richting. De auto rijdt ' + v1 + ' km/h en de vrachtwagen rijdt ' + v2 + ' km/h，' + t + ' uur later: hoeveel km liggen de twee voertuigen dan uit elkaar?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Afstand in dezelfde richting = (verschil in snelheid) × tijd = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Vier leerlingen doen mee aan de finale van de 100 m sprint. Hieronder staan hun tijden. Welke leerling was het snelst?',
        'Daan: 14.8 seconden',
        ['Sem: 15.4 seconden', 'Lucas: 16.1 seconden', 'Bram: 15.05 seconden'],
        'Bij gelijke afstand geldt: hoe korter de tijd, hoe hoger de snelheid! 14.8 seconden is het kortst, dus Daan was het snelst.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Een touringcar vertrekt om 09:15 uur vanaf school en komt om 10:45 uur aan op de bestemming. De totale afstand is ' + d + ' km. Wat is de gemiddelde snelheid in km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Reistijd = 10:45 − 09:15 = 1 uur en 30 minuten = 1.5 uur (maak er geen 1.3 uur van!); snelheid = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Een auto rijdt van plaats A naar plaats B, dat ' + pack.d + ' km verderop ligt. Op de heenweg is de snelheid ' + pack.v1 + ' km/h en op de terugweg via dezelfde route is de snelheid ' + pack.v2 + ' km/h. Wat is de gemiddelde snelheid over de hele heen- en terugreis (in km/h)?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Klassieke toetsvalkuil! Gemiddelde snelheid = totale afstand ÷ totale tijd. Je mag niet zomaar (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Totale afstand = ' + (pack.d * 2) + ' km, totale tijd = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' uur, gemiddelde snelheid = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Gemiddelde snelheid heen en terug = totale afstand ÷ totale tijd' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Je loopt van huis ' + d + ' m naar ' + H.pick(H.PLACES) + ' om een boek te halen en loopt direct via dezelfde weg terug naar huis. Heen en terug duurt in totaal ' + tMin + ' minuten. Hoeveel meter loop je gemiddeld per minuut?',
        ans + ' m/min', [(ans / 2) + ' m/min', (d * 2) + ' m/min', (ans + 20) + ' m/min'],
        'Verborgen gegeven: \'heen en terug\' = 2 keer de afstand! Totale afstand = ' + d + ' × 2 = ' + (d * 2) + ' m; snelheid = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/min.',
        { mode: 'fill', trap: 'Verborgen gegeven: enkele afstand × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Bekijk de grafiek hieronder (inclusief 1 uur rust onderweg). Wat is de gemiddelde snelheid over de hele reis (van vertrek tot aankomst) in km/h?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Bij de gemiddelde snelheid telt de rusttijd ook mee in de totale tijd! Totale afstand 24 km ÷ totale tijd 3 uur = 8 km/h (als je de rusttijd aftrekt, krijg je foutief 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'uur', 'km'), trap: 'Rusttijd meetellen bij gemiddelde snelheid over de hele reis' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Een auto rijdt met een snelheid van ' + v + ' km/h gedurende 1 uur en 15 minuten. Hoeveel km heeft de auto afgelegd?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Valkuil bij tijd (60 minuten in een uur)! 1 uur en 15 minuten = 1 + 15/60 = 1.25 uur (zeker geen 1.15 uur!); afstand = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 uur 15 min = 1.25 uur (geen 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Een jachtluipaard rent met 25 m/s en een speedboot vaart met 72 km/h. Welke gaat sneller en hoeveel km/h is het verschil?',
        'Het jachtluipaard is sneller, 18 km/h sneller',
        ['De speedboot is sneller, 47 km/h sneller', 'Beide zijn even snel', 'Het jachtluipaard is sneller, 10 km/h sneller'],
        'Reken eerst om naar km/h: jachtluipaard = 25 × 3.6 = 90 km/h, speedboot = 72 km/h. Het jachtluipaard is dus 90 − 72 = 18 km/h sneller.',
        { mode: 'mc', trap: 'Snelheden in km/h en m/s vergelijken' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Een vrachtwagen vertrekt met 40 km/h. Na ' + H.fmt(leadH) + ' uur vertrekt een auto vanaf hetzelfde punt over dezelfde weg met 60 km/h om hem in te halen. Hoeveel uur heeft de auto nodig om de vrachtwagen in te halen?',
        H.fmt(catchT) + ' uur', [H.fmt(H.rd(gap / vFast, 1)) + ' uur', H.fmt(catchT + leadH) + ' uur', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' uur'],
        'De vrachtwagen heeft eerst een voorsprong van 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; per uur loopt de auto (60 − 40) = 20 km in; inhaaltijd = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' uur.',
        { mode: 'word', trap: 'Inhaalprobleem = voorsprong ÷ verschil in snelheid' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Een trein met een lengte van ' + train + ' m rijdt met een snelheid van ' + v + ' m/s volledig over een brug van ' + bridge + ' m lang (vanaf het moment dat de voorkant de brug oprijdt tot de achterkant de brug verlaat). Hoeveel seconden duurt dit?',
        t + ' seconden', [(bridge / v) + ' seconden', ((bridge - train) / v) + ' seconden', (t + 5) + ' seconden'],
        'Klassiek trein-over-brug-vraagstuk: voor volledig oversteken geldt \'bruglengte + treinlengte\' = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; tijd = ÷ ' + v + ' = ' + t + ' seconden.',
        { mode: 'word', trap: 'Afstand bij trein over brug = bruglengte + treinlengte' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Stad A en stad B liggen 300 km uit elkaar. Twee auto\'s vertrekken tegelijk vanuit beide steden naar elkaar toe en ontmoeten elkaar na 2.5 uur. De gemiddelde snelheid van auto A is ' + v1 + ' km/h. Wat is de gemiddelde snelheid van auto B in km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Som van beide snelheden = 300 ÷ 2.5 = 120 km/h; snelheid van auto B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Ontmoetingsvraagstuk: ontbrekende snelheid terugrekenen' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Welke van de volgende hoeken is een inspringende hoek?',
        ref + '°', ['90°', '135°', '180°'],
        'Een inspringende hoek is groter dan 180° en kleiner dan 360°; 180° is een gestrekte hoek, 135° is een stompe hoek en 90° is een rechte hoek.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'In de figuur is de kleinste hoek tussen de twee halve lijnen ' + deg + ' °. Bereken de grootte van de inspringende hoek a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Volle hoek = 360°, inspringende hoek a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'In de figuur liggen twee aangrenzende hoeken op een rechte lijn: ze zijn ' + deg + ' ° en a. Bereken de grootte van hoek a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'De som van aangrenzende hoeken op een rechte lijn is een gestrekte hoek (180°): a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'In de figuur komen drie halve lijnen samen in één punt. Twee van de hoeken zijn ' + d1 + ' ° en ' + d2 + ' °. Bereken de grootte van hoek a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'De som van alle hoeken rondom één punt = 360° (volle hoek): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Een rechte hoek wordt door een halve lijn verdeeld in twee hoeken. Eén daarvan is ' + d + ' °. Hoeveel graden is de andere hoek?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Rechte hoek = 90°, de andere hoek = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, '\'s middags ' + hr + ' uur precies: hoeveel graden is de kleinste hoek tussen de kleine en grote wijzer van de klok?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Elk groot uurvak op de klok = 360° ÷ 12 = 30°, ' + hr + ' uur precies heeft ' + Math.min(hr, 12 - hr) + ' vakjes = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Zet de volgende hoeken van klein naar groot (alleen punten als alles goed is): gestrekte hoek, inspringende hoek, stompe hoek, rechte hoek',
        'rechte hoek < stompe hoek < gestrekte hoek < inspringende hoek',
        ['rechte hoek < gestrekte hoek < stompe hoek < inspringende hoek', 'stompe hoek < rechte hoek < gestrekte hoek < inspringende hoek', 'rechte hoek < stompe hoek < inspringende hoek < gestrekte hoek'],
        'rechte hoek = 90° < stompe hoek (90°–180°) < gestrekte hoek = 180° < inspringende hoek (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Twee hoeken van een driehoek zijn ' + a + ' ° en ' + b + ' °. Hoeveel graden is de derde hoek?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'De hoekensom van een driehoek = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'De tophoek van een gelijkbenige driehoek is ' + top + ' °. Hoeveel graden is elk van de basishoeken?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'De twee basishoeken zijn gelijk: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Drie hoeken van een vierhoek zijn ' + a + '°, ' + b + ' ° en ' + c + ' °. Hoeveel graden is de vierde hoek?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'De hoekensom van een vierhoek = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'gestrekte hoek (180°)' : (k === 3 ? '270° (inspringende hoek)' : 'volle hoek (360°)');
      return H.mkQ(1, k + ' rechte hoeken samen zijn hoeveel graden?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Elke rechte hoek is 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'noorden', deg: 135, dir: 'met de klok mee', ans: 'zuidoosten', w: ['noordoosten', 'zuidwesten', 'oosten'] },
        { from: 'oosten', deg: 225, dir: 'met de klok mee', ans: 'noordwesten', w: ['zuidwesten', 'noordoosten', 'westen'] },
        { from: 'zuiden', deg: 135, dir: 'tegen de klok in', ans: 'noordoosten', w: ['noordwesten', 'zuidoosten', 'oosten'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Je kijkt eerst naar het ' + pack.from + '，' + pack.dir + ' en draait ' + pack.deg + '°(' + (pack.deg / 45) + ' achtste van een volle draai). Welke richting kijk je nu op?',
        pack.ans, pack.w, 'Elke draai van 45° is 1 stap op de acht windrichtingen; een draai van ' + pack.deg + ' ° is dus ' + (pack.deg / 45) + ' stappen naar het ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Bij het meten van een stompe hoek (duidelijk groter dan een rechte hoek) met een gradenboog is per ongeluk de verkeerde schaal afgelezen als \'' + wrong + ' °\'. Hoeveel graden is deze hoek in werkelijkheid?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'De binnen- en buitenschaal van een gradenboog vullen elkaar aan tot 180°! Omdat het een stompe hoek is, is de juiste meting = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Verkeerde schaal op de gradenboog aflezen' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Eén been van een hoek ligt op ' + s + ' ° van de binnenschaal van de gradenboog, en het andere been wijst naar ' + e + ' ° op de binnenschaal. Hoeveel graden is deze hoek?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Als een been niet op 0° ligt, mag je niet zomaar ' + e + ' ° aflezen! Grootte van de hoek = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Niet bij 0° beginnen op gradenboog: waarden aftrekken' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, '\'s ochtends ' + hr + ' uur precies: hoeveel graden is de inspringende hoek tussen de kleine en grote wijzer?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Let goed op: er wordt gevraagd om de inspringende hoek (>180°)! De kleinste hoek = ' + hr + ' × 30° = ' + small + ' °, dus de inspringende hoek = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Inspringende hoek berekenen op een klok in plaats van de kleinere hoek' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Als je een inspringende hoek meet met een gewone gradenboog en je meet eerst de kleinere binnenhoek als ' + small + ' °, hoeveel graden is die inspringende hoek dan?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Juiste manier voor een inspringende hoek: 360° − kleinere hoek = 360° − ' + small + '° = ' + (360 - small) + ' ° (tel er nooit per ongeluk 180° bij op!).',
        { mode: 'fill', trap: 'Inspringende hoek = 360° − kleinere hoek (niet 180° + kleinere hoek)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3 uur 30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Om 3:30 wijst de grote wijzer naar de 6 (180°) en de kleine wijzer precies tussen de 3 en de 4 (105°). De hoek is 180° − 105° = 75° (zeker geen 90°!).' },
        { t: '2 uur 30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Om 2:30 wijst de grote wijzer naar de 6 (180°) en de kleine wijzer precies tussen de 2 en de 3 (75°). De hoek is 180° − 75° = 105°' },
        { t: '1 uur 30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Om 1:30 wijst de grote wijzer naar de 6 (180°) en de kleine wijzer precies tussen de 1 en de 2 (45°). De hoek is 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Als de klok \'' + pack.t + '\' aanwijst, hoeveel graden is dan de kleinere hoek tussen de grote en de kleine wijzer?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Op een half uur verschuift de kleine wijzer 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Op een rechte lijn liggen drie aanliggende hoeken: a, 2a en ' + extra + ' °. Bereken hoe groot hoek \'2a\' is:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° geeft a = ' + a + ' °; let op, de vraag is 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Gestrekte hoek met vergelijking + vraag naar 2a i.p.v. a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Twee rechte lijnen snijden elkaar in één punt en vormen vier hoeken. Eén scherpe hoek is ' + a + ' °. Hoeveel graden zijn de aanliggende stompe hoek en de overstaande hoek?',
        'Aanliggende stompe hoek ' + (180 - a) + ' °, overstaande hoek ' + a + '°',
        ['Aanliggende stompe hoek ' + a + ' °, overstaande hoek ' + (180 - a) + '°', 'Aanliggende stompe hoek ' + (90 + a) + ' °, overstaande hoek ' + a + '°', 'Beide zijn ' + (180 - a) + '°'],
        'Twee snijdende lijnen: overstaande hoeken zijn gelijk (' + a + ' °), en twee aanliggende hoeken op één rechte lijn vormen samen 180° (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Overstaande hoeken en nevenhoeken samen' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Een rechthoekige strook papier wordt langs een vouwlijn omhooggevouwen. De vouwlijn maakt met de onderrand een hoek van ' + fold + ' °. Omdat de twee hoeken bij de vouw precies gelijk zijn, hoeveel graden is het overblijvende, onbedekte deel van de gestrekte hoek?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Door het vouwen ontstaan op de onderrand twee gelijke hoeken van ' + fold + ' °. De overblijvende hoek = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Verborgen gelijke hoeken bij papiervouwen (2 keer de hoek aftrekken)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Welke omschrijving van \'vlakvulling\' (tessellatie) klopt het best?',
        'Een vlak volledig bedekken met figuren zonder gaten en zonder overlapping',
        ['Er mogen kleine gaten tussen de figuren zitten, als ze maar netjes liggen', 'Alle figuren moeten vierkanten zijn', 'De figuren mogen elkaar gedeeltelijk overlappen'],
        'De twee basisregels van vlakvulling: geen gaten en geen overlapping.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['regelmatige vijfhoek', 'Regelmatige zevenhoek', 'regelmatige achthoek', 'Regelmatige tienhoek']);
      return H.mkQ(1, 'Welke regelmatige veelhoek kan het vlak NIET alleen vullen?',
        bad, ['Gelijkzijdige driehoek', 'vierkant', 'regelmatige zeshoek'],
        'Alleen regelmatige veelhoeken waarvan de binnenhoek een deler van 360° is (gelijkzijdige driehoek 60°, vierkant 90°, regelmatige zeshoek 120°) kunnen alleen het vlak vullen!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Als je met gelijke veelhoeken een vlakvulling maakt, hoeveel graden moeten alle binnenhoeken die in één hoekpunt samenkomen samen precies zijn?',
        '360°', ['180°', '270°', '90°'],
        'Om zonder gaten of overlapping rond een hoekpunt precies rond te komen, moet de som van de binnenhoeken gelijk zijn aan een volle hoek van 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Elke binnenhoek van een gelijkzijdige driehoek is 60°. Hoeveel gelijkzijdige driehoeken komen er bij een vlakvulling in één hoekpunt samen?',
        '6 getallen', ['3 keer', '4 getallen', '5 getallen'],
        '360° ÷ 60° = 6 stuks.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Een bijenraat is een vlakvulling van regelmatige zeshoeken. Elke binnenhoek van een regelmatige zeshoek is 120°. Hoeveel regelmatige zeshoeken komen bij één hoekpunt samen?',
        '3 keer', ['4 getallen', '6 getallen', '5 getallen'],
        '360° ÷ 120° = 3 stuks (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Welke uitspraak over vlakvulling met driehoeken is juist?',
        'Elke willekeurige driehoek (ook een ongelijkzijdige driehoek) kan alleen het vlak vullen',
        ['Alleen gelijkzijdige driehoeken kunnen alleen het vlak vullen', 'Alleen rechthoekige en gelijkzijdige driehoeken kunnen een vlakvulling maken', 'Stomphoekige driehoeken kunnen niet alleen het vlak vullen'],
        'Twee gelijke driehoeken vormen omgekeerd tegen elkaar een parallellogram, en een parallellogram kan altijd het vlak vullen. Daarom kan elke driehoek een vlakvulling maken (hoekensom 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Welke van de volgende vier figuren kan NIET alleen een vlakvulling maken?',
        'Cirkel', ['Onregelmatige convexe vierhoek', 'Trapezium', 'Parallellogram'],
        'Elke vierhoek (hoekensom 360°) kan met zijn vier hoeken rond één punt aansluiten; een cirkel heeft een gebogen rand, waardoor er altijd gaten overblijven en hij geen vlakvulling kan maken.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Elke binnenhoek van een regelmatige vijfhoek is 108°. Als je 3 regelmatige vijfhoeken tegen elkaar legt in één hoekpunt, hoeveel graden blijft de opening dan?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, het verschil met 360° is 360° − 324° = 36° (een 4e zou over de 360° heen gaan en overlappen). Daarom kan hij niet alleen het vlak vullen!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Bij een gecombineerde vlakvulling komen in één hoekpunt 2 vierkanten (elke hoek 90°) en een aantal gelijkzijdige driehoeken (elke hoek 60°) samen. Hoeveel gelijkzijdige driehoeken zijn er nodig?',
        '3 keer', ['2 munten', '4 getallen', '1 munt'],
        '2 × 90° = 180°, er blijft 360° − 180° = 180° over, en 180° ÷ 60° = 3 gelijkzijdige driehoeken.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Elke binnenhoek van een regelmatige achthoek is 135°. Op een tegelvloer komen in elk hoekpunt 2 regelmatige achthoeken en 1 andere regelmatige veelhoek samen. Welke vorm heeft die regelmatige veelhoek?',
        'Vierkant (binnenhoek 90°)', ['Gelijkzijdige driehoek (binnenhoek 60°)', 'Regelmatige vijfhoek (binnenhoek 108°)', 'Regelmatige zeshoek (binnenhoek 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, en 90° hoort bij een vierkant!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'In een hoekpunt van een gecombineerde vlakvulling liggen al 2 regelmatige zeshoeken (elk 120°). Hoeveel gelijkzijdige driehoeken (elk 60°) moeten er nog bij om 360° vol te maken?',
        '2 munten', ['1 munt', '3 keer', '4 getallen'],
        '360° − 2 × 120° = 120°, en 120° ÷ 60° = 2 gelijkzijdige driehoeken.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Je knipt aan de linkerkant van een vierkant een gebogen stukje weg en verschuift dat precies naar de rechterkant om een nieuwe figuur te maken. Kan deze nieuwe figuur alleen het vlak vullen?',
        'Ja, want de uitstulping en inkeping links en rechts passen precies zonder gaten in elkaar',
        ['Nee, want het is geen regelmatige veelhoek meer', 'Nee, want gebogen lijnen kunnen nooit een vlakvulling maken', 'Alleen in combinatie met driehoeken'],
        'Bij een verschoven uitsnede blijven de oppervlakte en de pasvorm behouden; de linker- en rechterkant vullen elkaar precies aan en kunnen alleen het vlak vullen (het principe van Escher).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'De meester deelt vier soorten tegels uit: A (ruit), B (rechthoekig trapezium), C (ongelijkzijdige driehoek), D (regelmatige vijfhoek). Hoeveel van deze soorten kunnen alleen het vlak vullen?',
        '3 soorten (A, B, C)', ['1 soort (alleen A)', '2 soorten (A, B)', '4 soorten (allemaal)'],
        'Elke driehoek en elke vierhoek (zoals een ruit en trapezium) kan alleen het vlak vullen! Alleen de regelmatige vijfhoek (108° is geen deler van 360°) kan dat niet, dus in totaal 3 soorten.',
        { mode: 'mc', trap: 'Elke driehoek en vierhoek kan een vlakvulling maken' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Elke binnenhoek van een regelmatige twaalfhoek is 150°. Als je 2 regelmatige twaalfhoeken in één hoekpunt samenlegt en er 1 regelmatige veelhoek bij legt zodat het precies past, welke regelmatige veelhoek is dat?',
        'Gelijkzijdige driehoek (60°)', ['Vierkant (90°)', 'Regelmatige zeshoek (120°)', 'Kan niet'],
        '360° − 2 × 150° = 60°, precies genoeg voor 1 gelijkzijdige driehoek!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° gecombineerde vlakvulling' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Welke uitspraak over vlakvulling is ONJUIST?',
        'Alleen regelmatige veelhoeken met gelijke zijden kunnen alleen het vlak vullen',
        ['Regelmatige zeshoeken en gelijkzijdige driehoeken kunnen samen een vlakvulling maken', 'Rechthoekige driehoeken die ontstaan door een rechthoek langs de diagonaal door te knippen kunnen het vlak vullen', 'Cirkels kunnen geen vlakvulling zonder gaten maken'],
        'Let op: zoek de ONJUISTE uitspraak! Rechthoeken, parallellogrammen, trapezia en driehoeken zijn geen regelmatige veelhoeken, maar kunnen allemaal alleen het vlak vullen!',
        { mode: 'mc', trap: 'Ontkennende vraag: \'welke is onjuist\'' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'De gang heeft lengte ' + (L / 100) + ' meter lang en ' + (W / 100) + ' m; met vierkante tegels met zijde ' + s + ' cm wordt de hele vloer gelegd. Hoeveel tegels zijn er nodig?',
        cnt + ' koekjes', [((L * W) / s) + ' koekjes', (cnt / 10) + ' koekjes', (cnt * 10) + ' koekjes'],
        'Zet eerst m om in cm: lengte ' + L + ' cm ÷ 30 = ' + (L / s) + ' tegels, breedte ' + W + ' cm ÷ 30 = ' + (W / s) + ' stuks, in totaal ' + cnt + ' tegels (let op het verschil tussen m en cm!).',
        { mode: 'word', trap: 'Vlakvulling met tegels + omrekenen van m naar cm' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Bij een tegelpatroon komen in elk hoekpunt 1 regelmatige zeshoek (120°), 2 vierkanten (elk 90°) en 1 onbekende regelmatige veelhoek naadloos samen. Hoeveel graden is elke binnenhoek van die onbekende regelmatige veelhoek?',
        '60° (gelijkzijdige driehoek)', ['90° (vierkant)', '120° (regelmatige zeshoek)', '45°'],
        '360° − 120° − 90° × 2 = 60°, dus een gelijkzijdige driehoek!',
        { mode: 'fill', trap: 'Gecombineerde vlakvulling van drie figuren: binnenhoek terugrekenen' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'De binnenhoeken van een parallellogram zijn ' + a + ' ° en ' + b + ' °. Bij een vlakvulling bestaat elk hoekpunt uit 2 hoeken van ' + a + ' ° en hoeveel hoeken van ' + b + ' °?',
        '2 munten', ['1 munt', '3 keer', '4 getallen'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, dus er zijn 2 hoeken van ' + b + ' ° nodig.',
        { mode: 'fill', trap: 'Aanliggende hoeken van een parallellogram zijn samen 180°, zo maak je 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Welke combinatie van regelmatige veelhoeken vormt in één hoekpunt NIET precies 360° voor een vlakvulling?',
        '2 regelmatige vijfhoeken (108°) + 1 regelmatige achthoek (135°)',
        ['1 regelmatige zeshoek (120°) + 4 gelijkzijdige driehoeken (60°)', '2 regelmatige achthoeken (135°) + 1 vierkant (90°)', '2 regelmatige twaalfhoeken (150°) + 1 gelijkzijdige driehoek (60°)'],
        'Controleer per optie de hoekensom: 2 × 108° + 135° = 351° ≠ 360° (er blijft 9° open), de andere drie komen precies op 360° uit!',
        { mode: 'mc', trap: 'Hoekensom van combinaties regelmatige veelhoeken controleren op 360°' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Een prikbord van 120 cm lang en 90 cm breed wordt naadloos bedekt met gelijke rechthoekige driehoeken van papier met rechthoekszijden van 30 cm en 15 cm. Hoeveel driehoekige blaadjes zijn er in totaal nodig?',
        cnt + ' stickers', [(cnt / 2) + ' stickers', (cnt * 2) + ' stickers', '24 stuks'],
        '2 rechthoekige driehoeken vormen samen 1 rechthoek van 30 cm × 15 cm (450 cm²); totale oppervlakte 10800 ÷ 225 = ' + cnt + ' stuks.',
        { mode: 'word', trap: 'Rechthoekige driehoeken per twee tot een rechthoek samenvoegen om te tellen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Je snijdt een cilinder dwars door, EVENWIJDIG aan het grondvlak. Welke vorm heeft de doorsnede?',
        'Een cirkel die even groot is als het grondvlak', ['rechthoek', 'Ovaal (ellips)', 'Driehoek'],
        'Als je een cilinder evenwijdig aan het grondvlak doorsnijdt, heeft de doorsnede altijd precies dezelfde vorm en grootte als het grondvlak (een cirkel).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Je snijdt een cilinder recht naar beneden door, LOODRECHT op het grondvlak. Welke vorm heeft de doorsnede?',
        'Een rechthoek (of vierkant)', ['Cirkel', 'Driehoek', 'Trapezium'],
        'Bij een rechte snede loodrecht op het grondvlak van een cilinder is de doorsnede een rechthoek (of een vierkant als de hoogte en de snedebreedte gelijk zijn).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['driehoekig prisma', 'Driehoek'], ['vijfhoekig prisma', 'Vijfhoek'], ['zeshoekig prisma', 'Zeshoek']]);
      return H.mkQ(1, 'Je snijdt een ' + p[0] + ' evenwijdig aan het grondvlak door. Wat zijn de vorm en grootte van de doorsnede?',
        'Even groot als het grondvlak: een ' + p[1], ['Kleiner dan het grondvlak: een ' + p[1], 'rechthoek', 'Cirkel'],
        'Een prisma is overal even dik; een snede evenwijdig aan het grondvlak geeft altijd een doorsnede gelijk aan het grondvlak: een ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Een kegel', 'Cirkel'], ['vierhoekige piramide', 'Vierhoek'], ['driehoekige piramide', 'Driehoek']]);
      return H.mkQ(1, 'Je snijdt een ' + p[0] + ' wordt evenwijdig aan het grondvlak doorgesneden. Welke vorm heeft de doorsnede en hoe groot is die vergeleken met het grondvlak?',
        'Dezelfde vorm als het grondvlak: een ' + p[1] + ', maar met een kleinere oppervlakte dan het grondvlak',
        ['Precies even groot als het grondvlak: een ' + p[1], 'Groter dan het grondvlak: een ' + p[1], 'rechthoek'],
        'Een kegel of piramide loopt naar boven spits toe; een snede evenwijdig aan het grondvlak heeft dezelfde vorm, maar wordt kleiner naarmate je dichter bij de top komt!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Vanuit welke hoek je een dichte bol ook recht doorsnijdt, welke vorm heeft de doorsnede altijd?',
        'Cirkel', ['Ovaal (ellips)', 'Halve cirkel', 'Driehoek'],
        'Elke rechte doorsnede van een bol is een cirkel; de doorsnede door het middelpunt heeft de grootste oppervlakte.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Hiernaast zie je de uitslag van een cilinder. Waaraan is de \'lengte\' van de uitgevouwen rechthoekige mantel gelijk?',
        'De omtrek van het grondvlak', ['Diameter van het grondvlak', 'Straal van het grondvlak', 'Hoogte van de cilinder'],
        'Wanneer je de rechthoekige mantel oprolt, sluit de lengte van de rechthoek precies één keer rond het cirkelvormige grondvlak aan en is dus gelijk aan de omtrek van het grondvlak (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Zoals afgebeeld heeft een cilinder een grondvlak met diameter ' + d + ' cm en een hoogte van ' + h + ' cm. Als je de mantel langs de hoogte openknipt en platlegt, hoe lang is deze rechthoek dan in cm? (Neem π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Lengte van de rechthoekige mantel = omtrek van het grondvlak = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Een cilindrisch frisdrankblikje heeft een grondvlak met diameter ' + d + ' cm en hoogte ' + h + ' cm. De zijkant is rondom beplakt met een etiket (zonder overlapping). Wat is de oppervlakte van het etiket in cm²? (Neem π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Oppervlakte van de mantel = omtrek van het grondvlak × hoogte = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Als je een rechte kegel vanaf de top loodrecht omlaag doorsnijdt tot het middelpunt van het grondvlak, welke figuur is de doorsnede dan?',
        'Gelijkbenige driehoek', ['Cirkel', 'rechthoek', 'Trapezium'],
        'Bij een loodrechte doorsnede door de top van een kegel zijn de twee schuine zijden even lang en is de basis de diameter, dus krijg je altijd een gelijkbenige driehoek.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'De diameter van het grondvlak van een cilinder is ' + d + ' cm. De uitgevouwen mantel vormt precies een vierkant. Hoe hoog is deze cilinder in cm? (Neem π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Als de uitgevouwen mantel een vierkant is, geldt: hoogte = omtrek van het grondvlak = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Uit welke twee vlakke figuren bestaat de uitslag van een opengeknipte en platgelegde kegel?',
        '1 cirkelsector en 1 cirkel', ['1 driehoek en 1 cirkel', '1 rechthoek en 2 cirkels', '2 cirkelsectoren'],
        'De gebogen mantel van een kegel vouwt open tot een cirkelsector en het grondvlak is een cirkel.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Welke van de volgende ruimtelijke figuren levert altijd een doorsnede van precies dezelfde grootte op als je hem op verschillende hoogtes evenwijdig aan het grondvlak doorsnijdt?',
        'zeshoekig prisma', ['vierhoekige piramide', 'Een kegel', 'Bol'],
        'Alle prisma\'s en cilinders zijn van onder tot boven gelijkvormig, dus elke snede evenwijdig aan het grondvlak geeft een congruente doorsnede; bij piramides, kegels en bollen verandert de grootte.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Als je een cilindrische ham met één schuine snede doorsnijdt (niet evenwijdig aan het grondvlak en zonder het boven- of ondervlak te raken), welke vorm heeft de doorsnede dan?',
        'Ovaal (ellips)', ['Cirkel', 'rechthoek', 'Trapezium'],
        'Veelgemaakte fout: alleen een snede evenwijdig aan het grondvlak geeft een cirkel; een schuine snede door een cilinder geeft altijd een ellips (ovaal)!',
        { mode: 'mc', trap: 'Schuine snede door een cilinder geeft een ellips (geen cirkel)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Welke van de volgende doorsneden is ONMOGELIJK te maken met één rechte snede door een kubus?',
        'Cirkel (of zevenhoek)', ['Gelijkzijdige driehoek', 'rechthoek', 'Zeshoek'],
        'Een kubus heeft maar 6 vlakke zijvlakken; één snede kan dus hoogstens 6 zijvlakken tegelijk raken (maximaal een zeshoek) en alle randen zijn recht. Een cirkel of zevenhoek is onmogelijk!',
        { mode: 'mc', trap: 'Doorsnede van een kubus heeft maximaal 6 rechte zijden' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Je wilt een cilinder maken van één rechthoekig stuk karton en twee ronde schijven (zonder overlapping of kieren). Als de schijven een diameter van 10 cm hebben, welke afmetingen moet het rechthoekige karton dan hebben? (Neem π = 3.14)',
        'Lengte 31.4 cm × breedte 15 cm',
        ['Lengte 10 cm × breedte 15 cm', 'Lengte 20 cm × breedte 10 cm', 'Lengte 78.5 cm × breedte 10 cm'],
        'Eén zijde van de rechthoek moet precies gelijk zijn aan de omtrek 10 × 3.14 = 31.4 cm (78.5 is de valkuil van de oppervlakte, en 10 is de valkuil van de diameter!).',
        { mode: 'mc', trap: 'Controle cilinderuitslag: lengte = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Een lint van ' + L + ' cm lang en ' + w + ' cm en hoogte ' + h + ' cm wordt loodrecht op de lengterichting in 2 stukken gezaagd. Met hoeveel cm² neemt de totale oppervlakte toe?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Elke zaagsnede levert 2 nieuwe doorsneden op! Oppervlakte van één doorsnede = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², dus de toename is 2 × ' + (w * h) + ' = ' + inc + ' cm² (de lengte van ' + L + ' cm is overbodige afleidingsinformatie).',
        { mode: 'fill', trap: 'Eén snede voegt 2 keer de doorsnede-oppervlakte toe' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Een cilindrische boomstam met een grondvlakstraal van 7 cm wordt dwars doorgezaagd in 3 kleine cilinders. Hoeveel cm² is de totale oppervlakte groter geworden? (Neem π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Dubbele valkuil! Voor 3 stukken moet je 2 keer zagen; elke snede geeft 2 extra cirkelvlakken, dus in totaal 4 extra grondvlakken: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'In 3 stukken zagen = 2 sneden = 4 extra doorsneden' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Een cilindrische taart heeft een grondvlakstraal van 10 cm en een hoogte van 12 cm. Als je loodrecht op het grondvlak dwars door het middelpunt snijdt, wat is dan de oppervlakte van het snijvlak (rechthoek) in cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Leesvalkuil! Recht door het middelpunt snijden betekent dat de breedte van de rechthoek de diameter van 20 cm is (niet de straal van 10 cm!). Met hoogte 12 cm is de oppervlakte = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Snede door middelpunt cilinder: breedte = diameter (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Zoals afgebeeld heeft een cilindrisch blik met deksel een diameter van 14 cm en een hoogte van ' + h + ' cm. Hoeveel cm² blik is er in totaal nodig om dit blik te maken? (Neem π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Oppervlakte van de mantel = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; boven- en ondervlak = 2 × (22/7 × 7²) = 308 cm²; totale oppervlakte = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Totale oppervlakte cilinder = mantel + 2 grondvlakken' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Van karton wordt een cilindrische pennenbak ZONDER deksel gemaakt met een diameter van 10 cm en een hoogte van ' + h + ' cm. Hoeveel cm² karton is er minstens nodig? (Neem π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '\'Zonder deksel\' betekent slechts 1 grondvlak! Oppervlakte van de mantel = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², plus 1 grondvlak van 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Open cilinder: tel slechts 1 grondvlak mee' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Hoe vaak valt een vierkant tijdens één volledige draai om zijn middelpunt (360°) samen met de oorspronkelijke figuur (wat is de orde van draaisymmetrie)?',
        '4-voudig', ['2-voudig', '1-voudig', '8-voudig'],
        'Een vierkant valt elke 90° draaien samen met zichzelf: 360° ÷ 90° = 4-voudige draaisymmetrie.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Hoeveel symmetrieassen heeft een rechthoek waarvan lengte en breedte niet gelijk zijn, en welke orde van draaisymmetrie heeft deze?',
        '2 symmetrieassen, 2-voudig draaisymmetrisch',
        ['4 symmetrieassen, 4-voudig draaisymmetrisch', '2 symmetrieassen, 4-voudig draaisymmetrisch', '4 symmetrieassen, 2-voudig draaisymmetrisch'],
        'Bij een rechthoek (geen vierkant) zijn de diagonalen geen symmetrieassen! Hij heeft maar 2 symmetrieassen en valt elke 180° samen, dus 2-voudig draaisymmetrisch.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Gelijkzijdige driehoek', 3], ['regelmatige vijfhoek', 5], ['regelmatige zeshoek', 6], ['regelmatige achthoek', 8]]);
      return H.mkQ(1, p[0] + ': welke orde van draaisymmetrie en hoeveel symmetrieassen heeft deze figuur?',
        p[1] + ' -voudig draaisymmetrisch, ' + p[1] + ' symmetrieassen',
        [p[1] + ' -voudig draaisymmetrisch, ' + (p[1] * 2) + ' symmetrieassen', '2-voudig draaisymmetrisch, ' + p[1] + ' symmetrieassen', '1-voudig, ' + p[1] + ' symmetrieassen'],
        'Een regelmatige n-hoek heeft altijd n symmetrieassen en is n-voudig draaisymmetrisch (kleinste draaihoek = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Een figuur met ' + n + ' -voudige draaisymmetrie: over hoeveel graden moet je haar minstens met de klok mee om het draaipunt draaien voordat zij voor het eerst met zichzelf samenvalt?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Kleinste draaihoek = 360° ÷ orde = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Een molentje valt elke ' + ang + ' ° draaien met de klok mee precies samen met zichzelf. Welke orde van draaisymmetrie heeft het?',
        fold + ' -voudig', [(180 / ang) + ' -voudig', (fold * 2) + ' -voudig', ang + ' -voudig'],
        'Orde = 360° ÷ ' + ang + '° = ' + fold + ' -voudig.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Welke symmetrie-eigenschappen heeft een \'ruit\' waarvan de vier hoeken geen rechte hoeken zijn?',
        '2 symmetrieassen, 2-voudig draaisymmetrisch',
        ['4 symmetrieassen, 4-voudig draaisymmetrisch', '0 symmetrieassen, 2-voudig draaisymmetrisch', '2 symmetrieassen, niet draaisymmetrisch'],
        'De twee diagonalen van een ruit zijn haar 2 symmetrieassen; na 180° draaien valt zij met zichzelf samen, dus 2-voudig draaisymmetrisch.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Welke van de volgende hoofdletters is ZOWEL lijnsymmetrisch ALS draaisymmetrisch?',
        good, ['A', 'M', 'S'],
        'A en M zijn alleen lijnsymmetrisch; S is alleen 2-voudig draaisymmetrisch; ' + good + ' is zowel lijnsymmetrisch als 2-voudig draaisymmetrisch (O is oneindig-voudig).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Welke van de volgende hoofdletters is WEL draaisymmetrisch, maar heeft GEEN symmetrieas?',
        good, ['H', 'T', 'B'],
        good + ' valt na 180° draaien samen met zichzelf (2-voudig draaisymmetrisch), maar hoe je de letter ook dubbelvouwt, de twee helften dekken elkaar nooit (0 symmetrieassen)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Welke uitspraak over de symmetrie-eigenschappen van een \'gelijkbenig trapezium\' is juist?',
        '1 symmetrieas, niet draaisymmetrisch',
        ['2 symmetrieassen, 2-voudig draaisymmetrisch', 'Geen symmetrieas, 2-voudig draaisymmetrisch', '1 symmetrieas, 2-voudig draaisymmetrisch'],
        'Een gelijkbenig trapezium valt samen als je het langs de verbindingslijn van de middens van de boven- en onderzijde vouwt (1 symmetrieas), maar na 180° draaien staat het ondersteboven en is het dus niet draaisymmetrisch.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Hoeveel symmetrieassen heeft een cirkel?',
        'Oneindig veel', ['4 zijden', '2 zijden', '360'],
        'Elke rechte lijn door het middelpunt van een cirkel is een symmetrieas, dus er zijn oneindig veel symmetrieassen.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Gelijkbenige driehoek (niet gelijkzijdig)', 'Halve cirkel', 'Gelijkbenig trapezium', 'Regelmatige vijfpuntige ster met één punt eraf geknipt']);
      return H.mkQ(1, 'Welke van de volgende vlakke figuren is NIET draaisymmetrisch?',
        bad, ['Parallellogram', 'regelmatige zeshoek', 'rechthoek'],
        bad + ' moet een volledige draai van 360° maken om voor het eerst met zichzelf samen te vallen (slechts 1 keer) en is volgens de definitie dus niet draaisymmetrisch.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Het embleem van Hongkong toont een bauhinia-bloem met 5 precies gelijke bloemblaadjes die met de klok mee zijn gerangschikt. Welke orde van draaisymmetrie heeft dit patroon en heeft het symmetrieassen?',
        '5-voudig draaisymmetrisch, 0 symmetrieassen',
        ['5-voudig draaisymmetrisch, 5 symmetrieassen', '1-voudig, 5 symmetrieassen', '10-voudig draaisymmetrisch, 5 symmetrieassen'],
        'De 5 gelijkgebogen bloemblaadjes vallen elke 72° samen (5-voudig), maar doordat alle blaadjes dezelfde kant op buigen, passen ze bij dubbelvouwen niet op elkaar (0 symmetrieassen)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Wat zijn het aantal symmetrieassen en de orde van draaisymmetrie van een gewoon \'parallellogram\' waarvan aangrenzende zijden ongelijk zijn en de hoeken niet recht zijn?',
        '0 symmetrieassen, 2-voudig draaisymmetrisch',
        ['2 symmetrieassen, 2-voudig draaisymmetrisch', '2 symmetrieassen, niet draaisymmetrisch', '0 symmetrieassen, niet draaisymmetrisch'],
        'Een van de grootste meetkunde-valkuilen! Een gewoon parallellogram heeft helemaal geen symmetrieassen (past bij dubbelvouwen niet op elkaar), maar valt na 180° draaien wel samen (2-voudig draaisymmetrisch)!',
        { mode: 'mc', trap: 'Parallellogram: 0 symmetrieassen, 2-voudig draaisymmetrisch' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' zegt: \'Elke figuur komt na een draai van 360° weer in de beginstand terug, dus elke figuur is draaisymmetrisch.\' Heeft zij gelijk?',
        'Nee, een draaisymmetrische figuur moet binnen één volledige draai minstens 2 keer met zichzelf samenvallen',
        ['Ja, elke figuur is minstens 1-voudig draaisymmetrisch', 'Nee, een figuur is pas draaisymmetrisch als zij ook een symmetrieas heeft', 'Ja, zolang de oppervlakte gelijk blijft is er sprake van draaisymmetrie'],
        'Wiskundige definitie: een figuur heet pas draaisymmetrisch als zij bij een draai van 360° om een vast punt 2 keer of vaker met zichzelf samenvalt.',
        { mode: 'mc', trap: 'Definitie draaisymmetrie: binnen 360° >= 2 keer samenvallen' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Een rechthoek van 10 cm lang en 6 cm breed wordt langs één diagonaal dubbelgevouwen. Vallen de twee helften precies op elkaar? Is deze diagonaal een symmetrieas?',
        'Ze vallen niet precies op elkaar; de diagonaal is GEEN symmetrieas van de rechthoek',
        ['Ze vallen precies op elkaar, omdat de twee driehoeken congruent zijn', 'Ze vallen precies op elkaar; een rechthoek heeft 4 symmetrieassen', 'Ze vallen niet op elkaar, omdat een rechthoek geen symmetrieassen heeft'],
        'Hoewel de diagonaal de rechthoek in twee congruente driehoeken verdeelt, verschuiven de hoekpunten bij het dubbelvouwen en dekken ze elkaar niet! Alleen bij een vierkant is de diagonaal een symmetrieas.',
        { mode: 'mc', trap: 'Diagonaal van een rechthoek is geen symmetrieas' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Welke van de volgende uitspraken over de indeling en symmetrie van vierhoeken op de basisschool is JUIST?',
        'Alle vierkanten zijn bijzondere rechthoeken en ruiten, en zijn ook 4-voudig draaisymmetrisch',
        ['Geen enkel parallellogram heeft een symmetrieas', 'Alle gelijkbenige driehoeken hebben maar 1 symmetrieas', 'Een rechthoek is geen parallellogram'],
        'Volgens de inclusieve indeling hoort een vierkant bij de parallellogrammen (en heeft 4 symmetrieassen) en hoort een gelijkzijdige driehoek bij de gelijkbenige driehoeken (3 symmetrieassen). Alleen het eerste antwoord is dus helemaal juist!',
        { mode: 'mc', trap: 'Inclusieve indeling van vierhoeken en driehoeken' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Welke van de volgende digitale-klokgetallen lees je na 180° ondersteboven draaien nog precies hetzelfde (2-voudig draaisymmetrisch)?',
        code, ['828', '151', '639'],
        '0, 1 en 8 blijven bij 180° draaien gelijk, en 6 en 9 veranderen in elkaar, dus ' + code + ' lees je na 180° draaien nog steeds als ' + code + '!',
        { mode: 'mc', trap: 'Getallen herkennen met 180°-draaisymmetrie' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Een wit vierkant met 4 vakjes (oorspronkelijk 4-voudig draaisymmetrisch) krijgt 2 tegenover elkaar liggende diagonaalvakjes zwart gekleurd; de andere 2 blijven wit. Welke orde van draaisymmetrie heeft het patroon na het kleuren?',
        '2-voudig', ['4-voudig', 'Niet draaisymmetrisch', '3-voudig'],
        'Na het zwart kleuren van 2 diagonaalvakjes wisselen zwart en wit bij 90° draaien van plaats en vallen dus niet samen; pas na 180° draaien valt het patroon samen, dus de orde daalt van 4-voudig naar 2-voudig!',
        { mode: 'mc', trap: 'Kleuren om de orde van draaisymmetrie te veranderen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'De binnenste ring van een badge is een vierkant (draaisymmetrie van orde 4) en de buitenste concentrische ring is een regelmatige zeshoek (draaisymmetrie van orde 6). Welke orde van draaisymmetrie heeft de hele badge samen?',
        '2-voudig', ['4-voudig', 'Orde 6', 'Orde 12'],
        'Om ervoor te zorgen dat zowel de binnenste als de buitenste laag op elkaar vallen, is de orde de grootste gemene deler ggd(4, 6) = 2 (elke draaiing van 180° valt samen)!',
        { mode: 'mc', trap: 'Orde van dubbele concentrische figuur = ggd' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'In een 3×3-rooster zijn het vakje linksboven (rij 1, kolom 1) en het vakje middenboven (rij 1, kolom 2) zwart gekleurd (2 vakjes). Hoeveel vakjes moeten er minimaal nog zwart worden gekleurd om van het hele rooster een figuur met \'draaisymmetrie van orde 2\' te maken?',
        '2 vakjes (rechtsonder en middenonder)', ['1 vakje (middelste vakje)', '3 vakjes', '4 vakjes'],
        'Draaisymmetrie van orde 2 betekent dat bij elk zwart vakje ook het vakje dat 180° gedraaid is om het middelpunt (2,2) zwart moet zijn: (1,1)→(3,3), (1,2)→(3,2). Dus minimaal nog 2 vakjes!',
        { mode: 'mc', trap: 'Puntsymmetrische paren in een 3×3-rooster' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' De scores voor vier rekentoetsen zijn respectievelijk ' + a + ' punten, ' + b + ' punten, ' + c + ' punten en ' + d + ' punten. Wat is zijn gemiddelde score?',
        avg + ' minuten', [(avg + 2) + ' minuten', (avg - 2) + ' minuten', (a + b + c + d) + ' minuten'],
        'Gemiddelde = som ÷ aantal = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' minuten.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Een boekhandel verkocht van maandag tot en met vrijdag respectievelijk de volgende aantallen kindertijdschriften: ' + arr.join(', ') + ' stuks. Hoeveel tijdschriften werden er in deze vijf dagen gemiddeld per dag verkocht?',
        H.fmt(ans) + ' boeken', [base + ' boeken', H.fmt(ans + 1) + ' boeken', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' boeken'],
        'Som ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' boeken.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' leerlingen hebben een gemiddeld gewicht van ' + avg + ' kg (of gemiddeld cijfer ' + avg + ' punten). Wat is het totaal van deze ' + n + ' leerlingen?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Totaal = gemiddelde × aantal = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Het gemiddelde cijfer voor vier vakken (Nederlands, Engels, rekenen en wereldoriëntatie) is ' + avg + ' punten. Gegeven is Nederlands: ' + s1 + ' punten, Engels: ' + s2 + ' punten en wereldoriëntatie: ' + s3 + ' punten. Hoeveel punten is er voor rekenen behaald?',
        s4 + ' minuten', [(s4 - 4) + ' minuten', (s4 + 4) + ' minuten', avg + ' minuten'],
        'Totaal voor vier vakken = ' + avg + ' × 4 = ' + (avg * 4) + ' punten; rekenen = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' minuten.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Het gemiddelde van de eerste 3 dictees is ' + curAvg + ' punten. Hij wil zijn gemiddelde over 4 dictees verhogen naar ' + targetAvg + ' punten. Hoeveel punten moet hij voor het 4e dictee halen?',
        need + ' minuten', [(targetAvg + 3) + ' minuten', (need - 3) + ' minuten', (targetAvg * 2 - curAvg) + ' minuten'],
        'Doeltotaal voor 4 keer = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; voor de 4e keer nodig: ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' minuten.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'De 3 leerlingen van groep A doneerden gemiddeld 80 euro en de 2 leerlingen van groep B doneerden gemiddeld 90 euro. Hoeveel euro doneerden deze 5 leerlingen gemiddeld per persoon?',
        ans + ' euro', ['85 euro', '82 euro', '86 euro'],
        'Totale donatie = 3 × 80 + 2 × 90 = 420 euro; totaal gemiddelde = 420 ÷ 5 = 84 euro (bereken zeker niet (80+90)÷2 = 85 euro!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'De lengtes van vijf leerlingen liggen tussen 138 cm en 156 cm. Welke van de volgende waarden KAN hun gemiddelde lengte zijn?',
        '147 cm', ['135 cm', '158 cm', 'Minder dan 138 cm'],
        'Het gemiddelde ligt altijd tussen de kleinste en de grootste waarde van de gegevens (tussen 138 cm en 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In ÉÉN WEEK werd in totaal ' + tot + ' euro aan reiskosten uitgegeven. Hoeveel euro werd er gemiddeld per dag uitgegeven?',
        avg + ' euro', [H.fmt(H.rd(tot / 5, 1)) + ' euro', (avg + 5) + ' euro', (avg - 5) + ' euro'],
        'Verborgen gegeven \'1 week = 7 dagen\': ' + tot + ' ÷ 7 = ' + avg + ' euro (deel zeker niet per ongeluk door 5 dagen).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Het gemiddelde van 4 getallen is ' + avg + '. Als er nog een getal ' + add + ' wordt toegevoegd, wat is dan het nieuwe gemiddelde van deze 5 getallen?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nieuwe som = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nieuw gemiddelde = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 juryleden gaven een optreden gemiddeld 82 punten. Als de hoogste score van 98 punten wordt weggelaten, wat is dan het gemiddelde van de overige 4 juryleden?',
        newAvg + ' minuten', ['80 punten', '79 punten', '86 punten'],
        'Totaal van 5 juryleden: 410 − 98 = 312 punten; gemiddelde van de overige 4 = 312 ÷ 4 = 78 punten.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'Mand A bevat ' + b + ' appels en mand B bevat ' + a + ' appels. Hoeveel appels moeten er van mand A naar mand B worden verplaatst zodat beide manden precies evenveel appels bevatten (gelijk aan het gemiddelde)?',
        '4 getallen', ['8 rechte hoeken', '2 munten', '6 getallen'],
        'Het verschil is 8 appels; verplaats de helft van het verschil (8 ÷ 2 = 4 appels), dan hebben beide manden ' + (a + 4) + ' stuks!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'De inhoud van drie flessen sap is respectievelijk 1.4 L, 1.8 L en 2.2 L. Hoeveel L sap zit er gemiddeld in één fles?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' Het aantal sprongen met het springtouw van maandag tot en met donderdag was: ' + n1 + ' keer, 0 keer (rustdag), ' + n2 + ' keer, ' + n3 + ' keer. Hoeveel keer werd er in deze VIER DAGEN gemiddeld per dag touwtjesprongen?',
        ans + ' keer', [wrong + ' keer', (ans + 4) + ' keer', sum + ' keer'],
        'Grote valkuil op de toets! \'0\' is een geldige waarde, dus je moet delen door 4 (vier dagen) en niet door 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' keer.',
        { mode: 'mc', trap: 'Bij een gemiddelde telt \'0\' gewoon mee in de noemer' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Een groepje van 4 leerlingen maakt een toets, waarvan 1 leerling ziek was (NIET meegedaan). De scores van de overige 3 leerlingen zijn 80 punten, 86 punten en 92 punten. Wat is het gemiddelde van de leerlingen die wel hebben meegedaan?',
        '86 punten', ['64.5 punten', '84 punten', '88 punten'],
        'Wie ziek was en niet heeft meegedaan, telt niet mee! Deel alleen door de 3 deelnemers: (80 + 86 + 92) ÷ 3 = 86 punten (let op het verschil tussen \'0 punten\' en \'afwezig zonder score\').',
        { mode: 'mc', trap: 'Verschil tussen \'afwezig (geen gegevens)\' en \'0 punten\'' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'In groep 8 zitten 20 jongens (gemiddelde voor rekenen: 75 punten) en 30 meisjes (gemiddelde voor rekenen: 85 punten). Wat is het gemiddelde voor rekenen van alle leerlingen samen?',
        ans + ' minuten', ['80 punten', '82 punten', '79 punten'],
        'Omdat de aantallen ongelijk zijn, mag je beslist niet (75+85)÷2 = 80 rekenen! Totaalscore = 20×75 + 30×85 = 4050 punten, gemiddelde van de hele groep = 4050 ÷ 50 = 81 punten.',
        { mode: 'word', trap: 'Bij een gewogen gemiddelde mag je niet zomaar het midden van twee gemiddelden nemen' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' en 3 vrienden leggen samen ' + sum + ' euro bij elkaar voor een verjaardagscadeau. Hoeveel euro moet ieder gemiddeld betalen?',
        avg + ' euro', [H.fmt(H.rd(sum / 3, 1)) + ' euro', (avg - 4) + ' euro', (avg + 6) + ' euro'],
        'Verborgen aantal-valkuil: ' + nm + ' en 3 vrienden zijn samen 4 personen! Gemiddeld per persoon = ' + sum + ' ÷ 4 = ' + avg + ' euro (deel niet per ongeluk door 3).',
        { mode: 'fill', trap: 'Verborgen aantal: hoofdpersoon en N vrienden = N+1 personen' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'De meester berekende het gemiddelde van 5 leerlingen op 78 punten, maar ontdekte bij het nakijken dat hij de 89 punten van één leerling per ongeluk als 74 had overgeschreven. Wat is het juiste gemiddelde van deze 5 leerlingen na verbetering?',
        '81 punten', ['75 punten', '93 punten', '80 punten'],
        'Er was 89 − 74 = 15 punten te weinig geteld. Verdeeld over 5 leerlingen komt er per leerling 15 ÷ 5 = 3 punten bij; juiste gemiddelde = 78 + 3 = 81 punten!',
        { mode: 'word', trap: 'Gemiddelde corrigeren na een schrijffout' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Het gemiddelde van vier getallen is 24. Twee van deze getallen zijn 18 en 22, en de overige twee getallen zijn aan elkaar gelijk. Hoe groot is elk van deze twee gelijke getallen?',
        '28', ['56', '24', '26'],
        'Som van de vier getallen = 24 × 4 = 96; som van de overige twee getallen = 96 − 18 − 22 = 56; elk getal = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Terugrekenen naar twee gelijke onbekende getallen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Bij een voordrachtwedstrijd geven 5 juryleden de volgende punten: 94, 88, 86, 84 en 72. Volgens de regels worden eerst de 1 hoogste en de 1 laagste score weggelaten voordat het uiteindelijke gemiddelde wordt berekend. Wat is de eindscore van de deelnemer?',
        trimAvg + ' minuten', ['84.8 punten', '85 punten', '87 punten'],
        'Laat de hoogste score 94 en de laagste score 72 weg; de overige 3 scores geven: (88 + 86 + 84) ÷ 3 = 86 punten (let op: deel nu door 3).',
        { mode: 'word', trap: 'Na het weglaten van hoogste en laagste daalt het aantal met 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Het gemiddelde van 5 getallen is ' + mid + '. Het gemiddelde van de eerste 3 getallen is ' + (mid - 4) + ', en het gemiddelde van de laatste 3 getallen is ' + (mid + 4) + '. Wat is het middelste (3e) getal?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Uitdagende denkvraag: de som van de eerste 3 getallen (' + sumF3 + ') + de som van de laatste 3 getallen (' + sumL3 + ') telt het middelste getal precies één keer te veel mee! Middelste getal = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Overlappend getal terugrekenen (som eerste 3 + som laatste 3 − som alle 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['jan', 'feb', 'mrt', 'apr', 'mei'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'In welke maand was volgens het lijndiagram hieronder de verkoop het HOOGST? Hoeveel stuks zijn er toen verkocht?',
        'april, 50 stuks', ['mei, 40 stuks', 'februari, 35 stuks', 'april, 45 stuks'],
        'Het hoogste punt in het lijndiagram ligt bij april; de bijbehorende waarde op de verticale as is 50 stuks.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Het lijndiagram hieronder toont de temperatuur gedurende vijf dagen van een week. Op welke dag was de temperatuur het LAAGST?',
        'Woensdag (18°C)', ['Dinsdag (22°C)', 'Donderdag (24°C)', 'Vrijdag (28°C)'],
        'Het laagste punt ligt op woensdag, met een temperatuur van 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatuur (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['mrt', 'apr', 'mei', 'jun', 'jul'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Hoeveel boeken werden er volgens het lijndiagram hieronder in juni MEER geleend dan in maart?',
        (v2 - v1) + ' boeken', [v2 + ' boeken', (v2 + v1) + ' boeken', (v2 - v1 - 5) + ' boeken'],
        'Juni ' + v2 + ' boeken − maart ' + v1 + ' boeken = verschil: ' + (v2 - v1) + ' boeken.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Geleende boeken (aantal)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'In welk tijdsblok steeg het aantal bezoekers in het winkelcentrum volgens het lijndiagram hieronder het SNELST (het steilste lijnstuk)?',
        '10:00 tot 11:00', ['9:00 tot 10:00', '11:00 tot 12:00', '12:00 tot 13:00'],
        'Van 10:00 tot 11:00 stijgt het sterk van 15 naar 45 (een stijging van 30); de lijn loopt het steilst!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Aantal (honderden)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['jul', 'augustus', 'september', 'oktober', 'november'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Tussen welke twee opeenvolgende maanden is de ijsverkoop volgens het onderstaande lijndiagram [het sterkst gedaald]?',
        'augustus tot september', ['juli tot augustus', 'september tot oktober', 'oktober tot november'],
        'Van augustus tot september daalt de verkoop sterk van 50 naar 20 (een daling van 30); dit is de grootste daling.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (dozen)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['week 1', 'week 2', 'week 3', 'week 4', 'week 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'In welke periode blijft de hoogte van de plant volgens het onderstaande lijndiagram [gelijk]?',
        'week 2 tot week 3', ['week 1 tot week 2', 'week 3 tot week 4', 'week 4 tot week 5'],
        'Een horizontaal lijnstuk in een lijndiagram betekent dat de waarde niet verandert (zowel in week 2 als in week 3 is de hoogte 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Hoogte (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['jan', 'feb', 'mrt', 'apr', 'mei'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Hoeveel paraplu\'s zijn er volgens het onderstaande lijndiagram van januari t/m mei in totaal verkocht?',
        '100 paraplu\'s', ['90 paraplu\'s', '110 paraplu\'s', '20 paraplu\'s'],
        'Totaal = 10 + 20 + 15 + 25 + 30 = 100 paraplu\'s.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['jan', 'feb', 'mrt', 'apr', 'mei'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Wat is volgens het onderstaande lijndiagram de gemiddelde verkoop per maand over deze 5 maanden?',
        '20 stuks', ['100 stuks', '22 stuks', '18 stuks'],
        'Totaal 12 + 18 + 20 + 24 + 26 = 100 stuks; gemiddelde = 100 ÷ 5 = 20 stuks.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Bekijk het onderstaande lijndiagram van uitgeleende e-books. Wat is de algemene trend van 2021 tot 2025?',
        'Blijvend stijgend', ['Blijvend dalend', 'Eerst stijgend, daarna dalend', 'Blijft gelijk'],
        'De waarden nemen elk jaar toe (15 → 25 → 35 → 42 → 55), een duidelijk blijvend stijgende trend.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Uitleningen (duizenden)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8:00', '10:00', '12:00', '14:00'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Schat volgens het onderstaande temperatuur-lijndiagram hoeveel °C het om \'9:00\' (precies tussen 8:00 en 10:00) ongeveer is.',
        '25°C', ['20°C', '30°C', '22°C'],
        'Om 8:00 is het 20 °C en om 10:00 is het 30 °C; precies halverwege (9:00) schatten we (20 + 30) ÷ 2 = 25 °C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatuur (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Ma', 'Di', 'Wo', 'Do', 'Vr'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Hoe groot is volgens het onderstaande lijndiagram het verschil tussen de hoogste en de laagste meting in deze vijf dagen?',
        '36', ['54', '18', '24'],
        'Hoogste 54 − laagste 18 = verschil 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Aantal leerlingen', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Welk soort gegevens kun je het beste weergeven in een lijndiagram?',
        'Hoe gegevens in de loop van de tijd veranderen',
        ['Het percentage van elk deel ten opzichte van het geheel', 'Het vergelijken van favoriete fruitsoorten tussen verschillende klassen', 'Het vergelijken van het aantal jongens en meisjes op school'],
        'Het belangrijkste voordeel van een lijndiagram is dat stijgingen, dalingen en de snelheid van verandering (helling) over een doorlopende periode duidelijk te zien zijn.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['jan', 'feb', 'mrt', 'apr'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Volgens het onderstaande lijndiagram: met [hoeveel procent is] de verkoop in februari [gestegen] ten opzichte van januari?',
        '25%', ['10%', '20%', '125%'],
        'Stijgingspercentage = (50 − 40) ÷ 40 × 100% = 25% (antwoord niet 10% omdat er 10 stuks bij kwamen, en deel niet door 50!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 60, 15), trap: 'Lijndiagram + stijgingspercentage berekenen (oude waarde als noemer)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['mrt', 'apr', 'mei', 'jun'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Bekijk het onderstaande lijndiagram van bezoekersaantallen (let op de eenheid \'duizendtallen\' op de verticale as). Hoeveel bezoekers waren er in mei?',
        '25000 bezoekers', ['25 leerlingen', '2500 bezoekers', '250 bezoekers'],
        'De verticale as geeft \'(duizendtallen)\' aan, dus 25 betekent 25 × 1000 = 25000 bezoekers! Let altijd goed op de eenheid tussen haakjes.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Bezoekers (duizendtallen)', 30, 10), trap: 'Valkuil: schaaleenheid \'(duizendtallen)\' op de verticale as' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['mrt', 'apr', 'mei', 'jun'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Hoeveel stuks is de verkoop in juni netto gestegen vergeleken met maart volgens het onderstaande lijndiagram?',
        '15 stuks', ['30 stuks', '35 stuks', '50 stuks'],
        'De vraag vergelijkt alleen juni (35) met maart (20): 35 − 20 = 15 stuks (de piek van 50 in mei is een afleider).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 60, 15), trap: 'Tussenliggende pieken negeren en alleen begin- en eindmaand vergelijken' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Volgens het onderstaande lijndiagram stijgt de watertemperatuur gelijkmatig van 30 °C om 11:00 naar 50 °C om 12:00. Hoe laat is het water ongeveer 40 °C?',
        '11:30', ['11:15', '11:45', '12:30'],
        '40 °C ligt precies tussen 30 °C en 50 °C, wat precies tussen 11:00 en 12:00 hoort = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Watertemperatuur (°C)', 60, 15), trap: 'Vanuit een tussenwaarde op de verticale as de tijd op de horizontale as aflezen' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Iemand tekent een lijndiagram voor de verkoop van \'appel, sinaasappel, banaan en watermeloen\'. De meester zegt dat dit niet klopt. Waarom?',
        'De fruitsoorten zijn losse categorieën en geen verloop in de tijd; gebruik een staafdiagram',
        ['De verkoop van fruit kan niet met getallen worden weergegeven', 'Een lijndiagram kan maar 3 onderdelen bevatten', 'Je moet altijd een cirkeldiagram gebruiken om verkoop te tonen'],
        'Een lijndiagram is alleen geschikt voor opeenvolgende gegevens in de tijd (zoals jaren, maanden, uren); voor losse categorieën gebruik je een staafdiagram.',
        { mode: 'mc', trap: 'Gebruik geen lijndiagram voor categorische gegevens' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['jan', 'feb', 'mrt', 'apr', 'mei'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Hoeveel procent van de [totale verkoop] over deze vijf maanden komt volgens het onderstaande lijndiagram uit februari?',
        '25%', ['20%', '30%', '15%'],
        'Totale verkoop over 5 maanden = 15 + 25 + 20 + 10 + 30 = 100 stuks; februari is 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (stuks)', 40, 10), trap: 'Lijndiagram: percentage van het totaal berekenen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['jan', 'feb', 'mrt', 'apr'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Het onderstaande lijndiagram toont de verkoop van herbruikbare tassen in de eerste 4 maanden. Als de verkoop elke maand met hetzelfde aantal blijft stijgen, hoeveel tassen worden er dan in juni verkocht?',
        '56 tassen', ['48 tassen', '50 tassen', '64 tassen'],
        'Elke maand komen er 8 tassen bij! Let op: de vraag springt naar [juni] (niet mei met 48 tassen): mei 48 tassen → juni 48 + 8 = 56 tassen!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Verkoop (aantal)', 48, 12), trap: 'Maand overslaan bij voorspellen (juni i.p.v. mei)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['jan', 'feb', 'mrt', 'apr'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Het onderstaande lijndiagram toont het spaargeld van januari t/m april (in euro). Als het [gemiddelde spaargeld over vijf maanden] (januari t/m mei) 38 euro is, hoeveel euro moet er in mei worden gespaard?',
        '40 euro', ['38 euro', '45 euro', '35 euro'],
        'Totaal spaargeld in 5 maanden = 38 × 5 = 190 euro; de eerste 4 maanden samen 30 + 40 + 35 + 45 = 150 euro; mei = 190 − 150 = 40 euro.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Spaargeld (euro)', 50, 10), trap: 'Lijndiagram en gemiddelde: terugrekenen' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Het onderstaande cirkeldiagram toont de favoriete sporten van groep 8. Hoeveel procent van de leerlingen kiest voor \'badminton\'?',
        x + '%', ['20%', '30%', '75%'],
        'Een heel cirkeldiagram is 100%: badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'voetbal', val: a, txt: a + '%' }, { name: 'Basketbal', val: b, txt: b + '%' }, { name: 'Zwemmen', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Het onderstaande cirkeldiagram toont hoe ' + tot + ' leerlingen naar school gaan. Hoeveel leerlingen komen met de \'bus\'?',
        ans + ' kinderen', [(tot * p1 / 100) + ' kinderen', p2 + ' kinderen', (ans + 20) + ' kinderen'],
        'De bus is 25%: ' + tot + ' × 25% = ' + ans + ' leerlingen.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Lopend', val: p1, txt: '40%' }, { name: 'bus', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Schoolbus', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Hoe groot is de middelpuntshoek (in graden) van een sector in een cirkeldiagram die ' + pct + '% van het geheel is?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Middelpuntshoek = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'In een cirkeldiagram heeft een sector een middelpuntshoek van ' + pair[0] + ' °. Hoeveel procent van het geheel is dit onderdeel?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Het onderstaande cirkeldiagram toont de boekenverdeling in de bibliotheek met middelpuntshoeken. Hoeveel graden is de middelpuntshoek voor \'strips\'?',
        x + '°', ['60°', '120°', '100°'],
        'De som van alle middelpuntshoeken is 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Verhalen', val: a, txt: '120°' }, { name: 'Wetenschap', val: b, txt: '90°' }, { name: 'Geschiedenis', val: c, txt: '60°' }, { name: 'Strips', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'In een cirkeldiagram over buitenschoolse activiteiten van ' + tot + ' leerlingen heeft de sector \'tekenclub\' precies een rechte hoek (90°). Hoeveel leerlingen zitten op de tekenclub?',
        ans + ' kinderen', [(tot / 2) + ' kinderen', '90 leerlingen', (ans + 10) + ' kinderen'],
        '90° ÷ 360° = 1/4 (25%), dus er zijn ' + tot + ' × 1/4 = ' + ans + ' leerlingen.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Het onderstaande cirkeldiagram toont de gekozen drankjes van ' + tot + ' klanten. Hoeveel klanten kozen er meer voor \'melkthee\' dan voor \'koffie\'?',
        diff + ' kinderen', ['25 leerlingen', (tot * 0.45) + ' kinderen', (tot * 0.65) + ' kinderen'],
        'Het verschil is 45% − 20% = 25%, verschil in aantal = ' + tot + ' × 25% = ' + diff + ' leerlingen.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Melkthee', val: 45, txt: '45%' }, { name: 'Citroenthee', val: 25, txt: '25%' }, { name: 'Koffie', val: 20, txt: '20%' }, { name: 'Overig', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Een cirkeldiagram is verdeeld in drie delen: A is 1/2, B is 1/3 en C is de rest. Welk deel van het hele cirkeldiagram is C? (vereenvoudigen)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'In een cirkeldiagram van in totaal ' + tot + ' vragenlijsten heeft \'zeer tevreden\' een middelpuntshoek van ' + deg + ' °. Hoeveel vragenlijsten hebben \'zeer tevreden\'?',
        ans + ' vragenlijsten', [deg + ' vragenlijsten', (tot - ans) + ' vragenlijsten', (ans * 2) + ' vragenlijsten'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' vragenlijsten.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'We maken een cirkeldiagram voor 60 bloempotten: 15 rozen, 25 tulpen en 20 chrysanten. Hoeveel graden moet de middelpuntshoek voor \'tulpen\' zijn?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'In een cirkeldiagram vormen verhalenboeken 35% en stripboeken 25%. Welk deel van alle boeken zijn deze twee soorten samen? (vereenvoudigen)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Waarvoor is een cirkeldiagram vooral bedoeld?',
        'De verhouding van elk deel tot het geheel (percentage of breuk)',
        ['De dagelijkse verandering van de temperatuur', 'De precieze lengte van iedere persoon apart weergeven', 'Het totale aantal leerlingen van twee scholen vergelijken'],
        'In een cirkeldiagram stelt de hele cirkel het geheel (100%) voor, zodat je in één oogopslag het aandeel van elk onderdeel ziet.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Volgens het cirkeldiagram hieronder gaan er ' + part + ' leerlingen met de metro naar school. Hoeveel leerlingen zitten er in totaal in dit leerjaar?',
        tot + ' kinderen', [(part * 3) + ' kinderen', H.fmt(part * 0.25) + ' kinderen', (tot + part) + ' kinderen'],
        'Totaal terugrekenen: metro is 25% en dat komt overeen met ' + part + ' leerlingen, dus totaal = ' + part + ' ÷ 25% = ' + tot + ' leerlingen!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Lopend', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'bus', val: 20, txt: '20%' }, { name: 'Schoolbus', val: 15, txt: '15%' }]), trap: 'Totaal terugrekenen vanuit één sector' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'In het cirkeldiagram hieronder kiezen voor \'Verhalenboeken\' (45%) ' + diff + ' leerlingen meer dan voor \'Wetenschapsboeken\' (25%). Hoeveel leerlingen zijn er in totaal ondervraagd?',
        tot + ' kinderen', [(diff * 4) + ' kinderen', (diff * 2) + ' kinderen', (tot / 2) + ' kinderen'],
        'Verschil in percentage = 45% − 25% = 20%, wat overeenkomt met ' + diff + ' leerlingen; totaal = ' + diff + ' ÷ 20% = ' + tot + ' leerlingen!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'verhalenboek', val: 45, txt: '45%' }, { name: 'Wetenschapsboeken', val: 25, txt: '25%' }, { name: 'Strips', val: 20, txt: '20%' }, { name: 'Overig', val: 10, txt: '10%' }]), trap: 'Totaal berekenen uit het verschil tussen twee sectoren' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Het cirkeldiagram van School A laat zien dat 60% meisjes zijn, en dat van School B 50%. ' + H.pick(H.NAMES) + ' beweert: \'School A heeft zeker meer meisjes dan School B.\' Klopt haar uitspraak?',
        'Niet juist, want we kennen het totaal aantal leerlingen van School A en School B niet',
        ['Juist, want 60% is groter dan 50%', 'Juist, want de oppervlakte van beide cirkeldiagrammen is gelijk', 'Niet juist, School B heeft zeker meer meisjes'],
        'Klassieke valkuil! Als School A 100 leerlingen heeft (60 meisjes) en School B 500 leerlingen (250 meisjes), heeft School B juist meer meisjes! Zonder het totaal kun je de werkelijke aantallen niet vergelijken.',
        { mode: 'mc', trap: 'Zonder totaal kun je percentages uit cirkeldiagrammen niet als aantallen vergelijken' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Een cirkeldiagram wordt door een middellijn in twee gelijke halve cirkels verdeeld. De bovenste helft is helemaal \'Eten\' (50%). De onderste helft bestaat uit \'Vervoer (' + p + '%)\' en \'Sparen\'. Hoeveel procent van het geheel is \'Sparen\'?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'De middellijn verdeelt de cirkel doormidden, dus de onderste helft is 50%. Sparen = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Middellijn geeft het verborgen gegeven van 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Een cirkeldiagram heeft vier delen: A is 1/4, B is 35%, C heeft een middelpuntshoek van 72° en D is de rest. Hoeveel procent van het geheel is D?',
        '20%', ['25%', '18%', '30%'],
        'Zet alles om naar procenten: A 1/4 = 25%, C 72° ÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Breuken, procenten en middelpuntshoeken gelijkmatig omrekenen' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'In het cirkeldiagram is \'Zwemmen\' 20% en \'Balsporten\' 35%. Er kiezen ' + cntA + ' leerlingen voor \'Zwemmen\'. Hoeveel leerlingen kiezen er voor \'Balsporten\'?',
        cntB + ' kinderen', [(cntA * 5) + ' kinderen', (cntA + 15) + ' kinderen', (cntB + 10) + ' kinderen'],
        'Bereken eerst het totaal: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' leerlingen; bereken daarna Balsporten: ' + (cntA * 5) + ' × 35% = ' + cntB + ' leerlingen.',
        { mode: 'word', trap: 'Vanuit sector A het aantal voor sector B berekenen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Het maandsalaris van papa is ' + salary + ' euro. In het uitgavencirkeldiagram is huur 40%, voeding 30%, overige kosten 15% en de rest wordt gespaard. Hoeveel euro spaart papa per maand? Hoeveel graden is de middelpuntshoek van de sector Sparen?',
        saveAmt + ' euro, 54°', [(saveAmt * 2) + ' euro, 108°', saveAmt + ' euro, 15°', (salary * 0.25) + ' euro, 90°'],
        'Sparen is 100% − 40% − 30% − 15% = 15%; spaarbedrag = ' + salary + ' × 15% = ' + saveAmt + ' euro; middelpuntshoek = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Bedrag en middelpuntshoek samen berekenen' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'School A heeft 400 leerlingen, waarvan 35% een bril draagt; School B heeft 500 leerlingen, waarvan 30% een bril draagt. Welke school heeft meer brildragende leerlingen en hoeveel meer?',
        'School B heeft er meer, 10 leerlingen meer', ['School A heeft er meer, 5 leerlingen meer', 'School A heeft er meer, 20 leerlingen meer', 'Beide scholen hebben er evenveel'],
        'School A: 400 × 35% = 140 leerlingen; School B: 500 × 30% = 150 leerlingen. Hoewel het percentage van School B lager is, heeft die school meer leerlingen in totaal en dus toch 10 brildragers meer!',
        { mode: 'word', trap: 'Werkelijke aantallen vergelijken bij twee cirkeldiagrammen met verschillende totalen' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Bekijk het verkoopstaafdiagram hieronder. Merk A lijkt veel hoger dan Merk B. Wat is er misleidend aan dit diagram?',
        'De verticale as begint niet bij 0 (maar bij 90), waardoor het verschil overdreven groot lijkt',
        ['Er staan geen getallen bij de staven', 'De kleuren van de staven zijn te fel', 'Er staan te weinig onderdelen op de horizontale as'],
        'De verticale as begint bij 90, waardoor 98 en 92 (werkelijk verschil is maar 6) visueel 4 keer zo groot lijken!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Merk A', 'Merk B', 'Merk C'], [98, 92, 95], 90, 100, 'Tevredenheid') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'De school wil het ingezamelde bedrag voor het goede doel van de vijf klassen 6A t/m 6E vergelijken. Welk diagram is hiervoor het meest geschikt?',
        'Staafdiagram', ['Lijndiagram', 'Cirkeldiagram', 'Beelddiagram (kan geen precieze bedragen tonen)'],
        'Een staafdiagram is het meest geschikt om de exacte waarden van losse categorieën overzichtelijk te vergelijken.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Het weerinstituut wil het verloop van de gemiddelde maandtemperatuur in Hongkong van januari tot en met december tonen. Welk diagram is hiervoor het meest geschikt?',
        'Lijndiagram', ['Cirkeldiagram', 'Samengesteld staafdiagram', 'Beelddiagram'],
        'Om stijgingen of dalingen in de loop van de tijd te tonen, is een lijndiagram de beste keuze.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Papa wil in één oogopslag zien welk percentage van zijn maandinkomen naar huur, voeding, vervoer en sparen gaat. Welk diagram is het meest geschikt?',
        'Cirkeldiagram', ['Lijndiagram', 'Beelddiagram', 'Histogram'],
        'Een cirkeldiagram wordt speciaal gebruikt om te laten zien hoe verschillende delen samen 100% van het geheel vormen.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'De school wil in één diagram voor leerjaar 1 t/m 6 het aantal \'jongens\' en \'meisjes\' dat deelneemt aan naschoolse activiteiten vergelijken. Welk diagram is het meest geschikt?',
        'Samengesteld staafdiagram', ['Enkelvoudig lijndiagram', 'Cirkeldiagram', 'Enkelvoudig beelddiagram'],
        'Een samengesteld staafdiagram toont per leerjaar de staven van jongens en meisjes naast elkaar, wat het vergelijken makkelijk maakt.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Bekijk het staafdiagram hieronder waarvan de verticale as bij 100 begint. Hoeveel stuks verschillen Winkel A en Winkel B in werkelijkheid?',
        (v1 - v2) + ' stuks', [v1 + ' stuks', ((v1 - v2) * 3) + ' stuks', '100 stuks'],
        'Laat je niet misleiden door het hoogteverschil van de staven! Lees direct de echte waarden af: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' stuks.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Filiaal A', 'Filiaal B', 'Winkel C'], [v1, v2, v2 + 2], 100, 112, 'Verkoop (stuks)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'In het beelddiagram van een reclame is het auto-icoon voor \'Onze verkoop\' twee keer zo groot getekend als dat van de \'Concurrent\', terwijl erbij staat \'Elke auto = 100 stuks\'. Wat is er mis met deze weergave?',
        'De symbolen zijn niet even groot, waardoor de verkoop van het eigen bedrijf door de grotere oppervlakte wordt overdreven',
        ['100 stuks per auto is een te grote schaal', 'De symbolen moeten horizontaal worden gezet', 'Het auto-icoon is te ingewikkeld'],
        'In een beelddiagram moeten alle symbolen precies even groot zijn, anders denkt de lezer ten onrechte dat een groter symbool meer voorstelt.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'In een reclame wordt een cirkeldiagram schuin in 3D getekend, met de sector van het eigen product helemaal vooraan. Welke visuele misleiding veroorzaakt dit?',
        'De voorste sector lijkt visueel groter en dikker dan het werkelijke percentage',
        ['De som van de percentages wordt groter dan 100%', 'De middelpuntshoek wordt onmogelijk te meten', 'Het veroorzaakt geen enkele misleiding'],
        'Door het 3D-perspectief lijkt de sector aan de voorkant dikker en groter, wat in reclames vaak wordt gebruikt om het marktaandeel te overdrijven.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Op de horizontale as van een lijndiagram staan met gelijke tussenruimte de jaartallen \'2015, 2020, 2021, 2022\'. Wat is het probleem met deze schaalverdeling?',
        'De tijdstappen op de horizontale as zijn ongelijk (eerst 5 jaar, daarna 1 jaar), wat de helling van de lijn vertekent',
        ['Er zijn te weinig jaartallen voor een lijndiagram', 'De jaren moeten omgekeerd vanaf 2022 worden geordend', 'Dit is helemaal juist en geen probleem'],
        'De horizontale as van een lijndiagram moet gelijke tijdstappen hebben, anders geeft de helling de groeisnelheid niet eerlijk weer.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Een samengesteld staafdiagram heeft blauwe en rode staven, maar er is geen \'legenda\' en geen eenheid op de verticale as. Welk probleem krijgt de lezer hierdoor?',
        'Je kunt niet zien wat de blauwe en rode staven voorstellen en in welke eenheid de gegevens zijn uitgedrukt',
        ['Je kunt niet zien welke staaf hoger is', 'De breedte van de staven is zeker fout', 'Je kunt geen rekenmachine gebruiken'],
        'Een volledig diagram moet een titel, aslabels (met eenheid) en (bij samengestelde diagrammen) een legenda hebben.', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Om het jaarlijkse bezoekersaantal van vijf grote attracties in Hongkong (tussen 120 000 en 480 000) weer te geven, welk diagram kies je het best?',
        'Een staafdiagram waarbij één vakje 50 000 of 100 000 voorstelt', ['Een beelddiagram waarbij één symbool 1 bezoeker voorstelt', 'Een staafdiagram waarbij één vakje 10 bezoekers voorstelt', 'Een cirkeldiagram zonder schaalverdeling'],
        'Bij grote aantallen gebruik je een staafdiagram met een passende schaalverdeling (zoals één vakje = 50 000 bezoekers).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Op de verticale as van een staafdiagram staan van onder naar boven op gelijke afstanden de getallen \'0, 10, 20, 50, 100\'. Wat is hier fout aan?',
        'De stapgrootte op de verticale as is niet gelijk (ongelijke schaalverdeling)',
        ['De verticale as mag niet bij 0 beginnen', 'De hoogste waarde mag niet boven de 50 liggen', 'Op de horizontale as staat geen 0'],
        'Elk gelijk vakje op de verticale as moet dezelfde waarde hebben (bijv. elk vakje = 20), anders raken de staafverhoudingen volledig vertekend.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Bekijk het staafdiagram hieronder waarvan de verticale as bij 80 begint: de staaf van Merk A (96 punten) is 4 keer zo hoog als die van Merk B (84 punten), maar hoeveel procent scoort Merk A in werkelijkheid hoger dan Merk B? (Rond af op een heel getal)',
        'Ongeveer 14% (in werkelijkheid maar 12 punten hoger)', ['300% (4 keer)', '400%', '12%'],
        'Visuele valkuil! De staven zijn 16 vakjes vs. 4 vakjes hoog (lijkt 4 keer zo groot), maar de echte waarden zijn 96 vs. 84: dat is (96 − 84) ÷ 84 × 100% ≈ 14.3% hoger!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Merk A', 'Merk B', 'Merk C'], [96, 84, 88], 80, 100, 'Score'), trap: 'Afgekapte verticale as: visuele factor vs. echte toename' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'De winst van een bedrijf is dit jaar 2 keer zo groot als vorig jaar. Op een poster staat voor dit jaar een vierkante geldzak waarvan elke zijde 2 keer zo lang is. Hoeveel keer zo groot lijkt de winst door de oppervlakte?',
        '4 keer', ['2 keer', '3 keer', '8 keer'],
        'Als de zijden 2 keer zo lang worden, wordt de oppervlakte 2 × 2 = 4 keer zo groot! Een figuur vergroten in plaats van meer figuren te tekenen overdrijft het verschil enorm.',
        { mode: 'mc', trap: 'Lengte en breedte verdubbelen maakt de oppervlakte 4 keer zo groot' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'In een krant staan de verkooplijndiagrammen van Winkel A en Winkel B naast elkaar: bij A is elk vakje op de verticale as 10 stuks en bij B is elk vakje 100 stuks. De lijnen lopen even steil. Welke winkel groeit sneller?',
        'Winkel B groeit veel sneller (elk vakje is 10 keer zo groot als bij Winkel A)',
        ['Beide winkels groeien precies even snel', 'Winkel A groeit sneller', 'Niet te vergelijken'],
        'Controleer bij het vergelijken van twee diagrammen altijd eerst de verticale schaalverdeling! Bij dezelfde helling is de groei van Winkel B (100 per vakje) 10 keer zo groot als die van Winkel A (10 per vakje)!',
        { mode: 'mc', trap: 'Bij verschillende schaalverdelingen mag je hellingen niet direct vergelijken' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Een reclame voor nieuwe frisdrank beweert: \'Maar liefst 80% van de inwoners vindt ons merk het lekkerst!\' In de kleine lettertjes staat dat er maar 5 mensen zijn ondervraagd (waarvan 4 werknemers van het bedrijf). Wat is het grote probleem met dit onderzoek?',
        'De steekproef is veel te klein en eenzijdig, en vertegenwoordigt niet alle inwoners',
        ['4 ÷ 5 is niet gelijk aan 80%', 'Je mag de uitkomst niet als percentage weergeven', '6 mensen ondervragen zou genoeg zijn'],
        'Hoewel 4/5 = 80% rekenkundig klopt, is een steekproef van maar 5 mensen — en dan vooral eigen personeel — niet representatief. Dat is misleidende statistiek!',
        { mode: 'mc', trap: 'Misleiding door te kleine en eenzijdige steekproef' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Bij een enquête met meerdere keuzes zijn de uitkomsten: lezen 60%, sporten 55%, muziek 45% (totaal 160%). Waarom kun je deze gegevens niet in een cirkeldiagram zetten?',
        'Omdat meerdere keuzes een totaal boven 100% geven, terwijl alle sectoren van een cirkeldiagram samen precies 100% moeten zijn',
        ['Omdat er minder dan 4 keuzes zijn', 'Omdat een percentage niet groter mag zijn dan 50%', 'Omdat je eerst alles door 2 moet delen'],
        'Een cirkeldiagram werkt alleen voor enkele keuzes die samen precies 100% zijn; voor gegevens met meerdere keuzes gebruik je een staafdiagram!',
        { mode: 'mc', trap: 'Bij meerkeuze boven 100% is een cirkeldiagram niet toegestaan' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Hoe pas je een misleidend staafdiagram waarvan de verticale as bij 50 begint het meest direct aan tot een eerlijk staafdiagram?',
        'Laat de verticale as bij 0 beginnen met een gelijke schaalverdeling',
        ['Geef alle staven dezelfde kleur', 'Verwissel de horizontale en verticale as', 'Verwijder de staaf met de kleinste waarde'],
        'Een staafdiagram moet met de staaflengte de getalsverhouding eerlijk weergeven; de verticale as moet bij 0 beginnen en gelijke stapjes hebben.',
        { mode: 'mc', trap: 'Manier om een misleidend diagram met een afgeknotte verticale as te corrigeren' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Een bijlesinstituut drukt het onderstaande staafdiagram af met de slogan: "Na gebruik van dit lesmateriaal schieten de cijfers drie keer omhoog!". Leg op basis van de werkelijke gegevens (eerst 82 punten, nu 88 punten) uit waarom de reclame misleidend is en bereken hoeveel punten de stijging in werkelijkheid bedraagt.',
        'De verticale as begint bij 80 en overdrijft de hoogte; de echte stijging is slechts 6 punten (ongeveer 7.3%)',
        ['De schaalverdeling op de verticale as klopt helemaal, het is echt 3 keer gestegen', 'De stijging is in werkelijkheid 24 punten', 'De tijdstappen op de horizontale as kloppen niet, het is juist 6 punten gedaald'],
        'De staafhoogte gaat van 2 naar 8 hokjes en lijkt 4 keer zo hoog, maar dat is een visuele truc door bij 80 te beginnen; de echte stijging is maar 88 − 82 = 6 punten (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Voor gebruik', 'Na gebruik', 'Doel'], [82, 88, 90], 80, 92, 'Gemiddelde'), trap: 'Overdreven reclame ontmaskeren met echte cijfers' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Koppel het best passende diagram aan de volgende drie onderzoeken (alleen punten als alles goed is): (A) De trend van het aantal geslaagden op school in de afgelopen 10 jaar; (B) Het percentage leerlingen uit groep 8 dat naar de middelbare school in verschillende wijken gaat; (C) Het aantal geleende boeken door jongens en meisjes in vier klassen van groep 8.',
        '(A) Lijndiagram, (B) Cirkeldiagram, (C) Samengesteld staafdiagram',
        ['(A) Staafdiagram, (B) Lijndiagram, (C) Cirkeldiagram', '(A) Cirkeldiagram, (B) Staafdiagram, (C) Lijndiagram', '(A) Lijndiagram, (B) Samengesteld staafdiagram, (C) Cirkeldiagram'],
        'Tijdstrend → lijndiagram; deel van het geheel in procenten → cirkeldiagram; dubbele vergelijking (jongens/meisjes) per groep → samengesteld staafdiagram.',
        { mode: 'mc', trap: 'Drie diagramsoorten combineren (alleen punten als alles goed is)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
