(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Ming', 'Ching', 'Ho', 'Yan', 'Long', 'Tsz', 'Hin', 'Hoi', 'Kit', 'Wing', 'Kiu', 'Tung', 'Yiu', 'Hei', 'Yin', 'Yau'];
  var ADULTS = ['Miss Chan', 'Mr Cheung', 'Mr Lee', 'Mum', 'Dad', 'Mrs Cheung', 'Auntie Wong', 'Uncle Chan', 'Uncle Lam', 'Mr Wong'];
  var SHOPS = ['Stationery store', 'Supermarket', 'Sporting goods store', 'Bookstore', 'Toy store', 'Department stores', 'Electronics store', 'Bakery', 'Fruit shop', 'Clothing store'];
  var PLACES = ['School', 'Library', 'Gymnasium', 'Park', 'MTR station', 'Community center', 'Pool', 'The mall', 'Bike park', 'The dock'];
  var ITEMS_STATIONERY = ['Ballpoint pens', 'Workbook', 'Highlighter', 'measuring the ruler', 'Pencil case', 'Watercolor brushes', 'Folder', 'Eraser'];
  var ITEMS_SNACK = ['Cookies', 'Chocolate', 'Juice', 'Milk', 'Egg tarts', 'Bread', 'Apple', 'Orange', 'Popsicles', 'Sandwiches'];
  var ITEMS_SPORT = ['Sneakers', 'Backpack', 'Football', 'Badminton racket', 'Sweatshirts', 'Kettle', 'Bicycle helmet', 'Goggles'];
  var CLUBS = ['Choir', 'Basketball team', 'Coding class', 'Ollimath team', 'Painting class', 'Track team', 'Swim team', 'Chess Society'];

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
      return r ? (w + ' Also ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' Yuan') : (v.toFixed(1).replace(/\.0$/, '') + ' Yuan');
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
    var DIRS8 = ['North', 'Northeast', 'The East', 'Southeast direction', 'South', 'Southwest', 'West', 'Northwest'];
    var SOLIDS8 = ['Triangular pyramid', 'Square pyramid', 'Pentagonal pyramid', 'Hexagonal pyramid', 'Triangular prism', 'Four-corner column', 'Pentagonal prism', 'Hexagonal prism'];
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
          cand = 'Facing first ' + DIRS8[(i1 + guard) % 8] + ', and then again ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Before putting it in</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Long ' + L + ' cm × width ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Objects') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">After placing it in (fully submerged)</text>' +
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
        var lbl = kind === 'semi_d' ? ('Diameter ' + rOrD + ' ' + u) : ('Radius ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Straight path ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Width (diameter) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Large circle radius ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Square side length ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B"> distance (' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B"> time (' + (tUnit || 'Hours') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626"> Angle A</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Sales') + '</text>' +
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
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">High ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Side (rectangle)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['en'] = root.LM_MATH_BANKS_BY_LANG['en'] || {};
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
      var labels = ['Ten thousand', 'Thousand', 'Hundred', 'Ten', 'One'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Eraser') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Top A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Bottom C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">North</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Number of people') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Observe the beads on the abacus in the diagram and write down the five-digit number it represents (Arabic numerals):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'From left to right, count the beads in the tens of thousands, thousands, hundreds, tens, and units places (fill in zeros in the empty columns), and get the result ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', '30,405', '34,405', '30,450', '34,005'],
        ['50 082', 'Fifty thousand and eighty-two', 'Fifty thousand and eighty-two', '58,802', 'Fifty-eight thousand two'],
        ['74 006', 'Seventy-four thousand zero-six', 'Seventy-four thousand and 006', '70,406', 'Seventy-four thousand four hundred six'],
        ['80 310', 'Eighty thousand three hundred and ten units', 'eighty-three thousand three hundred and ten units', 'Eighty thousand three hundred one', 'Eighty-three thousand and ten thousand']
      ]);
      return H.mkQ(1, 'Put the five-digit number "' + pack[0] + '" Written as Chinese numerals (Chinese pronunciation):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Multiple consecutive zeros in the middle read only one "zero," while the last zero is not read, so it is read as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['Forty thousand six hundred sixty', '40 060', '40 600', '4 060', '40 006'],
        ['Sixty-five thousand and three', '65 003', '65 030', '60 503', '6 503'],
        ['90,801', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Written as Arab numerals:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Align the five digits of ten thousand, thousand, hundred, ten, and one, fill in the blank with zero, and you get it ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + d1 + '" Which number is it on?"',
        'Ten thousand people', ['A thousand', 'Hundred', 'One hundred thousand people'],
        'The 5th digit from the right is the tens of thousands place, so ' + d1 + ' Placed in the myriad positions.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + a + ' What is the value represented by "?"',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' \'In ten thousand places\', it represents ' + a + ' One ten-thousand, that is ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Calculate: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'There are no numbers in the thousands and tens places; you need to add zeros to get them together ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, 'How many \' 10,000 equals ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100' : '10', isHun ? ['10', '1,000 people', '10,000'] : ['100', '1,000 people', '1'],
        isHun ? '100 × 100 = 10,000, so there are 100 times 100.' : '10 × 1,000 = 10,000, so there are 10 times 1,000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'According to the rule, add 1,000 in sequence to each step: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ' □, what number should be filled in the box?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Thousands plus 1, and you get it ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Compare "' + a + '" and "' + b + ' Which number is larger?',
        String(b), [String(a), 'The two numbers are equal', 'Cannot be compared to others'],
        'Ten thousand places are the same, compared to thousands of places: ' + b + ' The thousands place is 1, greater than ' + a + ' 0 in the thousand, hence ' + b + ' Larger.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'How much larger is the "smallest five-digit number" than the "largest four-digit number"?',
        '1', ['10', '100', '1 000'],
        'The smallest five-digit number is 10,000, the largest four-digit number is 9,999, and the difference is 10,000 - 9,999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'What is the largest five-digit even?',
        '99 998', ['99 999', '98 764', '10 000'],
        'The largest five-digit number is 99,999 (odd); subtracting 1 gives the largest five-digit even number, 99,998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'A number from ' + w + ' One ten thousand and ten thousand ' + h + ' A hundred is formed. What is this number?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' Ten thousand is yes ' + (w * 10000) + '，' + h + ' One hundred is the same ' + (h * 100) + ', combined, it is ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Which of the following five-digit numbers does not need to be read as any "zero"?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Only the last zero is not read: 45,000 is read as "forty-five thousand"; All other three numbers have zeros in the middle, so you must read "zero"!',
        { mode: 'mc', trap: 'Zeros in the middle are required, and zeros at the end are not read' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Use number cards "0, 2, 5, 7, 9" each once to form the 【smallest five-digit number】. What is the answer? (Be careful, the first digit cannot be 0!) )',
        '20 579', ['02 579', '25 790', '20 759'],
        'The tens of thousands place cannot be set to zero, so the tens of thousands place is first placed with the smallest nonzero number 2, then the thousands place immediately with 0, and the rest are arranged from smallest to largest to 20,579!',
        { mode: 'fill', trap: 'The group\'s smallest five-digit number cannot have zero in the first digit' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Use the number cards "0, 3, 4, 7, 8" each once to form the 【largest five-digit odd number】. What is the answer?',
        '87 403', ['87 430', '87 340', '84 703'],
        'First, arrange from highest to smallest as 87,430 (even numbers), but the question requires \'odd numbers,\' so you must move the smallest odd number 3 to the units place, resulting in 87,403!',
        { mode: 'fill', trap: 'The largest five odd digits in a group must be adjusted to the units place' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'On the five arithmetic columns (ten thousand, thousand, hundred, ten, or something), placing all [5 counting beads] on it, what is the "smallest five-digit number" that can be represented?',
        '10 004', ['50 000', '10 040', '00 005'],
        'For a five-digit ten thousand place, there must be at least one bead; the remaining four beads must be placed in the ones place to be the minimum: 10,004!',
        { mode: 'fill', trap: 'Minimum five-digit arithmetic column (1 count must be reserved for the tens of thousands place)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Arrange "60 509, 65 009, 60 590, 65 090" from largest to smallest (points awarded only if all are correct):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'First, compare the thousand place (5 > 0), then compare the tens and units places, resulting in 65,090> 65,009> 60,590> 60,509.',
        { mode: 'mc', trap: 'Approximately a five-digit numeric sorting' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'In "' + num + '", the tens of thousands "' + d + '" and the hundred-bit "' + d + ' What is the difference in the value represented by ""?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Tens of thousands ' + d + ' Representative ' + (d * 10000) + ', a hundred ' + d + ' Representative ' + (d * 100) + ', the difference ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Finding the difference between the same number and the different values (not 0!) )' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Discussion question) Composed of "' + n + '" Start, subtract 1 countdown each time." ' + back + ' Ci (i.e., ' + n + ' − ' + back + '), which five-digit number will you reach?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Consecutive resignations across tens of thousands of places: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Consecutive resignations across 10,000 places (supplement 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Thinking question) Use number cards "1, 4, 6, 8, 9" each to form a five-digit number closest to 50,000. What is the answer?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Smaller than 50,000 but closest is 49,861 (only 139 apart); Greater than 50,000 is closest to 61,489 (difference 11,489), so 49,861 is the closest!',
        { mode: 'mc', trap: 'The closest number to the target must be compared with both the top and bottom candidates' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Align from the units place, add up, and carry over: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Align digits from the units place and subtract the digits: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', and more ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'From left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', and more ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Which of the following integers is closest to "' + a + ' + ' + b + '"" result?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', approximately ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Estimate "' + a + ' − ' + b + '"", which number is the result closest to which number?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', subtract approximately ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =(Note that the position aligns with the position! )',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Three-digit hundreds align with four-digit hundreds plus the sum of the hundreds place: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Clever calculation: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'First, add 998 as 1000, add 2 more, then subtract 2: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Dad bought one ' + p1 + ' Yuan tablet and one ' + p2 + ' How much do you need to pay in total for a printer?',
        tot + ' Yuan', [(tot - 100) + ' Yuan', (tot + 100) + ' Yuan', Math.abs(p1 - p2) + ' Yuan'],
        p1 + ' + ' + p2 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Book fair on Saturday ' + sat + ' People enter, Sunday ' + sun + ' People entered. How many more people attended on Saturday than on Sunday?',
        diff + ' People', [(sat + sun) + ' People', (diff + 100) + ' People', (diff - 100) + ' People'],
        sat + ' − ' + sun + ' = ' + diff + ' People.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Fill-in-the-blank: □+ ' + a + ' = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'My mom brought 4,000 yen and wanted to buy one ' + p1 + ' Yuan\'s desk and a sheet ' + p2 + ' A bookshelf worth a few dollars. Estimate if she had enough money. How much was left or owed?',
        'That\'s enough, the remaining 60 yuan', ['Not enough, owing 60 yuan', 'Enough, the remaining 160 yuan', 'Not enough, owing 140 yuan'],
        '1,890 + 2,050 = 3,940 yuan < 4,000 yuan, enough to leave 4,000 - 3,940 = 60 yuan.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Calculate: ' + th + ' − ' + sub + ' =(Beware of multiple consecutive 0s in the middle!) )',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Borrowing 1 from the thousands place to 990 + 10 (hundreds 9, tens 9, units 10) subtract bit by bit: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Whole thousand consecutive abdications forget to make the middle 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'If the units digit is insufficient, borrow 1 from the thousands place; the hundreds and tens places change from 0 to 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Double zero in the middle crossed to borrow position' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'The orchard harvested apples this year ' + a + ' Yield is "more" than last year ' + diff + ' Individual. How many apples were harvested last year?',
        b + ' One', [(a + diff) + ' One', (b + 100) + ' One', (b - 100) + ' One'],
        'This year is more than last year, meaning last year was less. Subtraction: ' + a + ' − ' + diff + ' = ' + b + ' (Never add up just because you see \'many\'!) )。',
        { mode: 'fill', trap: 'Contrarian comparisons show bullish but declining instead' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Calculate: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'First, count inside the parentheses ' + b + ' + ' + c + ' = ' + (b + c) + ', then count ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Expansion of the minus sign outside parentheses remains unchanged' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − □ = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Subtrahend = minuend - difference: ' + a + ' − ' + b + ' = ' + x + ' (Do not mistakenly use addition!) )。',
        { mode: 'fill', trap: 'Mistakenly using addition to find unknown subtraction' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Toy cars sell for 1,820 NTD, and model boats for 2,140 NTD. If you want to quickly confirm that bringing 4,000 NTD is "definitely enough," how should you estimate both prices to be safe?',
        'All are estimated upward (1,900 + 2,200 = 4,100, or exactly to the tens place: 1,820 + 2,140 = 3,960).',
        ['Estimate it downward as 1,000 + 2,000 = 3,000 to confirm it\'s sufficient', 'Just estimate any number', 'Just look at the thousands of digits added up'],
        'Determining whether you have enough money. If you blindly underestimate, you will underestimate the total price and end up not bringing enough money; Applying upward estimation (or actuarial methods) is safer!',
        { mode: 'mc', trap: 'Budget estimation direction (downward estimates can easily lead to misjudgments)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Word problems) Spend NT$2,500 or more at an electronics store and get a discount ' + disc + ' Yuan. Mr. Chen bought one ' + p1 + ' Yuan vacuum cleaner and a unit ' + p2 + ' For a fan worth 4,000 NTD, how much should be recovered? (Must be listed in parentheses)',
        change + ' Yuan', [net + ' Yuan', (paid - p1 - p2) + ' Yuan', (change - disc) + ' Yuan'],
        'Horizontal: 4,000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Full amount deduction and parenthesis recovery' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Write word problems) Charity Walk Day, raised by School A ' + a + ' Yuan, the B school has fewer shares than the A school ' + d1 + ' Yuan, School C has more slots than School B ' + d2 + ' Dollars. How much did the three schools raise in total?',
        tot + ' Yuan', [(a + b) + ' Yuan', (a + (a - d1) + (a + d2)) + ' Yuan', (tot - d1) + ' Yuan'],
        'School B = ' + a + ' − ' + d1 + ' = ' + b + ' Yuan; School C = ' + b + ' + ' + d2 + ' = ' + c + ' yuan; The total of the three schools = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' (Note that School C is more than School B, not School A!) )。',
        { mode: 'word', trap: 'Serial comparisons clearly identify the comparison target' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Splitting vertical: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Multiply bit by bit starting from the units place and add the carry: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Calculate: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Let\'s count first ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', then add 2 zeros ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + k + ' =(Be careful, if the tens digit is 0, you need to add the units digit to carry up! )',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Position ' + u + ' × ' + k + ' = ' + (u * k) + ' (Advance ' + Math.floor(u * k / 10) + '), ten digits 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', one hundred people ' + h + ' × ' + k + ' = ' + (h * k) + ', okay ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Let\'s count first ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', and add zero at the end ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Calculate: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Any number multiplied by 0 equals 0, and any number multiplied by 1 equals the original number, so 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Let\'s count first ' + a + ' × ' + b + ' = ' + (a * b) + ', multiply again ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Estimate "' + a + ' × ' + k + '"", which number is the result closest to which number?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', estimated to be approximately ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'The sports team bought it ' + q + ' Piece ' + item + ', sold individually ' + p + ' How much do you need to pay in total?',
        tot + ' Yuan', [(tot + p) + ' Yuan', (tot - 10) + ' Yuan', (p + q) + ' Yuan'],
        p + ' × ' + q + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Read every day ' + pages + ' Page storybook: How many pages were read in a week (7 days)?',
        tot + ' page', [(pages * 5) + ' page', (tot + pages) + ' page', (pages + 7) + ' page'],
        pages + ' × 7 = ' + tot + ' page.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Using the split method to calculate "' + a + ' × ' + k + '", which two equations can be added to?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Take ' + a + ' Break it down ' + tens + ' + ' + ones + ', multiply by ' + k + ' Add them all together.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'The small box contains building blocks ' + a + ' The large box contains the smaller box of building blocks ' + k + ' How many blocks are in the big box?',
        b + ' grain', [(a + k) + ' grain', (b + a) + ' grain', (b - a) + ' grain'],
        a + ' × ' + k + ' = ' + b + ' grain.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2', '900'], [450, 2, '2', '900']]);
      return H.mkQ(2, 'Formula "' + pack[0] + ' × ' + pack[1] + ' How many \'0s\' are there at the end of the product of ""?',
        pack[2], ['1', pack[2] === '3' ? '2' : '3', '4'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', ending with a total of ' + pack[2] + ' 0 (Do not only look at the original zero of the factor!) )。',
        { mode: 'mc', trap: 'Multiplying the tails produces extra tails' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Comparing "0 × 999" and "0 + 999," which result is larger? How much bigger?',
        '0 + 999 is larger, larger is 999', ['The two are equal', '0 × 999 is larger, bigger is 999', '0 + 999 is larger, greater is 1'],
        '0 × 999 = 0, but 0 + 999 = 999, a difference of 999!', { mode: 'mc', trap: 'Confuse multiplication and addition of 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' And ' + friends + ' Friends bought buffet tickets together, sold individually ' + price + ' How much must everyone pay in total?',
        tot + ' Yuan', [(friends * price) + ' Yuan', (tot + price) + ' Yuan', (price * 2) + ' Yuan'],
        'Total number of people = ' + name + ' (1 person)+ ' + friends + ' Friends = ' + people + ' person; to be co-contributed ' + price + ' × ' + people + ' = ' + tot + ' Yuan!',
        { mode: 'fill', trap: 'Main character and N friends (missing main characters)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'There were apples in the basket ' + a + ' The number of oranges is that of apples ' + k + ' Multiple. How many apples and oranges are there in the basket?',
        tot + ' One', [(a * k) + ' One', (a * (k - 1)) + ' One', (a + k) + ' One'],
        'Orange = ' + a + ' × ' + k + ' = ' + (a * k) + ' Individuals; Sum = ' + a + ' + ' + (a * k) + ' = ' + tot + ' (Don\'t just answer the number of oranges!) )。',
        { mode: 'fill', trap: 'and multiplier problems omit the original number itself' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'To make the product of the equation "□35 × 3" be a four-digit number, what is the minimum number to fill in square □?',
        '4', ['3', '5', '2'],
        'If you fill in 3:335 × 3 = 1,005 (four digits!) Wait a minute! 335 × 3 = 1,005 is already a four-digit number! )。 Be careful with the calculation!',
        { mode: 'fill', trap: 'Rounding up to the hundred digit just exceeds a thousand' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'The standard pool is 50 metres long, and Junjie swam in the pool ' + roundTrips + ' How many metres did he swim back and forth?',
        ans + ' metres', [(len * roundTrips) + ' metres', (ans + len) + ' metres', (len * 4 * roundTrips) + ' metres'],
        '1 round trip = 50 × 2 = 100 metres; ' + roundTrips + ' Round trips = 100 × ' + roundTrips + ' = ' + ans + ' metres.',
        { mode: 'fill', trap: 'Round-trip omission multiplied by 2' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Write word problems) Dad brought 500 yuan to buy it ' + q + ' Piece ' + item + ', sold individually ' + p + ' How much should be recovered?',
        change + ' Yuan', [(p * q) + ' Yuan', (paid - p) + ' Yuan', (change + 10) + ' Yuan'],
        'Horizontal: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Multiplication combined with response-finding' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Thinking question) Use the number cards "2, 5, 7, 9" each to form an equation "three-digit number × one-digit number" so that the product is 【maximized】. What is the largest product of this number?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Place the largest number 9 into a single-digit multiplier, and arrange the rest from largest to lowest: 752 × 9 = 6,768; Comparing 952 × 7 = 6,664, 752 × 9 = 6,768 is the largest!',
        { mode: 'mc', trap: 'The largest number is multiplied by a single digit to get the largest product' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'To make the product of the equation "□25 × 3" be a [four-digit number], what is the minimum number to fill in square □?',
      '4', ['3', '5', '2'],
      'If you fill in 3:325 × 3 = 975 (still a three-digit number); If you fill in 4:425 × 3 = 1,275 (four-digit number), at least fill in 4!',
      { mode: 'fill', trap: 'Critical three-digit to four-digit check' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Calculations: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Starting from the hundreds digit, try the quotient one by one: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'If the hundredth digit is not enough to divide, look at the first two digits and divide by it ' + d + ', quotients are written in the tens place: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =(Write the quotient and remainder)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', remainder = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Let\'s count first ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', units digit 0 divided by ' + d + ' Quotient 0, got it ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calculate: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'No solution'],
        'Divide 0 evenly ' + d + ' Each part is 0 (Note: 0 cannot be used as a divisor, but can be used as a dividend).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'No vertical calculation is needed; judge "' + n + ' ÷ ' + d + ' What is the quotient of "?"',
        'Double digits', ['Three digits', 'Single digits', 'Four digits'],
        'Several hundred were dismissed ' + Math.floor(n / 100) + ' Less than the divisor ' + d + ', so the quotient is a two-digit number.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'A number divided by ' + d + ', Shang is ' + q + ', the remainder is ' + r + ' 。 What is this number?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividend = divisor × quotient + remainder = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'In the "□ ÷ ' + d + ' = 48 … ★ In ", what is the maximum remainder ★ can be?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'The remainder must be less than the divisor, so the maximum remainder = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Take ' + tot + ' Pencils were distributed evenly ' + boxes + ' How many branches are allocated to each class?',
        each + ' Branch', [(each + 10) + ' Branch', (each - 1) + ' Branch', (tot - boxes) + ' Branch'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' Branch.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Buy ' + n + ' The pieces are the same ' + item + ' Paid together ' + tot + ' Yuan, each piece ' + item + ' How much does it sell for?',
        p + ' Yuan', [(p + 2) + ' Yuan', (p - 2) + ' Yuan', (tot + n) + ' Yuan'],
        tot + ' ÷ ' + n + ' = ' + p + ' Yuan.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Watched a total of one week (7 days). ' + tot + ' Page of books, how many pages do you read on average each day?',
        perDay + ' page', [(perDay + 2) + ' page', (perDay - 2) + ' page', (tot - 7) + ' page'],
        tot + ' ÷ 7 = ' + perDay + ' page.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Calculate: ' + n + ' ÷ ' + d + ' =(Very High Frequency Trap: Beware of the quotient being below ten places, you need to add 0!) )',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'One hundred merchants ' + h + ' The tens digit is less than ' + d + ' If the quotient is not 1, you must add \'0\' to the tens place, then add a digit to divide the result ' + q + ' (Do not omit 0 to become it.) ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Fill in the gap in the middle by removing omissions and filling in 0' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Calculate: ' + n + ' ÷ ' + d + ' =(Write the quotient and remainder, be careful of the quotient\'s digit!) )',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Units remainder ' + r + ' If not enough to divide, the units digit of the quotient must be supplemented with "0" to get it ' + q + ' … ' + r + ' (Do not write it as such.) ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'If the quotient is insufficient at the end, remove the missing and fill in 0' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'The party was held in total ' + people + ' Parents attended, and each long table sat at most ' + cap + ' People. At minimum, how many long tables do you need to prepare?',
        (full + 1) + ' Zhang', [full + ' Zhang', (full + 2) + ' Zhang', r + ' Zhang'],
        people + ' ÷ ' + cap + ' = ' + full + ' (Zhang)... ' + r + ' (person); the rest ' + r + ' One person still needs one extra table (rounding up), so the total needs are needed ' + (full + 1) + ' Zhang.',
        { mode: 'fill', trap: 'Remainder logic: roundup (minimum required)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Every ' + need + ' A centimetre ribbon can be tied into a bow, with one existing ribbon in length ' + tot + ' How many full bows can be tied at most with a ribbon in centimetres?',
        q + ' One', [(q + 1) + ' One', r + ' One', (q - 1) + ' One'],
        tot + ' ÷ ' + need + ' = ' + q + ' (Individual)... ' + r + ' (centimetres); the rest ' + r + ' If the centimetre is not enough, tie one (tail removal method), at most ' + q + ' One.',
        { mode: 'fill', trap: 'Remainder logic: tailing method (maximum possible)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'To make the expression "□45÷ ' + d + ' The quotient of " is a [three-digit number]. What is the minimum number to fill in the □ of the square?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'The quotient is a three-digit number, and the hundreds place must be greater than or equal to the divisor ' + d + ', so fill in at least ' + d + '。',
        { mode: 'fill', trap: 'The hundred-digit equals the divisor, which is enough for the quotient of 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'The farm raised it ' + a + ' The number of chickens is that of ducks ' + k + ' Times over. How many ducks does the farm raise?',
        b + ' Only', [(a * k) + ' Only', (a - k) + ' Only', (b + k) + ' Only'],
        'More chickens than ducks, so the method for dividing ducks: ' + a + ' ÷ ' + k + ' = ' + b + ' (Never ride just because you see \'multiply\'!) )。',
        { mode: 'fill', trap: 'Inverse multiples are misused in multiplication' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Write out word problems) The bakery is baked ' + tot + ' The egg tart, every ' + box + ' Each box is packed into one box. (1) How many boxes can be filled at most? (2) To fill the remaining egg tarts with one more box, how many more pieces do you need to bake? (Please answer question (2))',
        need + ' One', [r + ' One', (full + 1) + ' One', (box + r) + ' One'],
        tot + ' ÷ ' + box + ' = ' + full + ' (Box)... ' + r + ' (individual); the rest ' + r + ' Still, it\'s still missing ' + box + ' − ' + r + ' = ' + need + ' That\'s just enough to fill a box.',
        { mode: 'word', trap: 'Remainder Completion (Divisor minus Remainder)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Listing word problems) ' + p[0] + ' Yes ' + t1 + ' Fought within minutes ' + w1 + ' The character, ' + p[1] + ' Yes ' + t2 + ' Fought within minutes ' + w2 + ' The word. Who types faster? How many more words are typed per minute on average?',
        p[1] + ' Faster, typing 6 more characters per minute', [p[0] + ' Faster, typing 6 more characters per minute', p[1] + ' Faster, more hits per minute ' + (w2 - w1) + ' The word', 'Both of them were equally fast'],
        p[0] + ' Every minute ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' courtesy name; ' + p[1] + ' Every minute ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' courtesy name; ' + p[1] + ' Punch more per minute ' + r2 + ' − ' + r1 + ' = 6 words.',
        { mode: 'word', trap: 'To compare efficiency, first divide by time to find the number per minute' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Multiply first, then add: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'First, calculate the multiplication method ' + b + ' × ' + c + ' = ' + (b * c) + ', then count ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Divide first, then add: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Divide first, then subtract: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Calculate: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Let\'s first count inside the parentheses: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Calculate: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Let\'s count in parentheses: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Calculate: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Let\'s count in parentheses: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Calculate: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Let\'s count in parentheses: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Multiply first, then add: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'First, calculate two sets of multiplications: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'When calculating the mixed expression "80 - (12 + 8) × 3," which part should be calculated first?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Mixed calculation mnemonic: "Parentheses take priority, multiply and divide first, then addition and subtraction," so the first step must first calculate 12 + 8 inside the parentheses.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' It was 150 yen, so I bought it ' + q + ' Box per box ' + p + ' How much yuan is left for the cookie?',
        ans + ' Yuan', [(p * q) + ' Yuan', ((paid - p) * q) + ' Yuan', (ans + p) + ' Yuan'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' Yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Calculate: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Note that even inside parentheses, multiply before adding!) )',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'In parentheses, multiply first and then add: ' + a + ' + ' + (b * c) + ' = ' + inner + ' ； Count again ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Forget to multiply and divide before addition and subtraction inside parentheses' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Calculate: ' + a + ' ÷ ' + b + ' × ' + c + ' =(Caution: Multiplication or division of the same level must be done from left to right! )',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', multiply again ' + c + ' Sure ' + ans + ' (Do not ride first.) ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'For same-degree multiplication errors, right-side multiplication is calculated first' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Put "(1) ' + a + ' + ' + b + ' = ' + (a + b) + '" and "(2)" ' + (a + b) + ' ÷ ' + c + '" are combined into a single comprehensive equation. Which of the following is correct?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'To calculate addition before division, you must add parentheses to the addition :(' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Combine composite formulas without parentheses' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Compare "' + a + ' + ' + b + ' × ' + c + '" and " (' + a + ' + ' + b + ') × ' + c + ' How much difference are the results between the two?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'No parentheses = ' + (a + b * c) + ' ； Add parentheses = ' + target + ' ； Difference ' + (target - (a + b * c)) + ' (This shows that parentheses must never be omitted!) )。',
        { mode: 'fill', trap: 'Differences in results with or without parentheses' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'If you remove the parentheses from which of the following equations, the result "will not change"?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        '"8 × 6 + 25" is usually multiplied before adding, so the parentheses in (8 × 6) are redundant; removing them leaves the answer unchanged! The other three items without parentheses will change the order of operations.',
        { mode: 'mc', trap: 'Distinguish between necessary and redundant parentheses' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Sold separately as a pack of tissues ' + pSingle + ' NTD, buy 4 packs of discounted packs for sale ' + packP + ' Yuan. How much cheaper is the average price per pack when buying the discounted pack compared to buying a single pack?',
        savePerOne + ' Yuan', ['12 dollars', (packP / packN) + ' Yuan', (savePerOne + 2) + ' Yuan'],
        'Horizontal layout: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' (Don\'t answer, it\'s 12 NTD cheaper in total!) )。',
        { mode: 'fill', trap: 'Q: Average price per item, not total cost' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(For equation application problems, parentheses must be used) ' + name + ' There are strawberry candies ' + a + ' Lemon candy ' + b + ' grains. She mixed all the sugar and divided it evenly ' + kids + ' How many capsules did each student receive?',
        each + ' grain', [Math.round(a + b / kids) + ' grain', (a + b) + ' grain', (each + 2) + ' grain'],
        'Horizontal: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' grain.',
        { mode: 'word', trap: 'Parentheses must be added for the list (horizontal mistakes for the entire question 0 points)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Word problems) Adult tickets for each exhibition hall ' + pAdult + ' Yuan per child ticket ' + pKid + ' Yuan. Mr. Cheung and his wife brought their three children to the venue and paid 300 yuan. How much should they recover?',
        change + ' Yuan', [tot + ' Yuan', (paid - pAdult - pKid * 3) + ' Yuan', (change + pAdult) + ' Yuan'],
        'There are two adults (Mr. and Mrs. Chang!) ): 300 − (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Hidden number of people (husband and wife = 2 adults)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'The circle in the attached image is divided evenly. How much of the colored part of the entire image does it occupy?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'The circle is bisected ' + d + ' Fen(or denominator), coloring ' + n + ' Molecule, that is ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'Three-sevenths', 'Seven thirds', 'Three-sevenths', 'Three-seventies'], ['5/8', 'Five eighths', 'Eight fifths', 'Eight-tenths and five', 'Five parts eight'], ['4/9', 'Four out of nine', 'Nine out of fourth', 'Nine and four parts', 'Four-nine']]);
      return H.mkQ(1, 'Fraction "' + pack[0] + ' What is the correct Chinese pronunciation of ""?',
        pack[1], [pack[2], pack[3], pack[4]],
        'When reading fractions, first read the denominator, then add the "divide", and finally read the numerator: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'In the fraction "' + n + '/' + d + ' What are the numerator and denominator respectively?',
        'The molecule is ' + n + ', the denominator is ' + d,
        ['The molecule is ' + d + ', the denominator is ' + n, 'The molecule is ' + (d - n) + ', the denominator is ' + d, 'The numerator is 1, and the denominator is ' + d],
        'On the fraction line are numerators (' + n + '), below is the denominator (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Compare "' + a + '/' + d + '" and "' + b + '/' + d + ' Which score is higher?',
        b + '/' + d, [a + '/' + d, 'The two are equal', 'Cannot be compared to others'],
        'When the denominator is the same, the larger the numerator, the larger the fraction: ' + b + ' ＞ ' + a + ', so ' + b + '/' + d + ' Larger.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Compare "' + n + '/' + d1 + '" and "' + n + '/' + d2 + ' Which score is higher?',
        n + '/' + d1, [n + '/' + d2, 'The two are equal', 'Cannot be compared to others'],
        'For the same pie, the fewer portions you cut, the larger each portion is! When the numerator is the same, the smaller the denominator, the larger the fraction, hence ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'A box of chocolates for all ' + tot + ' grain, where "1/' + d + '" How many are there?"',
        each + ' grain', [d + ' grain', (tot - d) + ' grain', (each * 2) + ' grain'],
        'Take ' + tot + ' Evenly divide the grains ' + d + ' Shares, each one ' + tot + ' ÷ ' + d + ' = ' + each + ' grain.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'The basket is in it ' + tot + ' orange, among which "' + n + '/' + d + ' How many are there?',
        ans + ' One', [each + ' One', (tot - ans) + ' One', (n * d) + ' One'],
        'First, request 1 copy: ' + tot + ' ÷ ' + d + ' = ' + each + ' individual; take ' + n + ' Shares: ' + each + ' × ' + n + ' = ' + ans + ' One.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' How many "1/ are there in it?"' + d + '"?',
        n + ' One', [d + ' One', (d - n) + ' One', '1'],
        'The molecule is ' + n + ', indicating that it is by ' + n + ' Individual 1/' + d + ' Composition.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Which of the following fractions is exactly equal to "1"?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Divide the whole thing into parts ' + d + ' and take all of them ' + d + ' Share, that is ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Put "5/' + d + ', 2/' + d + ', 8/' + d + '" arranged from smallest to largest (points awarded only if all matches are correct):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Direct numerators with the same denominator: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'There are 7 days a week, of which ' + days + ' How much of a week does the day occupy?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Overall, 7 days, take ' + days + ' The sky is divided into seven parts ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'A dozen (12) eggs contain them ' + k + ' The other is a brown-shelled egg. How much of a dozen eggs do brown-shelled eggs make up of a dozen eggs?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'There are 12 in a dozen, hence the occupation ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Xiaoming casually broke a large cookie into two pieces, one large and one small, then ate the smaller one. Can he say he just ate "half" of this cookie?',
        'No, because there is no "equal division" into two equal portions',
        ['Yes, because if you split it into two pieces, taking one piece becomes half the time', 'Yes, as long as it\'s 2 servings', 'No, he ate 2/1'],
        'The premise of fractions is "equal sharing" (each part must be exactly equal in size)! Break two pieces of different sizes casually, but do not write them as half a piece.',
        { mode: 'mc', trap: 'Ignore the "average score" premise' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Put "' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4" arranged from largest to smallest (points awarded only for all matches):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'When the numerator is the same, the smaller the denominator, the larger the fraction: 4 < 5 < 7 < 9, hence ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Homomolecular fractions are mistakenly thought that the larger the denominator, the larger the denominator' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Looking at the attached image, what percentage of the entire picture is blank (uncolored)? (Pay attention to the blank questions in the question!) )',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'The entire map is equally divided ' + d + ' Share, blank included ' + blank + ' Share, hence occupying ' + blank + '/' + d + ' (Do not misanswer the coloring part.) ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Rhetorical question about blank uncolored areas' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Drinking half a 500 ml bottle of juice, ' + p[1] + ' Drink half a litre of juice from a bottle. Who drinks more juice?',
        p[1] + ' I drank more', ['Both of them drank equally', p[0] + ' I drank more', 'Cannot be compared to others'],
        'The overall size varies, so each one-half is different! ' + p[0] + ' Drinking 250 mL, ' + p[1] + ' Drinking 500 mL, so ' + p[1] + ' More often!',
        { mode: 'mc', trap: 'Half of different wholes cannot be considered equal' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'One cake of the same size, ' + p[0] + ' I ate 1/4 of them, ' + p[1] + ' Ate 1/6 of them. Who has more cake left?',
        p[1] + ' There are more left', [p[0] + ' There are more left', 'The two of them had equal number left', 'Cannot be compared to others'],
        p[0] + ' Eat 1/4 > ' + p[1] + ' Eat 1/6, the less you eat, the more you have left, so ' + p[1] + ' There was more left!',
        { mode: 'mc', trap: 'The less you eat, the more you have left' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'If "1/6 < 1/□ < 1/3," which two integers can be filled in square □? (Points awarded only if all are correct)',
        '4 and 5', ['2 and 3', '7 and 8', '3 and 6'],
        'When all numerators are 1, the denominator must be between 3 and 6 (the larger the denominator, the smaller the value), so only 4 and 5 can be filled.',
        { mode: 'mc', trap: 'The denominator of the numerator is opposite to the denominator' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Write word problems) A box of pears has a total of them ' + tot + ' Mum gave one of them ' + eatenN + '/' + d + ' Give the neighbor, how many pears are left in the box?',
        left + ' One', [eaten + ' One', (tot / d) + ' One', (left - eatenN) + ' One'],
        'Send = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' individual; and the remaining = ' + tot + ' − ' + eaten + ' = ' + left + ' (Do not directly answer the number of submissions.) ' + eaten + ' Someone! )。',
        { mode: 'word', trap: 'Find the remaining number instead of taking the number away' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Write a word problem) There are 24 candies inside the box, ' + p[0] + ' I took one-third of the whole box, ' + p[1] + ' Take 1/4 of the whole box. How many pieces of candy are left in the box at the end?',
        rem + ' grain', [(a + b) + ' grain', a + ' grain', (rem + 2) + ' grain'],
        p[0] + ' Take 24 ÷ 3 = 8 grains, ' + p[1] + ' Take 24 ÷ 4 = 6 grains; Leave 24 - 8 - 6 = ' + rem + ' grain.',
        { mode: 'word', trap: 'Deduct two physical fractions with different denominators' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'The addition denominator remains the same, and the numerators are added: ' + a + ' + ' + b + ' = ' + (a + b) + ', okay ' + (a + b) + '/' + d + ' (Do not add the denominators!) )。', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Denominators remain unchanged, numerators subtracted: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (convert to integer)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Calculate: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'First, write 1 ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Fill in the blanks: ' + a + '/' + d + ' + □/' + d + ' = 1, how much should be filled in the □ square?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', so □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'The denominator remains unchanged; add the numerators: 1 + 2 + 4 = 7, resulting in ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Calculate: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Convert 1 to ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Counting numerators from left to right: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', okay ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'One pizza is split evenly ' + d + ' Block, ' + p[0] + ' Eat ' + a + '/' + d + ' One, ' + p[1] + ' Eat ' + b + '/' + d + ' How many pizzas did the two of them eat in total?',
        (a + b) + '/' + d + ' One', [(a + b) + '/' + (2 * d) + ' One', (d - a - b) + '/' + d + ' One', Math.abs(a - b) + '/' + d + ' One'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' One.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'A rope long ' + a + '/' + d + ' Rice, cut off ' + b + '/' + d + ' How much rice is left after the rice?',
        (a - b) + '/' + d + ' metres', [(a + b) + '/' + d + ' metres', b + '/' + d + ' metres', (d - a + b) + '/' + d + ' metres'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' metres.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Which of the following equations has an answer that exactly equals "1"?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; the sum of the other three numerators does not equal the denominator.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Zhihao calculated "' + a + '/' + d + ' + ' + b + '/' + d + '"" when writing the answer "' + (a + b) + '/' + (2 * d) + '"。 Where did he go wrong? What is the correct answer?',
        'The denominator of addition with the same denominator cannot be added; the correct answer is ' + (a + b) + '/' + d,
        ['He calculated correctly, and the answer was correct ' + (a + b) + '/' + (2 * d), 'Numerators should not be summed; the correct answer is ' + a + '/' + (2 * d), 'The correct answer is 1'],
        'Adding fractions with the same denominator means \'the number of parts (denominator) remains unchanged, only the removed parts (numerators) are added,\' so it is ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Adding or subtracting the same denominator mistakenly adds the denominator' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'A cake, ' + p[0] + ' Eat ' + a + '/' + d + ' One, ' + p[1] + ' Eat ' + b + '/' + d + ' How much of this cake is left?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Two people shared a meal ' + (a + b) + '/' + d + ', with 1 - remaining ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (Don\'t misanswer how much you ate in total!) )。',
        { mode: 'fill', trap: 'After eating, he asked how much was left' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Calculate: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Subtracting two identical numbers gives 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Subtracting a fraction is mistakenly written as 1 or 0/0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Calculate: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Count in parentheses first ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', then use 1(' + d + '/' + d + ') Subtract it ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Expansion of the minus sign outside parentheses remains unchanged' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Fill in the blanks: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Molecular Subtraction: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Fraction subtraction to find unknown subtraction' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'The red paper strips are long ' + a + '/' + d + ' metres, longer than yellow slips of paper ' + diff + '/' + d + ' Metres. How long is the yellow strip in metres?',
        b + '/' + d + ' metres', ['1 metre', (a + diff) + '/' + d + ' metres', (d - b) + '/' + d + ' metres'],
        'The red strip is longer, meaning the yellow strip is shorter, so subtraction: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' metres.',
        { mode: 'fill', trap: 'Comparing against the trend, the gains actually decreased' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Write word problems) Among the whole class, students walk to school ' + w + '/' + d + ', and those who commuted to school by bus accounted for a portion ' + bus + '/' + d + ', all others commute to school by MTR. What percentage of the class does the student who commutes by MTR? (Must be listed in parentheses)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Horizontal: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Treat the whole class as a whole, 1, then subtract with parentheses' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Word problem) The kettle was originally inside ' + start + '/' + d + ' Litter water, drank during PE class ' + drink + '/' + d + ' Ascend, and at the interval of rest, add another in ' + add + '/' + d + ' Litres. How many litres of water are in the kettle now? How many litres are needed to fill 1 litre?',
        'Existing ' + ans + '/' + d + ' Sheng, then returned ' + (d - ans) + '/' + d + ' Rise',
        ['Existing ' + (start - drink) + '/' + d + ' Sheng, then returned ' + (d - start + drink) + '/' + d + ' Rise',
         'Currently 1 litre, still 0 litres short',
         'Existing ' + (ans - 1) + '/' + d + ' Sheng, then returned ' + (d - ans + 1) + '/' + d + ' Rise'],
        'Existing = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' litre; 1 less than 1 litre - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' Rise.',
        { mode: 'word', trap: 'Double-question score addition, subtraction, and completion 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Looking at the diagram, what is the length of this eraser, in millimetres (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Align from 0 cm to ' + Math.floor(mm / 10) + ' cm ' + (mm % 10) + ' Small grid, that is ' + mm + ' millimetres (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'Eraser') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' How many millimetres (mm) is equal to centimetres (cm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, hence ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' Centimetres ' + mm + ' How many millimetres is "millimetre"?',
        tot + ' millimetres', [(cm * 100 + mm) + ' millimetres', (cm + mm) + ' millimetres', (tot + 10) + ' millimetres'],
        cm + ' centimetre = ' + (cm * 10) + ' millimetres, plus ' + mm + ' millimetres = ' + tot + ' millimetres.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' How many centimetres is millimetres?',
        cm + ' Centimetres ' + mm + ' millimetres', [mm + ' Centimetres ' + cm + ' millimetres', (cm + 1) + ' Centimetres ' + mm + ' millimetres', '0 centimetres ' + tot + ' millimetres'],
        tot + ' ÷ 10 = ' + cm + ' Over a centimetre ' + mm + ' millimetres.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' How many metres (m) is the kilometre (km)?',
        (km * 1000) + ' metres', [(km * 100) + ' metres', (km * 10) + ' metres', (km * 10000) + ' metres'],
        '1 kilometre = 1,000 metres, so ' + km + ' kilometres = ' + (km * 1000) + ' metres.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' kilometres ' + m + ' How many metres is "metre"?',
        tot + ' metres', [(km * 100 + m) + ' metres', (km + m) + ' metres', (tot + 100) + ' metres'],
        km + ' kilometres = ' + (km * 1000) + ' Metres, plus ' + m + ' Metre = ' + tot + ' metres.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' How many kilometres is a metre?',
        km + ' kilometres ' + m + ' metres', [(km * 10) + ' kilometres ' + m + ' metres', km + ' kilometres ' + (m / 10) + ' metres', (km + 1) + ' kilometres ' + m + ' metres'],
        'Every 1,000 metres equals 1 kilometre, so ' + tot + ' Metre = ' + km + ' kilometres ' + m + ' metres.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['The thickness of a 1 dollar coin', 'millimetre (mm)', 'Centimetre (cm)', 'Metre (m)', 'kilometres (km)'],
        ['The length of the Hung Hom Cross-Harbour Tunnel', 'kilometres (km)', 'Centimetre (cm)', 'millimetre (mm)', 'Decimeters'],
        ['The thickness of a math textbook', 'millimetre (mm)', 'Metre (m)', 'kilometres (km)', 'Litres (L)'],
        ['The total distance of a marathon race', 'kilometres (km)', 'millimetre (mm)', 'Centimetre (cm)', 'grams (g)']
      ]);
      return H.mkQ(1, 'Measure "' + pack[0] + '"", which unit of length is most suitable to use?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Millimetres (mm) for extremely thin and very fine objects; kilometres (km) for long distances/tunnels/marathons.', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' How many millimetres are in metres?',
        (m * 1000) + ' millimetres', [(m * 100) + ' millimetres', (m * 10) + ' millimetres', (m * 10000) + ' millimetres'],
        '1 metre = 100 centimetres = 1,000 millimetres, so ' + m + ' Metre = ' + (m * 1000) + ' millimetres.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'The stadium track is 400 metres long and must be completed ' + km + ' How many laps do you need to run in kilometres?',
        laps + ' Circle', [(laps * 2) + ' Circle', (laps - 1) + ' Circle', (km * 4) + ' Circle'],
        km + ' kilometres = ' + (km * 1000) + ' metres; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' Circle.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'A long red ribbon ' + a + ' millimetres, blue ribbon length ' + b + ' millimetres, how long are the two strips in millimetres combined?',
        (a + b) + ' millimetres', [(a - b) + ' millimetres', (a + b) * 10 + ' millimetres', (a + b + 10) + ' millimetres'],
        a + ' + ' + b + ' = ' + (a + b) + ' millimetres.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'How many metres is "half a kilometre"?',
        '500 metres', ['50 metres', '5,000 metres', '100 metres'],
        '1 kilometre = 1,000 metres, half a kilometre = 1,000 ÷ 2 = 500 metres.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Looking at the attached image, the paper clip is not aligned to the 0 cm scale! It measures from 2 cm, so what is its actual length in millimetres (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'The end scale must be subtracted from the start scale: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (Do not read the end scale directly ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Swastika clip'), trap: 'Cutting the scale and measuring forgot to subtract the starting scale scale' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' kilometres ' + m + ' How many metres is "米" equal to? (Be careful not to fill in 0 at the hundreds place!) )',
        tot + ' metres', [(km * 100 + m) + ' metres', (km * 1000 + m * 10) + ' metres', (km + m) + ' metres'],
        km + ' kilometres = ' + (km * 1000) + ' Metres, plus ' + m + ' Metre = ' + tot + ' Rice (No ' + (km * 100 + m) + ' Rice! )。',
        { mode: 'fill', trap: 'Kilometerized metres omission to compensate for the hundred-digit 0' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Arrange "800 mm, 2 metres, 150 cm, 1 kilometre" from shortest to longest (points awarded only if all pairs):',
        '800 mm < 150 cm < 2 metres < 1 kilometre',
        ['150 cm < 800 mm < 2 metres < 1 kilometre', '2 metres < 150 centimetres < 800 millimetres < 1 kilometre', '1 km < 2 metres < 150 cm < 800 mm'],
        'Fully converted to centimetres: 800 mm = 80 cm < 150 cm < 2 metres = 200 cm < 1 km = 100,000 cm.',
        { mode: 'mc', trap: 'When sorting by mixed length units, don\'t just look at numbers' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'A pencil is as long as it is ' + cm + ' Centimetres, use ' + mm + ' After millimetres, how many "millimetres" remain?',
        ans + ' millimetres', [(cm - mm > 0 ? cm - mm : mm - cm) + ' millimetres', (cm * 100 - mm) + ' millimetres', (ans + 10) + ' millimetres'],
        cm + ' centimetre = ' + (cm * 10) + ' millimetres; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' millimetres.',
        { mode: 'fill', trap: 'Centimetres and millimetres are not unified and are directly subtracted' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Compare "' + km + ' kilometres ' + m + ' Rice" and "' + v2 + ' Metres," which is longer? How many metres are the difference?',
        v2 + ' The rice is longer, with a difference ' + (v2 - v1) + ' metres',
        ['Both are equally long', km + ' kilometres ' + m + ' The rice is longer, with a difference ' + (v2 - v1) + ' metres', v2 + ' The rice is longer, with a difference ' + m + ' metres'],
        km + ' kilometres ' + m + ' Metre = ' + v1 + ' Metres, compared to ' + v2 + ' The metre is shorter ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' Rice!',
        { mode: 'mc', trap: '3 km 80 m is mistaken for 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Each comic book is thick ' + mm + ' Millimetre, handle ' + n + ' If the same comic book is stacked together, what is the total thickness in centimetres?',
        totCm + ' Centimetres', [totMm + ' Centimetres', (totMm * 10) + ' Centimetres', (totCm + 1) + ' Centimetres'],
        'Total thickness = ' + mm + ' × ' + n + ' = ' + totMm + ' millimetres = ' + totCm + ' centimetres (pay attention to the question in centimetres!) )。',
        { mode: 'fill', trap: 'Millimetres result: forgot to convert to centimetres' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Write word problems) The full length of the hiking trail ' + targetKm + ' kilometres, Xiaoming has already made it ' + walked + ' metres, how many more metres does he need to walk to reach the finish line?',
        rem + ' metres', [(walked - targetKm) + ' metres', (rem + 1000) + ' metres', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' metres'],
        targetKm + ' kilometres = ' + (targetKm * 1000) + ' Metres; Still short ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' metres.',
        { mode: 'word', trap: 'Kilometres converted to metres are then transversely degraded and subtracted' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Write a word problem) Divide two of the two pieces of length ' + len + ' Colored paper strips of millimetres are glued together into a long strip, with overlapping and glued sections in the middle length ' + ov + ' millimetres. What is the total length of the long strip after bonding? In millimetres?',
        ans + ' millimetres', [(len * 2) + ' millimetres', (len * 2 + ov) + ' millimetres', (len * 2 - 2 * ov) + ' millimetres'],
        'Horizontal layout: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' millimetres (only 1 time at overlapping points!) )。',
        { mode: 'word', trap: 'One overlap length must be deducted for overlapping bonding' });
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
      return H.mkQ(1, 'Put "Afternoon." ' + h + ':' + pad2(m) + '" was rewritten as a 24-hour time signal system (points awarded only for all correct points):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'Afternoon ' + ans],
        'Add 12 to the \'hour\' in the afternoon time, and remove the word \'afternoon\': ' + h + ' + 12 = ' + (h + 12) + ', okay ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Put "Morning." ' + h + ':' + pad2(m) + '" was rewritten as a 24-hour time signal system (points awarded only for all correct points):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'Morning ' + ans, h + ':' + pad2(m) + '0'],
        'From 1:00 AM to 11:00 AM, directly retain the hours (if fewer than two digits, add leading zeros), and delete "AM" to write ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'See the attached image of the 24-hour electronic clock, which is rewritten to a 12-hour time clock system (must be written as morning/afternoon, and points are awarded only if all are correct):',
        'Afternoon ' + h12 + ':' + pad2(m),
        ['Morning ' + h12 + ':' + pad2(m), 'Afternoon ' + h24 + ':' + pad2(m), 'Afternoon ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, subtract 12 to get the afternoon ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' How many seconds are in minutes?',
        (min * 60) + ' seconds', [(min * 100) + ' seconds', (min * 10) + ' seconds', (min + 60) + ' seconds'],
        '1 minute = 60 seconds, hence ' + min + ' × 60 = ' + (min * 60) + ' seconds.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' Points ' + sec + ' How many seconds are there in total?',
        tot + ' seconds', [(min * 100 + sec) + ' seconds', (min + sec) + ' seconds', (tot + 60) + ' seconds'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' seconds.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' How many minutes and seconds is equal to seconds?',
        min + ' Points ' + sec + ' seconds', [(min - 1) + ' Points ' + (sec + 60) + ' seconds', (min + 1) + ' Points ' + sec + ' seconds', '1 point ' + (tot - 100) + ' seconds'],
        tot + ' ÷ 60 = ' + min + ' The remainder is divided ' + sec + ' seconds.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'The seconds hand on the clock face moves clockwise from the number 12 to the digit ' + big + ', how many seconds have passed in total?',
        (big * 5) + ' seconds', [big + ' seconds', (big * 10) + ' seconds', (big * 60) + ' seconds'],
        'The second hand moves one large square for 5 seconds, then moves ' + big + ' Large grid = ' + big + ' × 5 = ' + (big * 5) + ' seconds.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'The movie is here ' + pad2(h1) + ':' + pad2(m1) + ' Start playing, on ' + pad2(h2) + ':' + pad2(m2) + ' The end. How long is the movie?',
        dh + ' Hours ' + dm + ' minutes', [(dh + 1) + ' Hours ' + dm + ' minutes', dh + ' Hours ' + (dm + 15) + ' minutes', (dh - 1) + ' Hours ' + dm + ' minutes'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' Hours ' + dm + ' minutes.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'The concert was held at ' + pad2(h1) + ':' + pad2(m1) + ' Beginning, duration ' + dh + ' Hours ' + dm + ' minutes, when will the concert end? (Answered with 24-hour time signal)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Extra time and minute bonus: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['Finish the 100-metre sprint', 'seconds', 'minutes', 'Hours', 'Heaven'],
        ['Clap your hands', 'seconds', 'minutes', 'Hours', 'Week'],
        ['Last math class', 'minutes', 'seconds', 'Hours', 'Heaven']
      ]);
      return H.mkQ(1, 'Measure "' + pack[0] + '" The time required, which unit is best suited for us?"',
        pack[1], [pack[2], pack[3], pack[4]],
        'Extremely short movements or sprints are used in "seconds"; a lesson of about 35 minutes is "minutes".', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'On the same day, which of the following is the "earliest"?',
        '08:45', ['13:10', '09:05', '18:00'],
        'The 24-hour system directly compares the size of numbers, with 08:45 being the smallest and the earliest.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'How much time has the hour hand completed a full "2 turns" on the clock face?',
        '1 day (24 hours)', ['12 hours', '2 hours', '60 minutes'],
        'One rotation of the hour hand equals 12 hours; 2 turns = 24 hours = 1 day.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Late at night at 12:00 AM: ' + pad2(m) + '" was rewritten as a 24-hour time signal system (points awarded only if all correct, be careful at midnight!) ): ',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Midnight 12 is the starting point of the day, recorded as "00" in the 24-hour timekeeping system! Therefore, 12 a.m.: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' It\'s noon! )。',
        { mode: 'mc', trap: 'Midnight 12:00 AM switches to 24-hour hour as 00:00' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Put noon at \'12:00 PM\': ' + pad2(m) + '" was rewritten as a 24-hour time signal system (points awarded only for all correct points):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '12:00 PM: ' + pad2(m)],
        'From 12:00 noon to 12:59 PM in the 24-hour system, keep "12" without adding 12, i.e., 12: ' + pad2(m) + ' (24 does not exist: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'At noon, 12:00 was mistakenly added to midnight' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'See the attached electronic clock, which uses a 12-hour timekeeping system to write this moment (points awarded only if all are correct):',
        '12:00 AM: ' + pad2(m), ['12:00 PM: ' + pad2(m), '00:00 AM: ' + pad2(m), '00:00 PM: ' + pad2(m)],
        '00:' + pad2(m) + ' It is just past midnight, and the 12-hour timekeeping system is recorded as "12:00 AM: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX will be converted to 12:XX AM in the 12-hour format' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'The exhibition is organized by "Morning ' + h1 + ':30" open until "afternoon." ' + h2 + ':30", how many hours was it open in total?',
        diffH + ' Hours', [Math.abs(h1 - h2) + ' Hours', (diffH - 1) + ' Hours', (diffH + 1) + ' Hours'],
        'Switch to 24-hour format: morning ' + h1 + ':30 = ' + pad2(h1) + ':30, afternoon ' + h2 + ':30 = ' + (h2 + 12) + ':30; subtract to get it ' + diffH + ' hours (do not use ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Skipping the noon time and switching to the 24-hour system' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'The math competition starts at 14:45 and ends at 16:20. How much time did the competition last? (Note: 1 hour = 60 minutes!) )',
        '1 hour 35 minutes', ['2 hours 25 minutes', '1 hour 75 minutes', '1 hour 25 minutes'],
        'If less than 20 minutes, 45 minutes are deducted. Borrowing from the hour equals 60 minutes: 15:80 - 14:45 = 1 hour 35 minutes (cannot borrow 100!). )。',
        { mode: 'mc', trap: 'Time is mistaken for a decimal system' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'During the 400-metre race, ' + p[0] + ' It took 1 minute and 15 seconds, ' + p[1] + ' It took 80 seconds. Who runs faster? How many seconds faster?',
        p[0] + ' Faster, 5 seconds faster', [p[1] + ' Faster, 5 seconds faster', p[0] + ' Faster, 35 seconds faster', 'Both of them were equally fast'],
        '1 minute 15 seconds = 60 + 15 = 75 seconds < 80 seconds; The less time taken, the faster it is, so ' + p[0] + ' Faster: 80 - 75 = 5 seconds!',
        { mode: 'mc', trap: 'Minutes and seconds are converted into seconds and races are faster, with the shorter the time' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Word problem) The drama performance lasts 1 hour and 45 minutes and ends successfully at 20:15. When did the play start? (Answer using 24-hour timekeeping production)',
        '18:30', ['19:30', '18:70', '22:00'],
        'At 20:15, borrow 1 hour to become 19:75; subtract 1 hour 45 minutes = start at 18:30.',
        { mode: 'word', trap: 'Reverse the start time and 60 decimal decay' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Application problem) Xiaolang went to bed at 22:30 and got up at 06:15 the next morning. How much time did he sleep in total?',
        '7 hours 45 minutes', ['8 hours 15 minutes', '16 hours and 15 minutes', '8 hours 45 minutes'],
        'Segment calculation: 22:30 to 24:00 (midnight) = 1 hour 30 minutes; Plus 00:00 to 06:15 = 6 hours 15 minutes; Total 7 hours 45 minutes!',
        { mode: 'word', trap: 'Calculated in segments across midnights' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Looking at the attached measuring cup, how many millilitres (mL) of water are there in the cup?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'The liquid level is aligned with the scale ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' How many millilitres (mL) are in litres (L)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litre = 1,000 millilitres, so ' + L + ' Rise = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' Rise ' + ml + ' How many millilitres is "millilitre"?',
        tot + ' Millilitres', [(L * 100 + ml) + ' Millilitres', (L + ml) + ' Millilitres', (tot + 100) + ' Millilitres'],
        L + ' Rise = ' + (L * 1000) + ' Millilitres, plus ' + ml + ' Millilitres = ' + tot + ' Millilitres.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' How many litres and how many millilitres is mL equal to mL?',
        L + ' Rise ' + ml + ' Millilitres', [(L * 10) + ' Rise ' + ml + ' Millilitres', L + ' Rise ' + (ml / 10) + ' Millilitres', (L + 1) + ' Rise ' + ml + ' Millilitres'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' Rise ' + ml + ' Millilitres.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['One carton of carton lemon tea (250 units)', 'Millilitres (mL)', 'Litres (L)', 'grams (g)', 'millimetre (mm)'],
        ['Water volume in a fish tank (40 units)', 'Litres (L)', 'Millilitres (mL)', 'kilograms (kg)', 'Metre (m)'],
        ['One Bottle of Eye Drops (15 units)', 'Millilitres (mL)', 'Litres (L)', 'Centimetre (cm)', 'kilograms (kg)'],
        ['Capacity of one bathtub (180 units)', 'Litres (L)', 'Millilitres (mL)', 'kilometres (km)', 'millimetre (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", which capacity unit is best filled in parentheses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Small boxes of drinks and potions are used in millilitres (mL); Tanks, buckets, and bathtubs are litres (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'See the diagram for a 500 mL measuring cup—how many millilitres of liquid is inside the cup?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Liquid level pointing straight ' + val + ' mL tick mark.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'How many cups can 1 litre of fresh milk be filled? ' + cup + ' A cup in millilitres?',
        cnt + ' One', [(cnt * 2) + ' One', (cnt + 1) + ' One', '10'],
        '1 litre = 1,000 millilitres; 1 000 ÷ ' + cup + ' = ' + cnt + ' One.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Each can of soda has it ' + each + ' mL, buy ' + n + ' How many mL of soda are in the can?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Originally inside the measuring cup ' + a + ' Millilitres of water—how many more millilitres of water do you need to pour to get exactly 1 litre?',
        need + ' Millilitres', [(100 - a > 0 ? 100 - a : need + 100) + ' Millilitres', (need - 100) + ' Millilitres', (1000 + a) + ' Millilitres'],
        '1 litre = 1,000 millilitres; 1 000 − ' + a + ' = ' + need + ' Millilitres.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Bottle A has a capacity of 2,500 millilitres, and Bottle B has a capacity of 3 litres. Which kettle has a larger capacity? How many millilitres is larger?',
        'Type B is larger, with a larger capacity of 500 millilitres', ['The nail water bottle is larger, with a capacity of 500 millilitres', 'Both have the same capacity', 'The B kettle is larger, with a capacity of 1,500 millilitres'],
        '3 litres = 3,000 millilitres> 2,500 millilitres, large 3,000 - 2,500 = 500 millilitres.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'How many millilitres is "half a litre" of juice?',
        '500 ml', ['50 ml', '5 ml', '250 ml'],
        '1 litre = 1,000 millilitres, half a litre = 1,000 ÷ 2 = 500 millilitres.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'After pouring 500 mL of water completely into an empty water bottle, the kettle will just be full. If you pour all the water into a large basin, the basin will only be half full. What is the capacity of this large basin?',
        '1 litre (1,000 mL)', ['500 mL', '250 mL', '2 litres'],
        '500 mL is only half of the large basin, so when filled, the large basin can hold 500 × 2 = 1,000 mL = 1 litre!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Looking at the attached measuring cup (each large compartment represents 200 mL), the water surface is exactly centered between the two scale lines. How many mL of water is inside the cup?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Each large cell represents 200 mL, and half a cell represents 100 mL, so the water surface points to the surface ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Measuring cup half-bar reading (half of the large 200 is 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' Rise ' + ml + ' How many millilitres is "millilitre"? (Be careful not to add 0 to the hundred! )',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' Rise = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (No ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Millilitre sublimation missing the hundredth place 0' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'A bucket of mineral water was originally there ' + L + ' Sheng, poured out ' + drink + ' After the millilitre process, how many millilitres remain in the bucket?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' Rise = ' + (L * 1000) + ' Millilitres; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'To decrease millilitres, you must first shift the thousand place and shift down' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'See the attached image of a 500 mL measuring cup (100 mL per large compartment), which already has a cup inside ' + val + ' mL of water, [do I need to add more] How many mL is needed to fill it up to 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (Note: The maximum scale for the measuring cup is 500 mL, not 1 L!) )。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Mistakenly counting a 500 mL measuring cup as 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'If a mother wants to fill 1 litre of soup into a 300ml bowl, how many bowls must she prepare to serve the entire soup?',
        '4', ['3', '5', '10'],
        '1,000 ÷ 300 = 3 (units)... 100(mL)； For the remaining 100 mL, you still need one more bowl (rounding up one), so you need a total of four!',
        { mode: 'fill', trap: 'Capacity portioning remainder roundup method' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Arrange "1 litre 80 ml, 1800 ml, 2 litres, 950 ml" from largest to smallest (points awarded only if all are correct):',
        '2 litres > 1,800 ml > 1 litre 80 ml > 950 ml',
        ['2 litres> 1 litre, 80 millilitres> 1,800 millilitres, > 950 millilitres', '1,800 ml > 950 ml > 2 litres> 1 litre 80 ml', '950 ml > 1 litre, 80 ml > 1800 ml > 2 litres'],
        'Total mL: 2,000 mL > 1,800 mL > 1,080 mL > 950 mL.',
        { mode: 'mc', trap: '1 litre of 80 ml (1080 mL) is less than 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Write a word problem) Mum mixes 1 litre of orange juice with ' + apple + ' Mix millilitres of apple juice into a fruit punch and distribute it ' + n + ' Each child drank it ' + cup + ' millilitres, how many millilitres of mixed fruit punch are left?',
        rem + ' Millilitres', [(cup * n) + ' Millilitres', tot + ' Millilitres', (rem + 250) + ' Millilitres'],
        'Total amount = 1,000 + ' + apple + ' = ' + tot + ' mL； Drink it ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL； Still remaining ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' Millilitres.',
        { mode: 'word', trap: 'After litter litre, add first, then multiply and subtract' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Discussion question) Bucket A holds 2 litres and 400 millilitres of water, and Bucket B has 1 litre and 200 millilitres of water. How many millilitres of water are poured from Bucket A into Bucket B so that both buckets have the same amount of water?',
        move + ' Millilitres', ['1,200 ml', '1,800 ml', '400 ml'],
        'A has 2,400 - 1,200 = 1,200 mL more than B; Pour the extra half to B for two buckets equally: 1,200 ÷ 2 = 600 mL (never pour 1,200 mL!) )。',
        { mode: 'word', trap: 'Move more or compensate less, only move half of the difference' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'See the diagram of the scale (each large compartment represents 1 kg, each small compartment represents 100 g). How much does the object weigh in grams (g)?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'The pointer pointed to ' + Math.floor(g / 1000) + ' kg ' + ((g % 1000) / 100) + ' Small grid = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' How many grams (g) are in kilograms (kg)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kilogram = 1,000 grams, hence ' + kg + ' Kilogram = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' Kilograms ' + g + ' How many grams is "gram"?',
        tot + ' Grams', [(kg * 100 + g) + ' Grams', (kg + g) + ' Grams', (tot + 100) + ' Grams'],
        kg + ' Kilogram = ' + (kg * 1000) + ' Gram, add ' + g + ' Grams = ' + tot + ' Grams.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' How many kilograms is a gram?',
        kg + ' Kilograms ' + g + ' Grams', [(kg * 10) + ' Kilograms ' + g + ' Grams', kg + ' Kilograms ' + (g / 10) + ' Grams', (kg + 1) + ' Kilograms ' + g + ' Grams'],
        tot + ' Grams = ' + (kg * 1000) + ' Grams + ' + g + ' Grams = ' + kg + ' Kilograms ' + g + ' Grams.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['The weight of a third-grade elementary school student (about 30 units)', 'kilograms (kg)', 'grams (g)', 'millimetre (mm)', 'Millilitres (mL)'],
        ['Weight of one strawberry (about 20 units)', 'grams (g)', 'kilograms (kg)', 'Litres (L)', 'Metre (m)'],
        ['One pack of family-sized white rice (5 units)', 'kilograms (kg)', 'grams (g)', 'Centimetre (cm)', 'Millilitres (mL)'],
        ['Weight of a pencil (approximately 8 units)', 'grams (g)', 'kilograms (kg)', 'Litres (L)', 'kilometres (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" Which weight unit is best used inside the parentheses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Lighter items (strawberries, pencils, cookies) use grams (g); Heavier objects (body weight, rice bags, watermelons) use kilograms (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' Kilograms') : (Math.floor(g / 1000) + ' Kilograms ' + (g % 1000) + ' Grams');
      return H.mkQ(1, 'Looking at the attached 5 kg scale (each small compartment represents 100 g), how much does this bag of fruit weigh?',
        lbl, [(g / 100) + ' Kilograms', (Math.floor(g / 1000) + 1) + ' Kilograms', g + ' Kilograms'],
        'The needle is pointing ' + lbl + ' (That is ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Each packet of flour weighs heavily ' + packG + ' Grams, how many bags of such flour totally weigh exactly 1 kilogram?',
        cnt + ' Bag', [(cnt * 2) + ' Bag', (cnt + 1) + ' Bag', '10 packs'],
        '1 kilogram = 1,000 grams; 1 000 ÷ ' + packG + ' = ' + cnt + ' Bag.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Each apple weighs ' + g + ' Defeated, ' + n + ' How many grams does an apple, weighing the same weight, weigh in total?',
        tot + ' Grams', [(tot + g) + ' Grams', (g + n) + ' Grams', (tot - g) + ' Grams'],
        g + ' × ' + n + ' = ' + tot + ' Grams.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'A bag of sugar weighs ' + a + ' Grams, one bag of salt weighs ' + b + ' Grams, how many kilograms and grams do the two packs weigh in total?',
        '1 kilogram ' + (tot - 1000) + ' Grams', ['1 kilogram ' + tot + ' Grams', '2 kilograms ' + (tot - 1000) + ' Grams', (tot - 1000) + ' Grams'],
        a + ' + ' + b + ' = ' + tot + ' Grams = 1 kilogram ' + (tot - 1000) + ' Grams.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'A 1-kilogram bag of red beans, use ' + sub + ' After cooking red bean paste, how many grams are left?',
        rem + ' Grams', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' Grams', (rem - 100) + ' Grams', (1000 + sub) + ' Grams'],
        '1 000 − ' + sub + ' = ' + rem + ' Grams.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Comparing "1 kilogram of iron" and "1,000 grams of cotton," which is heavier?',
        'Both weigh the same', ['1 kilogram of iron is heavier', '1,000 grams of cotton is heavier', 'Cannot be compared to others'],
        '1 kilogram = 1,000 grams, and whether the material is iron or cotton, the weight is exactly the same!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'How many grams is "half a kilogram" of pork?',
        '500 grams', ['50 grams', '5 grams', '250 grams'],
        '1 kilogram = 1,000 grams, half kilogram = 500 grams.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' Kilograms ' + g + ' How many grams is "grams"? (Be careful not to add 0 to the hundreds place!) )',
        tot + ' Grams', [(kg * 100 + g) + ' Grams', (kg * 1000 + g * 10) + ' Grams', (kg + g) + ' Grams'],
        kg + ' Kilogram = ' + (kg * 1000) + ' Gram, add ' + g + ' Grams = ' + tot + ' (Do not omit the 0 change in the hundreds place.) ' + (kg * 100 + g) + ' Gram! )。',
        { mode: 'fill', trap: 'Kilogram (gram) omission in hundreds is 0' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'A basket of oranges weighs one basket after another ' + tot + ' grams, known to weigh the empty fruit basket ' + basket + ' Grams, how much is the net weight of this basket of oranges?',
        net + ' Grams', [(tot + basket) + ' Grams', tot + ' Grams', (net - basket) + ' Grams'],
        'Net weight = total basket weight - empty basket weight = ' + tot + ' − ' + basket + ' = ' + net + ' Grams.',
        { mode: 'fill', trap: 'Weigh the container and find the net weight' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Weigh one heavily ' + known + ' A gram of watermelon and a bunch of grapes are placed together on the scale with the illustration (100 g per small compartment), and the scale shows the total weight. How much does this string of grapes weigh?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Read the total weight from the scale = ' + totG + ' g； Grape weight = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'After reading the scale, subtract known objects' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Arrange "2 kg 40 grams, 2,400 grams, 3 kilograms, 980 grams" from light to heavy (points awarded only if all are correct):',
        '980 grams < 2 kilograms 40 grams < 2,400 grams < 3 kilograms',
        ['980 grams < 2,400 grams < 2 kilograms 40 grams < 3 kilograms', '3 kg < 2 kg 40 g < 980 g < 2,400 grams', '2 kilograms 40 grams < 980 grams < 2,400 grams < 3 kilograms'],
        'Whole gram comparison: 980 g < 2,040 g < 2,400 g < 3,000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) is less than 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'A single tote bag can only hold at most weight ' + limitKg + ' kilograms. Take ' + n + ' Each box weighs a lot ' + boxG + ' If you put grams of cookies inside, will the eco-friendly bag be overweight? If it\'s overweight, how much more can you put in?',
        'It\'ll be overweight, overweight ' + (totG - limitKg * 1000) + ' Grams',
        ['It won\'t be overweight, and you can add an extra 250 grams', 'Exactly equal to 2 kilograms', 'Will be overweight, 450 grams'],
        '5 × 450 = 2,250 grams > 2,000 grams (2 kilograms), overweight 2,250 - 2,000 = 250 grams!',
        { mode: 'mc', trap: 'Weight limits must be standardized to grams' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Package A weighs 1 kilogram and 250 grams, which is "lighter" than package B. ' + diff + ' Grams. How much does a package B weigh?',
        b + ' Grams', [(a - diff) + ' Grams', (b + 100) + ' Grams', (a + 1000) + ' Grams'],
        'If A is lighter, meaning B is heavier, add: 1,250 + ' + diff + ' = ' + b + ' (See \'light\'—do not mistakenly subtract it!) )。',
        { mode: 'fill', trap: 'Reverse comparison: Avoid the minor and increase the price' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Listing application problems) One box of apples in a gift box is shared ' + n + ' Apples of the same size, weighing the same weight in the box ' + tot + ' Grams. Already known to be empty gift boxes and heavy ' + box + ' Grams, how much does each apple weigh on average? (Must be listed in parentheses)',
        each + ' Grams', [Math.round(tot / n) + ' Grams', (tot - box) + ' Grams', (each + 20) + ' Grams'],
        'Horizontal: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' grams (don\'t forget to remove the weight of the empty box directly!) )。',
        { mode: 'word', trap: 'Empty boxes are reduced first, then divided evenly (parentheses must be added).' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Thinking question) The scale shows that the weight of 1 watermelon is exactly equal to the weight of 4 identical apples. If each apple weighs ' + apple + ' Grams, so how much do 1 watermelon and 2 apples weigh in total?',
        tot + ' Grams', [melon + ' Grams', (apple * 5) + ' Grams', (apple * 8) + ' Grams'],
        'Weight of 1 watermelon + 2 apples = 4 + 2 = 6 apples: ' + apple + ' × 6 = ' + tot + ' Gram!',
        { mode: 'word', trap: 'Substitute for the total weight' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Put "' + d + ' Yuan ' + c + ' "角" is written in the common pricing format of Hong Kong shops (two decimal places):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 jiao = 10 cents = $0.10, hence ' + d + ' Yuan ' + c + ' Corner writing ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Stationery price tags read "$."' + d + '.' + c + ' 0", which is how many yuan and jiao are there?',
        d + ' Yuan ' + c + ' Horn', [d + ' Yuan ' + (c * 10) + ' Horn', c + ' Yuan ' + d + ' Horn', d + ' Yuan ' + c + ' Immortal'],
        'The first decimal place represents the \'angle\' (hao), hence ' + d + ' Yuan ' + c + ' Horn.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'A ballpoint pen for sale ' + d1 + ' Yuan ' + c1 + ' Jiao, a single ledger for sale ' + d2 + ' Yuan ' + c2 + ' How much do you need to pay in total?',
        tot.toFixed(1) + ' Yuan', [H.rd(tot + 1, 1).toFixed(1) + ' Yuan', H.rd(tot - 1, 1).toFixed(1) + ' Yuan', H.rd(tot + 0.2, 1).toFixed(1) + ' Yuan'],
        'Addition of element-to-element and angle-to-angle: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' Yuan.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Calculate: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' Angle + ' + c2 + ' Angle = ' + (c1 + c2) + ' Jiao (advance 1 yuan remaining). ' + (c1 + c2 - 10) + ' Angle), total $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Calculate: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' The horns are not enough to subtract ' + c2 + ' Corner, then subtract 1 yuan from the yuan position to get 10 jiao: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'How many "5 dimes ($0.50)" coins add up to exactly equal the amount ' + dollars + ' Yuan?',
        (dollars * 2) + ' One', [dollars + ' One', (dollars * 5) + ' One', (dollars * 10) + ' One'],
        '2 5 jiao = 1 yuan, so ' + dollars + ' Yuan needs ' + dollars + ' × 2 = ' + (dollars * 2) + ' A 5 dime.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'One piece ' + note + ' Yuan and Hong Kong dollars banknotes can be exchanged for exactly how many notes ' + small + ' Yuan banknotes?',
        cnt + ' Zhang', [(cnt * 2) + ' Zhang', (cnt + 1) + ' Zhang', (cnt - 1) + ' Zhang'],
        note + ' ÷ ' + small + ' = ' + cnt + ' Zhang.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'I have it in my wallet ' + n5 + ' Each for 5 NTD, ' + n2 + ' 2 yuan and sum ' + n50c + ' How many yuan are there in 5 jiao coins?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Buy a storybook for $' + price.toFixed(2) + ', how much should be recovered when paying a 50-dollar bill?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'The same model water bottle is sold at Store A for $' + p1.toFixed(2) + ', sold at Store B for $' + p2.toFixed(2) + ' 。 How much cheaper is Store B compared to Store A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Among the legal currency currently in circulation in Hong Kong, which of the following denominations does not exist?',
        '3 yuan', ['2 yuan', '5 jiao', '10 yuan'],
        'Coins in circulation in Hong Kong come in denominations of 1 jiao, 2 jiao, 5 jiao, 1 dollar, 2 yuan, 5 yuan, and 10 yuan; there is no 3 yuan coin.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Xiao Qing bought an egg tart $' + a.toFixed(2) + ', juice $' + b.toFixed(2) + ' And bread $' + c.toFixed(2) + ' How much must be paid in total?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Buy a backpack for $' + price.toFixed(2) + ', pay a 100-dollar bill, how much should you recover? (Be careful not to borrow yuan as a corner to step down!) )',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Write $100 as $100.00, and return 1 to the unit bit: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Do not miscalculate $.) ' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Whole minus yuan and jiao forgets 1 yuan' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'One art book for sale ' + a + ' NT$, a box of colored pens sold for $' + b.toFixed(2) + ', how much do the two items sell for in total?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' Yuan means $' + a + '.00, add the decimal points aligned: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'The integer and the decimal point of the horn are not aligned' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'A toy model sells for $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' Now it\'s only $' + have.toFixed(2) + ', how much does he still owe to buy it?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Still owed = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Yuan Jiao abdicated and requested repayment' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Snack bar price list: sandwich $12.80, hot chocolate $9.50, salad $25.00. Xiao Long only bought one sandwich and one cup of hot chocolate. How much did he have to pay in total?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Salad prices are superfluous information; total price = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Unnecessary information on the price list is distracting' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Put "' + d + ' Yuan ' + c + ' When \'角\' was written as a price tag, Xiao Ming wrote \'$\'' + d + '.0' + c + ' Is writing it like this correct? What should be written correctly?',
        'No, it should be written as $' + d + '.' + c + '0',
        ['That\'s right, it\'s $' + d + '.0' + c, 'No, it should be written as $' + d + '.00' + c, 'No, it should be written as $0. ' + d + c],
        c + ' Angle = ' + (c * 10) + ' 仙 should be written in the tenth place as $' + d + '.' + c + '0($' + d + '.0' + c + ' Yes ' + c + ' Immortal! )。',
        { mode: 'mc', trap: 'Yuan Jiao is mistakenly written as Yuan Xian ($X.0Y vs $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Buying stationery costs $' + price.toFixed(2) + ' Jiaxin paid two 20-dollar bills. How much should she recover?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Two 20 NTD bills total $40.00; recovery = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'The total payment amount for multiple banknotes is calculated' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Write out the problem with an equation) Supermarket promotion: \'Get $5 off when you spend $50.\' If your mother buys $28.50 worth of fruit and $26.80 worth of fresh milk, and pays a 100-dollar bill, how much should she get back? (Must be listed in parentheses)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Horizontal: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Full amount deduction and full 100 NTD decimal refund' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Write out the word problems) Each box of chocolates is sold for $' + p.toFixed(2) + ' Dad bought 2 boxes and paid a 50-dollar bill. How much should he get back?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 boxes cost $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + ' ； Recover $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Two items of the same price are combined and reclaimed' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Observe the two straight lines A and B in the diagram. What is their relationship with each other?',
        'Parallel to each other (a set of parallel lines)', ['Perpendicular to each other', 'will intersect in an acute angle', 'Curved lines'],
        'Lines A and B never intersect no matter how they extend toward each end, and their vertical distances are equal everywhere; they form a set of parallel lines.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'In the diagram, two lines intersect to form a right angle (90°). What are these two lines called?',
        'Vertical lines (perpendicular to each other)', ['Parallel lines (parallel to each other)', 'Curves', 'Arc'],
        'Two lines that intersect at right angles are called \'vertical lines\'; Only lines that never intersect are called \'parallel lines.\'',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'On the same plane, which of the following is the most accurate definition of \'a set of parallel lines\'?',
        'Two lines never intersect, and the vertical distance between them is equal everywhere',
        ['As long as two line segments do not currently meet, they are parallel', 'Two line segments must be exactly the same length', 'Two straight lines that must be placed horizontally'],
        'The key to parallel lines lies in "infinitely extending and never intersecting" and "vertical distances equal everywhere," with no length or limitation and must be horizontal.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Two straight MTR tracks', 'Two straight edges above and below the ruler', 'White vertical stripes on the crosswalk', 'The rectangular blackboard has two borders above and below']);
      return H.mkQ(1, 'Which of the following life examples best represents a "parallel line"?',
        good, ['Two blades of scissors spread open', 'The clock\'s hour and minute hands at 3 o\'clock', 'Two strokes of the English letter "V."'],
        good + ' The distances between are equal everywhere and do not intersect, which is an example of parallel lines.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'How many pairs of parallel opposite sides are there in a rectangle?',
        '2 sets', ['1 set', '4 sets', '0 groups'],
        'The rectangle has one set of "top and bottom" and one set of "left and right," totaling two pairs of parallel opposite sides.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Looking at the trapezium in the diagram, how many pairs of parallel edges does it have? Which two are they?',
        'Only one set (top A and bottom C)', ['There are 2 groups (A and C, and B and D)', 'There are 4 groups', 'There are no parallel sides'],
        'A trapezium has only one pair of opposite sides parallel (A // C); The two legs B and D extend upward and eventually intersect.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'How many sets of parallel sides can a triangle have?',
        '0 sets (no parallel edges)', ['1 set', '2 sets', '3 sets'],
        'Any two sides of a triangle will intersect at the vertex, so there can never be parallel sides!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'How many pairs of parallel opposite sides does a regular hexagon have?',
        '3 sets', ['2 sets', '6 sets', '1 set'],
        'The six sides of a regular hexagon are paired opposite each other and parallel, totaling 6 ÷ 2 = 3 sets of parallel lines.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Line A and line B are parallel to each other. If the vertical distance between the two lines is measured at the left end, ' + d + ' cm, then after moving 20 cm to the right, what is the vertical distance between the two lines in cm?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'The parallel lines are always equidistant from each other, and no matter how far you move to the right, the vertical distance remains the same ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'To accurately draw a parallel line to a known line, which set of geometric tools is usually used with sliding?',
        'A ruler and a square triangle', ['All it takes is a compass', 'Just one piece of eraser', 'Just a protractor'],
        'Slide a right angle edge of the triangle ruler close to the ruler to accurately draw parallel lines.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'In standard printed uppercase letters, which of the following letters contains a set of "parallel lines"?',
        good, ['L', 'T', 'V'],
        'Alphabet ' + good + ' Contains parallel strokes; L and T are only perpendicular lines, while V intersects on both sides.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Two straight lines slanted 45° upward to the right, with equal distances everywhere. Are they parallel lines?',
        'Yes, parallel lines can be horizontal, vertical, or in any slanting direction',
        ['No, parallel lines must be horizontal lines', 'No, the diagonal line is definitely not parallel', 'Only vertical lines are considered parallel lines'],
        'As long as they never intersect on the same plane, any direction (horizontal, vertical, diagonal) can be parallel!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Look at the two green line segments in the attached image. They are not intersecting now. Are they parallel lines? Why?',
        'No, because the distance between the two sides gradually narrows, and as it extends to the right, they inevitably intersect',
        ['Yes, because the two lines in the diagram do not meet', 'Yes, because they are all straight lines', 'Impossible to determine'],
        'To determine whether they are parallel, you must look at whether they intersect after \'infinite extension\'! the diagram shows that the left is wide on the left and narrow on the right; extension must intersect and are not parallel lines!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'The short-term segment currently does not intersect and is mistaken for a parallel line' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Line segment A is 3 cm long, line segment B is 10 cm long, and the two line segments are placed horizontally and 4 cm apart. Are they parallel to each other?',
        'Parallel to each other (parallelism is independent of segment length)', ['Not parallel because the lengths are not equal', 'Not parallel, because it\'s too short', 'It can only be considered vertical'],
        'Parallelism only depends on whether the directions are consistent and whether they never intersect after extension; it has nothing to do with the lengths of the two segments themselves!',
        { mode: 'mc', trap: 'Mistakenly thinking that parallel line segments must be equal in length' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'On the same plane, line A is perpendicular to line C, and line B is also perpendicular to line C (A and B are different lines). What is the relationship between line A and line B?',
        'Parallel to each other', ['Perpendicular to each other', 'Intersecting to form an acute angle', 'There was no connection at all'],
        'In the same plane, two lines perpendicular to the same straight line must be "parallel" to each other (for example, both straight legs of a ladder are perpendicular to the crossbar).',
        { mode: 'mc', trap: 'Two lines and perpendicular to the third line must be parallel to each other' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'The vertical distance between two parallel lines is ' + d + ' cm。 If you draw a "diagonal segment" between two parallel lines to connect them, what must the length of this diagonal segment be?',
        'Greater than ' + d + ' cm', ['Equal ' + d + ' cm', 'Less than ' + d + ' cm', 'It must be ' + (d * 2) + ' cm'],
        'The "shortest vertical segment" between two parallel lines means that any diagonally connected segment must be a greater distance than the vertical one ' + d + ' cm longer!',
        { mode: 'mc', trap: 'The perpendicular segments between parallel lines are the shortest' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'In the capital letter "E," the upper, middle, and lower horizontal line segments are parallel to each other. How many pairs of parallel lines can they be combined with?',
        '3 pairs (top with medium, middle with bottom, top with bottom)', ['1 pair', '2 pairs', '6 pairs'],
        'Three parallel straight lines pair up: 1st and 2nd, 2nd and 3rd, 1st and 3rd, a total of 3 pairs!',
        { mode: 'mc', trap: 'Three parallel lines can be paired into three pairs instead of two' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Between two horizontal parallel lines, draw three vertical segments connecting the upper and lower lines. What is the relationship between the length and position of these three vertical segments?',
        'The lengths are exactly equal and parallel to each other',
        ['The lengths vary, but they are parallel to each other', 'They are equal in length, but intersect with each other', 'Only the middle one is the longest'],
        'Parallel lines are always equidistant and parallel to the line segments perpendicular to the baseline, so the three vertical line segments are both equal in length and parallel to each other!',
        { mode: 'mc', trap: 'All perpendicular segments between parallel lines are equal in length and parallel' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Thinking question) On the same plane, if two sets of parallel lines in different directions are intersected and stacked together, which shape must the quadrilateral enclosed in the middle be?',
        'Parallelogram', ['Trapezium', 'Square', 'Triangle'],
        'The quadrilateral formed by the enclosing quadrilateral happens to have "two pairs of opposite sides parallel," so it must be a parallelogram (if the two sets are perpendicular, it is either a rectangle or a square, but it is still a parallelogram)!',
        { mode: 'mc', trap: 'When two parallel lines intersect, a parallelogram is formed' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Thinking question) In a regular pentagon, how many sets of sides are parallel to each other? (Be careful of regular odd sides!) )',
        '0 sets (no parallel edges)', ['1 set', '2 sets', '5 sets'],
        'Only regular \'even\' polygons (regular quadrilateral, regular hexagon, regular octagon...) ) have parallel opposite sides; A regular pentagon has no two parallel sides!',
        { mode: 'mc', trap: 'A regular odd polygon has no parallel opposite sides' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Regarding the parallelogram, which of the following is a necessary property?',
        'There are two sets of opposite sides that are parallel and have equal lengths',
        ['Only one pair of opposite sides is parallel', 'All four edges must be equal', 'All four corners must be right angles'],
        'A parallelogram has two sets of opposite sides that are parallel and equal, and opposite angles are equal; but it does not necessarily have right angles or congruent quadrilaterals.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'If a quadrilateral has only one pair of opposite sides parallel, what shape is it called?',
        'Trapezium', ['Parallelogram', 'Rectangle', 'Square'],
        'Only one quadrilateral with opposite sides parallel is a trapezium.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'A parallelogram has two adjacent sides of different lengths ' + a + ' cm and ' + b + ' cm, how long are the other two sides in cm?',
        a + ' cm and ' + b + ' cm', [a + ' cm and ' + a + ' cm', b + ' cm and ' + b + ' cm', (a + b) + ' cm and ' + b + ' cm'],
        'The opposite sides of a parallelogram are equal, so the two opposite sides remain respectively ' + a + ' cm and ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'The adjacent sides of a parallelogram are each of different lengths ' + a + ' centimetres and ' + b + ' Centimetres, what is the total length (perimeter) of its four sides in centimetres?',
        p + ' Centimetres', [(a + b) + ' Centimetres', (a * b) + ' Centimetres', (2 * a + b) + ' Centimetres'],
        'Opposite sides equal, total length = (' + a + ' + ' + b + ') × 2 = ' + p + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'How many right angles are there in a "right trapezium"?',
        '2', ['1', '3', '4'],
        'The upper and lower bases of a trapezium are parallel. If one waist is perpendicular to the base, it must form a right angle to each base, totaling two right angles!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Besides having only one pair of parallel opposite sides, what other special properties does the "isosceles trapezium" have?',
        'The two non-parallel waists are equal in length', ['The upper and lower sole lengths are equal', 'All four sides are equal', 'All four angles are right angles'],
        'The two diagonal girdles of an isosceles trapezium are equal in length (but the upper and lower bases must not be equal, otherwise they become parallelograms!). )。', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'According to the classification of primary school mathematics in Hong Kong, which type of quadrilateral belongs to?',
        'Both rectangles and squares belong to parallelograms',
        ['Only diagonal shapes are considered parallelograms; rectangles do not', 'The trapezium is a parallelogram', 'Only squares count; rectangles do not'],
        'Both rectangles and squares have two pairs of opposite sides parallel, so they fully meet the definition of a parallelogram!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Xiaoming wants to use 4 straws to form a parallelogram. Which set of straws can be used to form a parallelogram?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'The opposite sides of a parallelogram must be equal, so the four straws must be two pairs of equal lengths (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'If you want to build an "isosceles trapezium," which of the following side lengths is most suitable?',
        'Upper sole 5 cm, bottom sole 9 cm, both waists 6 cm',
        ['7 cm for the upper sole, 7 cm for the bottom, and 6 cm each for both waists', 'All four sides are 6 cm thick', 'Upper sole 5 cm, lower sole 9 cm, both waists 4 cm and 7 cm'],
        'An isosceles trapezium must have \'equal waists\' and \'equal lengths between the top and bottom bases\' (if both bases are 7 cm, it forms a parallelogram!). )。', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'In a trapezium, what is the pair of parallel opposite sides called?',
        'Upper and lower soles', ['Two waists', 'Diagonal', 'High and hypotenuse'],
        'The parallel sides of a trapezium are the "top base" and the "bottom base" (even if the trapezium is placed horizontally, the parallel opposite sides are still the top and bottom bases!). )。', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Retractable iron gates and clothes racks are often designed as a \'parallelogram\' grid. What characteristics of parallelograms are utilized?',
        'Easily pulled and deformed (lacks stability)', ['Absolutely no deformation (stable)', 'There is only one set of parallel edges', 'The four corners are fixed as right angles'],
        'Triangles are stable and not easily deformed; Parallelograms are easy to move and retract and deform, making them suitable for retractable gates.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'How many sides and angles do parallelograms and trapeziums have?',
        '4 edges, 4 corners', ['3 edges, 3 corners', '4 edges, 2 corners', '5 edges, 5 corners'],
        'Both belong to quadrilaterals, each with 4 straight sides and 4 angles.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'A rectangle is encircled on the nail board (5 blocks long on the top base, 5 squares on the bottom base). If you only stretch the rubber band in the upper right corner 2 squares to the right (making it 7 squares on the top bottom and 5 squares on the bottom base), what kind of quadrilateral does it become?',
        'A right-angled trapezium', ['Parallelogram', 'Square', 'Rhombus'],
        'The bottom and bottom remain parallel but no longer equal in length (7 ≠ 5), and the left side retains two right angles, thus forming a "right-angle trapezium"!',
        { mode: 'mc', trap: 'The pegboard pulls on a single vertex to turn the parallelogram into a trapezium' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'How many right angles can a trapezium have at most?',
        '2', ['1', '3', '4'],
        'If a quadrilateral has 3 right angles, the 4th angle must also be a right angle, making it a rectangle (the two pairs of opposite sides are parallel, no longer trapezoidal!). )。 Therefore, a trapezium has at most 2 right angles!',
        { mode: 'mc', trap: 'A trapezium cannot have 3 or 4 right angles' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'How many sides of a trapezium can have at most equal lengths?',
        '3 items', ['2 items', '4 points', '0 bars'],
        'If all four sides are equal, it is a diamond/square (two pairs of parallel sides, not a trapezium); But an isosceles trapezium with "top base = left waist = right waist" can have three equal sides!',
        { mode: 'mc', trap: 'A trapezium has up to 3 equal sides (4 sides form a diamond).' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Rotate a trapezium 90° horizontally so that the opposite sides parallel become the left and right sides. Is it still a trapezium?',
        'Yes, the shape of the shape does not change depending on the rotation direction', ['No, the parallel sides of a trapezium must be at the top and bottom', 'Become parallelograms', 'Turns into a rectangle'],
        'As long as only one pair of opposite sides is parallel, no matter what angle the rotation takes, it remains trapezoidal!',
        { mode: 'mc', trap: 'The shape remains unchanged after rotation' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'If you push a rectangular frame at an angle and turn it into a regular parallelogram, what changes occur in the lengths of its four sides and the four corners?',
        'The lengths of the four sides remain unchanged; The four right angles become two acute angles and two obtuse angles',
        ['The four sides become shorter; The four angles remain right angles', 'The opposite sides are no longer equal; They become trapezoidal', 'Four sides lengthen; Two right angles appear'],
        'The frame side lengths remain unchanged, so the opposite sides remain equal and parallel; but the four 90° angles become two acute angles and two obtuse angles.',
        { mode: 'mc', trap: 'The frame is angled while the side length remains unchanged but the angle changes' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Among the "squares, rectangles, regular parallelograms, right trapeziums, and isosceles trapeziums," how many shapes have "two pairs of opposite sides parallel"? (Points awarded only if all pairs are paired)',
        '3 types (square, rectangle, general parallelogram)', ['1 type (only regular parallelograms)', '2 types (rectangular and square)', 'All 5 types are available'],
        'Both trapeziums have only one set of parallel sides; Squares, rectangles, and regular parallelograms have three types of parallelograms, each with two sets of parallel sides.',
        { mode: 'mc', trap: 'The quadrilateral family is classified as easily missing out on squares and rectangles' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Application problem) The upper base length of an isosceles trapezium ' + top + ' cm, lower base length ' + bot + ' cm, one waist length ' + leg + ' cm。 Is a 30 cm long ribbon wrapped around the outer edge of this isosceles trapezium? Is the ribbon enough? How much is left or missing?',
        'Enough, the rest ' + (30 - p) + ' cm', ['Not enough, owed ' + (30 - p) + ' cm', 'Enough, the rest ' + (30 - top - bot - leg) + ' cm', 'Just used up'],
        'Isosceles trapezium with both sides long ' + leg + ' cm, perimeter = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, remaining 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'For an isosceles trapezium, two more legs are added to find the perimeter' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Thinking question) Start from a top base ' + top + ' cm, bottom sole ' + bot + ' cm, left waist ' + leg + ' In a trapezium with centimetres, cut along the direction parallel to the left waist to divide a parallelogram and a triangle. How long is the base of this triangle in cm?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'The parallelogram formed has both the upper and lower bases ' + top + ' cm, so the remaining part of the original base (i.e., the base of the triangle) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'A trapezium divides the parallelogram and the relationship between the base of a triangle' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Looking at the three side lengths of the triangle in the diagram, what kind of triangle is this?',
        'Equilateral triangle', ['Scalene triangle', 'Right-angled triangle', 'Obtuse triangle'],
        'All three sides are long ' + s + ' cm (congruent on all three sides), so it is an equilateral triangle.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Looking at the side lengths of the attached triangle, what kind of triangle is this?',
        'Isosceles triangle', ['Equilateral triangle', 'Scalene triangle', 'Right-angled triangle'],
        'There are two edges of equal length (each ' + leg + ' cm), and the other is different, and is an isosceles triangle.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Looking at the diagram, this triangle has a right angle and the three sides have different lengths (6 cm, 8 cm, 10 cm). What is it called?',
        'Right-angled triangle', ['Equilateral triangle', 'Isosceles triangle', 'Isosceles right triangle'],
        'It has a right angle with unequal sides, making it a right triangle (non-isosceles).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'See the attached figure; this triangle has a right angle, and both sides of the right angle are long ' + s + ' cm。 What two triangular identities does it possess simultaneously?',
        'Isosceles right triangle (both isosceles and right triangle)',
        ['Equilateral right triangle', 'An equilateral right triangle', 'It\'s just an isosceles triangle, not a right triangle'],
        'A triangle with two equal sides and a right angle is called an isosceles right triangle.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'The length of one side of an equilateral triangle ' + s + ' Centimetres, what is its perimeter?',
        p + ' Centimetres', [(s * 4) + ' Centimetres', (s * 2) + ' Centimetres', (s + 3) + ' Centimetres'],
        'The three sides of an equilateral triangle are equal: ' + s + ' × 3 = ' + p + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Use a long one ' + p + ' A centimetre of wire perfectly forms an equilateral triangle. What is the length of its side, in cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Side length = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'The base length of an isosceles triangle ' + base + ' cm, one waist length ' + leg + ' cm, what is its perimeter in cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Both waists were affected ' + leg + ' cm, perimeter = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'The perimeter of an isosceles triangle is ' + p + ' cm, base edge length ' + base + ' cm, how long is each waist?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Waist length = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Bicycle frames and bridge steel frames often form "triangular" structures. What characteristics of triangles are utilized?',
        'Stable and resistant to deformation (stable)', ['It is easy to stretch and shorten', 'All three sides are always the same length', 'There must be right angles'],
        'Once the lengths of the three sides of a triangle are fixed, their shape cannot be changed, providing extremely high stability.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'What are the properties of the three interior angles of an equilateral triangle?',
        'All three angles are equal (all acute angles)', ['There is one right angle and two acute angles', 'There is one obtuse angle and two acute angles', 'The three corners are of different sizes'],
        'An equilateral triangle has three equal sides, and the triangles are also perfectly equal (all at 60° acute angles).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Which of the following sets of side lengths forms an "scalene triangle"?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7, and 9 have all three sides of different lengths, so they are scalene triangles.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'There are four straws on the table—4 cm, 7 cm, 7 cm, and 10 cm. If you want to pick three to form an isosceles triangle, how can you choose?',
        'Choose 7 cm, 7 cm, and 4 cm (or 7 cm, 7 cm, and 10 cm)',
        ['Choose 4 cm, 7 cm, and 10 cm', 'You can only build four branches together', 'Cannot be constructed into isosceles triangles'],
        'It must include two equal 7 cm waist lengths, paired with either 4 cm or 10 cm as the base (7+7>10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'According to the definition of mathematics classification for primary schools in Hong Kong, which of the following statements is "correct"?',
        'All equilateral triangles are isosceles',
        ['An equilateral triangle is not an isosceles triangle', 'All isosceles triangles are equilateral triangles', 'An equilateral triangle can be a right triangle'],
        'An isosceles triangle is defined as having "at least two sides equal." Since all three sides of an equilateral triangle are equal, it naturally satisfies "at least two sides are equal," so it must be an isosceles triangle!',
        { mode: 'mc', trap: 'The Hong Kong set includes definitions: equilateral belongs to isosceles' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'How many right angles can a triangle "at most"?',
        '1', ['2', '3', '0'],
        'If there are two right angles, the two edges will be parallel to each other and cannot intersect to form a third vertex (and the sum of the interior angles exceeds 180°), so there can be at most one right angle!',
        { mode: 'mc', trap: 'A triangle has at most one right angle' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Xiao Qing said, "I can draw an equilateral right triangle." Do you agree? Why?',
        'Disagree, the three angles of an equilateral triangle are equal (all acute angles), so there can be no right angles',
        ['Agreed, straightening an equilateral triangle gives you a right angle', 'Agreed, cutting a square in half makes an equilateral right triangle', 'Disagree, equilateral triangles have obtuse angles'],
        'Cutting half of a square is an "isosceles" right triangle (the hypotenuse is longer than the right angle), definitely not an equilateral right triangle! An equilateral triangle must have all three angles at 60° acute angles!',
        { mode: 'mc', trap: 'An isosceles right angle is mistaken for an equilateral right angle' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Which set of straws of the following lengths "can\'t" form a triangle? (Pay attention to the sum of the two short sides!) )',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8. The two short sides combined still don\'t reach the longest side, so they can\'t be closed to form a triangle!',
        { mode: 'mc', trap: 'The sum of the two short sides must be greater than the third side' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'If you connect three straws of 4 cm, 5 cm, and 9 cm in length, end to end, can they form a triangle?',
        'No, because 4 + 5 = 9 will only stack into a straight line',
        ['Yes, it can be enclosed into an unequal triangle', 'Yes, form a right triangle', 'Yes, form an isosceles triangle'],
        'The sum of the two short sides must be "strictly greater than" the third side (4 + 5 = 9 can only be flattened and stacked into a straight line, not a triangle!). )。',
        { mode: 'mc', trap: 'The sum of the two short sides equals the third side, yet it still cannot form a triangle' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'An isosceles triangle has two sides measuring 3 cm and 7 cm respectively. What is the perimeter of this isosceles triangle? (Carefully verify whether it can be enclosed!) )',
        '17 cm', ['13 cm', '13 cm or 17 cm is fine', '10 cm'],
        'If the waist is 3 cm: 3 + 3 = 6 < 7 circumferences do not form a triangle! Therefore, the waist must be 7 cm, with three sides being 7, 7, 3, and the perimeter = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'To find the perimeter of both sides of an isosceles triangle, a three-sided inequality must be used to sift out false solutions' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Write a word problem) Make a strip exactly the length of each side ' + sqS + ' cm The iron wire of a square is taken apart and rearranged to form an equilateral triangle. What is the length of the side in cm of this equilateral triangle?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Total length of wire = ' + sqS + ' × 4 = ' + p + ' cm； Equilateral triangle side length = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Perimeter conservation transforms across shapes' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Discussion question) The envelope contains a triangle with only an "acute angle." Which type of triangle could this be about?',
        'Acute, right, or obtuse triangles are possible',
        ['It must be an acute triangle', 'It must be an equilateral triangle', 'It definitely isn\'t an obtuse triangle'],
        'Every triangle has at least 2 acute angles! So exposing just one acute angle alone cannot determine the other two angles; all three types of triangles are possible!',
        { mode: 'mc', trap: 'Any triangle has at least two acute angles' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['School gate', 'Playground', 'Library', 'Music room', 'Pavilion', 'The cafeteria', 'Viewing the Art Room', 'Auditorium', 'Garden'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'North'], [7, 'South'], [5, 'The East'], [3, 'West']]);
      return H.mkQ(1, 'Looking at the attached campus map, "' + m.items[pack[0]] + '" In "' + m.items[4] + ' Which direction is \'\'?',
        pack[1], ['North', 'South', 'The East', 'West'].filter(function (x) { return x !== pack[1]; }),
        'With this ' + m.items[4] + ' serving as the center, ' + m.items[pack[0]] + ' Located there ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'North'], [7, 'South'], [5, 'The East'], [3, 'West']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'See the attached image, located at "' + m.items[4] + '"\' [' + pack[1] + ' 】What is this place?',
        m.items[pack[0]], bads,
        'From ' + m.items[4] + ' Looking ahead ' + pack[1] + ' Exactly ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'On a standard map, if the top is \'North,\' then what directions are to the left and right?',
        'To the left is the west, to the right is the east', ['To the left is the east, to the right is the west', 'The left side is the south, the right side is the north', 'The left side is the north, the right side is the south'],
        'Standard map mnemonic: "Up north, down south, left west, right east."', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['The East', 'West'], ['West', 'The East'], ['North', 'South'], ['South', 'North']]);
      return H.mkQ(1, 'and "' + pack[0] + '" Which side is the completely opposite direction?"',
        pack[1], [pack[0], pack[0] === 'The East' || pack[0] === 'West' ? 'North' : 'The East', pack[0] === 'The East' || pack[0] === 'West' ? 'South' : 'West'],
        'East to west, south to north, so the opposite direction is ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Looking at the attached image, Xiaoming started from "' + m.items[0] + '" Set out, first walk east one block, then one square south. Where will he arrive?"',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (eastward) ' + m.items[1] + ' → (southbound) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Looking at the attached image, Xiao Qing starts from "' + m.items[6] + '" Set off, first walk north for 2 blocks, then east for 1 block. Where do you arrive?"',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' Two blocks north to arrive ' + m.items[0] + ', then go east 1 block to arrive ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Looking at the attached image, from "' + m.items[6] + '", walk along the edge of the grid (do not walk diagonally), and to reach "' + m.items[2] + ' Which of the following routes is correct?',
        'Go east 2 blocks and then north 2 blocks',
        ['Go west 2 blocks, then north 2 blocks', 'Go 2 blocks east then 2 blocks south', 'Go 1 block east then 2 blocks north'],
        m.items[6] + ' located at the lower left corner, ' + m.items[2] + ' In the upper right corner, you must move 2 tiles east and 2 blocks north.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'When using a compass outdoors to determine direction, which direction does the magnetic needle marked "N" always point to?',
        'North', ['South', 'The East', 'West'],
        'In English, N stands for North, S stands for South, E stands for East, and W stands for West.', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'On a grid map, each square represents the actual distance ' + stepM + ' metres. Ka Yan first walked north for 2 blocks, then east ' + (steps - 2) + ' How many metres did she walk in total?',
        dist + ' metres', [(stepM * 2) + ' metres', steps + ' metres', (dist + stepM) + ' metres'],
        'and left together ' + steps + ' Grid: ' + stepM + ' × ' + steps + ' = ' + dist + ' metres.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['North', 'East'], ['East', 'South'], ['South', 'West'], ['West', 'North']]);
      return H.mkQ(1, 'You were originally facing "' + pack[0] + ' After turning a right angle to the right, which direction do you now face?',
        pack[1] + ' Square', [pack[0] + ' Square', pack[1] === 'East' || pack[1] === 'West' ? 'South' : 'West', pack[1] === 'East' ? 'West' : 'The East'],
        'Turn right = turn 90° clockwise (North→E→South→West→North), by ' + pack[0] + ' and then turned to change direction ' + pack[1] + ' Square.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Looking at the attached image, "' + m.items[8] + '" In "' + m.items[2] + ' Which direction is \'\'?',
        'South', ['North', 'The East', 'West'],
        m.items[8] + ' Yes ' + m.items[2] + ' directly below , hence it is to the south.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Looking at the attached image, "' + m.items[3] + '" In "' + m.items[5] + ' Which direction is \'\'?',
        'West', ['The East', 'North', 'South'],
        m.items[3] + ' Yes ' + m.items[5] + ' is exactly to the left, so it is in the west.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Looking at the attached image, Zhihao starts from "' + m.items[0] + '" Set out, first walk east for 2 blocks, then south for 2 blocks, and finally walk west for 1 block." Where did he stop?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (East 2) ' + m.items[2] + ' → (South 2) ' + m.items[8] + ' → (West 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Three-step pivot tracking positioning' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Looking at the attached map, Xiaolang starts from a certain place, first heading east for 1 block, then south for 1 block, and finally reaches "' + m.items[5] + '"。 May I ask where he originally started from?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Backward pushing must proceed in reverse order: by ' + m.items[5] + ' Go north 1 block to arrive ' + m.items[2] + ', then move one square west to return to the starting point ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'The starting point must be reversed in reverse order' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'When Xiaoming starts school, he starts from home, first walking 300 metres north, then 200 metres eastward to reach the school. When he gets home from school, he takes the same route home. How should he walk?',
        'Start by walking 200 metres west, then 300 metres south',
        ['First, walk 300 metres south, then 200 metres west', 'Head east for 200 metres, then north for 300 metres', 'Start by walking 300 metres west, then 200 metres south'],
        'To return the same route, you must "first take the back section then the front" and "each section heads in opposite directions": first go 200 metres west, then 300 metres south!',
        { mode: 'mc', trap: 'On the return trip, I forgot to reverse the order' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Yes ' + pl[1] + ' 400 metres directly south. May I ask? ' + pl[1] + ' Yes ' + pl[0] + ' Which direction should you go in?',
        'Due north', ['Due south', 'Due east', 'Due west'],
        'The directions of subject-object reversal are taken oppositely: ' + pl[1] + ' Yes ' + pl[0] + ' Due north.',
        { mode: 'mc', trap: 'Observation reference points swap directions and reverse' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'When you stand facing "south," which direction is your [left] side in? (Be careful not to recite it with left west, right east!) )',
        'The East', ['West', 'North', 'South'],
        '"Left West, Right East" only applies when facing north! When facing south, the body rotates 180°, turning left to the east and right to the west!',
        { mode: 'mc', trap: 'Facing south, mistakenly applying \'left west\' to \'right east\'' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'The robot starts from the starting point, first moving 4 blocks north, then 3 blocks east, then 4 blocks south. It must return directly to the starting point. How should it finally proceed?',
        'Go 3 tiles west', ['Go east 3 tiles', 'Go 4 tiles south', 'Go north 4 tiles'],
        'The four blocks north and four blocks south cancel each other out, and are currently located 3 blocks directly east of the starting point, so walking 3 blocks west will return to the starting point!',
        { mode: 'mc', trap: 'After canceling north and south, find the starting vector' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Word problem) On a straight east-west waterfront promenade, Xiao Xuan starts from the pier and first jogs eastward ' + e + ' metres, then turn and run west ' + w + ' metres. How far is he from the pier now? On which side of the pier?',
        'Distance from the pier ' + net + ' metres, east of the pier',
        ['Distance from the pier ' + (e + w) + ' metres, east of the pier', 'Distance from the pier ' + net + ' metres, west of the pier', '200 metres from the pier, to the west of the pier'],
        'and first went east ' + e + ' Mi turned back west ' + w + ' metres, net displacement = ' + e + ' − ' + w + ' = ' + net + ' metres, still east of the pier (note the question is \'how far is from the pier?\' and how far did you run 700 metres!) )。',
        { mode: 'mc', trap: 'Distinguishing between \'distance from the starting point\' and \'total distance traveled\'' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Word problem) Look at the diagram. Each adjacent square represents 40 metres (diagonal walking is not allowed). Xiaoqing wants to start from "' + m.items[0] + '" Walking to "' + m.items[8] + '", along the way, you must first pass through "' + m.items[4] + '" Retrieve items." How many blocks does she have to go at minimum? How many metres in total?',
        'At least 4 blocks, totaling 160 metres', ['At least 2 tiles, totaling 80 metres', 'At least 3 blocks, totaling 120 metres', 'Minimum 5 tiles, total 200 metres'],
        'From the upper left to the center, at least 2 blocks (1 east, 1 south), and from the center to the lower right, at least 2 squares (1 east, 1 south), totaling 4 squares = 4 × 40 = 160 metres.',
        { mode: 'word', svg: m.svg, trap: 'Grid Manhattan minimum steps converted to metres' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['Apple', 'Orange', 'Bananas', 'Grapes', 'Watermelon', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Number of people', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Looking at the attached stick-shaped chart (one grid represents one person), my favorite food is "' + b.cats[idx] + ' How many students are there in this category?',
        b.vals[idx] + ' People', [(b.vals[idx] + 1) + ' People', (b.vals[idx] - 1) + ' People', (b.vals[idx] * 2) + ' People'],
        b.cats[idx] + ' The height of the column is aligned ' + b.vals[idx] + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Looking at the attached bar chart (one panel represents 2 people), I like "' + b.cats[idx] + ' How many people are there in the first place?',
        b.vals[idx] + ' People', [(b.vals[idx] / 2) + ' People', (b.vals[idx] + 2) + ' People', (b.vals[idx] - 2) + ' People'],
        'Each square on the vertical axis represents 2 people, ' + b.cats[idx] + ' occupying the majority ' + (b.vals[idx] / 2) + ' Grid = ' + b.vals[idx] + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Looking at the attached stick chart (one panel representing 5 people), I like "' + b.cats[idx] + ' How many people are there in the first place?',
        b.vals[idx] + ' People', [(b.vals[idx] / 5) + ' People', (b.vals[idx] + 5) + ' People', (b.vals[idx] - 5) + ' People'],
        'Each square represents 5 people, hence ' + b.cats[idx] + ' Yes ' + b.vals[idx] + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Observing the bar chart in the attached figure, how many people does each "1 square" on the vertical axis represent?',
        step + ' People', [step === 1 ? '2 people' : '1 person', step === 5 ? '10 people' : '5 people', (step * 4) + ' People'],
        'Observe how the vertical axis jumps from 0 to the first grid ' + step + ', so each cell represents ' + step + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'According to the diagram, which fruit is most popular among classmates?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' The rod is the highest (' + mx + ' people), and therefore the most popular.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'According to the attached chart, which fruit is the least chosen by students?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' The rod is the shortest (' + mn + ' person).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'According to the attached map, how many students were interviewed in this survey in total?',
        tot + ' Position', [(tot - b.vals[0]) + ' Position', (tot + step) + ' Position', (tot / step) + ' Position'],
        'Add up the number of people in four groups: ' + b.vals.join(' + ') + ' = ' + tot + ' Position.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'According to the attached chart, how much difference does the most and least favorite fruits differ?',
        (mx - mn) + ' People', [(mx + mn) + ' People', mx + ' People', ((mx - mn) / step) + ' People'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'On a bar chart where "one cell represents 5 books," you need to represent it ' + val + ' For this storybook, how many columns should be drawn?',
        grids + ' Pattern', [val + ' Pattern', (grids + 1) + ' Pattern', (grids * 2) + ' Pattern'],
        val + ' ÷ 5 = ' + grids + ' Pattern.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'According to the attached image, likes "' + b.cats[0] + '" and "' + b.cats[1] + ' How many students are there in total?',
        sum + ' People', [Math.abs(b.vals[0] - b.vals[1]) + ' People', (sum + 5) + ' People', (b.vals[2] + b.vals[3]) + ' People'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' People.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'To create a complete bar diagram, you must include the title, category name, vertical axis scales, and what should the "width" of each bar be?',
        'Each bar should be equal in width, and the spacing between rods should also be equal',
        ['The more people there are, the wider the stick should be', 'You can draw at any width you want', 'Bar charts do not require a title'],
        'Bar charts can only use "length (height)" to represent values, and the width and spacing of each bar must be uniform to avoid misleading readers.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Basketball', 'Football', 'Swim team', 'Athletics'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Looking at the attached chart, how many times more people participate in "football" than in "basketball"?',
        '2 times', ['10 times', '3 times', '4 times'],
        'Soccer 20 players ÷ Basketball 10 = 2 times.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Number of people', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Observe the attached bar chart (each vertical axis cell represents 2 columns, no numbers marked at the top of the column), "' + cats[idx] + ' The column just stops at the center of the two lines (half a grid), which represents how many books have been borrowed?',
        vals[idx] + ' Original', [(vals[idx] - 1) + ' Original', (vals[idx] + 1) + ' Original', ((vals[idx] - 1) / 2) + ' Original'],
        'One bar represents 2 books, so "half bar" means 1 book! ' + cats[idx] + ' High ' + ((vals[idx] - 1) / 2) + ' Cell half = ' + vals[idx] + ' Original.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Principal number', true), trap: 'One bar represents a half-bar reading of 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'In a bar diagram where "one grid represents 2 people," you want to represent ' + val + ' How high should the columns be drawn?',
        whole + ' Half a grid', [val + ' Pattern', (whole + 1) + ' Pattern', whole + ' Pattern'],
        val + ' ÷ 2 = ' + whole + ' One person remains in the frame, and one person occupies half a square, so it must be drawn ' + whole + ' Half a match!',
        { mode: 'mc', trap: 'Odd numbers in one cell represent 2, and half a grid must be drawn' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Painting', 'Calligraphy', 'Go', 'Sing'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'According to the attached chart, how many more students need to be added to the "Painting" class to match the number of participants in the largest interest class?',
        '15 people', ['10 people', '25 people', '35 people'],
        'The maximum is calligraphy with 25 people; painting currently has 10 people, so an increase of 25 - 10 = 15 people.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Number of people', false), trap: 'The maximum difference is made up to the highest group' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Red', 'Blue', 'Yellow', 'Green'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'According to the attached chart, how many more people like "red and blue" than those who prefer "yellow"?',
        '5 people', ['25 people', '10 people', '15 people'],
        'Red + Blue = 15 + 10 = 25 people; 25 more than yellow 20 - 20 = 5 people.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Number of people', false), trap: 'Two steps to read the diagram: add first, then subtract' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Bus', 'MTR', 'Minibus', 'On foot'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'See the attached bar chart (each cell on the vertical axis represents 2 students). How many students are counted in total across four modes of transportation? (Be careful, each cell represents 2 people!) )',
        '28 bits', ['14 bits', '24 bits', '30 people'],
        'Each group consists of 6 + 10 + 4 + 8 = 28 people (do not count only the number of squares: 3 + 5 + 2 + 4 = 14!) )。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Number of people', true), trap: 'Forgetting that each cell represents 2, just count the number of squares' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'According to the attached chart, how many books were borrowed in total for classes with borrowing volume of [12 books]?',
        '35 books', ['55 books', '20 books', '25 books'],
        'For books with more than 12, there are 3B(15) and 3C(20), totaling 15 + 20 = 35.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Principal number', false), trap: 'Filter and sum the conditions' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['Egg tarts', 'Pineapple bun', 'Cocktail bun', 'Sausage buns'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Write the word problem) the diagram shows the number of four types of bread sold in a bakery within one hour, with each type sold uniformly ' + p + ' Yuan. How much did the bakery collect in this hour?',
        tot + ' Yuan', [(20 * p) + ' Yuan', (60 + p) + ' Yuan', ((60 - 10) * p) + ' Yuan'],
        'Total number = 20 + 15 + 10 + 15 = 60; Total income = 60 × ' + p + ' = ' + tot + ' Yuan.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'The number', false), trap: 'Read the chart to calculate the sum and multiply by the unit price' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Spring', 'Summer', 'Autumn'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Written word problems) Class 3A has all of these ' + totalClass + ' each student selects only one favorite season. The attached chart already shows the number of people for spring, summer, and autumn (each square represents 2 people). How many people chose "winter"? How high should the bar be drawn on the bar chart?',
        winter + ' People, paintings ' + (winter / 2) + ' Pattern',
        [winter + ' People, paintings ' + winter + ' Pattern', '8 people, 4 panels', '12 people, 6 panels'],
        'Spring + Summer + Autumn = 6 + 10 + 8 = 24 people; Winter = ' + totalClass + ' − 24 = ' + winter + ' person; One grid represents 2 people, should be drawn ' + winter + ' ÷ 2 = ' + (winter / 2) + ' Grid!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Number of people', false), trap: 'Calculate the number of missing groups and then convert them to the number of slots' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["en"] = root.LM_MATH_BANKS_BY_LANG["en"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Write \"60028\" in words: ______","sixty thousand and twenty-eight",[],"The ten thousands digit is 6 (sixty thousand), the thousands and hundreds digits are both 0, and the tens and units digits form twenty-eight, so it is read as \"sixty thousand and twenty-eight\". | Marking note: Incorrect spelling or omitting/misplacing \"and\" receives 0 marks.","fill","Reading and writing numbers with consecutive internal zeros",null],[1,"Write \"ninety-three thousand and forty\" in numerals: ______","93040",[],"9 in the ten thousands place, 3 in the thousands place, 0 in the hundreds place, 4 in the tens place, and 0 in the units place gives 93040. | Marking note: 0 marks if any digit is wrong.","fill","Internal and trailing zeros when writing numerals",null],[1,"In the number \"74815\": (a) the digit \"4\" is in the ______ place; (b) the digit \"7\" stands for ______.","(a) thousands; (b) 70000",[],"From right to left, the places are units, tens, hundreds, thousands, and ten thousands. \"4\" is in the thousands place; \"7\" is in the ten thousands place and stands for 70000. | Marking note: For (b), writing \"ten thousands\" instead of \"70000\" receives 0 marks.","fill","Distinguishing place name from place value",null],[1,"Which of the following numbers has \"8\" in the ten thousands place and \"0\" in the hundreds place?","83045",["80345","38045","83405"],"83045 has 8 in the ten thousands place and 0 in the hundreds place; 80345 has 0 in the thousands place; 38045 has 3 in the ten thousands place; 83405 has 0 in the tens place. | Marking note: Award marks for 83045.","mc","Filtering numbers by two place-value conditions",null],[1,"Arrange the following numbers in ascending order (all must be correct): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"First compare the number of digits: the 4-digit number 9986 is the smallest. Then compare the thousands and hundreds digits of the three 5-digit numbers: 76240 < 76420 < 78015. | Marking note: All must be correct; a common mistake is looking only at the leading digit \"9\" and placing 9986 as the largest.","fill","4-digit distractor in 5-digit ordering; all-or-nothing",null],[1,"Read the abacus and write the number shown:\n(a) In numerals: ______; (b) In words: ______.","(a) 40520; (b) forty thousand, five hundred and twenty",[],"Ten thousands: 4, thousands: 0, hundreds: 5, tens: 2, units: 0, giving 40520, which is read as \"forty thousand, five hundred and twenty\". | Marking note: (a) and (b) carry half the marks each.","fill","Zero placeholders on a 5-column abacus",{"kind":"abacus_5col","columns":["TTh","Th","H","T","U"],"beads":[4,0,5,2,0]}],[2,"Count backwards according to the pattern and fill in the blanks: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Subtract 1 each time; 50000 minus 1 crosses the ten thousands place to 49999, followed by 49998 and 49997. | Marking note: All must be correct; common errors include 59999 or 4999.","fill","Counting backwards across ten thousands / thousands with borrowing",null],[2,"Use the number cards \"0, 3, 5, 7, 8\" once each to form the smallest 5-digit even number: ______","30578",[],"The ten thousands digit cannot be 0, so choose the smallest non-zero digit 3. The units digit must be even: placing 0 in the units place gives 35780, which is larger than placing 8 in the units place and 0 in the thousands place to get 30578. | Marking note: Writing 35780 or 03578 receives 0 marks.","fill","0 cannot be in the ten thousands place; even units-digit constraint",null],[2,"Use the number cards \"0, 2, 4, 6, 9\" to form a 5-digit odd number greater than 60000 and smaller than 62000: ______","60249 (or 60429)",[],"To be greater than 60000 and smaller than 62000, the ten thousands digit must be 6 and the thousands digit must be 0. For a 5-digit odd number, the units digit must be the only odd digit, 9. The remaining digits 2 and 4 go into the hundreds and tens places, giving 60249 or 60429. | Marking note: Award marks for either 60249 or 60429.","fill","Range constraint combined with odd-number constraint",null],[3,"Connected equilateral triangles are formed with matchsticks: Figure 1 uses 3 sticks, Figure 2 uses 5 sticks, Figure 3 uses 7 sticks, and Figure 4 uses 9 sticks. Following this pattern, Figure 8 needs ______ matchsticks in total.","17",[],"Each additional triangle needs only 2 more matchsticks (sharing 1 side). Figure n needs 2 × n + 1 sticks, so Figure 8 needs 2 × 8 + 1 = 17 sticks. | Marking note: Answering 3 × 8 = 24 receives 0 marks.","fill","Number pattern reasoning with shared sides",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Fill in the blanks with suitable numbers: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 consists of 4 ten thousands, 2 thousands, 5 tens, and 9 units, so the missing numbers are 2000 and 9. | Marking note: 1 mark per blank.","fill","Expanded form of a 5-digit number",null],[2,"Use the number cards \"0, 2, 4, 7, 9\" once each to form the largest 5-digit odd number: ______","94207",[],"To make the number as large as possible, put the largest digit 9 in the ten thousands place. Since the units digit must be odd, reserve the smaller odd digit 7 for the units place, and arrange 4, 2, 0 from largest to smallest in the thousands, hundreds, and tens places to get 94207. | Marking note: Writing 74209 or ignoring the odd condition (97420) receives 0 marks.","fill","Forming the largest 5-digit odd number from five cards",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Add column by column from the units place with carrying: 3867 + 2594 = 6461. | Marking note: Award marks for the correct answer.","fill","4-digit addition with consecutive carrying",null],[1,"5003 - 1768 = ?","3235",[],"Subtract with consecutive borrowing across zeros: 5003 - 1768 = 3235. | Marking note: Award marks for the correct answer; students often forget to reduce the hundreds and tens after borrowing.","fill","Subtraction across consecutive internal zeros",null],[1,"1425 - 678 - 349 = ?","398",[],"Calculate from left to right: 1425 - 678 = 747; 747 - 349 = 398. | Marking note: Award marks for the correct answer.","fill","Repeated subtraction with borrowing",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Units: 8 × 7 = 56 (carry 5); tens: 0 × 7 + 5 = 5; hundreds: 4 × 7 = 28, giving 2856. | Marking note: Award marks for the correct answer.","fill","3-digit by 1-digit multiplication with an internal zero",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, then append 3 zeros to get 42000. | Marking note: Missing or extra zeros receive 0 marks.","fill","Multiplying a multiple of 1000 by a 1-digit number",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Hundreds: 8 ÷ 8 = 1; tens: 5 cannot be divided by 8, so write 0; 56 ÷ 8 = 7. The quotient is 107. | Marking note: Common mistake 17 (omitting the 0 in the tens place) receives 0 marks.","fill","Forgetting the internal zero in the quotient",null],[1,"619 ÷ 6 = ? (Give the quotient and the remainder)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 remainder 1, so 619 ÷ 6 = 103 … 1. | Marking note: Both quotient and remainder must be correct; omitting the 0 in the quotient (13 … 1) receives 0 marks.","fill","Format of division with remainder",null],[2,"Which of the following divisions has \"no remainder\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (exact division); 314 ÷ 5 has remainder 4; 429 ÷ 4 has remainder 1; 265 ÷ 3 has remainder 1. | Marking note: Award marks for 512 ÷ 8.","mc","Checking divisibility and zero remainder",null],[3,"In the division \"★ ÷ 7 = 28 … ▲\", if the remainder ▲ is the largest possible whole number, then the dividend ★ = ______.","202",[],"The remainder must be smaller than the divisor 7, so the largest remainder is ▲ = 6. The dividend is ★ = 28 × 7 + 6 = 196 + 6 = 202. | Marking note: Using 7 as the remainder to get 203 receives 0 marks.","fill","Finding the largest dividend using remainder < divisor",null],[2,"Each page of a stamp album can hold at most 8 stamps. Anson wants to put all 139 stamps into the album. At least how many pages does he need? (Show the horizontal form, answer, and concluding statement)","18 pages",[],"139 ÷ 8 = 17 (pages) … 3 (stamps)\nThe remaining 3 stamps still need 1 more page: 17 + 1 = 18 (pages)\nHe needs at least 18 pages. | Marking note: Horizontal form 139 ÷ 8 = 17 … 3 (1 mark), adding 1 page and concluding statement for 18 pages (2 marks); answering only 17 pages loses the answer marks.","word","Remainder logic: rounding up (at least needed)",null],[2,"A craft teacher cuts a 1 m ribbon into short pieces of 8 cm each. At most ______ pieces can be cut, and ______ cm of ribbon is left.","12, 4",[],"First convert to the same unit: 1 m = 100 cm; 100 ÷ 8 = 12 (pieces) … 4 (cm). The remaining 4 cm is not enough for another piece. | Marking note: All must be correct; forgetting to convert 1 m to 100 cm is a common mistake.","fill","Remainder logic: rounding down with unit conversion (m to cm)",null],[3,"The Visual Arts teacher has 189 colour pencils. After sharing them equally among 8 groups, she gives all the remaining colour pencils to Group 1. How many colour pencils does Group 1 have in total? ______","28",[],"189 ÷ 8 = 23 (pencils) … 5 (pencils). Group 1 gets 23 pencils plus the remaining 5 pencils: 23 + 5 = 28 pencils. | Marking note: Giving only the quotient 23 or the remainder 5 receives 0 marks.","fill","Remainder logic: giving all leftover items to one group",null],[1,"A fruit farmer packs 144 pears into bags of 6 pears each, and then puts every 4 bags into a carton. How many cartons does the farmer need in total? (Show the horizontal form, answer, and concluding statement)","6 cartons",[],"Number of cartons needed: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (cartons)\nThe farmer needs 6 cartons in total. | Marking note: Either 144 ÷ 6 ÷ 4 or 144 ÷ (6 × 4) is accepted; an incorrect horizontal form receives 0 marks.","word","Two-step packaging with repeated division",null],[2,"A carnival game stall offers a \"Group of 4 special for $76\". Jayden and 3 classmates play the game together. On average, each person has to pay $______.","19",[],"Jayden and 3 classmates make 1 + 3 = 4 people in total, matching the group of 4 offer: 76 ÷ 4 = $19. | Marking note: Dividing by 3 receives 0 marks.","fill","Hidden quantity: protagonist plus 3 friends",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Multiply before subtracting: 48 × 9 = 432; 620 - 432 = 188. | Marking note: Calculating from left to right as (620 - 48) × 9 receives 0 marks.","fill","Order of operations: multiplication before subtraction",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Calculate inside the brackets first: 134 - 58 = 76; then multiply: 7 × 76 = 532; finally subtract: 850 - 532 = 318. | Marking note: Award marks for the correct answer.","fill","Brackets first, then multiplication",null],[2,"2348 - 3000 + 852 = ?","200",[],"Reorder terms with their operation signs to add before subtracting: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Marking note: Negative numbers are not taught in P3; combine the two addends before subtracting 3000.","fill","Reordering terms with signs to avoid negative intermediate values",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Factor out the common multiplier 7: (36 + 64) × 7 = 100 × 7 = 700. | Marking note: Award marks for the correct answer.","fill","Using the distributive law to make a round number",null],[1,"A tablet computer costs $4280. Kelvin has saved $1895 and his younger sister has saved $1460. If they combine their savings to buy this tablet, how much more money do they need? (Must use brackets to write a combined expression)","$925",[],"Amount still needed: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dollars)\nThey need $925 more. | Marking note: The question requires brackets; writing repeated subtraction without brackets loses method marks under HK marking standards.","word","Must use brackets; finding the shortfall after pooling savings",null],[2,"Sports shoes originally cost $385 per pair and are now on sale for $298 per pair. The basketball team buys 6 pairs of sports shoes. How much cheaper is it in total? (Must use brackets to write the expression)","$522",[],"Total amount saved: (385 - 298) × 6 = 87 × 6 = 522 (dollars)\nIt is $522 cheaper in total. | Marking note: Expression (385 - 298) × 6 (1 mark), calculation and statement (2 marks); finding the total sale price 298 × 6 receives 0 marks.","word","Price difference times quantity (how much cheaper); brackets required",null],[1,"A ceramic mug costs $58. An electric kettle costs $45 less than 4 ceramic mugs. How much does the electric kettle cost?","$187",[],"Price of the electric kettle: 58 × 4 - 45 = 232 - 45 = 187 (dollars)\nThe electric kettle costs $187. | Marking note: Award marks for the correct expression and answer.","word","Mixed multiplication and subtraction (multiple minus difference)",null],[2,"A box of oranges has 54 oranges, which is 38 more than a box of honeydew melons. A fruit shop buys 7 boxes of honeydew melons. How many honeydew melons are there in total?","112",["266","378","644"],"A box of oranges has 38 more than a box of honeydew melons, so a box of honeydew melons has fewer: 54 - 38 = 16 melons. 7 boxes have 16 × 7 = 112 melons. | Marking note: Award marks for 112; distractor 644 = (54 + 38) × 7 tests the \"see 'more', immediately add\" trap.","mc","Reverse comparison combined with multiplication",null],[1,"A school hall is divided into 5 sections, with 125 seats in each section. During Parents' Day, there are 48 empty seats left in the hall. How many parents are in the hall?","577 parents",[],"Number of parents: 125 × 5 - 48 = 625 - 48 = 577 (parents)\nThere are 577 parents in the hall. | Marking note: Award marks for correct expression, answer, and unit.","word","Multiply then subtract to find occupied seats",null],[2,"A model car costs $95, which is $25 cheaper than a plush toy. A gift shop sells an average of 5 plush toys per day. How much does the shop receive from selling plush toys in one week? $______","4200",[],"A model car is $25 cheaper than a plush toy, so a plush toy costs more: 95 + 25 = $120. There are 7 days in one week, so total revenue is 120 × 5 × 7 = $4200. | Marking note: Common errors include calculating 95 - 25 or forgetting that one week has 7 days.","fill","Reverse comparison plus hidden quantity (7 days in a week)",null],[3,"If ♥ - 18 + 35 = 82, what is ♥?","65",["47","99","135"],"Work backwards: 82 - 35 = 47; 47 + 18 = 65. Check: 65 - 18 + 35 = 47 + 35 = 82. | Marking note: Award marks for 65.","mc","Working backwards to solve a symbol equation",null],[3,"Soft drinks cost $9 per can at a convenience store, with a \"Buy 3 Get 1 Free\" promotion. Dad wants to get 12 cans of soft drink. What is the least amount he needs to pay? $______","81",[],"Each \"Buy 3 Get 1 Free\" bundle gives 4 cans. 12 ÷ 4 = 3 bundles, and Dad only pays for 3 cans per bundle, so he pays for 3 × 3 = 9 cans: 9 × 9 = $81. | Marking note: Answering 9 × 12 = 108 or subtracting only 1 can (99) receives 0 marks.","fill","Grouping logic for \"Buy N Get 1 Free\" promotions",null],[1,"(145 + 55) × 6 = ?","1200",[],"Calculate inside the brackets first: 145 + 55 = 200; then multiply by 6: 200 × 6 = 1200. | Marking note: Award marks for the correct answer.","fill","Addition inside brackets followed by 1-digit multiplication",null],[1,"1800 - (1120 + 295) = ?","385",[],"Calculate inside the brackets first: 1120 + 295 = 1415; then subtract: 1800 - 1415 = 385. | Marking note: Award marks for the correct answer.","fill","Subtraction with brackets evaluated first",null],[1,"Each carton of biscuits contains 8 boxes, and each box contains 15 biscuits. A supermarket buys 5 cartons of biscuits. How many biscuits are there in total?","600 biscuits",[],"Total number of biscuits: 15 × 8 × 5 = 15 × 40 = 600 (biscuits)\nThere are 600 biscuits in total. | Marking note: Award marks for the correct expression; grouping 8 × 5 = 40 simplifies mental calculation.","word","Repeated multiplication to find the total",null],[2,"At a supermarket, 6 cans of luncheon meat cost $138 in total. Mum buys 4 cans of the same luncheon meat. How much does she need to pay in total?","$92",[],"Total amount to pay: 138 ÷ 6 × 4 = 23 × 4 = 92 (dollars)\nShe needs to pay $92 in total. | Marking note: Expression 138 ÷ 6 × 4 (1 mark), calculation and statement (2 marks).","word","Unitary method: find unit price first, then multiply",null]],"MATH-P3-12-MONEY3":[[2,"An afternoon tea set at a fast-food restaurant costs $42. There is a special offer: \"Buy one set and get the second set at half price\". Sonia and her cousin buy 2 afternoon tea sets together. How much do they need to pay in total? $______","63",[],"The first set costs $42, and the second set at half price costs 42 ÷ 2 = $21. Total cost = 42 + 21 = $63. | Marking note: Answering only the half price ($21) or 42 × 2 = $84 receives 0 marks.","fill","\"Second item at half price\" promotion logic",null],[1,"(a) 2 $50 notes can be exchanged for ______ $5 coins; (b) 1 $1000 note can be exchanged for ______ $20 notes.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, and 100 ÷ 5 = 20 coins; (b) 1000 ÷ 20 = 50 notes. | Marking note: 1 mark per blank.","fill","Exchanging high-denomination banknotes",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 is ______ 1/12s; (b) 9 1/9s equal the whole number ______.","(a) 7; (b) 1",[],"7/12 is made up of 7 parts of 1/12; a fraction whose numerator equals its denominator, 9/9, equals 1. | Marking note: 1 mark per blank.","fill","Concept of unit fractions",null],[2,"The rectangle on the right is divided into 10 equal parts, of which 3 parts are shaded. What fraction of the whole figure is \"unshaded (white)\"? ______ (Give your answer as a fraction)","7/10",[],"There are 10 equal parts in total and 3 parts are shaded. The question asks for the white (unshaded) part: 10 - 3 = 7 parts, which is 7/10 of the whole figure. | Marking note: Misreading the question and writing the shaded fraction 3/10 receives 0 marks.","fill","Asking for the unshaded part instead of the shaded part",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"In which of the following figures does the shaded part represent 1/3 of the whole figure?","Figure B",["Figure A","Figure C","Figure D"],"A fraction requires the whole to be divided into equal parts. Only Figure B is divided into 3 equal parts with 1 part shaded. | Marking note: Award marks for Figure B.","mc","Equal parts requirement for a valid fraction",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"There are 5 star stickers and 8 moon stickers in a drawer. What fraction of all the stickers are star stickers? ______ (Give your answer as a fraction)","5/13",[],"There are 5 + 8 = 13 stickers in total, so star stickers make up 5/13 of all the stickers. | Marking note: Using 8 as the denominator (5/8) receives 0 marks.","fill","Part of a whole set (must sum to find the denominator)",null],[1,"Which of the following fraction comparisons is correct?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"For fractions with the same numerator, the smaller the denominator, the larger the fraction, so 3/5 > 3/11 is correct. The inequality signs in the other three options are all reversed. | Marking note: Award marks for 3/5 > 3/11.","mc","Same numerator: larger denominator means smaller fraction",null],[1,"Arrange the following fractions in ascending order (all must be correct): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"The numerators are all the same (4). The larger the denominator, the smaller the fraction, so 4/11 < 4/7 < 4/5. | Marking note: All must be correct.","fill","Ordering fractions with the same numerator; all-or-nothing",null],[2,"Fill in a suitable whole number in the brackets so that \"5 / ( ___ ) > 5 / 9\" is true (must be a proper fraction): ______","6, 7 or 8 (any one)",[],"With the same numerator 5, for the fraction to be greater than 5/9, the denominator must be smaller than 9. To remain a proper fraction, the denominator must be greater than 5, so 6, 7, or 8 are all valid. | Marking note: Award marks for 6, 7, or 8; numbers >= 9 receive 0 marks.","fill","Finding a valid denominator for fractions with the same numerator",null],[1,"The two paper strips of equal length below represent the same whole. Write the equivalent fraction according to the shaded parts: 4/6 = ( ___ ) / 3.","2",[],"The shaded lengths of the two strips are identical: the top strip shows 4/6 and the bottom strip shows 2/3, so 4/6 = 2/3. | Marking note: Award marks for the correct answer.","fill","Identifying equivalent fractions from bar diagrams",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"A florist has 24 tulips, of which 5/8 are red. How many red tulips are there? ______","15",[],"Divide 24 tulips into 8 equal groups: 24 ÷ 8 = 3 tulips per group. Red tulips make up 5 groups: 3 × 5 = 15 tulips. | Marking note: Award marks for the correct answer.","fill","Finding a fraction of a set of objects",null],[3,"A box of chocolates has 20 pieces. Dark chocolates make up 2/5 of the whole box, and white chocolates make up 3/4 of \"the rest\". How many white chocolates are there? ______","9",[],"Dark chocolates: 20 ÷ 5 × 2 = 8 pieces. Remaining chocolates: 20 - 8 = 12 pieces. White chocolates are 3/4 of the rest: 12 ÷ 4 × 3 = 9 pieces. | Marking note: Calculating 3/4 of 20 (15 pieces) by missing \"the rest\" receives 0 marks.","fill","Two-step \"fraction of the remainder\" trap",null],[3,"Marcus ate 1/2 of his pizza, and Chloe also ate 1/2 of her pizza. Must the amounts of pizza they ate be the same?","Not necessarily; it depends on whether the two original pizzas were the same size",["Yes, they must be the same because 1/2 = 1/2","Marcus ate more","Chloe ate more"],"A fraction represents a part of a whole. If the two original pizzas (the wholes) are of different sizes, 1/2 of each pizza will be different in actual size. | Marking note: Core HK primary conceptual question on fractions of different wholes.","mc","Same fraction of different wholes cannot be directly compared in size",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"When adding fractions with the same denominator, keep the denominator 11 unchanged and add the numerators: 3 + 2 + 4 = 9, giving 9/11. | Marking note: Adding the denominators to get 9/33 receives 0 marks.","fill","Adding fractions with the same denominator (never add denominators)",null],[2,"An elder brother bought a pizza to share with his younger sister. They \"each ate\" 2/7 of the pizza. What fraction of the pizza is left?","3/7 of a pizza",[],"\"Each ate 2/7\" means subtracting 2/7 twice.\nPizza left: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (of a pizza)\n3/7 of the pizza is left. | Marking note: Subtracting 2/7 only once (missing \"each ate\") receives 0 marks.","word","Subtracting like fractions from 1 whole; hidden \"each ate\" (two portions)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Keep the common denominator 15 unchanged and subtract the numerators: 13 - 6 = 7, giving 7/15. | Marking note: Award marks for the correct answer.","fill","Subtraction of fractions with the same denominator",null],[1,"Hayden spent 5/12 hour jogging and then 7/12 hour skipping rope. How many hours did he spend exercising in total?","1 hour",[],"Total time spent: 5/12 + 7/12 = 12/12 = 1 (hour)\nHe spent 1 hour exercising in total. | Marking note: 12/12 must be simplified to 1 hour for full marks.","word","Sum of fractions equalling 1 whole hour",null]],"MATH-P3-08-MMKM":[[2,"Unit conversion: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, so 6000 + 35 = 6035 m; 1 kg = 1000 g, so 4000 + 8 = 4008 g; 1 cm = 10 mm, so 70 ÷ 10 = 7 cm. | Marking note: 1 mark per blank; writing 635 for (a) or 408 / 48 for (b) receives 0 marks.","fill","Internal zero placeholder trap in base-1000 unit conversions",null],[1,"Fill in the blanks with suitable units of measurement (mm / cm / m / km / g / kg):\n(a) The thickness of a $10 coin is about 3 ______;\n(b) The total length of the Hong Kong-Zhuhai-Macao Bridge is about 55 ______;\n(c) The weight of a Primary 3 pupil is about 28 ______.","(a) mm; (b) km; (c) kg",[],"A coin's thickness is very small, measured in millimetres (mm); a cross-sea bridge's length is measured in kilometres (km); a pupil's weight is measured in kilograms (kg). | Marking note: 1 mark per blank; standard metric units must be used.","fill","Sense of everyday Hong Kong measurement units",null],[2,"Which of the following lengths is the longest?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Convert all to metres to compare: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Thus 3 km 450 m is the longest. | Marking note: Award marks for 3 km 450 m.","mc","Comparing lengths given in mixed units",null],[2,"Study the ruler diagram (each large division is 1 cm; each small division is 1 mm):\n(a) The highlighter is ______ mm long; (b) The paper clip is ______ mm shorter than the highlighter.","(a) 72; (b) 45",[],"Length of highlighter = 82 - 10 = 72 mm; length of paper clip = 82 - 55 = 27 mm; difference = 72 - 27 = 45 mm. | Marking note: 1 mark per blank; forgetting to subtract the starting mark or answering in cm receives 0 marks.","fill","Non-zero starting point on ruler; converting cm scale reading to mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Highlighter","startMm":10,"endMm":82},{"name":"Paper clip","startMm":55,"endMm":82}]}],[1,"Which measuring tool is most suitable for accurately measuring the thickness of an eraser?","Centimetre ruler",["Trundle wheel","Measuring tape","Metre ruler"],"An eraser is only several to over ten millimetres thick. A centimetre ruler has fine millimetre markings and is most suitable. | Marking note: Award marks for Centimetre ruler.","mc","Selecting the right measuring tool for small thickness",null],[1,"Look at the route distance map (in km): There are two routes from the Housing Estate to the Swimming Pool — via the Bus Stop (4 km + 5 km), or via the Park (6 km + 4 km). Dad drives from the Housing Estate to the Swimming Pool. The shortest distance is ______ km.","9",[],"Via Bus Stop: 4 + 5 = 9 km; via Park: 6 + 4 = 10 km; the shortest distance is 9 km. | Marking note: Award marks for the correct answer.","fill","Comparing multi-route distances to find the shortest path",{"kind":"route_distance_map","nodes":["Housing Estate","Bus Stop","Park","Swimming Pool"],"edges":[["Housing Estate","Bus Stop",4],["Bus Stop","Swimming Pool",5],["Housing Estate","Park",6],["Park","Swimming Pool",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, so 800 + 60 = 860 cm; 1 km = 1000 m, so 35 × 1000 = 35000 m. | Marking note: 1 mark per blank.","fill","Converting compound units (m and cm) and km to single units",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (all must be correct)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Marking note: All must be correct.","fill","Converting single weight unit to compound units",null],[1,"A papaya weighs 1680 g. It is 1450 g lighter than a watermelon. How many grams does the watermelon weigh?","3130 g",[],"The papaya is lighter than the watermelon, so the watermelon is heavier.\nWeight of the watermelon: 1680 + 1450 = 3130 (g)\nThe watermelon weighs 3130 g. | Marking note: Subtracting upon seeing the word \"lighter\" receives 0 marks.","word","Reverse weight comparison (lighter than)",null],[3,"Study the balanced scale diagram. Each pear weighs ______ g.","120",[],"Total mass of weights = 200 + 100 + 50 + 10 = 360 g; each pear weighs 360 ÷ 3 = 120 g. | Marking note: Giving the total weight 360 g without dividing by 3 receives 0 marks.","fill","Summing balance weights then dividing to find unit weight",{"kind":"balance_scale","left":[{"item":"Pear","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"According to the balanced scale diagram, the weight of 1 ▲ equals the weight of ______ ■s.","4",[],"2 ▲ = 8 ■, so 1 ▲ = 8 ÷ 2 = 4 ■. | Marking note: Award marks for the correct answer.","fill","Equivalent weight substitution with symbols on a balance",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"A tin of mooncakes (including the tin) weighs 1 kg 250 g on a weighing scale. Given that the empty tin weighs 380 g, the net weight of the mooncakes inside is ______ g.","870",[],"1 kg 250 g = 1250 g; net weight of mooncakes = 1250 - 380 = 870 g. | Marking note: Convert compound units to grams first before subtracting.","fill","Gross weight minus empty container weight",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Marking note: Each part must be completely correct; writing 805 or 85 for (a) receives 0 marks.","fill","Double internal zeros when converting L to mL",null],[1,"Fill in the blanks with suitable units of capacity (L / mL):\n(a) A pack of lemon tea contains about 250 ______;\n(b) The capacity of a household soup pot is about 4 ______;\n(c) The capacity of an electric kettle is about 2000 ______.","(a) mL; (b) L; (c) mL",[],"A carton drink is measured in mL; a soup pot holds about 4 L; 2000 mL equals 2 L, which matches an electric kettle (2000 L would be far too large). | Marking note: 1 mark per blank; (c) intentionally uses 2000 to test matching number size with unit.","fill","Standard capacity units (L / mL) with number-unit sense",null],[1,"Which of the following everyday containers has a capacity greater than 1 L?","Bathroom bucket",["Coffee cup","Can of soft drink","Rice bowl"],"A coffee cup, a can of soft drink (about 330 mL), and a rice bowl all hold less than 1 L; a bathroom bucket holds about 8–10 L, which is greater than 1 L. | Marking note: Award marks for Bathroom bucket.","mc","Everyday sense of 1 L capacity comparison",null],[1,"Study the 500 mL measuring cup diagram (each large division is 100 mL, divided into 2 small divisions of 50 mL each). There is ______ mL of water in the measuring cup.","350",[],"300 mL plus 1 small division (50 mL) = 350 mL. | Marking note: Award marks for the correct answer.","fill","Reading minor scale divisions on a measuring cup",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"A jug and a thermos flask are each filled to the brim with water, and all the water is poured into measuring cups. The difference in capacity between the jug and the thermos flask is ______ mL.","750",[],"Capacity of the jug = 1400 mL; capacity of the thermos flask = 650 mL; difference = 1400 - 650 = 750 mL. | Marking note: Pay attention to the different maximum scales and division intervals of the two measuring cups.","fill","Subtracting readings from two measuring cups with different scales",{"kind":"measuring_cup_compare","cupA":{"name":"Jug","maxMl":2000,"waterMl":1400},"cupB":{"name":"Thermos flask","maxMl":1000,"waterMl":650}}],[1,"A large bucket is filled to the brim with water and all the water is poured into two 2 L measuring cups. The first measuring cup is completely full, and the water level in the second cup reaches the 800 mL mark. The capacity of the large bucket is ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Marking note: Answering \"2 L 800 mL\" instead of converting to the single unit \"mL\" as requested loses marks.","fill","Total capacity across more than one measuring cup",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L of fruit juice can fill 4 identical glasses completely. The capacity of each glass is ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Marking note: Award marks for the correct answer.","fill","Equal division of 1 L capacity",null],[3,"Cup P, which has a capacity \"less than 1 L\", is filled with water and all the water is poured into an empty jug Q. Jug Q is still not full. Which of the following conclusions \"must be correct\"?","The capacity of Cup P is smaller than that of Jug Q",["The capacity of Jug Q is greater than 1 L","The capacity of Jug Q is less than 1 L","Cup P and Jug Q have the same capacity"],"Since all the water from P cannot fill Q, Q's capacity must be greater than P's (so P is smaller). However, Q could be 800 mL (less than 1 L) or 1500 mL (greater than 1 L), so neither comparison with 1 L is guaranteed. | Marking note: Classic HK high-order logical reasoning trap.","mc","Logical inference when a container is not filled",null],[1,"A bottle of orange juice contains 2 L. Ethan drank 450 mL of it. How many millilitres of orange juice are left in the bottle?","1550 mL",[],"2 L = 2000 mL.\nOrange juice left: 2000 - 450 = 1550 (mL)\nThere is 1550 mL of orange juice left in the bottle. | Marking note: Failing to convert 2 L to 2000 mL and calculating 450 - 2 receives 0 marks.","word","Unifying L and mL before subtracting",null]],"MATH-P3-09-TIME24":[[1,"When the second hand on a clock face moves 60 small divisions (1 complete round), how much time has passed?","1 minute",["1 second","1 hour","60 minutes"],"1 small division for the second hand is 1 second, so 60 small divisions is 60 seconds = 1 minute. | Marking note: Award marks for 1 minute.","mc","Second hand moving 1 full round equals 1 minute",null],[1,"Cyrus started tying his shoelaces when the stopwatch showed `00:14` and finished when it showed `00:41`. He took ______ seconds to tie his shoelaces.","27",[],"41 - 14 = 27 seconds. | Marking note: Award marks for the correct answer.","fill","Elapsed seconds on a stopwatch",null],[1,"Which of the following times is the same as `21:08` in 24-hour time?","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9, which is in the evening (p.m.), so it is 9:08 p.m. | Marking note: Award marks for 9:08 p.m.","mc","Converting 24-hour time to 12-hour time",null],[2,"Write the following times in \"24-hour time\" (all must be correct):\n(a) 4:05 p.m. = ______;\n(b) 12:25 a.m. (after midnight) = ______;\n(c) 12:30 p.m. = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Add 12 to 4 p.m. to get 16:05; 12:25 a.m. after midnight is written as 00:25 in 24-hour time; 12:30 p.m. after noon stays 12:30 without adding 12. | Marking note: All must be correct; writing 12:25 for (b), or 24:30 / 00:30 for (c), receives 0 marks.","fill","Midnight 00:xx and noon 12:xx conversions; all-or-nothing",null],[1,"A community library is open from `09:30` to `20:30`. How many hours is the library open in a day? ______ hours","11",[],"20:30 minus 09:30 = 11 hours. | Marking note: Award marks for the correct answer.","fill","Total opening hours crossing noon",null],[1,"The departure times of the ferry from Central to Lamma Island are: `07:15, 07:45, 08:15, 08:45`. A ferry departs every ______ minutes. The next ferry will depart at ______ (give your answer in 24-hour time).","30, 09:15",[],"Consecutive ferries are 30 minutes apart; 08:45 plus 30 minutes is 09:15. | Marking note: 1 mark per blank; 24-hour time must be written with 4 digits (09:15).","fill","Fixed-interval ferry timetable",null],[2,"The airport bus timetable is: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) The interval between the `21:18` and `22:05` buses is ______ minutes;\n(b) Dad arrives at the bus stop at 9:25 p.m. He has to wait at least ______ minutes for the next bus.","(a) 47; (b) 40",[],"(a) From 21:18 to 22:00 is 42 minutes, plus 5 minutes gives 47 minutes; (b) 9:25 p.m. is 21:25, so Dad missed the 21:18 bus and must wait for the 22:05 bus: 35 + 5 = 40 minutes. | Marking note: 1 mark per blank; for (b), convert to 24-hour time and recognise the 21:18 bus has departed.","fill","Bus timetable interval across the hour and waiting time calculation",null],[2,"A film lasts 1 hour and 50 minutes and finishes at `15:20`. What time did the film start in 12-hour time (include a.m. or p.m.)? ______ (All must be correct)","1:30 p.m.",[],"15:20 minus 1 hour 50 minutes = 13:30, which is 1:30 p.m. in 12-hour time. | Marking note: All must be correct; omitting \"p.m.\" or failing to convert to 12-hour time receives 0 marks.","fill","Working backwards to find start time in 12-hour time",null],[3,"An overnight bus departs from the city at `23:35` and the journey takes 50 minutes. At what time does the bus arrive at the terminus? ______ (Give your answer in 24-hour time)","00:25",[],"23:35 plus 25 minutes reaches midnight 00:00, plus the remaining 25 minutes gives 00:25. | Marking note: Writing 24:25 receives 0 marks under HK primary 24-hour time convention (00:00–23:59).","fill","24-hour time calculation crossing midnight",null],[1,"(a) 2026 is a common year. February of this year has ______ days; (b) The first day of each week is ______.","(a) 28; (b) Sunday",[],"February has 28 days in a common year; in the Hong Kong curriculum, the first day of a week is Sunday. | Marking note: 1 mark per blank.","fill","Common year vs. leap year and first day of the week",null]],"MATH-P3-13-PARALLEL":[[1,"Among the capital letters `E  H  K  M  V  Z`, which letters contain \"parallel lines\"? ______ (All must be correct)","E, H, M, Z",[],"E has three parallel horizontal lines; H has two parallel vertical lines; M has two parallel outer sides; Z has parallel top and bottom lines; K and V have no parallel lines. | Marking note: All must be correct.","fill","Identifying parallel lines in letters; all-or-nothing",null]],"MATH-P3-15-TRIS":[[1,"A 24 cm piece of wool is cut into three equal pieces. Joining these three pieces end to end forms what type of triangle?","Equilateral triangle",["Right-angled triangle","Scalene triangle","Isosceles right-angled triangle"],"Cutting into 3 equal pieces gives three sides of 8 cm each. A triangle with three equal sides is an equilateral triangle. | Marking note: Award marks for Equilateral triangle.","mc","Cutting a string into three equal pieces to form a triangle",null],[1,"Observe the four triangles.\n(a) Isosceles right-angled triangle: ______; (b) Scalene triangle: ______; (c) Equilateral triangle: ______.","(a) B; (b) C; (c) A",[],"B has two equal sides and one right angle; C has three sides of all different lengths; A has three equal sides. | Marking note: 1 mark per blank.","fill","Classifying triangles including isosceles right-angled and HK inclusive definitions",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Which of the following sets of straws \"cannot\" form a triangle?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"The sum of the two shorter sides of a triangle must be greater than the longest side. For 3 cm, 4 cm, 8 cm, 3 + 4 = 7 < 8, so they cannot form a triangle. | Marking note: Award marks for 3 cm, 4 cm, 8 cm.","mc","Triangle inequality: sum of any two sides > third side",null],[3,"Cutting a square along one of its diagonals produces two triangles of what type?","Isosceles right-angled triangles",["Equilateral triangles","Scalene right-angled triangles","Obtuse-angled triangles"],"A square has four equal sides and four right angles. Cutting along a diagonal gives two triangles, each with two equal sides forming a right angle, i.e., isosceles right-angled triangles. | Marking note: Award marks for Isosceles right-angled triangles; cutting a rectangle along a diagonal gives scalene right-angled triangles.","mc","Cutting a quadrilateral along its diagonal into two congruent triangles",null]],"MATH-P3-14-QUADS2":[[1,"The figure on the right is a parallelogram ABCD with AB = 7 cm and BC = 5 cm (not drawn to scale). Without using a ruler, the length of AD is ______ cm and the length of CD is ______ cm.","5, 7",[],"Opposite sides of a parallelogram are equal in length, so AD = BC = 5 cm and CD = AB = 7 cm. | Marking note: 1 mark per blank.","fill","Opposite sides of a parallelogram are equal",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Study the following quadrilaterals (all must be correct):\n(a) All parallelograms: ______;\n(b) Parallelograms without right angles: ______;\n(c) Quadrilateral with only one pair of parallel opposite sides (trapezium): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Under the HK EDB inclusive classification, squares, rectangles, and rhombuses all have two pairs of parallel opposite sides and are therefore parallelograms. Among them, C and E have no right angles; trapezium D has only one pair of parallel opposite sides. | Marking note: Each part must be completely correct; omitting square A, rectangle B, or rhombus E in (a) receives 0 marks.","fill","HK inclusive hierarchy: squares, rectangles, and rhombuses are parallelograms",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"An isosceles trapezium has an upper base of 4 cm, one leg of 5 cm, and a lower base that is 3 times as long as its upper base. Its other leg is ______ cm long and its lower base is ______ cm long.","5, 12",[],"The two legs of an isosceles trapezium are equal, so the other leg is 5 cm; lower base = 4 × 3 = 12 cm. | Marking note: 1 mark per blank.","fill","Equal legs of an isosceles trapezium plus multiple for lower base",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"The teacher gives Kylie two 8 cm geo-strips and two 5 cm geo-strips. Which quadrilateral \"cannot\" she make by joining these four geo-strips end to end?","Rhombus",["Rectangle","Parallelogram","Kite"],"All four sides of a rhombus must be equal in length, whereas these strips have two different lengths (8 cm and 5 cm), so a rhombus cannot be formed. | Marking note: Award marks for Rhombus.","mc","Forming quadrilaterals from 4 geo-strips",null],[2,"On a 5×5 pinboard, three vertices A(1,3), B(3,3), and C(2,1) are joined to form two sides AB and AC. To add two straight lines to complete a parallelogram ABDC, which grid point should the fourth vertex D be placed at? (Shift horizontally by the same number of units)","(4, 1) (2 units to the right of C)",[],"Side AB goes 2 units right from (1,3) to (3,3). The opposite side CD must be parallel and equal to AB, so moving 2 units right from C(2,1) gives D(4,1). | Marking note: Award marks for plotting D(4,1) and joining lines with a ruler on the pinboard/worksheet.","fill","Completing a parallelogram vertex on a pinboard / grid",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"A 3-D shape has 7 faces in total. Which of the following \"could be\" its name?","Pentagonal prism",["Quadrilateral pyramid","Pentagonal pyramid","Hexagonal prism"],"A pentagonal prism has 5 + 2 = 7 faces (a hexagonal pyramid also has 6 + 1 = 7 faces). A quadrilateral pyramid has 5 faces, a pentagonal pyramid has 6 faces, and a hexagonal prism has 8 faces. | Marking note: Award marks for Pentagonal prism.","mc","Identifying a prism or pyramid from its total number of faces",null],[1,"A 3-D shape has 8 faces in total: (a) if it is a pyramid, it is a ______ pyramid; (b) if it is a prism, it is a ______ prism.","(a) heptagonal; (b) hexagonal",[],"Number of base sides of a pyramid = faces - 1 = 7 (heptagonal pyramid); number of base sides of a prism = faces - 2 = 6 (hexagonal prism). | Marking note: 1 mark per blank.","fill","Distinguishing face-count rules for prisms and pyramids",null],[1,"Which of the following 3-D shapes has \"no curved surfaces at all\"?","Triangular prism",["Cylinder","Cone","Sphere"],"A cylinder, cone, and sphere all have curved surfaces; a triangular prism consists of 2 triangles and 3 rectangles, all of which are flat faces. | Marking note: Award marks for Triangular prism.","mc","Distinguishing curved surfaces from flat faces in 3-D shapes",null],[1,"The base of a heptagonal pyramid is a ______, and it has ______ triangular lateral faces.","heptagon, 7",[],"An n-sided pyramid has an n-sided polygon as its base and n triangular lateral faces, so a heptagonal pyramid has a heptagon base and 7 triangular lateral faces. | Marking note: 1 mark per blank.","fill","Identifying the base shape and lateral faces of a pyramid",null],[1,"A square has ______ pairs of parallel opposite sides, ______ equal sides, and ______ right angles.","2, 4, 4",[],"A square has 2 pairs of parallel opposite sides, 4 equal sides, and 4 right angles. | Marking note: 1 mark per blank.","fill","Properties of squares and rectangles",null],[2,"A \"cylindrical\" soft drink can is placed upright on a piece of white paper and traced around its base. What 2-D shape will be drawn?","Circle",["Square","Rectangle","Oval"],"Both bases of a cylinder are identical circles, so tracing around the bottom edge produces a circle. | Marking note: Award marks for Circle.","mc","Deducing a 2-D shape traced from the base of a 3-D shape",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie was originally facing East. After turning left through two right angles, which direction is \"behind her\"?","East",["South","West","North"],"Facing East and turning left 1 right angle faces North; turning left 2 right angles (180°) faces West. The question asks for the direction behind her: when facing West, East is behind her! | Marking note: Award marks for East; many pupils overlook \"behind her\" and mistakenly pick West.","mc","Double trap: turning left two right angles then asking for the direction behind",null],[2,"Study the neighbourhood map (Note: the North arrow points to the \"left\"!):\n[Top row: Pier, Fountain, Minibus Stop | Middle row: Convenience Store, Park, Washroom | Bottom row: Taxi Stand, School, Post Office]\n(a) The Fountain is to the ______ of the Park;\n(b) The Convenience Store is to the ______ of the Park;\n(c) The Washroom is to the ______ of the Park.","(a) East; (b) North; (c) South",[],"Since the North arrow points left (Left = North, Right = South, Up = East, Down = West): the Fountain is above the Park (East); the Convenience Store is to the left of the Park (North); the Washroom is to the right of the Park (South). | Marking note: 1 mark per blank; assuming \"up is North\" makes every answer wrong!","fill","Reorienting compass directions when North points left",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Pier","Fountain","Minibus Stop"],["Convenience Store","Park","Washroom"],["Taxi Stand","School","Post Office"]]}],[1,"Hillary stands facing South, and her younger cousin stands to her left. Her cousin is to the ______ of Hillary.","East",[],"When facing South, East is to the left, West is to the right, and North is behind. | Marking note: Award marks for the correct answer.","fill","Determining left/right compass directions when facing South",null]],"MATH-P3-17-BARCHART":[[1,"Study the horizontal bar chart \"Favourite Open Day Programmes of Primary 3 Pupils\" (each division represents 2 pupils): Singing 12, Drama 24, Magic 18, Dancing 16.\n(a) The number of pupils who like Drama is ______ times the number who like Singing;\n(b) ______ more pupils like Magic than Dancing;\n(c) ______ Primary 3 pupils voted in total.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 times; (b) 18 - 16 = 2 pupils; (c) 12 + 24 + 18 + 16 = 70 pupils. | Marking note: 1 mark per blank.","fill","Horizontal bar chart with 1 division = 2 pupils and multiple comparison",{"kind":"bar_chart","orientation":"horizontal","title":"Favourite Open Day Programmes of Primary 3 Pupils","unitPerGrid":2,"items":[{"label":"Singing","value":12},{"label":"Drama","value":24},{"label":"Magic","value":18},{"label":"Dancing","value":16}]}],[2,"According to the bar chart \"Favourite Travel Destinations of Class 3C Pupils\" (1 vote per pupil: Japan 10, South Korea 5, Taiwan 6, Singapore 5):\n(a) Which two destinations have the same number of votes? (All must be correct) ______ and ______;\n(b) Given that Class 3C has 30 pupils in total, ______ pupils did not vote on that day.","(a) South Korea, Singapore; (b) 4",[],"(a) South Korea and Singapore both have 5 votes; (b) Total votes = 10 + 5 + 6 + 5 = 26 pupils, so 30 - 26 = 4 pupils did not vote. | Marking note: (a) All must be correct; (b) sum all 4 bars then subtract from 30.","fill","Finding absentees from class total minus votes; tied values (all-or-nothing)",{"kind":"bar_chart","orientation":"vertical","title":"Favourite Travel Destinations of Class 3C Pupils","unitPerGrid":1,"items":[{"label":"Japan","value":10},{"label":"South Korea","value":5},{"label":"Taiwan","value":6},{"label":"Singapore","value":5}]}],[1,"Study the bar chart \"Drinks Sold at the Tuck Shop Yesterday\" (each division represents 5 packs): Fresh Milk 25, Soya Milk 35, Orange Juice 15, Water 40.\n(a) The total packs sold of ______ and ______ equal the sales of Water (all must be correct);\n(b) The difference between the most-sold and least-sold drinks is ______ packs.","(a) Fresh Milk, Orange Juice; (b) 25",[],"(a) Fresh Milk (25) + Orange Juice (15) = 40 packs, matching Water (40 packs); (b) 40 - 15 = 25 packs. | Marking note: (a) All must be correct.","fill","Bar chart with 1 division = 5 units and sum of two bars equalling another",{"kind":"bar_chart","orientation":"vertical","title":"Drinks Sold at the Tuck Shop Yesterday","unitPerGrid":5,"items":[{"label":"Fresh Milk","value":25},{"label":"Soya Milk","value":35},{"label":"Orange Juice","value":15},{"label":"Water","value":40}]}],[2,"The school rules state that an extra-curricular activity class will open an additional class only if enrolment is \"more than 15 pupils\". According to the bar chart (each division represents 2 pupils): Choir 14, Math Olympiad 18, Swimming 15 (7 and a half divisions), Dancing 22. Which classes will open an additional class? (All must be correct)","Math Olympiad, Dancing",[],"\"More than 15 pupils\" does not include Swimming, which has exactly 15 pupils. Therefore, only Math Olympiad (18) and Dancing (22) qualify. | Marking note: All must be correct; including Swimming (15 pupils) receives 0 marks.","fill","\"More than 15\" excludes 15; reading half-divisions (1 division = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Enrolment in Extra-curricular Activity Classes","unitPerGrid":2,"items":[{"label":"Choir","value":14},{"label":"Math Olympiad","value":18},{"label":"Swimming","value":15},{"label":"Dancing","value":22}]}],[1,"Survey of how Class 3B pupils go to school: School Bus 9, MTR 7, Bus 6, On Foot 5.\n(a) If 1 icon represents 1 pupil, ______ icons should be drawn for School Bus;\n(b) ______ pupils take public transport (MTR and Bus) in total;\n(c) A suitable title for this pictogram is: \"______\".","(a) 9; (b) 13; (c) Ways Class 3B Pupils Go to School (any equivalent title)",[],"(a) 9 pupils for School Bus means 9 icons; (b) 7 + 6 = 13 pupils; (c) The title must specify the target group (Class 3B pupils) and the survey topic (ways to go to school). | Marking note: Exact marking for (a) and (b); deduct marks in (c) if target group or topic is missing.","fill","Constructing a 1-to-1 pictogram and writing a proper chart title",{"kind":"pictogram_1to1","title":"Ways Class 3B Pupils Go to School","unitPerIcon":1,"items":[{"label":"School Bus","count":9},{"label":"MTR","count":7},{"label":"Bus","count":6},{"label":"On Foot","count":5}]}],[1,"Study the bar chart \"Books Borrowed from the Library in One Week\" (each division represents 10 books): Storybooks 60, Science Books 40, Comic Books 80, Reference Books 20.\n(a) The most borrowed type is ______, with ______ books;\n(b) The number of Comic Books borrowed is ______ times that of Reference Books.","(a) Comic Books, 80; (b) 4",[],"(a) Comic Books has the tallest bar at 80 books; (b) 80 ÷ 20 = 4 times. | Marking note: 1 mark per blank.","fill","Bar chart with 1 division = 10 books and multiple comparison",{"kind":"bar_chart","orientation":"vertical","title":"Books Borrowed from the Library in One Week","unitPerGrid":10,"items":[{"label":"Storybooks","value":60},{"label":"Science Books","value":40},{"label":"Comic Books","value":80},{"label":"Reference Books","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "en") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
