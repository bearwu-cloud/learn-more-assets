(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Lengte ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Uitsparing breedte ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">diepte ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Middelpunt', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Noord</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Aantal') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Reken eerst uit: ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', en voeg daarna weer 1 nul toe aan het einde van het product, wat geeft: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Uitsplitsen per cijfer (onder elkaar): ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; opgeteld geeft dit ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', plus ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', samen ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Het tiental is 0 (0 keer elk getal is 0), vergeet niet de onthouden waarde van de eenheden op te tellen: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Reken eerst uit: ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', en voeg daarna weer 2 nullen toe, wat geeft: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Welk van de volgende getallen ligt het dichtst bij de schatting van \'' + a + ' × ' + b + '\'?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', de schatting is ongeveer ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Als je \'' + a + ' × ' + b + '\' onder elkaar uitrekent en je vermenigvuldigt met het cijfer van de tientallen \'' + tens + '\' keer ' + a + ', welke som reken je dan eigenlijk uit?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Het cijfer van de tientallen van de vermenigvuldiger ' + tens + ' staat voor ' + (tens * 10) + ', dus het tweede deelproduct is ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Handig rekenen: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Reken eerst uit: ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', daarna × ' + pack[2] + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'De school heeft ' + q + ' sets ' + item + ' besteld, elke set kost ' + p + ' dollar. Hoeveel dollar moet je samen betalen?',
        tot + ' euro', [(tot + p) + ' euro', (tot - q) + ' euro', (p + q) + ' euro'],
        'Totaalprijs = ' + p + ' × ' + q + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'In de aula staan ' + rows + ' rijen stoelen met in elke rij ' + seats + ' stoelen. Hoeveel stoelen staan er in totaal in de aula?',
        tot + ' stickers', [(rows + seats) + ' stickers', (tot + seats) + ' stickers', (tot - rows) + ' stickers'],
        'Totaal = ' + seats + ' × ' + rows + ' = ' + tot + ' stuks.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Als je een willekeurig getal van twee cijfers vermenigvuldigt met een ander getal van twee cijfers, uit hoeveel cijfers kan het product dan bestaan?',
        'Drie of vier cijfers', ['Altijd drie cijfers', 'Altijd vier cijfers', 'Twee of drie cijfers'],
        'Kleinste: 10 × 10 = 100 (drie cijfers); grootste: 99 × 99 = 9801 (vier cijfers), dus het kunnen alleen drie of vier cijfers zijn.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Bereken met het viervakkenmodel ' + a + ' × ' + b + ': splits ' + a + ' in (' + a1 + ' + ' + a2 + '), splits ' + b + ' in (' + b1 + ' + ' + b2 + '). Wat is de totale som van de vier vakken?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'De vier vakken zijn respectievelijk ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (vergeet de twee kruisvakken niet!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 keer', '1000'],
        [50, 60, '3 keer', '3000'],
        [125, 80, '4 getallen', '10000'],
        [250, 40, '4 getallen', '10000']
      ]);
      return H.mkQ(2, 'Hoeveel "nullen" heeft het product van "' + pack[0] + ' × ' + pack[1] + '\' eindigt op hoeveel nullen (\'0\')? (Let op: vermenigvuldigen kan extra nullen opleveren!)',
        pack[2], ['1 munt', '2 munten', '5 getallen'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', met aan het eind ' + pack[2] + ' nullen (tel niet alleen de nullen van de twee factoren zelf!).',
        { mode: 'mc', trap: 'Vermenigvuldigen van factoren levert een extra nul aan het eind op' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Elke dag oefen je met het schrijven van ' + perDay + ' Chinese tekens, en je oefent ' + weeks + ' weken achter elkaar. Hoeveel tekens heb je in totaal geschreven?',
        tot + ' appels', [(perDay * weeks) + ' appels', (perDay * weeks * 5) + ' appels', (tot + perDay) + ' appels'],
        '1 week = 7 dagen, ' + weeks + ' weken = ' + days + ' dagen; in totaal geschreven: ' + perDay + ' × ' + days + ' = ' + tot + ' tekens.',
        { mode: 'fill', trap: 'Verborgen gegeven (1 week = 7 dagen)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['eiertaartje', 'brood', 'appel', 'sinaasappel']);
      return H.mkQ(2, 'Hoeveel rechte zijden heeft een ' + snack + ' kost ' + price + ' euro. Tante Anna koopt \'anderhalf dozijn\'. Hoeveel euro moet zij in totaal betalen?',
        ans + ' euro', [(price * 12) + ' euro', (price * 6) + ' euro', (price * 15) + ' euro'],
        '\'Anderhalf dozijn\' = 12 + 6 = 18 stuks; totaalprijs = ' + price + ' × 18 = ' + ans + ' euro.',
        { mode: 'fill', trap: 'Verborgen gegeven (anderhalf dozijn = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Het huis van Daan is ' + dist + ' meter van school. Hij loopt elke dag naar school en weer terug (\'heen en terug\'). In ' + days + ' schooldagen — hoeveel meter heeft hij in totaal gelopen?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Dagelijkse afstand heen en terug = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' dagen in totaal gelopen: ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' meter (vergeet niet × 2 te doen!).',
        { mode: 'fill', trap: 'Vergeten heen en terug met 2 te vermenigvuldigen' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'In de boekwinkel kost elke encyclopedie ' + pBook + ' euro en elke schooltas kost ' + pBag + ' euro. De bibliotheek koopt alleen ' + books + ' encyclopedieën. Hoeveel euro moet er in totaal betaald worden?',
        ans + ' euro', [(ans + pBag) + ' euro', (books * pBag) + ' euro', (books * (pBook + pBag)) + ' euro'],
        'De prijs van de schooltas is overbodige informatie; totaalprijs = ' + pBook + ' × ' + books + ' = ' + ans + ' euro.',
        { mode: 'fill', trap: 'Afleiding door overbodige informatie' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Toen Emma \'' + a + ' × 12\' uitrekende, las ze per ongeluk 21 in plaats van 12. Hoeveel groter is haar uitkomst dan het juiste antwoord?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Ze rekende (21 - 12) = 9 keer ' + a + ' te veel, dus het is ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Verkeerde vermenigvuldiger gelezen en verschil zoeken' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Vraagstuk met berekening) Een toegangskaartje voor het pretpark kost voor volwassenen ' + pAdult + ' euro per persoon en voor kinderen ' + pKid + ' euro per persoon. 2 leraren nemen ' + name + ' en ' + friends + ' leerlingen mee naar het pretpark. Hoeveel euro moeten alle personen samen betalen voor de toegangskaartjes?',
        tot + ' euro', [(friends * pKid + adults * pAdult) + ' euro', (kids * pKid) + ' euro', ((kids + adults) * pKid) + ' euro'],
        'Totaal aantal kinderen = ' + name + ' (1 persoon) + ' + friends + ' leerlingen = ' + kids + ' personen! Berekening: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' euro.',
        { mode: 'word', trap: 'Hoofdpersoon en N leerlingen (hoofdpersoon + 1 vergeten mee te tellen)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Denkvraag) Gebruik de cijferkaartjes \'' + pack[0] + '\' elk één keer om twee getallen van twee cijfers te maken en ze te vermenigvuldigen. Wat is het grootste product dat je kunt krijgen?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Zet de twee grootste cijfers vooraan; hoe dichter de twee getallen bij elkaar liggen, hoe groter het product: ' + bestExpr + ' = ' + best + ' (vergelijk de twee mogelijkheden door de eenheden om te wisselen: ' + pack[2] + ' en ' + pack[3] + ', en neem de grootste: ' + best + ')。',
        { mode: 'word', trap: 'Voor het grootste product moet het verschil tussen beide getallen zo klein mogelijk zijn' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Streep aan het eind van het deeltal en de deler allebei één 0 weg: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', dus het quotiënt is ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Splits ' + d + ' afronden naar een tiental om de uitkomst te schatten, controleer ' + d + ' × ' + q + ' = ' + n + ', het quotiënt is ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Deel eerst de eerste twee cijfers door ' + d + ' voor het tiental van het quotiënt en haal daarna de eenheden naar beneden om verder te delen: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' = (geef het quotiënt en de rest)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', rest = ' + n + ' − ' + (d * q) + ' = ' + r + ' (de rest moet kleiner zijn dan de deler ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Bereken: ' + n + ' ÷ ' + d + ' = (let op: als het bij de eenheden niet past, schrijf dan een 0 in het quotiënt!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Na het tiental ' + (q / 10) + ' in het quotiënt is de rest bij de eenheden ' + r + ' kleiner dan de deler ' + d + ' , dus moet er een 0 bij de eenheden komen, dat geeft ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Bepaal zonder cijferend te delen uit hoeveel cijfers het quotiënt van \'' + n + ' ÷ ' + d + '\' bestaat.',
        '1 cijfer', ['2 cijfers', '3 cijfers', '4 cijfers'],
        'De eerste twee cijfers van het deeltal ' + Math.floor(n / 10) + ' is kleiner dan de deler ' + d + ' zijn te klein om bij de tientallen minstens 1 keer te delen, dus het quotiënt heeft één cijfer.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Als je deelt door \'' + d + '\', rond je ' + d + ' vaak naar beneden af op ' + (Math.floor(d / 10) * 10) + ' om het quotiënt te schatten. Wat moet je doen als de schatting keer de deler groter is dan het deeltal?',
        'De schatting met 1 verlagen', ['De schatting met 1 verhogen', 'De rest bij het quotiënt optellen', 'Opnieuw rekenen door naar boven af te ronden'],
        'Door naar beneden af te ronden maak je de deler kleiner, waardoor de eerste schatting te groot kan zijn. Als het product te groot is, verlaag je het quotiënt met 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Een getal gedeeld door ' + d + ', het quotiënt is ' + q + ', en de rest is ' + r + '. Wat is dit deeltal?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Deeltal = deler × quotiënt + rest = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'In de som \'□ ÷ ' + d + ' = 15 … ★\', wat is de grootst mogelijke waarde voor de rest ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'De rest moet kleiner zijn dan de deler, dus de grootste rest = deler - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Een fabriek heeft ' + tot + ' maancakes gemaakt. In elke doos gaan ' + perBox + ' maancakes. Hoeveel dozen kunnen er precies worden gevuld?',
        boxes + ' pakjes', [(boxes + 1) + ' pakjes', (boxes - 1) + ' pakjes', (boxes + 10) + ' pakjes'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' dozen.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Meester Van Dijk kocht ' + qty + ' stuks ' + item + ' en betaalde in totaal ' + tot + ' euro. Wat is de gemiddelde prijs per ' + item + '?',
        price + ' euro', [(price + 2) + ' euro', (price - 2) + ' euro', (qty) + ' euro'],
        'Prijs per stuk = ' + tot + ' ÷ ' + qty + ' = ' + price + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Aan de schoolreis doen in totaal ' + people + ' leerlingen en leerkrachten mee. In één bus passen maximaal ' + cap + ' personen. Hoeveel bussen moeten er minstens worden gehuurd?',
        need + ' taxi\'s', [full + ' taxi\'s', (need + 1) + ' taxi\'s', rem + ' taxi\'s'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taxi\'s) … ' + rem + ' (kinderen); voor de overige ' + rem + ' personen is er nog 1 extra bus nodig (naar boven afronden), in totaal ' + full + ' + 1 = ' + need + ' bussen.',
        { mode: 'fill', trap: 'Omgaan met rest: naar boven afronden (minstens nodig)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Prijs per ' + item + ' kost ' + price + ' euro. Het budget voor de sportdag is ' + budget + ' euro. Hoeveel stuks kun je maximaal kopen van ' + item + '?',
        q + ' stuks', [(q + 1) + ' stuks', rem + ' stuks', (q - 1) + ' stuks'],
        budget + ' ÷ ' + price + ' = ' + q + ' (stuks), rest ' + rem + ' (euro); het restbedrag is niet genoeg voor nog een stuk (naar beneden afronden), dus maximaal ' + q + ' stuks.',
        { mode: 'fill', trap: 'Restlogica: naar beneden afronden (maximaal te kopen)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Bereken handig: \'' + n + ' ÷ ' + d + '\'. Wat zijn het quotiënt en de rest? (Let op de rest!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Als je bij het deeltal en de deler allebei één 0 wegstreept, blijft het quotiënt gelijk (nog steeds ' + q + '), maar de rest wordt 10 keer zo klein. Je moet er dus weer één 0 achter zetten, dus de rest is ' + r + ' (niet ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Vergeten een 0 terug te zetten bij de rest na het wegstrepen van nullen' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'De bakkerij heeft ' + tot + ' koekjes gebakken. In één pot gaan ' + box + ' koekjes. Hoeveel koekjes moeten er minstens nog bij worden gebakken om alle koekjes precies in volle potten te verpakken zonder rest?',
        need + ' koekjes', [rem + ' koekjes', (full + 1) + ' koekjes', (box + rem) + ' koekjes'],
        tot + ' ÷ ' + box + ' = ' + full + ' (potten), rest ' + rem + ' (koekjes); voor de laatste pot ontbreken er nog ' + box + ' − ' + rem + ' = ' + need + ' koekjes.',
        { mode: 'fill', trap: 'Rest aanvullen (deler min rest)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Om ervoor te zorgen dat het quotiënt bij het driecijferige getal \'□ ' + mid + '8 ÷ ' + d + '\' een [tweecijferig getal] is, welk cijfer moet je dan minstens in het vakje □ invullen?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Voor een quotiënt van twee cijfers moeten de eerste twee cijfers \'□ ' + mid + '\' groter dan of gelijk zijn aan ' + d + '. Als je ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' invult, is dat te klein om te delen; je moet dus minstens invullen: ' + minDigit + '!',
        { mode: 'fill', trap: 'Grenswaarde voor het aantal cijfers van het quotiënt (eenheden vergeten te vergelijken)' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'In de schoolbibliotheek zijn er ' + a + ' voorleesboeken. Dat is precies ' + k + ' keer zoveel als informatieboeken. Hoeveel informatieboeken zijn er?',
        b + ' boeken', [(a * k) + ' boeken', (a - k) + ' boeken', (b + 2) + ' boeken'],
        'Het aantal voorleesboeken is ' + k + ' keer zoveel als het aantal informatieboeken. Om het kleinere aantal informatieboeken te vinden, moet je delen: ' + a + ' ÷ ' + k + ' = ' + b + ' boeken.',
        { mode: 'fill', trap: 'Omgekeerd veelvoud foutief vermenigvuldigd' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Verhaaltjessom met berekening) Een boerderij heeft ' + tot + ' sinaasappels; als er telkens ' + perBox + ' sinaasappels per kist verpakt (elke kist kost ' + pBox + ' euro). De overgebleven sinaasappels worden los verkocht (per stuk ' + pOne + ' euro). Hoeveel euro is de totale opbrengst als alles wordt verkocht?',
        rev + ' euro', [(boxes * pBox) + ' euro', ((boxes + 1) * pBox) + ' euro', (tot * pOne) + ' euro'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (kisten), rest ' + rem + ' (stuks); totale opbrengst = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' euro.',
        { mode: 'word', trap: 'Rest apart verkopen om de totale opbrengst te berekenen' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Verhaaltjessom met berekening) Supermarkt A verkoopt ' + n1 + ' pakken melk voor ' + tot1 + ' euro. Supermarkt B verkoopt ' + n2 + ' pakken van dezelfde melk voor ' + tot2 + ' euro. Welke supermarkt is gemiddeld goedkoper per pak, en hoeveel euro goedkoper?',
        'Supermarkt B, 2 euro goedkoper per pak', ['Supermarkt A, 2 euro goedkoper per pak', 'Supermarkt B, 4 euro goedkoper per pak', 'Bij beide supermarkten is de prijs gelijk'],
        'Supermarkt A per pak = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' euro; Supermarkt B per pak = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' euro; Supermarkt B is per pak goedkoper met ' + p1 + ' − ' + p2 + ' = 2 euro.',
        { mode: 'word', trap: 'Vergelijk altijd de stuksprijs en nooit direct de totaalprijs' });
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
      return H.mkQ(1, n + ' : wat is het ' + k + ' e veelvoud?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Het ' + k + ' e veelvoud = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Noteer voor ' + pack[0] + ' \'alle delers\' (alleen punten als alles klopt):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zoek met een regenboogschema alle paren die ' + pack[0] + ' precies delen, en vergeet 1 en het getal zelf niet: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Het cijfer ' + n + ' : hoeveel verschillende delers heeft dit getal?',
        fs.length + ' appels', [(fs.length - 1) + ' appels', (fs.length + 1) + ' appels', (fs.length - 2) + ' appels'],
        n + ' heeft als delers: ' + fs.join(', ') + ', dat geeft in totaal ' + fs.length + ' appels.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Welk van de volgende getallen is van ' + n + ' een veelvoud?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', zonder rest, dus ' + good + ' is ' + n + ' (een veelvoud daarvan).', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Welk van de volgende getallen is van ' + n + ' een deler?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (komt precies uit), dus ' + good + ' is ' + n + ' (een deler daarvan).', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Het getal ' + n + ' : wat zijn respectievelijk de \'grootste deler\' en het \'kleinste veelvoud\'?',
        'Allemaal ' + n, ['1 en ' + n, n + ' en ' + (2 * n), '1 en ' + (2 * n)],
        'De kleinste deler van elk positief geheel getal is 1, en de grootste deler is het getal zelf (' + n + '); het kleinste veelvoud is ook het getal zelf (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Omdat ' + a + ' × ' + b + ' = ' + prod + ', welke van de volgende uitspraken is \'juist\'?',
        prod + ' is ' + a + ' (een veelvoud daarvan), ' + a + ' is ' + prod + ' (een deler daarvan)',
        [a + ' is ' + prod + ' (een veelvoud daarvan), ' + prod + ' is ' + a + ' (een deler daarvan)',
         prod + ' is ' + a + ' en ' + b + ' (een deler daarvan)',
         a + ' is ' + b + ' (een veelvoud daarvan)'],
        'Onthoud de regel: \'Het grote getal is een veelvoud van het kleine getal, het kleine getal is een deler van het grote getal.\'', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Welk van de volgende getallen is een veelvoud van 2 (een even getal)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Getallen die eindigen op 0, 2, 4, 6 of 8 zijn een veelvoud van 2; alleen ' + even + ' klopt.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Welk van de volgende getallen is \'deelbaar door 5\'?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Getallen die eindigen op 0 of 5 zijn een veelvoud van 5, ' + good + ' klopt.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Bepaal zonder te delen, met de cijfersom, welk van de volgende getallen een \'veelvoud van 3\' is:',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Als de som van de cijfers deelbaar is door 3, is het getal een veelvoud van 3: ' + good + ' : de cijfersom hiervan is deelbaar door 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Van 1 tot en met ' + limit + ' , hoeveel getallen zijn er van ' + n + ' een veelvoud?',
        cnt + ' appels', [(cnt - 1) + ' appels', (cnt + 1) + ' appels', (cnt + 2) + ' appels'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', dus zijn er in totaal ' + cnt + ' appels.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Splits ' + n + ' gelijke vierkante kaartjes zonder tussenruimte aan elkaar legt tot een rechthoek (draaien telt niet als een nieuwe vorm, dus 2×6 en 6×2 zijn hetzelfde), op hoeveel verschillende manieren kan dat?',
        pairs + ' manieren', [(pairs * 2) + ' manieren', (pairs + 1) + ' manieren', (pairs - 1) + ' manieren'],
        'Het aantal manieren is gelijk aan het aantal delerparen van ' + n + ' (in totaal ' + getFactors(n).length + ' delers, dat vormt ' + pairs + ' paren), dus ' + pairs + ' manieren.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Een geheim getal is tegelijk van ' + k + ' een deler, en van ' + k + ' een veelvoud. Wat is dit geheime getal?',
        String(k), ['1', String(2 * k), String(k * k)],
        'De grootste deler en het kleinste veelvoud van een getal zijn allebei het getal zelf, dus het enige getal dat aan beide voldoet is ' + k + '!',
        { mode: 'fill', trap: 'Grootste deler is gelijk aan kleinste veelvoud' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Het getal ' + n + ' : hoeveel verschillende delers heeft dit getal? (Let op de dubbele deler ' + s + ' × ' + s + '!)',
        fs.length + ' appels', [(fs.length + 1) + ' appels', (fs.length - 1) + ' appels', (fs.length + 2) + ' appels'],
        n + ' heeft als delers: ' + fs.join(', ') + '. Omdat ' + s + ' × ' + s + ' = ' + n + '，' + s + ' maar één keer meetelt, is er een oneven aantal (' + fs.length + ' ) delers!',
        { mode: 'fill', trap: 'Bij een kwadraat telt de dubbele deler maar één keer mee' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Wat is het \'kleinste ' + (ask3 ? 'Wo' : 'twee') + ' cijferige getal\' dat tegelijk een veelvoud is van 2, 3 en 5?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Een veelvoud van zowel 2 als 5 eindigt altijd op 0; als het ook deelbaar is door 3, is het een veelvoud van 30, en het kleinste ' + (ask3 ? 'Het driecijferige getal is 120' : 'Het tweecijferige getal is 30') + '。',
        { mode: 'fill', trap: 'Een gemeenschappelijk veelvoud van 2/3/5 eindigt altijd op 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'typt in ' + lo + ' tot en met ' + hi + ' : wat is de som van alle veelvouden van ' + n + ' ?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'De juiste veelvouden zijn ' + list.join(', ') + ', som = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Begin-/eindgetal vergeten of aantal i.p.v. som gegeven' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Welke uitspraak over het aantal delers van het getal \'1\' is juist?',
        '1 heeft maar 1 deler (namelijk 1 zelf)', ['1 heeft 2 delers', '1 heeft geen enkele deler', '1 is geen deler van andere gehele getallen'],
        '1 heeft maar 1 deler; bovendien is 1 de kleinste deler van alle positieve gehele getallen.', { mode: 'mc', trap: 'Onjuiste aanname dat elk getal minstens 2 delers heeft' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Noteer alle getallen die zowel ' + pack[0] + ' een deler, en van ' + pack[1] + ' -veelvouden zijn (alleen punten als alles juist is):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Zoek eerst alle delers van ' + pack[0] + ' en selecteer daarna de getallen die deelbaar zijn door ' + pack[1] + ' : ' + pack[2] + ' (vergeet ' + pack[1] + ' en ' + pack[0] + ' zelf niet!).',
        { mode: 'mc', trap: 'Filteren op dubbele voorwaarde (inclusief begin- en eindgetal zelf)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Denkvraag) Het driecijferige getal \'' + d1 + '□' + d2 + '\' is een veelvoud van 3. Welk cijfer kun je maximaal in het vakje □ invullen? Hoeveel cijfers zijn er in totaal mogelijk?',
        'Maximaal ' + maxX + ', dat geeft in totaal ' + cands.length + ' appels',
        ['Maximaal ' + (maxX - 3) + ', dat geeft in totaal ' + (cands.length - 1) + ' appels', 'Maximaal 9, in totaal 3', 'Maximaal ' + maxX + ', dat geeft in totaal ' + (cands.length - 1) + ' appels'],
        'Som van de cijfers = ' + d1 + ' + ' + d2 + ' + □ moet een veelvoud van 3 zijn; mogelijk zijn ' + cands.join(', ') + ', maximaal ' + maxX + ', dat geeft in totaal ' + cands.length + ' mogelijkheden (let op: 0 mag ook op de plek van de tientallen!).',
        { mode: 'mc', trap: '0 vergeten te tellen op de plek van de tientallen' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Rekenvraag) In de gymles zijn er ' + tot + ' leerlingen. De leraar wil ze in gelijke groepjes verdelen van 4 t/m 10 leerlingen per groepje, zonder dat er iemand overblijft. Op hoeveel verschillende manieren kan dat?',
        valid.length + ' manieren', [(valid.length + 1) + ' manieren', (valid.length - 1) + ' manieren', getFactors(tot).length + ' manieren'],
        'Het aantal leerlingen per groep moet een deler zijn van ' + tot + ' ; de delers tussen 4 en 10 (inclusief) zijn: ' + valid.join(', ') + ', dus zijn er in totaal ' + valid.length + ' manieren.',
        { mode: 'word', trap: 'Groepsindeling met delers binnen een gegeven bereik' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Bepaal van ' + pack[0] + ' en ' + pack[1] + ' de grootste gemene deler (ggd):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' en ' + pack[1] + ' hebben als grootste gemene deler ' + h + ' (reken niet per ongeluk het kgv uit!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Bepaal van ' + pack[0] + ' en ' + pack[1] + ' het kleinste gemene veelvoud (kgv):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' en ' + pack[1] + ' : het eerste gelijke veelvoud is ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Noteer voor ' + pack[0] + ' en ' + pack[1] + ' alle gemene delers (alleen punten als alles juist is):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Zoek eerst de ggd; alle delers van de ggd zijn samen alle gemene delers: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Noteer voor ' + pack[0] + ' en ' + pack[1] + ' de eerste drie gemene veelvouden (alleen punten als alles juist is):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Alle gemene veelvouden zijn veelvouden van het kgv (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Gegeven: ' + bg + ' is ' + sm + ' : wat zijn dan van ' + sm + ' en ' + bg + ' respectievelijk de ggd en het kgv?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Als het grote getal een veelvoud is van het kleine getal: het kleine getal is de ggd (' + sm + '), het grote getal is het kgv (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' en ' + pack[1] + ' respectievelijk de ggd en het kgv?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' en ' + pack[1] + ' hebben geen gemene deler groter dan 1 (onderling ondeelbaar), dus ggd = 1 en kgv = product van beide getallen = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Tussen 1 en 100, ' + pack[0] + ' en ' + pack[1] + ' : wat is het grootste gemene veelvoud?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', grootste gemene veelvoud = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Het kleinste gemene veelvoud (kgv) van twee getallen is ' + l + '. Wat is het ' + k + ' e gemene veelvoud van deze twee getallen?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Het ' + k + ' e gemene veelvoud = kgv × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'De grootste gemene deler (ggd) van twee getallen A en B is ' + h + '. Hoeveel gemene delers hebben A en B in totaal?',
        fs.length + ' appels', [(fs.length - 1) + ' appels', (fs.length + 1) + ' appels', '1 munt'],
        'Alle gemene delers van twee getallen zijn de delers van hun ggd (' + h + '): ' + fs.join(', ') + ', in totaal ' + fs.length + ' appels.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Bus A vertrekt elke ' + pack[0] + ' minuten en bus B elke ' + pack[1] + ' minuten. Beide bussen vertrekken om 8:00 uur \'s ochtends tegelijk. Na hoeveel minuten vertrekken ze op z\'n vroegst weer tegelijk?',
        pack[2] + ' minuten', [H.gcd(pack[0], pack[1]) + ' minuten', (pack[0] + pack[1]) + ' minuten', (pack[2] * 2) + ' minuten'],
        'Om te weten wanneer ze weer tegelijk vertrekken, bereken je het kgv(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minuten.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Een rood en een blauw lint zijn respectievelijk ' + pack[0] + ' cm en ' + pack[1] + ' cm lang. Beide linten moeten in gelijke stukken worden geknipt zonder rest. Wat is de maximale lengte van elk stuk in cm?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Voor de maximale lengte van elk stuk bereken je de ggd(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Welke uitspraak geldt altijd voor twee willekeurige positieve gehele getallen?',
        'De kleinste gemene deler is altijd 1 en er is geen grootste gemene veelvoud',
        ['Het grootste gemene veelvoud is altijd het product van beide getallen', 'Het kleinste gemene veelvoud is altijd kleiner dan de grootste gemene deler', 'De twee getallen hebben zeker geen gemene deler 1'],
        '1 is een deler van elk getal, dus de kleinste gemene deler is altijd 1; veelvouden gaan oneindig door, dus er is geen grootste gemene veelvoud.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Twee houten latjes van respectievelijk ' + pack[0] + ' cm en ' + pack[1] + ' cm worden in zo lang mogelijke, gelijke stukken gezaagd (zonder rest). Hoeveel stukken krijg je in totaal? (Let op: er wordt gevraagd naar het aantal stukken!)',
        seg + ' stukken', [pack[2] + ' stukken', (pack[0] / pack[2]) + ' stukken', (pack[1] / pack[2]) + ' stukken'],
        'Maximale lengte per stuk = ggd(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; totaal aantal stukken = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' stukken (geef niet alleen de ggd als antwoord!).',
        { mode: 'fill', trap: 'Fout bij ggd-vraagstuk: lengte per stuk gegeven i.p.v. totaal aantal stukken' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Klok A luidt elke ' + pack[0] + ' minuten en klok B elke ' + pack[1] + ' minuten. Beide klokken luiden tegelijk om 8:00 uur \'s ochtends. Hoe laat luiden ze de volgende keer weer tegelijk?',
        '\'s ochtends ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minuten; 8:00 + ' + pack[2] + ' minuten = ' + pack[3] + '。',
        { mode: 'mc', trap: 'kgv omrekenen naar kloktijd met urenovergang' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Met rechthoekige stickers van ' + pack[1] + ' cm lang en ' + pack[0] + ' cm (lengte en breedte) leg je zonder overlap het kleinst mogelijke vierkant. Hoeveel stickers heb je minimaal nodig?',
        blocks + ' stickers', [side + ' stickers', ((side / pack[0]) + (side / pack[1])) + ' stickers', (blocks * 2) + ' stickers'],
        'Kleinste zijde van het vierkant = kgv(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; voor de lengte zijn ' + (side / pack[1]) + ' stickers nodig, voor de breedte ' + (side / pack[0]) + ' stickers, in totaal ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' stickers (niet de zijde ' + side + '!)。',
        { mode: 'fill', trap: 'Bij kgv-vierkant vergeten lengte- en breedte-aantal te vermenigvuldigen' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'De meester verdeelt ' + pack[0] + ' snoepjes en ' + pack[1] + ' koekjes eerlijk over het grootst mogelijke aantal kinderen, zodat er niets overblijft. Hoeveel snoepjes en koekjes krijgt elk kind samen in totaal?',
        each + ' stuks', [kids + ' stuks', (pack[0] / kids) + ' stuks', (pack[1] / kids) + ' stuks'],
        'Grootst aantal kinderen = ggd(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' kinderen; elk kind krijgt ' + (pack[0] / kids) + ' snoepjes + ' + (pack[1] / kids) + ' koekjes = ' + each + ' stuks.',
        { mode: 'fill', trap: 'Gevraagd naar totaal aantal stuks per kind, niet aantal kinderen' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'In een zak zitten meer dan 10 knikkers. Of je ze nu eerlijk verdeelt over ' + pack[0] + ' kinderen of over ' + pack[1] + ' kinderen, er blijft steeds 1 knikker over. Hoeveel knikkers zitten er minimaal in de zak?',
        ans + ' stippen', [pack[2] + ' stippen', (pack[2] - 1) + ' stippen', (pack[0] * pack[1] + 1) + ' stippen'],
        'Bereken eerst het kgv(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', en tel daar de 1 overgebleven knikker bij op: ' + ans + ' stippen.',
        { mode: 'fill', trap: 'Restprobleem vereist kgv + rest' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Getal A is ' + pack[0] + ', de grootste gemene deler van A en B is ' + pack[2] + ' en het kleinste gemene veelvoud is ' + pack[3] + '. Wat is getal B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Gebruik de eigenschap \'A × B = ggd × kgv\': B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Onbekend getal terugrekenen (product = ggd × kgv)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Rekenvraag) Daan gaat elke ' + pack[0] + ' dagen naar de bibliotheek en Emma gaat elke ' + pack[1] + ' dagen naar de bibliotheek. Op ' + startDay + ' mei gingen ze samen naar de bibliotheek. Op welke datum in mei treffen ze elkaar daar weer?',
        'mei ' + nextDay + ' e', ['mei ' + pack[2] + ' e', 'mei ' + (startDay + pack[0] + pack[1]) + ' e', 'mei ' + (nextDay - 1) + ' e'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' dagen; vanaf ' + startDay + ' mei plus ' + pack[2] + ' dagen = ' + nextDay + ' mei (antwoord niet meteen ' + pack[2] + ' mei zonder de begindatum op te tellen: ' + startDay + '!)。',
        { mode: 'word', trap: 'Bij datumberekening vergeten de begindatum op te tellen' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Rekenvraag) Een rechthoekig vel gekleurd papier van ' + pack[0] + ' cm lang en ' + pack[1] + ' cm wordt zonder rest geknipt in zo groot mogelijke, gelijke vierkanten. Hoeveel vierkanten kun je in totaal uitknippen?',
        cnt + ' stickers', [side + ' stickers', ((pack[0] / side) + (pack[1] / side)) + ' stickers', (cnt * 2) + ' stickers'],
        'Maximale zijde van het vierkant = ggd(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; in de lengte passen ' + (pack[0] / side) + ' stuks, in de breedte ' + (pack[1] / side) + ' stuks, in totaal ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' stuks.',
        { mode: 'word', trap: 'Grootste vierkanten uit rechthoek knippen (ggd, dan aantal)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Eerst vermenigvuldigen en delen, dan optellen en aftrekken: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Bereken: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Reken eerst de deling uit: ' + b + ' ÷ ' + d + ' = ' + q + ', en reken daarna ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Bereken: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Reken eerst tussen de haakjes: ' + a + ' + ' + b + ' = ' + (a + b) + ', daarna × ' + c + ' geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Bereken: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Reken eerst tussen de haakjes: ' + a + ' − ' + b + ' = ' + (a - b) + ', en deel daarna door ' + d + ' geeft ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Bereken: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Reken eerst beide vermenigvuldigingen uit: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Volgens de distributieve eigenschap is (' + a + ' + ' + b + ') × ' + c + ' gelijk aan welke van de volgende sommen?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Distributieve eigenschap: elke term binnen de haakjes moet apart worden vermenigvuldigd met ' + c + ', oftewel ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Slim rekenen met de distributieve eigenschap: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Haal de gemeenschappelijke factor buiten haakjes: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Slim rekenen met de distributieve eigenschap: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Haal de gemeenschappelijke factor buiten haakjes: ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Reken handig met de verdeeleigenschap: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Splits ' + k + ' splitsen in (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Reken handig met de verdeeleigenschap: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Splits ' + k + ' schrijven als (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Handig rekenen: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Twee getallen na elkaar aftrekken is gelijk aan hun som aftrekken: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Je koopt ' + qty + ' schrijfsets; elke set bevat een schrift van ' + p1 + ' euro en een pen van ' + p2 + ' euro. Hoeveel euro kost dit in totaal? (Schrijf de berekening met haakjes)',
        tot + ' euro', [(p1 + p2 * qty) + ' euro', (p1 * qty + p2) + ' euro', (tot + p2) + ' euro'],
        'Som: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' euro.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Handig rekenen: ' + a + ' × 99 + ' + a + ' = (let op: de ' + a + ' is gelijk aan ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Verborgen ×1-term bij de verdeeleigenschap' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Bereken: ' + a + ' ÷ ' + b + ' × ' + c + ' = (let op: vermenigvuldigen en delen gaan van links naar rechts!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Vermenigvuldigen en delen zijn gelijkwaardig en gaan van links naar rechts: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', daarna × ' + c + ' geeft ' + ans + ' (je mag niet eerst vermenigvuldigen en dan pas delen!).',
        { mode: 'fill', trap: 'Bij vermenigvuldigen en delen van links naar rechts ten onrechte eerst rechts vermenigvuldigd' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Optellen en aftrekken zijn gelijkwaardig en gaan van links naar rechts: ' + a + ' − ' + b + ' = ' + (a - b) + '; tel er daarna ' + c + ' geeft ' + ans + ' (zet + ' + c + ' niet per ongeluk binnen de haakjes na het minteken waardoor het min wordt!).',
        { mode: 'fill', trap: 'a - b + c ten onrechte opvatten als a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Bij welke van de volgende sommen zijn de linker- en rechterkant NIET aan elkaar gelijk? (Let op: de deler mag je niet splitsen!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, maar 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50; beide zijn helemaal niet gelijk!',
        { mode: 'mc', trap: 'Verdeeleigenschap ten onrechte op de deler toegepast' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Handig rekenen bij herhaald delen: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Achter elkaar delen door twee getallen is gelijk aan delen door hun product: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Bij herhaald delen de delers aftrekken of eerst het achterste deel uitrekenen' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Daan had eerst ' + tot + ' euro, gaf aan boeken ' + spent + ' euro uit en verdeelde het overgebleven geld gelijk over ' + days + ' dagen als zakgeld. Welke berekening geeft op de juiste manier het zakgeld per dag?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Je moet eerst het restbedrag berekenen (zet de aftrekking tussen haakjes) en daarna delen door ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Haakjes vergeten in de samengestelde som (verkeerde som levert 0 punten op)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Verhaalsom met één som, gebruik verplicht haakjes) ' + name + ' Je hebt 200 euro bij je en koopt kleurpotloden van ' + q + ' dozen koekjes van ' + p + ' euro. Het overgebleven geld verdeel je gelijk onder 2 zusjes. Hoeveel euro krijgt elk zusje?',
        each + ' euro', [rem + ' euro', (paid - p * q / 2) + ' euro', (each + 5) + ' euro'],
        'Berekening: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' euro.',
        { mode: 'word', trap: 'Je moet haakjes gebruiken (anders deel je eerst voordat je aftrekt)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Uitdaging) Reken slim zonder cijferen, gebruik de verdeeleigenschap: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Splits ' + (2 * c) + ' × ' + halfB + ' herschrijven als ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; neem daarna als gemeenschappelijke factor ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Na omzetten van veelvouden de verdeeleigenschap toepassen' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Welke van de volgende breuken is een \'echte breuk\'?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'Bij een echte breuk is de teller kleiner dan de noemer (waarde kleiner dan 1); alleen ' + n + '/' + d + ' klopt.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Welke van de volgende breuken is een \'onechte breuk\'?',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'Bij een onechte breuk is de teller groter dan of gelijk aan de noemer (waarde ≥ 1), dus ' + n + '/' + d + ' is een onechte breuk.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Zet het gemengd getal \'' + w + ' en ' + r + '/' + d + '\' om naar een onechte breuk:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Teller = geheel getal × noemer + oorspronkelijke teller = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + '; de noemer blijft gelijk, dus je krijgt ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Zet de onechte breuk \'' + num + '/' + d + '\' om naar een gemengd getal:',
        w + ' en ' + r + '/' + d, [(w - 1) + ' en ' + (r + d) + '/' + d, r + ' en ' + w + '/' + d, (w + 1) + ' en ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + '; het quotiënt is het gehele getal en de rest is de teller, dus je krijgt ' + w + ' en ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Zet de onechte breuk \'' + num + '/' + d + '\' om naar een heel getal:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (geen rest), precies gelijk aan het hele getal ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Schrijf het hele getal \'' + w + '\' als een onechte breuk met noemer ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', dus ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' en ' + r + '/' + d + '\' bestaat uit hoeveel keer 1/' + d + '?',
        cnt + ' appels', [(w + r) + ' appels', (w * d) + ' appels', r + ' appels'],
        'Zet eerst om naar de onechte breuk ' + cnt + '/' + d + ', dus in totaal ' + cnt + ' keer 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' en ' + r + '/' + d + '\' is gelijk aan welke van de volgende sommen?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Een gemengd getal betekent het hele getal \'plus\' de echte breuk, namelijk ' + w + ' + ' + r + '/' + d + ' (niet vermenigvuldigen!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'De onechte breuk \'' + num + '/' + d + '\' ligt tussen welke twee opeenvolgende hele getallen?',
        w + ' en ' + (w + 1), [(w - 1) + ' en ' + w, (w + 1) + ' en ' + (w + 2), '0 en 1'],
        num + '/' + d + ' = ' + w + ' en ' + r + '/' + d + ', groter dan ' + w + ' en kleiner dan ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Vergelijk de grootte: \'' + w + ' en ' + r + '/' + d + '\' en \'' + rightNum + '/' + d + '\', welk getal is groter?',
        rightNum + '/' + d + ' is groter', [w + ' en ' + r + '/' + d + ' is groter', 'Allebei gelijk', 'Niet te vergelijken'],
        w + ' en ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Zet de onechte breuk \'' + num + '/' + d + '\' om naar een gemengd getal en vereenvoudig:',
        w + ' 1/2', [w + ' en ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' en ' + half + '/' + d + ', vereenvoudigd geeft dat ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Splits ' + a + ' pizza\'s worden eerlijk verdeeld over ' + d + ' leerlingen. Hoeveel pizza krijgt elke leerling? (Antwoord als gemengd getal)',
        w + ' en ' + r + '/' + d + ' koekjes', [d + '/' + a + ' koekjes', (w + 1) + ' koekjes', w + ' en ' + d + '/' + r + ' koekjes'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' en ' + r + '/' + d + ' koekjes.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Wat is de juiste uitspraak van de breuk \'' + d + '/' + d + '\' is wat voor soort breuk?',
        'Onechte breuk', ['Echte breuk', 'Gemengd getal', 'Noch een echte, noch een onechte breuk'],
        'Een onechte breuk heeft een teller die groter dan of [gelijk aan] de noemer is (waarde ≥ 1), dus ' + d + '/' + d + ' (= 1) is een onechte breuk!',
        { mode: 'mc', trap: 'Teller gelijk aan noemer ten onrechte als echte breuk gezien' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Als \'a/' + d + '\' de grootste echte breuk is en \'b/' + d + '\' de kleinste onechte breuk is (a en b zijn positieve hele getallen), bereken dan a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Teller van de grootste echte breuk a = ' + (d - 1) + '; teller van de kleinste onechte breuk b = ' + d + ' (denk niet per ongeluk dat het ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Bij de kleinste onechte breuk ten onrechte d + 1 als teller genomen' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Leen 1 van het hele getal ' + w + ' en schrijf het als breuk: ' + w + ' = ' + (w - 1) + ' □/' + d + ', welk getal moet er in het vakje □?',
        String(d), [String(w), '1', String(d - 1)],
        'De geleende 1 = ' + d + '/' + d + ', dus ' + w + ' = ' + (w - 1) + ' en ' + d + '/' + d + '。',
        { mode: 'fill', trap: '1 lenen en herschrijven met gelijke teller en noemer' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Lenen en herschrijven: \'' + w + ' en ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + '\', welk getal moet er op de plaats van □ staan?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Leen 1 van het hele getal als ' + d + '/' + d + ', en tel daar de oorspronkelijke ' + r + '/' + d + ' geeft ' + newR + '/' + d + ' bij op (tel geen 10 op!).',
        { mode: 'fill', trap: 'Bij lenen van 1 bij een gemengd getal ten onrechte 10 opgeteld' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Zet de volgende vier getallen van [klein naar groot]: 2, 9/5, 1 3/5, 11/5 (alleen punten als alles goed is):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Zet alles om naar gelijknamige onechte breuken: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; van klein naar groot is dat 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Breuken in verschillende vormen vergelijken en ordenen' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Zet het onjuist geschreven gemengd getal \'' + w + ' en ' + extra + '/' + d + '\' om naar een standaard gemengd getal (het breukdeel moet een vereenvoudigde echte breuk zijn):',
        trueW + ' en ' + trueR + '/' + d,
        [w + ' en ' + trueR + '/' + d, (trueW + 1) + ' en ' + trueR + '/' + d, trueW + ' en ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', plus het hele getal ' + w + ' geeft ' + trueW + ' en ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Onecht breukdeel overdragen naar het hele getal' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Denkvraag) De onechte breuk \'' + num + '/' + d + '\': hoeveel keer \'1/' + d + '\' moet je er minstens bij optellen om het eerstvolgende hele getal te krijgen? Welk heel getal is dat?',
        'Tel er ' + need + ' bij op, dat wordt het hele getal ' + nextW,
        ['Tel er ' + r + ' bij op, dat wordt het hele getal ' + nextW, 'Tel er ' + need + ' bij op, dat wordt het hele getal ' + w, 'Tel er ' + (need + d) + ' bij op, dat wordt het hele getal ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' en ' + r + '/' + d + ', en tot het volgende hele getal ' + nextW + ' ontbreekt nog ' + need + '/' + d + ', oftewel ' + need + ' keer 1/' + d + '。',
        { mode: 'mc', trap: 'Aanvullen tot het volgende hele getal' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Redactiesom) Leg ' + kg + ' kg rijst wordt eerlijk verdeeld over ' + bags + ' zakken. Hoeveel kg weegt elke zak? (Antwoord als vereenvoudigd gemengd getal)',
        ans + ' kilogram', [H.frac(bags, kg) + ' kilogram', Math.floor(kg / bags) + ' kilogram', (Math.floor(kg / bags) + 1) + ' kilogram'],
        'Bewerking: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (vergeet niet te vereenvoudigen!).',
        { mode: 'word', trap: 'Deling omzetten naar een vereenvoudigd gemengd getal' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'De rechthoek hieronder is in gelijke delen verdeeld. Welk deel van de hele figuur is gekleurd? (Vereenvoudig zo ver mogelijk)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'De figuur heeft ' + pack[0] + ' gelijke delen, gekleurd zijn er ' + pack[1] + ' delen, dus ' + pack[1] + '/' + pack[0] + ', vereenvoudigd is dat ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Breuk uitbreiden: ' + n + '/' + d + ' = □/' + (d * k) + ', welk getal moet er in het vakje □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'De noemer gaat van ' + d + ' keer ' + k + ' naar ' + (d * k) + ', dus de teller ook keer ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Breuk uitbreiden: ' + n + '/' + d + ' = ' + (n * k) + '/□, welk getal moet er op de plaats van □ staan?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'De teller is vermenigvuldigd met ' + k + ', dus de noemer wordt ook vermenigvuldigd met ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Vereenvoudig de breuk \'' + nn + '/' + dd + '\' zo ver mogelijk:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Deel teller en noemer allebei door de ggd ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Welke van de volgende breuken is \'al zo ver mogelijk vereenvoudigd\'?',
        base, ['6/9', '8/12', '10/15'],
        base + ' heeft als enige gemeenschappelijke deler van teller en noemer 1 en kan niet verder worden vereenvoudigd; de andere drie wel.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Welke van de volgende breuken is gelijkwaardig aan \'' + base[0] + '/' + base[1] + '\'?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Vermenigvuldig teller en noemer allebei met ' + k + ' geeft ' + eq + ' (tel nooit bij teller en noemer hetzelfde getal op!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Maak de gelijkwaardige breuk af: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + '. Welk getal hoort er in □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'wordt omsloten door ' + n + '/' + d + ' uitgebreid met factor ' + k2 + ' keer: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 is groter', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 is groter', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 is groter', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 is groter', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Vergelijk door gelijknamig maken: "' + pack[0] + '\' en \'' + pack[1] + '\', welk getal is groter?',
        pack[2], [pack[2] === pack[0] + ' is groter' ? pack[1] + ' is groter' : pack[0] + ' is groter', 'Allebei gelijk', 'Niet te vergelijken'],
        'Vergelijk door gelijknamig maken: ' + pack[3] + ', dus ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Zet het gemengd getal \'' + w + ' en ' + (base[0] * k) + '/' + (base[1] * k) + '\' zo ver mogelijk:',
        w + ' en ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' en ' + base[0] + '/' + base[1], w + ' en ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' en ' + base[0] + '/' + base[1]],
        'Deel bij het vereenvoudigen alleen de teller en noemer van de breuk door ' + k + ', het hele getal ' + w + ' blijft gelijk, dat geeft ' + w + ' en ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Schrijf \'' + (base[0] * k) + '/' + (base[1] * k) + '" zo ver mogelijk vereenvoudigd:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'De ggd van teller en noemer is ' + k + ', deel beide door ' + k + ' geeft ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'Klas 4A heeft in totaal ' + tot + ' leerlingen, waarvan er ' + part + ' een bril dragen. Welk deel van de klas draagt een bril? (Vereenvoudig zo ver mogelijk)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' vereenvoudigd geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Als je bij de echte breuk "2/3" bij de teller en noemer [allebei 2 optelt], wordt het "4/5". Wat gebeurt er met de waarde van de breuk?',
        'Wordt groter', ['Blijft gelijk', 'Wordt kleiner', 'Wordt 2 keer zo groot'],
        'Voor een gelijkwaardige breuk moet je "vermenigvuldigen", niet "optellen"! 2/3 = 10/15 en 4/5 = 12/15; hetzelfde positieve getal optellen maakt een echte breuk groter.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Als je bij de breuk "' + n + '/' + d + '" bij de teller ' + addN + ' optelt, hoeveel moet je dan bij de noemer [optellen] om de waarde van de breuk gelijk te houden?',
        String(addD), [String(addN), String(d * k), String(k)],
        'De teller gaat van ' + n + ' naar ' + (n + addN) + ' (keer ' + k + ' ), dus de noemer moet ook keer ' + k + ' naar ' + (d * k) + ', dus plus ' + (d * k) + ' − ' + d + ' = ' + addD + ' (tel niet ook ' + addN + '!)。',
        { mode: 'fill', trap: 'Teller verhoogd: bepaal verhoging noemer (eerst vermenigvuldigingsfactor)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minuten', '1 uur', '3/4', '45/60', '9/20', '4/5'],
        ['40 minuten', '1 uur', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '" is welk deel van "' + pack[1] + '"? (Moet zo ver mogelijk worden vereenvoudigd)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Zet eerst om naar dezelfde eenheid en vereenvoudig daarna: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Eenheden omrekenen en breuk vereenvoudigen' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Welke van de volgende breuken ligt tussen "' + pack[0] + '\' en \'' + pack[1] + '"?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Maak beide breuken gelijknamig, dan zie je meteen dat de breuk ertussen gelijk is aan ' + pack[2] + '。',
        { mode: 'mc', trap: 'Breuk tussen twee breuken vinden door gelijknamig maken' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Zet "2/3, 5/8, 7/12" in volgorde van [groot naar klein] (alleen punten als alles goed is):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Maak gelijknamig op noemer 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, dus 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Drie ongelijknamige breuken ordenen (gelijknamig maken)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Bekijk de afbeelding. Welk deel van de hele figuur is [wit (niet gekleurd)]? (Vereenvoudig zo ver mogelijk; let op: er wordt naar het witte deel gevraagd!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Er zijn ' + (pack[0] - pack[1]) + ' witte delen, dat is van het geheel ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (geef niet per ongeluk het gekleurde deel ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Vraag naar het witte (ongekleurde) deel' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Zet de onechte breuk \'' + (base[0] * k) + '/' + (base[1] * k) + '" zo ver mogelijk en schrijf als gemengd getal:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 1/' + base[1]],
        'Deel eerst beide door ' + k + ' geeft ' + base[0] + '/' + base[1] + ', en schrijf dan als gemengd getal: ' + base[2] + '。',
        { mode: 'fill', trap: 'Vergeten onechte breuk om te zetten naar gemengd getal of te vereenvoudigen' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Denkvraag) Een breuk is na vereenvoudigen gelijk aan "' + base[0] + '/' + base[1] + '", en de som van de oorspronkelijke teller en noemer is ' + sum + '. Wat was de oorspronkelijke breuk?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'De som van teller en noemer van de vereenvoudigde breuk is ' + (base[0] + base[1]) + '; de vermenigvuldigingsfactor = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; oorspronkelijke breuk = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Oorspronkelijke breuk terugvinden via som en verhouding' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Redactiesom) Ieder krijgt een even grote pizza. ' + p[0] + ' at 3/4 pizza, ' + p[1] + ' at 9/12 pizza en Sem at 5/6 pizza. Wie heeft het meest gegeten? Welke twee hebben evenveel gegeten?',
        'Sem het meest; ' + p[0] + ' en ' + p[1] + ' evenveel',
        [p[1] + ' het meest; ' + p[0] + ' en Sem evenveel', p[0] + ' het meest; alle drie verschillend', 'Alle drie hebben evenveel gegeten'],
        'Gelijknamig maken op 12: 3/4 = 9/12 (dus ' + p[0] + ' en ' + p[1] + ' hebben evenveel), en 5/6 = 10/12 is het grootst, dus Sem at het meest!',
        { mode: 'mc', trap: 'Gelijkwaardige breuken herkennen en drie waarden vergelijken' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Bereken: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (vereenvoudig zo ver mogelijk)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Bij gelijknamige breuken optellen blijft de noemer gelijk en tel je de tellers op: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Bereken: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (vereenvoudig zo ver mogelijk)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Bereken: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Zet 1 om naar ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (antwoord als zo ver mogelijk vereenvoudigd gemengd getal)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'De tellers opgeteld geven ' + (a + b) + '/' + d + ', geschreven als vereenvoudigd gemengd getal is dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Bereken: ' + w1 + ' en ' + a + '/' + d + ' + ' + w2 + ' en ' + b + '/' + d + ' = (vereenvoudig zo ver mogelijk)',
        ans, [(w1 + w2) + ' en ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Hele getallen bij elkaar optellen, breuken bij elkaar optellen: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Bereken: ' + w1 + ' en ' + a + '/' + d + ' + ' + w2 + ' en ' + b + '/' + d + ' = (antwoord als zo ver mogelijk vereenvoudigd gemengd getal)',
        ans, [(w1 + w2) + ' en ' + (a + b) + '/' + d, (w1 + w2) + ' en ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'De gehele getallen geven ' + (w1 + w2) + ', de breuken geven ' + (a + b) + '/' + d + ' (1 hele erbij optellen!), herleiden en vereenvoudigen geeft ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Bereken: ' + w1 + ' en ' + a + '/' + d + ' − ' + w2 + ' en ' + b + '/' + d + ' = (vereenvoudig zo ver mogelijk)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'De gehele getallen van elkaar aftrekken geeft ' + (w1 - w2) + ', de tellers van elkaar aftrekken geeft ' + (a - b) + '/' + d + ', na vereenvoudigen geeft dit ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' en ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Bereken: ' + w1 + ' − ' + w2 + ' en ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' en ' + r + '/' + d, (w1 - w2) + ' en ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' en ' + r + '/' + d],
        'Splits ' + w1 + ' wordt gesplitst in ' + (w1 - 1) + ' en ' + d + '/' + d + ', daarna min ' + w2 + ' en ' + r + '/' + d + ' = ' + ans + ' (vergeet niet 1 hele te lenen!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (antwoord als zo ver mogelijk vereenvoudigd gemengd getal)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Bereken: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (vereenvoudig zo ver mogelijk)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Reken van links naar rechts: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Het rode touw is ' + w1 + ' en ' + a + '/' + d + ' m, het blauwe touw is ' + w2 + ' en ' + b + '/' + d + ' m lang. Hoe lang zijn de twee touwen samen in meters? (Vereenvoudig zo ver mogelijk)',
        ans + ' m', [(w1 + w2) + ' 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'In de fles zit ' + w + ' en ' + r + '/' + d + ' L sinaasappelsap. Nadat er ' + drink + '/' + d + ' L van gedronken is, hoeveel liter sinaasappelsap blijft er over?',
        w + ' en ' + (r - drink) + '/' + d + ' liter', [(w - 1) + ' en ' + (r - drink) + '/' + d + ' liter', w + ' en ' + (r + drink) + '/' + d + ' liter', (r - drink) + '/' + d + ' liter'],
        w + ' en ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' en ' + (r - drink) + '/' + d + ' liter.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Bereken: ' + w1 + ' en ' + a + '/' + d + ' − ' + w2 + ' en ' + b + '/' + d + ' = (let op: als de teller te klein is om af te trekken, moet je 1 hele lenen!)',
        ans, [(w1 - w2) + ' en ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Teller ' + a + ' ＜ ' + b + ', dus leen 1 hele: ' + w1 + ' en ' + a + '/' + d + ' = ' + (w1 - 1) + ' en ' + (a + d) + '/' + d + ', minus ' + w2 + ' en ' + b + '/' + d + ' geeft ' + ans + ' (draai het niet om door ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Aftrekken met gemengde getallen: tellers niet omdraaien bij lenen' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Bereken: ' + wTot + ' − (' + wSub + ' en ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Reken eerst tussen haakjes uit = ' + wSub + ' en ' + (b + c) + '/' + d + ', en trek dat af van ' + wTot + ' (met lenen), dat geeft ' + ans + '。',
        { mode: 'fill', trap: 'Minteken voor haakjes fout uitgewerkt (teken niet omgekeerd)' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Bereken: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (let op: reken niet eerst ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Optellen en aftrekken zijn gelijkwaardig en gaan van links naar rechts: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + '; tel er daarna ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Optellen en aftrekken: niet eerst rechts optellen' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' heeft een schooltas van ' + w1 + ' en ' + a + '/' + d + ' kg; vergeleken met de schooltas van ' + p[1] + ' is die [zwaarder] met 1 ' + b + '/' + d + ' kg. Voor ' + p[1] + ' geldt: hoeveel kg weegt de schooltas? (Vereenvoudig zo ver mogelijk)',
        ans + ' kilogram', [H.mixedFrac(w1 * d + a + d + b, d) + ' kilogram', H.mixedFrac(diffN + d, d) + ' kilogram', (w1 - 1) + ' 1/4 kg'],
        p[0] + ' is zwaarder, dus ' + p[1] + ' is lichter; gebruik aftrekken: ' + w1 + ' en ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' kg (laat je door \'zwaarder\' niet verleiden om op te tellen!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken bij \'zwaarder\': aftrekken met lenen' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Een touw van ' + orig + ' m lint: eerst knip je er ' + u1 + '/' + d + ' m af, en daarna nog eens ' + u2 + '/' + d + ' m. Hoeveel meter blijft er over? (Vereenvoudig zo ver mogelijk)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 2/3 m'],
        'In totaal afgeknipt: 10/6 = 1 2/3 m; er blijft over: ' + orig + ' - 1 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Twee breuken achter elkaar aftrekken met lenen en vereenvoudigen' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Handig rekenen: ' + w1 + ' en ' + a + '/' + d + ' − ' + w2 + ' en ' + b + '/' + d + ' + ' + w3 + ' en ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Handig groeperen tot een geheel getal: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Volgorde wisselen voor een heel getal, daarna aftrekken met lenen' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Redactiesom) De inhoud van een lege emmer is ' + cap + ' L. Mama giet er eerst ' + w1 + ' en ' + a + '/' + d + ' L water in, en daarna nog ' + w2 + ' en ' + b + '/' + d + ' L water. Hoeveel liter water moet er nog bij om de emmer precies vol te maken? (Schrijf de berekening met haakjes en vereenvoudig zo ver mogelijk)',
        ans + ' liter', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' liter', H.mixedFrac(remN + d, d) + ' liter', H.mixedFrac(remN + 2, d) + ' liter'],
        'Bewerking: ' + cap + ' − (' + w1 + ' en ' + a + '/' + d + ' + ' + w2 + ' en ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' liter.',
        { mode: 'word', trap: 'Optellen tussen haakjes, aftrekken met lenen en vereenvoudigen' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Redactiesom) Een touw van ' + w1 + ' en ' + a + '/' + d + ' m en een touw van ' + w2 + ' en ' + b + '/' + d + ' m worden aan elkaar geknoopt. Voor de knoop is in totaal ' + knot + '/' + d + ' m nodig. Hoe lang is het samengeknoopte touw in totaal in meters? (Vereenvoudig zo ver mogelijk)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Bewerking: ' + w1 + ' en ' + a + '/' + d + ' + ' + w2 + ' en ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (vergeet niet de lengte van de knoop af te trekken!).',
        { mode: 'word', trap: 'Touw aan elkaar knopen: lengte van de knoop aftrekken' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['nul', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'zeven', '八', 'negen'];
      var wRead = w >= 10 ? ('T ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' komma ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' komma ' + ch[d1] + ' T ' + ch[d2];
      return H.mkQ(1, 'Het decimaal getal "' + w + '.' + d1 + d2 + '\'?',
        ans, [bad1, wRead + ' komma nul ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' komma ' + wRead],
        'Cijfers achter de komma moet je één voor één voorlezen (niet als tientallen): je leest het als "' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'Welk cijfer staat in het decimaal getal "' + a + '.' + b + c + '" op de plaats van de tienden?',
        String(b), [String(c), String(a), '0'],
        'Het 1e cijfer rechts van de punt zijn de tienden, dus het is het cijfer ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'Welk cijfer staat in het decimaal getal "' + a + '.' + b + c + '\', welke waarde heeft het cijfer \'' + c + '\' heeft welke waarde?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' staat bij de honderdsten (2e plaats achter de punt) en staat voor ' + c + ' keer 0.01, oftewel 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'wordt omsloten door ' + t + ' tientallen, ' + u + ' eenheden, ' + d1 + ' keer 0.1 en ' + d2 + ' keer 0.01: welk getal is dit?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Schrijf onder elkaar volgens de plaatswaarde: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Welk van de volgende decimale getallen is gelijk aan "' + w + '.' + d1 + '"?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Een "0" aan het einde van een decimaal getal toevoegen of weglaten verandert de waarde niet (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); maar een 0 ertussen zetten verandert de waarde wel!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Schrijf het decimaal getal "' + w + '.' + d1 + ' 00" zo eenvoudig mogelijk:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Laat de overbodige nullen aan het einde weg, dan krijg je ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Schrijf het decimaal getal "' + pack[0] + '" als vereenvoudigde breuk:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' als breuk schrijven en vereenvoudigen geeft ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Schrijf \'' + dollars + ' dollar ' + cents + ' cent" als decimaal getal in euro (met twee decimalen):',
        ans + ' euro', [dollars + '.' + cents + ' euro', (dollars + cents / 10).toFixed(2) + ' euro', (dollars * 10 + cents / 10).toFixed(2) + ' euro'],
        '1 euro = 100 cent, ' + cents + ' cent = ' + (cents / 100).toFixed(2) + ' euro, dus samen ' + ans + ' euro.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Schrijf \'' + m + ' m ' + cm + ' cm" als decimaal getal in m:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m, samen ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Vergelijk \'' + x + '\' en \'' + y + '", welk decimaal getal is groter?',
        x + ' is groter', [y + ' is groter', 'Beide zijn even groot', 'Niet te vergelijken'],
        'Vergelijk eerst de tienden: ' + x + ' = ' + x + ' 0, het cijfer van de tienden ' + a + ' ＞ ' + b + ', dus ' + x + ' is groter (denk niet dat meer cijfers automatisch groter betekent!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Het decimaal getal "' + w + '.' + d1 + d2 + '" bestaat in totaal uit hoeveel keer 0.01?',
        cnt + ' appels', [d2 + ' appels', (d1 * 10 + d2) + ' appels', (cnt * 10) + ' appels'],
        '1 = 100 keer 0.01, 0.1 = 10 keer 0.01, dus in totaal ' + cnt + ' keer 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Een getal bestaat uit ' + w + ' eenheden en ' + c + ' keer 0.01: hoe schrijf je dat als decimaal getal?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Als er geen cijfer bij de tienden staat, moet je een 0 invullen als plaatsvervanger: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Bij welk van de volgende decimale getallen "verandert" de waarde als je alle nullen ("0") weghaalt?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' heeft een 0 bij de tienden (in het midden), en als je die weghaalt wordt het ' + w + '.' + d + ', dus de waarde wordt groter! Bij de andere drie staan alle nullen aan het einde.',
        { mode: 'mc', trap: 'Een 0 in het midden mag je niet weglaten, alleen nullen aan het einde' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Schrijf \'' + c + ', ' + a + ', ' + d + ', ' + b + '\' in volgorde van [klein naar groot] (alleen punten als alles goed is):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Splits ' + c + ' vul aan met een nul als ' + c + ' 0, vergelijk cijfer voor cijfer en je krijgt ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Foutief denken dat 1 decimaal kleiner is dan 2 decimalen' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'In de finale van de 100 m sprint: ' + p[0] + ' liep ' + t2 + ' seconden, ' + p[1] + ' liep ' + t1 + ' seconden, ' + p[2] + ' liep ' + t3 + ' seconden. Wie is de kampioen?',
        p[1], [p[0], p[2], p[0] + ' en ' + p[1] + ' Gedeelde eerste plaats'],
        'Hoe korter de looptijd, hoe sneller! 13.85 < 13.90 < 14.02, dus ' + p[1] + ' is de kampioen (kies niet per ongeluk het grootste getal!).',
        { mode: 'mc', trap: 'Bij een race geldt: kortere tijd is sneller' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Hoeveel "getallen met twee decimalen" liggen er tussen "0.5" en "0.6" (exclusief 0.5 en 0.6)?',
        '9 getallen', ['0 vlakken', '10 getallen', 'Oneindig veel'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59: dat zijn precies 9 getallen met twee decimalen (zonder limiet op het aantal decimalen zijn het er oneindig veel).',
        { mode: 'mc', trap: 'Aantal getallen met 2 decimalen (9, niet 0 of 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Schrijf \'' + m + ' m ' + cm + ' cm" geschreven als decimaal getal in m: wat is het juiste antwoord?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m; bij de tienden moet een 0 staan, dus je krijgt ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m is ' + m + ' m ' + (cm * 10) + ' centimeter!).',
        { mode: 'mc', trap: 'Vergeten een 0 bij de tienden te zetten bij cm naar m' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Welk cijfer staat in het decimaal getal "' + d + '.0' + d + '": hoeveel keer zo groot is de "' + d + '" bij de eenheden als de "' + d + '" bij de honderdsten?',
        '100 keer', ['10 keer', '1000 keer', '1 keer'],
        'De eenheden staan voor ' + d + ' en de honderdsten staan voor 0.0 ' + d + '; dat scheelt twee plaatsen (10 × 10), dus het is 100 keer zo groot!',
        { mode: 'mc', trap: 'Twee plaatswaarden verschil is 100 keer, niet 10 keer' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Denkvraag) Gebruik de cijferkaarten "0, 3, 5, 8" en de decimale punt elk één keer om het "kleinste getal met twee decimalen groter dan 3" te maken. Welk getal is dit?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Het moet een getal met "twee decimalen" zijn (precies twee cijfers achter de punt) en alle vier kaarten moeten gebruikt worden, dus het gehele deel heeft twee cijfers. Om groter dan 3 en zo klein mogelijk te zijn, neem je 30 voor het gehele deel en 58 achter de punt: 30.58 (3.058 heeft drie decimalen en voldoet niet!).',
        { mode: 'mc', trap: 'Precies twee decimalen en alle 4 kaarten gebruiken' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Redactiesom) Bij het verspringen vanuit stand: ' + p[0] + ' sprong 1.65 m, ' + p[1] + ' sprong 1.7 m, ' + p[2] + ' sprong 1 m 68 cm. Zet de 1e, 2e en 3e plaats op volgorde van hoog naar laag (alleen punten als alles goed is):',
        p[1] + ' (1e), ' + p[2] + ' (2e), ' + p[0] + ' (3e)',
        [p[2] + ' (1e), ' + p[0] + ' (2e), ' + p[1] + ' (3e)', p[0] + ' (1e), ' + p[2] + ' (2e), ' + p[1] + ' (3e)', p[1] + ' (1e), ' + p[0] + ' (2e), ' + p[2] + ' (3e)'],
        'Zet alles om naar meter: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (hoe verder de sprong, hoe hoger de plaats!).',
        { mode: 'mc', trap: 'Eenheden gelijk maken en vergelijken door 0 aan te vullen' });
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
      return H.mkQ(1, 'Bereken: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Zet de punten recht onder elkaar en tel op: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Bereken: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Zet de punten onder elkaar en tel cijfer voor cijfer op; laat een eventuele 0 aan het einde weg en je krijgt ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Bereken: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Zet de punten onder elkaar; bij te weinig tienden leen je 1 van de eenheden: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Bereken: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Zet de punten onder elkaar en trek af met lenen, dan krijg je ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' = (let op: lijn de punten uit, niet de laatste cijfers!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Splits ' + a + ' schrijf je als ' + a.toFixed(2) + ' met de punten onder elkaar optellen: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Bereken: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Bij een heel getal staat de decimale punt rechts van de eenheden (' + a + '.00); lijn uit en tel op, dan krijg je ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' kocht voor ' + p1.toFixed(1) + ' euro een ' + i1 + ' en voor ' + p2.toFixed(1) + ' euro een ' + i2 + '. Hoeveel dollar moet ze samen betalen?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' euro.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Hoogte ' + h1.toFixed(2) + ' m, ' + p[1] + ' Hoogte ' + h2.toFixed(2) + ' m. ' + p[0] + ' is ten opzichte van ' + p[1] + ' hoeveel m langer?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Handig rekenen: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Vul eerst ' + a + ' + ' + c + ' aan tot 10 en tel er dan ' + b + ' geeft ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Bereken: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (laat de overbodige 0 aan het einde weg)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', en zonder de 0 aan het einde krijg je ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Handig rekenen: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Twee getallen achter elkaar aftrekken = de som van beide getallen aftrekken: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Welk heel getal ligt het dichtst bij "' + a + ' + ' + b + '"?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', dus de som is ongeveer ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Bereken: ' + a + ' − ' + b.toFixed(2) + ' = (let op: vul .00 aan en leen achter elkaar!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Je moet ' + a + ' aanvullen tot ' + a + '.00 en dan aftrekken: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (vaak gemaakte fout: de decimalen zomaar overnemen zonder te lenen!).',
        { mode: 'fill', trap: 'Heel getal min decimaal: vergeten .00 aan te vullen en te lenen' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Bereken: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (vergeet niet eerst een 0 bij de honderdsten van het aftrektal aan te vullen!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Splits ' + a.toFixed(1) + ' schrijven als ' + a.toFixed(2) + ' en daarna aftrekken met lenen: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '1 decimaal min 2 decimalen: vergeten 0 bij de honderdsten aan te vullen' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Er zijn ' + a.toFixed(1) + ' euro, vergeleken met ' + p[1] + '\' minder\' met ' + diff.toFixed(2) + ' euro. ' + p[1] + ' heeft hoeveel euro?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' is ten opzichte van ' + p[1] + ' minder, dus ' + p[1] + ' heeft er meer, dus optellen: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' euro (zie je "minder", trek dan niet zomaar af!).',
        { mode: 'fill', trap: 'Omgekeerd vergelijken: optellen bij \'minder\'' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'In een fles sap zat eerst ' + L + ' L; mama giet er nog ' + ml + ' mL bij. Hoeveel "L" sap zit er nu in totaal in de fles?',
        H.fmt(ans, 2) + ' liter', [H.fmt(H.rd(L + ml, 2), 2) + ' liter', H.fmt(H.rd(L + ml / 100, 2), 2) + ' liter', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' liter'],
        'Maak eerst de eenheden gelijk: ' + ml + ' milliliter = ' + (ml / 1000) + ' L; samen ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' liter.',
        { mode: 'fill', trap: 'L en mL direct opgeteld zonder omrekenen' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Bereken: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Reken eerst tussen de haakjes uit: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; reken daarna uit: ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Haakjes wegwerken zonder tekenwissel en lenen bij een heel getal' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Toen Emma \'' + a + ' + ' + b + '\' uit, maar leest per ongeluk bij ' + b + ' (waarbij de decimale punt één plaats naar rechts verschoof) verkeerd las en rekende met ' + (b * 10).toFixed(1) + ' om op te tellen. Hoeveel groter is haar foute antwoord dan het juiste antwoord?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Fout antwoord = ' + wrong + ', juist antwoord = ' + right + '; groter met ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Verschil berekenen door verkeerd gelezen decimale punt' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Verhaalsom met één som) ' + name + ' kocht in de boekwinkel voor ' + p1.toFixed(1) + ' euro een verhalenboek en voor ' + p2.toFixed(1) + ' euro een etui. Bij het afrekenen gebruikte ze een waardebon van 10 euro (10 euro korting op het totaal). Ze betaalt met een briefje van 100 euro. Hoeveel euro krijgt ze terug? (Noteer de berekening met haakjes)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Berekening: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' euro.',
        { mode: 'word', trap: 'Kortingsbon aftrekken en wisselgeld met haakjes' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Redactiesom met berekening) Een blik pindaolie weegt inclusief blik ' + full.toFixed(2) + ' kg. Nadat de "helft" van de pindaolie is gebruikt, weegt het geheel inclusief blik nog ' + half.toFixed(2) + ' kilogram. Hoeveel kilogram pindaolie zat er oorspronkelijk in het blik? Hoeveel kilogram weegt het lege blik?',
        'Pindaolie ' + H.fmt(oil, 1) + ' kilogram, leeg blik ' + empty.toFixed(2) + ' kilogram',
        ['Pindaolie ' + H.fmt(oil / 2, 1) + ' kilogram, leeg blik ' + empty.toFixed(2) + ' kilogram',
         'Pindaolie ' + H.fmt(oil, 1) + ' kilogram, leeg blik ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kilogram',
         'Pindaolie ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kilogram, leeg blik ' + empty.toFixed(2) + ' kilogram'],
        'Gewicht halve olie = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kilogram; gewicht volle olie = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kilogram; leeg blik = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg. Voor',
        { mode: 'word', trap: 'Totaalgewicht minus half oliegewicht zonder leeg blik af te trekken' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de omtrek van deze rechthoek:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Omtrek rechthoek = (lengte + breedte) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de omtrek van dit vierkant:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Omtrek vierkant = zijde × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'De omtrek van een vierkante zakdoek is ' + p + ' centimeter. Hoeveel centimeter is de zijde?',
        s + ' centimeter', [(p / 2) + ' centimeter', (p - 4) + ' centimeter', (s * s) + ' centimeter'],
        'Zijde vierkant = omtrek ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' centimeter.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'De omtrek van een rechthoekige fotolijst is ' + p + ' cm en de lengte is ' + L + ' cm. Hoeveel cm is de breedte?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Lengte + breedte = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; breedte = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (vergeet niet te delen door 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Bekijk de L-vormige veelhoek op de afbeelding (alle hoeken zijn recht). Gebruik de verschuivingsmethode om de omtrek te berekenen:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Schuif de korte horizontale en verticale zijden van de inkeping naar buiten; zo ontstaat precies een volledige rechthoek met lengte ' + L + ' cm lang en ' + W + ' cm! Omtrek = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Een rechthoekig basketbalveld is ' + L + ' meter lang en ' + W + ' meter breed. Daan rent langs de buitenrand van het veld ' + laps + ' rondjes. Hoeveel meter heeft hij in totaal gerend?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Omtrek van 1 rondje = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' rondjes = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Een rechthoek is ' + W + ' centimeter breed en de lengte is 2 keer de breedte. Wat is de omtrek in centimeter?',
        p + ' centimeter', [(L + W) + ' centimeter', (W * 4) + ' centimeter', (L * W) + ' centimeter'],
        'Lengte = ' + W + ' × 2 = ' + L + ' centimeter; omtrek = (' + L + ' + ' + W + ') × 2 = ' + p + ' centimeter.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'De vier zijden van een onregelmatige vierhoek hebben lengtes ' + a + ' cm, ' + b + ' cm, ' + c + ' cm en ' + d + ' cm. Wat is de omtrek in cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Tel de vier buitenste zijden bij elkaar op: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'regelmatige vijfhoek' : (sides === 6 ? 'regelmatige zeshoek' : 'regelmatige achthoek');
      return H.mkQ(1, 'Hoeveel rechte zijden heeft een ' + sName + ' heeft zijden van elk ' + len + ' cm. Wat is de omtrek in cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Er zijn ' + sides + ' gelijke zijden, omtrek = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Welke van de volgende uitspraken over het begrip \'omtrek\' is JUIST?',
        'De omtrek is de totale lengte van de buitenrand van een gesloten vlakke figuur, gemeten in lengte-eenheden (zoals cm, m)',
        ['De omtrek is de grootte van de binnenkant van een figuur, gemeten in cm²', 'Een rechthoek met een grotere omtrek heeft altijd ook een grotere oppervlakte', 'Scheidingslijnen binnenin een figuur tellen ook mee voor de omtrek'],
        'De omtrek berekent alleen de totale lengte van de buitenste rand van een figuur, in cm of m (niet cm²), zonder interne lijnen mee te tellen.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Een rechthoekig bureau is ' + W + ' cm breed, de lengte is ' + d + ' cm langer dan de breedte. Wat is de omtrek van het bureaublad in cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Lengte = ' + W + ' + ' + d + ' = ' + L + ' cm; omtrek = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Leg twee vierkanten met elk een zijde van ' + s + ' cm naast elkaar om één grote rechthoek te vormen. Wat is de omtrek van deze grote rechthoek in cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'De nieuwe rechthoek heeft lengte ' + (2 * s) + ' cm lang en ' + s + ' cm, omtrek = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (de 2 samengevoegde zijden zitten aan de binnenkant en tellen niet mee voor de omtrek!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Bekijk de U-vormige veelhoek op de afbeelding (alle hoeken zijn recht) en bereken de omtrek: (Let op de twee verticale zijden van de inkeping bovenaan!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Omtrek van de buitenste rechthoek = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; nadat de onderste horizontale rand naar boven is geschoven, blijven er links en rechts nog 2 diepe zijden van ' + nd + ' cm over, dus de totale omtrek = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'De twee zijden van de inkeping vergeten op te tellen bij de omtrek' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Een bloemenkweker maakt tegen een lange muur een rechthoekig bloemperk met lengte ' + L + ' meter lang en ' + W + ' meter (aan de kant van de muur is geen gaas nodig). Hoeveel meter gaas is er minimaal nodig?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Plaats de langste zijde (' + L + ' meter) tegen de muur om gaas te besparen: minimaal nodig is 1 lengte + 2 breedtes = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m korter!',
        { mode: 'fill', trap: 'Omheining langs een muur heeft maar 3 zijden (lange zijde tegen de muur bespaart het meest)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Haal een draad los die precies om een rechthoek past met lengte ' + L + ' cm lang en ' + W + ' cm, en buig hem opnieuw tot een vierkant. Hoeveel cm is de zijde van dit vierkant?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'De totale draadlengte (omtrek) blijft gelijk = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; zijde vierkant = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'De omtrek blijft gelijk bij het opnieuw vormen van de figuur' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Knip uit een hoek van een vierkant vel papier met zijde ' + big + ' cm een klein vierkantje met zijde ' + cut + ' cm weg. Wat is de \'omtrek\' van het overgebleven L-vormige vel papier in cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Na het wegknippen van het vierkantje uit de hoek zijn de twee nieuwe zijden van de inkeping precies gelijk aan de twee weggeknipte buitenranden; na verschuiven blijft de omtrek precies gelijk, namelijk ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Ten onrechte gedacht dat de omtrek korter wordt door een hoek weg te knippen' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Een rechthoekig prikbord is ' + L_m + ' meter lang en ' + W_cm + ' centimeter. Er moet een sierband langs de buitenrand worden geplakt. Hoeveel \'centimeter\' sierband is er in totaal nodig?',
        p + ' centimeter', [Math.round(2 * (L_m + W_cm)) + ' centimeter', (L_cm + W_cm) + ' centimeter', (p / 100) + ' centimeter'],
        L_m + ' m = ' + L_cm + ' centimeter; omtrek = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' centimeter.',
        { mode: 'fill', trap: 'Meter en centimeter niet omgerekend bij het berekenen van de omtrek' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Knip een rechthoekig vel papier met lengte ' + L + ' cm lang en ' + W + ' cm langs de middenlijn evenwijdig aan de \'breedte\' doormidden in twee kleine rechthoeken. Hoeveel cm is de som van de omtrekken van deze twee kleine rechthoeken groter dan eerst?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Door één keer te knippen komen er 2 nieuwe knipranden bij van ' + W + ' cm, dus de totale omtrek neemt toe met ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Doorknippen voegt de lengte van twee knipranden toe' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Rekenvraag met berekening) Knip uit een rechthoekig karton met lengte ' + L + ' cm lang en ' + W + ' cm een zo groot mogelijk vierkant weg. Bereken de omtrek van de overgebleven kleine rechthoek in cm.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Zijde grootste vierkant = ' + W + ' cm; de twee zijden van de overgebleven rechthoek zijn ' + W + ' cm en (' + L + ' − ' + W + ') = ' + remW + ' cm; omtrek = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'De omtrek van de overgebleven rechthoek is niet gelijk aan grote omtrek min kleine omtrek' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Denkvraag) Leg 3 identieke kleine rechthoeken (lengte ' + L + ' cm lang en ' + w + ' cm) naast elkaar om één groot vierkant te vormen. Wat is het verschil in cm tussen de omtrek van elk klein rechthoekje en de omtrek van het grote vierkant?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Zijde groot vierkant = ' + L + ' cm lang, omtrek = ' + L + ' × 4 = ' + bigP + ' cm; omtrek kleine rechthoek = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; verschil = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Verhouding lengte/breedte en omtrekvergelijking bij samengestelde figuren' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van deze rechthoek:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Oppervlakte rechthoek = lengte × breedte = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van dit vierkant:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Oppervlakte vierkant = zijde × zijde = ' + s + ' × ' + s + ' = ' + area + ' cm² (niet vermenigvuldigen met 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['De vloeroppervlakte van een klaslokaal', 'vierkante meter (m²)', 'vierkante centimeter (cm²)', 'meter (m)', 'centimeter (cm)'],
        ['De oppervlakte van een OV-chipkaart', 'vierkante centimeter (cm²)', 'vierkante meter (m²)', 'centimeter (cm)', 'meter (m)'],
        ['De oppervlakte van een basketbalveld', 'vierkante meter (m²)', 'vierkante centimeter (cm²)', 'meter (m)', 'kilometer (km)'],
        ['De oppervlakte van de kaft van een rekenschrift', 'vierkante centimeter (cm²)', 'vierkante meter (m²)', 'centimeter (cm)', 'millimeter (mm)']
      ]);
      return H.mkQ(1, 'Welke lengte-eenheid is het meest geschikt om \'' + pack[0] + '\', welke eenheid is het meest geschikt?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Grote oppervlaktes zoals kamers/sportvelden meten we in vierkante meter (m²); kaartjes/boekomslagen in vierkante centimeter (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'De oppervlakte van een rechthoekige poster is ' + area + ' cm² en de lengte is ' + L + ' cm. Hoeveel cm is de breedte?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Breedte = oppervlakte ÷ lengte = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'De oppervlakte van een vierkante vloertegel is ' + area + ' vierkante centimeter. Hoeveel centimeter is de zijde?',
        s + ' centimeter', [(area / 4) + ' centimeter', (area / 2) + ' centimeter', (s + 1) + ' centimeter'],
        'Omdat ' + s + ' × ' + s + ' = ' + area + ', dus de zijde is ' + s + ' centimeter (deel de oppervlakte niet door 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Een rechthoekig computerlokaal is ' + L + ' meter lang en ' + W + ' meter. Hoeveel vierkante meter is de vloeroppervlakte?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Oppervlakte = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Op ruitjespapier waarbij elk hokje 1 cm² is, beslaat een figuur ' + cnt + ' hele hokjes en 4 halve hokjes. Hoeveel cm² is de oppervlakte van deze figuur?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 halve hokjes vormen samen 2 hele hokjes, totale oppervlakte = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Een rechthoek is ' + W + ' cm en de lengte is 3 keer de breedte. Wat is de oppervlakte in cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Lengte = ' + W + ' × 3 = ' + L + ' cm; oppervlakte = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Leg 2 rechthoekige stickers met lengte ' + L + ' cm lang en ' + W + ' cm zonder overlap tegen elkaar aan. Wat is de totale oppervlakte in cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Zonder overlap tel je de oppervlaktes direct bij elkaar op: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Een woonkamer is ' + L + ' meter lang en ' + W + ' meter. Het leggen van een houten vloer kost per vierkante meter ' + rate + ' dollar. Hoeveel dollar moet je samen betalen?',
        cost + ' euro', [(2 * (L + W) * rate) + ' euro', (area + rate) + ' euro', (cost + rate) + ' euro'],
        'Oppervlakte = ' + L + ' × ' + W + ' = ' + area + ' m²; kosten = ' + area + ' × ' + rate + ' = ' + cost + ' euro.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Een vierkant met zijde 8 cm en een rechthoek van 10 cm bij 6 cm hebben dezelfde omtrek (beide 32 cm). Welke heeft een grotere oppervlakte en hoeveel cm² groter?',
        'Het vierkant is groter, 4 cm² groter', ['De rechthoek is groter, 4 cm² groter', 'Beide oppervlaktes zijn gelijk', 'Het vierkant is groter, 8 cm² groter'],
        'Oppervlakte vierkant = 8 × 8 = 64 cm²; oppervlakte rechthoek = 10 × 6 = 60 cm²; bij gelijke omtrek heeft het vierkant de grootste oppervlakte (4 cm² groter).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Vergroot de zijde van een vierkant naar ' + k + ' keer de oorspronkelijke lengte. Hoeveel keer zo groot wordt de oppervlakte?',
        (k * k) + ' keer', [k + ' keer', (k * 4) + ' keer', (k * 2) + ' keer'],
        'Nieuwe oppervlakte = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², dus ' + (k * k) + ' keer zo groot!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' vierkante meter (' + m2 + ' m²) is gelijk aan hoeveel vierkante centimeter (cm²)? (Let op: de omrekenfactor is niet 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, dus 1 m² = 100 × 100 = 10.000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Bij omrekenen van m² naar cm² ten onrechte met 100 vermenigvuldigd' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'De \'omtrek\' van een vierkant bloemperk is ' + p + ' meter. Hoeveel vierkante meter is de \'oppervlakte\'?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Bereken eerst de zijde uit de omtrek = ' + p + ' ÷ 4 = ' + s + ' meter; bereken daarna de oppervlakte = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Oppervlakte van een vierkant berekenen vanuit de omtrek' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'De omtrek van een rechthoek is ' + p + ' cm en de lengte is ' + L + ' cm. Wat is de oppervlakte in cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Breedte = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; oppervlakte = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Vergeten door 2 te delen bij breedte uit omtrek rechthoek vóór oppervlakte' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'De oppervlakte van een vierkant vouwblaadje is ' + area + ' vierkante centimeter. Wat is de \'omtrek\' in centimeter?',
        p + ' centimeter', [s + ' centimeter', (area / 2) + ' centimeter', (area) + ' centimeter'],
        'Bepaal eerst uit ' + s + ' × ' + s + ' = ' + area + ' de zijde van ' + s + ' cm; omtrek = ' + s + ' × 4 = ' + p + ' centimeter.',
        { mode: 'fill', trap: 'Omtrek berekenen vanuit oppervlakte' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Een rechthoekige tafel is ' + L_m + ' meter lang en ' + W_cm + ' centimeter. Wat is de oppervlakte van het tafelblad in vierkante centimeter?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' centimeter; oppervlakte = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Oppervlakte berekend zonder meter en centimeter gelijk te maken' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Uit een rechthoekig stuk papier van ' + L + ' cm lang en ' + W + ' cm het grootste vierkant wordt weggeknipt, wat is dan de oppervlakte van het overgebleven papier in cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Zijde grootste vierkant = breedte ' + W + ' cm; overgebleven oppervlakte = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Overgebleven oppervlakte na wegknippen grootste vierkant' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Vraagstuk met berekening) Een rechthoekige keuken is ' + L_m + ' meter lang en ' + W_m + ' meter. De vloer wordt betegeld met vierkante vloertegels met een zijde van ' + tileCm + ' centimeter om de hele vloer te bedekken. Hoeveel vloertegels zijn er in totaal nodig?',
        tiles + ' koekjes', [(L_m * W_m) + ' koekjes', (tiles / 100) + ' koekjes', Math.round((L_m * W_m * 100) / tileCm) + ' koekjes'],
        'Zet eerst de eenheden gelijk: lengte ' + (L_m * 100) + ' cm biedt plaats aan ' + ((L_m * 100) / tileCm) + ' tegels, breedte ' + (W_m * 100) + ' cm biedt plaats aan ' + ((W_m * 100) / tileCm) + ' tegels; in totaal nodig: ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' koekjes.',
        { mode: 'word', trap: 'Eenheden omrekenen bij betegelen (1 m² = 10.000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Denkvraag) Een bloemenkweker heeft een hek van ' + len + ' meter lang en wil daarmee een rechthoekig bloemperk (inclusief vierkant) afzetten met zijden van hele meters. Wat is de grootst mogelijke oppervlakte van dit bloemperk in vierkante meter?',
        maxA + ' vierkante meter', [(len * len) + ' vierkante meter', ((s + 1) * (s - 1)) + ' vierkante meter', ((s + 2) * (s - 2)) + ' vierkante meter'],
        'De omtrek is vast ' + len + ' meter, dus lengte + breedte = ' + (len / 2) + ' meter; hoe dichter de getallen bij elkaar liggen, hoe groter het product, dus bij lengte = breedte = ' + s + ' meter (vierkant) is de oppervlakte het grootst: ' + s + ' × ' + s + ' = ' + maxA + ' vierkante meter!',
        { mode: 'word', trap: 'Bij gelijke omtrek heeft het vierkant de grootste oppervlakte' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Bekijk de L-vormige veelhoek op de afbeelding (alle hoeken zijn recht) en bereken de oppervlakte:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Aanvulmethode: grote rechthoek ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², min de uitsparing rechtsboven (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², geeft ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Bekijk de U-vormige figuur op de afbeelding (alle hoeken zijn recht) en bereken de oppervlakte:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Aanvulmethode: buitenste rechthoek ' + L + ' × ' + W + ' - uitsparing ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Een rechthoekige houten fotolijst heeft een buitenlengte van ' + L + ' cm en buitenbreedte ' + W + ' cm, en in het midden is een rechthoekig gat uitgesneden van ' + inL + ' cm lang en ' + inW + ' cm voor de foto. Wat is de oppervlakte van het houten deel van de lijst in cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Oppervlakte houten lijst = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Een T-vormig richtingbord bestaat bovenaan uit een horizontale balk van ' + topL + ' cm en hoogte ' + topW + ' cm voor de bovenste balk en onderaan zonder overlap een verticale staander met breedte ' + stemW + ' cm en hoogte ' + stemH + ' cm. Wat is de totale oppervlakte in cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Splitsmethode: horizontale balk ' + (topL * topW) + ' + verticale staander ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Een podium met een uitbouw bestaat onderaan uit een rechthoek van ' + botL + ' meter lang en ' + botH + ' meter, met daarbovenop een uitstekend vierkant met een zijde van ' + topS + ' meter. Wat is de totale oppervlakte in vierkante meter?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Splitsmethode: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Als je een vierkant met zijde ' + s1 + ' cm en een vierkant met zijde ' + s2 + ' cm naast elkaar legt (zonder overlap), wat is dan de totale oppervlakte in cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Totale oppervlakte = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Een zijaanzicht van een trap met drie treden; elke trede is ' + w + ' cm breed, en de hoogtes van de drie treden zijn achtereenvolgens ' + h1 + ' cm, ' + (2 * h1) + ' cm en ' + (3 * h1) + ' cm. Wat is de totale oppervlakte in cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Verticaal in drie rechthoeken splitsen en optellen: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Knip uit een hoek van een vierkant vel papier met zijde ' + big + ' cm worden uit alle vier de hoeken kleine vierkantjes geknipt met een zijde van ' + cut + ' cm. Wat is de oppervlakte van het overgebleven kruisvormige karton in cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Aanvulmethode: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Met een lengte van ' + L + ' meter lang en ' + W + ' meter is een rechthoekig park aangelegd, met in het midden een vierkante visvijver met een zijde van ' + pool + ' meter; de rest is helemaal bedekt met gras. Wat is de oppervlakte van het grasveld in vierkante meter?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Oppervlakte grasveld = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Een symmetrisch H-vormig bord heeft een buitenlengte van ' + L + ' cm en hoogte ' + W + ' cm, en heeft bovenaan en onderaan in het midden elk een rechthoekige uitsparing met breedte ' + nw + ' cm en diepte ' + nd + ' cm. Wat is de oppervlakte van het bord in cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Aanvulmethode: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Als je de oppervlakte van dezelfde L-vormige veelhoek berekent met de \'splitsmethode\' en met de \'aanvulmethode\', welke methode geeft dan een grotere uitkomst?',
        'Beide methodes geven precies dezelfde oppervlakte', ['De splitsmethode geeft een grotere oppervlakte', 'De aanvulmethode geeft een grotere oppervlakte', 'Dat hangt af van de grootte van de figuur'],
        'Of je nu in stukken splitst en optelt of eerst aanvult en dan aftrekt, je meet dezelfde veelhoek, dus de uiteindelijke oppervlakte is altijd gelijk!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Een symmetrisch kruissymbool bestaat uit 5 vierkanten zonder overlap, elk met een zijde van ' + s + ' cm. Wat is de totale oppervlakte in cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Totale oppervlakte = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Een terrein met een lengte van ' + L + ' meter lang en ' + W + ' meter is een rechthoekig grasveld met in het midden een horizontaal en een verticaal pad van elk ' + rw + ' meter die elkaar kruisen. Wat is de totale oppervlakte van het overgebleven grasveld in vierkante meter? (Let op: trek het kruispunt niet dubbel af!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Schuif de paden naar de rand; het grasveld vormt dan precies een rechthoek met lengte (' + L + '−' + rw + ') meter en breedte (' + W + '−' + rw + ') meter: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (als je beide paden direct aftrekt, trek je het kruispunt een keer te veel af!).',
        { mode: 'fill', trap: 'Kruispunt van kruisende paden niet twee keer aftrekken' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Met een lengte van ' + inL + ' meter lang en ' + inW + ' meter rechthoekig bloemperk heeft rondom aan de buitenkant een grindpad met een gelijke breedte van ' + d + ' meter. Wat is de oppervlakte van dit grindpad in vierkante meter?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Tel aan de buitenkant links, rechts, boven en onder elk ' + d + ' meter op: buitenlengte = ' + inL + '+2×' + d + ' = ' + outL + ' meter, buitenbreedte = ' + inW + '+2×' + d + ' = ' + outW + ' meter; grindpad = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (tel niet maar 1 keer ' + d + '!)。',
        { mode: 'fill', trap: 'Bij een buitenpad moet 2 keer de breedte bij lengte en breedte worden opgeteld' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Twee rechthoekige vellen karton met oppervlaktes van ' + (L1 * W1) + ' cm² en ' + (L2 * W2) + ' cm² liggen gedeeltelijk over elkaar op tafel; de oppervlakte van het overlappende deel is ' + ov + ' cm². Wat is de totale bedekte oppervlakte op de tafel in cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Bedekte oppervlakte = som van beide oppervlaktes - overlappende oppervlakte = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Bij bedekte oppervlakte de overlap maar 1 keer aftrekken' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Vervolg op overlap: twee vellen karton A en B hebben oppervlaktes van ' + a1 + ' cm² en ' + a2 + ' cm², en de oppervlakte van het overlappende deel is ' + ov + ' cm². Wat is de gezamenlijke oppervlakte van de enkellaagse delen die \'niet overlappen\' in cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Enkele laag A = ' + a1 + '−' + ov + ', enkele laag B = ' + a2 + '−' + ov + ', samen = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (voor niet-overlappende enkele laag moet je 2 keer aftrekken!).',
        { mode: 'fill', trap: 'Voor niet-overlappende enkellaagse oppervlakte de overlap 2 keer aftrekken' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Een L-vormige kamer bestaat uit een linkerrechthoek (breedte ' + topW + ' meter, hoogte ' + W + ' meter) en een uitstekend deel rechts (lengte ' + (L - topW) + ' meter, hoogte y meter). Gegeven dat de totale oppervlakte van de hele kamer ' + area + ' vierkante meter is, bereken de hoogte y rechts:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Oppervlakte links = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; oppervlakte rechts = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Ontbrekende zijde berekenen uit samengestelde oppervlakte' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Een rechthoekige muur heeft een lengte van ' + wallL + ' meter, hoogte ' + wallH + ' meter. In de muur zit een deur met een oppervlakte van ' + doorA + ' m² en een raam met een oppervlakte van ' + winA + ' m² (deur en raam worden niet geschilderd). Hoeveel vierkante meter muur moet er geschilderd worden?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Te schilderen oppervlakte = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Deuren en ramen aftrekken bij de werkelijk te schilderen oppervlakte' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Vraagstuk met berekening) De afbeelding toont de plattegrond van een L-vormige buurtruimte (eenheden zijn meters). De hele ruimte krijgt een antislipvloer tegen een prijs per vierkante meter van ' + rate + ' dollar. Hoeveel dollar moet je samen betalen?',
        cost + ' euro', [(L * W * rate) + ' euro', (2 * (L + W) * rate) + ' euro', ((area + 10) * rate) + ' euro'],
        'Oppervlakte buurtruimte = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 vierkante meter; totale kosten = 122 × ' + rate + ' = ' + cost + ' euro.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Eerst oppervlakte berekenen met aanvulmethode en dan vermenigvuldigen met prijs per eenheid' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Vraagstuk met berekening) Op een rechthoekig stuk landbouwgrond van 22 meter lang en 16 meter breed zijn \'2 verticale paden\' en \'1 horizontaal pad\' aangelegd, elk 2 meter breed (waardoor het land in 6 kleinere rechthoeken wordt verdeeld). Wat is de totale oppervlakte van de overgebleven landbouwgrond in vierkante meter?',
        ans + ' vierkante meter', [((L - rw) * (W - rw)) + ' vierkante meter', (L * W - 2 * rw * W - rw * L) + ' vierkante meter', (L * W) + ' vierkante meter'],
        'Verschuivingsmethode: lengte min 2 verticale paden = 22 - 2 × 2 = 18 meter; breedte min 1 horizontaal pad = 16 - 2 = 14 meter; overgebleven grond = 18 × 14 = ' + ans + ' vierkante meter!',
        { mode: 'word', trap: 'Meerdere verticale en horizontale paden samenvoegen door verschuiving' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'noorden', opp: 'zuiden' },
    { key: 'NE', name: 'noordoosten', opp: 'zuidwesten' },
    { key: 'E', name: 'oosten', opp: 'westen' },
    { key: 'SE', name: 'zuidoosten', opp: 'noordwesten' },
    { key: 'S', name: 'zuiden', opp: 'noorden' },
    { key: 'SW', name: 'zuidwesten', opp: 'noordoosten' },
    { key: 'W', name: 'westen', opp: 'oosten' },
    { key: 'NW', name: 'noordwesten', opp: 'zuidoosten' }
  ];
  function genGridMap() {
    var ps = H.pickN(['school', 'bibliotheek', 'sporthal', 'park', 'metrostation', 'winkelcentrum', 'zwembad', 'Postkantoor', 'Paviljoen'], 9);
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
      return H.mkQ(1, 'Bekijk de wijkkaart: \'' + place + '\' staat bij \'' + m.items.C + '\' — in welke richting?',
        d.name, [d.opp, 'noorden', 'oosten'],
        'met ' + m.items.C + ' als middelpunt, kijkend in de richting van ' + place + ', ligt ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Bekijk de afbeelding. Welke plaats ligt bij \'' + m.items.C + '\' — [' + d.name + '], welke plaats is dat?',
        m.items[d.key], bads,
        'Vanaf ' + m.items.C + ' richting ' + d.name + ' kijken, dan zie je precies ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Hoe wordt de richting precies tussen \'oost\' en \'zuid\' in het Chinees genoemd?',
        'zuidoosten', ['zuidoost', 'zuidwesten', 'noordoosten'],
        'In het Chinees zetten de vier tussenrichtingen meestal \'oost/west eerst, noord/zuid daarna\': oost-noord, oost-zuid, west-noord, west-zuid (in het Engels is het omgekeerd: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Welke richting is precies tegengesteld aan \'' + d.name + '\' precies tegenovergesteld is?',
        d.opp, [d.name, 'noorden', 'westen'],
        'Oost staat tegenover west en zuid tegenover noord, dus voor ' + d.name + ' is de tegenovergestelde richting ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Welke van de acht hoofdwindrichtingen komt met de klok mee direct na \'' + DIR_MAP[idx].name + '\'?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Met de klok mee: noord → noordoost → oost → zuidoost → zuid → zuidwest → west → noordwest; de volgende is ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Bekijk de afbeelding. Vertrek vanuit \'' + m.items.C + '\' vertrekt naar \'' + m.items[d.key] + '\', in welke richting moet je lopen?',
        d.name, [d.opp, 'noordoosten', 'zuidwesten'],
        'Vanaf ' + m.items.C + ' richting ' + d.name + ' Gewoon rechtdoor lopen ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, '\'s Ochtends komt de zon in het oosten op. Als ' + H.pick(H.NAMES) + ' Hij staat \'s ochtends met zijn rug naar de zon. Naar welke windrichting kijkt hij?',
        isRise ? 'westen' : 'westen', ['oosten', 'zuiden', 'noorden'],
        'De zon staat in het oosten. Met je rug naar het oosten kijk je precies de tegenovergestelde kant op: naar het westen.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['noorden', 'rechts', 'oosten', 'westen', 'zuiden', 'noordoosten'],
        ['noorden', 'links', 'westen', 'oosten', 'zuiden', 'noordwesten'],
        ['oosten', 'rechts', 'zuiden', 'noorden', 'westen', 'zuidoosten'],
        ['zuiden', 'rechts', 'westen', 'oosten', 'noorden', 'zuidwesten']
      ]);
      return H.mkQ(1, 'Als je naar \'' + pack[0] + '\' kijkt, welke windrichting ligt dan [' + pack[1] + ']?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Denk volgens \'boven noord, onder zuid, links west, rechts oost\' en draai in gedachten: als je naar ' + pack[0] + ' kijkt, dan is ' + pack[1] + ' Ja ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Welke windrichting ligt precies tussen \'west\' en \'noord\'?',
        'noordwesten', ['Westnoord', 'noordoosten', 'zuidwesten'],
        'De windrichting tussen west en noord heet noordwest.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.items.NW + '\' staat bij \'' + m.items.SW + '\' — in welke richting?',
        'noorden', ['zuiden', 'noordwesten', 'zuidwesten'],
        m.items.NW + ' en ' + m.items.SW + ' liggen in dezelfde verticale kolom, en ' + m.items.NW + ' ligt precies erboven, dus in het noorden!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Bekijk de afbeelding. \'' + m.items.NE + '\' staat bij \'' + m.items.NW + '\' — in welke richting?',
        'oosten', ['westen', 'noordoosten', 'noordwesten'],
        m.items.NE + ' en ' + m.items.NW + ' liggen op dezelfde horizontale rij, en ' + m.items.NE + ' ligt precies rechts, dus in het oosten.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Bekijk de afbeelding. Vertrek vanuit \'' + m.items.NW + '\' schuin naar \'' + m.items.SE + '\', in welke richting loop je dan?',
        'zuidoosten', ['noordwesten', 'noordoosten', 'zuidwesten'],
        'Als je schuin van linksboven (noordwest) naar rechtsonder (zuidoost) loopt, is de richting zuidoost.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Bekijk de afbeelding. \'' + m.items.N + '\' staat bij \'' + m.items.W + '\'? (Let op: het middelpunt is \'' + m.items.W + '"!)',
        'noordoosten', ['noordwesten', 'noorden', 'zuidwesten'],
        'Zet het kijkpunt op \'' + m.items.W + '\', en kijk schuin naar rechtsboven naar \'' + m.items.N + '\', dus het ligt in het noordoosten (neem niet per ongeluk ' + m.items.C + ' als middelpunt!).',
        { mode: 'mc', svg: m.svg, trap: 'Niet-centraal referentiepunt (neem de genoemde referentieplaats als middelpunt)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Tussen ' + pl[1] + ' in het \'' + d.name + '\'. Dan, ' + pl[1] + ' Tussen ' + pl[0] + ' in welke richting?',
        d.opp, [d.name, 'noorden', 'oosten'],
        'Wet van de omgekeerde richting: als je de twee plaatsen omdraait, is de richting precies tegengesteld; het tegenovergestelde van ' + d.name + ' is ' + d.opp + '。',
        { mode: 'mc', trap: 'Vergeten de tegengestelde richting te nemen bij omkering' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Kijk naar de afbeelding. Welke plaats ligt ten opzichte van \'' + m.items.E + '\' in het [zuidwesten]?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Kijk vanuit \'' + m.items.E + '\' als middelpunt naar linksonder (zuidwest), dan zie je precies \'' + m.items.S + '\' (en niet linksonder in de hele afbeelding ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'De hoek van de hele afbeelding verwarren met het zuidwesten van een punt' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Kijk naar de afbeelding. Daan vertrekt vanuit \'' + m.items.SW + '\' en loopt eerst naar \'' + m.items.C + '\' en daarna naar \'' + m.items.N + '\'. In welke richtingen loopt hij achtereenvolgens tijdens deze twee stukken?',
        'Eerst naar het noordoosten, daarna naar het noorden', ['Eerst naar het zuidwesten, daarna naar het noorden', 'Eerst naar het oosten, daarna naar het noorden', 'Eerst naar het noordoosten, daarna naar het zuiden'],
        'Vanaf ' + m.items.SW + ' Schuin naar rechtsboven naar ' + m.items.C + ' is noordoost, en daarna recht omhoog naar ' + m.items.N + ' is noord.',
        { mode: 'mc', svg: m.svg, trap: 'Combinatie van richtingen bij een route in meerdere stukken' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Op een bijzondere kaart wijst de kompasroos voor \'noord\' naar [links] op het papier. Welke windrichting is dan [boven] op het papier?',
        'oosten', ['westen', 'zuiden', 'noorden'],
        'Draai het blad tot het noorden boven ligt, of redeneer met de klok mee \'noord → oost → zuid → west\': noord is links → oost moet boven zijn → zuid is rechts → west is onder!',
        { mode: 'mc', trap: 'Met de klok mee redeneren bij een kaart zonder noorden boven' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Aan het eind van de middag staat de zon in het westen en gaat bijna onder. Naar welke windrichting wijst de schaduw van de vlaggenmast op het schoolplein?',
        'oosten', ['westen', 'noorden', 'zuiden'],
        'Het zonlicht komt uit het westen, dus de schaduw van een voorwerp valt altijd in de tegenovergestelde richting: naar het oosten!',
        { mode: 'mc', trap: 'Schaduwrichting tegengesteld aan de lichtbron' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Denkvraag) Gegeven: ' + pl[0] + ' Tussen ' + pl[1] + ', 100 m recht ten noorden daarvan, en ' + pl[2] + ' Tussen ' + pl[1] + ', 100 m recht ten oosten daarvan. Vraag: ' + pl[2] + ' Tussen ' + pl[0] + ' in welke richting?',
        'zuidoosten', ['noordoosten', 'noordwesten', 'zuidwesten'],
        'Maak een schets: ' + pl[1] + ' staat in de rechte hoek linksonder, ' + pl[0] + ' staat boven (noord), ' + pl[2] + ' staat rechts (oost). Vanuit ' + pl[0] + ' staat en kijkt naar ' + pl[2] + ' is het rechtsonder, dus zuidoost!',
        { mode: 'mc', trap: 'Richting bepalen met drie punten in een rechte hoek' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Toepassingsvraag) Kijk naar de afbeelding. Daan vertrekt vanuit \'' + m.items.SE + '\', gaat eerst 1 vakje naar het noorden, dan 1 vakje naar het noordwesten en ten slotte 1 vakje naar het zuiden. Waar komt hij uiteindelijk uit?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Volg vakje voor vakje: ' + m.items.SE + ' → (naar het noorden) ' + m.items.E + ' → (naar het noordwesten) ' + m.items.N + ' → (naar het zuiden) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Plaats bepalen na drie opeenvolgende verplaatsingen' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Kijk naar de ruit in de afbeelding. Welke eigenschap heeft een ruit \'altijd\'?',
        'Alle vier de zijden zijn even lang, en beide paren overstaande zijden zijn evenwijdig',
        ['Alle vier de hoeken zijn altijd rechte hoeken', 'Maar één paar evenwijdige overstaande zijden', 'Alle vier de zijden zijn verschillend van lengte'],
        'Bij een ruit zijn alle vier de zijden even lang, beide paren overstaande zijden evenwijdig en de overstaande hoeken gelijk; de vier hoeken hoeven echter geen rechte hoeken te zijn (alleen een vierkant heeft vier gelijke zijden én vier rechte hoeken).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Kijk naar de afbeelding. Eén zijde van een ruit is ' + s + ' cm. Wat is de omtrek in cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'De vier zijden van een ruit zijn even lang, dus omtrek = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'De omtrek van een ruitvormige vlieger is ' + p + ' cm. Hoeveel cm lang is elke zijde?',
        s + ' centimeter', [(p / 2) + ' centimeter', (p - 4) + ' centimeter', (s + 2) + ' centimeter'],
        'De vier zijden van een ruit zijn gelijk, dus zijdelengte = ' + p + ' ÷ 4 = ' + s + ' centimeter.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Een ruit', 'Trapezium', 'rechthoek', 'vierkant'],
        ['trap', 'Trapezium', 'Parallellogram', 'Een ruit', 'vierkant'],
        ['para', 'Parallellogram', 'Trapezium', 'vierkant', 'rechthoek']
      ]);
      return H.mkQ(1, 'Kijk naar de kenmerken van de figuur in de afbeelding. Welke vierhoek is dit waarschijnlijk?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Op basis van het aantal paren evenwijdige zijden en of alle vier de zijden gelijk zijn, is de afbeelding een ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Wat hebben een vierkant en een algemene ruit \'gemeen\'?',
        'Alle vier de zijden zijn gelijk en er zijn twee paren evenwijdige overstaande zijden',
        ['Alle vier de hoeken zijn altijd recht', 'Beide hebben maar 1 symmetrieas', 'Beide hebben maar één paar evenwijdige overstaande zijden'],
        'Beide hebben vier gelijke zijden en twee paren evenwijdige overstaande zijden; het verschil is dat een vierkant altijd vier rechte hoeken heeft, terwijl een algemene ruit twee stompe en twee scherpe hoeken heeft.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Welke uitspraak is \'juist\' volgens de indeling van vierhoeken in de Hongkongse basisschoolwiskunde?',
        'Alle vierkanten zijn ruiten',
        ['Een vierkant is geen ruit', 'Alle ruiten zijn vierkanten', 'Alle parallellogrammen zijn ruiten'],
        'Een ruit wordt gedefinieerd als \'een vierhoek met vier gelijke zijden\'. Een vierkant heeft vier gelijke zijden, dus alle vierkanten zijn bijzondere ruiten!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Tot welke familie van vierhoeken behoort de ruit volgens de definitie van de Hongkongse basisschoolwiskunde?',
        'Parallellogram', ['rechthoek', 'Trapezium', 'vierkant'],
        'Een ruit heeft \'twee paren evenwijdige overstaande zijden\', dus alle ruiten behoren tot de parallellogrammen!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Waarom is een parallellogram \'geen\' trapezium?',
        'Omdat een trapezium maar één paar evenwijdige overstaande zijden heeft, terwijl een parallellogram er twee heeft',
        ['Omdat een parallellogram geen rechte hoeken heeft', 'Omdat de vier zijden van een trapezium allemaal ongelijk zijn', 'Omdat de overstaande zijden van een parallellogram ongelijk zijn'],
        'De Hongkongse basisschoolwiskunde gebruikt een strikte definitie: een trapezium heeft \'precies\' één paar evenwijdige overstaande zijden; een parallellogram heeft twee paren evenwijdige overstaande zijden, dus ze sluiten elkaar uit.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Welke soorten hoeken hebben de vier binnenhoeken van een ruit waarvan geen enkele hoek recht is?',
        'Twee scherpe hoeken en twee stompe hoeken (waarbij overstaande hoeken gelijk zijn)',
        ['Drie scherpe hoeken en één stompe hoek', 'Twee rechte hoeken en twee scherpe hoeken', 'Vier stompe hoeken'],
        'Bij een algemene ruit zijn de overstaande hoeken gelijk en vullen aanliggende hoeken elkaar aan tot 180°, dus bevat deze altijd één paar gelijke scherpe hoeken en één paar gelijke stompe hoeken.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Een vlieger heeft twee paren gelijke \'aanliggende zijden\'. Wat is het grootste verschil met een ruit?',
        'Bij een ruit zijn alle vier de zijden gelijk en de overstaande zijden evenwijdig; bij een algemene vlieger zijn niet alle zijden gelijk en zijn de overstaande zijden niet evenwijdig',
        ['Een vlieger heeft twee paren evenwijdige overstaande zijden', 'Een ruit heeft geen gelijke zijden', 'Een vlieger is altijd een rechthoek'],
        'Een vlieger heeft alleen twee paren gelijke aanliggende zijden en meestal geen evenwijdige overstaande zijden; een ruit heeft vier gelijke zijden en twee paren evenwijdige overstaande zijden.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Teken de twee diagonalen van een ruit. Welke bijzondere eigenschap hebben ze waar ze elkaar snijden?',
        'Ze staan loodrecht op elkaar en delen elkaar middendoor', ['Ze zijn altijd precies even lang', 'Ze zijn evenwijdig en snijden elkaar niet', 'Ze snijden elkaar nooit in het midden'],
        'De diagonalen van een ruit staan altijd \'loodrecht op elkaar (90°)\' en delen elkaar middendoor (maar zijn meestal niet even lang; alleen bij een vierkant zijn ze even lang).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Welke twee soorten vierhoeken kun je maken door 4 precies even lange rietjes kop-aan-staart aan elkaar te leggen?',
        'Een vierkant of een ruit', ['Een rechthoek of een trapezium', 'Een algemeen parallellogram of een trapezium', 'Een trapezium of een vlieger'],
        'Vier gelijke zijden geven altijd een ruit; als alle vier de hoeken recht worden gemaakt, wordt het een vierkant!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Als een vierhoek zowel een \'rechthoek\' als een \'ruit\' is, wat voor figuur is het dan altijd?',
        'vierkant', ['Een algemeen parallellogram', 'Trapezium', 'Een vlieger'],
        'Rechthoek (vier rechte hoeken) ∩ ruit (vier gelijke zijden) = vierkant! Dit is een klassieke toetsvraag met een venndiagram op Hongkongse basisscholen.',
        { mode: 'mc', trap: 'De doorsnede van rechthoek en ruit is een vierkant' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Welke van de vijf figuren \'vierkant, rechthoek, ruit, trapezium, vlieger\' zijn \'altijd\' een parallellogram? (Alleen volledig goed geeft punten)',
        'Vierkant, rechthoek, ruit',
        ['Alleen vierkant en rechthoek', 'Vierkant, rechthoek, ruit, trapezium', 'Rechthoek, ruit, vlieger'],
        'Een vierkant, rechthoek en ruit hebben allemaal \'twee paren evenwijdige overstaande zijden\', dus ze behoren allemaal tot de parallellogrammen; een trapezium heeft maar één paar, en een vlieger meestal geen.',
        { mode: 'mc', trap: 'Meerdere soorten binnen de verzameling vierhoeken' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Beoordeel of deze uitspraak klopt: \'Een vierhoek met vier gelijke zijden is altijd een vierkant.\'',
        'Onjuist, het kan ook een algemene ruit zijn (zonder rechte hoeken)',
        ['Juist, alleen een vierkant heeft vier gelijke zijden', 'Onjuist, het is altijd een trapezium', 'Juist, bij vier gelijke zijden zijn de hoeken altijd recht'],
        'Vier gelijke zijden garanderen alleen dat het een \'ruit\' is; er moeten ook \'vier rechte hoeken\' zijn voordat het zeker een vierkant is!',
        { mode: 'mc', trap: 'Voorwaarde van rechte hoeken vergeten bij het herkennen van een vierkant' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Als je een beweegbaar frame van rietjes in de vorm van een \'vierkant\' zachtjes scheef duwt (de binnenhoeken zijn geen 90° meer), welke vierhoek wordt het dan?',
        'Een ruit', ['rechthoek', 'Trapezium', 'Een vlieger'],
        'Na het scheef duwen blijven alle vier de zijden even lang en zijn de overstaande zijden nog steeds evenwijdig, maar er zijn geen rechte hoeken meer. Het wordt dus een \'ruit\' (let op: een rechthoek wordt bij scheef duwen een algemeen parallellogram!).',
        { mode: 'mc', trap: 'Een vierkant scheef duwen geeft een ruit (geen rechthoek)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Als je twee precies gelijke \'gelijkzijdige driehoeken\' langs één zijde tegen elkaar legt, welke grote vierhoek ontstaat er dan altijd?',
        'Een ruit', ['vierkant', 'Trapezium', 'rechthoek'],
        'De 4 buitenste zijden zijn allemaal gelijk aan de zijde van de gelijkzijdige driehoek (vier gelijke zijden), en de binnenhoeken zijn 60° en 120°, dus het is altijd een ruit!',
        { mode: 'mc', trap: 'Twee gelijkzijdige driehoeken vormen samen een ruit' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Als een parallellogram \'één rechte hoek\' heeft, hoe zijn dan de andere drie hoeken?',
        'De andere drie hoeken zijn dan ook allemaal rechte hoeken (het wordt een rechthoek of vierkant)',
        ['Er is maar één rechte hoek en drie stompe hoeken', 'Er zijn twee rechte hoeken en twee scherpe hoeken', 'Niet te bepalen'],
        'In een parallellogram zijn overstaande hoeken gelijk en aangrenzende hoeken samen 180°. Als er één hoek 90° is, moeten de andere drie ook allemaal 90° zijn!',
        { mode: 'mc', trap: 'Parallellogram met één hoek van 90° heeft alleen maar rechte hoeken' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Rekenvraag met bewerking) Een stuk ijzerdraad dat precies een vierkant met een zijde van ' + s + ' cm van een ruit wordt opengevouwen en opnieuw gebogen tot een rechthoek met een lengte van ' + L + ' cm. Hoeveel cm is de breedte van deze rechthoek?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Totale draadlengte = omtrek van de ruit = ' + s + ' × 4 = ' + p + ' cm; breedte van de rechthoek = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Gelijke zijden van ruit omrekenen via omtrek naar breedte rechthoek' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Uitdagende redeneervraag) Raad de vierhoek: ① Hij heeft twee paar evenwijdige overstaande zijden; ② Alle vier de zijden zijn even lang; ③ Hij heeft precies 2 symmetrieassen. Welke vierhoek is dit?',
        'Een ruit (geen vierkant)', ['vierkant', 'rechthoek', 'Trapezium'],
        'Een vierkant heeft 4 symmetrieassen (voldoet niet aan ③); een rechthoek heeft geen vier gelijke zijden (voldoet niet aan ②); alleen een algemene ruit voldoet aan alle drie!',
        { mode: 'mc', trap: 'Vierkant uitsluiten met het aantal symmetrieassen' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Als je een vierkant stuk papier langs één diagonaal doorknipt, welke twee figuren krijg je dan?',
        'Twee gelijkbenige rechthoekige driehoeken', ['Twee gelijkzijdige driehoeken', 'Twee rechthoeken', 'Twee parallellogrammen'],
        'Een vierkant heeft gelijke aangrenzende zijden met een rechte hoek ertussen; langs de diagonaal knippen geeft altijd twee precies gelijke gelijkbenige rechthoekige driehoeken.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Als je een rechthoekig stuk papier (lengte ongelijk aan breedte) één keer langs een diagonaal knipt, welke twee figuren krijg je dan?',
        'Twee gelijke rechthoekige driehoeken', ['Twee gelijkbenige rechthoekige driehoeken', 'Twee gelijkzijdige driehoeken', 'Twee trapezia'],
        'Een rechthoek heeft rechte hoeken maar ongelijke lengte en breedte, dus langs de diagonaal knippen geeft twee congruente niet-gelijkbenige rechthoekige driehoeken.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Welke van de volgende figuren kun je [NIET] maken door twee precies gelijke \'gelijkbenige rechthoekige driehoeken\' aan elkaar te leggen?',
        'Trapezium', ['vierkant', 'Een grote gelijkbenige rechthoekige driehoek', 'Parallellogram'],
        'Met de schuine zijden tegen elkaar krijg je een vierkant; met de rechthoekszijden tegen elkaar krijg je een grote gelijkbenige rechthoekige driehoek of een parallellogram, maar met twee driehoeken kun je geen trapezium (met maar één paar evenwijdige zijden) maken.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Als je een parallellogram één keer langs de \'hoogtelijn\' doorknipt, krijg je een driehoek en welke andere figuur?',
        'Een rechthoekig trapezium', ['vierkant', 'Een ruit', 'Gelijkzijdige driehoek'],
        'Knip je langs een hoogtelijn (die niet door twee overstaande hoekpunten gaat), dan knip je links een rechthoekige driehoek af en blijft rechts een rechthoekig trapezium over (gaat de knip precies door het overstaande hoekpunt, dan krijg je twee rechthoekige driehoeken).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Als je een vierkant stuk papier één keer doorknipt langs de lijn door de middens van twee overstaande zijden, in welke twee figuren wordt het dan verdeeld?',
        'Twee precies gelijke rechthoeken', ['Twee vierkanten', 'Twee driehoeken', 'Twee ruiten'],
        'De breedte wordt gehalveerd terwijl de lengte gelijk blijft, dus krijg je altijd twee precies gelijke rechthoeken waarvan de lengte 2 keer de breedte is.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Als je twee precies gelijke \'trapezia\' ondersteboven tegen elkaar legt, welke vierhoek kun je dan altijd maken?',
        'Parallellogram', ['vierkant', 'Een ruit', 'Vijfhoek'],
        'Twee precies gelijke trapezia omgekeerd tegen elkaar leggen geeft altijd een parallellogram (bij een rechthoekig trapezium zelfs een rechthoek).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Als je een \'regelmatige zeshoek\' vanuit het middelpunt naar de 6 hoekpunten verdeelt, in hoeveel precies gelijke gelijkzijdige driehoeken wordt hij dan verdeeld?',
        '6 getallen', ['3 keer', '4 getallen', '8 rechte hoeken'],
        'Een regelmatige zeshoek wordt vanuit het middelpunt verdeeld in 6 congruente gelijkzijdige driehoeken (elke middelpuntshoek is 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Als je een groot vierkant in een aantal \'precies even grote\' kleine vierkantjes wilt knippen, in hoeveel moet je het dan minstens knippen?',
        '4 getallen', ['2 munten', '3 keer', '6 getallen'],
        '2 × 2 = 4 gelijke kleine vierkantjes (met 2 of 3 kun je geen vierkant vormen!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Als je twee precies gelijke \'rechthoekige trapezia\' met de schuine zijde omgekeerd tegen elkaar legt, welke figuur kun je dan altijd maken?',
        'Een rechthoek (of vierkant)', ['Een ruit', 'Driehoek', 'Vijfhoek'],
        'Een rechthoekig trapezium heeft al twee rechte hoeken; als de schuine zijden op elkaar aansluiten zijn alle vier de hoeken recht, dus vormt het altijd een rechthoek (in een bijzonder geval een vierkant).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Als je een ruit langs \'beide diagonalen\' doorknipt, hoeveel en welk soort driehoeken krijg je dan?',
        '4 precies gelijke rechthoekige driehoeken', ['4 gelijkzijdige driehoeken', '2 gelijkbenige driehoeken', '4 stomphoekige driehoeken'],
        'De diagonalen van een ruit staan loodrecht op elkaar en delen elkaar middendoor, dus bij het doorknippen krijg je altijd 4 congruente rechthoekige driehoeken!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Als je een driehoek één keer doorknipt langs een lijn evenwijdig aan de basis, wordt hij verdeeld in een kleine driehoek en welke andere figuur?',
        'Trapezium', ['Parallellogram', 'rechthoek', 'Een ruit'],
        'De snijlijn loopt evenwijdig aan de basis, dus de onderste vierhoek heeft maar één paar evenwijdige zijden en is daarom een trapezium!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Welke vlakke figuren zitten er in een traditionele Chinese \'tangram\'?',
        '5 gelijkbenige rechthoekige driehoeken, 1 vierkant en 1 parallellogram',
        ['4 driehoeken, 2 vierkanten en 1 trapezium', '5 gelijkzijdige driehoeken, 1 rechthoek en 1 ruit', '6 driehoeken en 1 vierkant'],
        'Een tangram bestaat uit 7 stukken: 2 grote, 1 middelgrote en 2 kleine gelijkbenige rechthoekige driehoeken + 1 vierkant + 1 parallellogram.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Als je van een driehoekig stuk papier langs een rechte lijn \'één hoek afknipt\', hoeveel zijden kan het overgebleven stuk papier dan maximaal hebben (welke veelhoek is het)?',
        'Vierhoek (4 zijden)', ['Driehoek (3 zijden)', 'Vijfhoek (5 zijden)', 'Zeshoek (6 zijden)'],
        'Door één hoek af te knippen wordt 1 oorspronkelijk hoekpunt vervangen door 2 nieuwe hoekpunten, dus gaan we van 3 naar 4 zijden (vierhoek); als de knip door het overstaande hoekpunt gaat, blijft het een driehoek.',
        { mode: 'mc', trap: 'Een hoek afknippen levert juist een extra zijde op' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Als je van een rechthoekig stuk papier met \'één rechte knip\' een hoek afknipt, in een hoeveel-hoek kan het overgebleven deel dan maximaal veranderen?',
        'Vijfhoek', ['Driehoek', 'Vierhoek', 'Zeshoek'],
        'Knip je een hoek af tussen twee aangrenzende zijden, dan gaan er van de 4 hoeken 1 af en komen er 2 bij = 5 hoeken (vijfhoek)! Afhankelijk van hoe je knipt krijg je een drie-, vier- of vijfhoek.',
        { mode: 'mc', trap: 'Rechthoek met één knip maximaal een vijfhoek' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Hoeveel precies gelijke \'gelijkzijdige driehoeken\' heb je minstens nodig om zonder overlap een [trapezium] te leggen?',
        '3 keer', ['2 munten', '4 getallen', '6 getallen'],
        'Met 2 gelijkzijdige driehoeken maak je een \'ruit\' (twee paar evenwijdige zijden); je hebt er 3 nodig (rechtop, ondersteboven, rechtop naast elkaar) om een gelijkbenig trapezium met maar één paar evenwijdige zijden te maken!',
        { mode: 'mc', trap: '2 vormen een ruit in plaats van een trapezium, er zijn er 3 nodig' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Om twee precies gelijke rechthoeken samen te voegen tot een vierkant: als de breedte van elke rechthoek ' + w + ' cm is, hoeveel cm moet de lengte van elke rechthoek dan zijn?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Twee breedtes naast elkaar vormen de zijde van het nieuwe vierkant (2 × ' + w + ' = ' + (2 * w) + ' cm), dus de oorspronkelijke lengte moet precies 2 keer de breedte zijn!',
        { mode: 'fill', trap: 'Twee rechthoeken tot vierkant: lengte = 2 × breedte' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Er is een rechthoekig vel papier van 18 cm lang en 12 cm breed. Telkens knip je uit het overgebleven papier een \'zo groot mogelijk vierkant\', totdat het hele vel op is. Hoeveel vierkanten kun je in totaal knippen?',
        '3 keer', ['2 munten', '4 getallen', '6 getallen'],
        'De 1e keer knip je 1 vierkant van 12×12 (er blijft 12×6 over); de 2e en 3e keer knip je 12×6 precies in 2 vierkanten van 6×6, dus in totaal 1 + 2 = 3 vierkanten!',
        { mode: 'fill', trap: 'Stap voor stap het grootste vierkant wegknippen' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Als je een \'willekeurig\' trapezium één keer langs een diagonaal doorknipt, in welke twee figuren wordt het dan altijd verdeeld?',
        'Twee driehoeken (meestal met verschillende oppervlakte)', ['Twee precies gelijke driehoeken', 'Een driehoek en een parallellogram', 'Twee kleine trapezia'],
        'De boven- en onderbasis van een trapezium zijn ongelijk; de twee driehoeken langs de diagonaal hebben wel dezelfde hoogte maar een ongelijke basis, dus zijn het twee driehoeken met verschillende oppervlakte!',
        { mode: 'mc', trap: 'Ten onrechte denken dat de diagonaal van een trapezium twee gelijke driehoeken geeft' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Denkvraag) Met 4 precies gelijke rechthoeken (elk met lengte ' + L + ' cm lang en ' + W + ' cm) die als een windmolen kop-aan-staart worden gelegd, maak je een groot vierkant met zijde (' + L + ' + ' + W + ') cm, met in het midden precies een leeg klein vierkantje. Wat is de oppervlakte van dit kleine vierkantje in cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Zijde van het lege kleine vierkantje in het midden = lengte - breedte = ' + L + ' − ' + W + ' = ' + holeS + ' cm, oppervlakte = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (je kunt het ook controleren met ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Windmolenpuzzel: zijde van het middelste gat is lengte min breedte' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Denkvraag) Je legt 12 vierkantjes van 1 cm bij 1 cm aaneengesloten tot één grote rechthoek (allemaal gebruikt). Welke vorm heeft de \'kortste omtrek\'? En hoeveel cm is die kortste omtrek?',
        '3 cm × 4 cm, omtrek 14 cm', ['2 cm × 6 cm, omtrek 16 cm', '1 cm × 12 cm, omtrek 26 cm', '3 cm × 4 cm, omtrek 12 cm'],
        '12 = 1×12 (omtrek 26) = 2×6 (omtrek 16) = 3×4 (omtrek 14); hoe dichter de vorm bij een vierkant ligt, hoe korter de omtrek!',
        { mode: 'mc', trap: 'Bij gelijke oppervlakte: hoe dichter lengte en breedte bij elkaar, hoe korter de omtrek' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk het vierkant in de afbeelding. Hoeveel symmetrieassen heeft het in totaal?',
        '4 zijden', ['2 zijden', '1 zijde', '8'],
        'Een vierkant heeft een horizontale, een verticale en twee diagonale lijnen, dus in totaal 4 symmetrieassen.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de rechthoek in de afbeelding (lengte ongelijk aan breedte). Hoeveel symmetrieassen heeft hij in totaal?',
        '2 zijden', ['4 zijden', '1 zijde', '0 zijden'],
        'Een rechthoek heeft alleen de horizontale en verticale middenlijn als 2 symmetrieassen (langs een diagonaal gevouwen passen de helften niet op elkaar!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de gelijkzijdige driehoek in de afbeelding. Hoeveel symmetrieassen heeft hij in totaal?',
        '3 zijden', ['1 zijde', '2 zijden', '6'],
        'Alle drie de hoogtelijnen van een gelijkzijdige driehoek zijn symmetrieassen, dus 3 in totaal.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de algemene gelijkbenige driehoek (niet gelijkzijdig) in de afbeelding. Hoeveel symmetrieassen heeft hij in totaal?',
        '1 zijde', ['2 zijden', '3 zijden', '0 zijden'],
        'Alleen de ene rechte lijn vanuit de tophoek loodrecht naar het midden van de basis is een symmetrieas.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de algemene ruit (geen vierkant) in de afbeelding. Hoeveel symmetrieassen heeft hij in totaal?',
        '2 zijden', ['4 zijden', '1 zijde', '0 zijden'],
        'De 2 diagonalen van de ruit zijn precies de 2 symmetrieassen.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de regelmatige vijfhoek in de afbeelding. Hoeveel symmetrieassen heeft hij in totaal?',
        '5', ['1 zijde', '2 zijden', '10'],
        'Een regelmatige n-hoek heeft altijd n symmetrieassen, dus een regelmatige vijfhoek heeft er 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Bekijk de regelmatige zeshoek in de afbeelding. Hoeveel symmetrieassen heeft hij in totaal?',
        '6', ['3 zijden', '2 zijden', '12'],
        'Een regelmatige zeshoek heeft 3 lijnen door overstaande hoekpunten + 3 lijnen door de middens van overstaande zijden = 6 symmetrieassen.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Hoeveel symmetrieassen heeft een cirkel in totaal?',
        'Oneindig veel', ['1 zijde', '2 zijden', '4 zijden'],
        'Elke rechte lijn door het middelpunt (de lijn van een diameter) is een symmetrieas van de cirkel, dus zijn er oneindig veel!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Welke van de volgende hoofdletters is \'lijnsymmetrisch\'? (volgens standaard drukletters)',
        good, ['F', 'N', 'Z'],
        'De letter ' + good + ' valt bij dubbelvouwen langs de verticale middenlijn precies samen; F, N en Z hebben geen enkele symmetrieas (N en Z zijn alleen draaisymmetrisch).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'dagen', '大', 'Zo']);
      return H.mkQ(1, 'Welk van de volgende Chinese tekens (in symmetrisch blokschrift) is lijnsymmetrisch?',
        good, ['水', '心', '少'],
        '"' + good + '" valt bij dubbelvouwen langs de verticale middenlijn links en rechts precies op elkaar en is dus een lijnsymmetrisch teken.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Hoeveel symmetrieassen heeft een \'halve cirkel\' in totaal?',
        '1 zijde', ['2 zijden', '0 zijden', 'Oneindig veel'],
        'Alleen de ene middenlijn die loodrecht door het midden van de diameter gaat is de symmetrieas van een halve cirkel (verwar dit niet met een hele cirkel met oneindig veel!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Hoeveel symmetrieassen heeft een \'gelijkbenig trapezium\' in totaal?',
        '1 zijde', ['2 zijden', '0 zijden', '4 zijden'],
        'Een gelijkbenig trapezium heeft alleen die ene verticale symmetrieas die het midden van de bovenbasis met het midden van de onderbasis verbindt.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Bekijk het algemene parallellogram in de afbeelding (zijden niet allemaal gelijk, geen rechte hoeken). Hoeveel symmetrieassen heeft het in totaal? (Zeer bekende instinker!)',
        '0 (het is niet lijnsymmetrisch)', ['2 zijden', '1 zijde', '4 zijden'],
        'Een algemeen parallellogram past langs geen enkele rechte lijn gevouwen precies op zichzelf! Het heeft 0 symmetrieassen (verwar het niet met draaisymmetrie of een rechthoek!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Ten onrechte denken dat een parallellogram 2 symmetrieassen heeft' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Daan zegt: \'De diagonaal van een rechthoek verdeelt de rechthoek in twee gelijke driehoeken, dus de diagonaal is ook een symmetrieas van de rechthoek.\' Heeft hij gelijk?',
        'Fout, na het dubbelvouwen langs de diagonaal vallen de twee driehoeken niet precies op elkaar',
        ['Goed, want beide kanten hebben dezelfde oppervlakte', 'Goed, een rechthoek heeft 4 symmetrieassen in totaal', 'Fout, een rechthoek heeft maar 1 symmetrieas'],
        'Gelijke oppervlakte betekent nog niet dat het bij vouwen op elkaar past! Vouw je een rechthoek langs de diagonaal, dan steken de hoekpunten langs elkaar heen; de diagonaal is dus GEEN symmetrieas (bij een vierkant wel).',
        { mode: 'mc', trap: 'De diagonaal van een rechthoek ten onrechte als symmetrieas zien' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Welke van de volgende standaard gedrukte hoofdletters heeft precies «2» symmetrieassen, zowel een horizontale als een verticale?',
        good, ['A', 'E', 'S'],
        'De letter ' + good + ' Hij kan zowel van boven naar beneden als van links naar rechts precies op elkaar gevouwen worden (2 symmetrieassen); A en E hebben er maar 1, en S heeft er 0!',
        { mode: 'mc', trap: 'S/N/Z worden vaak ten onrechte als lijnsymmetrisch gezien' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Vouw een vierkant stuk papier «1 keer» dubbel, knip een halve cirkel uit de vouwrand en vouw het papier weer helemaal open. Welke vorm heeft het gat in het midden?',
        'Cirkel', ['Halve cirkel', 'vierkant', 'Driehoek'],
        'Na 1 keer dubbelvouwen en openvouwen sluiten de twee halve cirkels symmetrisch langs de vouwlijn op elkaar aan en vormen altijd een hele cirkel!',
        { mode: 'mc', trap: 'Dubbelvouwen, knippen en symmetrisch openvouwen' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Zet \'algemeen parallellogram, vierkant, gelijkbenig trapezium, rechthoek\' in volgorde van het aantal symmetrieassen van [meeste naar minste] (alleen volledig goed levert punten op):',
        'Vierkant > rechthoek > gelijkbenig trapezium > algemeen parallellogram',
        ['Vierkant > rechthoek > algemeen parallellogram > gelijkbenig trapezium',
         'Vierkant > gelijkbenig trapezium > rechthoek > algemeen parallellogram',
         'Rechthoek > vierkant > gelijkbenig trapezium > algemeen parallellogram'],
        'Het aantal symmetrieassen is: vierkant (4) > rechthoek (2) > gelijkbenig trapezium (1) > algemeen parallellogram (0).',
        { mode: 'mc', trap: 'Vierhoeken ordenen op aantal symmetrieassen (parallellogram is 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'In een lijnsymmetrische figuur zijn punt A en punt B elkaars spiegelbeeld. Als de loodrechte afstand van punt A tot de symmetrieas ' + d + ' cm is, wat is dan de afstand tussen punt A en punt B in cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'De twee symmetrische punten liggen aan weerszijden van de symmetrieas op gelijke afstand ervan, dus de afstand AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Afstand tussen spiegelbeeldpunten is 2 keer de afstand tot de as' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Denkvraag) Vouw een vierkant stuk papier eerst van links naar rechts en daarna van boven naar beneden (twee keer dubbelgevouwen). Knip vervolgens een klein driehoekje van de «hoek zonder vouwranden». Wat gebeurt er als je het papier helemaal openvouwt?',
        'Aan alle vier de buitenhoeken ontbreekt een klein driehoekje (het wordt een achthoek)',
        ['In het midden ontstaat een ruitvormig gat', 'Er ontbreekt maar bij twee hoeken een driehoekje', 'In het midden ontstaan vier kleine gaatjes'],
        'De hoek zonder vouwranden komt overeen met de «vier buitenhoeken» van het uitgevouwen grote vierkant, dus worden alle vier de hoeken afgeknipt. Alleen als je bij het «snijpunt van de twee vouwlijnen (middelhoek)» knipt, ontstaat er een ruitvormig gat in het midden!',
        { mode: 'mc', trap: 'Twee keer vouwen: buitenhoek knippen vs. middelhoek knippen' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Vraagstuk) Een lijnsymmetrische zeshoek wordt door een verticale symmetrieas in twee gelijke helften verdeeld. De drie buitenste zijden van de linkerhelft (zonder de symmetrieas zelf) hebben een lengte van ' + top + ' cm, ' + side + ' cm en ' + bot + ' cm. Wat is de omtrek van de volledige lijnsymmetrische figuur in cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Links en rechts zijn volledig symmetrisch, dus de buitenlengte van de rechterhelft is gelijk aan die van de linkerhelft: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'De symmetrieas ligt binnenin en telt niet mee voor de totale omtrek' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['verhalenboek', 'Stripboeken', 'Wetenschapsboeken', 'Encyclopedieën', 'Geschiedenisboeken'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Aantal boeken') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Hoeveel boeken heeft de bibliotheek volgens het staafdiagram van « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' boeken', [(b.vals[idx] / 10) + ' boeken', (b.vals[idx] + 10) + ' boeken', (b.vals[idx] - 10) + ' boeken'],
        'Elke stap op de verticale as staat voor 10 boeken, ' + b.cats[idx] + ' is ' + (b.vals[idx] / 10) + ' vakjes = ' + b.vals[idx] + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Volgens het staafdiagram staat 1 stap op de verticale as voor 50 boeken. Hoeveel zijn er van « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' boeken', [(b.vals[idx] / 50) + ' boeken', (b.vals[idx] + 50) + ' boeken', (b.vals[idx] / 5) + ' boeken'],
        b.cats[idx] + ' Aflezen op de verticale as: ' + b.vals[idx] + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Hoeveel zijn er volgens het staafdiagram van « ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' boeken', [(b.vals[idx] / 100) + ' boeken', (b.vals[idx] / 10) + ' boeken', (b.vals[idx] + 100) + ' boeken'],
        'Elke stap op de verticale as staat voor 100 boeken, dus het is ' + b.vals[idx] + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Bekijk het staafdiagram. Hoeveel boeken stelt «1 grote stap» op de verticale as voor?',
        step + ' boeken', [(step * 2) + ' boeken', (step / 2) + ' boeken', (step * 5) + ' boeken'],
        'Kijk op de verticale as van 0 tot het eerste streepje: dat is ' + step + ', dus elk vakje stelt voor: ' + step + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Wat is volgens het diagram het verschil tussen het [grootste] en het [kleinste] aantal boeken?',
        diff + ' boeken', [(mx + mn) + ' boeken', mx + ' boeken', (diff / step) + ' boeken'],
        'Hoogste: ' + mx + ' boeken - laagste: ' + mn + ' boeken = ' + diff + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Hoeveel boeken van deze vier soorten zijn er volgens het diagram [samen]?',
        sum + ' boeken', [(sum - b.vals[0]) + ' boeken', (sum + step) + ' boeken', (sum / step) + ' boeken'],
        'Totaal = ' + b.vals.join(' + ') + ' = ' + sum + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Rond het getal « ' + n + ' » af op [tientallen] voordat je een staafdiagram maakt met \'1 stap = 10\'. Wat is de uitkomst?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Kijk naar de eenheden om af te ronden op tientallen: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Rond het getal « ' + n + ' » af op [honderdtallen] voordat je een staafdiagram maakt met \'1 stap = 100\'. Wat is de uitkomst?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Kijk naar de tientallen (bij 5 of hoger naar boven afronden, onder 5 naar beneden): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'In een staafdiagram met \'1 stap = ' + step + ' personen\' moet je weergeven: ' + val + ' personen?',
        grids + ' hokjes', [(grids * 2) + ' hokjes', (grids + 1) + ' hokjes', (val / 10) + ' hokjes'],
        val + ' ÷ ' + step + ' = ' + grids + ' hokjes lang.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Hoeveel zijn er volgens het diagram van « ' + b.cats[0] + '\' en \'' + b.cats[2] + ' » samen?',
        sum + ' boeken', [Math.abs(b.vals[0] - b.vals[2]) + ' boeken', (sum + 50) + ' boeken', (b.vals[1] + b.vals[3]) + ' boeken'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' boeken.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Als de vier aantallen 280, 420, 590 en 710 zijn en de verticale as van het staafdiagram maar 8 stappen hoog is, welke schaalverdeling is dan het meest geschikt?',
        '1 stap = 100', ['1 stap = 10', '1 stap = 20', '1 stap = 50'],
        'Het grootste getal is 710, dus 8 stappen moeten minstens tot 800 reiken: 8 × 100 = 800 (bij 1 stap = 50 kom je maar tot 400, dat is te weinig!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['maandag', 'dinsdag', 'woensdag', 'donderdag'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Hoeveel keer zo groot is het aantal bezoekers op donderdag als op maandag volgens het staafdiagram?',
        '4 keer', ['3 keer', '2 keer', '300 keer'],
        'Donderdag 400 bezoekers ÷ maandag 100 bezoekers = 4 keer.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Aantal leerlingen') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['appel', 'sinaasappel', 'peer', 'druiven'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Volgens het diagram (1 grote stap op de verticale as = 100 stuks) eindigt de staaf voor « ' + cats[idx] + ' » precies midden tussen twee horizontale lijnen (een halve stap). Hoeveel stuks stelt dat voor?',
        vals[idx] + ' appels', [(vals[idx] - 45) + ' appels', (vals[idx] + 50) + ' appels', (vals[idx] - 50) + ' appels'],
        'Elke stap staat voor 100 stuks, dus een «halve stap» staat voor 50 stuks (niet 5!), ' + cats[idx] + ' van de ' + vals[idx] + ' appels.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Aantal'), trap: 'Halve stap bij grote schaal fout aflezen als 5 of 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Rond bij het maken van een staafdiagram met \'1 stap = 50\' het getal « ' + pack[0] + ' » af op het dichtstbijzijnde veelvoud van [50]. Hoeveel teken je?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Vergelijk de afstand van ' + pack[0] + ' tot het vorige en het volgende veelvoud van 50; het dichtstbijzijnde is ' + pack[1] + '。',
        { mode: 'mc', trap: 'Afronden op veelvouden van 50 (geen tientallen/honderdtallen)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Rond het getal « ' + n + ' » af op [tientallen]. Wat is de uitkomst? (Let op het doortellen!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Eenheden 5 of hoger rondt af naar boven (+1 bij tientallen); 9 + 1 = 10 tientallen geeft +1 bij honderdtallen, dus ' + ans + '!',
        { mode: 'fill', trap: 'Afronden met een 9 waarbij je doortelt naar het volgende cijfer' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['minibus', 'bus', 'Metro', 'Lopend'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Het staafdiagram toont met welk vervoermiddel leerlingen naar school gaan. Welk deel van alle ondervraagde leerlingen gaat met de «metro»? (Vereenvoudig de breuk.)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Totaal aantal leerlingen = 50 + 150 + 200 + 100 = 500; metro is 200 leerlingen, dus 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Aantal leerlingen'), trap: 'Vergeten eerst het totaal te berekenen en daarna te vereenvoudigen' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Klas A', 'Klas B', 'Klas C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Het diagram toont de opbrengst van de klassen A, B en C. Samen met klas D hebben de vier klassen in totaal ' + tot + ' euro opgehaald. Hoeveel euro heeft klas D (die in het diagram ontbreekt) opgehaald?',
        dVal + ' euro', [(tot - v[0] - v[1]) + ' euro', (dVal + 50) + ' euro', (v[0] + v[1] + v[2]) + ' euro'],
        'Klassen A, B en C samen = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' euro; klas D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' euro.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Bedrag (euro)'), trap: 'Ontbrekende staaf terugrekenen vanuit het totaal' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Januari', 'Februari', 'Maart', 'April'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Hoeveel stuks zijn er volgens het diagram samen verkocht in de maanden met [minder dan 250 stuks]?',
        '350 stuks', ['650 stuks', '1000 stuks', '200 stuks'],
        'Minder dan 250 stuks waren januari (150) en maart (200), samen 150 + 200 = 350 stuks.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Aantal stuks'), trap: 'Na het filteren alleen de passende maanden optellen' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['chocolade', 'Aardbei', 'Matcha', 'Vanille'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Vraagstuk) Het diagram toont hoeveel bekers ijs van vier smaken een ijssalon in één week heeft verkocht. Elke beker ijs kost ' + price + ' euro. Hoeveel euro heeft de ijssalon deze week in totaal verdiend met de verkoop van ijs?',
        tot.toLocaleString('en-US') + ' euro',
        [(250 * price).toLocaleString('en-US') + ' euro', (700 + price) + ' euro', ((700 - 100) * price).toLocaleString('en-US') + ' euro'],
        'Totaal aantal bekers = 200 + 150 + 100 + 250 = 700 bekers; totale opbrengst = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' euro.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Aantal bekers'), trap: 'Grote getallen uit staafdiagram aflezen en met stuksprijs vermenigvuldigen' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Denkvraag) Het aantal bezoekers van een school is afgerond op [honderdtallen] en in het staafdiagram getekend als ' + r + ' bezoekers. Wat is het «grootst» en «kleinst» mogelijke werkelijke aantal bezoekers?',
        'Hoogste: ' + maxOrig + ' bezoekers, minimaal ' + minOrig + ' kinderen',
        ['Hoogste: ' + (r + 50) + ' bezoekers, minimaal ' + (r - 50) + ' kinderen',
         'Hoogste: ' + (r + 40) + ' bezoekers, minimaal ' + (r - 40) + ' kinderen',
         'Hoogste: ' + (r + 49) + ' bezoekers, minimaal ' + (r - 49) + ' kinderen'],
        'Kijk bij afronden op honderdtallen naar de tientallen: het kleinste getal is ' + minOrig + ' (tiental 5 rondt naar boven af naar ' + r + '); het grootste getal is ' + maxOrig + ' (tiental 4 rondt naar beneden af naar ' + r + ', niet ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Boven- en ondergrens bij afronden bepalen (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Vermenigvuldigen van twee getallen van 2 cijfers met overdracht",null],[1,"70 × 136 = ?","9520",[],"Bereken eerst 7 × 136 = 952 en voeg daarna één 0 toe om 9520 te krijgen. | Beoordelingsschema: Het weglaten van de laatste 0 levert 0 punten op.","fill","Een getal van 3 cijfers vermenigvuldigen met een veelvoud van 10 (eindnul)",null],[2,"Gebruik een handige rekenmethode om de open plekken in te vullen: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Splits 32 in 4 × 8, bereken eerst 8 × 125 = 1000 en vermenigvuldig dan met 4 om 4000 te krijgen. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Associatieve eigenschap van vermenigvuldigen (1000 maken)",null],[1,"Chi Chung spaart elke maand $45. Hij gebruikt al zijn spaargeld van één jaar om een op afstand bestuurbare auto te kopen. Hoeveel kost de op afstand bestuurbare auto?","$540",[],"Er zitten 12 maanden in een jaar.\nPrijs van de op afstand bestuurbare auto: 45 × 12 = 540 (dollar)\nAntwoord: De op afstand bestuurbare auto kost $540. | Beoordelingsschema: Horizontale bewerking, antwoord en slotzin vereist.","word","Verborgen gegeven: 1 jaar = 12 maanden",null],[1,"Een 24-uurssupermarkt heeft een gemiddelde omzet van $265 per uur. Wat is de totale omzet van deze supermarkt in een 'halve dag'?","$3180",[],"Een dag heeft 24 uur, dus een halve dag is 12 uur.\nOmzet voor een halve dag: 265 × 12 = 3180 (dollar)\nAntwoord: De totale omzet voor een halve dag is $3180. | Beoordelingsschema: Vermenigvuldigen met 24 (verkeerd lezen van 'halve dag') levert 0 punten op voor de hele vraag.","word","Verborgen gegeven: halve dag = 12 uur",null],[1,"Een medewerker in een koffiebar verdient $55 per uur en werkt 8 uur per dag. De medewerker werkte vorige maand 22 dagen. Hoeveel heeft de medewerker in totaal verdiend?","$9680",[],"Totaal loon: 55 × 8 × 22 = 440 × 22 = 9680 (dollar)\nAntwoord: De medewerker heeft in totaal $9680 verdiend. | Beoordelingsschema: Ken punten toe voor de juiste horizontale bewerking.","word","Herhaalde vermenigvuldiging van 3 getallen voor loon",null],[1,"Elke krat verse melk bevat 25 pakken en elk pak bevat 236 mL melk. Hoeveel mL verse melk zit er in totaal in 4 kratten?","23600 mL",[],"Totale hoeveelheid melk: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nAntwoord: Er zit in totaal 23600 mL verse melk in 4 kratten. | Beoordelingsschema: Ken punten toe voor de juiste horizontale bewerking; eerst 25 × 4 = 100 uitrekenen verkleint de kans op fouten.","word","Vermenigvuldiging van 3 getallen (25 × 4 = 100 groeperen)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; dus het quotiënt is 27. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Exacte deling door een deler van 2 cijfers",null],[1,"943 ÷ 26 = ? (Schrijf het quotiënt en de rest op)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, dus het antwoord is 36 … 7. | Beoordelingsschema: Zowel het quotiënt als de rest moet juist zijn.","fill","Deling door een deler van 2 cijfers met rest",null],[1,"689 ÷ 34 = ? (Schrijf het quotiënt en de rest op)","20 … 9",[],"34 × 20 = 680 met rest 9. Nadat je 2 op de plaats van de tientallen hebt gekregen, kan 9 niet door 34 worden gedeeld, dus moet er een 0 op de plaats van de eenheden staan, wat 20 … 9 geeft. | Beoordelingsschema: Het weglaten van de 0 op de plaats van de eenheden (2 … 9 schrijven) levert 0 punten op.","fill","Getal van 3 cijfers gedeeld door getal van 2 cijfers met 0 op de plaats van de eenheden in het quotiënt",null],[2,"Mama gebruikt 4 bankbiljetten van $50 om handdoeken te kopen die $18 per stuk kosten. Hoeveel handdoeken kan ze maximaal kopen? (Toon je horizontale bewerking, tussenstappen, antwoord en slotzin)","11 handdoeken",[],"Maximaal aantal handdoeken: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (handdoeken) … 2 (dollar)\nDe overgebleven $2 is niet genoeg om nog een handdoek te kopen.\nAntwoord: Ze kan maximaal 11 handdoeken kopen. | Beoordelingsschema: Naar beneden afronden geeft 11 handdoeken; ten onrechte naar boven afronden naar 12 kost het antwoordpunt.","word","Restlogica: naar beneden afronden ('maximaal'), verborgen totaal (4 × $50)",null],[3,"Deel 490 door het 'grootste even getal van 2 cijfers'. Het quotiënt is ______.","5",[],"Het grootste getal van 2 cijfers is 99 (oneven), dus het grootste even getal van 2 cijfers is 98; 490 ÷ 98 = 5. | Beoordelingsschema: Delen door 99 of 90 levert 0 punten op.","fill","Verborgen kennis: grootste even getal van 2 cijfers = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Eerst delen: 864 ÷ 18 = 48; daarna aftrekken: 520 - 48 = 472. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Volgorde van bewerkingen: delen gaat voor aftrekken",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Bereken eerst binnen de haakjes: 12 × 3 = 36; daarna delen: 216 ÷ 36 = 6; ten slotte 315 - 6 = 309. | Beoordelingsschema: Haakjes negeren en 216 ÷ 12 × 3 = 54 uitrekenen levert 0 punten op.","fill","Gemengde bewerkingen in meerdere stappen met haakjes",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Binnen de haakjes: 14 × 9 = 126, 126 ÷ 21 = 6; daarna 175 + 6 - 46 = 135. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Vermenigvuldigen en delen binnen haakjes gevolgd door optellen en aftrekken",null],[2,"Elke doos mango's bevat 16 mango's en elke doos kiwi's bevat 28 kiwi's. Tante verdeelt 1 doos mango's en 2 dozen kiwi's eerlijk over 4 gezinnen. Hoeveel stuks fruit krijgt elk gezin? (Schrijf één enkele bewerking met haakjes)","18 stuks",[],"Fruit per gezin: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (stuks)\nAntwoord: Elk gezin krijgt 18 stuks fruit. | Beoordelingsschema: Het weglaten van haakjes (16 + 28 × 2 ÷ 4 schrijven) maakt de horizontale bewerking fout en levert 0 punten op voor de hele vraag!","word","Verplichte haakjes in samengestelde bewerking (eerst optellen, dan eerlijk verdelen)",null],[2,"De oorspronkelijke prijs van een lunchbox is $38, en Yan Yee heeft precies genoeg geld om 3 lunchboxen te kopen. Vandaag zijn de lunchboxen in de aanbieding voor $29 per stuk. Nadat ze 2 lunchboxen voor de actieprijs heeft gekocht, heeft Yan Yee nog $______ over.","56",[],"Geld dat Yan Yee eerst had: 38 × 3 = $114; uitgegeven aan 2 lunchboxen in de aanbieding: 29 × 2 = $58; over: 114 - 58 = $56. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Oorspronkelijk budget bepalen met de oorspronkelijke prijs, daarna wisselgeld bij actieprijs",null],[2,"Jonger broertje heeft een pot met 320 fruitsnoepjes. Nadat hij 264 snoepjes heeft opgegeten, maakt hij de rest op in precies twee weken. Tijdens deze twee weken eet hij gemiddeld ______ snoepjes per dag.","4",[],"Twee weken = 14 dagen; overgebleven snoepjes = 320 - 264 = 56; gemiddeld per dag gegeten = 56 ÷ 14 = 4 snoepjes. | Beoordelingsschema: Delen door 2 of 7 levert 0 punten op.","fill","Eerst aftrekken, daarna delen door twee weken (14 dagen)",null],[3,"Gegeven dat 2008 een schrikkeljaar was, hoeveel dagen zijn er dan in totaal in de vijf jaren '2008, 2012, 2016, 2020, 2024'? ______","1830",[],"Alle vijf de jaren zijn veelvouden van 4 (allemaal schrikkeljaren) en hebben elk 366 dagen; totaal aantal dagen = 366 × 5 = 1830 dagen. | Beoordelingsschema: 365 × 5 = 1825 gebruiken levert 0 punten op.","fill","Valkuil: totaal aantal dagen in vijf opeenvolgende schrikkeljaren",null],[1,"De oorspronkelijke prijs van een encyclopedieset is $420 en de actieprijs op de Boekenbeurs is $355. Oudere broer en jongere broer delen de kosten eerlijk om één set voor de actieprijs te kopen. Gemiddeld betaalt iedere persoon ______ dollar ______ cent.","177, 50",[],"De oorspronkelijke prijs van $420 is overbodige informatie. 355 ÷ 2 = $177.5, wat 177 dollar 50 cent is. | Beoordelingsschema: Volledige punten alleen als beide open plekken juist zijn; $0.5 schrijven als 5 cent levert 0 punten op.","fill","Actieset eerlijk delen in dollars en centen (afleider: oorspronkelijke prijs)",null],[2,"Choy sum kost $16 per kg en paksoi kost per kg half zoveel als choy sum. Mama koopt 'van elk 2 kg' choy sum en paksoi. Hoeveel moet ze in totaal betalen?","$48",[],"Prijs van paksoi per kg: 16 ÷ 2 = $8; Totaal te betalen: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dollar)\nAntwoord: Ze moet in totaal $48 betalen. | Beoordelingsschema: Het over het hoofd zien van 'van elk 2 kg' en $24 antwoorden levert 0 punten op voor de hele vraag.","word","Van elk 2 kg kopen + halve eenheidsprijs (tweestapsberekening)",null]],"MATH-P4-03-FACTORS":[[1,"Welke van de volgende getallen zijn deelbaar door 3? (Schrijf alle juiste letters op; alle moeten juist zijn voor punten)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (ja); B: 2+4+6+8=20 (nee); C: 5+0+7+0=12 (ja); D: 6+2+1+4=13 (nee). | Beoordelingsschema: Alle antwoorden moeten juist zijn voor punten.","fill","Deelbaarheid door 3 (som van de cijfers is een veelvoud van 3); alles-of-niets",null],[1,"(a) Wat is het kleinste getal dat bij 782 opgeteld moet worden zodat het deelbaar is door 5? ______; (b) Wat is het kleinste getal dat van 3067 afgetrokken moet worden zodat het deelbaar is door 10? ______.","(a) 3; (b) 7",[],"(a) 3 optellen bij het eenheidscijfer 2 geeft 5 (785), wat deelbaar is door 5; (b) 7 aftrekken van het eenheidscijfer geeft 0 (3060), wat deelbaar is door 10. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Kleinste getal om op te tellen/af te trekken voor deelbaarheid door 5 en 10",null],[2,"Schrijf het kleinste oneven getal van 4 cijfers dat 'deelbaar is door 5': ______","1005",[],"Een getal dat deelbaar is door 5 eindigt op 0 of 5. Omdat het oneven moet zijn, moet het eenheidscijfer 5 zijn. Zet voor het kleinste getal van 4 cijfers 1 op de duizendtallen en 0 op de honderdtallen en tientallen, wat 1005 geeft. | Beoordelingsschema: 1000 (even) of 1025 schrijven levert 0 punten op.","fill","Kleinste oneven getal van 4 cijfers deelbaar door 5",null],[2,"Het getal van 3 cijfers '★52' is deelbaar door 3. De grootst mogelijke waarde van ★ is ______.","8",[],"De som van de cijfers ★ + 5 + 2 = ★ + 7 moet een veelvoud van 3 zijn. ★ kan 2, 5 of 8 zijn, dus de grootste is 8 (852 ÷ 3 = 284). | Beoordelingsschema: 2 of 5 antwoorden (niet de grootste) levert 0 punten op.","fill","Ontbrekend cijfer in getal van 3 cijfers deelbaar door 3 (maximum zoeken)",null],[3,"Het getal van 4 cijfers '2 □ 4 △' is deelbaar door zowel 2 als 3. Vul geschikte cijfers in om dit getal van 4 cijfers zo groot mogelijk te maken: 2 ______ 4 ______","2946",[],"Om de waarde zo groot mogelijk te maken, zet je eerst het honderdtallencijfer □ op het grootste cijfer 9. De som van de cijfers is 2 + 9 + 4 + △ = 15 + △. Om deelbaar te zijn door zowel 2 (even) als 3, moet △ even zijn en van 15 + △ een veelvoud van 3 maken, dus △ kan 0 of 6 zijn. De grootste geeft 6, dus 2946. | Beoordelingsschema: 2848 (niet deelbaar door 3) of 2940 (niet het grootste) schrijven levert 0 punten op.","fill","Grootste getal van 4 cijfers deelbaar door zowel 2 als 3",null],[2,"Wat is het verschil tussen het grootste getal van 2 cijfers en het kleinste getal van 2 cijfers die deelbaar zijn door 3? ______","87",[],"Het grootste getal van 2 cijfers deelbaar door 3 is 99 en het kleinste getal van 2 cijfers deelbaar door 3 is 12; het verschil is 99 - 12 = 87. | Beoordelingsschema: Ten onrechte 3 als het kleinste getal van 2 cijfers nemen (99 - 3 = 96) levert 0 punten op.","fill","Verschil tussen grootste en kleinste veelvouden van 3 van 2 cijfers",null],[1,"Som alle delers van 24 op (alle moeten juist zijn voor punten): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Delerparen: 1×24, 2×12, 3×8, 4×6 — 8 delers in totaal. | Beoordelingsschema: Het weglaten van een deler (vooral 1 of 24) levert 0 punten op voor de hele vraag.","fill","Alle delers opsommen zonder 1 of het getal zelf te vergeten; alles-of-niets",null],[1,"Het 7e veelvoud van een bepaald getal is 63. Van alle delers van dit getal is de kleinste ______ en de grootste ______.","1, 9",[],"Dit getal is 63 ÷ 7 = 9. Voor elk positief geheel getal is de kleinste deler altijd 1 en de grootste deler altijd het getal zelf (9). | Beoordelingsschema: 1 punt voor elke open plek.","fill","Een getal bepalen uit zijn k-de veelvoud, daarna zijn kleinste en grootste deler",null],[1,"Som alle priemgetallen tussen 10 en 25 op (alle moeten juist zijn voor punten): ______","11, 13, 17, 19, 23",[],"Controleer één voor één: 11, 13, 17, 19 en 23 hebben elk maar twee delers (1 en zichzelf); 15 = 3×5 en 21 = 3×7 zijn samengestelde getallen. | Beoordelingsschema: Alle moeten juist zijn voor punten; leerlingen zien 21 vaak ten onrechte aan voor een priemgetal.","fill","Priemgetallen opsommen binnen een bereik (valkuil 15/21/27 vermijden); alles-of-niets",null],[2,"Als P een priemgetal is, welke van de volgende beweringen is dan 'ONJUIST'?","P moet een oneven getal zijn",["P heeft slechts twee delers","1 is een deler van P","2 keer P is een samengesteld getal"],"2 is een priemgetal, maar 2 is een even getal, dus 'P moet een oneven getal zijn' is onjuist! Alle andere beweringen zijn juist. | Beoordelingsschema: Ken een punt toe voor het kiezen van 'P moet een oneven getal zijn'.","mc","2 is het enige even priemgetal (ontkracht de mythe dat alle priemgetallen oneven zijn)",null],[1,"Wanneer twee willekeurige priemgetallen met elkaar worden vermenigvuldigd, wat voor soort getal moet het product dan altijd zijn?","Samengesteld getal",["Priemgetal","Even getal","Oneven getal"],"Noem de twee priemgetallen p en q. Hun product p×q heeft ten minste de delers 1, p, q en p×q (of als p = q, dan heeft het nog steeds 3 delers: 1, p, p²), dus het moet een samengesteld getal zijn. | Beoordelingsschema: Ken een punt toe voor het kiezen van 'Samengesteld getal'.","mc","Product van twee priemgetallen is altijd een samengesteld getal",null]],"MATH-P4-04-HCFLCM":[[1,"Gebruik de opsommethode om de grootste gemene deler (ggd) van 18 en 24 te vinden:\n(a) Alle delers van 18: ______; (b) Alle delers van 24: ______; (c) De ggd van 18 en 24 is ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Hun gemeenschappelijke delers zijn 1, 2, 3 en 6, dus de grootste gemene deler (ggd) is 6. | Beoordelingsschema: Alle delers bij (a) en (b) moeten juist zijn om punten voor die onderdelen te krijgen.","fill","Ggd vinden door opsommen",null],[1,"Gebruik korte deling om de ggd van 24 en 36 te vinden: ______","12",[],"Deel 24 en 36 door 2 om 12 en 18 te krijgen; deel nogmaals door 2 om 6 en 9 te krijgen; deel door 3 om 2 en 3 te krijgen (onderling ondeelbaar). ggd = 2 × 2 × 3 = 12. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord; leerlingen vergeten vaak door de laatste gemeenschappelijke deler 3 te delen en antwoorden 4.","fill","Ggd vinden met korte deling",null],[1,"Bepaal het kleinste gemene veelvoud (kgv) van 12 en 18: ______","36",[],"De ggd van 12 en 18 is 6, met overblijvende quotiënten 2 en 3, dus kgv = 6 × 2 × 3 = 36. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Kgv vinden met korte deling",null],[1,"Gegeven dat 45 een veelvoud is van 9: (a) De ggd van 9 en 45 is ______; (b) Het kgv van 9 en 45 is ______.","(a) 9; (b) 45",[],"Wanneer het grootste getal een veelvoud is van het kleinste getal, geldt ggd = kleinste getal (9) en kgv = grootste getal (45). | Beoordelingsschema: 1 punt voor elke open plek.","fill","Snelkoppeling voor ggd en kgv als het ene getal een veelvoud is van het andere",null],[1,"(a) De ggd van 8 en 9 is ______; (b) Het kgv van 8 en 9 is ______.","(a) 1; (b) 72",[],"Twee opeenvolgende positieve gehele getallen (8 en 9) zijn onderling ondeelbaar: hun ggd is 1 en hun kgv is hun product 8 × 9 = 72. | Beoordelingsschema: 1 punt voor elke open plek; leerlingen schrijven vaak 0 voor de ggd van onderling ondeelbare getallen.","fill","Onderling ondeelbare getallen: ggd = 1 en kgv = product",null],[1,"Het eerste gemeenschappelijke veelvoud (kgv) van 14 en 9 is 126. Hun derde gemeenschappelijke veelvoud is ______.","378",[],"Alle gemeenschappelijke veelvouden zijn veelvouden van het kgv, dus het derde gemeenschappelijke veelvoud = 126 × 3 = 378. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Het k-de gemeenschappelijke veelvoud bepalen vanuit het kgv",null],[2,"Buslijn A vertrekt elke 12 minuten en buslijn B vertrekt elke 15 minuten. Beide buslijnen vertrekken samen om 8:00 uur 's ochtends. Ze vertrekken de volgende keer samen om ______ : ______ uur 's ochtends.","9:00 uur 's ochtends (9 u 0 min)",[],"Het kgv van 12 en 15 is 60 minuten (dus 1 uur); 8:00 uur 's ochtends + 1 uur = 9:00 uur 's ochtends. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Toepassing van kgv in het dagelijks leven: bussen die samen vertrekken",null],[2,"Een lerares heeft 30 potloden en 45 gummen. Ze wil al het schrijfgerei eerlijk verdelen over een aantal identieke cadeaupakketjes zonder dat er iets overblijft. Hoeveel cadeaupakketjes kunnen er maximaal worden gemaakt? ______","15",[],"Het maximale aantal cadeaupakketjes is de ggd van 30 en 45 = 15 pakketjes (elk met 2 potloden en 3 gummen). | Beoordelingsschema: Ggd verwarren met kgv en 90 antwoorden levert 0 punten op.","fill","Toepassing van ggd in het dagelijks leven: maximaal aantal identieke cadeaupakketjes",null],[3,"De ggd van twee getallen is 6 en hun kgv is 36. Gegeven dat een van de getallen 12 is, is het andere getal ______.","18",[],"Met de eigenschap 'Eerste getal × Tweede getal = ggd × kgv': 6 × 36 = 216, dus het andere getal = 216 ÷ 12 = 18. Controle: ggd(12, 18) = 6, kgv(12, 18) = 36. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Het onbekende getal vinden vanuit ggd en kgv",null]],"MATH-P4-06-IMPROPER":[[1,"Welke van de volgende breuken is 'GEEN' onechte breuk?","7/8",["8/8","19/7","15/6"],"Een onechte breuk heeft een teller die groter dan of gelijk aan de noemer is (dus 8/8 is ook een onechte breuk). Alleen 7/8 heeft een teller die kleiner is dan de noemer, waardoor het een echte breuk is. | Beoordelingsschema: Ken een punt toe voor het kiezen van 7/8; leerlingen zien 8/8 vaak ten onrechte aan voor een echte breuk.","mc","Breuk met teller gelijk aan noemer (8/8) is een onechte breuk",null],[1,"Zet 12 5/8 om in een onechte breuk: ______","101/8",[],"Teller = 12 × 8 + 5 = 96 + 5 = 101; noemer blijft 8, wat 101/8 geeft. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Een gemengd getal omzetten in een onechte breuk",null],[1,"Zet 42/8 om in een gemengd getal in de eenvoudigste vorm: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, wat 5 2/8 is. Deel teller en noemer door 2 om te vereenvoudigen tot de eenvoudigste vorm: 5 1/4. | Beoordelingsschema: Niet vereenvoudigen tot de eenvoudigste vorm (5 2/8 schrijven) kost punten of levert 0 punten op (strenge regel vanaf P4!).","fill","Een onechte breuk omzetten in een gemengd getal in de eenvoudigste vorm",null],[1,"Vergelijk en vul '>', '<' of '=' in: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, dus ze zijn gelijk; (b) 13/13 = 1, wat groter is dan de echte breuk 5/6. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Gelijkwaardigheid herkennen tussen gehele getallen en onechte breuken",null],[3,"Zet 7/8, 9/10 en 5/6 in aflopende volgorde (alle moeten juist zijn voor punten): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Elke breuk ligt 1 deel van 1 af: 9/10 ligt 1/10 van 1 af (kleinste verschil), 7/8 ligt 1/8 van 1 af en 5/6 ligt 1/6 van 1 af (grootste verschil). Hoe dichter bij 1, hoe groter de breuk, dus 9/10 > 7/8 > 5/6. | Beoordelingsschema: Alle moeten juist zijn voor punten; klassieke vraag voor hoogwaardig getalbegrip.","fill","Breuken met verschillende noemers vergelijken via afstand tot 1",null]],"MATH-P4-07-EQUIV":[[1,"Vul de open plekken in met geschikte getallen: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Vermenigvuldig teller en noemer met 2 om 10/18 te krijgen en met 6 om 30/54 te krijgen; (b) 7 × 4 = 28, dus 28/4. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Gelijkwaardige breuken door uitbreiden; geheel getal als onechte breuk",null],[1,"Vereenvoudig 36/48 tot de eenvoudigste vorm: ______","3/4",[],"De ggd van 36 en 48 is 12; teller en noemer delen door 12 geeft 3/4. | Beoordelingsschema: Niet vereenvoudigd tot de eenvoudigste vorm (bijv. 6/8 of 9/12) levert 0 punten op.","fill","Een breuk vereenvoudigen tot de eenvoudigste vorm",null],[2,"Zet 0.28, 1.105 en 1 2/10 in aflopende volgorde (alle moeten juist zijn voor punten): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Zet 1 2/10 om in het kommagetal 1.2 (oftewel 1.200). Bij vergelijken van het cijfer van de tienden: 1.200 > 1.105 > 0.28. | Beoordelingsschema: Alle moeten juist zijn voor punten; een veelgemaakte fout is denken dat 1.105 groter is omdat het meer cijfers achter de komma heeft.","fill","Gemengde breuken en kommagetallen ordenen; alles-of-niets",null],[2,"Februari heeft dit jaar 28 dagen, waarvan 1/4 feest- en schoolvakantiedagen zijn en de overige dagen schooldagen. Hoeveel schooldagen zijn er dit jaar in februari? ______","21",[],"Aantal vakantiedagen: 28 ÷ 4 = 7 dagen; schooldagen: 28 - 7 = 21 dagen (of schooldagen vormen 3/4: 28 ÷ 4 × 3 = 21 dagen). | Beoordelingsschema: 7 dagen antwoorden (niet lezen van 'schooldagen') levert 0 punten op.","fill","Aanvullende breuk vinden (schooldagen wanneer vakantiedagen 1/4 zijn)",null],[3,"De figuur rechts is een vierkant raster van 3×3 (9 gelijke kleine vierkantjes in totaal), met 3 hele kleine vierkantjes en 2 halve vierkantjes die langs een diagonaal zijn gearceerd. Welke breuk van de hele figuur is gearceerd?","4/9",[],"2 halve vierkantjes vormen samen 1 heel klein vierkantje; totale gearceerde oppervlakte = 3 + 1 = 4 vierkantjes, wat 4/9 van de hele figuur is. | Beoordelingsschema: Halve vierkantjes als hele vierkantjes tellen (5/9 antwoorden) levert 0 punten op.","fill","Diagonale halve vierkantjes op een raster combineren om de eenvoudigste breuk te vinden",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Als 4/7 = 8/14 = y/21, dan is y = ______.","12",[],"De noemer gaat van 7 naar 21 (× 3), dus vermenigvuldig de teller 4 met 3 om y = 12 te krijgen. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Een onbekende teller vinden met gelijkwaardige breuken",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Geef het antwoord in de eenvoudigste vorm)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Beoordelingsschema: 20/16 of 1 4/16 antwoorden (niet in de eenvoudigste vorm) kost punten.","fill","Breuken met dezelfde noemer optellen, omzetten in gemengd getal en vereenvoudigen",null],[1,"5 5/9 + 4 7/9 = ? (Geef het antwoord in de eenvoudigste vorm)","10 1/3",[],"Gehele getallen: 5 + 4 = 9; breuken: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; totaal = 9 + 1 1/3 = 10 1/3. | Beoordelingsschema: 9 12/9 of 10 3/9 antwoorden (niet vereenvoudigd) kost punten.","fill","Gemengde getallen optellen met overdracht en vereenvoudigen",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Herschrijf 8 als 7 10/10; 7 - 2 = 5 en 10/10 - 3/10 = 7/10, wat 5 7/10 geeft. | Beoordelingsschema: Veelgemaakte fout: 8 - 2 = 6 doen zonder 1 te lenen en 6 3/10 schrijven (levert 0 punten op).","fill","Een gemengd getal aftrekken van een geheel getal met lenen",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Geef het antwoord in de eenvoudigste vorm)","3 4/7",[],"Breukdeel: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; het gehele getal 3 erbij geeft 3 4/7. | Beoordelingsschema: 3 8/14 laten staan zonder te vereenvoudigen kost punten.","fill","Gemengd optellen en aftrekken van gelijknamige breuken met vereenvoudigen",null],[2,"6 1/12 - 2 7/12 = ? (Geef het antwoord in de eenvoudigste vorm)","3 1/2",[],"1/12 is kleiner dan 7/12, dus leen 1 van 6 om te herschrijven als 5 13/12; 5 - 2 = 3 en 13/12 - 7/12 = 6/12 = 1/2, wat 3 1/2 geeft. | Beoordelingsschema: 3 6/12 schrijven (niet vereenvoudigd) kost punten.","fill","Gemengde getallen aftrekken met lenen en vereenvoudigen",null],[1,"Jongere zus weegt 34 3/8 kg en oudere zus weegt 41 3/8 kg. Wat is hun totale gewicht in kg? (Geef het antwoord in de eenvoudigste vorm)","75 3/4 kg",[],"Totaal gewicht: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nAntwoord: Hun totale gewicht is 75 3/4 kg. | Beoordelingsschema: Niet vereenvoudigen (75 6/8) kost het antwoordpunt.","word","Redactiesom over optellen van gemengde getallen met dezelfde noemer",null],[2,"Een groen lint is 5 3/10 m lang. Een oranje lint is 3 7/10 m korter dan het groene lint. Wat is de totale lengte van de twee linten in m? (Toon je berekening; geef het antwoord in de eenvoudigste vorm)","6 9/10 m",[],"Lengte van het oranje lint: 5 3/10 - 3 7/10 = 1 6/10 (m)\nTotale lengte: 5 3/10 + 1 6/10 = 6 9/10 (m)\nAntwoord: De totale lengte van de twee linten is 6 9/10 m. | Beoordelingsschema: Veelgemaakte fout: stoppen na het vinden van het oranje lint en vergeten het groene lint erbij op te tellen!","word","Tweestapsredactiesom met gemengde getallen (eerst aftrekken, dan optellen); eenvoudigste vorm",null],[2,"Een bouwteam repareert een weg van 40 m. Ze repareerden 's ochtends 18 5/8 m en 's middags 19 7/8 m. Hoeveel meter van de weg is nog niet gerepareerd? (Geef het antwoord in de eenvoudigste vorm)","1 1/2 m",[],"Nog niet gerepareerde lengte: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nAntwoord: 1 1/2 m van de weg is nog niet gerepareerd. | Beoordelingsschema: Niet vereenvoudigen (1 4/8) kost punten.","word","Geheel getal min som van twee gemengde getallen; vereenvoudigen verplicht",null]],"MATH-P4-09-DEC1":[[1,"Elk groot vierkant raster stelt 1 voor.\n(a) Druk het gearceerde deel uit als een kommagetal: ______; (b) Schrijf dit kommagetal in woorden: ______.","(a) 2.06; (b) twee komma nul zes",[],"2 hele vierkanten stellen 2 voor en 6 van de 100 kleine vierkantjes stellen 0.06 voor, wat 2.06 geeft, uitgesproken als 'twee komma nul zes'. | Beoordelingsschema: 2.6 schrijven levert 0 punten op; cijfers achter de komma moeten afzonderlijk worden uitgesproken.","fill","Honderdraster-weergave van een kommagetal met 2 decimalen en een nul als plaatsaanduiding",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"In het getal '364.287': (a) staat het cijfer '8' op de plaats van de ______; (b) staat het cijfer '2' voor ______.","(a) honderdsten; (b) 0.2 (of 2/10)",[],"De plaatsen achter de komma zijn tienden, honderdsten en duizendsten. '8' staat op de plaats van de honderdsten; '2' staat op de plaats van de tienden en staat voor 0.2. | Beoordelingsschema: 1 punt voor elke open plek; 'honderdtallen' schrijven bij (a) levert 0 punten op.","fill","Decimale plaatswaarde en waarde van een cijfer",null],[1,"Druk de volgende breuken uit als kommagetallen: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Noemer 100 heeft 2 decimalen (5/100 = 0.05); noemer 1000 heeft 3 decimalen (24/1000 = 0.024). | Beoordelingsschema: 1 punt voor elke open plek; 7.5 schrijven bij (b) of 3.24 bij (c) levert 0 punten op.","fill","Tiendelige breuken omzetten in kommagetallen met plaatsaanduidende nullen",null],[2,"Zet de eenheden om met kommagetallen of gehele getallen: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, dus 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, dus 7.005 km. | Beoordelingsschema: 1 punt voor elke open plek; veelvoorkomende valkuilen: 6007 of 670 schrijven bij (b), of 7.05 bij (c).","fill","Samengestelde eenheden omzetten in enkele eenheden met kommagetallen en nullen",null],[1,"Gebruik de cijferkaartjes '5, 0, 3' en het decimaaltekenkaartje '.' elk één keer om het kleinst mogelijke getal met 2 decimalen te vormen: ______","0.35",[],"Zet 0 op de plaats van de eenheden om het gehele deel zo klein mogelijk te maken, zet het kleinere cijfer 3 op de plaats van de tienden en 5 op de plaats van de honderdsten, wat 0.35 geeft. | Beoordelingsschema: 3.05 schrijven levert 0 punten op (0 mag wel op de eenhedenplaats van een kommagetal staan!).","fill","Het kleinste getal met 2 decimalen vormen uit cijferkaartjes",null],[1,"Rond de volgende getallen af: (a) Rond 96 af op het dichtstbijzijnde tiental: ______; (b) Rond 581 af op het dichtstbijzijnde honderdtal: ______.","(a) 100; (b) 600",[],"(a) Het eenheidscijfer 6 ≥ 5 rondt naar boven af, dus 90 + 10 = 100; (b) Het tientallencijfer 8 ≥ 5 rondt naar boven af tot 600. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Afronden op het dichtstbijzijnde tiental en honderdtal",null],[2,"Welk van de volgende getallen geeft 35000 bij afronden op het 'dichtstbijzijnde honderdtal'?","34991",["35711","34063","35528"],"Kijk bij afronden op het dichtstbijzijnde honderdtal naar het tientallencijfer: 35711 → 35700; 34063 → 34100; 35528 → 35500; bij 34991 rondt het tientallencijfer 9 naar boven af, waardoor het honderdtallencijfer (9 + 1 = 10) doorschuift naar de duizendtallen en 35000 geeft! | Beoordelingsschema: Ken een punt toe voor het kiezen van 34991.","mc","Valkuil: afronden met opeenvolgende overdracht (34991 → 35000)",null],[3,"Uit een winkeloverzicht blijkt dat er ongeveer 60 stuks van een artikel zijn verkocht (afgerond op het dichtstbijzijnde tiental). Wat is het verschil tussen de 'grootste' en 'kleinste' mogelijke werkelijke verkoop?","9 stuks",["5 stuks","10 stuks","11 stuks"],"Gehele getallen die op het dichtstbijzijnde tiental afronden naar 60 liggen van 55 tot 64. Het verschil tussen het grootste (64) en kleinste (55) is 64 - 55 = 9 stuks. | Beoordelingsschema: Ken een punt toe voor het kiezen van 9 stuks; veel leerlingen tellen 65 ten onrechte mee en antwoorden 10 stuks.","mc","Boven- en ondergrens bepalen van een op het dichtstbijzijnde tiental afgerond getal",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Beschouw 8 als 8.00 en zet de decimalen recht onder elkaar: 8.00 + 7.65 = 15.65. | Beoordelingsschema: 8 verkeerd uitlijnen met de honderdsten (7.73 schrijven) levert 0 punten op.","fill","Een geheel getal en een kommagetal optellen (decimalen recht onder elkaar)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; verwijder de overbodige eindnul en schrijf 14.2. | Beoordelingsschema: Bij examens op de basisschool moeten betekenisloze eindnullen achter de komma worden weggelaten (tenzij een bepaald aantal decimalen wordt gevraagd).","fill","Getallen met 2 decimalen optellen en eindnul weglaten",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Beoordelingsschema: Veelgemaakte fout: .78 rechtstreeks overnemen en 8.78 antwoorden (levert 0 punten op).","fill","Een getal met 2 decimalen aftrekken van een geheel getal met lenen",null],[2,"Wat is in het getal '15.56' het verschil tussen de waarden die de twee '5'-en voorstellen? ______","4.5",[],"De '5' op de eenhedenplaats stelt 5 voor en de '5' op de tiendenplaats stelt 0.5 voor; hun verschil is 5 - 0.5 = 4.5. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Verschil tussen waarden van hetzelfde cijfer op verschillende decimale plaatsen",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Tel eerst op voordat je aftrekt om negatieve getallen te vermijden: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Termen bij optellen en aftrekken van kommagetallen herschikken om negatieve getallen te vermijden",null],[3,"Als 20.54 - 15.7 + ▲ = 24.1, dan is ▲ = ______.","19.26",[],"Bereken eerst het bekende deel links: 20.54 - 15.7 = 4.84; dus 4.84 + ▲ = 24.1, zodat ▲ = 24.1 - 4.84 = 19.26. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Omgekeerde berekening om een onbekende te vinden bij gemengde bewerkingen met kommagetallen",null],[2,"Meneer Chan fietste 2400 m van Stad A naar Stad B en fietste daarna 2 km 850 m naar Stad C. Hij fietste in totaal ______ km (geef je antwoord als een kommagetal).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Beoordelingsschema: Geef het antwoord als een kommagetal in km (laat eventuele eindnullen weg).","fill","Eenheden omzetten naar kommagetallen en optellen (m en km)",null]],"MATH-P4-12-AREA1":[[1,"De oppervlakte van een Hongkongse banknoot van $20 is ongeveer 98 ______.","vierkante centimeter",["centimeter","meter","vierkante meter"],"Oppervlakte moet worden gemeten in 'vierkante' eenheden; een banknoot meet ongeveer 14 cm × 7 cm ≈ 98 vierkante centimeter. | Beoordelingsschema: Ken een punt toe voor het kiezen van vierkante centimeter.","mc","Lengte-eenheden onderscheiden van oppervlakte-eenheden",null],[1,"Een vierkante houten plank heeft een zijde van 8 m. Wat is de oppervlakte in m²?","64 m²",["16 m²","32 m²","80 m²"],"Oppervlakte van een vierkant = zijde × zijde = 8 × 8 = 64 m² (32 m is de omtrek, niet de oppervlakte). | Beoordelingsschema: Ken een punt toe voor het kiezen van 64 m².","mc","Oppervlakte en omtrek van een vierkant verwarren (8×8 vs 8×4)",null],[1,"Een rechthoekig stuk karton heeft een oppervlakte van 96 cm² en een breedte van 8 cm. De lengte is ______ cm.","12",[],"Lengte = Oppervlakte ÷ Breedte = 96 ÷ 8 = 12 cm. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Lengte van een rechthoek vinden uit oppervlakte en breedte",null],[1,"Een rechthoekig grasveld is 36 m lang en de breedte is de helft van de lengte. Wat is de oppervlakte van dit grasveld in m²?","648 m²",[],"Breedte = 36 ÷ 2 = 18 (m)\nOppervlakte van het grasveld: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nAntwoord: De oppervlakte van dit grasveld is 648 m². | Beoordelingsschema: Horizontale bewerking, eenheden en slotzin vereist.","word","Breedte is de helft van de lengte, daarna oppervlakte berekenen",null],[1,"Bekijk de gearceerde figuur op het ruitjespapier (elk klein vierkantje heeft een zijde van 1 cm en een oppervlakte van 1 cm²): er zijn 11 hele vierkantjes en 4 halve vierkante driehoekjes. De oppervlakte van het gearceerde deel is ______ cm².","13",[],"4 halve vierkantjes vormen samen 2 hele vierkantjes; totale oppervlakte = 11 + 2 = 13 cm². | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Vierkantjes tellen op ruitjespapier (2 halve vierkantjes = 1 heel vierkantje)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Een leraar knipt een groot vel tekenpapier precies in 4 gelijke delen en elk deel is een vierkant met een zijde van 9 cm. Wat was de oorspronkelijke oppervlakte van het grote tekenpapier in cm²?","324 cm²",[],"Oorspronkelijke oppervlakte van het tekenpapier: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nAntwoord: De oorspronkelijke oppervlakte van het grote tekenpapier was 324 cm². | Beoordelingsschema: Veelgemaakte fout: 9 × 4 = 36 uitrekenen (ten onrechte de omtrek berekenen).","word","Oorspronkelijke oppervlakte vinden van papier dat in 4 gelijke vierkanten is geknipt",null],[2,"Een rechthoekige vloermat is 4 m lang en 200 cm breed. De oppervlakte van deze vloermat is ______ m².","8",[],"Zet eerst alle eenheden om naar meter: 200 cm = 2 m; Oppervlakte = 4 × 2 = 8 m². | Beoordelingsschema: Rechtstreeks 4 × 200 = 800 uitrekenen levert 0 punten op!","fill","Gemengde lengte-eenheden bij oppervlakteberekening (eerst cm naar m omzetten)",null],[2,"Een stuk ijzerdraad van 1 m lang wordt precies tot een vierkant gebogen. De oppervlakte van dit vierkant is ______ cm².","625",[],"1 m = 100 cm; zijde van het vierkant = 100 ÷ 4 = 25 cm; Oppervlakte = 25 × 25 = 625 cm². | Beoordelingsschema: Ken een punt toe voor het juiste antwoord; dubbele valkuil (omzetten naar 100 cm, delen door 4 voor de zijde en daarna kwadrateren).","fill","Draad van 1 m gebogen tot een vierkant: eenheden omzetten + van omtrek naar oppervlakte",null],[2,"Een rechthoekig grasveld heeft een omtrek van 256 m en een breedte van 58 m. Wat is de oppervlakte van dit grasveld in m²? (Toon je horizontale bewerking, tussenstappen, antwoord en slotzin)","4060 m²",[],"Lengte van de rechthoek = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nOppervlakte van het grasveld: 70 × 58 = 4060 (m²)\nAntwoord: De oppervlakte van dit grasveld is 4060 m². | Beoordelingsschema: Lengte vinden (2 punten), oppervlakte vinden (2 punten), eenheden en slotzin (2 punten).","word","Oppervlakte vinden vanuit de omtrek (klassieke toetsvraag)",null],[2,"Uit een rechthoekig stuk knutselpapier van 18 cm lang en 11 cm breed wordt het 'grootst' mogelijke vierkant geknipt. De oppervlakte van het overgebleven deel is ______ cm².","77",[],"De zijde van het grootste vierkant is gelijk aan de breedte van de rechthoek (11 cm). Het overgebleven deel is 11 cm lang en 18 - 11 = 7 cm breed, dus de oppervlakte = 11 × 7 = 77 cm² (of 18×11 - 11×11 = 77). | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Het grootste vierkant uit een rechthoek knippen en de resterende oppervlakte vinden",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Herhaling van inhouds- en lengtematen omrekenen",null],[1,"Vlucht HX101 vertrekt uit Hongkong om `10:20`, en vlucht HX102 vertrekt om `16:55`. Het verschil tussen de vertrektijden van de twee vluchten is ______ uur ______ minuten.","6, 35",[],"16:55 min 10:20 = 6 uur 35 minuten. | Beoordelingsschema: Beide open plekken moeten juist zijn voor punten.","fill","Tijdsinterval berekenen tussen vluchtvertrektijden",null],[2,"De kerst- en nieuwjaarsvakantie van de school begint op 23 december en eindigt op 3 januari van het volgende jaar (beide dagen inbegrepen). Hoeveel dagen duurt de hele vakantie? ______","12",[],"December heeft 31 dagen: dagen in december = 31 - 23 + 1 = 9 dagen; dagen in januari = 3 dagen; totaal = 9 + 3 = 12 dagen. | Beoordelingsschema: Vergeten 1 op te tellen (31 - 23 = 8 berekenen) of vergeten dat december 31 dagen heeft levert 0 punten op.","fill","Jaaroverschrijdend inclusief dagen tellen (december heeft 31 dagen)",null]],"MATH-P4-11-PERIM":[[1,"Bereken de omtrek van de volgende figuren:\n(a) Een vierkant met een zijde van 7 cm heeft een omtrek van ______ cm;\n(b) Een rechthoek met een lengte van 23 m en een breedte van 11 m heeft een omtrek van ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Beoordelingsschema: 1 punt voor elke open plek; veelgemaakte fout bij (b) is vergeten met 2 te vermenigvuldigen en 34 m te schrijven.","fill","Omtrek van vierkant en rechthoek",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Een rechthoekig bloemperk heeft een omtrek van 72 m en een lengte van 22 m. Wat is de breedte in m?","14 m",["28 m","36 m","50 m"],"Lengte + Breedte = 72 ÷ 2 = 36 m; Breedte = 36 - 22 = 14 m. | Beoordelingsschema: Ken een punt toe voor het kiezen van 14 m; afleider 50 m = 72 - 22 (vergeten door 2 te delen).","mc","Breedte van een rechthoek vinden uit omtrek en lengte",null],[2,"Bereken de omtrek van de trapfiguur rechts (alle hoeken zijn rechte hoeken). De omtrek van deze figuur is ______ cm.","84",[],"Met de verschuivingsmethode schuif je de horizontale treden rechtsboven omhoog en de verticale treden naar rechts om een volledige rechthoek van 24 cm bij 18 cm te vormen! Omtrek = (24 + 18) × 2 = 84 cm. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord; leerlingen geven vaak op omdat niet alle afzonderlijke trede-lengtes gegeven zijn.","fill","Verschuivingsmethode voor de omtrek van een trapfiguur",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Uit het midden van de bovenrand van een rechthoekig papier van 20 cm lang en 14 cm breed wordt een rechthoekige inkeping van 6 cm breed en 5 cm diep geknipt (waardoor een U-vorm ontstaat). De omtrek van de overgebleven figuur is ______ cm.","78",[],"Als je de onderste rand van de inkeping (6 cm) omhoog schuift, herstel je de oorspronkelijke bovenrand, maar de twee verticale binnenranden van elk 5 cm kunnen niet worden weggestreept en moeten worden opgeteld! Omtrek = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Beoordelingsschema: Blind de trap-snelkoppeling toepassen en 68 cm antwoorden (de twee binnenranden van 5 cm vergeten) levert 0 punten op!","fill","Holle U-vorm omtrek (moet de twee verticale binnenranden meetellen)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 identieke vierkanten, elk met een zijde van 6 cm, worden naast elkaar op een rij gelegd om één grote rechthoek te vormen. De omtrek van deze grote rechthoek is ______ cm.","48",[],"Lengte van de grote rechthoek = 6 × 3 = 18 cm, breedte = 6 cm; Omtrek = (18 + 6) × 2 = 48 cm (je mag niet 24 × 3 = 72 cm doen omdat 4 rakende zijden aan de binnenkant verborgen zitten). | Beoordelingsschema: De omtrekken van 3 vierkanten optellen (72 cm) levert 0 punten op.","fill","Verandering van omtrek bij het naast elkaar leggen van vierkanten (verborgen binnenranden)",null]],"MATH-P4-13-AREA2":[[1,"De figuur rechts wordt gevormd door een rechthoek van 7 cm bij 5 cm en een vierkant met zijde 4 cm naast elkaar te plaatsen (zonder overlapping). De totale oppervlakte van de figuur is ______ cm².","51",[],"Oppervlakte van rechthoek = 7 × 5 = 35 cm²; Oppervlakte van vierkant = 4 × 4 = 16 cm²; Totale oppervlakte = 35 + 16 = 51 cm². | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Splitsingsmethode voor de oppervlakte van een L-vormige samengestelde figuur",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Twee identieke rechthoekige kaarten (elk 8 cm lang en 2 cm breed) overlappen elkaar gedeeltelijk onder rechte hoeken en vormen een kruisvorm. Wat is de totale oppervlakte die door de hele figuur wordt bedekt in cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Som van de oppervlakten van de twee kaarten = 8 × 2 × 2 = 32 cm²; het overlappende gebied in het midden is een vierkant met zijde 2 cm (oppervlakte = 2 × 2 = 4 cm²); netto bedekte oppervlakte = 32 - 4 = 28 cm². | Beoordelingsschema: Ken een punt toe voor het kiezen van 28 cm²; afleider 32 cm² test of men vergeet het overlappende deel af te trekken!","mc","Oppervlakte van overlappende figuren (moet het overlappende vierkant aftrekken)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Een rechthoekige fotolijst is 14 cm lang en 10 cm breed, met een binnenste rechthoekige opening van 8 cm lang en 6 cm breed voor de foto. De oppervlakte van de houten rand (gearceerd deel) is ______ cm².","92",[],"Oppervlakte van grote rechthoek = 14 × 10 = 140 cm²; Oppervlakte van binnenste lege opening = 8 × 6 = 48 cm²; Gearceerde oppervlakte = 140 - 48 = 92 cm². | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Aanvullingsmethode (buiten min binnen) voor oppervlakte van een holle fotolijst",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Volgens de inclusieve indeling van vierhoeken, welke van de volgende vierhoeken is een 'soort rechthoek'?","Vierkant",["Ruit","Trapezium","Algemeen parallellogram"],"Een vierkant heeft vier rechte hoeken en overstaande zijden die gelijk en evenwijdig zijn, wat volledig voldoet aan de definitie van een rechthoek. Daarom is een vierkant een soort rechthoek (evenals een ruit en een parallellogram). | Beoordelingsschema: Ken een punt toe voor het kiezen van Vierkant.","mc","Inclusieve hiërarchie van vierhoeken: een vierkant is een soort rechthoek",null],[1,"Welke van de volgende zijn 'gemeenschappelijke' eigenschappen van een algemeen parallellogram en een ruit?\nI. Twee paar overstaande zijden zijn even lang  II. Twee paar overstaande zijden zijn evenwijdig  III. Alle vier de zijden zijn even lang","Alleen I en II",["Alleen I en III","Alleen II en III","I, II en III"],"Beide hebben twee paar overstaande zijden die evenwijdig en even lang zijn (I en II); echter alleen een ruit heeft noodzakelijkerwijs alle vier de zijden even lang (III geldt niet voor een algemeen parallellogram). | Beoordelingsschema: Ken een punt toe voor het kiezen van 'Alleen I en II'.","mc","Gemeenschappelijke eigenschappen van parallellogram en ruit (I/II/III meerkeuzevraag)",null],[1,"Tsz Lok heeft 3 bamboestokjes van 5 cm, 5 cm en 8 cm. Om een parallellogram te vormen, heeft hij nog één bamboestokje nodig met een lengte van ______ cm.","8",[],"Overstaande zijden van een parallellogram zijn even lang. Hij heeft al twee stokjes van 5 cm en één stokje van 8 cm, dus hij heeft nog één stokje van 8 cm nodig. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","De ontbrekende zijde vinden om een parallellogram te vormen",null],[1,"Op een ruitjespapier van 5×5 vormt het op volgorde verbinden van de vier hoekpunten (2, 4), (4, 2), (2, 0) en (0, 2) een vierkant. Als het linker- en rechterhoekpunt in plaats daarvan naar binnen worden verplaatst naar (3, 2) en (1, 2), heeft de ontstane figuur vier gelijke zijden en geen rechte hoeken. Het is een ______.","ruit",[],"De diagonalen snijden elkaar loodrecht middendoor, maar zijn ongelijk van lengte (4 eenheden verticaal, 2 eenheden horizontaal). Alle vier de schuine zijden zijn gelijk zonder rechte hoeken, dus het moet een ruit zijn. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Een ruit tekenen op een spijkerbord/ruitjespapier (4 gelijke zijden, geen rechte hoeken)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin heeft twee houten stokjes van 5 cm en 8 cm. Welk van de volgende stokjes moet hij toevoegen om een driehoek te kunnen vormen?","8 cm",["3 cm","13 cm","15 cm"],"De derde zijde moet groter zijn dan het verschil van de twee zijden (8 - 5 = 3 cm) en kleiner dan hun som (8 + 5 = 13 cm), dus tussen 4 cm en 12 cm, waardoor 8 cm juist is. | Beoordelingsschema: Ken een punt toe voor het kiezen van 8 cm; 3 cm (3+5=8) en 13 cm (5+8=13) liggen op de grens en kunnen geen driehoek vormen.","mc","Driehoeksongelijkheid: geldig lengtebereik van de derde zijde",null]],"MATH-P4-16-DISSECT":[[2,"Door twee identieke 'gelijkbenige rechthoekige driehoeken' langs gelijke zijden aan elkaar te leggen, welke van de volgende figuren kan dan 'NIET' worden gevormd?","Trapezium",["Vierkant","Parallellogram","Grotere gelijkbenige rechthoekige driehoek"],"Aan elkaar leggen langs de schuine zijden geeft een vierkant; aan elkaar leggen langs de rechthoekszijden geeft een grotere gelijkbenige rechthoekige driehoek of een parallellogram; geen enkele opstelling kan een trapezium met slechts één paar evenwijdige zijden vormen. | Beoordelingsschema: Ken een punt toe voor het kiezen van Trapezium.","mc","Twee identieke gelijkbenige rechthoekige driehoeken samenvoegen (kan geen trapezium vormen)",null],[1,"Wanneer twee identieke ruiten (die geen vierkanten zijn) langs één zijde aan elkaar worden gelegd, vormen ze altijd een ______.","Parallellogram",["Vierkant","Rechthoek","Trapezium"],"Een ruit heeft evenwijdige overstaande zijden en vier gelijke zijden; door twee identieke ruiten naast elkaar te leggen blijven de boven-/onderranden evenwijdig en de linker-/rechterranden evenwijdig, waardoor een parallellogram ontstaat. | Beoordelingsschema: Ken een punt toe voor het kiezen van Parallellogram.","mc","Twee identieke ruiten samenvoegen",null],[1,"(a) 4 identieke gelijkzijdige driehoeken kunnen worden samengevoegd tot een ______; (b) 2 driehoeken en 3 rechthoeken kunnen worden samengevoegd tot een ______.","(a) driehoekige piramide; (b) driehoekig prisma",[],"(a) 1 driehoekig grondvlak + 3 driehoekige zijvlakken = driehoekige piramide; (b) 2 driehoekige grondvlakken + 3 rechthoekige zijvlakken = driehoekig prisma. | Beoordelingsschema: 1 punt voor elke open plek.","fill","3D-figuren herkennen aan hun 2D-zijvlakken",null],[3,"De figuur rechts wordt gevormd door 4 identieke kleine gelijkzijdige driehoeken die samen één grote gelijkzijdige driehoek maken (1 bovenaan, 3 op de onderste rij: rechtop-links, omgekeerd-midden, rechtop-rechts). Hoeveel 'ruiten' kunnen in totaal in deze figuur worden geteld?","3",[],"De omgekeerde gelijkzijdige driehoek in het midden kan afzonderlijk worden gecombineerd met de 'bovenste driehoek', de 'driehoek linksonder' en de 'driehoek rechtsonder', wat 3 ruiten in verschillende richtingen vormt! | Beoordelingsschema: De schuine ruiten missen en 1 of 2 antwoorden levert 0 punten op.","fill","Alle ruiten in een samengestelde driehoeksfiguur tellen zonder er een over te slaan",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Welke van de volgende 2D-figuren is 'GEEN' lijnsymmetrische figuur (dat wil zeggen: heeft 0 symmetrieassen)?","Algemeen parallellogram (noch een rechthoek noch een ruit)",["Rechthoek","Ruit","Gelijkbenig trapezium"],"Een rechthoek heeft 2 symmetrieassen, een ruit heeft er 2 en een gelijkbenig trapezium heeft er 1. Een algemeen parallellogram kan langs geen enkele rechte lijn zo worden gevouwen dat de twee helften volledig op elkaar vallen, dus het heeft 0 symmetrieassen! | Beoordelingsschema: Ken een punt toe voor het kiezen van Algemeen parallellogram; de belangrijkste symmetrievalkuil in examens!","mc","Algemeen parallellogram heeft 0 symmetrieassen",null],[1,"Schrijf het aantal symmetrieassen voor elke 2D-figuur op: (a) Een vierkant heeft ______; (b) Een gelijkzijdige driehoek heeft ______; (c) Een rechthoek (geen vierkant) heeft ______.","(a) 4; (b) 3; (c) 2",[],"Een vierkant heeft er 4 (2 middellijnen en 2 diagonalen); een gelijkzijdige driehoek heeft er 3; een rechthoek heeft er maar 2 (vouwen langs een diagonaal laat de helften niet op elkaar vallen!). | Beoordelingsschema: 1 punt voor elke open plek; (c) wordt vaak ten onrechte beantwoord met 4.","fill","Aantal symmetrieassen van veelvoorkomende veelhoeken",null],[1,"Welke van de volgende Engelse letters zijn lijnsymmetrische figuren? (Alle moeten juist zijn voor punten) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M en T hebben elk 1 verticale symmetrieas; H heeft 2 symmetrieassen; F, N en S hebben geen symmetrieassen (let op: N en S hebben alleen draaisymmetrie, geen lijnsymmetrie). | Beoordelingsschema: Alle moeten juist zijn voor punten; leerlingen verwarren draaisymmetrie (N, S) vaak met lijnsymmetrie.","fill","Lijnsymmetrische Engelse letters herkennen; alles-of-niets",null]],"MATH-P4-14-COMPASS8":[[1,"Als Sze Ki op dit moment naar het 'zuidoosten (ZO)' kijkt, welke richting ligt dan achter haar?","Noordwest (NW)",["Zuidwest (ZW)","Noordoost (NO)","West (W)"],"Oost ligt tegenover West en Zuid ligt tegenover Noord, dus de tegenovergestelde richting van zuidoost (ZO) is noordwest (NW). | Beoordelingsschema: Ken een punt toe voor het kiezen van Noordwest (NW).","mc","Tegenovergestelde richtingen onder de 8 windstreken",null],[1,"Tsz Lok kijkt naar het noordoosten (NO). (a) Nadat hij één rechte hoek naar rechts draait, kijkt hij naar ______; (b) Als hij in plaats daarvan twee rechte hoeken naar links draait, kijkt hij naar ______.","(a) Zuidoost (ZO); (b) Zuidwest (ZW)",[],"8 windstreken met de klok mee: N → NO → O → ZO → Z → ZW → W → NW. Elke rechte hoek (90°) verschuift 2 stappen: 90° naar rechts draaien vanaf NO komt uit bij ZO; 180° draaien komt uit bij de tegenovergestelde richting ZW. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Draaien over rechte hoeken (90°/180° met de klok mee/tegen de klok in) op het 8-puntskompas",null],[1,"Bekijk de plattegrond van het Dierenpark (Noord is boven; 3×3-raster: bovenste rij 'School, Haaienhal, Theater' | middelste rij 'Pandahal, Busstation, Toilet' | onderste rij 'Kiosk, Pinguïnhal, Postkantoor'):\n(a) Het Postkantoor ligt ten ______ van het Busstation;\n(b) De School ligt ten ______ van het Busstation;\n(c) De ______ ligt ten zuidwesten (ZW) van het Busstation.","(a) Zuidoosten (ZO); (b) Noordwesten (NW); (c) Kiosk",[],"Met het Busstation als middelpunt: Postkantoor (rechtsonder) ligt ten ZO; School (linksboven) ligt ten NW; Kiosk (linksonder) ligt ten ZW. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Relatieve plaatsbepaling op een 8-richtingen-rasterkaart",{"kind":"grid_map_8dir","northArrow":"up","grid":[["School","Haaienhal","Theater"],["Pandahal","Busstation","Toilet"],["Kiosk","Pinguïnhal","Postkantoor"]]}],[2,"Op de 3×3-plattegrond van het schoolplein (Noord is boven: bovenste rij 'Kiosk, Bloemperk, Kas' | middelste rij 'Punt A, Punt B, Punt C' | onderste rij 'Ingang, Punt D, Hal') staat Summer 'ten zuidoosten (ZO) van de Kiosk' en ook 'ten zuidwesten (ZW) van de Kas'. Op welk punt staat Summer? ______","Punt B",[],"De ZO-diagonaal vanaf de Kiosk (linksboven) loopt door 'Punt B, Hal'; de ZW-diagonaal vanaf de Kas (rechtsboven) loopt door 'Punt B, Ingang'; hun snijpunt is 'Punt B'. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord.","fill","Een snijpunt vinden aan de hand van twee kompasrichtingen",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Kiosk","Bloemperk","Kas"],["Punt A","Punt B","Punt C"],["Ingang","Punt D","Hal"]]}],[2,"Bekijk de plattegrond van het winkelcentrum (Let op: de noordpijl N wijst '45° naar linksboven'! 3×3-raster: bovenste rij 'Juwelier, Restaurant, Boetiek' | middelste rij 'Infobalie, Atrium, Kleding' | onderste rij 'Boekwinkel, Toilet, Café'):\n(a) De Juwelier ligt ten ______ van het Atrium;\n(b) Het Restaurant ligt ten ______ van het Atrium;\n(c) Kleding ligt ten ______ van het Atrium.","(a) Noorden (N); (b) Noordoosten (NO); (c) Zuidoosten (ZO)",[],"Omdat N naar linksboven wijst: linksboven = N, boven = NO, rechtsboven = O, rechts = ZO, rechtsonder = Z, onder = ZW, linksonder = W, links = NW. Daarom ligt de Juwelier (linksboven) in het N, het Restaurant (boven) in het NO en Kleding (rechts) in het ZO. | Beoordelingsschema: 1 punt voor elke open plek; klassieke valkuil met schuine noordpijl!","fill","De 8 windstreken opnieuw oriënteren met een schuine noordpijl (45° linksboven)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Juwelier","Restaurant","Boetiek"],["Infobalie","Atrium","Kleding"],["Boekwinkel","Toilet","Café"]]}],[2,"Op een 3×3-buurtkaart (Noord is boven: bovenste rij 'Postkantoor, Park, School' | middelste rij 'Boekwinkel, Plein, Markt' | onderste rij 'Kliniek, Station, Bank'):\n(a) De Boekwinkel ligt ten zuidwesten (ZW) van het/de ______;\n(b) De Kliniek ligt ten zuiden (Z) van de/het ______.","(a) Park; (b) Boekwinkel (of Postkantoor)",[],"(a) 'Boekwinkel ligt ten ZW van X' betekent dat X ten NO van de Boekwinkel ligt — ten NO van de Boekwinkel (midden-links) ligt het Park (boven-midden)!\n(b) De Kliniek (linksonder) ligt ten zuiden van de Boekwinkel (midden-links) en het Postkantoor (linksboven). | Beoordelingsschema: 1 punt voor elke open plek; veelgemaakte fout bij (a) is vanaf de Boekwinkel naar ZW kijken (omgekeerde richting)!","fill","Omgekeerde kompasformulering: 'A ligt ten ZW van ___'",null],[1,"Bus 45A vertrekt vanaf het Busstation (0, 2), rijdt eerst naar het noordoosten (NO) naar het Park (1, 1), dan naar het oosten (O) naar het Winkelcentrum (2, 1) en ten slotte naar het noorden (N) naar het Zwembad (2, 0). Op de 'terugweg' langs dezelfde route van het Zwembad terug naar het Busstation rijdt de bus eerst naar het ______, dan naar het ______ en ten slotte naar het ______.","Zuiden (Z), Westen (W), Zuidwesten (ZW)",[],"Elk stuk van de terugweg gaat precies in de tegenovergestelde richting: N → Z, O → W, NO → ZW. | Beoordelingsschema: Alle drie de richtingen moeten juist zijn voor punten.","fill","Terugrichting van een busroute met meerdere trajecten",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Busstation","pos":[0,2]},{"name":"Park","pos":[1,1]},{"name":"Winkelcentrum","pos":[2,1]},{"name":"Zwembad","pos":[2,0]}]}],[3,"Er staat geen noordpijl op een kaart, maar Punt A ligt recht boven Punt B, en er wordt gezegd dat 'Punt A ten zuidoosten (ZO) van Punt B ligt'. Als Punt C recht rechts van Punt B ligt, dan ligt Punt C ten ______ van Punt B.","Zuidwesten (ZW)",[],"Als recht omhoog ZO is, dan komt 90° met de klok mee draaien (recht naar rechts) overeen met 90° met de klok mee vanaf ZO: ZO → Z → ZW! Dus Punt C ligt ten zuidwesten (ZW) van Punt B. | Beoordelingsschema: Ken een punt toe voor het juiste antwoord; hoogwaardig ruimtelijk draaivermogen.","fill","De richting van een derde punt afleiden zonder noordpijl",null]],"MATH-P4-18-BAR2":[[1,"Bekijk het horizontale staafdiagram 'Vandaag verkochte snacks bij de kantine' (elk vakje stelt 10 porties voor): Sandwich 30, Worstje 20, Kippenvleugels 60, Siu Mai 70, Visballetjes 100.\n(a) Het aantal verkochte Kippenvleugels is ______ keer dat van Sandwiches;\n(b) Siu Mai maakt ______ uit van alle verkochte snacks (geef in de eenvoudigste vorm).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 keer; (b) Totaal = 30 + 20 + 60 + 70 + 100 = 280 porties; Siu Mai = 70/280 = 1/4. | Beoordelingsschema: Niet vereenvoudigen bij (b) (70/280 schrijven) kost punten.","fill","Een horizontaal staafdiagram aflezen + breuk vereenvoudigen",{"kind":"bar_chart","orientation":"horizontal","title":"Vandaag verkochte snacks bij de kantine","unitPerGrid":10,"items":[{"label":"Sandwich","value":30},{"label":"Worstje","value":20},{"label":"Kippenvleugels","value":60},{"label":"Siu Mai","value":70},{"label":"Visballetjes","value":100}]}],[1,"Bekijk het staafdiagram 'Favoriete vakken van leerlingen' (1 vakje stelt 50 leerlingen voor): Chinees 100, Engels 50, Wiskunde 150, Wereldoriëntatie 150, Informatica 250.\n(a) Hoeveel leerlingen hebben in totaal gestemd? ______;\n(b) Het aantal leerlingen dat Informatica leuk vindt is ______ keer dat van Engels.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 leerlingen; (b) 250 ÷ 50 = 5 keer. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Staafdiagram met grote schaal (1 vakje = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Favoriete vakken van leerlingen","unitPerGrid":50,"items":[{"label":"Chinees","value":100},{"label":"Engels","value":50},{"label":"Wiskunde","value":150},{"label":"Wereldoriëntatie","value":150},{"label":"Informatica","value":250}]}],[2,"Een school registreert het aantal leerlingen dat is ingeschreven voor buitenschoolse activiteiten: Latin Dance 118, Symfonieorkest 104, Tafeltennis 135, Voetbal 109. Als alle aantallen worden 'afgerond op het dichtstbijzijnde tiental' voordat een staafdiagram wordt getekend waarin 1 vakje 10 leerlingen voorstelt:\n(a) Tafeltennis moet worden getekend met ______ vakjes; (b) Symfonieorkest moet worden getekend met ______ vakjes.","(a) 14; (b) 10",[],"135 rondt af op 140 (140 ÷ 10 = 14 vakjes); 104 rondt af op 100 (100 ÷ 10 = 10 vakjes). | Beoordelingsschema: 1 punt voor elke open plek; 135 heeft eenheidscijfer 5 en moet naar boven afronden op 140!","fill","Gegevens afronden op het dichtstbijzijnde tiental voordat een staafdiagram wordt getekend",null],[2,"Een kledingwinkel rondt de verkoop van verschillende bovenstukken af 'op het dichtstbijzijnde tiental' om een staafdiagram te maken, waarop ongeveer 60 verkochte damesbovenstukken staan. Wat zou de 'werkelijke' verkoop van damesbovenstukken kunnen zijn?","64 stuks",["54 stuks","65 stuks","49 stuks"],"Getallen die op het dichtstbijzijnde tiental afronden naar 60 liggen van 55 tot 64: 54 → 50, 65 → 70, 49 → 50; alleen 64 stuks rondt af op 60. | Beoordelingsschema: Ken een punt toe voor het kiezen van 64 stuks.","mc","Mogelijke werkelijke waarden afleiden uit een afgeronde aflezing in een staafdiagram (60)",null],[1,"Drankjes verkocht door een automaat in het afgelopen uur: Appelsap 5 pakjes, Sinaasappelsap 6 pakjes, Chrysantenthee (Chr. Thee) 3 pakjes, Druivensap 4 pakjes, Groene Thee 2 pakjes.\n(a) Hoeveel pakjes 'sap' zijn er in het afgelopen uur verkocht? ______;\n(b) Sap maakte ______ uit van alle verkochte drankjes (geef in de eenvoudigste vorm).","(a) 15; (b) 3/4",[],"(a) Onder sap vallen Appelsap, Sinaasappelsap en Druivensap: 5 + 6 + 4 = 15 pakjes (thee niet meerekenen); (b) Totaal aantal drankjes = 20 pakjes, dus 15/20 = 3/4. | Beoordelingsschema: Chrysantenthee of Groene Thee als sap meetellen is fout; niet vereenvoudigen bij (b) kost punten.","fill","Categorieën filteren voor het optellen (alleen sappen tellen, thee uitsluiten)",{"kind":"bar_chart","orientation":"vertical","title":"Drankjes verkocht door automaat (afgelopen uur)","unitPerGrid":1,"items":[{"label":"Appelsap","value":5},{"label":"Sinaasappelsap","value":6},{"label":"Chr. Thee","value":3},{"label":"Druivensap","value":4},{"label":"Groene Thee","value":2}]}],[1,"Bekijk het staafdiagram 'Maandelijks spaargeld van vier leerlingen' (1 vakje stelt $20 voor): Alex $120, Chloe $160, Ryan $90 (4.5 vakjes), Sonia $140.\n(a) Alex en Chloe spaarden samen $______;\n(b) Ryan spaarde $______ minder dan Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Beoordelingsschema: 1 punt voor elke open plek.","fill","Staafdiagram met 1 vakje = $20 en aflezing op een half vakje ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Maandelijks spaargeld van vier leerlingen","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Vervolg op de gegevens van het staafdiagram van de kledingwinkel: de werkelijke verkoop was 68 herenbovenstukken en 54 damesbovenstukken. In elke kartonnen doos passen maximaal 8 kledingstukken. Om alle herenbovenstukken voor bezorging in te pakken, zijn minstens ______ kartonnen dozen nodig.","9",[],"Pak alleen herenbovenstukken in (54 damesbovenstukken is overbodige informatie): 68 ÷ 8 = 8 (dozen) … 4 (kledingstukken). Voor de overgebleven 4 kledingstukken is nog 1 doos nodig, dus zijn er minstens 8 + 1 = 9 dozen nodig. | Beoordelingsschema: Damesbovenstukken erbij optellen of vergeten naar boven af te ronden (8 antwoorden) levert 0 punten op.","fill","Gegevens uit staafdiagram met overbodige informatie + naar boven afronden bij rest",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "nl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
