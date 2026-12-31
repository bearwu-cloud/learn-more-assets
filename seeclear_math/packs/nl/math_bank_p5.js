(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['nl']=r.LM_MATH_BANKS_BY_LANG['nl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Basis ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Basis ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Basis ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Bovenbasis ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Onderbasis ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Lengte ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Breedte ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Hoogte ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Noord'], [45, 'Noordoost'], [90, 'oost'], [135, 'Zuidoost'],
        [180, 'zuid'], [225, 'Zuidwest'], [270, 'west'], [315, 'Noordwest']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Aantal leerlingen') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'drie miljoen vierhonderdvijfduizend tweehonderd', 'drie miljoen vierhonderdvijftigduizend tweehonderd', 'vierendertig miljoen vijftigduizend tweehonderd', 'drie miljoen vierhonderdduizend vijfduizend tweehonderd'],
        ['6 080 500', 'zes miljoen tachtigduizend vijfhonderd', 'zes miljoen achthonderdduizend vijfhonderd', 'zestig miljoen achthonderdduizend vijfhonderd', 'zes miljoen vijfentachtigduizend'],
        ['8 500 040', 'acht miljoen vijfhonderdduizend veertig', 'acht miljoen vijftigduizend veertig', 'acht miljoen vijfhonderdduizend vierhonderd', 'vijfentachtig miljoen veertig']
      ]);
      return H.mkQ(1, 'Schrijf het grote getal « ' + pack[0] + ' » voluit in woorden:',
        pack[1], [pack[2], pack[3], pack[4]], 'Verdeel het getal in groepjes van drie cijfers (miljoenen, duizendtallen, eenheden) en lees elk groepje apart; nullen aan het eind van een groepje spreek je niet los uit.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['twintig miljoen vijfhonderdduizend driehonderd', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['drieënveertig miljoen zeventig', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['zeventig miljoen vierentachtigduizend', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Schrijf \'' + pack[0] + '\' in cijfers:',
        pack[1], [pack[2], pack[3], pack[4]], 'Schrijf eerst de miljoenen, dan de duizendtallen (3 cijfers) en tot slot de eenheden (3 cijfers); vul ontbrekende plaatsen aan met 0, dus ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Van de vier getallen \'' + num + ' », op welke plaats staat het cijfer « ' + d + ' »?',
        'Miljoenen', ['Honderdduizendtallen', 'Tienmiljoenen', 'Tienduizendtallen'],
        'Vanaf rechts geteld is de 7e positie de plaats van de miljoenen, dus ' + d + ' staat voor ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Van de vier getallen \'' + num + '\', welke waarde heeft het cijfer \'' + d + ' » waard?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' staat op de plaats van de miljoenen en is dus waard: ' + d + ' 000 000(' + d + ' miljoen).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Splits ' + num.toLocaleString('en-US') + ' Rond af op tienduizendtallen:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Kijk voor afronden op tienduizendtallen naar het duizendtalcijfer \'' + th + '\' (≥ 5: naar boven afronden); verhoog het tienduizendtal met 1 en vul aan met nullen: ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Splits ' + num.toLocaleString('en-US') + ' Rond af op honderdduizendtallen:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Kijk naar het tienduizendtalcijfer \'' + tm + '\' (< 5: naar beneden afronden); het honderdduizendtal blijft gelijk en de vijf cijfers erachter worden 0: ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'In een bepaald jaar ontving Hongkong in totaal ' + num.toLocaleString('en-US') + ' bezoekers. Hoeveel bezoekers zijn dit ongeveer afgerond op miljoentallen?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Kijk naar het honderdduizendtalcijfer ' + hm + ' ≥ 5; rond af naar het volgende miljoen: ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Splits ' + (w * 10000).toLocaleString('en-US') + ' uitgedrukt in tienduizendtallen:',
        w + ' tienduizend', [(w * 10) + ' tienduizend', H.fmt(w / 10, 1) + ' tienduizend', (w * 100) + ' tienduizend'],
        'Haal de laatste 4 nullen weg om het in tienduizendtallen te schrijven: ' + w + ' tienduizend.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Hoeveel tienduizendtallen (10 000) is 100 miljoen? Als je \'' + yi + ' × 100 miljoen\' in cijfers schrijft, hoeveel nullen staan er dan achter ' + yi + ' ?',
        '10 000 tienduizendtallen, met 8 nullen erachter', ['1 000 tienduizendtallen, met 7 nullen erachter', '100 tienduizendtallen, met 6 nullen erachter', '100 000 tienduizendtallen, met 9 nullen erachter'],
        '100 miljoen = 100 000 000 = 10 000 tienduizendtallen, met in totaal 8 nullen erachter.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Zet de volgende vier getallen van klein naar groot (alleen punten bij alles goed): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Vergelijk eerst het aantal cijfers (6 cijfers < 7 cijfers) en vergelijk bij evenveel cijfers van links naar rechts cijfer voor cijfer.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'De bibliotheek verdeelt een boekenwand in ' + boxes + ' ongeveer even grote vakken. In één vak staan ongeveer ' + perBox + ' boeken. Schat hoeveel boeken er ongeveer op de hele wand staan?',
        'Ongeveer ' + est + ' boeken', ['Ongeveer ' + (perBox + boxes) + ' boeken', 'Ongeveer ' + (est * 10) + ' boeken', 'Ongeveer ' + Math.round(est / 2) + ' boeken'],
        'Schatten door opdelen in gelijke vakken: ' + perBox + ' × ' + boxes + ' = ' + est + ' boeken.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Maak het grootste getal van zes cijfers met de cijferkaarten \'0, 2, 5, 7, 8, 9\' (gebruik elke kaart één keer):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Zet de cijfers van groot naar klein van links naar rechts: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Maak het kleinste getal van zes cijfers met de cijferkaarten \'0, 0, 3, 5, 7, 9\' (gebruik elke kaart één keer):',
        '300 579', ['003 579', '305 079', '357 900'],
        'Een 0 mag niet vooraan staan! Zet eerst het kleinste cijfer ongelijk aan nul (3) vooraan, en zet daarna meteen alle nullen: 300 579.',
        { mode: 'mc', trap: 'Kleinste getal: voorste cijfer mag geen 0 zijn' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Splits ' + num.toLocaleString('en-US') + ' Rond af op tienduizendtallen:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Let op voor kettingafronding! Het duizendtal is 6 (naar boven afronden), waardoor het tienduizendtal 9→10 wordt, het honderdduizendtal 9→10 wordt en het doorschuift naar de miljoenen: ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Kettingafronding bij een 9' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Een geheel getal geeft na afronden op tienduizendtallen ' + (k * 10000).toLocaleString('en-US') + '. Wat is de grootste waarde die dit getal oorspronkelijk kon zijn?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Om na naar beneden afronden op ' + k + ' tienduizend uit te komen, mag het duizendtal maximaal 4 zijn en vullen we de rest met 9 aan; het grootste is dus ' + maxOrig.toLocaleString('en-US') + ' (het kleinste is ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Grootste en kleinste oorspronkelijke getal bij afronden' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Welk van de volgende grote getallen wordt uitgesproken zonder een tussenliggende \'nul\' te lezen?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Lees per groep van 4 cijfers: 5400 × 10 000 + 3000 (alle nullen staan aan het eind van elke groep, dus je leest geen enkele \'nul\'!).',
        { mode: 'mc', trap: 'Regel: nullen aan het eind van een cijfergroep niet uitspreken' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Waarvoor staat \'12\' in het getal \'12,340,000\'?',
        '12 miljoen (1 200 tienduizendtallen)', ['120 duizend (12 tienduizendtallen)', '120 miljoen', '1 200'],
        'Komma\'s groeperen per 3 cijfers: 12,340,000 heeft 8 cijfers (twaalf miljoen driehonderdveertigduizend), dus 12 staat voor 12 miljoen = 1 200 tienduizendtallen (vergissingsval: lees het niet als 12 tienduizendtallen!).',
        { mode: 'mc', trap: 'Valkuil: groepering per 3 cijfers vs. per 4 cijfers' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Hoeveel keer zo groot is de waarde van de linker \'4\' als die van de rechter \'4\' in het getal \'4 840 000\'?',
        '100 keer', ['10 keer', '1000 keer', '2 keer'],
        'De linker 4 staat op de plaats van de miljoenen (4 000 000) en de rechter 4 op die van de tienduizendtallen (40 000); dat scheelt 2 plaatsen, dus 100 keer zo groot!',
        { mode: 'fill', trap: 'Waardeverhouding van hetzelfde cijfer op verschillende plaatsen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Een geheel getal geeft na afronden op tienduizendtallen ongeveer ' + base.toLocaleString('en-US') + '. Wat is het verschil tussen de grootste mogelijke waarde en de kleinste mogelijke waarde?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Het grootste is ' + (base + 4999).toLocaleString('en-US') + ' en het kleinste is ' + (base - 5000).toLocaleString('en-US') + '; het verschil is 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Verschil tussen grootste en kleinste mogelijke getal = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Maak met \'0, 2, 4, 6, 7, 9\' een oneven getal van zes cijfers dat het dichtst bij 700 000 ligt (gebruik elke kaart één keer):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Vergelijk de getallen dicht bij 700 000: 702 469 (verschil 2 469) vs. 697 420 (even, dus fout! Het grootste oneven getal beginnend met 6 is 694 207, verschil 5 793). Het dichtstbijzijnde oneven getal is dus 702 469!',
        { mode: 'mc', trap: 'Dichtstbijzijnde waarde én even/oneven voorwaarde' });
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
      return H.mkQ(1, 'Bereken: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (vereenvoudig zo ver mogelijk)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Gelijknamig maken op noemer ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Bereken: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (vereenvoudig zo ver mogelijk)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Gebruik het kgv = ' + den + ' om gelijknamig te maken: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Bereken: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (vereenvoudig zo ver mogelijk)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Maak de noemers gelijk, trek af en vereenvoudig zo ver mogelijk: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Bereken: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Tel de gehele getallen op: ' + (w1 + w2) + '; maak de breuken gelijknamig: 3/6 + 2/6 = 5/6, samen ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Bereken: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (vereenvoudig zo ver mogelijk)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12; samen met de gehelen (' + w1 + '+' + w2 + ') geeft dat ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Bereken: ' + w1 + ' 5/6 - ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Gelijknamige noemer 12: 10/12 - 3/12 = 7/12, en de gehelen ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', dus ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Zoek eerst het kgv van de drie noemers, maak ze allemaal tegelijk gelijknamig, tel op en vereenvoudig zo ver mogelijk: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' en ' + H.frac(d - n, d);
      return H.mkQ(1, 'Bereken: ' + w + ' − ' + H.frac(n, d) + ' = ? (vereenvoudig zo ver mogelijk)',
        ans, [w + ' en ' + H.frac(d - n, d), (w - 1) + ' en ' + H.frac(n, d), (w - 1) + ''],
        'Splits ' + w + ' leen 1 en schrijf als ' + (w - 1) + ' en ' + d + '/' + d + ', trek daarna af en krijg ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Welke kleinste gemeenschappelijke noemer is het handigst om \'1/' + pair[0] + ' + 1/' + pair[1] + '\' gelijknamig te maken en uit te rekenen?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' en ' + pair[1] + ' heeft als kleinste gemene veelvoud (kgv) ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Er is een rood lint van ' + w1 + ' 1/4 m en een blauw lint van ' + w2 + ' 2/3 m. Hoe lang zijn de twee linten samen?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; samen ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'In de koelkast zat eerst ' + w + ' 3/4 L melk. ' + H.pick(H.NAMES) + ' Na het opdrinken van 2/5 L bij het ontbijt, hoeveel liter melk blijft er over?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Gelijknamige noemer 20: 15/20 - 8/20 = 7/20, er blijft over: ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Hoeveel is \'5/6\' groter dan \'3/4\'? (Vereenvoudig je antwoord zo ver mogelijk)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Bereken: ' + w1 + ' 1/4 - ' + w2 + ' 2/3 = ? (vereenvoudig zo ver mogelijk)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Valkuil bij lenen! Van 3/12 kun je geen 8/12 aftrekken. Leen 1 van het gehele getal en maak er 15/12 van (15/12 - 8/12 = 7/12). Draai het niet om door het kleinste van het grootste af te trekken zoals ' + wrong + '!',
        { mode: 'mc', trap: 'Lenen bij aftrekken van gemengde getallen met ongelijke noemers' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Bereken: 4 - (1 1/2 + 3/4) = ? (vereenvoudig zo ver mogelijk)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Reken eerst binnen de haakjes: 1 2/4 + 3/4 = 2 1/4; daarna 4 - 2 1/4 = 1 3/4 (vergeet de haakjes niet, anders reken je foutief 4 - 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Haakjes eerst bij aftrekken van een som' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' draagt een schooltas van 2 3/5 kg; vergeleken met die van ' + p[1] + ' is die 3/4 kg lichter. ' + p[1] + ': hoeveel kg weegt die schooltas?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Let op voor omgekeerd vergelijken! ' + p[0] + ' is lichter, dus ' + p[1] + ' is zwaarder; je moet dus optellen: 2 12/20 + 15/20 = 3 7/20 kg (trek niet zomaar af omdat er \'lichter\' staat!).',
        { mode: 'word', trap: 'Omgekeerd vergelijken: A is X lichter dan B, bereken B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Bij het berekenen van \'2/5 + 1/3\' telt iemand tellers bij tellers en noemers bij noemers op en krijgt \'3/8\'. Is het juiste antwoord groter of kleiner dan \'3/8\', en hoeveel groter of kleiner?',
        'Groter, 43/120 groter', ['Even groot', 'Kleiner, 1/15 kleiner', 'Groter, 11/15 groter'],
        'Juist: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 - 3/8 = 88/120 - 45/120 = 43/120! Noemers mag je niet zomaar bij elkaar optellen.',
        { mode: 'mc', trap: 'Foutieve denkwijze: tellers en noemers apart optellen' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Voor Nederlands oefenen duurde 1 1/4 uur en voor rekenen oefenen duurde 40 minuten. Hoeveel uur is er in totaal geoefend? (Geef het antwoord als vereenvoudigd gemengd getal)',
        '1 11/12 uur', ['1 41/60 uur', '2 1/12 uur', '1 3/4 uur'],
        'Reken eerst 40 minuten om naar uren: 40/60 = 2/3 uur; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 uur.',
        { mode: 'word', trap: 'Gemengde tijdseenheden: breuk van een uur en minuten' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Bereken: 5/12 + 1/4 = ? (vereenvoudig de breuk zo ver mogelijk)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, maar een verplichte toetsregel vanaf groep 6 is om altijd zo ver mogelijk te vereenvoudigen naar 2/3 (voor 8/12 krijg je puntenaftrek of 0 punten).',
        { mode: 'mc', trap: 'Breukuitkomsten altijd zo ver mogelijk vereenvoudigen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Een lint is 5 m lang. De eerste keer wordt er 1 5/6 m afgeknipt en de tweede keer wordt er 1/4 m meer afgeknipt dan de eerste keer. Hoeveel m lint blijft er over? (Schrijf de berekening met haakjes)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'De tweede keer afgeknipt: 1 5/6 + 1/4 = 2 1/12 m; over = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Meerstaps vergelijken + berekening met haakjes' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Handig rekenen: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Pas de wisseleigenschap van optellen toe voor gelijknamige breuken: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Slim rekenen door gelijknamige breuken te combineren' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Bereken: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Vereenvoudig eerst het gehele getal en de noemer: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', en vermenigvuldig daarna met de teller: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig eerst kruislings en geef het antwoord zo eenvoudig mogelijk)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Vereenvoudig teller en noemer eerst kruislings en vermenigvuldig daarna; de eenvoudigste vorm is ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Bereken: ' + w + ' en ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Zet het gemengd getal eerst om in een onechte breuk: ' + (w * d + n) + '/' + d + ', en vereenvoudig daarna met ' + k + ' tot ' + ans + ' (vermenigvuldig nooit alleen de gehele getallen!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Zet eerst het gemengd getal om in een onechte breuk en vereenvoudig daarna kruislings tot ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Zet eerst beide gemengde getallen om in onechte breuken en vereenvoudig kruislings voordat je vermenigvuldigt (vermenigvuldig nooit geheel × geheel en breuk × breuk!); dit geeft ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Bij het vermenigvuldigen van drie breuken kun je gelijke factoren in één keer kruislings wegstrepen; dit geeft ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'In de leeshoek staan in totaal ' + tot + ' verhalenboeken, waarvan ' + H.frac(num, den) + ' Chinese boeken zijn. Hoeveel Chinese boeken zijn er?',
        ans + ' boeken', [(tot - ans) + ' boeken', (ans + 4) + ' boeken', Math.round(tot / den) + ' boeken'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' boeken.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' uur is gelijk aan hoeveel minuten?',
        f[2] + ' minuten', [(f[2] + 10) + ' minuten', (60 - f[2]) + ' minuten', (f[0] * 10) + ' minuten'],
        '1 uur = 60 minuten: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minuten.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Een rechthoekig schilderdoek is 2 1/2 m lang en 1 1/2 m breed. Wat is de oppervlakte in m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (reken nooit per ongeluk 2×1 en 1/2×1/2 uit als 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Bepaal zonder te rekenen bij welke van de volgende sommen de uitkomst [kleiner is dan] 3/5:',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Als je vermenigvuldigt met een echte breuk kleiner dan 1 (4/7), wordt de uitkomst kleiner dan het oorspronkelijke getal; als je vermenigvuldigt met een getal groter dan 1, wordt de uitkomst groter.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Er zijn ' + tot + ' euro zakgeld. Na het uitgeven van 3/8 van alles aan schrijfspullen, hoeveel euro blijft er over?',
        ans + ' euro', [(tot - ans) + ' euro', (ans - 5) + ' euro', (tot / 8) + ' euro'],
        'Het overgebleven deel is 1 − 3/8 = 5/8; over: ' + tot + ' × 5/8 = ' + ans + ' euro.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Elke zak witte rijst weegt 3/4 kg; ' + H.pick(H.ADULTS) + ' Je koopt ' + bags + ' zakken wegen samen hoeveel kg?',
        H.mixedFrac(bags * 3, 4) + ' kilogram', [H.mixedFrac(bags, 4) + ' kilogram', (bags + 3) + ' kilogram', (ans + 1) + ' kilogram'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg. Voor', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kilogram';
      return H.mkQ(2, 'Een doosje aardbeien weegt ' + tot + ' kg. Het gezin eet [1/4 kg] op (let op de eenheid!). Hoeveel kg blijft er over?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 1/4 kg'],
        'Klassieke leesvalkuil! \'1/4 kg\' met eenheid staat voor een precies gewicht, dus je moet aftrekken: ' + tot + ' − 1/4 = ' + ans + ' (alleen als er geen \'kg\' bij staat, vermenigvuldig je: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Breuken: \'met eenheid (aftrekken)\' vs. \'zonder eenheid (vermenigvuldigen)\'' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Bij het uitrekenen van \'2 1/2 × 2 1/2\' schrijft zij \'2×2 + 1/2×1/2 = 4 1/4\'. Hoeveel groter is het juiste antwoord dan haar foute antwoord?',
        '2', ['0 (ze heeft het goed uitgerekend)', '1 3/4', '1'],
        'Juist: 5/2 × 5/2 = 25/4 = 6 1/4; dat is 2 groter dan 4 1/4 (gemengde getallen moet je eerst omzetten in onechte breuken!).',
        { mode: 'mc', trap: 'Bij vermenigvuldigen van gemengde getallen mag je geheel en breuk niet apart vermenigvuldigen' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Een stripboek heeft ' + tot + ' bladzijden. Op de eerste dag lees je 1/3 van het hele boek en op de tweede dag 1/4 [van de rest]. Hoeveel bladzijden lees je op de tweede dag?',
        day2 + ' bladzijden', [(tot / 4) + ' bladzijden', (tot / 3) + ' bladzijden', (tot / 2) + ' bladzijden'],
        'Na de eerste dag blijven er over: ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' bladzijden; op de tweede dag gelezen: ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' bladzijden (reken nooit rechtstreeks met ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Breuk van \'de rest\'' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Elk blik weegt 3/8 kg. Hoeveel kg wegen [één dozijn] van dezelfde blikken samen?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Verborgen aantal \'één dozijn = 12 stuks\': 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Verborgen aantal: één dozijn = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Bereken: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Pas de verdeeleigenschap toe en vereenvoudig apart: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Verdeeleigenschap bij vermenigvuldigen van breuken' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Bereken: 5/6 − 1/6 × 3 = ? (vereenvoudig zo ver mogelijk)',
        '1/3', ['2', '2/3', '1/2'],
        'Valkuil voor rekenvolgorde! Bereken eerst 1/6 × 3 = 1/2, en daarna 5/6 − 3/6 = 2/6 = 1/3 (trek niet eerst af tot 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Eerst vermenigvuldigen, dan aftrekken (niet zomaar van links naar rechts rekenen)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'In een watertank zit eerst ' + tot + ' L water. \'s Ochtends wordt 1/4 van alles gebruikt en \'s middags 1/3 [van de rest]. Hoeveel L water blijft er uiteindelijk over? (Schrijf de berekening met haakjes)',
        left + ' liter', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' liter', (tot / 4) + ' liter', (tot * 3 / 4) + ' liter'],
        'Bewerking: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' liter.',
        { mode: 'word', trap: 'Dubbel \'van de rest\' bij vermenigvuldigen van breuken' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Handig rekenen: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Haal de gemeenschappelijke factor buiten haakjes: ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Slim rekenen door een gemeenschappelijke factor buiten haakjes te halen' });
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
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Delen door een breuk is vermenigvuldigen met het omgekeerde: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Bereken: ' + n + '/' + d + ' ÷ ' + k + ' = ? (vereenvoudig zo ver mogelijk)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Delen door ' + k + ' is vermenigvuldigen met 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Laat het deeltal staan, verander \'÷\' in \'×\' en draai de deler om; vereenvoudigd geeft dat ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Zet eerst het gemengd getal om in een onechte breuk en vermenigvuldig daarna met het omgekeerde van het gehele getal; vereenvoudigd geeft dat ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Bereken: ' + pack[0] + ' = ? (vereenvoudig zo ver mogelijk)', pack[1], [pack[2], pack[3], pack[4]],
        'Zet beide gemengde getallen eerst om in onechte breuken, vermenigvuldig daarna met het omgekeerde en vereenvoudig tot ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Wat is het omgekeerde van het gemengde getal \'' + pair[0] + '\'?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Zet eerst het gemengd getal om in een onechte breuk en verwissel daarna teller en noemer; het omgekeerde is ' + pair[1] + ' (het product van beide getallen is altijd 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Een rijstwinkel heeft ' + tot + ' kg witte rijst. Als er telkens ' + cap[0] + '/' + cap[1] + ' kg in één zak gaat, hoeveel zakken kunnen er precies worden gevuld?',
        bags + ' zakken', [(bags + 2) + ' zakken', (bags - 1) + ' zakken', Math.round(bags / 2) + ' zakken'],
        'Aantal zakken = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' zakken.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Bereken: 3/4 × 2/5 ÷ 3/10 = ? (vereenvoudig zo ver mogelijk)',
        '1', ['9/100', '2', '1/2'],
        'Zet alles om in vermenigvuldigen: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Bereken: 1/2 + 3/4 ÷ 3/2 = ? (vereenvoudig zo ver mogelijk)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Reken eerst het delen uit: 3/4 × 2/3 = 1/2, en daarna 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Bereken: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Reken eerst binnen de haakjes: 4/6 + 1/6 = 5/6, en deel dat door 5/6, dat is 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Een rechthoekig bloemperk heeft een oppervlakte van 3 3/4 m² en een lengte van 2 1/2 m. Wat is de breedte in m?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Breedte = oppervlakte ÷ lengte = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Welke van de volgende sommen heeft een uitkomst [groter dan] 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Delen door een echte breuk kleiner dan 1 (2/3) is gelijk aan vermenigvuldigen met het omgekeerde groter dan 1 (3/2), dus de uitkomst is altijd groter dan het oorspronkelijke getal!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 L sap wordt in flessen van 3/5 L gegoten. Hoeveel volle flessen kun je maximaal vullen, en hoeveel L sap blijft er over?',
        '3 flessen, 1/5 L over', ['3 flessen, 1/3 L over', '4 flessen, 0 L over', '3 flessen, 2/5 L over'],
        'Topvalkuil! 2 ÷ 3/5 = 3 1/3 flessen, maar die \'1/3\' betekent 1/3 fles en niet 1/3 L! Er blijft in werkelijkheid 2 − 3 × 3/5 = 1/5 L over (of 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Restvalkuil bij delen van breuken (1/3 fles ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Bereken: 3/4 ÷ 1/2 ÷ 3/2 = ? (vereenvoudig zo ver mogelijk)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Vervang van links naar rechts beide delers door vermenigvuldigen met het omgekeerde: 3/4 × 2/1 × 2/3 = 1 (delen is niet associatief, reken dus nooit eerst 1/2 ÷ 3/2 uit!).',
        { mode: 'mc', trap: 'Bij herhaald delen van breuken mag je de laatste twee niet eerst groeperen' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Je hebt 3/5 van een verhalenboek gelezen; dat zijn precies ' + part + ' bladzijden. Hoeveel bladzijden heeft het hele verhalenboek?',
        tot + ' bladzijden', [H.fmt(H.rd(part * 3 / 5, 1)) + ' bladzijden', (tot - part) + ' bladzijden', (part + 20) + ' bladzijden'],
        'Om terug te rekenen naar het geheel gebruik je delen: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' pagina\'s (vermenigvuldig NIET meteen met 3/5!).',
        { mode: 'fill', trap: 'Het geheel berekenen vanuit een gegeven breukdeel' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Welke van de volgende uitspraken over het \'omgekeerde\' van een getal is [FOUT]?',
        'Het omgekeerde van 0 is 0',
        ['Het omgekeerde van 1 is 1', 'Het omgekeerde van een echte breuk is altijd groter dan 1', 'Het product van twee getallen die elkaars omgekeerde zijn, is altijd 1'],
        'Geen enkel getal maal 0 is gelijk aan 1 (en de noemer mag geen 0 zijn), dus 0 heeft geen omgekeerde!',
        { mode: 'mc', trap: '0 heeft geen omgekeerde' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Voor 3 km wandelen heb je 3/4 uur nodig. Hoeveel uur duurt gemiddeld [elke 1 km]?',
        '1/4 uur', ['4 uur', '2 1/4 uur', '3/4 uur'],
        'Let goed op de gevraagde eenheid \'uur\'! Zet \'uur\' als deeltal: 3/4 ÷ 3 = 1/4 uur (3 ÷ 3/4 = 4 betekent 4 km per uur!).',
        { mode: 'mc', trap: 'Eenheidsmethode met breuken: deeltal en deler onderscheiden' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Welke omzetting is [JUIST] bij het berekenen van \'2/3 ÷ 4/5\'?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Regel voor breuken delen: \'eerste blijft gelijk, delen wordt ×, tweede omdraaien\'. Alleen de deler 4/5 draai je om naar 5/4.',
        { mode: 'mc', trap: 'Draai het deeltal niet om' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Een werkploeg legt een fietspad aan. Ze hebben al 3/8 van de totale lengte aangelegd, en er blijft nog ' + left + ' km over. Hoeveel km is dit fietspad in totaal? (Schrijf de berekening met haakjes)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'De resterende ' + left + ' km komt overeen met (1 − 3/8) = 5/8 van het geheel; totale lengte = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Totale lengte terugrekenen uit het resterende deel' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Bereken: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (vereenvoudigen)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Binnen de haakjes: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; daarna delen: 7/4 × 8/7 = 2; ten slotte + 1/2 geeft 2 1/2.',
        { mode: 'word', trap: 'Gemengde getallen lenen + delen door omgekeerde + optellen in drie stappen' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In het kommagetal \'4.18 ' + d + '\', welke waarde heeft het cijfer \'' + d + ' »?',
        'duizendsten', ['honderdsten', 'tienden', 'tienduizendsten'],
        'De 1e plaats achter de decimale punt zijn de tienden, de 2e de honderdsten en de 3e de duizendsten.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In \'7.05 ' + d + '\', welke waarde heeft het cijfer \'' + d + ' » waard?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' staat op de duizendstenplaats en stelt voor: ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Hoe spreek je het kommagetal \'12.045\' juist uit?',
        'twaalf komma nul vier vijf', ['twaalf komma nul vijfenveertig', 'twaalf komma vijfenveertig', 'een twee komma nul vier vijf'],
        'Het gehele deel lees je gewoon als \'twaalf\', de cijfers van het decimale deel lees je één voor één als \'nul vier vijf\', dus niet als \'vijfenveertig\'.', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Zet de breuk ' + n + '/8 om in een kommagetal:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (uit het hoofd leren: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Zet het gemengd getal ' + w + ' en ' + pair[0] + '/' + pair[1] + ' om in een kommagetal:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Het gehele deel blijft gelijk; zet het breukdeel om in een kommagetal en voeg samen: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Zet het kommagetal ' + pair[0] + ' om in een zo ver mogelijk vereenvoudigde breuk:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, vereenvoudigd geeft dat ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Zet het kommagetal ' + pair[0] + ' om in een zo ver mogelijk vereenvoudigde breuk:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Deel teller en noemer door de ggd om te vereenvoudigen: ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Zet het kommagetal ' + (w + pair[0]) + ' om in een vereenvoudigd gemengd getal:',
        w + ' en ' + pair[1], [w + ' 1/2', (w + 1) + ' en ' + pair[1], pair[1]],
        'Het gehele deel schrijf je als ' + w + ', het decimale deel ' + pair[0] + ' wordt ' + pair[1] + ', samen wordt dat ' + w + ' en ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Bereken: 4.325 + 1.875 = ? (laat overbodige nullen aan het eind weg)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200; zonder de nullen aan het eind schrijf je 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Splits ' + ml + ' mL omzetten in L (als kommagetal):',
        ans + ' liter', [H.fmt(ml / 100, 2) + ' liter', H.fmt(ml / 10, 1) + ' liter', ml + ' liter'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' liter.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Een zak appels weegt ' + g + ' g. Hoeveel kg is dat? (als kommagetal)',
        ans + ' kilogram', [H.fmt(g / 100, 2) + ' kilogram', (g * 1000) + ' kilogram', H.fmt(g / 10, 1) + ' kilogram'],
        g + ' ÷ 1000 = ' + ans + ' kg. Voor', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Zet de breuk ' + pair[0] + ' om in een kommagetal (rond af op 2 decimalen):',
        pair[1], [pair[2], pair[3], pair[4]], 'Deel tot 3 decimalen en rond af: ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Zet de volgende vier kommagetallen van groot naar klein (alleen goed als alles klopt): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Vul aan tot 3 decimalen om te vergelijken: 0.405 > 0.400 > 0.399 > 0.049 (denk niet dat meer cijfers groter betekent!).',
        { mode: 'mc', trap: 'Meer decimalen betekent niet een groter getal' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Zet \'3/8, 0.38, 2/5, 0.308\' van klein naar groot (alleen goed als alles klopt):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Zet alles om naar 3 decimalen: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Breuken en kommagetallen tot op duizendsten ordenen' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Rond het kommagetal \'3.996\' af op [honderdsten] (2 decimalen). Wat is de juiste schrijfwijze?',
        '4.00', ['4', '3.99', '3.90'],
        'De 6 op de duizendsten rondt af naar boven, wat doorschuift naar 4.00; bij afronden op honderdsten geven de twee nullen aan het eind de nauwkeurigheid aan, dus schrijf 4.00!',
        { mode: 'mc', trap: 'Bij afronden betekenisvolle nullen aan het eind behouden' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Bereken: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Schrijf 10 als 10.000 en trek met lenen af: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Heel getal min kommagetal met 3 decimalen (nullen aanvullen en lenen)' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Schrijf \'' + kg + ' kilogram en ' + g + ' g\' als kommagetal in kg:',
        ans + ' kilogram', [kg + '.' + g + ' kilogram', (kg * 1000 + g) + ' kilogram', kg + '.00' + g + ' kilogram'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, dus samen ' + ans + ' kg (vergeet de 0 bij de tienden niet en schrijf niet ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Samengestelde maat naar 3 decimalen zonder de 0 op de tienden te vergeten' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Het decimaal getal "' + d + '\' bevat in totaal hoeveel keer 0.001 (een duizendste)?',
        cnt + ' appels', [Math.round(d * 100) + ' appels', Math.round(d * 10) + ' appels', '5 getallen'],
        d + ' ÷ 0.001 = ' + cnt + ' keer (kijk niet alleen naar het cijfer van de duizendsten en antwoord geen 0 of 5!).',
        { mode: 'fill', trap: 'Totaal aantal duizendsten bepalen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Welk van de volgende getallen ligt tussen \'3/8\' en \'2/5\'?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 en 2/5 = 0.400; alleen 0.385 ligt tussen 0.375 en 0.400.',
        { mode: 'mc', trap: 'Getal tussen twee breuken vinden via kommagetallen' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Een kommagetal met 3 decimalen wordt afgerond op honderdsten en geeft 2.50. Wat is het verschil tussen de grootst en kleinst mogelijke waarde?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Het grootste is 2.504, het kleinste is 2.495; het verschil is 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Verschil tussen boven- en ondergrens bij afronden van 3 decimalen' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Bereken: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Vermenigvuldigen met 10 verschuift de decimale punt 1 plaats naar rechts: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Bereken: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Vermenigvuldigen met 100 verschuift de decimale punt 2 plaatsen naar rechts (vul aan met 0): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Bereken: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Vermenigvuldigen met 1000 verschuift de decimale punt 3 plaatsen naar rechts (vul aan met 0): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Delen door 10 verschuift de decimale punt 1 plaats naar links: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Delen door 100 verschuift de decimale punt 2 plaatsen naar links (vul vooraan aan met 0): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Bereken: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Delen door 1000 verschuift de decimale punt 3 plaatsen naar links: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = hoeveel cm?', ans + ' centimeter',
        [H.fmt(m * 10, 2) + ' centimeter', H.fmt(m * 1000, 1) + ' centimeter', H.fmt(m / 100, 4) + ' centimeter'],
        '1 m = 100 cm, van groot naar klein × 100: ' + m + ' × 100 = ' + ans + ' centimeter.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = hoeveel m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Van klein naar groot ÷ 100: ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Een wandelpad is ' + km + ' km lang. Hoeveel m is dat?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Een stapel van 100 dezelfde kopieerblaadjes is samen ' + thick + ' cm dik. Hoeveel cm is 1 blaadje gemiddeld dik?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Vul het juiste getal in: 0.72 × □ = 720. Voor welk getal staat □?',
        '1000', ['100', '10', '10000'],
        'De decimale punt van 0.72 schuift 3 plaatsen naar rechts om 720 te worden, dus × 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Elke map kost ' + H.money(p) + '. Hoeveel moet de school in totaal betalen als ze er 100 bestelt?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Bereken: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Valkuil: vermenigvuldigen met 0.01 (= 1/100) maakt het getal kleiner; de decimale punt schuift 2 plaatsen naar [LINKS]: ' + ans + ' (schuif niet zomaar naar rechts omdat je × ziet!).',
        { mode: 'mc', trap: 'Vermenigvuldigen met 0.01: decimale punt 2 plaatsen naar links' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Bereken: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Valkuil: delen door 0.01 is gelijk aan × 100; de decimale punt schuift 2 plaatsen naar [RECHTS]: ' + ans + '!',
        { mode: 'mc', trap: 'Delen door 0.01: decimale punt 2 plaatsen naar rechts' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Splits ' + a + ' vermenigvuldigd met 100 en daarna gedeeld door 1000 geeft welk eindgetal?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 plaatsen naar rechts en dan 3 naar links = netto 1 plaats naar links: ' + ans + '。',
        { mode: 'fill', trap: 'Netto verschuiving bij opeenvolgende verplaatsingen' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Splits ' + m + ' m omzetten in [millimeter (mm)]:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (vermenigvuldig niet alleen met 100!).',
        { mode: 'fill', trap: 'Meter direct naar millimeter omzetten: × 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Zet de oppervlakte ' + m2 + ' vierkante meter (m²) om in vierkante centimeter (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'De omrekenfactor voor oppervlakte is 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (vermenigvuldig niet per ongeluk met 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (niet 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Bereken: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Vermenigvuldig teller en noemer met 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Delen door 500 omzetten naar delen door 1000' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Als je de decimale punt van een kommagetal 1 plaats naar rechts verschuift, neemt het getal toe met ' + H.fmt(diff) + '. Wat is het oorspronkelijke getal?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '1 plaats naar rechts betekent × 10, dus (10 − 1) = 9 keer het oorspronkelijke getal groter! Oorspronkelijk getal = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Decimale punt 1 plaats naar rechts: verschil-veelvoud (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Als je de decimale punt van een getal 1 plaats naar links verschuift, is de som van het nieuwe en het oorspronkelijke getal ' + H.fmt(sum) + '. Wat is het oorspronkelijke getal?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Stel het nieuwe getal is 1 deel, dan is het oorspronkelijke getal 10 delen, samen 11 delen! Nieuw getal = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', oorspronkelijk getal = ' + orig + '。',
        { mode: 'word', trap: 'Decimale punt 1 plaats naar links: som-veelvoud (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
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
      return H.mkQ(1, 'Bereken: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Bereken eerst met hele getallen: ' + a + ' × ' + k + ' = ' + (a * k) + ', het product heeft 1 decimaal, dat geeft ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Bereken: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Reken eerst uit: ' + a + ' × ' + k + ' = ' + (a * k) + ', tel dan 2 decimalen vanaf rechts af: ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Bereken: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Beide factoren hebben elk 1 decimaal, dus het product heeft 1 + 1 = 2 decimalen: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Bepaal zonder precies uit te rekenen hoeveel decimalen het product van \'' + a + ' × ' + b + '\' heeft.',
        '3 decimalen', ['2 decimalen', '4 decimalen', '1 decimaal'],
        a + ' heeft 2 decimalen, ' + b + ' heeft 1 decimaal, en het product van de laatste cijfers is niet 0, dus de uitkomst heeft 2 + 1 = 3 decimalen.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Gegeven: ' + a + ' × ' + b + ' = ' + prod + ', schrijf zonder cijferen direct het antwoord op van ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'De twee factoren hebben samen 1 + 2 = 3 decimalen; verplaats het decimaalteken in ' + prod + ' 3 plaatsen naar links, dan krijg je ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Je koopt ' + qty + ' stuks ' + item + ', per stuk ' + price.toFixed(1) + ' dollar. Hoeveel dollar moet je samen betalen?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' euro.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Bereken: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', de uitkomst moet 1 + 2 = 3 decimalen hebben; vul vooraan aan met een 0 als er te weinig cijfers zijn, dan krijg je ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Een rechthoekig stuk karton is ' + L + ' cm lang en ' + W + ' cm breed. Hoeveel cm² is de oppervlakte?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Oppervlakte rechthoek = lengte × breedte = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Bepaal zonder te rekenen van welke som de uitkomst \'kleiner is dan ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Als je een positief getal vermenigvuldigt met een decimaal getal kleiner dan 1 (' + b + '), wordt de uitkomst kleiner dan het oorspronkelijke getal.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Bereken ' + a + ' × ' + b + ' en rond het antwoord af op tienden:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'De exacte uitkomst is ' + exact + ', afgerond op tienden (kijk naar de honderdsten) geeft dat ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Welk van de volgende getallen ligt het dichtst bij de schatting van \'' + a + ' × ' + b + '\'?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Splits ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', dus de geschatte uitkomst is ongeveer ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Reken handig met de wisselwet: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Maak eerst een heel getal (0.25 × 4 = 1 of 0.125 × 8 = 1) en vermenigvuldig daarna met ' + mid + ', dat geeft ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 decimaal'],
        [2.5, 0.4, '1', '0 decimalen (heel getal)'],
        [0.16, 0.25, '0.04', '2 decimalen']
      ]);
      return H.mkQ(2, 'Bereken \'' + pack[0] + ' × ' + pack[1] + '\'. Wat is het antwoord zonder overbodige nullen aan het eind?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' geeft een 0 aan het eind; zonder de overbodige nul wordt dat ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Aantal decimalen na weglaten van eindnullen' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Je koopt ' + q + ' pakken ' + s + ', elk pakje kost ' + p.toFixed(1) + ' euro. Ze betaalt met een briefje van 50 euro. Hoeveel euro krijgt ze terug?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Totaalprijs = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' euro; wisselgeld = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' euro (geef niet het totaalbedrag als antwoord).',
        { mode: 'fill', trap: 'Vergeten totaalbedrag af te trekken voor wisselgeld' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['eiertaartje', 'brood', 'vruchtensap', 'appel']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'een dozijn' : 'een half dozijn';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' koopt in de winkel \'' + lbl + '"' + snack + '\', per stuk ' + unitP.toFixed(1) + ' dollar. Hoeveel dollar moet je samen betalen?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Dat is ' + cnt + ' stuks, dus te betalen: ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' euro.',
        { mode: 'fill', trap: 'Verborgen aantal (dozijn / half dozijn)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Een lint is ' + lenM + ' m lang. Voor 1 strik heb je één lint nodig. Als je ' + n + ' strikken maakt, hoeveel \'cm\' lint heb je dan in totaal nodig?',
        cmAns + ' centimeter', [H.fmt(H.rd(lenM * n, 2), 2) + ' centimeter', (cmAns / 10) + ' centimeter', (cmAns * 10) + ' centimeter'],
        'Bereken eerst de totale lengte: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' cm (let op: de vraag vraagt om cm!).',
        { mode: 'fill', trap: 'Eenheden omrekenen tussen m en cm' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Handig rekenen: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Haal de gemeenschappelijke factor buiten haakjes: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Handig rekenen met splitsen (distributieve eigenschap)' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Bij de fruitwinkel kosten appels ' + pApple.toFixed(1) + ' euro per kg, en bij de snackbar ernaast kost een doosje chocolade ' + pChoc.toFixed(1) + ' euro. ' + name + ' koopt alleen ' + kg + ' kg appels. Hoeveel euro moet er betaald worden?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'De prijs van de chocolade is overbodige informatie; totale prijs appels = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' euro.',
        { mode: 'fill', trap: 'Afleiding door overbodige informatie' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Verhaalsom met één som) ' + name + ' koopt in de boekwinkel ' + n1 + ' leesboeken ( ' + p1.toFixed(1) + ' euro per stuk) en ' + n2 + ' schriften ( ' + p2.toFixed(1) + ' euro per stuk). Er wordt betaald met 100 euro. Hoeveel euro wisselgeld is er? (Schrijf de som met haakjes)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Berekening: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' euro.',
        { mode: 'word', trap: 'Vermenigvuldigen met decimalen en wisselgeld met haakjes' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Vraagstuk met som) Een taxi kost voor de eerste 2 km 29 euro, en daarna 1.9 euro per 0.2 km (een deel van 0.2 km telt als 0.2 km). Meneer De Vries rijdt precies ' + totalKm + ' km. Hoeveel euro moet hij in totaal voor de rit betalen?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Extra afstand = ' + totalKm + ' − 2 = ' + extraKm + ' km, dat zijn ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' tariefstappen; ritprijs = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' euro.',
        { mode: 'word', trap: 'Bij stapsgewijs tarief eerst beginkilometers aftrekken' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Schrijf als zo kort mogelijke algebraïsche uitdrukking: \'' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'In de algebra schrijf je het getal vóór de letter en laat je het maalteken \'×\' weg, dus ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Schrijf als algebraïsche uitdrukking: \'verdeel ' + v + ' snoepjes eerlijk verdeeld over ' + k + ' leerlingen, hoeveel krijgt ieder?\':',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Deling wordt in de algebra meestal als breuk geschreven: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Er zijn ' + v + ' euro, ' + p[1] + ' is ten opzichte van ' + p[0] + ' meer ' + d + ' euro. ' + p[1] + ' heeft hoeveel euro?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'vergeleken met ' + v + ' , plus ' + d + ', dan schrijf je ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' had eerst ' + tot + ' stuks ' + item + ', en eet er ' + v + ' op. Hoeveel blijven er over?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Overgebleven aantal = beginhoeveelheid - opgegeten = ' + tot + ' − ' + v + ' (draai dit niet om naar ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Per stuk: ' + item + ' kost ' + p + ' euro; als je er ' + v + ' koopt, hoeveel euro moet je dan in totaal betalen?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Totaalprijs = stukprijs × aantal = ' + p + ' × ' + v + ' = ' + p + v + ' euro.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' keer ' + k + ' en dan plus ' + b + '\' — welke algebraïsche uitdrukking hoort daarbij?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Eerst vermenigvuldigen, dan optellen: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Als a = ' + x + ', bereken dan de waarde van de uitdrukking ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a betekent ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (zet de cijfers niet zomaar achter elkaar als een getal van twee cijfers!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Als y = ' + x + ', bereken dan de waarde van ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Vul in: y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Als m = ' + x + ', bereken dan m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Reken eerst de deling uit: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Vereenvoudig de algebraïsche uitdrukking: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' keer ' + v + ' plus ' + b + ' keer ' + v + ' is gelijk aan ' + (a + b) + ' keer ' + v + ', oftewel ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Vereenvoudig de algebraïsche uitdrukking: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Een losse ' + v + ' is gelijk aan 1 ' + v + ', dus 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'De zijde van een vierkant is ' + v + ' centimeter. Wat is de omtrek in centimeter?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Een vierkant heeft 4 gelijke zijden, dus omtrek = ' + v + ' × 4 = 4' + v + ' centimeter.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' had eerst ' + v + ' snoepjes, en koopt er nog ' + d + ' bij. Daarna worden alle snoepjes eerlijk verdeeld over ' + n + ' porties. Hoeveel snoepjes zitten er in elke portie?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Je moet eerst optellen en dat tussen haakjes zetten voordat je deelt door ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Haakjes vergeten geeft verkeerde rekenvolgorde' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Je koopt ' + cnt + ' stuks ' + item + ', per stuk ' + v + ' euro en betaalt met ' + paid + ' euro. Hoeveel wisselgeld krijgt hij terug?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'De totale kosten zijn ' + cnt + v + ' euro; wisselgeld = betaald bedrag - totale kosten = ' + paid + ' − ' + cnt + v + ' euro.',
        { mode: 'mc', trap: 'Volgorde bij wisselgeld omgedraaid' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Van drie opeenvolgende hele getallen is het \'middelste\' getal ' + v + '. Wat is de som van deze drie opeenvolgende hele getallen?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'De drie getallen zijn (' + v + ' − 1), ' + v + ', (' + v + ' + 1). Als je ze optelt, vallen -1 en +1 tegen elkaar weg, dus de som = 3 ' + v + '。',
        { mode: 'mc', trap: 'Opeenvolgende getallen vereenvoudigen met middelste getal' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' is nu ' + v + ' jaar oud, en ' + p[1] + ' is ten opzichte van ' + p[0] + ' is ' + diff + ' jaar ouder. ' + yrs + ' jaar later: hoe oud is ' + p[1] + ' dan?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' is dit jaar (' + v + ' + ' + diff + ') jaar oud, en ' + yrs + ' jaar later plus ' + yrs + ', dus ' + v + ' + ' + (diff + yrs) + ' jaar ouder.',
        { mode: 'mc', trap: 'Dubbele stap: leeftijdsverschil en toekomstige leeftijd' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Een rechthoek is ' + v + ' cm lang en ' + w + ' cm breed. Wat is de omtrek in cm?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Omtrek rechthoek = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (vergeet niet om zowel de lengte als de breedte met 2 te vermenigvuldigen!).',
        { mode: 'mc', trap: 'Vergeten de breedte × 2 te doen bij omtrek rechthoek' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Als a = ' + x + ', b = ' + y + ', bereken dan de waarde van ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Reken eerst binnen de haakjes uit: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', daarna × ' + k + ' geeft ' + ans + '。',
        { mode: 'fill', trap: 'Vergeten tweede term te vermenigvuldigen bij haakjes uitwerken' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Vraagstuk met som) In een doos zitten y blauwe kralen. Het aantal rode kralen is ' + k + ' keer het aantal blauwe kralen plus ' + b + ' kralen. (1) Schrijf als zo kort mogelijke algebraïsche uitdrukking hoeveel kralen er in totaal in de doos zitten; (2) Als y = ' + x + ' is, hoeveel kralen zijn er dan in totaal? (Geef het getal als antwoord op vraag (2))',
        tot + ' stippen', [(k * x + b) + ' stippen', ((k + 1) * x - b) + ' stippen', (k * (x + b) + x) + ' stippen'],
        '(1) Totaal is y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' kralen; (2) Vul y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' stippen.',
        { mode: 'word', trap: 'Vergeten de blauwe kralen zelf op te tellen bij samennemen' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Vraagstuk met som) Van lucifers worden aaneengeschakelde vierkanten gelegd: 1 vierkant kost 4 lucifers, 2 vierkanten kosten 7 lucifers, 3 vierkanten kosten 10 lucifers, enzovoort; voor n vierkanten zijn (3n + 1) lucifers nodig. Hoeveel lucifers zijn er in totaal nodig voor ' + n + ' aaneengeschakelde vierkanten?',
        ans + ' pennen', [(4 * n) + ' pennen', (3 * n) + ' pennen', (3 * n + 4) + ' pennen'],
        'Vul n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' lucifers (aangrenzende vierkanten delen 1 zijde, dus gebruik niet zomaar 4n).',
        { mode: 'word', trap: 'Patroon ten onrechte als 4n berekend' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Bekijk de balans en los de vergelijking op: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Trek aan beide kanten van de balans af: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Los de vergelijking op: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Tel aan beide kanten van de vergelijking op: ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Bekijk de balans in evenwicht en los de vergelijking op: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Deel beide kanten van de balans door ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Los de vergelijking op: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Vermenigvuldig beide kanten van de vergelijking met ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Welke van de volgende is een vergelijking?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Een vergelijking moet zowel een onbekende als een gelijkteken (=) hebben; alleen ' + a + 'x = ' + b + ' klopt.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Welke waarde is de oplossing van de vergelijking \'' + k + 'n = ' + rhs + '\'?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Invullen ter controle: linkerkant = ' + k + ' × ' + x + ' = ' + rhs + ' = rechterkant, dus n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Los de vergelijking op: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Trek aan beide kanten af: ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Los de vergelijking op: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Trek aan beide kanten af: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Los de vergelijking op: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (vereenvoudig zo ver mogelijk)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Tel aan beide kanten op: ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'De balans hiernaast is in evenwicht. Elk blokje weegt w gram. Welke vergelijking geeft de balans juist weer?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Op de linkerschaal liggen ' + k + ' blokjes van w (dus ' + k + ' w), de rechterschaal weegt ' + tot + ' gram, dus de vergelijking is ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' keer w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' had eerst y euro. Mama geeft nog ' + a + ' euro erbij en heeft nu in totaal ' + tot + ' euro. Bereken de waarde van y (stel een vergelijking op):',
        x + ' euro', [(tot + a) + ' euro', (x + 4) + ' euro', (x - 4) + ' euro'],
        'Vergelijking: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' euro.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Verdeel n knikkers eerlijk onder ' + k + ' kinderen. Als ieder ' + each + ' knikkers. Hoeveel knikkers waren er oorspronkelijk? (stel een vergelijking op)',
        tot + ' stippen', [(each + k) + ' stippen', (each - k) + ' stippen', (tot + k) + ' stippen'],
        'Vergelijking: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' stippen.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Los de vergelijking op: ' + a + ' − x = ' + b + ' (Let op: de onbekende staat op de plaats van de aftrekker!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Aftrekker = aftrektal - verschil: x = ' + a + ' − ' + b + ' = ' + x + ' (tel er niet per ongeluk bij op: ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Optelling gebruikt terwijl de onbekende de aftrekker is' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Los de vergelijking op: ' + a + ' ÷ y = ' + b + ' (Let op: de onbekende staat op de plaats van de deler!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Deler = deeltal ÷ quotiënt: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (reken niet per ongeluk uit: ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Vermenigvuldiging gebruikt terwijl de onbekende de deler is' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' heeft ' + a + ' stickers, vergeleken met ' + p[1] + '\' meer\' met ' + d + ' stickers. Stel dat ' + p[1] + ' er k heeft. Welke vergelijking berekent k en geeft het juiste antwoord?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' is ten opzichte van ' + p[1] + ' meer heeft, dus ' + p[1] + ' minder heeft: k + ' + d + ' = ' + a + ' → k = ' + b + ' (gebruik bij \'meer\' niet meteen ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Omgekeerde vergelijking (\'meer\' betekent hier aftrekken)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Er zijn ' + a + ' leerlingen in de bovenbouw; dat is ' + k + ' keer zoveel als in de onderbouw. Stel dat er m leerlingen in de onderbouw zijn. Bereken m (stel een vergelijking op):',
        b + ' kinderen', [(a * k) + ' kinderen', (a - k) + ' kinderen', (b + k) + ' kinderen'],
        'Vergelijking: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' leerlingen.',
        { mode: 'fill', trap: 'Omgekeerd veelvoud foutief vermenigvuldigd' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Voeg eerst gelijksoortige termen samen en los daarna de vergelijking op: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Na het samenvoegen van gelijksoortige termen krijg je ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Vergeten de coëfficiënten op te tellen bij het samenvoegen' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Een touw is oorspronkelijk y cm lang. Na het afknippen van ' + cutCm + ' cm blijft er ' + leftM + ' m over. Stel een vergelijking op om y te berekenen:',
        origCm + ' centimeter', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' centimeter', (leftCm - cutCm) + ' centimeter', (origCm + 10) + ' centimeter'],
        'Maak eerst de eenheden gelijk: ' + leftM + ' m = ' + leftCm + ' cm; vergelijking: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' centimeter.',
        { mode: 'fill', trap: 'Eenheden links en rechts van de vergelijking niet gelijkgemaakt' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Stel een vergelijking op) De oppervlakte van een rechthoekig bloemperk is ' + area + ' m² en de breedte is ' + W + ' m. Stel dat de lengte y m is. Stel een vergelijking op om de lengte te berekenen en schrijf een antwoordzin:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Stel dat de lengte van het bloemperk y m is. Vergelijking: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Antwoord: de lengte van het bloemperk is ' + L + ' m.',
        { mode: 'word', trap: 'Formule voor oppervlakte en omtrek door elkaar gehaald' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Stel een vergelijking op) ' + name + ' koopt in een sportwinkel een ' + item + ', betaalt 200 euro en krijgt van de verkoper ' + change + ' euro terug. Stel dat een ' + item + ' oorspronkelijk p euro kost. Stel een vergelijking op om p te berekenen:',
        price + ' euro', [(paid + change) + ' euro', (price + 10) + ' euro', (price - 10) + ' euro'],
        'Stel dat de oorspronkelijke prijs p euro is. Vergelijking: 200 - p = ' + change + ' (of p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Antwoord: een ' + item + ' kost oorspronkelijk ' + price + ' euro.',
        { mode: 'word', trap: 'Vergelijking met onbekende op de plaats van de aftrekker' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Bekijk de figuur hiernaast en bereken de oppervlakte van dit parallellogram:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Oppervlakte parallellogram = basis × hoogte = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van het parallellogram (let goed op het verschil tussen de hoogte en de schuine zijde):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'De hoogte moet loodrecht op de basis staan, dus de hoogte is ' + h + ' cm(' + slant + ' cm is de schuine zijde), oppervlakte = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Een grasveld in de vorm van een parallellogram heeft een basis van ' + b + ' m en een bijbehorende hoogte van ' + h + ' m. Wat is de oppervlakte van het grasveld in m²?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Oppervlakte = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Knip langs de hoogte van een parallellogram een driehoek af en schuif die naar de andere kant om een rechthoek te vormen. Waarmee komt de \'breedte\' van deze rechthoek overeen in het oorspronkelijke parallellogram?',
        'Hoogte', ['Schuine zijde', 'Basis', 'De helft van de omtrek'],
        'Na het verknippen en verplaatsen is de lengte van de rechthoek = de basis van het parallellogram en de breedte van de rechthoek = de hoogte van het parallellogram; de oppervlakte blijft gelijk.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'De oppervlakte van een parallellogram is ' + area + ' cm² en de basis is ' + b + ' cm. Hoeveel cm is de bijbehorende hoogte?',
        h + ' centimeter', [(h * 2) + ' centimeter', (area - b) + ' centimeter', (h + 2) + ' centimeter'],
        'Hoogte = oppervlakte ÷ basis = ' + area + ' ÷ ' + b + ' = ' + h + ' centimeter.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'De oppervlakte van een parallellogram is ' + area + ' cm² en de hoogte is ' + h + ' cm. Hoeveel cm is de basis?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Basis = oppervlakte ÷ hoogte = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'De basis van een parallellogram is ' + b + ' cm en de hoogte is ' + h + ' cm. Wat is de oppervlakte in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Oppervlakte = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Hoeveel loodrechte hoogtelijnen kun je in een parallellogram tekenen op hetzelfde paar overstaande zijden als basis?',
        'Oneindig veel', ['Maar 1', 'Maar 2', 'Maar 4'],
        'De loodrechte afstand tussen twee evenwijdige overstaande zijden is overal gelijk, dus je kunt oneindig veel even lange hoogtelijnen tekenen.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Volgens de indeling van figuren op de basisschool: welke uitspraak is \'juist\'?',
        'Alle rechthoeken en vierkanten zijn parallellogrammen',
        ['Een vierkant is geen parallellogram', 'Alle parallellogrammen zijn rechthoeken', 'Een trapezium is een parallellogram'],
        'Elke vierhoek met twee paar evenwijdige overstaande zijden is een parallellogram; daarom zijn vierkanten, rechthoeken en ruiten allemaal parallellogrammen.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Parallellogram A en parallellogram B hebben allebei een basis van ' + b + ' cm en een hoogte van ' + h + ' cm, maar A staat schuiner dan B. Welke heeft de grootste oppervlakte?',
        'Beide oppervlaktes zijn gelijk', ['A heeft een grotere oppervlakte', 'B heeft een grotere oppervlakte', 'Niet te vergelijken'],
        'De oppervlakte van een parallellogram hangt alleen af van de basis en de hoogte (gelijke basis en gelijke hoogte geven een gelijke oppervlakte), niet van hoe schuin hij staat.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Leg 2 even grote parallellogramvormige tegels met basis ' + b + ' cm en hoogte ' + h + ' cm zonder overlapping tegen elkaar. Wat is de totale oppervlakte in cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Oppervlakte van één tegel = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; totale oppervlakte van twee tegels = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'De oppervlakte van een parallellogram is ' + area + ' cm². Als zowel de basis als de hoogte 2 keer zo groot worden, wat is dan de nieuwe oppervlakte in cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nieuwe oppervlakte = (basis × 2) × (hoogte × 2) = oorspronkelijke oppervlakte × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Een zijde (basis) van een parallellogram is ' + b1 + ' cm en de bijbehorende hoogte is ' + h1 + ' cm; het andere paar zijden (als basis) is ' + b2 + ' cm lang. Hoeveel cm is de bijbehorende hoogte op deze basis van ' + b2 + ' cm?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'De oppervlakte van hetzelfde parallellogram is gelijk: oppervlakte = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; de andere hoogte = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Verkeerde hoogte bij de basis gebruikt' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Een beweegbaar rechthoekig frame van rietjes wordt voorzichtig scheef geduwd tot een parallellogram. Wat gebeurt er met de \'omtrek\' en de \'oppervlakte\'?',
        'De omtrek blijft gelijk, de oppervlakte wordt kleiner', ['De omtrek blijft gelijk, de oppervlakte blijft gelijk', 'De omtrek wordt groter, de oppervlakte wordt kleiner', 'De omtrek wordt kleiner, de oppervlakte wordt kleiner'],
        'De lengte van de 4 rietjes verandert niet, dus de omtrek blijft gelijk; maar door het scheef duwen wordt de loodrechte hoogte kleiner, dus wordt de oppervlakte kleiner!',
        { mode: 'mc', trap: 'Gedacht dat de oppervlakte gelijk blijft bij scheef duwen' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Een houten plank in de vorm van een parallellogram heeft een basis van ' + bM + ' m en een hoogte van ' + hCm + ' cm breed. Hoeveel cm² is de oppervlakte?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Reken eerst de eenheden om: ' + bM + ' m = ' + Math.round(bM * 100) + ' centimeter; oppervlakte = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Meter en centimeter direct vermenigvuldigd zonder om te rekenen' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'De omtrek van een parallellogram is ' + perim + ' cm en een schuine zijde is ' + slant + ' cm lang. De hoogte op de basis is ' + h + ' cm. Bereken de oppervlakte:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Bereken eerst de basis uit de omtrek: basis = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; oppervlakte = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Basislengte terugrekenen uit de omtrek' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Bekijk de afbeelding en bereken de \'omtrek\' van dit parallellogram (let op dat je de hoogte niet per ongeluk meerekent!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'De omtrek is de som van de vier buitenste zijden: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (de stippellijn van ' + h + ' cm is de hoogte binnenin en telt niet mee voor de omtrek).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Hoogte binnenin gebruikt bij het berekenen van de omtrek' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'In een park ligt een parallellogramvormig bloemperk met basis ' + b + ' meter, hoogte ' + h + ' meter. Per vierkante meter kunnen er ' + rate + ' tulpen worden geplant. Hoeveel tulpen kunnen er in totaal in dit bloemperk worden geplant?',
        cost + ' bloemen', [(area + rate) + ' bloemen', Math.round(cost / 2) + ' bloemen', ((b + h) * 2 * rate) + ' bloemen'],
        'Oppervlakte bloemperk = ' + b + ' × ' + h + ' = ' + area + ' m²; totaal aantal = ' + area + ' × ' + rate + ' = ' + cost + ' tulpen.',
        { mode: 'fill', trap: 'Verwarring tussen oppervlakte en omtrek' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Redactiesom met berekening) Een rechthoekig grasveld is ' + L + ' meter lang en ' + W + ' meter, met in het midden een parallellogramvormig pad met een breedte van ' + roadW + ' meter (dat van boven naar onder doorloopt). Wat is de totale oppervlakte van het overgebleven grasveld in vierkante meter?',
        grass + ' vierkante meter', [(L * W) + ' vierkante meter', ((L - roadW) * (W - roadW)) + ' vierkante meter', (L * W - roadW) + ' vierkante meter'],
        'Basis pad = ' + roadW + ' meter, hoogte = ' + W + ' meter, oppervlakte = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; overgebleven grasveld = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' vierkante meter.',
        { mode: 'word', trap: 'Doorlopend pad-vraagstuk (verschuivingsmethode)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Redactiesom met berekening) Uit een parallellogramvormig gekleurd blad met basis ' + b1 + ' centimeter en hoogte ' + h + ' centimeter wordt een kleiner parallellogram met dezelfde hoogte en een basis van ' + b2 + ' centimeter geknipt. Wat is de oppervlakte van het overgebleven deel in vierkante centimeter? (Gebruik haakjes in je berekening)',
        diff + ' vierkante centimeter', [(b1 * h) + ' vierkante centimeter', ((b1 + b2) * h) + ' vierkante centimeter', Math.round(diff / 2) + ' vierkante centimeter'],
        'Som: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' vierkante centimeter.',
        { mode: 'word', trap: 'Gebruik haakjes om de berekening te vereenvoudigen' });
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
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van deze scherphoekige driehoek:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Oppervlakte driehoek = basis × hoogte ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (vergeet niet te delen door 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van deze rechthoekige driehoek:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'De twee rechthoekszijden van een rechthoekige driehoek vormen elkaars basis en hoogte (' + t[2] + ' cm is de schuine zijde), oppervlakte = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Bekijk de afbeelding. De hoogte van deze stomphoekige driehoek is buiten de figuur getekend. Bereken de oppervlakte:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Of de hoogte nu binnen de driehoek ligt of op het verlengde erbuiten, de formule blijft basis × hoogte ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Welke figuur ontstaat er altijd als je twee \'identieke\' driehoeken tegen elkaar legt, waarmee je de formule voor de oppervlakte van een driehoek kunt afleiden?',
        'Parallellogram', ['vierkant', 'Trapezium', 'Cirkel'],
        'Als je twee willekeurige congruente driehoeken draait en tegen elkaar legt, krijg je altijd een parallellogram met dezelfde basis en hoogte. Daarom geldt: oppervlakte driehoek = oppervlakte parallellogram ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van de driehoek (let erop dat je de loodrechte hoogte kiest):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'De hoogte loodrecht op basis ' + b + ' cm is ' + h + ' cm, oppervlakte = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Een driehoek heeft een basis van ' + b + ' centimeter en een hoogte van ' + h + ' cm breed. Hoeveel cm² is de oppervlakte?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Oppervlakte = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Een gelijkbenige rechthoekige driehoekige sjaal heeft twee rechthoekszijden van elk ' + s + ' cm breed. Hoeveel cm² is de oppervlakte?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Oppervlakte = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'De oppervlakte van een parallellogram is ' + pa + ' cm². Wat is de oppervlakte in cm² van een driehoek met \'dezelfde basis en hoogte\'?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'De oppervlakte van een driehoek met dezelfde basis en hoogte is de helft van die van het parallellogram: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'De oppervlakte van een driehoek is ' + ta + ' m². Wat is de oppervlakte in m² van een parallellogram met dezelfde basis en hoogte?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'De oppervlakte van een parallellogram met dezelfde basis en hoogte is 2 keer zo groot als die van de driehoek: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Hoeveel verschillende hoogtelijnen heeft elke driehoek in totaal (bij de drie verschillende zijden als basis)?',
        '3 zijden', ['1 zijde', '2 zijden', 'Oneindig veel'],
        'Een driehoek heeft 3 zijden; bij elke zijde als basis hoort 1 hoogtelijn, dus er zijn in totaal 3 hoogtelijnen.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Welke van de volgende uitspraken is \'juist\' volgens de meetkundeclassificatie in het Hongkongse basisschoolleerplan?',
        'Alle gelijkzijdige driehoeken zijn ook gelijkbenige driehoeken',
        ['Gelijkzijdige driehoeken zijn geen gelijkbenige driehoeken', 'Een rechthoekige driehoek heeft altijd twee hoogtelijnen buiten de driehoek', 'Een stomphoekige driehoek heeft geen hoogtelijn'],
        'Een gelijkbenige driehoek is gedefinieerd als \'met minstens twee gelijke zijden\'. Een gelijkzijdige driehoek heeft drie gelijke zijden en is dus altijd een gelijkbenige driehoek.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Voor het schoolfeest worden er ' + n + ' identieke driehoekige vlaggetjes gemaakt. Elk vlaggetje heeft een basis van ' + b + ' cm en hoogte ' + h + ' cm. Hoeveel cm² stof is er in totaal nodig?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Oppervlakte per vlaggetje = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' vlaggetjes hebben in totaal nodig: ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'De oppervlakte van een driehoek is ' + area + ' cm² en de basis is ' + b + ' cm. Wat is de hoogte in cm? (Pas op dat je niet vergeet met 2 te vermenigvuldigen!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Hoogte = oppervlakte × 2 ÷ basis = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (meest gemaakte fout: vergeten eerst met 2 te vermenigvuldigen!).',
        { mode: 'fill', trap: 'Bij terugrekenen van de hoogte van een driehoek vergeten eerst met 2 te vermenigvuldigen' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'De oppervlakte van een driehoekig bloemperk is ' + area + ' m² en de hoogte is ' + h + ' m. Wat is de basis in m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Basis = oppervlakte × 2 ÷ hoogte = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Bij terugrekenen van de basis van een driehoek vergeten eerst met 2 te vermenigvuldigen' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Tussen twee evenwijdige lijnen op een afstand van ' + h + ' cm van elkaar zijn twee driehoeken getekend met allebei een basis van ' + b + ' cm (één scherphoekig en één stomphoekig). Wat is het verschil in oppervlakte tussen deze twee driehoeken in cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'De afstand tussen twee evenwijdige lijnen is overal gelijk. Beide driehoeken hebben \'dezelfde basis en dezelfde hoogte\' en hebben beide een oppervlakte van ' + area + ' cm², dus het verschil is 0 cm²!',
        { mode: 'mc', trap: 'Gelijke basis en hoogte tussen evenwijdige lijnen geeft gelijke oppervlakte' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Uit een rechthoekig tekenblad met een lengte van ' + L + ' cm lang en ' + W + ' cm wordt een zo groot mogelijke driehoek geknipt. Wat is de oppervlakte van deze driehoek in cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'De grootst mogelijke driehoek heeft de lengte van de rechthoek als basis en de breedte als hoogte; de oppervlakte is precies de helft van de rechthoek: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Grootste driehoek in een rechthoek heeft de halve oppervlakte' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'De twee rechthoekszijden van een rechthoekige driehoek zijn ' + t[0] + ' cm en ' + t[1] + ' cm en de schuine zijde is ' + t[2] + ' cm. Hoe lang is de loodrechte hoogte op deze schuine zijde in cm?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Bereken eerst de oppervlakte met de twee rechthoekszijden = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; hoogte op de schuine zijde = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Hoogte op schuine zijde berekenen via gelijke oppervlakte' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'De basis van een driehoekig verkeersbord is ' + bM + ' meter en de hoogte is ' + hCm + ' cm breed. Hoeveel cm² is de oppervlakte?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' centimeter; oppervlakte = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Dubbele valkuil: eenheden omrekenen en delen door 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Redactiesom met berekening) Uit een rechthoekig stuk stof met een lengte van ' + L + ' cm lang en ' + W + ' cm moeten gelijkbenige rechthoekige driehoekige vlaggetjes met rechthoekszijden van ' + side + ' cm worden geknipt (reststukjes mogen niet aan elkaar gezet worden). Hoeveel vlaggetjes kunnen er maximaal uit geknipt worden?',
        maxFlags + ' vlaggetjes', [(nx * ny) + ' vlaggetjes', Math.floor((L * W) / ((side * side) / 2)) + ' vlaggetjes', (maxFlags + 2) + ' vlaggetjes'],
        'Elke 2 vlaggetjes vormen samen 1 vierkant met zijde ' + side + ' cm! In de lengte passen er ' + L + ' ÷ ' + side + ' = ' + nx + ' (10 cm rest is te weinig) en in de breedte passen er ' + W + ' ÷ ' + side + ' = ' + ny + ' (8 cm rest is te weinig), samen ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' vierkanten, oftewel ' + (nx * ny) + ' × 2 = ' + maxFlags + ' vlaggetjes (deel nooit de totale oppervlaktes op elkaar!).',
        { mode: 'word', trap: 'Knippen zonder reststukjes aan elkaar te zetten (eerst vierkanten vormen, dan per zijde naar beneden afronden)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Redactiesom met berekening) Van een vierkant knutselblad met een zijde van ' + S + ' centimeter wordt bij één hoek een rechthoekige driehoek afgeknipt langs de middens van de twee aangrenzende zijden. Wat is de oppervlakte van het overgebleven papier in vierkante centimeter?',
        rem + ' vierkante centimeter', [(S * S - cut * cut) + ' vierkante centimeter', triArea + ' vierkante centimeter', (S * S - S) + ' vierkante centimeter'],
        'Oppervlakte vierkant = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; de twee rechthoekszijden van de afgeknipte driehoek zijn elk ' + S + ' ÷ 2 = ' + cut + ' cm, oppervlakte = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; overgebleven = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' vierkante centimeter.',
        { mode: 'word', trap: 'Zijden van de afgeknipte hoekdriehoek zijn de helft (via het midden)' });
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
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van dit trapezium:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Oppervlakte trapezium = (bovenbasis + onderbasis) × hoogte ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de oppervlakte van het trapezium (let goed op het verschil tussen de hoogte en de schuine zijde):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'De hoogte is de lijn loodrecht op de boven- en onderbasis van ' + h + ' cm (niet de schuine zijde van ' + slant + ' cm), oppervlakte = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'De bovenbasis van een rechthoekig trapezium is ' + top + ' meter, de onderbasis is ' + bot + ' meter en de loodrechte opstaande zijde is ' + h + ' meter lang. Wat is de oppervlakte in vierkante meter?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Bij een rechthoekig trapezium is de opstaande zijde die loodrecht op de basis staat meteen de hoogte: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Als je twee identieke trapezia omgekeerd tegen elkaar legt, ontstaat er een parallellogram. Waaraan is de \'basis\' van dit parallellogram gelijk?',
        'De som van de bovenbasis en de onderbasis', ['Het verschil tussen de onderbasis en de bovenbasis', 'Het product van de bovenbasis en de onderbasis', 'Alleen de onderbasis'],
        'Na het omgekeerd aan elkaar leggen geldt: basis parallellogram = bovenbasis + onderbasis van het trapezium, terwijl de hoogte gelijk blijft. Daarom is de oppervlakte van één trapezium = (bovenbasis + onderbasis) × hoogte ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'De som van de bovenbasis en onderbasis van een trapezium is ' + sum + ' centimeter en de hoogte is ' + h + ' cm breed. Hoeveel cm² is de oppervlakte?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Vul \'bovenbasis + onderbasis\' direct als geheel in: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Een trapezium heeft een bovenbasis van ' + top + ' cm, een onderzijde van ' + bot + ' cm en hoogte ' + h + ' cm. Wat is de oppervlakte in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Een huisvormig bord bestaat uit een rechthoek onderaan (lengte ' + w + ' cm en hoogte ' + hRect + ' cm) en een driehoekig dak bovenaan (basis ' + w + ' cm en hoogte ' + hRoof + ' cm). Wat is de totale oppervlakte in cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Splitsmethode: rechthoek ' + (w * hRect) + ' + driehoek ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Uit een rechthoekig stuk papier van ' + bigL + ' cm lang en ' + bigW + ' cm wordt uit één hoek een rechthoekje geknipt met lengte ' + cutL + ' cm lang en ' + cutW + ' cm. Wat is de oppervlakte van het overgebleven L-vormige karton in cm²?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Aanvulmethode: grote rechthoek - uitgeknipt rechthoekje = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Een groot vierkant heeft een zijde van ' + big + ' cm; precies in het midden wordt een klein vierkant met zijde ' + sm + ' cm uitgesneden. Wat is de oppervlakte van de overgebleven rand in cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Oppervlakte rand = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Een trapezium ligt gekanteld; de twee evenwijdige zijden links en rechts zijn respectievelijk ' + top + ' cm en ' + bot + ' cm lang, en de horizontale afstand tussen deze twee evenwijdige zijden is ' + h + ' cm. Wat is de oppervlakte in cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Het paar evenwijdige zijden vormt de boven- en onderbasis; de loodrechte afstand ertussen is de hoogte: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Een zeshoek is gevormd door twee identieke trapezia langs hun onderbasis tegen elkaar te leggen. Elk trapezium heeft een bovenbasis van ' + top + ' cm, een onderzijde van ' + bot + ' cm en hoogte ' + h + ' cm. Wat is de totale oppervlakte van de zeshoek in cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Som van de oppervlaktes van de twee identieke trapezia = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Welke eigenschap heeft een trapezium volgens de definitie in het Hongkongse basisschoolleerplan?',
        'Maar één paar evenwijdige overstaande zijden', ['Heeft twee paar evenwijdige overstaande zijden', 'Alle vier zijden zijn altijd even lang', 'Heeft altijd twee rechte hoeken'],
        'In het Hongkongse leerplan is een trapezium een vierhoek met \'slechts één paar evenwijdige overstaande zijden\' (een parallellogram hoort daar niet bij).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'De oppervlakte van een trapezium is ' + area + ' cm², de bovenbasis is ' + top + ' cm en de onderbasis is ' + bot + ' cm. Wat is de hoogte in cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Hoogte = oppervlakte × 2 ÷ (bovenzijde + onderzijde) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Bij terugrekenen van de hoogte van een trapezium vergeten eerst × 2 te doen' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'De oppervlakte van een trapezium is ' + area + ' cm² en de hoogte is ' + h + ' cm en de onderbasis is ' + bot + ' cm. Hoe lang is de bovenzijde in cm?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Bovenzijde + onderzijde = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; bovenzijde = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Bij terugrekenen van de bovenzijde vergeten de onderzijde af te trekken of × 2 te doen' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Meneer De Vries gebruikt een hek van ' + fence + ' m lang om langs een muur een rechthoekig trapezium als moestuin af te zetten (langs de muur is geen hek nodig; de zijde loodrecht op de muur is de hoogte van ' + h + ' m). Wat is de oppervlakte van de moestuin in vierkante meter?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Bovenzijde + onderzijde = totale heklengte - hoogte = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; oppervlakte = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Bij een trapezium langs een muur hoef je de boven- en onderzijde niet apart te weten' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Van een trapezium met een bovenzijde van ' + top + ' cm, een onderzijde van ' + bot + ' cm en hoogte ' + h + ' cm wordt het grootst mogelijke parallellogram afgeknipt. Wat is de oppervlakte van het overgebleven deel in cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Basis van het grootste parallellogram = bovenzijde ' + top + ' cm; wat overblijft is een driehoek (basis ' + (bot - top) + ' cm en hoogte ' + h + ' cm), oppervlakte = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Na het afknippen van het grootste parallellogram uit een trapezium blijft een driehoek over' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Een houtzagerij stapelt boomstammen in de vorm van een trapezium: in de bovenste laag liggen ' + top + ' stammen, elke laag daaronder heeft 1 stam meer dan de laag erboven, en in de onderste laag liggen ' + bot + ' stammen. Er zijn in totaal ' + layers + ' lagen. Hoeveel boomstammen liggen er in totaal?',
        tot + ' zijden', [((top + bot) * layers) + ' zijden', (((top + bot) * (layers - 1)) / 2) + ' zijden', (tot + layers) + ' zijden'],
        'Totaal aantal = (bovenste laag + onderste laag) × aantal lagen ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' poten.',
        { mode: 'fill', trap: 'Aantal lagen gestapelde stammen wordt vaak fout berekend als onderste min bovenste' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Als je een vierkant met zijde ' + s1 + ' cm en een vierkant met zijde ' + s2 + ' cm liggen twee vierkante vellen papier plat en overlappen elkaar gedeeltelijk. De oppervlakte van het overlappende deel is ' + ov + ' cm². Hoeveel cm² van het tafelblad bedekken ze samen?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Bedekte oppervlakte = som van beide vierkanten - overlappende oppervlakte (slechts 1 keer aftrekken) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Bij overlappende figuren de overlap te veel of helemaal niet afgetrokken' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Redactiesom) Een pijl bestaat zonder overlap uit een rechthoekige schacht (lengte ' + bodyL + ' cm lang en ' + bodyW + ' cm) en een gelijkbenige driehoek als pijlpunt (basis ' + headBase + ' cm en hoogte ' + headH + ' cm). Bereken de oppervlakte van de hele pijl:',
        ans + ' vierkante centimeter', [(bodyL * bodyW + headBase * headH) + ' vierkante centimeter', (bodyL * headBase) + ' vierkante centimeter', (ans - bodyW) + ' vierkante centimeter'],
        'Rechthoekige schacht = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; driehoekige pijlpunt = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; totale oppervlakte = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' vierkante centimeter.',
        { mode: 'word', trap: 'Na het verdelen van een samengestelde veelhoek bij de driehoek vergeten door 2 te delen' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Rekenvraag met berekening) Knip uit een rechthoekig karton met lengte ' + L + ' cm lang en ' + W + ' cm grote rechthoekige poster wordt een trapezium uitgeknipt met een bovenzijde van ' + top + ' cm, een onderzijde van ' + bot + ' cm en hoogte ' + W + ' cm. Hoeveel vierkante centimeter restpapier blijft er na het knippen over?',
        leftA + ' vierkante centimeter', [trapA + ' vierkante centimeter', (L * W - (top + bot) * W) + ' vierkante centimeter', (leftA + 10) + ' vierkante centimeter'],
        'Oppervlakte rechthoek = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; oppervlakte trapezium = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; overgebleven = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' vierkante centimeter.',
        { mode: 'word', trap: 'De vraag gaat over het overgebleven papier, niet over het uitgeknipte trapezium' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['nl'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Wat is de ribbe van een kubusblokje waarvan de inhoud precies 1 kubieke centimeter (1 cm³) is?',
        '1 centimeter', ['1 m', '10 centimeter', '1 millimeter'],
        '1 cm × 1 cm × 1 cm = 1 cm³, dus de ribbe is 1 centimeter.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Een grote kubusvormige container heeft ribben van 1 meter. Wat is de inhoud?',
        '1 kubieke meter (1 m³)', ['1 vierkante meter (1 m²)', '100 kubieke centimeter (100 cm³)', '1000 kubieke centimeter (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (de eenheid voor inhoud is kubieke, niet vierkante).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['de ruimte van een klaslokaal', 'kubieke meter (m³)', 'kubieke centimeter (cm³)', 'vierkante meter (m²)', 'centimeter (cm)'],
        ['het volume van een gum', 'kubieke centimeter (cm³)', 'kubieke meter (m³)', 'vierkante centimeter (cm²)', 'millimeter (mm)'],
        ['het volume van een dubbeldekkerbus', 'kubieke meter (m³)', 'kubieke centimeter (cm³)', 'vierkante meter (m²)', 'kilometer (km)'],
        ['de inhoud van een pakje drinken', 'kubieke centimeter (cm³)', 'kubieke meter (m³)', 'vierkante centimeter (cm²)', 'meter (m)']
      ]);
      return H.mkQ(1, 'Welke lengte-eenheid is het meest geschikt om \'' + pack[0] + '’, welke eenheid past daar het best bij?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Grote ruimtes (klaslokaal, bus, container) gebruiken kubieke meter (m³); kleine voorwerpen (gum, etui, pakje drinken) gebruiken kubieke centimeter (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Een bouwwerk wordt gemaakt met kubusblokjes van 1 cm³: de onderste laag heeft ' + l1 + ' blokjes en de bovenste laag heeft ' + l2 + ' blokjes. Wat is de inhoud van dit bouwwerk in cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Per laag optellen: ' + l1 + ' + ' + l2 + ' = ' + tot + ' blokjes = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Een bouwwerk van drie lagen gemaakt van blokjes van 1 cm³ heeft van onder naar boven respectievelijk ' + l1 + ' blokjes, ' + l2 + ' blokjes en ' + l3 + ' blokjes. Wat is de totale inhoud in cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Totale inhoud = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' en ' + p[1] + ' gebruiken ieder ' + n + ' blokjes van 1 cm³. ' + p[0] + ' bouwt een balk en ' + p[1] + ' bouwt een trapvorm. Wiens bouwwerk heeft een grotere inhoud?',
        'Even groot, allebei ' + n + ' cm³', [p[0] + ' heeft een grotere inhoud', p[1] + ' heeft een grotere inhoud', 'Niet te vergelijken'],
        'Zolang evenveel blokjes van 1 cm³ zonder overlap worden gebruikt, blijft de inhoud ongeacht de vorm altijd ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Een balk bouwen met blokjes van 1 cm³: in elke rij liggen ' + r + ' blokjes, er zijn ' + c + ' rijen in één laag en er zijn in totaal ' + h + ' lagen op elkaar gestapeld. Wat is de inhoud in cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Elke laag heeft ' + r + ' × ' + c + ' = ' + (r * c) + ' blokjes, in totaal ' + h + ' lagen = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Elk kubusblokje heeft een inhoud van 8 cm³. Wat is de totale inhoud in cm³ van een bouwwerk gemaakt met ' + n + ' van zulke blokjes?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Totale inhoud = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Nu is er ' + cur + ' blokjes van 1 cm³. Hoeveel blokjes moeten er minstens bij om een dichte grote kubus met ribben van ' + side + ' cm te bouwen?',
        need + ' stippen', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' stippen', full + ' stippen', (need + 2) + ' stippen'],
        'Een kubus met ribben van ' + side + ' cm heeft in totaal ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' blokjes nodig; er ontbreken nog ' + full + ' − ' + cur + ' = ' + need + ' stippen.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Bouwwerk A bestaat uit ' + v1 + ' blokjes van 1 cm³ en bouwwerk B bestaat uit ' + v2 + ' blokjes van 1 cm³. Hoeveel cm³ groter is de inhoud van B dan die van A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Verschil = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Een dicht prisma heeft in elke laag ' + layer + ' blokjes van 1 cm³ en heeft in totaal ' + h + ' lagen. Wat is de totale inhoud in cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Totale inhoud = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Welke van de volgende omschrijvingen beschrijft het ‘volume’ (de inhoud) van een voorwerp?',
        'De hoeveelheid ruimte die een boek inneemt', ['De grootte van de kaft van het boek', 'De totale lengte van de vier zijden van de kaft', 'Het gewicht van het boek'],
        'De hoeveelheid ruimte die een voorwerp inneemt heet ‘volume’ (inhoud); de grootte van een vlak is de oppervlakte en de buitenste lengte is de omtrek.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' kubieke meter (' + m3 + ' m³) is gelijk aan hoeveel kubieke centimeter (cm³)? (Let op: de omrekenfactor is niet 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, dus 1 m³ = 100 × 100 × 100 = 1,000,000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Bij omrekenen van m³ naar cm³ per ongeluk × 100 of × 1000 gedaan' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Een dicht bouwwerk van twee lagen is gemaakt van blokjes van 1 cm³ (geen zwevende blokjes): de bovenste laag heeft ' + top + ' blokjes. Van bovenaf gezien steken er in de onderste laag ' + visibleBase + ' zichtbare blokjes uit die niet door de bovenste laag worden bedekt. Wat is de totale inhoud in cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Onder de ' + top + ' blokjes van de bovenste laag zitten altijd ' + top + ' verborgen blokjes in de onderste laag! De onderste laag heeft dus ' + visibleBase + ' + ' + top + ' = ' + base + ' blokjes; totale inhoud = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Verborgen blokjes in de onderste laag onder de bovenste laag vergeten te tellen' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Uit een balk van 4×4× ' + Hh + ' cm wordt in het midden van boven tot onder een gat van 2×2× ' + Hh + ' cm helemaal uitgehold. Wat is de inhoud van het overgebleven blok in cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Geheel = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; uitgehold = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; over = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Bij het doorgaande gat vergeten te vermenigvuldigen met de hoogte' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Een dichte trap met 3 treden is gebouwd van blokjes van 1 cm³: elke trede is ' + w + ' blokjes breed; trede 1 is 1 blokje hoog, trede 2 is 2 blokjes hoog en trede 3 is 3 blokjes hoog. Wat is de totale inhoud in cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Elke zijkantlaag heeft 1 + 2 + 3 = 6 blokjes en de breedte is ' + w + ' blokjes, dus de totale inhoud = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'De ondersteunende blokjes binnenin de traptreden vergeten te tellen' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Vergelijk ‘0.5 kubieke meter’ en ‘50,000 kubieke centimeter’. Welk volume is groter?',
        '0.5 kubieke meter is groter', ['50,000 kubieke centimeter is groter', 'Beide zijn even groot', 'Niet te vergelijken'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, dat is 10 keer zo groot als 50,000 cm³!',
        { mode: 'mc', trap: 'Ten onrechte gedacht dat 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Met ' + cnt + ' kubusblokjes met een ribbe van 2 cm vormen samen een bouwwerk. Wat is de totale inhoud in cm³? (Let goed op de inhoud van één blokje!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Inhoud van één blokje met ribbe 2 cm = 2 × 2 × 2 = 8 cm³; totale inhoud = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Inhoud van een kubus met ribbe 2 cm fout berekend als 2 of 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Redactiesom) Met kubusblokjes met een ribbe van ' + side + ' cm wordt op een grondvlak van 2×2 vakjes omhoog gestapeld. Op de vier vakjes liggen respectievelijk ' + a + ' blokjes, ' + b + ' blokjes, ' + c + ' blokjes en ' + d + ' blokjes. Wat is de totale inhoud van het hele bouwwerk in kubieke centimeter?',
        ans + ' kubieke centimeter', [sum + ' kubieke centimeter', (sum * side) + ' kubieke centimeter', (ans + unitVol) + ' kubieke centimeter'],
        'Totaal aantal blokjes = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' blokjes; inhoud per blokje = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; totale inhoud = ' + sum + ' × ' + unitVol + ' = ' + ans + ' kubieke centimeter.',
        { mode: 'word', trap: 'Stapelen op meerdere vakjes én vermenigvuldigen met de inhoud per blokje' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Redactiesom) Daan heeft nu ' + have + ' houten blokjes van 1 cm³ en wil er blokjes bijkopen om een dichte kubus van 3 cm × 3 cm × 3 cm te maken. Als elk blokje ' + price.toFixed(1) + ' euro kost, hoeveel euro moet hij minstens betalen?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Voor de grote kubus zijn 3 × 3 × 3 = 27 blokjes nodig; er moeten 27 - ' + have + ' = ' + need + ' blokjes worden bijgekocht; kosten = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' euro.',
        { mode: 'word', trap: 'Aanvullen tot een kubus, verschil berekenen en vermenigvuldigen met de stuksprijs' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Bekijk de afbeelding en bereken de inhoud van deze balk:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Volume balk = lengte × breedte × hoogte = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'De ribbe van een kubusvormige geschenkdoos is ' + s + ' cm. Wat is het volume in cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Volume kubus = ribbe × ribbe × ribbe = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (bereken niet per ongeluk de oppervlakte 6×ribbe² of ribbe×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Het grondvlak van een balkvormig aquarium heeft een oppervlakte van ' + baseA + ' cm² en de hoogte is ' + Hh + ' cm. Wat is het volume in cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volume = oppervlakte grondvlak × hoogte = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Het volume van een balkvormige houten kist is ' + vol + ' cm³, de lengte is ' + L + ' cm, de breedte is ' + W + ' cm. Wat is de hoogte in cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Hoogte = volume ÷ lengte ÷ breedte = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Het volume van een balkvormig bouwblok is ' + vol + ' cm³, de oppervlakte van het grondvlak is ' + baseA + ' cm². Wat is de hoogte in cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Hoogte = volume ÷ oppervlakte grondvlak = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Het volume van een kubus is ' + vol + ' cm³. Wat is de ribbe in cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Omdat ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', dus de ribbe van de kubus is ' + s + ' cm (deel het volume niet door 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Een balkvormige container heeft een lengte van ' + L + ' meter lang en ' + W + ' meter, hoogte ' + Hh + ' meter. Wat is het volume in kubieke meter?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Een balk heeft een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Bereken het volume:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'De oppervlakte van één zijvlak van een kubus is ' + faceA + ' cm². Wat is het volume in cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Omdat ' + s + ' × ' + s + ' = ' + faceA + ', dus de ribbe is ' + s + ' cm; volume = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Kubus A heeft een ribbe van ' + s + ' cm en balk B heeft een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Wat is het verschil in volume tussen beide in cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; verschil = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Leg 2 gelijke bakstenen met een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm tegen elkaar. Wat is het totale volume in cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volume van één baksteen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; twee samen = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'De omtrek van het grondvlak van een kubus is ' + perim + ' cm. Wat is het volume in cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Zijde = ' + perim + ' ÷ 4 = ' + s + ' cm; volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Een balkvormige doos heeft een binnenlengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Hoeveel kubusblokjes met een ribbe van ' + s + ' cm passen er maximaal in? (De blokjes mogen niet worden doorgesneden)',
        exact + ' stippen', [wrong + ' stippen', (nx * ny) + ' stippen', (exact + nx) + ' stippen'],
        'Rond per zijde naar beneden af: in de lengte passen ' + nx + ' blokjes (1 cm over), in de breedte ' + ny + ' blokjes en in de hoogte ' + nz + ' blokjes, dus maximaal ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' blokjes (deel niet de totale volumes door elkaar!).',
        { mode: 'fill', trap: 'Kubusblokjes plaatsen: per zijde naar beneden afronden' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Als je de ribbe van een kubus ' + k + ' keer zo groot maakt, hoeveel keer zo groot wordt het volume dan?',
        mult + ' keer', [k + ' keer', (k * k) + ' keer', (k * 6) + ' keer'],
        'Nieuw volume = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, dus ' + mult + ' keer zo groot!',
        { mode: 'mc', trap: 'Ribbe vergroten: foutief alleen met k vermenigvuldigen' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Uit een balkvormig stuk hout met een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + s + ' cm wordt een zo groot mogelijke kubus gezaagd. Wat is het volume van het overgebleven hout in cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'De grootste kubus heeft als ribbe de kortste zijde: ' + s + ' cm, volume = ' + s + '³ = ' + cube + ' cm³; over = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Grootste kubus: ribbe is gelijk aan kortste zijde' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Een balkvormige houten paal heeft een lengte van ' + L_m + ' meter lang en ' + W_cm + ' centimeter en hoogte ' + H_cm + ' centimeter. Wat is het volume in kubieke centimeter?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' centimeter; volume = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Eenheden van de drie afmetingen van de balk niet gelijkgemaakt' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Een stuk boetseerklei in de vorm van een balk met een lengte van ' + (L1 * scale) + ' cm lang en ' + W1 + ' cm en hoogte ' + H1 + ' cm wordt opnieuw gekneed tot een balk met een lengte van ' + (L2 * scale) + ' cm lang en ' + W2 + ' cm. Wat is de hoogte van de nieuwe balk in cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Het volume blijft gelijk = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; nieuwe hoogte = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Behoud van volume: hoogte terugrekenen' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Een open balkvormige dikke houten kist (zonder deksel) heeft aan de buitenkant een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm; de plankdikte is ' + t + ' cm. Wat is de inhoud binnenin deze kist in cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Binnenlengte = ' + L + ' − 2 = ' + inL + ' cm, binnenbreedte = ' + W + ' − 2 = ' + inW + ' cm; omdat er geen deksel is, gaat bij de binnenhoogte alleen de dikte van de bodem (1 laag) eraf: ' + Hh + ' − 1 = ' + inH + ' cm; inhoud = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Open dikke kist: bij hoogte slechts 1× de dikte aftrekken' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Redactiesom met berekening) Een L-vormig massief stenen beeld kan worden gezien als een grote balk met een lengte van ' + bigL + ' cm lang en ' + bigW + ' cm en hoogte ' + bigH + ' cm, waarvan aan één zijde bovenop een kleine balk met een lengte van ' + cutL + ' cm lang en ' + bigW + ' cm en hoogte ' + cutH + ' cm is weggesneden. Bereken het volume van het beeld:',
        ans + ' kubieke centimeter', [(bigL * bigW * bigH) + ' kubieke centimeter', (bigL * bigW * bigH + cutL * bigW * cutH) + ' kubieke centimeter', (ans - cutL * cutH) + ' kubieke centimeter'],
        'Aanvulmethode: grote balk - weggesneden kleine balk = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' kubieke centimeter.',
        { mode: 'word', trap: 'Samengesteld ruimtefiguur: aanvullen en aftrekken' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Redactiesom met berekening) Van een balk met een vierkant grondvlak wordt van de hoogte ' + dh + ' cm afgehaald, waardoor precies een kubus met een ribbe van ' + s + ' cm ontstaat. Wat was het oorspronkelijke volume van deze balk in kubieke centimeter?',
        origVol + ' kubieke centimeter', [(s * s * s) + ' kubieke centimeter', dVol + ' kubieke centimeter', (origVol + s * s) + ' kubieke centimeter'],
        'De zijden van het grondvlak van de oorspronkelijke balk zijn allebei ' + s + ' cm, en de oorspronkelijke hoogte = ' + s + ' + ' + dh + ' = ' + origH + ' cm; oorspronkelijk volume = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' kubieke centimeter.',
        { mode: 'word', trap: 'Eerst oorspronkelijke hoogte bepalen, dan volume berekenen' });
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
      return H.mkQ(1, 'Bekijk de uitslag van de kubus in de afbeelding. Welk vlak ligt tegenover "' + letters[2] + '" als je de kubus vouwt?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Vlakken op één lijn met één vakje ertussen liggen tegenover elkaar: "' + letters[2] + '\' en \'' + letters[4] + '" slaat "' + letters[3] + '" over, dus die liggen tegenover elkaar.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Bekijk de uitslag van de kubus in de afbeelding. Welk vlak ligt tegenover "' + nums[0] + '" als je de kubus vouwt?',
        nums[5], [nums[1], nums[2], nums[4]],
        'Bij een 1-4-1-uitslag liggen de twee vlakken op de bovenste en onderste rij (' + nums[0] + ' en ' + nums[5] + ') na het vouwen altijd als boven- en ondervlak tegenover elkaar.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Hoeveel vlakken, hoeveel ribben en hoeveel hoekpunten heeft een kubus in totaal?',
        '6 vlakken, 12 ribben, 8 hoekpunten',
        ['6 vlakken, 8 ribben, 12 hoekpunten', '8 vlakken, 12 ribben, 6 hoekpunten', '6 vlakken, 12 ribben, 6 hoekpunten'],
        'Een kubus en een balk hebben allebei 6 vlakken, 12 ribben en 8 hoekpunten.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Welke uitspraak over de 6 vlakken van een balk is \'juist\'?',
        'Er kunnen maximaal 2 tegenover elkaar liggende vlakken vierkant zijn; de andere 4 vlakken zijn rechthoeken',
        ['Alle 6 vlakken zijn altijd verschillende rechthoeken', 'Er kan maximaal 1 vlak een vierkant zijn', 'Er kunnen precies 4 vlakken vierkant zijn en 2 vlakken rechthoekig'],
        'Bij een balk kunnen alle 6 vlakken rechthoeken zijn, of 2 tegenoverliggende vlakken vierkanten met 4 gelijke rechthoekige zijvlakken; als 4 vlakken vierkant zijn, wordt het een kubus (alle 6 vlakken vierkant).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Je buigt ijzerdraad tot een kubusframe met een ribbe van ' + s + ' centimeter. Hoeveel centimeter ijzerdraad heb je minimaal nodig?',
        (s * 12) + ' centimeter', [(s * 6) + ' centimeter', (s * 8) + ' centimeter', (s * 4) + ' centimeter'],
        'Een kubus heeft 12 even lange ribben; totale lengte = ' + s + ' × 12 = ' + (s * 12) + ' centimeter.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Je maakt van rietjes en boetseerklei een balkframe met een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Wat is de totale lengte van alle ribben in cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Een balk heeft 4 ribben voor lengte, breedte en hoogte: totale lengte = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Bekijk de 2-3-1-uitslag van de kubus in de afbeelding. Welk vlak ligt tegenover "' + ch[2] + '" als je de kubus vouwt?',
        ch[4], [ch[0], ch[1], ch[3]],
        'In de middelste horizontale rij "' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '" liggen de vlakken met één vakje ertussen, "' + ch[2] + '\' en \'' + ch[4] + '", tegenover elkaar.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['oost', 'zuid', 'west', 'Noord', 'Boven', 'Onder']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'De afbeelding toont een 2-2-2 trapvormige uitslag van een kubus. Welk vlak ligt tegenover "' + ch[0] + '" als je de kubus vouwt?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Bij een trapvormige uitslag liggen de uiteinden van een Z-vorm tegenover elkaar: "' + ch[0] + '" tegenover "' + ch[3] + '", "' + ch[1] + '" tegenover "' + ch[4] + '", "' + ch[2] + '" tegenover "' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Hoeveel verschillende uitslagen heeft een kubus in totaal (draaiingen en spiegelingen niet meegeteld)?',
        '11 soorten', ['6 manieren', '8 soorten', '12 soorten'],
        'Een kubus heeft in totaal 11 uitslagen: 1-4-1-vorm (6), 2-3-1-vorm (3), 2-2-2-vorm (1) en 3-3-vorm (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Een touw van ' + tot + ' cm ijzerdraad wordt precies tot een kubusframe gebogen. Hoe lang is de ribbe van deze kubus in cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Een kubus heeft 12 ribben, dus ribbe = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Welke uitspraak over het verband tussen een kubus en een balk is \'juist\'?',
        'Een kubus is een bijzondere balk', ['Een balk is een bijzondere kubus', 'Een kubus heeft meer ribben dan een balk', 'Een kubus heeft minder hoekpunten dan een balk'],
        'Een kubus voldoet aan alle eigenschappen van een balk (6 rechthoekige vlakken, tegenoverliggende vlakken gelijk) én lengte = breedte = hoogte; daarom is een kubus een bijzondere balk.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Je wilt van satéstokjes een balk bouwen met een lengte van ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm. Hoeveel stokjes heb je van elk van de drie lengtes nodig?',
        'Elk 4 stuks, samen 12 stuks', ['Elk 2 stuks, samen 6 stuks', 'Elk 3 stuks, samen 9 stuks', 'Elk 6 stuks, samen 18 stuks'],
        'Een balk heeft 3 groepen evenwijdige ribben (lengte, breedte, hoogte), elk met 4 ribben, in totaal 12 ribben.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'De afbeelding bestaat uit 6 gelijke vierkanten. Kan dit tot een volledige kubus worden gevouwen? Waarom?',
        'Nee, want er zit een 2×2-vierkant in dat bij het vouwen overlapt',
        ['Ja, want er zijn precies 6 vierkanten', 'Nee, want er ontbreekt een zijvlak', 'Ja, na het vouwen liggen 1 en 6 tegenover elkaar'],
        'Bij patronen met een \'2×2-vierkant\', een \'U-vorm\' of \'5 op een rij\' overlappen er bij het vouwen altijd zijvlakken en kan er geen kubus gevormd worden!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Herkennen van foutieve 2×2-uitslagen' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Bij een standaard dobbelsteen is de som van de ogen op twee tegenoverliggende vlakken altijd 7. Bekijk de bijbehorende uitslag. Welk getal moet op het vlak met \'?\' staan?',
        '6', ['1', '4', '2'],
        '\'?\' en \'1\' liggen op één rij met één vakje ertussen en liggen dus tegenover elkaar, dus \'?\' = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Redeneren met som van tegenoverliggende ogen is 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'De afbeelding toont de uitslag van een open kubusdoos (kruisvorm van 5 vakjes). Welk vlak is na het vouwen de \'bodem\' (zonder tegenoverliggend vlak)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' tegenover ' + ch[4] + '，' + ch[1] + ' tegenover ' + ch[3] + ', dus het middelste vlak \'' + ch[2] + '\' heeft geen tegenoverliggend vlak en is de bodem van de open doos!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'De enige bodem van een open kubus vinden' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Met rechthoekige stickers van ' + tot + ' cm ijzerdraad wordt precies gebruikt voor een balkframe. Gegeven is de lengte ' + L + ' cm lang en ' + W + ' cm. Wat is de hoogte in cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Eén set (lengte + breedte + hoogte) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; hoogte = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (meest gemaakte fout: vergeten eerst door 4 te delen!).',
        { mode: 'fill', trap: 'Hoogte terugrekenen uit totale ribbelengte van balk: vergeten door 4 te delen' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Een balkvormig cadeau met lengte ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm wordt kruisvormig ingepakt met lint (een kruis op de onder- en bovenkant). Voor de strik is nog ' + bow + ' cm nodig. Hoeveel cm lint is er in totaal nodig?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'De kruisbinding gaat over 2 lengtes, 2 breedtes en 4 hoogtes! Totale lengte = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Kruislint om cadeau gaat 4 keer langs de hoogte' });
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
      return H.mkQ(2, 'Bekijk de bijbehorende kubusuitslag. Welk vlak ligt na het vouwen tot een kubus tegenover \'' + ch[0] + '" als je de kubus vouwt?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Koppel eerst de tegenoverliggende vlakken in de rechte rij: ' + ch[2] + ' tegenover ' + ch[4] + '; boven- en ondervleugel: ' + ch[1] + ' tegenover ' + ch[5] + '; de overgebleven ' + ch[0] + ' ligt zeker tegenover ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Tegenoverliggende vlakken vinden met de Z-regel' });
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
      return H.mkQ(3, '(Redactiesom) Een balkvormig draadframe met lengte ' + pack[0] + ' cm lang en ' + pack[1] + ' cm en hoogte ' + pack[2] + ' cm wordt uit elkaar gehaald en met al het ijzerdraad wordt opnieuw een kubusframe gebogen. Wat is het volume van dit kubusframe in kubieke centimeter?',
        vol + ' kubieke centimeter', [(pack[0] * pack[1] * pack[2]) + ' kubieke centimeter', (tot) + ' kubieke centimeter', (s * s * 6) + ' kubieke centimeter'],
        'Totale draadlengte = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; ribbe van de kubus = ' + tot + ' ÷ 12 = ' + s + ' cm; volume van de kubus = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' kubieke centimeter.',
        { mode: 'word', trap: 'Behoud van ribbelengte (niet volume) om nieuw volume te berekenen' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Redactiesom) Voor de handvaardigheidsles wordt een gesloten balkvormige kartonnen doos gemaakt met lengte ' + L + ' cm lang en ' + W + ' cm en hoogte ' + Hh + ' cm (zonder plakranden). Hoeveel vierkante centimeter karton is er minimaal nodig om de uitslag uit te knippen?',
        surf + ' vierkante centimeter', [(L * W + W * Hh + L * Hh) + ' vierkante centimeter', (L * W * Hh) + ' vierkante centimeter', (surf - L * W) + ' vierkante centimeter'],
        'De 6 zijvlakken zijn paarsgewijs gelijk: oppervlakte = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' vierkante centimeter.',
        { mode: 'word', trap: 'Totale oppervlakte van balkuitslag: vergeten met 2 te vermenigvuldigen' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'driezijdig', 4: 'vierzijdig', 5: 'vijfzijdig', 6: 'zeszijdig', 7: 'zevenzijdig', 8: 'achtzijdig', 9: 'negenzijdig', 10: 'tienzijdig' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' prisma" — hoeveel hoekpunten heeft dit in totaal?',
        (2 * n) + ' appels', [(n + 1) + ' appels', (3 * n) + ' appels', (n + 2) + ' appels'],
        'Een n-zijdig prisma heeft n hoekpunten op het grond- en bovenvlak, samen 2n = 2 × ' + n + ' = ' + (2 * n) + ' hoekpunten.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' prisma" — hoeveel ribben heeft dit in totaal?',
        (3 * n) + ' zijden', [(2 * n) + ' zijden', (n + 2) + ' zijden', (3 * n + 1) + ' zijden'],
        'Een n-zijdig prisma heeft n ribben boven, n onder en n opstaande ribben, samen 3n = 3 × ' + n + ' = ' + (3 * n) + ' ribben.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' prisma" — hoeveel zijvlakken heeft dit in totaal?',
        (n + 2) + ' appels', [(n + 1) + ' appels', (2 * n) + ' appels', n + ' appels'],
        'Een n-zijdig prisma heeft 2 grondvlakken + n zijvlakken = ' + n + ' + 2 = ' + (n + 2) + ' zijvlakken.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' e piramide" — hoeveel hoekpunten heeft deze in totaal?',
        (n + 1) + ' appels', [(2 * n) + ' appels', n + ' appels', (n + 2) + ' appels'],
        'Een n-zijdige piramide heeft n hoekpunten op het grondvlak + 1 top = ' + n + ' + 1 = ' + (n + 1) + ' hoekpunten.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' e piramide" — hoeveel ribben heeft deze in totaal?',
        (2 * n) + ' zijden', [(3 * n) + ' zijden', (n + 1) + ' zijden', (2 * n + 1) + ' zijden'],
        'Een n-zijdige piramide heeft n grondribben + n opstaande ribben = 2 × ' + n + ' = ' + (2 * n) + ' ribben.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Een "' + PRISM_NAMES[n] + ' e piramide" — hoeveel zijvlakken heeft deze in totaal?',
        (n + 1) + ' appels', [(n + 2) + ' appels', (2 * n) + ' appels', n + ' appels'],
        'Een n-zijdige piramide heeft 1 grondvlak + n driehoekige zijvlakken = ' + n + ' + 1 = ' + (n + 1) + ' zijvlakken.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Welke vorm hebben de \'opstaande zijvlakken\' van alle rechte prisma\'s?',
        'Een rechthoek (of vierkant)', ['Driehoek', 'Trapezium', 'Cirkel'],
        'Alle opstaande zijvlakken van een recht prisma zijn rechthoeken (in bijzondere gevallen vierkanten), terwijl alle zijvlakken van een piramide driehoeken zijn.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Welke vorm hebben de \'opstaande zijvlakken\' van alle piramides?',
        'Driehoek', ['rechthoek', 'Parallellogram', 'Vijfhoek'],
        'De opstaande zijvlakken van een piramide komen allemaal samen in één top, dus elk zijvlak is altijd een driehoek.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Een prisma heeft in totaal ' + (n + 2) + ' zijvlakken. Wat voor prisma is dit?',
        PRISM_NAMES[n] + ' prisma', [PRISM_NAMES[Math.min(10, n + 1)] + ' prisma', PRISM_NAMES[n - 1] + ' prisma', PRISM_NAMES[n] + ' e piramide'],
        'Aantal zijvlakken van een prisma = n + 2, dus het aantal zijden van het grondvlak n = ' + (n + 2) + ' − 2 = ' + n + ', dus het is een ' + PRISM_NAMES[n] + ' prisma.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Een piramide heeft in totaal ' + (2 * n) + ' ribben. Wat voor piramide is dit?',
        PRISM_NAMES[n] + ' e piramide', [PRISM_NAMES[Math.min(10, n + 1)] + ' e piramide', PRISM_NAMES[Math.max(3, n - 1)] + ' e piramide', PRISM_NAMES[n] + ' prisma'],
        'Aantal ribben van een piramide = 2n, dus het aantal zijden van het grondvlak n = ' + (2 * n) + ' ÷ 2 = ' + n + ', dus het is een ' + PRISM_NAMES[n] + ' e piramide.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Een prisma heeft in totaal ' + (3 * n) + ' ribben. Welke veelhoek is het grondvlak van dit prisma?',
        n + ' -hoek', [(n + 2) + ' -hoek', (n - 1) + ' -hoek', (2 * n) + ' -hoek'],
        'Aantal ribben van een prisma = 3n, aantal zijden van het grondvlak = ' + (3 * n) + ' ÷ 3 = ' + n + ', oftewel ' + n + ' -hoek.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Een prisma heeft in totaal ' + (2 * n) + ' hoekpunten. Hoeveel zijvlakken heeft het in totaal?',
        (n + 2) + ' appels', [(n + 1) + ' appels', (2 * n) + ' appels', (3 * n) + ' appels'],
        'Hoekpunten = 2n → n = ' + n + '; aantal zijvlakken = n + 2 = ' + (n + 2) + ' appels.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Bij welk van de volgende ruimtefiguren zijn \'alle zijvlakken (inclusief het grondvlak)\' driehoeken?',
        'driehoekige piramide', ['driehoekig prisma', 'vierhoekige piramide', 'vierhoekig prisma'],
        'Bij een driezijdige piramide zijn het grondvlak en de 3 opstaande vlakken allemaal driehoeken (in totaal 4 driehoeken); bij een vierzijdige piramide is het grondvlak een vierhoek en bij een driezijdig prisma zijn de opstaande vlakken rechthoeken.',
        { mode: 'mc', trap: 'Vlakvormen van driezijdig prisma en driezijdige piramide verwarren' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Welk van de volgende getallen kan \'onmogelijk\' het totaal aantal ribben van een prisma zijn?',
        bad + ' zijden', ['12', '15 ribben', '18 ribben'],
        'Het totaal aantal ribben van elk n-zijdig prisma is 3n, dus altijd een veelvoud van 3, maar ' + bad + ' is niet deelbaar door 3!',
        { mode: 'mc', trap: 'Aantal ribben van een prisma is altijd een veelvoud van 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Een ruimtefiguur heeft ' + v + ' zijvlakken en ' + v + ' hoekpunten (aantal zijvlakken en hoekpunten zijn gelijk). Welke ruimtefiguur is dit?',
        PRISM_NAMES[v - 1] + ' e piramide', [PRISM_NAMES[v] + ' e piramide', PRISM_NAMES[v - 2] + ' prisma', PRISM_NAMES[v - 1] + ' prisma'],
        'Alleen bij een piramide zijn het aantal zijvlakken (n + 1) en hoekpunten (n + 1) gelijk! n = ' + v + ' − 1 = ' + (v - 1) + ', dus het is een ' + PRISM_NAMES[v - 1] + ' e piramide.',
        { mode: 'mc', trap: 'Bij een piramide is het aantal zijvlakken gelijk aan het aantal hoekpunten (trek 1 af voor grondvlakzijden)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'prisma' : 'e piramide');
      return H.mkQ(2, 'Voor handvaardigheid gebruiken we kleibolletjes als hoekpunten en stokjes als ribben om een "' + name + '"-frame te maken. Hoeveel kleibolletjes en stokjes zijn er in totaal nodig?',
        (balls + sticks) + ' stuks', [sticks + ' stuks', balls + ' stuks', (balls + sticks + n) + ' stuks'],
        name + ' Nodig: kleibolletjes (hoekpunten) ' + balls + ' stuks + stokjes (ribben) ' + sticks + ' stuks = ' + (balls + sticks) + ' stuks.',
        { mode: 'fill', trap: 'Vraag naar totaal aantal kleibolletjes en stokjes samen' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Een prisma heeft ' + n + ' ribben meer dan hoekpunten. Hoeveel zijvlakken heeft dit prisma in totaal?',
        (n + 2) + ' appels', [(n + 1) + ' appels', (2 * n) + ' appels', n + ' appels'],
        'Ribben - hoekpunten bij een prisma = 3n - 2n = n, dus n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), aantal zijvlakken = ' + n + ' + 2 = ' + (n + 2) + ' stuks!',
        { mode: 'fill', trap: 'Grondvlakzijden afleiden uit verschil tussen ribben en hoekpunten, dan zijvlakken berekenen' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Hoeveel rechte zijden heeft een ' + PRISM_NAMES[n] + ' prisma en een ' + PRISM_NAMES[n] + ' e piramide: hoeveel verschilt het \'totaal aantal ribben\'?',
        n + ' zijden', [(n + 1) + ' zijden', (2 * n) + ' zijden', (n - 1) + ' zijden'],
        PRISM_NAMES[n] + ' prisma heeft ' + (3 * n) + ' ribben, ' + PRISM_NAMES[n] + ' e piramide heeft ' + (2 * n) + ' ribben, verschil is ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' poten.',
        { mode: 'fill', trap: 'Formules voor ribben van prisma en piramide verwarren' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Redactiesom) De som van de hoekpunten, ribben en zijvlakken van een prisma is in totaal ' + tot + '. Wat voor prisma is dit? Hoeveel ribben heeft het in totaal?',
        PRISM_NAMES[n] + ' prisma, ' + (3 * n) + ' ribben',
        [PRISM_NAMES[n + 1] + ' prisma, ' + (3 * (n + 1)) + ' ribben', PRISM_NAMES[n - 1] + ' prisma, ' + (3 * (n - 1)) + ' ribben', PRISM_NAMES[n] + ' e piramide, ' + (2 * n) + ' ribben'],
        'Bij een prisma: hoekpunten + ribben + zijvlakken = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), aantal ribben = 3 × ' + n + ' = ' + (3 * n) + ' poten.',
        { mode: 'word', trap: 'Prisma terugrekenen met 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Redactiesom) Plaats het grondvlak van een ' + PRISM_NAMES[n] + ' e piramide precies op het bovenvlak van een even groot ' + PRISM_NAMES[n] + ' prisma om een torentje te maken. Hoeveel zichtbare zijvlakken en hoeveel ribben heeft dit torentje in totaal?',
        faces + ' zijvlakken, ' + edges + ' ribben',
        [(2 * n + 3) + ' zijvlakken, ' + (5 * n) + ' ribben', (2 * n + 1) + ' zijvlakken, ' + (5 * n) + ' ribben', (2 * n + 2) + ' zijvlakken, ' + edges + ' ribben'],
        'Na het samenvoegen zijn 2 vlakken verborgen: zijvlakken = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' stuks; de ' + n + ' samenvallende grondribben tellen maar één keer mee: ribben = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' poten.',
        { mode: 'word', trap: 'Bij samenvoegen van figuren verborgen vlakken en dubbele ribben aftrekken' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['noorden', 'noordoosten', 'oosten', 'zuidoosten', 'zuiden', 'zuidwesten', 'westen', 'noordwesten'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 90° met de klok mee, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'De 8 richtingen liggen steeds 45° uit elkaar; 90° met de klok mee draaien is 2 stappen: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 90° tegen de klok in, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '90° tegen de klok in draaien is 2 stappen terug: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 45° met de klok mee, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Elke 45° is 1 stap; vanaf ' + DIRS8[start] + ' is 1 stap met de klok mee ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 45° tegen de klok in, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '45° tegen de klok in draaien is 1 stap terug: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 135° met de klok mee, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 stappen; vanaf ' + DIRS8[start] + ' kom je na 3 stappen met de klok mee bij ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '\'. Na een draai van 135° tegen de klok in, welke richting is dat nu?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° is gelijk aan 3 stappen; vanaf ' + DIRS8[start] + ' kom je na 3 stappen tegen de klok in bij ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'De kompasnaald wijst eerst naar \'' + DIRS8[start] + '". Welke richting wijst dit aan na een draai van 180° (halve slag)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Een draai van 180° is 4 stapjes, precies naar het tegenovergestelde ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Welke richting is precies tegengesteld aan \'' + DIRS8[start] + '\' precies tegenovergesteld is?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Oost staat tegenover west en zuid tegenover noord, dus voor ' + DIRS8[start] + ' is de tegenovergestelde richting ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' kijkt naar "' + DIRS8[start] + '". Na 3 rechte hoeken (270°) met de klok mee te zijn gedraaid, welke richting is het nu?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '270° (6 stapjes) met de klok mee is gelijk aan 90° (2 stapjes) tegen de klok in, dus het resultaat is ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Begin bij \'' + DIRS8[start] + '" met de klok mee naar "' + DIRS8[end] + '", hoeveel graden is er in totaal gedraaid?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Vanaf ' + DIRS8[start] + ' met de klok mee tellen tot ' + DIRS8[end] + ' zijn in totaal ' + steps + ' vakjes: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' kijkt naar "' + DIRS8[start] + '" en hoort het commando "' + (right ? 'rechts' : 'links') + ' om" (draai 90°). Welke richting kijkt hij nu uit?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Rechtsom = 90° met de klok mee; linksom = 90° tegen de klok in, dus de richting wordt ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'De robot kijkt oorspronkelijk naar "' + DIRS8[start] + '". Welke richting kijkt hij nu uit nadat hij 225° met de klok mee is gedraaid?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 stapjes; vanaf ' + DIRS8[start] + ' 5 stapjes met de klok mee tellen brengt je bij ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Op de kaart ' + pl[0] + ' Tussen ' + pl[1] + ' in het \'' + DIRS8[d] + '\'. Dan, ' + pl[1] + ' Tussen ' + pl[0] + ' in welke richting?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Als het kijkpunt verandert van "' + pl[1] + '" naar "' + pl[0] + '", dan is de richting altijd precies tegenovergesteld: ' + DIRS8[d] + ' is ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Bij het verwisselen van het referentiepunt wordt de richting tegenovergesteld' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' draaide ' + deg + ' ° met de klok mee en kijkt nu naar "' + DIRS8[end] + '". Welke richting keek hij oorspronkelijk uit?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Om de oorspronkelijke richting te vinden, draai je de andere kant op: vanaf ' + DIRS8[end] + ' tegen de klok in ' + deg + '°(' + steps + ' stapjes), terug naar ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Terugrekenen van de oorspronkelijke richting: foutief dezelfde kant op gedraaid' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Je kijkt eerst naar \'' + DIRS8[start] + '", draait eerst ' + (s1 * 45) + ' ° met de klok mee en daarna ' + (s2 * 45) + ' ° tegen de klok in. Welke richting kijkt hij ten slotte uit?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Netto draaiing = met de klok mee: ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = met de klok mee: ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' stapjes), je komt uit bij ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Tegenovergestelde draaiingen foutief opgeteld in plaats van afgetrokken' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['rechts', 'zuiden', 'noorden', 'westen', 'oosten'],
        ['onder', 'westen', 'oosten', 'zuiden', 'noorden']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'rechts'
        ? 'Op een kaart met een bijzonder kompas wijst het "noorden" op het papier naar [rechts]. Welke windrichting stelt [onder] op het papier voor?'
        : 'Op een kaart met een bijzonder kompas wijst het "noorden" op het papier naar [onder]. Welke windrichting stelt [rechts] op het papier voor?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Redeneer met de klok mee via "N → O → Z → W": als het noorden rechts is, dan is het oosten onder, het zuiden links… Controleer dit zorgvuldig!',
        { mode: 'mc', trap: 'Richtingen bepalen op een kaart waarbij het noorden niet boven ligt' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'De windvaan wijst oorspronkelijk naar "' + DIRS8[start] + '", en draait ' + deg + ' ° tegen de klok in. Welke richting wijst hij nu aan?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'tegen de klok in ' + deg + '°(' + steps + ' stapjes) = met de klok mee ' + (360 - deg) + '°(' + (8 - steps) + ' stapjes), en wijst naar ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Grote draaiing tegen de klok in' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Om van "' + DIRS8[start] + '" naar "' + DIRS8[end] + '" te draaien, wat is de manier met het kleinste aantal graden?',
        'tegen de klok in ' + deg + '°', ['Met de klok mee ' + deg + '°', 'Met de klok mee ' + (360 - deg) + '°', 'tegen de klok in ' + (360 - deg) + '°'],
        'Vanaf ' + DIRS8[start] + ' Tegen de klok in is het maar ' + Math.abs(steps) + ' stapjes (' + deg + ' °), minder dan ' + (360 - deg) + ' ° met de klok mee!',
        { mode: 'mc', trap: 'Kies de kleinste hoek in plaats van de grote hoek met de klok mee' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Redactiesom) Daan vertrekt bij ' + pl[0] + ' en gaat eerst richting "' + DIRS8[d1] + '" naar ' + pl[1] + ', en daarna richting "' + DIRS8[d2] + '" naar ' + pl[2] + '. Als hij dezelfde weg terugloopt van ' + pl[2] + ' naar ' + pl[0] + ', welke richting moet hij dan eerst op om te gaan naar ' + pl[1] + ', en welke richting daarna om terug te komen bij ' + pl[0] + '?',
        'Eerst naar het ' + DIRS8[r2] + ', en dan naar het ' + DIRS8[r1],
        ['Eerst naar het ' + DIRS8[r1] + ', en dan naar het ' + DIRS8[r2], 'Eerst naar het ' + DIRS8[d2] + ', en dan naar het ' + DIRS8[d1], 'Eerst naar het ' + DIRS8[d1] + ', en dan naar het ' + DIRS8[d2]],
        'Bij het teruglopen langs dezelfde route moet je niet alleen elke richting omkeren, maar ook de volgorde omkeren: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), en daarna ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Terugroute: richtingen omkeren en volgorde omdraaien' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 stapjes naar het noorden, dan 2 stapjes naar het oosten', 'noordoosten', 'noordwesten', 'zuidoosten', 'zuidwesten'],
        ['3 stapjes naar het zuiden, dan 3 stapjes naar het westen', 'zuidwesten', 'zuidoosten', 'noordwesten', 'noordoosten'],
        ['2 stapjes naar het noorden, dan 2 stapjes naar het westen', 'noordwesten', 'noordoosten', 'zuidwesten', 'zuidoosten'],
        ['2 stapjes naar het zuiden, dan 2 stapjes naar het oosten', 'zuidoosten', 'zuidwesten', 'noordoosten', 'noordwesten']
      ]);
      return H.mkQ(3, '(Redactiesom) Op ruitjespapier ' + name + ' vertrekt vanaf punt O, gaat eerst ' + pack[0] + ' en bereikt eindpunt P. In welke richting ligt eindpunt P vanaf startpunt O? (Geef de richting kijkend van O naar P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Het aantal stapjes naar noord/zuid en oost/west is gelijk, dus ontstaat een diagonale richting van 45°: eindpunt P ligt ten opzichte van O in het ' + pack[1] + '。',
        { mode: 'mc', trap: 'Onderscheid maken tussen "de richting van P vanaf O" en "de richting van O vanaf P"' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['rechts', 'onder', 'oosten', 'zuiden', 'westen', 'noorden'],
      ['rechts', 'links', 'zuiden', 'oosten', 'westen', 'noorden'],
      ['onder', 'rechts', 'westen', 'oosten', 'zuiden', 'noorden'],
      ['links', 'boven', 'oosten', 'westen', 'zuiden', 'noorden']
    ]);
    return H.mkQ(2, 'Op een gedraaide kaart wijst de kompasroos voor het "noorden" op het papier naar [' + pack[0] + ']. Volgens de volgorde "N → O → Z → W" met de klok mee, welke windrichting is [' + pack[1] + '] op het papier?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Koppel het kompas met de klok mee (N → O → Z → W): als het noorden wijst naar ' + pack[0] + ' kijkt, dan is ' + pack[1] + ' moet zijn: ' + pack[2] + '!',
      { mode: 'mc', trap: 'Kompas met de klok mee koppelen bij een kaart zonder noorden boven' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['koor', 'basketbalteam', 'programmeerclub', 'tekenclub', 'atletiekteam', 'zwemteam'], 3);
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
    var svg = H.SVG5.compBar(cats, 'jongens', v1, 'meisjes', v2, 50, 10, 'Aantal leerlingen');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Volgens het dubbele staafdiagram voor "' + d.cats[idx] + '", hoeveel jongens doen er mee?',
        d.v1[idx] + ' kinderen', [d.v2[idx] + ' kinderen', (d.v1[idx] + d.v2[idx]) + ' kinderen', (d.v1[idx] + 5) + ' kinderen'],
        'Volgens de legenda staat de blauwe staaf voor de jongens; ' + d.cats[idx] + ' de hoogte van de blauwe staaf komt overeen met ' + d.v1[idx] + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Volgens het dubbele staafdiagram voor "' + d.cats[idx] + '", hoeveel meisjes doen er mee?',
        d.v2[idx] + ' kinderen', [d.v1[idx] + ' kinderen', (d.v1[idx] + d.v2[idx]) + ' kinderen', (d.v2[idx] + 5) + ' kinderen'],
        'Volgens de legenda staat de rode staaf voor de meisjes; ' + d.cats[idx] + ' de hoogte van de rode staaf komt overeen met ' + d.v2[idx] + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Volgens het dubbele staafdiagram voor "' + d.cats[idx] + '", hoeveel jongens en meisjes doen er in totaal mee?',
        sum + ' kinderen', [Math.abs(d.v1[idx] - d.v2[idx]) + ' kinderen', d.v1[idx] + ' kinderen', (sum + 10) + ' kinderen'],
        d.cats[idx] + ' Totaal = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Wat is volgens het dubbele staafdiagram voor "' + d.cats[idx] + '" het verschil tussen het aantal jongens en het aantal meisjes?',
        diff + ' kinderen', [(d.v1[idx] + d.v2[idx]) + ' kinderen', (diff + 5) + ' kinderen', Math.max(d.v1[idx], d.v2[idx]) + ' kinderen'],
        'Verschil = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Hoeveel [jongens] zitten er volgens het diagram in totaal bij de drie clubjes?',
        s1 + ' kinderen', [s2 + ' kinderen', (s1 + s2) + ' kinderen', (s1 + 10) + ' kinderen'],
        'Totaal aantal jongens in de drie groepen = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Hoeveel [meisjes] zitten er volgens het diagram in totaal bij de drie clubjes?',
        s2 + ' kinderen', [s1 + ' kinderen', (s1 + s2) + ' kinderen', (s2 + 10) + ' kinderen'],
        'Totaal aantal meisjes in de drie groepen = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' leerlingen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['maandag', 'dinsdag', 'woensdag'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Bekijk het dubbele staafdiagram: hoeveel uitgeleende boeken stelt elke "1 grote stap" op de verticale as voor?',
        step + ' boeken', [(step * 2) + ' boeken', (step / 2) + ' boeken', (step * 5) + ' boeken'],
        'Kijk naar de verticale as: het eerste streepje springt van 0 naar ' + step + ', dus elke grote stap staat voor ' + step + ' boeken.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Chinese boeken', v1, 'Engelse boeken', v2, step * 5, step, 'Aantal boeken') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Welk clubje heeft volgens het diagram de meeste [jongens]?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Alle drie evenveel'],
        'Vergelijk de drie blauwe staven: de hoogste is ' + cats[bestIdx] + ' (45 leerlingen).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'jongens', vals, 'meisjes', v2, 50, 10, 'Aantal leerlingen') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Welk clubje heeft volgens het diagram het hoogste [totale aantal leerlingen]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Alle drie evenveel'],
        c2[bestIdx] + ' Er zijn in totaal ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 leerlingen, het meeste van de drie groepen.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'jongens', a2, 'meisjes', b2, 50, 10, 'Aantal leerlingen') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Volgens het diagram: hoeveel jongens heeft ' + cats[0] + ' meer dan ' + cats[1] + '?',
        '20 leerlingen', ['15 leerlingen', '10 leerlingen', '70 leerlingen'],
        cats[0] + ' jongens (45) - ' + cats[1] + ' jongens (25) = 20 leerlingen.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'jongens', v1, 'meisjes', v2, 50, 10, 'Aantal leerlingen') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Hoeveel deelnemers (jongens en meisjes) zijn er volgens het diagram [in totaal] bij de drie clubjes?',
        tot + ' deelnemers', [s1 + ' deelnemers', (tot - s1) + ' deelnemers', (tot + 10) + ' deelnemers'],
        'Jongens in totaal: ' + s1 + ' + meisjes in totaal: ' + (tot - s1) + ' = ' + tot + ' deelnemers.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'Wat is in de statistiek het belangrijkste voordeel van een "dubbel staafdiagram" (met twee staven naast elkaar) ten opzichte van een enkelvoudig staafdiagram?',
        'Je kunt de verschillen tussen twee bijbehorende groepen gegevens binnen dezelfde categorie naast elkaar vergelijken',
        ['Het toont het doorlopende verloop van de temperatuur op een dag', 'Het toont precies de middelpuntshoek van elk deel van het totaal', 'Je hoeft geen schaalverdeling op de verticale as te tekenen'],
        'Een dubbel staafdiagram is geschikt om twee groepen gegevens naast elkaar te vergelijken (zoals jongens en meisjes, of semester 1 en 2); voor doorlopende verandering gebruik je een lijndiagram, en voor verhoudingen een cirkeldiagram.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Bij welk clubje is het [verschil tussen het aantal jongens en meisjes het grootst] volgens het diagram?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Het verschil is bij alle drie de groepen gelijk'],
        c2[bestIdx] + ' 45 jongens en 20 meisjes, dat is een verschil van 25 leerlingen, het grootste verschil van de drie groepen (kijk niet alleen naar de hoogste staaf!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'jongens', a2, 'meisjes', b2, 50, 10, 'Aantal leerlingen'), trap: 'Bij het grootste verschil wordt vaak ten onrechte de groep met het hoogste totaal gekozen' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Bij welk clubje liggen de aantallen jongens en meisjes [het dichtst bij elkaar] volgens het diagram?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Geen verschil'],
        c2[bestIdx] + ' Het verschil tussen jongens en meisjes is maar 35 - 30 = 5 leerlingen; de twee staven liggen het dichtst bij elkaar.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'jongens', a2, 'meisjes', b2, 50, 10, 'Aantal leerlingen'), trap: 'Het dichtst bij elkaar betekent het kleinste hoogteverschil' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Klas 4A', 'Klas 4B', 'Klas 4C'], ['Klas 5A', 'Klas 5B', 'Klas 5C'], ['Groep A', 'Groep B', 'Groep C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Hoeveel meer is het [totale aantal jongens] dan het [totale aantal meisjes] in de drie groepen volgens het diagram?',
        diff + ' kinderen', [(diff - 5) + ' kinderen', (diff + 10) + ' kinderen', (s1 + s2) + ' kinderen'],
        'Jongens in totaal: ' + v1.join('+') + ' = ' + s1 + ' leerlingen; meisjes totaal ' + v2.join('+') + ' = ' + s2 + ' leerlingen; verschil: ' + s1 + ' − ' + s2 + ' = ' + diff + ' leerlingen.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'jongens', v1, 'meisjes', v2, 50, 10, 'Aantal leerlingen'), trap: 'Bij totaalvergelijking slechts één groep afgetrokken' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['appel', 'sinaasappel', 'peer'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['appel', 'Mango', 'Watermeloen'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['druiven', 'sinaasappel', 'Aardbei'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'In het samengestelde staafdiagram staat de verkoop in een fruitwinkel \'s ochtends en \'s middags. Hoe groot is de dagverkoop van \'' + set[0][idx] + '\' ten opzichte van de totale dagverkoop van de drie fruitsoorten als breuk? (Vereenvoudig tot de eenvoudigste vorm)',
        set[4], set[5],
        'Hele dag ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' stuks; totaal = ' + tot + ' stuks; aandeel: ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Ochtend', set[1], 'Middag', set[2], 40, 10, 'Aantal'), trap: 'Vergeten ochtend en middag eerst op te tellen en daarna te vereenvoudigen' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Januari', 'Februari', 'Maart'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'De afbeelding toont de verkoop van schriften ( ' + p1 + ' euro per stuk) en mappen ( ' + p2 + ' euro per stuk) in een kantoorboekhandel van januari t/m maart. ' + cats[mIdx] + ': hoeveel euro brachten beide artikelen samen op?',
        rev + ' euro', [((v1[mIdx] + v2[mIdx]) * p1) + ' euro', ((v1[mIdx] + v2[mIdx]) * p2) + ' euro', (rev + 50) + ' euro'],
        cats[mIdx] + ' Schriften: ' + v1[mIdx] + ' stuks × ' + p1 + ' euro = ' + (v1[mIdx] * p1) + ' euro; mappen: ' + v2[mIdx] + ' stuks × ' + p2 + ' euro = ' + (v2[mIdx] * p2) + ' euro; totaal ' + rev + ' euro (let op: de stuksprijzen zijn verschillend!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Schriften', v1, 'map', v2, 40, 10, 'Aantal'), trap: 'Stuksprijzen zijn verschillend; je mag de aantallen niet eerst optellen en dan vermenigvuldigen' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Wiskundeclub', 'Wetenschapsclub', 'Kunstclub', 'Muziekclub', 'Toneelclub'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Bij hoeveel clubs in de grafiek zijn er meer meisjes dan jongens? Hoeveel meisjes zitten er in totaal bij deze clubs?',
        '2 clubs, totaal ' + sumF + ' kinderen', ['1 club, totaal ' + c + ' kinderen', '2 clubs, totaal ' + (a + b + c) + ' kinderen', '3 clubs, totaal ' + (a + b + c) + ' kinderen'],
        'Meer meisjes dan jongens bij ' + cats[1] + '(' + b + '＞' + v1[1] + ') en ' + cats[2] + '(' + c + '＞' + v1[2] + '), 2 clubs in totaal; totaal aantal meisjes: ' + b + ' + ' + c + ' = ' + sumF + ' leerlingen.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'jongens', v1, 'meisjes', v2, 50, 10, 'Aantal leerlingen'), trap: 'Tel na het filteren alleen de clubs op die aan de voorwaarde voldoen' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['Kwartaal 1', 'Kwartaal 2', 'Kwartaal 3'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Rekenvraagstuk) De grafiek toont de fietsverkoop van filiaal A en filiaal B in de eerste drie kwartalen. Hoeveel fietsen verkocht filiaal B gemiddeld per kwartaal meer dan filiaal A?',
        dAvg + ' taxi\'s', [(dAvg * 3) + ' taxi\'s', (dAvg * 2) + ' taxi\'s', (baseA + dAvg) + ' taxi\'s'],
        'Totale verkoop filiaal A = ' + v1.join('+') + ' = ' + s1 + ' fietsen, gemiddeld ' + baseA + ' fietsen; totale verkoop filiaal B = ' + v2.join('+') + ' = ' + s2 + ' fietsen, gemiddeld ' + (baseA + dAvg) + ' fietsen; verschil = ' + dAvg + ' bussen.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Filiaal A', v1, 'Filiaal B', v2, 50, 10, 'Verkoop (fietsen)'), trap: 'Vergeten te delen door 3 kwartalen en per ongeluk het totale verschil geantwoord: ' + (dAvg * 3) + ' taxi\'s' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Rekenvraagstuk) De grafiek toont het aantal jongens en meisjes uit de bovenbouw (drie leerjaren) dat meedoet aan de sportdag. De school verwacht dat er inclusief groep 5 in totaal ' + target + ' jongens meedoen. Hoeveel jongens uit groep 5 doen er mee? (Let op: tel het aantal meisjes niet mee!)',
        need + ' leerlingen', [Math.abs(target - s2) + ' leerlingen', (need + 10) + ' leerlingen', (need + 5) + ' leerlingen'],
        'Jongens bovenbouw totaal = ' + v1.join(' + ') + ' = ' + s1 + ' leerlingen; jongens groep 5 = ' + target + ' − ' + s1 + ' = ' + need + ' leerlingen.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'jongens', v1, 'meisjes', v2, 50, 10, 'Aantal leerlingen'), trap: 'Grafiek bevat afleidende gegevens over meisjes' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Schrijf \"600 741 000\" voluit in woorden: ______","zeshonderd miljoen zevenhonderdeenenveertigduizend",[],"Groepeer de cijfers per drie vanaf rechts: 600 | 741 | 000 -> zeshonderd miljoen zevenhonderdeenenveertigduizend (eindnullen worden niet uitgesproken). | Beoordelingsrichtlijn: 0 punten als een positiewoord wordt weggelaten of eindnullen ten onrechte worden toegevoegd.","fill","Getallen met meerdere cijfers en meerdere nullen tussen miljoenen en duizendtallen lezen",null],[1,"Schrijf \"vierhonderd miljoen achtentwintigduizend driehonderd\" in Arabische cijfers: ______","400 028 300 (of 400028300)",[],"Miljoenenblok: 400, duizendtallenblok: 028, eenhedenblok: 300, samengevoegd als 400 028 300. | Beoordelingsrichtlijn: 0 punten als een nul als plaatsaanduiding wordt weggelaten.","fill","Telwoorden omzetten naar Arabische cijfers met nullen als plaatsaanduiding",null],[1,"Schrijf \"twintig miljoen zevenenzestigduizend vier\" in Arabische cijfers: ______","20 067 004 (of 20067004)",[],"Miljoenenblok: 20, duizendtallenblok: 067, eenhedenblok: 004, geschreven als 20 067 004. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste getal.","fill","Tussenliggende nullen in zowel het duizendtallen- als het eenhedenblok",null],[1,"Welk van de volgende getallen heeft een 4 op de plaats van de tienmiljoentallen en een 3 op de plaats van de tienduizendtallen?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 is een getal van 8 cijfers met 4 op de tienmiljoentallen, 5 op de miljoentallen, 0 op de honderdduizendtallen en 3 op de tienduizendtallen; 4 930 000 en 4 238 000 hebben slechts 7 cijfers (de hoogste positie is miljoentallen). | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 45 039 000.","mc","Dubbele positiewaardecontrole op tienmiljoentallen en tienduizendtallen",null],[1,"(a) Rond 84 783 324 af op het dichtstbijzijnde miljoen: ______; (b) Rond 217 763 af op het dichtstbijzijnde tienduizendtal: ______.","(a) 85 000 000; (b) 220 000",[],"(a) Het cijfer van de honderdduizendtallen is 7 >= 5, dus rond naar boven af op 85 000 000; (b) Het cijfer van de duizendtallen is 7 >= 5, dus rond naar boven af op 220 000. | Beoordelingsrichtlijn: 1 punt per invulvak; laat de eindnullen niet weg.","fill","Grote getallen afronden op het dichtstbijzijnde tienduizendtal en miljoen",null],[1,"Vul de ontbrekende getallen volgens het patroon in (alles moet juist zijn voor punten): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Tel telkens 1000 verder, waarbij je het tienduizendtal overschrijdt van 389 000 naar 390 000 en 391 000. | Beoordelingsrichtlijn: Alle antwoorden moeten juist zijn voor punten.","fill","Doortellen met sprongen van 1000 over de grens van een tienduizendtal",null],[1,"Schrijf het \"kleinste oneven getal van 7 cijfers\" voluit in woorden: ______","één miljoen één",[],"Het kleinste getal van 7 cijfers is 1 000 000 (even); er 1 bij optellen geeft het kleinste oneven getal van 7 cijfers, 1 000 001, uitgesproken als \"één miljoen één\". | Beoordelingsrichtlijn: 0 punten voor het antwoord \"één miljoen\" (even).","fill","Het kleinste oneven getal van 7 cijfers voluit in woorden schrijven",null],[2,"Kies 7 kaartjes uit de volgende 8 cijferkaartjes \"5, 8, 4, 7, 1, 3, 2, 9\" om het grootste oneven getal van 7 cijfers te vormen: ______","9 875 431",[],"Om het getal van 7 cijfers zo groot mogelijk te maken, plaats je de grootste cijfers 9, 8, 7, 5, 4, 3 op de eerste zes plaatsen (en laat je het even cijfer 2 weg) en zet je het kleinste oneven cijfer 1 op de plaats van de eenheden, wat 9 875 431 geeft (wat groter is dan 9 875 423 wanneer je 1 weglaat!). | Beoordelingsrichtlijn: Veelgemaakte fout: uit gewoonte het kleinste cijfer 1 weglaten en 9 875 423 krijgen (over het hoofd zien dat door 2 weg te laten de 3 op de tientallen komt), 0 punten.","fill","7 uit 8 cijferkaartjes kiezen om het grootste oneven getal van 7 cijfers te vormen",null],[2,"Wat is het kleinste getal dat bij \"9 999 997\" moet worden opgeteld om een oneven getal van 8 cijfers te krijgen? ______","4",[],"Het kleinste getal van 8 cijfers is 10 000 000 (even), dus het kleinste oneven getal van 8 cijfers is 10 000 001; 10 000 001 - 9 999 997 = 4. | Beoordelingsrichtlijn: Makkelijk om \"oneven\" te missen en 3 te antwoorden (wat het even getal 10 000 000 geeft), 0 punten!","fill","Dubbele valkuil: doortellen naar een \"oneven\" getal van 8 cijfers",null],[2,"Kijk goed naar het telraam met 6 kolommen (dat 235 904 weergeeft). In dit getal is de waarde die wordt voorgesteld door het cijfer van de tienduizendtallen ______ keer zo groot als de waarde die wordt voorgesteld door het cijfer van de duizendtallen.","6",[],"De \"3\" op de plaats van de tienduizendtallen staat voor 30 000, en de \"5\" op de plaats van de duizendtallen staat voor 5000; 30 000 ÷ 5000 = 6 keer! | Beoordelingsrichtlijn: Veel leerlingen leren uit het hoofd dat \"aangrenzende posities 10 keer verschillen\" en antwoorden ten onrechte 10, 0 punten!","fill","Verhouding tussen de waarde van het tienduizendtalcijfer en het duizendtalcijfer (30000 ÷ 5000 = 6, niet 10!)",{"kind":"abacus_6col","columns":["HD","TD","D","H","T","E"],"beads":[2,3,5,9,0,4]}],[2,"De uitgaven van bedrijf A bedroegen vorig jaar $635 694. Afgerond op het dichtstbijzijnde \"duizendtal\" hadden bedrijf A en bedrijf B precies dezelfde uitgaven. Welk van de volgende bedragen zou de werkelijke uitgave van bedrijf B kunnen zijn?","$636 423",["$635 204","$636 647","$634 780"],"Als je $635 694 van bedrijf A afrondt op het dichtstbijzijnde duizendtal, krijg je $636 000. Elke optie controleren: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van $636 423.","mc","Werkelijke waarde afleiden uit een gelijke afgeronde waarde op het dichtstbijzijnde duizendtal",null],[3,"Rangschik de volgende vier getallen van groot naar klein (schrijf de letters op; alles moet juist zijn voor punten):\nA. tweehonderdveertig miljoen negen   B. het kleinste oneven getal van 9 cijfers   C. 231 500 000   D. achtennegentig miljoen","A > C > B > D",[],"Zet om naar Arabische cijfers om te vergelijken: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; daarom geldt A > C > B > D. | Beoordelingsrichtlijn: Alles moet juist zijn; leerlingen zetten achtennegentig miljoen (8 cijfers) vaak ten onrechte vóór het kleinste oneven getal van 9 cijfers.","fill","Gemengde rangschikking van telwoorden, Arabische cijfers en omschrijvingen (alles-of-niets)",null],[2,"Gegeven dat een positief geheel getal K precies 3 delers heeft, namelijk 1, 5 en K, dan is K = ______.","25",[],"Als een getal behalve 1 en zichzelf maar één deler (5) heeft, betekent dit dat K = 5 × 5 = 25 (de 3 delers zijn 1, 5 en 25). | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Herhaling delers: een getal met precies 3 delers moet het kwadraat van een priemgetal zijn",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Geef je antwoord in de eenvoudigste vorm)","9 19/36",[],"Zoek de gelijknamige noemer 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Beoordelingsrichtlijn: Het antwoord moet vereenvoudigd worden tot een gemengd getal in de eenvoudigste vorm.","fill","Gemengde getallen met ongelijknamige noemers optellen en vereenvoudigen",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Voeg eerst de twee af te trekken getallen samen: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Twee ongelijknamige breuken achtereenvolgens aftrekken van een geheel getal",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Zet om naar noemer 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Gemengde optelling en aftrekking van ongelijknamige gemengde getallen met lenen",null],[1,"Van 3 9/11, 2 1/2 en 2 3/8 is de kleinste breuk ______.","2 3/8",[],"Vergelijk eerst de gehele delen: 3 9/11 is het grootst; vergelijk daarna 1/2 (= 4/8) en 3/8: 3/8 is kleiner, dus 2 3/8 is het kleinst. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","De grootte van drie gemengde getallen vergelijken",null],[1,"Oudere broer doet mee aan een marathon van 42 km. Hij rent 15 5/6 km naar de eerste drinkpost en rent daarna nog 7 3/4 km naar de tweede drinkpost. Hoeveel km van de wedstrijd is er nog over?","18 5/12 km",[],"Resterende afstand: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nAntwoord: Er is nog 18 5/12 km van de wedstrijd over. | Beoordelingsrichtlijn: Volledige bewerking, tussenstappen, vereenvoudigd antwoord en antwoordzin vereist.","word","Redactiesom om de resterende afstand in km te vinden door af te trekken",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Geef je antwoord in de eenvoudigste vorm)","8 5/9",[],"Zet om naar onechte breuken: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Beoordelingsrichtlijn: Veelgemaakte fout: de gehele delen en de breukdelen apart vermenigvuldigen (6×1 + 2/9×3/8 opschrijven), 0 punten!","fill","Gemengde getallen vermenigvuldigen door om te zetten naar onechte breuken en kruislings te vereenvoudigen",null],[1,"5/12 × (3 - 1 1/5) = ? (Geef je antwoord in de eenvoudigste vorm)","3/4",[],"Binnen de haakjes: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Beoordelingsrichtlijn: Puntenaftrek als het antwoord niet tot de eenvoudigste vorm is vereenvoudigd (9/12 opschrijven).","fill","Haakjes uitrekenen vóór het vermenigvuldigen van breuken",null],[2,"Een roman bestaat uit Deel 1 en Deel 2. Deel 1 heeft 240 bladzijden en Deel 2 heeft 1 1/15 keer zoveel bladzijden als Deel 1. Hoeveel bladzijden hebben de twee delen \"samen\"?","496 bladzijden",[],"Totaal aantal bladzijden: 240 + 240 × 1 1/15 = 240 + 256 = 496 (bladzijden) (of 240 × (1 + 1 1/15) = 496 bladzijden)\nAntwoord: De twee delen hebben samen 496 bladzijden. | Beoordelingsrichtlijn: Alleen Deel 2 uitrekenen (256 bladzijden) en vergeten Deel 1 (240 bladzijden) erbij op te tellen geeft een foute bewerking en 0 punten.","word","Deel 2 is 1 1/15 keer Deel 1; het totaal aantal bladzijden van beide delen berekenen",null],[2,"Elk pakje citroenthee bevat 250 mL. Een fles citroenthee heeft \"9/10 meer\" inhoud dan een pakje (d.w.z. 9/10 van de inhoud van een pakje extra). Een fles citroenthee bevat ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (of 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Beoordelingsrichtlijn: Reken niet foutief 250 + 9/10 = 250 9/10 mL (vergeten te vermenigvuldigen met het basisaantal 250 mL).","fill","\"9/10 meer\" is een breukverhouding, geen werkelijke hoeveelheid in mL",null],[3,"Voor het maken van één strikje is 1 1/6 m lint nodig. Mama heeft 12 1/2 m lint en wil 10 strikjes maken.\n(a) Heeft ze genoeg lint? (Ja / Nee): ______;\n(b) Waarom? (Leg uit met een berekening): ______.","(a) Ja; (b) Voor 10 strikjes is maar 1 1/6 × 10 = 11 2/3 m nodig, wat minder is dan 12 1/2 m (er blijft 5/6 m over)",[],"Benodigd lint = (7/6) × 10 = 70/6 = 11 2/3 m; aangezien 11 2/3 < 12 1/2, heeft ze genoeg lint. | Beoordelingsrichtlijn: Conclusie en wiskundige onderbouwing moeten volledig overeenkomen voor alle punten.","fill","Open verklaringsvraag: \"Is het genoeg? Waarom?\"",null],[1,"Een puppy eet elke dag 1/6 kg hondenvoer. Hoeveel kg hondenvoer eet hij in één week? (Geef je antwoord als gemengd getal)","1 1/6 kg",[],"Er zitten 7 dagen in een week.\nTotaal gegeten hondenvoer: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nAntwoord: Hij eet in één week 1 1/6 kg hondenvoer. | Beoordelingsrichtlijn: Moet worden geschreven als het gemengde getal 1 1/6 (niet laten staan als de onechte breuk 7/6).","word","Breukvermenigvuldiging gecombineerd met 1 week (7 dagen)",null],[1,"Een zak rode rijst weegt 2 kg, en een zak witte rijst weegt 4 1/2 keer zoveel als de zak rode rijst. Het gezin van meneer Chan at vorige week 1/6 van een zak witte rijst op, wat betekent dat ze ______ kg witte rijst hebben gegeten.","1 1/2 (of 1.5)",[],"Eén zak witte rijst weegt 2 × 4 1/2 = 9 kg; gegeten hoeveelheid = 9 × 1/6 = 9/6 = 1 1/2 kg. | Beoordelingsrichtlijn: Puntenaftrek als niet vereenvoudigd.","fill","Tweestaps breukvermenigvuldiging (gewicht witte rijst berekenen, daarna vermenigvuldigen met het opgegeten deel)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Geef je antwoord in de eenvoudigste vorm)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Beoordelingsrichtlijn: Puntenaftrek als het niet is vereenvoudigd tot de eenvoudigste vorm (9/60 opschrijven).","fill","Een breuk delen door een geheel getal met het omgekeerde en vereenvoudigen",null],[1,"24 ÷ 3 3/13 = ? (Geef je antwoord in de eenvoudigste vorm)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Beoordelingsrichtlijn: Het antwoord moet een gemengd getal in de eenvoudigste vorm zijn.","fill","Een geheel getal delen door een gemengd getal via het omgekeerde van de onechte breuk",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Geef je antwoord in de eenvoudigste vorm)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste vereenvoudigde antwoord.","fill","Gemengde vermenigvuldiging en deling van breuken (alleen de deler omkeren)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Geef je antwoord in de eenvoudigste vorm)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Beoordelingsrichtlijn: Leerlingen vergeten vaak om ook van de tweede deler het omgekeerde te nemen.","fill","Achtereenvolgende deling van breuken door te vermenigvuldigen met het omgekeerde van alle delers",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Geef je antwoord in de eenvoudigste vorm)","3 1/6",[],"Linkerdeel: (25/12) × (4/5) = 5/3 = 1 2/3; rechterdeel: (11/3) × (9/22) = 3/2 = 1 1/2; som = 1 4/6 + 1 3/6 = 3 1/6. | Beoordelingsrichtlijn: Het antwoord moet een gemengd getal in de eenvoudigste vorm zijn.","fill","Rekenvolgorde: vermenigvuldigen en delen gaan vóór optellen bij breuken",null],[1,"Welke van de volgende berekeningen is het meest geschikt om de waarde van \"5 7/10 ÷ 2 3/4\" te schatten?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 ligt dicht bij 6 (7/10 > 1/2); 2 3/4 ligt dicht bij 3 (3/4 > 1/2); daarom is 6 ÷ 3 de meest geschikte schatting. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 6 ÷ 3.","mc","Deling van gemengde getallen schatten door af te ronden op het dichtstbijzijnde gehele getal",null],[1,"Hoeveel keer \"5/7\" bij elkaar opgeteld geeft een som van 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 12.","mc","Herhaald optellen omzetten naar delen: hoeveel keer 5/7 is samen 8 4/7",null],[1,"Een doos aardbeien weegt 10 1/2 kg. Een winkelier verdeelt 1/2 van de doos gelijkelijk in 3 porties. Hoeveel kg weegt elke portie? (Geef je antwoord in de eenvoudigste vorm)","1 3/4 kg",[],"Gewicht van elke portie: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nAntwoord: Elke portie weegt 1 3/4 kg. | Beoordelingsrichtlijn: Volledige berekening, stappen, eenvoudigste vorm en antwoordzin vereist.","word","Eerlijke-verdeling-redactiesom met deling van breuken",null],[2,"Als 6/11 ÷ □ = 1/33, dan is □ = ______.","18",[],"Deler = Deeltal ÷ Quotiënt = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Beoordelingsrichtlijn: Veelgemaakte fout: (6/11) × (1/33) uitrekenen, 0 punten.","fill","De onbekende deler vinden in een breukdeling",null],[2,"Een kruidenierswinkel heeft 3 dozen rijstnoedels van gelijk gewicht, die samen 14 2/5 kg wegen. Als elk pakje rijstnoedels 2/5 kg weegt, hoeveel pakjes zitten er dan in \"één doos\"?","12 pakjes",[],"Pakjes in één doos: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (pakjes)\nAntwoord: Er zitten 12 pakjes in één doos. | Beoordelingsrichtlijn: Veelgemaakte fout: vergeten door 3 te delen en 36 pakjes voor alle 3 de dozen vinden (foute bewerking, 0 punten!).","word","Tweestapsdeling: totaalgewicht van 3 dozen naar aantal pakjes in \"1 doos\"",null],[2,"Een ober giet 3 4/5 L sojasaus in flesjes met elk een inhoud van 3/8 L. Hoeveel flesjes kunnen er \"hoogstens\" helemaal gevuld worden?","10 flesjes",["9 flesjes","11 flesjes","12 flesjes"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (flesjes); de rest is niet genoeg om nog een flesje te vullen, dus kunnen er hoogstens 10 flesjes gevuld worden. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 10 flesjes.","mc","Breukdeling naar beneden afronden (hoeveel flesjes kunnen hoogstens gevuld worden)",null],[2,"De inhoud van een aquarium is 30 L, en elke emmer bevat hoogstens 8 1/2 L water. Om het lege aquarium met de emmer te vullen, hoeveel emmers water zijn er \"minstens\" nodig?","4 emmers",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (emmers)\n3 emmers zijn niet genoeg om het aquarium te vullen, dus zijn er minstens 4 emmers nodig.\nAntwoord: Er zijn minstens 4 emmers water nodig. | Beoordelingsrichtlijn: 3 9/17 emmers of 3 emmers opschrijven kost het antwoordpunt.","word","Breukdeling naar boven afronden (hoeveel emmers zijn minstens nodig)",null],[3,"Mama giet 2 1/2 L sojamelk in flessen met elk een inhoud van 4/5 L:\n(a) Er kunnen hoogstens ______ flessen gevuld worden;\n(b) Na het vullen van de flessen blijft er ______ L sojamelk over;\n(c) Als mama \"nog één fles\" wil vullen, moet ze minstens ______ L sojamelk toevoegen.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 flessen, dus er kunnen hoogstens 3 flessen gevuld worden;\n(b) Overgebleven sojamelk = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Let op: NIET 1/8 L! 1/8 betekent \"1/8 van een fles\");\n(c) Nog benodigde hoeveelheid = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Beoordelingsrichtlijn: Bij (b) is de meest voorkomende fout 1/8 L opschrijven (een deel van een fles verwarren met liters), 0 punten!","fill","Moeilijke toepassingsvraag: werkelijke rest in liters en benodigde hoeveelheid voor nog één fles",null],[3,"Ming Hin besteedde 1 3/4 uur aan het maken van huiswerk. Als hij om `4:00 p.m.` begon, was hij klaar om ______. (Geef je antwoord in de \"24-uursnotatie\")","17:45",[],"1 3/4 uur = 1 uur en 45 minuten; 4:00 p.m. = 16:00; 16:00 + 1 uur en 45 minuten = 17:45. | Beoordelingsrichtlijn: 5:45 p.m. opschrijven (geen 24-uursnotatie) geeft 0 punten; 3/4 uur behandelen als 34 min of 75 min geeft 0 punten.","fill","Gebroken uren omzetten naar minuten plus 12-uurs- naar 24-uursnotatie",null],[1,"Druk elk quotiënt uit als een breuk in de eenvoudigste vorm: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (als gemengd getal in de eenvoudigste vorm).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Beoordelingsrichtlijn: Puntenaftrek als niet tot de eenvoudigste vorm is vereenvoudigd.","fill","Deling van twee gehele getallen uitdrukken als een breuk in de eenvoudigste vorm",null],[1,"Klas 5A heeft 14 jongens en 16 meisjes.\n(a) Het aantal meisjes is ______ keer het aantal jongens (gemengd getal in de eenvoudigste vorm);\n(b) De jongens vormen ______ van de hele klas (breuk in de eenvoudigste vorm).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 keer; (b) Hele klas = 14 + 16 = 30 leerlingen, dus de jongens vormen 14/30 = 7/15. | Beoordelingsrichtlijn: 1 punt per invulvak; puntenaftrek als niet vereenvoudigd.","fill","Breukdeel van de hele klas vinden (eerst het totaal aantal leerlingen optellen en vereenvoudigen)",null],[2,"Mama verdeelt 2 5/8 kg gummisnoepjes gelijkelijk in 7 porties. Jongere broer neemt één portie en eet \"een halve portie\" op. Jongere broer eet ______ kg gummisnoepjes. (In de eenvoudigste vorm)","3/16",[],"Elke portie weegt: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; een halve portie = (3/8) × (1/2) = 3/16 kg. | Beoordelingsrichtlijn: Vergeten \"een halve portie\" te nemen (3/8 opschrijven) geeft 0 punten.","fill","Tweestaps breukdeling: verdelen in 7 porties en dan \"een halve portie\" nemen",null],[2,"De benzinetank van papa's auto bevat 33 1/2 L benzine. Elke dag heen en terug rijden naar kantoor verbruikt 3 3/10 L benzine. Hoeveel keer kan papa met de benzine in de tank hoogstens naar kantoor heen en terug rijden? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (ritten); de resterende benzine is niet genoeg voor nog een rit heen en terug, dus hoogstens 10 keer. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Naar beneden afronden bij breukdeling voor het maximale aantal ritten heen en terug",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; de twee getallen hebben samen 2 + 1 = 3 decimalen, wat 3.392 geeft. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Plaatsing van het decimaalteken bij het vermenigvuldigen van een getal met 2 decimalen en een getal met 1 decimaal",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; de twee getallen hebben samen 2 + 2 = 4 decimalen, wat eerst 0.0010 geeft, waarna de eindnul wordt weggelaten om 0.001 te krijgen. | Beoordelingsrichtlijn: Erg makkelijk om per ongeluk 0.01 of 0.0001 op te schrijven (0 punten).","fill","Decimale vermenigvuldiging met voorloopnullen en het weglaten van de eindnul",null],[1,"24.8 × 25 = ?","620",[],"Splits 24.8 in 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Beoordelingsrichtlijn: Laat de .0 achteraan weg en schrijf het gehele getal 620.","fill","Slim rekenen: een decimaal getal met 25 vermenigvuldigen door factor 4 af te splitsen om 100 te maken",null],[1,"8.3 × 0.14 = ? (Rond je antwoord af op het dichtstbijzijnde tiende)","1.2",[],"8.3 × 0.14 = 1.162; bij afronden op het dichtstbijzijnde tiende is het cijfer van de honderdsten 6 >= 5, dus rond naar boven af op 1.2. | Beoordelingsrichtlijn: Puntenaftrek als niet is afgerond (1.162 opschrijven).","fill","Het product van decimale getallen afronden op het dichtstbijzijnde tiende",null],[1,"Welke van de volgende berekeningen is het meest geschikt om de waarde van \"21.49 × 9.9\" te schatten?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 heeft een 4 op de plaats van de tienden, dus rondt naar beneden af op ongeveer 21; 9.9 heeft een 9 op de plaats van de tienden, dus rondt naar boven af op ongeveer 10; dus is 21 × 10 het meest geschikt. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 21 × 10.","mc","Vermenigvuldiging van decimale getallen schatten",null],[1,"Het knutsellokaal had oorspronkelijk 5 rollen lint van elk 4.83 m lang. Nadat er 13.45 m is gebruikt, hoeveel m lint is er dan nog over?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 10.7 m.","mc","Toepassing van vermenigvuldigen en aftrekken met decimale getallen",null],[2,"Een winkel voor gedroogde zeevruchten verpakt geraspte inktvis in zakjes van elk 0.6 kg. Geraspte inktvis kost $32.4 per kg. Mama koopt 7 zakjes geraspte inktvis. Hoeveel moet ze in totaal betalen? (Rond je antwoord af op het dichtstbijzijnde tiende)","$136.1",[],"Totaal te betalen bedrag: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dollar) ≈ 136.1 (dollar)\nAntwoord: Ze moet in totaal ongeveer $136.1 betalen. | Beoordelingsrichtlijn: Juiste bewerking; eindantwoord moet worden afgerond op het dichtstbijzijnde tiende ($136.1).","word","Aaneengeschakelde decimale vermenigvuldiging voor de totaalprijs en daarna afronden op het dichtstbijzijnde tiende",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, twee decimalen plaatsen geeft 11.25 (of 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een getal met 2 decimalen vermenigvuldigen met een geheel getal van 1 cijfer",null]],"MATH-P5-06-DECSHIFT":[[1,"Welke van de volgende berekeningen heeft dezelfde waarde als \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 heeft in totaal 2 + 1 = 3 decimalen; 5.4 × 0.53 heeft ook 1 + 2 = 3 decimalen met dezelfde significante cijfers, dus het product blijft gelijk. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 5.4 × 0.53.","mc","Gelijkblijvend product bij tegengestelde verschuiving van het decimaalteken",null]],"MATH-P5-05-DEC3":[[1,"Welk van de volgende getallen is het kleinst?","8.523",["8.53","9","8.8"],"Vergelijk achtereenvolgens eenheden, tienden en honderdsten: 8.523 < 8.53 < 8.8 < 9. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 8.523.","mc","Decimale getallen vergelijken (meer cijfers achter de komma betekent niet groter)",null],[2,"Het gewicht van oudere broer is 59.5997 kg. Wat is het resultaat als je zijn gewicht afrondt op het dichtstbijzijnde \"honderdste\"?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Bij afronden op het dichtstbijzijnde honderdste rondt het cijfer 9 van de duizendsten naar boven af; 9 + 1 = 10 op de honderdsten geeft een overdracht van 1 naar de tienden zodat het 6 wordt, en de \"0 op de plaats van de honderdsten moet blijven staan\" om de nauwkeurigheid aan te geven, dus geschreven als 59.60 kg! | Beoordelingsrichtlijn: Kiezen voor 59.6 kg is een klassieke toetsvalkuil (laat de eindnul op de afgeronde positie nooit weg)!","mc","Afronden op het dichtstbijzijnde honderdste: gouden regel om de eindnul te behouden!",null],[2,"In het getal \"42.573\" is het verschil tussen de waarden van het cijfer \"5\" en het cijfer \"3\" gelijk aan ______.","0.497",[],"\"5\" op de plaats van de tienden staat voor 0.5, en \"3\" op de plaats van de duizendsten staat voor 0.003; verschil = 0.500 - 0.003 = 0.497. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord; leerlingen rekenen vaak foutief 0.5 - 0.3 = 0.2 of 5 - 3 = 2.","fill","Verschil tussen twee positiewaarden in een decimaal getal (nullen aanvullen om af te trekken)",null],[2,"De inhoud van een emmer is 2.3 L en hij bevat al 1.25 L water. Water uit een fles van 1.8 L wordt in de emmer gegoten totdat de emmer helemaal vol is. Hoeveel L water blijft er in de fles over?","0.75 L",[],"Water nodig om de emmer te vullen: 2.3 - 1.25 = 1.05 (L)\nOvergebleven water in de fles: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nAntwoord: Er blijft 0.75 L water in de fles over. | Beoordelingsrichtlijn: Gebruik haakjes 1.8 - (2.3 - 1.25) of laat beide stappen duidelijk zien.","word","Overgebleven water in een fles vinden nadat een gedeeltelijk gevulde emmer is bijgevuld",null],[3,"Oudere zus gebruikt de cijferkaartjes \"6, 8, 4, 2\" en een decimaalpunt om het \"grootste getal met 2 decimalen\" te vormen, terwijl jongere broer dezelfde vier kaartjes gebruikt om het \"kleinste getal met 2 decimalen\" te vormen. Het verschil tussen hun twee getallen is ______.","61.56",[],"Het grootste getal met 2 decimalen is 86.42, en het kleinste getal met 2 decimalen is 24.86; verschil = 86.42 - 24.86 = 61.56. | Beoordelingsrichtlijn: Controleer zorgvuldig het lenen bij zowel de honderdsten als de tienden tijdens het aftrekken van decimale getallen.","fill","Verschil tussen het grootste en het kleinste getal met 2 decimalen uit 4 kaartjes",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een getal met 2 decimalen aftrekken van een geheel getal met lenen",null]],"MATH-P5-10-PARAAREA":[[2,"Bereken de oppervlakte van het parallellogram. De oppervlakte is ______ cm².","126",[],"Oppervlakte parallellogram = basis × bijbehorende hoogte = 14 × 9 = 126 cm² (de schuine zijde van 11 cm is niet de hoogte; het is een afleider!). | Beoordelingsrichtlijn: Vermenigvuldigen met de schuine zijde 14 × 11 = 154 geeft 0 punten.","fill","Oppervlakte parallellogram met de schuine zijde als overbodige afleider",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Een parallellogram heeft een oppervlakte van 702 m², een hoogte van 26 m en een schuine zijde van 30 m. De lengte van de bijbehorende basis is ______ m.","27",[],"Basis = Oppervlakte ÷ Hoogte = 702 ÷ 26 = 27 m (de schuine zijde van 30 m is een afleider). | Beoordelingsrichtlijn: Puntenaftrek bij ontbrekende of foute eenheid.","fill","Basis van een parallellogram berekenen uit oppervlakte en hoogte (met schuine zijde als afleider)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Een parallellogram heeft een basis van 20 cm, een schuine zijde van 25 cm en een oppervlakte van 440 cm². Wat is de hoogte in cm?","22 cm",["20 cm","25 cm","44 cm"],"Hoogte = Oppervlakte ÷ Basis = 440 ÷ 20 = 22 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 22 cm.","mc","Hoogte van een parallellogram berekenen uit oppervlakte en basis",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Twee aangrenzende zijden van een parallellogram zijn respectievelijk 15 cm en 10 cm lang. Gegeven dat de bijbehorende hoogte op de zijde van 15 cm gelijk is aan 8 cm, is de bijbehorende hoogte op de zijde van 10 cm gelijk aan ______ cm.","12",[],"Bereken eerst de oppervlakte van het parallellogram = 15 × 8 = 120 cm²; deel daarna dezelfde oppervlakte door de andere basis 10 cm: bijbehorende hoogte = 120 ÷ 10 = 12 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord; klassiek vraagstuk met dubbele basis-hoogte-omrekening!","fill","Bijbehorende basis en hoogte van een parallellogram: gelijke oppervlakte gebruiken om de andere hoogte te vinden",null],[3,"Dwars door een rechthoekig gazon van 25 m lang en 16 m breed loopt een schuin kiezelpad in de vorm van een parallellogram van 3 m breed (van de bovenrand naar de onderrand, met basis 3 m en loodrechte hoogte 16 m). De totale oppervlakte van het overgebleven gazon is ______ m².","352",[],"Oppervlakte van het pad = 3 × 16 = 48 m²; door het linker- en rechterdeel van het gazon tegen elkaar te schuiven ontstaat een rechthoek met lengte (25 - 3) = 22 m en breedte 16 m, dus oppervlakte = 22 × 16 = 352 m². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Verdiepende oppervlakte: een pad in parallellogramvorm uit een rechthoek halen (zelfde basis en hoogte)",null]],"MATH-P5-11-TRIAREA":[[1,"Een driehoek heeft een basis van 16 cm en een bijbehorende hoogte van 11 cm. De oppervlakte is ______ cm².","88",[],"Oppervlakte driehoek = basis × hoogte ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Beoordelingsrichtlijn: Vergeten te delen door 2 en 176 opschrijven geeft 0 punten.","fill","Oppervlakte driehoek: vergeten te delen door 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Kijk goed naar de stomphoekige driehoek. De oppervlakte van deze driehoek is ______ cm².","300",[],"De basis van een stomphoekige driehoek telt alleen de doorgetrokken zijde van 25 cm mee (tel nooit het gestippelde verlengstuk van 20 cm erbij!). Oppervlakte = 25 × 24 ÷ 2 = 300 cm². | Beoordelingsrichtlijn: De basis nemen als 25 + 20 = 45 cm (wat 540 cm² geeft) levert 0 punten op! Zeer klassieke valkuil.","fill","Uitwendige hoogte bij een stomphoekige driehoek: tel het gestippelde verlengstuk van de basis niet mee!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"De drie zijden van een rechthoekige driehoek zijn 6 cm, 8 cm en 10 cm lang. De oppervlakte is ______ cm².","24",[],"De twee kortere zijden aan de rechte hoek (6 cm en 8 cm) staan loodrecht op elkaar en dienen als basis en hoogte; de schuine zijde van 10 cm wordt niet gebruikt. Oppervlakte = 6 × 8 ÷ 2 = 24 cm². | Beoordelingsrichtlijn: De schuine zijde van 10 cm gebruiken geeft 0 punten.","fill","Rechthoekige driehoek: de twee loodrechte zijden zijn basis en hoogte (schuine zijde als afleider)",null],[1,"Een driehoek heeft een oppervlakte van 108 cm² en een basis van 18 cm. De hoogte is ______ cm.","12",[],"Hoogte = Oppervlakte × 2 ÷ Basis = 108 × 2 ÷ 18 = 12 cm. | Beoordelingsrichtlijn: De meest gemaakte fout is vergeten te vermenigvuldigen met 2 (108 ÷ 18 = 6 cm berekenen), 0 punten!","fill","Hoogte van een driehoek vinden uit oppervlakte en basis (eerst vermenigvuldigen met 2)",null],[1,"Twee driehoeken liggen tussen een paar evenwijdige lijnen. Beide hebben hun basis op dezelfde evenwijdige lijn met een gelijke lengte van 12 cm, en de twee evenwijdige lijnen liggen 7 cm uit elkaar. Het verschil in oppervlakte tussen de twee driehoeken is ______ cm².","0",[],"Evenwijdige lijnen liggen overal op gelijke afstand van elkaar, dus beide driehoeken hebben dezelfde basis (12 cm) en gelijke hoogte (7 cm), elk met oppervlakte 42 cm²; het verschil is 0 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Begrip dat driehoeken met gelijke basis en gelijke hoogte gelijke oppervlakte hebben",null]],"MATH-P5-12-TRAPAREA":[[1,"Een trapezium heeft een bovenbasis van 12 m, een onderbasis van 18 m en een hoogte van 10 m. De oppervlakte van dit trapezium is ______ m².","150",[],"Oppervlakte trapezium = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Formule voor de oppervlakte van een trapezium: (bovenbasis + onderbasis) × hoogte ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"De figuur rechts wordt gevormd door een bovenste en een onderste trapezium langs een gemeenschappelijke zijde van 10 cm tegen elkaar te leggen: het bovenste trapezium heeft bovenbasis 15 cm, onderbasis 10 cm en hoogte 6 cm; het onderste trapezium heeft bovenbasis 10 cm, onderbasis 20 cm en hoogte 8 cm. De oppervlakte van de hele figuur is ______ cm².","195",[],"Bovenste trapezium = (15 + 10) × 6 ÷ 2 = 75 cm²; onderste trapezium = (10 + 20) × 8 ÷ 2 = 120 cm²; totale oppervlakte = 75 + 120 = 195 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Oppervlakte van een samengestelde figuur van twee op elkaar geplaatste trapeziums",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"De figuur rechts wordt gevormd door twee identieke vierkanten naast elkaar te leggen. De omtrek van de hele figuur is 48 cm. Wat is de oppervlakte van \"één\" vierkant in cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Twee vierkanten naast elkaar hebben 6 buitenzijden (geen 8!); elke zijde = 48 ÷ 6 = 8 cm; oppervlakte van één vierkant = 8 × 8 = 64 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 64 cm²; delen door 8 geeft zijde 6 cm en leidt tot het foute antwoord 36 cm².","mc","Twee identieke vierkanten naast elkaar: de omtrek heeft 6 zijden (geen 8!) om de oppervlakte te vinden",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"De figuur rechts is een trapezium met bovenbasis 14 cm en onderbasis 38 cm. De gearceerde driehoek met basis 38 cm en toppunt op de bovenbasis heeft een oppervlakte van 380 cm².\n(a) De hoogte van dit trapezium is ______ cm;\n(b) De oppervlakte van het hele trapezium is ______ cm².","(a) 20; (b) 520",[],"(a) De driehoek en het trapezium hebben \"dezelfde hoogte\": hoogte = 380 × 2 ÷ 38 = 20 cm;\n(b) Oppervlakte trapezium = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Beoordelingsrichtlijn: 1 punt per invulvak; veelgevraagd meetkundeprobleem!","fill","Hoogte en totale oppervlakte van een trapezium afleiden uit de oppervlakte van een ingeschreven gearceerde driehoek",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Uit de onderrand van een rechthoekige kaart van 16 cm lang en 10 cm breed wordt een driehoekige inkeping met basis 16 cm en hoogte 6 cm geknipt. De oppervlakte van het overgebleven gearceerde deel is ______ cm².","112",[],"Oppervlakte rechthoek = 16 × 10 = 160 cm²; driehoekige inkeping = 16 × 6 ÷ 2 = 48 cm²; overgebleven oppervlakte = 160 - 48 = 112 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Aanvul-/aftrekmethode voor de oppervlakte van een gearceerde samengestelde figuur",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Een trapezium heeft een oppervlakte van 120 cm², een hoogte van 10 cm en een bovenbasis van 9 cm. De onderbasis is ______ cm lang.","15",[],"Bovenbasis + onderbasis = Oppervlakte × 2 ÷ Hoogte = 120 × 2 ÷ 10 = 24 cm; onderbasis = 24 - 9 = 15 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Onderbasis van een trapezium vinden uit oppervlakte, hoogte en bovenbasis",null],[2,"Op ruitjespapier is een pijlpatroon getekend (bestaande uit een rechthoekige schacht van 8 cm lang en 4 cm breed, verbonden met een driehoekige pijlpunt met basis 8 cm en hoogte 5 cm). De oppervlakte van het hele pijlpatroon is ______ cm².","52",[],"Oppervlakte schacht = 8 × 4 = 32 cm²; oppervlakte pijlpunt = 8 × 5 ÷ 2 = 20 cm²; totale oppervlakte = 32 + 20 = 52 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een samengestelde pijlfiguur opsplitsen in een rechthoek en een driehoek",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Een boer gebruikt 46 m gaas tegen een rechte stenen muur om een moestuin in de vorm van een rechthoekig trapezium te omheinen (de schuine zijde ligt tegen de stenen muur, terwijl het gaas de bovenbasis, onderbasis en de loodrechte hoogte van 14 m vormt). De oppervlakte van deze tuin is ______ m².","224",[],"Bovenbasis + onderbasis = 46 - 14 = 32 m (je hoeft de afzonderlijke lengtes van de twee bases niet te weten!); oppervlakte trapezium = 32 × 14 ÷ 2 = 224 m². | Beoordelingsrichtlijn: Vul \"bovenbasis + onderbasis = 32\" rechtstreeks als geheel in.","fill","Trapezium tegen een muur omheind (totaal gaas min hoogte geeft som van de bases)",null],[1,"In de figuur rechts is punt O het middelpunt van de cirkel, OE is een straal van 8 cm en lijnstuk CF gaat door het middelpunt O met beide eindpunten op de cirkelomtrek. De lengte van CF is ______ cm.","16",[],"Lijnstuk CF gaat door het middelpunt met beide eindpunten op de cirkelomtrek, dus het is een diameter; diameter = straal × 2 = 8 × 2 = 16 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Diameter is gelijk aan 2 keer de straal",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Welke van de volgende uitspraken over de eigenschappen van een cirkel is \"onjuist\"?","Een lijnstuk dat twee punten op de cirkelomtrek verbindt kan langer zijn dan de diameter",["De diameter is het langste lijnstuk in een cirkel","Er kunnen oneindig veel diameters in een cirkel worden getekend","De som van de lengtes van twee stralen is gelijk aan één diameter"],"Geen enkel lijnstuk dat twee willekeurige punten op de cirkelomtrek verbindt (koorde) kan langer zijn dan de diameter, dus die uitspraak is onjuist. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van de onjuiste uitspraak.","mc","Herkennen dat de diameter het langste lijnstuk in een cirkel is",null],[1,"Twee identieke rakende cirkels passen precies naast elkaar in rechthoek ABCD. De breedte BC van de rechthoek is 12 cm. De lengte AB van de rechthoek is ______ cm en de straal van elke cirkel is ______ cm.","24, 6",[],"De breedte van de rechthoek is gelijk aan de diameter van een cirkel (12 cm), dus straal = 12 ÷ 2 = 6 cm; de lengte is gelijk aan twee diameters = 12 × 2 = 24 cm. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Twee identieke cirkels naast elkaar ingeschreven in een rechthoek (lengte = 2 × breedte)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Uit een trapeziumvormig karton met bovenbasis 30 cm, onderbasis 60 cm en hoogte 30 cm wordt de \"grootst\" mogelijke cirkel geknipt. Wat is de diameter van deze cirkel in cm?","30 cm",["15 cm","45 cm","60 cm"],"De diameter van de cirkel kan niet groter zijn dan de hoogte van het trapezium (30 cm), en de bovenbasis is breed genoeg om hem te bevatten, dus de maximale diameter is 30 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 30 cm.","mc","De grootste cirkel die uit een trapezium of rechthoek wordt geknipt wordt beperkt door de kleinste hoogte/breedte",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"In het vierkant rechts passen precies 4 identieke cirkels (2 rijen × 2 kolommen), elk met een straal van 5 cm. Wat is de oppervlakte van dit vierkant in cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Diameter van elke cirkel = 5 × 2 = 10 cm; langs elke zijde liggen 2 cirkels, dus de zijde van het vierkant = 10 × 2 = 20 cm; oppervlakte = 20 × 20 = 400 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 400 cm²; het is erg makkelijk om te vergeten met 2 te vermenigvuldigen en diameter met straal te verwarren, waardoor men ten onrechte 100 cm² kiest.","mc","4 identieke cirkels ingeschreven in een vierkant (zijdelengte = 4 stralen!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Een cirkel met straal 4 cm is strak ingeschreven in een gedraaid vierkant ABCD (de cirkelomtrek raakt alle vier de zijden). De oppervlakte van vierkant ABCD is ______ cm².","64",[],"Of het vierkant nu gedraaid is of niet, de zijdelengte is gelijk aan de diameter van de cirkel = 4 × 2 = 8 cm; oppervlakte = 8 × 8 = 64 cm². | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een vierkant om een cirkel (ook als het gedraaid is) heeft een zijde gelijk aan de diameter",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Drie cirkels (groot, middelgroot en klein) raken elkaar aan de buitenkant, met stralen van respectievelijk 15 cm, 10 cm en 5 cm. X, Y en Z zijn de middelpunten van de drie cirkels, verbonden tot driehoek XYZ. Wat is de omtrek van driehoek XYZ in cm?","60 cm",[],"De drie zijdelengtes zijn (15 + 10), (10 + 5) en (15 + 5), dus elke straal wordt twee keer geteld:\nOmtrek: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nAntwoord: De omtrek van driehoek XYZ is 60 cm. | Beoordelingsrichtlijn: Berekening, eenheid en antwoordzin vereist; vergeten met 2 te vermenigvuldigen (30 cm) kost punten.","word","Omtrek van de middelpuntendriehoek van drie onderling rakende cirkels = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching wil een passer gebruiken om een cirkel met een diameter van 9 cm op tekenpapier te tekenen. De twee benen van de passer moeten ______ cm uit elkaar gezet worden.","4.5 (of 4 1/2)",[],"De afstand tussen de twee benen van de passer is gelijk aan de straal van de cirkel: 9 ÷ 2 = 4.5 cm. | Beoordelingsrichtlijn: 9 cm opschrijven (diameter verwarren met straal) geeft 0 punten.","fill","Passeropening is gelijk aan de \"straal\", niet aan de diameter",null],[3,"De figuur rechts toont 4 identieke cirkels op een rij, waarbij de omtrek van elke aangrenzende cirkel precies door het middelpunt van de naburige cirkel gaat. Gegeven dat de totale lengte AB van het meest linkse punt A tot het meest rechtse punt B gelijk is aan 80 cm, wat is de straal van elke cirkel in cm?","16 cm",["10 cm","20 cm","12 cm"],"De 4 cirkels hebben 3 tussenruimtes van middelpunt tot middelpunt (elk 1r), plus de linkerstraal van de meest linkse cirkel (1r) en de rechterstraal van de meest rechtse cirkel (1r), dus AB = 3r + 2r = 5r! Dus r = 80 ÷ 5 = 16 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 16 cm; veel leerlingen nemen ten onrechte 4 diameters (8r) of 4 stralen (4r) aan!","mc","Verdiepende opgave: 4 overlappende cirkels die door elkaars middelpunt gaan hebben een totale lengte van 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"In een vierkant is een grote cirkel (middelpunt M) ingeschreven; in de grote cirkel is een middelgrote cirkel (middelpunt N) ingeschreven die door M gaat; in de middelgrote cirkel is een kleine cirkel (middelpunt O) ingeschreven die door N gaat. Gegeven dat de straal van de kleine cirkel 3 cm is, is de omtrek van het vierkant ______ cm.","96",[],"Straal kleine cirkel 3 cm -> diameter 6 cm = straal middelgrote cirkel; diameter middelgrote cirkel 12 cm = straal grote cirkel; diameter grote cirkel 24 cm = zijde van het vierkant! Omtrek vierkant = 24 × 4 = 96 cm. | Beoordelingsrichtlijn: Stapsgewijze verdubbeling (3 -> 6 -> 12 -> 24 -> ×4 = 96), een klassieke uitdaging!","fill","Drie geneste cirkels die stapsgewijs verdubbelen (kleine diameter = middelgrote straal, middelgrote diameter = grote straal)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Als je twee \"trapeziums\" met precies dezelfde vorm en grootte tegen elkaar legt, vormen ze altijd een ______.","parallellogram",["vierkant","rechthoek","ruit"],"Door één trapezium 180° te draaien en langs een schuine zijde aan te sluiten, ontstaan twee evenwijdige horizontale zijden die elk gelijk zijn aan (bovenbasis + onderbasis), wat altijd een parallellogram vormt (zo wordt de oppervlakteformule van het trapezium afgeleid). | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van parallellogram.","mc","Twee identieke trapeziums kunnen altijd worden samengevoegd tot een parallellogram",null]],"MATH-P5-16-PRISMPYR":[[1,"Een bol heeft middelpunt O, en de punten A, B, C, D en E liggen allemaal op het oppervlak van de bol. De afstand tussen welk paar punten is \"niet per se\" gelijk aan die van de andere?","D en E",["A en O","B en O","C en O"],"De afstand van het middelpunt O tot elk punt op het boloppervlak is gelijk aan de straal (OA = OB = OC); de afstand tussen twee punten D en E op het oppervlak hangt echter af van hun ligging en is niet per se gelijk aan de straal. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van D en E.","mc","Afstanden van het middelpunt van een bol tot punten op het oppervlak zijn gelijk (maar niet per se tussen twee punten op het oppervlak)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Een bol wordt horizontaal doorgesneden om drie cirkelvormige doorsneden X, Y en Z te verkrijgen, waarbij alleen doorsnede Y door het middelpunt O gaat. (a) Welke doorsnede heeft de grootste oppervlakte? Doorsnede ______; (b) Alle doorsneden hebben de vorm van een ______.","(a) Y; (b) cirkel (of cirkelvormig)",[],"Elke doorsnede van een bol is een cirkel, en de doorsnede die door het middelpunt gaat heeft de grootste straal en dus de grootste oppervlakte. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Doorsnede door het middelpunt van een bol heeft de grootste oppervlakte",{"kind":"sphere_cross_sections","sections":["X (bovenaan)","Y (door het middelpunt)","Z (onderaan)"]}],[1,"Een kubus heeft in totaal ______ hoekpunten, ______ vlakken en ______ ribben. (Alles moet juist zijn voor punten)","8, 6, 12",[],"Een kubus (een bijzonder vierzijdig prisma) heeft 8 hoekpunten, 6 vierkante vlakken en 12 gelijke ribben. | Beoordelingsrichtlijn: Alle antwoorden moeten juist zijn voor punten.","fill","Basiseigenschappen van een kubus (hoekpunten, vlakken, ribben; alles-of-niets)",null],[1,"Een zeshoekig prisma heeft in totaal ______ ribben, ______ vlakken en ______ hoekpunten.","18, 8, 12",[],"Voor een n-hoekig prisma geldt: ribben = 3n = 18, vlakken = n + 2 = 8, hoekpunten = 2n = 12. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Formules voor ribben, vlakken en hoekpunten van een zeshoekig prisma (3n, n+2, 2n)",null],[1,"Een 3D-vorm heeft 12 ribben en 7 hoekpunten. De naam van deze 3D-vorm is een ______.","zeshoekige piramide",[],"Controleer de formules: een vierzijdig prisma heeft 12 ribben maar 8 hoekpunten; een zeshoekige piramide heeft 2 × 6 = 12 ribben en 6 + 1 = 7 hoekpunten, dus het is een zeshoekige piramide! | Beoordelingsrichtlijn: Balk / kubus antwoorden (12 ribben maar 8 hoekpunten) geeft 0 punten.","fill","Een piramide herkennen aan 12 ribben en 7 hoekpunten",null],[1,"Wanneer een rechtopstaande cilinder één keer \"evenwijdig aan het grondvlak\" wordt doorgesneden, welke 2D-vorm heeft de ontstane doorsnede dan?","Cirkel",["Rechthoek","Vierkant","Driehoek"],"Een cilinder evenwijdig aan het grondvlak doorsnijden levert een doorsnede op die qua vorm en grootte identiek is aan het grondvlak, namelijk een cirkel. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van Cirkel.","mc","Horizontale doorsnede van een cilinder (evenwijdig aan het grondvlak)",null],[1,"Wanneer een kegel horizontaal evenwijdig aan het grondvlak wordt doorgesneden, welke beschrijving past dan het best bij de ontstane doorsnede in vergelijking met het oorspronkelijke grondvlak?","Ook een cirkel, maar met een kleinere oppervlakte",["Ook een cirkel, met dezelfde oppervlakte","Een driehoek","Een ovaal"],"Een kegel loopt spits toe naar de top, dus een doorsnede evenwijdig aan het grondvlak heeft dezelfde vorm als het grondvlak (een cirkel), maar een kleinere oppervlakte naarmate je dichter bij de top komt. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van \"Ook een cirkel, maar met een kleinere oppervlakte\".","mc","Horizontale doorsnede van een kegel heeft dezelfde vorm als het grondvlak maar een kleinere oppervlakte",null],[1,"Een knutseldoos bevat 5 rechthoeken en 2 vijfhoeken, wat precies alle vlakken van een 3D-vorm zijn. Deze 3D-vorm is een ______.","vijfhoekig prisma",[],"2 vijfhoeken als de twee grondvlakken + 5 rechthoeken als zijvlakken = vijfhoekig prisma. | Beoordelingsrichtlijn: Moet duidelijk \"vijfhoekig prisma\" vermelden.","fill","Een 3D-vorm herkennen uit 7 vlakstukken (5 rechthoeken + 2 vijfhoeken)",null],[1,"Als je maar \"één rechte lijn\" op een rechthoek tekent en erlangs knipt, welk paar vormen is dan \"onmogelijk\" te verkrijgen?","Twee cirkels",["Twee driehoeken","Twee rechthoeken","Eén driehoek en één trapezium"],"Een veelhoek langs een rechte lijn doorknippen levert alleen veelhoeken met rechte zijden op en kan nooit gebogen cirkels opleveren; twee driehoeken (langs een diagonaal), twee rechthoeken (evenwijdig aan een zijde) en een driehoek plus een trapezium (van een hoekpunt naar een overstaande zijde) zijn allemaal mogelijk. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van Twee cirkels.","mc","Een veelhoek verdelen met één rechte snede",null],[2,"Op een tafel liggen 10 identieke plastic stokjes (als ribben) en 6 plastic balletjes (als hoekpunten). Welke van de volgende 3D-geraamtes kunnen met deze materialen worden gebouwd (niet alles hoeft gebruikt te worden)?\nI. Zeshoekige piramide  II. Vierkante piramide  III. Driehoekig prisma","Alleen II en III",["Alleen I","Alleen II","I, II en III"],"Controleer de benodigdheden: I. Zeshoekige piramide heeft 12 stokjes en 7 balletjes nodig (niet genoeg!); II. Vierkante piramide heeft 8 stokjes en 5 balletjes nodig (genoeg); III. Driehoekig prisma heeft 9 stokjes en 6 balletjes nodig (genoeg). Dus alleen II en III. | Beoordelingsrichtlijn: Noteer altijd de benodigde ribben en hoekpunten voor elke optie om te vergelijken!","mc","Toereikendheid van plastic stokjes (ribben) en balletjes (hoekpunten) voor 3D-geraamtes (I/II/III)",null],[2,"Voor een regelmatige vierkante piramide geldt: (a) de doorsnede die verkregen wordt door evenwijdig aan het grondvlak te snijden is een ______; (b) de doorsnede die verkregen wordt door verticaal door de top loodrecht op het grondvlak te snijden is een ______.","(a) vierkant (of vierhoek); (b) driehoek",[],"Het grondvlak van een vierkante piramide is een vierkant, dus evenwijdig aan het grondvlak snijden geeft een kleiner vierkant; verticaal door de top snijden geeft een gelijkbenige driehoek. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Verschillende doorsneden van een vierkante piramide: evenwijdig aan het grondvlak vs. verticaal door de top",null]],"MATH-P5-15-CUBENET":[[1,"Welke van de volgende uitslagen van 6 vierkanten \"kan\" tot een kubus worden gevouwen?","Figuur A",["Figuur B","Figuur C","Figuur D"],"Het 1-4-1-patroon kan tot een kubus worden gevouwen; uitslagen met een 2×2-blok, overlappende vlakken aan dezelfde kant of 5 vierkanten op een rij kunnen geen gesloten kubus vormen. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van Figuur A.","mc","Geldige kubusuitslag (1-4-1 geldig; 2x2-blok, zelfde kant 4-2, vijf-op-een-rij ongeldig)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Welke van de volgende sets 2D-vormen is nodig om een volledige uitslag van een \"cilinder\" te maken?","1 rechthoek en 2 identieke cirkels",["1 rechthoek en 1 cirkel","1 cirkelsector en 1 cirkel","2 rechthoeken en 2 cirkels"],"Het openvouwen van het gebogen zijvlak van een cilinder geeft 1 rechthoek, en het grond- en bovenvlak zijn 2 identieke cirkels. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 1 rechthoek en 2 identieke cirkels.","mc","Onderdelen van een cilinderuitslag (1 rechthoek + 2 identieke cirkels)",null],[2,"Om een geraamte van een balk te bouwen met lengte 8 cm, breedte 5 cm en hoogte 3 cm, wat is de totale lengte draad die nodig is?","64 cm",["16 cm","32 cm","120 cm"],"Een balk heeft telkens 4 ribben voor de lengte, breedte en hoogte: totale lengte = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 64 cm; 120 cm is een afleider door ten onrechte de inhoud te berekenen!","mc","Totale lengte van de 12 ribben van een balkgeraamte (3 groepen van 4 ribben)",null],[2,"Een kartonnen balkdoos zonder deksel (lengte 10 cm, breedte 6 cm, hoogte 4 cm) heeft in totaal ______ vlakken; om hem te maken zijn 1 grondvlak van 10×6, 2 zijvlakken van 10×4 en ______ zijvlakken van 6×4 nodig.","5, 2",[],"Een balk zonder deksel heeft geen bovenvlak, dus 5 vlakken in totaal: 1 grondvlak (10×6) + 2 voor-/achtervlakken (10×4) + 2 linker-/rechtervlakken (6×4). | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Afmetingen van overstaande vlakken koppelen in de uitslag van een open balk",null],[3,"Wanneer een \"1-4-1\"-uitslag van een kubus (bovenste vierkant A; middelste rij van links naar rechts B, C, D, E; onderste vierkant F) tot een kubus wordt gevouwen:\n(a) Het vlak tegenover \"A\" is vlak ______;\n(b) Het vlak tegenover \"B\" is vlak ______;\n(c) Het vlak tegenover \"C\" is vlak ______.","(a) F; (b) D; (c) E",[],"In een 1-4-1-uitslag liggen vlakken die in dezelfde rij één vierkant uit elkaar liggen tegenover elkaar (B tegenover D, C tegenover E), en de boven- en onderflap A en F liggen tegenover elkaar. | Beoordelingsrichtlijn: Alle antwoorden moeten juist zijn voor punten.","fill","Overstaande vlakken in een kubusuitslag vinden (sla één vierkant over voor het overstaande vlak)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Welke van de volgende algebraïsche uitdrukkingen is de vereenvoudigde vorm van \"y + y + y\"?","3y",["y + 3","y/3","3 - y"],"3 identieke y's bij elkaar optellen is gelijk aan 3 × y; in de algebra wordt het maalteken weggelaten, geschreven als 3y. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 3y.","mc","Algebraïsche uitdrukking vereenvoudigen: y + y + y = 3y (niet y + 3)",null],[1,"Antwoord met algebraïsche uitdrukkingen: (a) Er stonden 12 flesjes frisdrank in de koelkast. Papa en mama dronken samen F flesjes op. Er zijn nog ______ flesjes frisdrank over; (b) De spaarpot van Ming Ming is leeg. Hij stopt er elke dag $m in. Na 5 dagen heeft hij in totaal $______.","(a) 12 - F; (b) 5m",[],"(a) Oorspronkelijk min opgedronken = 12 - F; (b) $m per dag × 5 dagen = 5m. | Beoordelingsrichtlijn: 1 punt per invulvak; F - 12 opschrijven bij (a) geeft 0 punten; laat bij (b) het maalteken weg en schrijf 5m.","fill","Alledaagse aftrekking en vermenigvuldiging voorstellen met algebraïsche uitdrukkingen",null],[1,"Welke van de volgende algebraïsche uitdrukkingen stelt \"6 gedeeld door y, en trek er daarna 2 van af\" voor?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 gedeeld door y\" wordt geschreven als 6/y, en \"trek er daarna 2 van af\" trekt 2 buiten de breuk af, wat 6/y - 2 geeft; 6/(y - 2) betekent 6 gedeeld door (y - 2). | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 6/y - 2.","mc","Eerst delen en daarna aftrekken vs. eerst aftrekken en daarna delen (groeperende werking van de breukstreep)",null],[1,"Bereken de waarde van \"m / 5\" voor de gegeven waarde van m: (a) Als m = 45, dan is m / 5 = ______; (b) Als m = 70, dan is m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Invullen in een algebraïsche uitdrukking",null],[2,"Welke van de volgende zijn \"vergelijkingen\"? (Schrijf alle letters op die de antwoorden voorstellen; alles moet juist zijn voor punten)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Een vergelijking moet zowel een onbekende als een gelijkheidsteken \"=\" bevatten. A en D zijn ongelijkheden; B heeft geen onbekende; E heeft geen gelijkheidsteken (het is alleen een algebraïsche uitdrukking); alleen C en F zijn vergelijkingen! | Beoordelingsrichtlijn: Alles moet juist zijn; leerlingen zien F vaak over het hoofd omdat de onbekende aan de rechterkant staat.","fill","Definitie van een vergelijking: moet zowel een onbekende als een gelijkheidsteken bevatten (alles-of-niets)",null],[1,"Een gelijkbenig trapezium heeft een bovenbasis van 8 cm, een onderbasis van 12 cm en elk opstaand been is B cm lang. Druk de omtrek uit als een algebraïsche uitdrukking in de eenvoudigste vorm: ______ cm.","20 + 2B (of 2B + 20)",[],"Omtrek = 8 + 12 + B + B = 20 + 2B cm. | Beoordelingsrichtlijn: Puntenaftrek / 0 punten als niet vereenvoudigd (8 + 12 + B + B) of als één been wordt vergeten (20 + B).","fill","Algebraïsche uitdrukking voor de omtrek van een gelijkbenig trapezium (twee benen = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Een parallellogram heeft een basis van 9 m, een hoogte van Y m en een schuine zijde van 6 m. Druk de oppervlakte uit als een algebraïsche uitdrukking: ______ m².","9Y",[],"Oppervlakte parallellogram = basis × hoogte = 9 × Y = 9Y m² (de schuine zijde van 6 m is overbodig). | Beoordelingsrichtlijn: 6Y of 54 opschrijven geeft 0 punten.","fill","Algebraïsche uitdrukking voor de oppervlakte van een parallellogram met de schuine zijde als afleider",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Een juf verdeelt een pot met K gelukssterretjes gelijkelijk onder Tsz Ching en 3 klasgenoten. Druk het aantal gelukssterretjes dat iedere persoon krijgt uit als een algebraïsche uitdrukking: ______.","K / 4",[],"Tsz Ching plus 3 klasgenoten zijn in totaal 1 + 3 = 4 personen, dus iedere persoon krijgt K / 4 gelukssterretjes. | Beoordelingsrichtlijn: K / 3 opschrijven (vergeten Tsz Ching mee te tellen) geeft 0 punten!","fill","Verborgen aantal personen in algebraïsche uitdrukking: hoofdpersoon plus 3 klasgenoten (delen door 4, niet door 3!)",null],[3,"De uv-index van vandaag is P, wat precies 2 keer de uv-index van gisteren is; de verwachte uv-index voor morgen is 3 meer dan die van gisteren. Druk de verwachte uv-index voor morgen uit als een algebraïsche uitdrukking: ______.","P / 2 + 3",[],"Vandaag is 2 keer gisteren, dus gisteren was de uv-index P / 2; morgen is 3 meer dan gisteren, wat P / 2 + 3 geeft. | Beoordelingsrichtlijn: Veelgemaakte omgekeerde-veelvoud-fout is 2P + 3 opschrijven (0 punten).","fill","Een veelvoud omkeren om de hoeveelheid van gisteren algebraïsch uit te drukken (P ÷ 2, niet 2P)",null],[1,"Elke doos potloden bevat Y potloden. Juf Lee koopt 8 dozen en geeft 5 van de potloden aan haar leerlingen. Juf Lee heeft nu ______ potloden.","8Y - 5",[],"8 dozen bevatten in totaal 8Y potloden; na het weggeven van 5 potloden blijven er 8Y - 5 potloden over. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Tweestaps algebraïsche uitdrukking: 8 dozen met Y potloden kopen en er 5 weggeven",null]],"MATH-P5-09-EQUATION1":[[1,"Los de volgende vergelijkingen op: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Beoordelingsrichtlijn: Veelgemaakte fout bij (b): 24 ÷ 12 = 2 uitrekenen (0 punten).","fill","Eenstaps vermenigvuldigings- en delingsvergelijkingen oplossen",null],[1,"Los de vergelijking op: y / 24 = 1 / 4, y = ______.","6",[],"Vermenigvuldig beide kanten met 24: y = (1/4) × 24 = 6. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een eenstapsvergelijking met een breuk oplossen",null],[1,"Los de volgende vergelijkingen op: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Beoordelingsrichtlijn: 1 punt per invulvak; veelgemaakte fout bij (a): twee keer 22 zien en ze ten onrechte tegen elkaar wegstrepen tot 0!","fill","Tweestapsvergelijkingen oplossen: eerst de constante verplaatsen en daarna delen door de coëfficiënt",null],[1,"Oudere broer heeft k stickers. Jongere zus heeft er 5 meer dan 2 keer het aantal stickers van oudere broer. Gegeven dat jongere zus 31 stickers heeft, welke van de volgende vergelijkingen kan worden gebruikt om het aantal stickers van oudere broer te vinden?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 meer dan 2 keer de stickers van oudere broer is 2k + 5, wat gelijk is aan de 31 stickers van jongere zus, dus de vergelijking is 2k + 5 = 31. | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van 2k + 5 = 31.","mc","De juiste vergelijking kiezen op basis van een woordbeschrijving",null],[1,"Meneer Wong koopt 2 identieke mappen en een doos balpennen van $30 en betaalt in totaal $100. Hoeveel kost elke map? (Los op met een vergelijking)","$35",[],"Stel dat $y de prijs van elke map is.\n2y + 30 = 100\n2y = 70\ny = 35\nAntwoord: Elke map kost $35. | Beoordelingsrichtlijn: Strenge beoordelingsregel: moet een onbekende definiëren en een vergelijking opstellen; rekenkundig oplossen met (100 - 30) ÷ 2 geeft 0 punten voor de hele vraag!","word","Moet met een vergelijking worden opgelost (onbekende definiëren, vergelijking opstellen, oplossen, antwoordzin)",null],[2,"Mama koopt een doos snoepjes en verdeelt ze gelijkelijk over twee glazen potten. Nadat oudere zus nog 10 snoepjes in elke glazen pot heeft gedaan, zitten er in elke pot 38 snoepjes. Hoeveel snoepjes zaten er oorspronkelijk in de doos? (Los op met een vergelijking)","56 snoepjes",[],"Stel dat x het oorspronkelijke aantal snoepjes in de doos is.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nAntwoord: Er zaten oorspronkelijk 56 snoepjes in de doos. | Beoordelingsrichtlijn: Moet met een vergelijking worden opgelost; trek eerst 10 af voordat je met 2 vermenigvuldigt (eerst met 2 vermenigvuldigen zonder 10 te vermenigvuldigen geeft x + 10 = 76 en 0 punten).","word","Tweestaps redactiesom met een delingsvergelijking (x/2 + 10 = 38)",null],[3,"Een rechthoek heeft een lengte van y cm, een breedte van 7 cm en een omtrek van 38 cm. Stel een vergelijking op om de lengte van de rechthoek te vinden: y = ______ cm.","12",[],"Vergelijking: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Beoordelingsrichtlijn: Ken een punt toe voor een geldige vergelijking en het juist oplossen van y = 12.","fill","Tweestapsvergelijking met haakjes (2(y + 7) = 38) gekoppeld aan de omtrek van een rechthoek",null],[1,"Los de vergelijking op: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Beoordelingsrichtlijn: Ken een punt toe voor het juiste antwoord.","fill","Een tweestaps optelvergelijking oplossen",null]],"MATH-P5-18-COMPBAR":[[1,"Kijk goed naar het naast elkaar geplaatste samengestelde staafdiagram \"Verkoop zoete soep dessertwinkel (jan–apr)\" (Rodebonensoep vs. Groenebonensoep, in kommen): jan (120, 100), feb (90, 140), mrt (160, 200), apr (150, 110).\n(a) Het aantal verkochte kommen Groenebonensoep in maart is 2 keer zoveel als verkocht in ______;\n(b) De maanden waarin minder kommen Groenebonensoep dan Rodebonensoep werden verkocht zijn ______ en ______ (alles moet juist zijn voor punten);\n(c) Van januari tot en met april werden in totaal ______ kommen Rodebonensoep verkocht.","(a) januari (of jan); (b) januari, april (of jan, apr); (c) 520",[],"(a) 200 kommen Groenebonensoep in maart is 2 keer de 100 kommen in januari; (b) januari (100 < 120) en april (110 < 150); (c) 120 + 90 + 160 + 150 = 520 kommen. | Beoordelingsrichtlijn: Alle antwoorden bij (b) moeten juist zijn voor punten.","fill","Twee reeksen vergelijken in een naast elkaar geplaatst samengesteld staafdiagram",{"kind":"compound_bar_chart","style":"side_by_side","title":"Verkoop zoete soep dessertwinkel (jan–apr)","series":["Rodebonensoep","Groenebonensoep"],"items":[{"label":"jan","v1":120,"v2":100},{"label":"feb","v1":90,"v2":140},{"label":"mrt","v1":160,"v2":200},{"label":"apr","v1":150,"v2":110}]}],[1,"Kijk goed naar het gestapelde samengestelde staafdiagram \"Jaarlijkse smartphoneproductie (10 000 stuks)\" (1e helft, 2e helft): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) In de 2e helft van ______ produceerde het bedrijf geen enkele smartphone;\n(b) De productie in de 1e helft van 2023 vormt ______ van de totale productie van dat jaar (in de eenvoudigste vorm).","(a) 2022; (b) 9/20",[],"(a) De productie in de 2e helft van 2022 is 0; (b) Totale productie in 2023 = 45 + 55 = 100 (tienduizend stuks), dus 1e helft = 45/100 = 9/20. | Beoordelingsrichtlijn: Puntenaftrek als (b) niet is vereenvoudigd (45/100).","fill","Totalen en een jaar met nulproductie aflezen uit een gestapeld samengesteld staafdiagram",{"kind":"compound_bar_chart","style":"stacked","title":"Jaarlijkse smartphoneproductie (10 000 stuks)","series":["1e helft","2e helft"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Volgens het naast elkaar geplaatste samengestelde staafdiagram \"Gebruik schoolfaciliteiten vorige maand (bezoeken)\": Bibliotheek (Jongens 60, Meisjes 90), Computerlokaal (Jongens 80, Meisjes 70), Muzieklokaal (Jongens 40, Meisjes 50), Aula (Jongens 75, Meisjes 45).\n(a) Welke twee faciliteiten hadden hetzelfde \"totale aantal bezoeken\"? (Alles moet juist zijn voor punten) ______ en ______;\n(b) Meisjes brachten ______ meer bezoeken aan de Bibliotheek dan aan het Muzieklokaal.","(a) Bibliotheek, Computerlokaal; (b) 40",[],"(a) Bibliotheek: 60 + 90 = 150, Computerlokaal: 80 + 70 = 150, die gelijk zijn; (b) 90 - 50 = 40 bezoeken. | Beoordelingsrichtlijn: Alle antwoorden bij (a) moeten juist zijn voor punten.","fill","Jongens en meisjes optellen in een samengesteld staafdiagram om faciliteiten met gelijke totalen te vinden",{"kind":"compound_bar_chart","style":"side_by_side","title":"Gebruik schoolfaciliteiten vorige maand (bezoeken)","series":["Jongens","Meisjes"],"items":[{"label":"Bibliotheek","v1":60,"v2":90},{"label":"Computerlokaal","v1":80,"v2":70},{"label":"Muzieklokaal","v1":40,"v2":50},{"label":"Aula","v1":75,"v2":45}]}],[1,"Een Chinees restaurant verkocht vorige maand dimsum: Klein 8588 bordjes, Middel 2262 bordjes, Groot 4896 bordjes, Speciaal 6933 bordjes. Rond eerst \"alle gegevens af op het dichtstbijzijnde duizendtal\" en teken daarna een pictogram waarbij 1 ● staat voor 1000 bordjes. Hoeveel ● moeten er samen worden getekend voor Kleine en Grote dimsum? ______","14",[],"Klein: 8588 -> 9000 (9 ●); Groot: 4896 -> 5000 (5 ●); samen 9 + 5 = 14 ●. | Beoordelingsrichtlijn: Rond eerst elke categorie af voordat je de symbolen telt (tel niet eerst op en rond daarna pas af).","fill","Gegevens afronden op het dichtstbijzijnde duizendtal om een pictogram te maken waarbij 1 symbool staat voor 1000",null],[1,"Een winkelmedewerker werkte 8 1/5 uur op maandag, 7 uur op dinsdag en 9 1/10 uur op woensdag. Wat was zijn gemiddelde werktijd per dag over deze drie dagen? (Geef je antwoord in de eenvoudigste vorm)","8 1/10 uur",[],"Gemiddelde per dag: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (uur)\nAntwoord: Zijn gemiddelde werktijd was 8 1/10 uur per dag. | Beoordelingsrichtlijn: Volledige berekening, eenvoudigste vorm en antwoordzin vereist.","word","Gemiddelde van gemengde getallen (totale werkuren over 3 dagen gedeeld door 3)",null],[2,"In oktober verkocht IJssalon Vestiging A 4 smaken ijs: Vanille 240 bekertjes, Chocolade 310 bekertjes, Aardbei 190 bekertjes en Mango 260 bekertjes; Vestiging B verkocht in totaal 920 bekertjes van dezelfde 4 smaken.\n(a) Vestiging A verkocht gemiddeld ______ bekertjes per smaak;\n(b) Het verschil in totale verkoop tussen de twee vestigingen in oktober was ______ bekertjes.","(a) 250; (b) 80",[],"(a) Totaal Vestiging A = 240 + 310 + 190 + 260 = 1000 bekertjes, gemiddelde per smaak = 1000 ÷ 4 = 250 bekertjes; (b) 1000 - 920 = 80 bekertjes. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Gemiddelde verkoop per smaak voor Vestiging A en totaal verkoopverschil berekenen",null],[2,"De eindtoetsscores van Siu Mei voor vier vakken (maximale score 100 per vak): Chinees 82, Engels 74, Wiskunde 91, Wereldoriëntatie 78. Als 75–84 punten cijfer B is:\n(a) Siu Mei behaalde cijfer B voor ______ vakken;\n(b) Over alle vier de vakken verloor Siu Mei in totaal ______ punten.","(a) 2; (b) 75",[],"(a) Scores binnen 75–84 zijn Chinees (82) en Wereldoriëntatie (78), 2 vakken (Engels 74 ligt onder 75); (b) Maximale score voor 4 vakken = 400, totaal behaald = 82 + 74 + 91 + 78 = 325, totaal verloren punten = 400 - 325 = 75. | Beoordelingsrichtlijn: 1 punt per invulvak.","fill","Scoreklassen (75-84) interpreteren en totaal verloren punten berekenen uit toetsscores",null],[3,"Vorige week verkochten twee vestigingen van een bakkerij kaastaarten ($45 per stuk) en mangotaarten ($38 per stuk): de vestiging Centrum verkocht 60 kaastaarten en 50 mangotaarten; de vestiging Causeway Bay verkocht 48 kaastaarten en 65 mangotaarten. De totale omzet uit deze twee soorten taarten verschilde tussen de twee vestigingen met $______.","30",[],"Vestiging Centrum = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; vestiging Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; verschil = 4630 - 4600 = $30. | Beoordelingsrichtlijn: Bereken elke gewogen som nauwkeurig voordat je aftrekt.","fill","Verkoopgegevens combineren met stuksprijzen om het omzetverschil tussen twee vestigingen te vinden",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei staat met haar gezicht naar het zuidoosten. Nadat ze een rechte hoek naar links is gedraaid, naar welke windrichting wijst haar \"rug\" nu?","zuidwest",["zuidoost","noordoost","noordwest"],"Als ze naar het zuidoosten kijkt en 90° naar links draait (tegen de klok in), kijkt ze naar het noordoosten; wanneer ze naar het noordoosten kijkt, wijst haar \"rug\" naar het zuidwesten! | Beoordelingsrichtlijn: Ken een punt toe voor het kiezen van zuidwest; \"rug\" missen leidt ten onrechte tot het kiezen van noordoost.","mc","Herhaling van de 8 windrichtingen: een rechte hoek draaien en daarna vragen naar de richting van de rug",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "nl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
