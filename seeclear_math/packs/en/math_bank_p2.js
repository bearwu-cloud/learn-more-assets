(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">North</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Each ● represents 1 ' + (legendTxt || 'People') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Look at the beads on the abacus in the diagram and write down the three-digit numbers they represent:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Hundred ' + d[0] + ' Grain, ten places ' + d[1] + ' Place, the spot ' + d[2] + ' grain, together they are ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Hundred', 'Ten', 'One']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'Three hundred and five', 'Three hundred and fifty', 'Three hundred and fifty', 'Thirty-five'],
        ['608', 'Six hundred and eight', 'Six hundred and eight', 'Six hundred eighty', 'Sixty-eight'],
        ['409', '409', 'Four hundred nine', 'Four hundred ninety', 'Forty-nine'],
        ['702', 'Seven hundred and two', 'Seven hundred and two', 'Seven hundred and twenty', 'Seventy-two']
      ]);
      return H.mkQ(1, 'Put the three-digit number "' + pack[0] + '" Written as Chinese numerals (Chinese pronunciation):',
        pack[1], [pack[2], pack[3], pack[4]],
        'The tens digit is 0 and must be read as "zero," so it is pronounced as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['Five hundred seven', '507', '570', '57', '5007'],
        ['Eight hundred and forty years', '840', '804', '84', '480'],
        ['Nine hundred and twelve', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Written as Arab numerals:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Write out the hundred, ten, and three bits, fill in the blank with zero, done ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + a + '" Which number is it on?"',
        'Hundred', ['Ten', 'Position', 'A thousand'],
        'The third digit from the right is the hundreds place, ' + a + ' Representative ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + b + ' What is the value represented by "?"',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' In the ten position, it represents ' + b + ' Ten, that is ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'From ' + h + ' The hundred, ' + t + ' The ten sums ' + u + ' What are the numbers in the composition of \'one\'?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Compare "' + a + '" and "' + b + ' Which number is larger?',
        String(b), [String(a), 'Same size', 'Cannot be compared to others'],
        'All the hundred-digit figures are the same ' + h + ', compare tens places: 5 > 4, hence ' + b + ' Larger.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Fill in the numbers according to the pattern: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □, □ How much should be filled?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Add 50 each time: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Counting back according to the pattern: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □, □ How much should be filled?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Each time you subtract 100, you get 1 less for the hundreds place ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'What is 10 "100" combined?',
        '1 000', ['100', '110', '10 000'],
        'Ten times one hundred exactly makes one thousand (1,000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Which of the following three-digit numbers is a "double number"?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Look at the units digits: units digits are 0, 2, 4, 6, 8 are even numbers, only ' + even + ' Compliant.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'What are the "largest three-digit number" and the "smallest three-digit number"?',
        '999 and 100', ['999 and 101', '998 and 100', '1000 and 100'],
        'The smallest three-digit number is 100, and the largest three-digit number is 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Use the number cards "0, 4, 7" once each to form the 【smallest three-digit number】. What is the answer? (Be careful, don\'t put 0s in the hundreds place!) )',
        '407', ['047', '470', '704'],
        'The hundreds place cannot be zero; the smallest nonzero digit 4 must be used. Immediately place 0 in the tens digit to get 407!',
        { mode: 'fill', trap: 'The group has a minimum of three digits and cannot be zero in the hundreds of bits' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Use the number cards "2, 5, 8" once each to form the 【largest three-digit odd number】. What is the answer?',
        '825', ['852', '582', '285'],
        'For the odd units place, place the odd number 5, and place the remaining 8 and 2 in the highest order from highest to lowest, resulting in 825 (852 is an even number that doesn\'t fit the question!). )。',
        { mode: 'fill', trap: 'The largest odd number must be locked to an odd digit' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'By "' + start + '" Starting from this, subtract 1 and count down 4 times one by one. Which number will you reach?"',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Crossing hundreds of digits can easily skip ten places wrong' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'On a hundred, ten, or three-column arithmetic column, placing all [4 beads] on it, what is the "smallest three-digit number" that can be represented?',
        '103', ['400', '130', '004'],
        'For three hundred-person players, at least one bead must be placed; the remaining three beads must all be placed in the single position to be the minimum: 103!',
        { mode: 'fill', trap: 'The minimum three counting pillars must be kept at least one grain at the hundredth position' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Arrange "508, 580, 805, 850" from largest to smallest (points awarded only if all are correct):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Pay attention to the questions that are arranged in "largest to smallest" order: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Do not mistakenly arrange the direction from largest to smallest' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Several "' + num + ' How many \'10s\' are there in the 【total】 inside? (Be careful, even the hundred-digit digits need to be split into 10s!) )',
        tens + ' One', [(tens % 10) + ' One', Math.floor(tens / 10) + ' One', num + ' One'],
        'There are 10 10s for every 100, hence ' + num + ' There are a total of these ' + tens + ' A number of 10s (never just look at tens digits). ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Only look at tens digits and forget to count the tens in the hundreds place' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Word problem) Every 50 sheets of handmade paper comes in packs. The teacher needs to distribute 320 sheets to the students. How many packs should be bought at minimum? How many extra sheets will be left after purchase?',
        'Minimum 7 packs for 30 extra sheets', ['Buy at least 6 packs, 20 extra sheets', 'Minimum 7 packs for 20 more', 'Minimum 8 packs for 80 more'],
        '6 packs only have 300 sheets, not enough; 7 packs have 350 sheets enough, so an extra 350 - 320 = 30 sheets!',
        { mode: 'mc', trap: 'If you don\'t have enough to buy the whole pack, you need to buy one extra pack' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Think questions) Guess a three-digit number: (1) It is an even number; (2) The hundreds digit is the largest single-digit number; (3) The tens digit is 2 greater than the units digit; (4) The sum of all digits equals 15. What is this three-digit number?',
        '942', ['924', '951', '960'],
        'The hundreds place is 9, so tens + units = 15 - 9 = 6; Also, the tens place is greater than the ones place by 2, so tens are 4 and the ones place is 2 (even numbers), so the answer is 942!',
        { mode: 'mc', trap: 'Multi-condition reasoning digital combinations' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Align and add up from the units place: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'If you reach 10 digits, go to the top 10; if you reach 10 digits, go to the hundreds, and you\'ll get it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Align digit decreasing subtraction: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =(Note that the position aligns with the position! )',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Align the units to the individual places, and the tens to the ten digits: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' The Bakka ' + (b / 100) + ' One hundred = ' + ((a + b) / 100) + ' One hundred = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Known ' + a + ' + ' + b + ' = ' + sum + ', then ' + sum + ' − ' + b + ' How much is it?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Addition and subtraction are inverse operations; subtracting one addend yields the other ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Toy cars for sale ' + p1 + ' Yuan, sold in a building block box ' + p2 + ' How much do you have to pay in total for these two toys?',
        tot + ' Yuan', [Math.abs(p1 - p2) + ' Yuan', (tot - 10) + ' Yuan', (tot + 100) + ' Yuan'],
        p1 + ' + ' + p2 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Storybooks were held on the upper shelves ' + a + ' Originally, there is one below ' + b + ' Books. How many more books are there in the upper layers than in the lower layers?',
        diff + ' Original', [(a + b) + ' Original', (diff + 10) + ' Original', (diff - 10) + ' Original'],
        a + ' − ' + b + ' = ' + diff + ' Original.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Fill-in-the-blank: □+ ' + a + ' = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'The units and tens digits consecutively fill the decimal digit, just making 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Subtracting the hundreds digit results in zero, so no writing is needed; the answer is a two-digit number ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Calculate: ' + h + ' − ' + b + ' =(Be careful, the tens digit is 0, you need to borrow 1 from the hundreds, turn it into 9!) )',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' The units digit is not enough to subtract, borrowing 1 from the hundreds place, then the tens place becomes 9, and the units place becomes 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Turning a hundred to abide by forgetting the ten place becomes 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' =(Beware of ten digits 0 abdication! )',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'If the units place is insufficient, borrow 1 from the tens place (if the tens place is 0, borrow 1 from the hundreds place to become 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Zero in the middle cross to borrow a position' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' There are savings ' + a + ' Yuan, Bi ' + p[1] + '" More"' + diff + ' Yuan. ' + p[1] + ' How much have you saved?',
        b + ' Yuan', [(a + diff) + ' Yuan', (b + 10) + ' Yuan', (b - 10) + ' Yuan'],
        p[0] + ' More often, that is ' + p[1] + ' Less often, subtraction: ' + a + ' − ' + diff + ' = ' + b + ' Yuan (Never add up just because you see \'many\'!) )。',
        { mode: 'fill', trap: 'Contrarian comparisons show bullish but declining instead' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Boys do ' + a + ' Fewer people than girls. ' + diff + ' People. How many girls are there?',
        b + ' People', [(a - diff) + ' People', (b - 10) + ' People', (a + b) + ' People'],
        'Fewer boys, meaning more girls, using addition: ' + a + ' + ' + diff + ' = ' + b + ' People (Never subtract just because you see \'few\'!) )。',
        { mode: 'fill', trap: 'Reverse comparison is less frequent but rather increased' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − □ = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Subtrahend = minuend - difference = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Unknown subtraction is misused for addition' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'There are apples inside the shop ' + apples + ' Orange ' + oranges + ' and chocolate ' + chocs + ' Box. How many fruits are there in the store?',
        tot + ' One', [(tot + chocs) + ' One', (apples + chocs) + ' One', (oranges + chocs) + ' One'],
        'Chocolate is not fruit (unnecessary information), total number of fruits = ' + apples + ' + ' + oranges + ' = ' + tot + ' Someone!',
        { mode: 'fill', trap: 'Unnecessary information interference (chocolate is not fruit)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Write word problems) Dad brought 500 yuan and bought a pair ' + p1 + ' Yuan sneakers and one ' + p2 + ' How much should I recover from the backpack?',
        change + ' Yuan', [tot + ' Yuan', (500 - p1) + ' Yuan', (change + 10) + ' Yuan'],
        'Horizontal: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Two-step shopping and consecutive discounts to get them back' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Discussion question) Xiao Ming calculated "' + a + ' + ' + b + '"" at that moment, accidentally pulled it ' + b + ' The ten digits "5" are mistaken for "8." How much more incorrect is the result of his calculation than the correct answer?',
        '30', ['3', '300', '80'],
        'The tens were overlooked by 8 - 5 = 3 tens, so the result is 30!',
        { mode: 'mc', trap: 'Misread that the tens difference is tens instead of few' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', and more ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Subtract from left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', then subtract ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'From left to right: ' + a + ' + ' + b + ' = ' + (a + b) + ', then subtract ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'From left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', and more ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Originally on the bus ' + start + ' Passengers arrive at the station ' + off + ' Get off the bus, and have more ' + on + ' Board. How many passengers are on the bus now?',
        ans + ' Position', [(start - off - on > 0 ? start - off - on : start) + ' Position', (start + off + on) + ' Position', (ans + 2) + ' Position'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' Position.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Clever calculation: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Let\'s start by compiling the following: ' + a + ' + ' + c + ' = 100, then add up ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'The library originally housed children\'s storybooks ' + orig + ' Books are lent out in the morning ' + out + ' This afternoon, the classmates returned it ' + ret + ' Edition. How many copies are there now?',
        ans + ' Original', [(orig - out - ret) + ' Original', (orig + out + ret) + ' Original', (ans + 10) + ' Original'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' Original.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Mum brought 300 NTD to buy groceries ' + p1 + ' Yuan, used to buy fruit ' + p2 + ' Yuan, how much yuan is left?',
        ans + ' Yuan', [(p1 + p2) + ' Yuan', (tot - p1 + p2) + ' Yuan', (ans + 10) + ' Yuan'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' Yuan.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'Class 2A does ' + c1 + ' Person, Class 2B has it ' + c2 + ' Person, Class 2C has it ' + c3 + ' How many students are there in these three classes of Grade 2?',
        ans + ' People', [(c1 + c2) + ' People', (ans + 10) + ' People', (ans - 10) + ' People'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' People.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'What is the correct calculation order when calculating "120 - 40 + 30"?',
        'From left to right: calculate 120 - 40 = 80, then 80 + 30 = 110',
        ['First, calculate 40 + 30 = 70, then calculate 120 - 70 = 50', 'First, calculate 120 + 30 = 150, then subtract 40 and then subtract 70', 'Whichever is easier is counted for later'],
        'Addition and subtraction without parentheses must be calculated "from left to right" in sequence! Calculate the last 40+30 first will result in an incorrect answer of 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'The florist originally had 400 roses, sold in the morning ' + sold + ' Branches, newly shipped at noon ' + restock + ' Branches. How many roses are there in the flower shop now?',
        ans + ' Branch', [(start - sold) + ' Branch', (start + sold - restock) + ' Branch', (ans + 10) + ' Branch'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' Branch.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Yes ' + a + ' Yuan, ' + p[1] + ' Yes ' + b + ' Two people bought one portion together ' + price + ' After the birthday gift, how much yuan is left?',
        ans + ' Yuan', [(a + b) + ' Yuan', (a + b + price) + ' Yuan', (ans + 10) + ' Yuan'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' Yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' + ' + c + ' =(Very high frequency trap: Do not calculate first ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Counting from left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', and more ' + c + ' Sure ' + ans + ' (Mistakenly added first.) ' + b + '+' + c + ' It can be wrong ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'a-b+c mistakenly rounded b+c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' + ' + c + ' =(Hint: You can add "+."' + c + '" Move the plus sign to the front first!" )',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Moving with symbols: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Move with symbols to adjust the order' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'There are trains inside the train after arriving at the station ' + off + ' People get off the carriage, ' + on + ' People boarded the train, and now there was a share in the carriage ' + now + ' People. May I ask how many passengers there are on the bus?',
        orig + ' Position', [(now - off + on) + ' Position', (now + off + on) + ' Position', (orig + 2) + ' Position'],
        'Reverse the reconstruction: subtract the boarding parts, add back the ones who get off: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' Position!',
        { mode: 'fill', trap: 'Backwards, it turns out the numbers are opposite' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Clever calculation: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Subtract two numbers in a row = subtract the sum of two numbers: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Consecutive subtraction and rounding are different from a-b+c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'Box B contains marbles ' + b + ' Kernels, Box A has more than Box B ' + d1 + ' Smaller units in C boxes than in Jia boxes ' + d2 + ' Grains. How many balls are in Box C?',
        c + ' grain', [(b - d2) + ' grain', (b + d1 + d2) + ' grain', a + ' grain'],
        'First, find Box A = ' + b + ' + ' + d1 + ' = ' + a + ' grain; Then find Box C = ' + a + ' − ' + d2 + ' = ' + c + ' grain.',
        { mode: 'fill', trap: 'Two-step consecutive comparison to clearly see the reference target' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Calculate: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', then subtract ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'After the whole hundred step back, subtract again' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Written word problems) Level 1 is present ' + a + ' Person, Grade 2 has it ' + b + ' Person, Grade 3 has it ' + c + ' People. How many more people are in total in Primary One and Grade Two than in Grade Three?',
        diff + ' People', [(a + b) + ' People', (a + b + c) + ' People', (diff + 10) + ' People'],
        'Horizontal layout: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' People.',
        { mode: 'word', trap: 'The sum of the two sets is then calculated by the third group' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Discussion question) Basketball A originally had more apples than basketball B. Mum took it from basketball A ' + move + ' After placing apples in basket B, the two baskets have exactly the same number of apples. How many more apples does basket A originally have than basket B?',
        diff + ' One', [move + ' One', (move + 10) + ' One', (move * 4) + ' One'],
        'Jia is insufficient ' + move + ' There are many at once ' + move + ' The gap between the two baskets has narrowed ' + move + ' + ' + move + ' = ' + diff + ' Originally, there were many such cases ' + diff + ' Someone!',
        { mode: 'mc', trap: 'The difference from moving more to compensate less is twice the number of moves' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Put the continuous addition expression "' + expr + '" is rewritten as a multiplication equation and the answer is written:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Yes ' + times + ' One ' + n + ' Add, write ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Fill-in-the-blank: □ × ' + a + ' = ' + prod + ', how much should be filled in the □ square?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Back ' + a + ' Multiplication table: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Which of the following equames has the same answer as "' + a + ' × ' + b + '" Equal?"',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Commutative multiplication: swap the multiplicand and the position of the multiplier, and the product remains unchanged (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calculate: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 ' + a + ' The sum equals 0, and any number multiplied by 0 is 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calculate: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 ' + a + ' Exactly ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Each box of egg tarts has it ' + per + ' Mum bought it ' + boxes + ' How many egg tarts are there in total?',
        tot + ' One', [(per + boxes) + ' One', (tot + per) + ' One', (tot - boxes) + ' One'],
        per + ' × ' + boxes + ' = ' + tot + ' One.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'Ants (6 legs each)' : 'Puppies (4 legs each)';
      return H.mkQ(1, 'There is one on the grass ' + n + ' Only ' + ani + ' How many legs do they have in total?',
        (legs * n) + ' Strip', [(legs + n) + ' Strip', (legs * (n + 1)) + ' Strip', (legs * (n - 1)) + ' Strip'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' Strip.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' How many days are there in a week?',
        days + ' Heaven', [(weeks * 5) + ' Heaven', (weeks + 7) + ' Heaven', (days + 7) + ' Heaven'],
        '1 week = 7 days, ' + weeks + ' × 7 = ' + days + ' Heaven.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Each sticker book can hold 10 stickers, ' + n + ' How many stickers can be applied in this sticker book?',
        (n * 10) + ' Zhang', [(n + 10) + ' Zhang', (n * 5) + ' Zhang', (n * 10 + 10) + ' Zhang'],
        '10 × ' + n + ' = ' + (n * 10) + ' Zhang.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Red beads are present ' + base + ' The number of blue beads is that of red beads ' + k + ' How many blue beads are there?',
        ans + ' grain', [(base + k) + ' grain', (ans + base) + ' grain', (ans - k) + ' grain'],
        base + ' × ' + k + ' = ' + ans + ' grain.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Students lined up during morning assembly ' + r + ' Travel, every line has one ' + c + ' How many students are there in total?',
        tot + ' People', [(r + c) + ' People', (tot + r) + ' People', (tot - c) + ' People'],
        c + ' × ' + r + ' = ' + tot + ' People.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '" is equivalent to "' + a + ' × □", how much should □ fill in the square?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' One ' + a + ' Add one more ' + a + ', a total of ' + (b + 1) + ' One ' + a + ', that is ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Multiplication meaning: Adding 1 more means the multiplier adds 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Compare "0 × ' + n + '"" and "0+." ' + n + '", which result is larger?',
        '0 + ' + n + ' Larger', ['0 × ' + n + ' Larger', 'The two are equal', 'Both are 0'],
        '0 × ' + n + ' = 0, but 0 + ' + n + ' = ' + n + ', so 0+ ' + n + ' Bigger!',
        { mode: 'mc', trap: '0 times any number equals 0, and 0 plus any number remains unchanged' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' And ' + friends + ' Each friend bought one ' + each + ' How many fish balls did they buy in total?',
        tot + ' grain', [(friends * each) + ' grain', (each + friends) + ' grain', (tot + each) + ' grain'],
        'Total number of people = ' + name + ' (1 person)+ ' + friends + ' Friends = ' + people + ' People! Bought together ' + each + ' × ' + people + ' = ' + tot + ' grain.',
        { mode: 'fill', trap: 'Main character and N friends (missing main characters)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'He put it in the shoe cabinet ' + pairs + ' How many sneakers are there in the shoe cabinet in total?',
        tot + ' Only', [pairs + ' Only', (pairs + 2) + ' Only', (pairs * 4) + ' Only'],
        '1 pair = 2 pairs, ' + pairs + ' Pair = 2 × ' + pairs + ' = ' + tot + ' Only!',
        { mode: 'fill', trap: 'Hidden quantity (1 pair = 2 pieces)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Each brush was sold ' + p + ' Yuan, Xiao Lang bought it ' + q + ' Branch, paying 60 yuan, how much should be recovered?',
        change + ' Yuan', [(p * q) + ' Yuan', (paid - p) + ' Yuan', (change + p) + ' Yuan'],
        'Total price = ' + p + ' × ' + q + ' = ' + (p * q) + ' yuan; Retrieved = 60 - ' + (p * q) + ' = ' + change + ' (Do not directly answer the total price!) )。',
        { mode: 'fill', trap: 'After multiplication, I forgot to subtract the original amount and sought to recover it' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Each pineapple bun is sold ' + p + ' Dollars. Dad bought \'half a dozen\' pineapple buns. How much did he have to pay in total?',
        tot + ' Yuan', [(p * 12) + ' Yuan', (p * 5) + ' Yuan', (p + 6) + ' Yuan'],
        'Half a dozen = 6 pieces, total must be paid ' + p + ' × 6 = ' + tot + ' Yuan.',
        { mode: 'fill', trap: 'Hidden quantity (half dozen = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Reflection question) Planted on the straight road in front of the school gate ' + trees + ' A tree, spaced apart from each other in every two adjacent trees ' + gap + ' metres. From the 1st tree to the last (the 1th ' + trees + ' ) How many metres apart are the trees? (Be careful to count the intervals!) )',
        dist + ' metres', [(trees * gap) + ' metres', ((trees + 1) * gap) + ' metres', (trees + gap) + ' metres'],
        trees + ' Between trees, there is only (' + trees + ' − 1) = ' + (trees - 1) + ' The interval! Distance = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' Rice (do not multiply directly). ' + trees + '!)。',
        { mode: 'word', trap: 'Number of tree planting intervals = number of trees minus 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 and 3 × 4', '2 × 5 and 3 × 4', '2 × 6 and 3 × 5', '2 × 7 and 3 × 4'],
        [18, '2 × 9 and 3 × 6', '2 × 8 and 3 × 6', '2 × 9 and 4 × 5', '3 × 5 and 2 × 9'],
        [24, '3 × 8 and 4 × 6', '3 × 7 and 4 × 6', '3 × 8 and 4 × 5', '4 × 7 and 3 × 8']
      ]);
      return H.mkQ(3, '(Discussion question) Which of the following sets of multiplication equations has products that exactly equal "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' The product of is also equal to ' + pack[0] + '。',
        { mode: 'mc', trap: 'Matching mnemonics for the same product but different multiplications' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Formula for multiplication: ' + d + ' × ' + q + ' = ' + n + ', so Shang is ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Take ' + n + ' Distribute the sugar evenly ' + d + ' How many pills did each child receive?',
        q + ' grain', [(q + 1) + ' grain', (n - d) + ' grain', (q - 1) + ' grain'],
        n + ' ÷ ' + d + ' = ' + q + ' grain.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Yes ' + tot + ' The apple, every ' + per + ' If you pack one bag, how many bags can it fit exactly?',
        bags + ' Bag', [per + ' Bag', (bags + 1) + ' Bag', (tot - per) + ' Bag'],
        tot + ' ÷ ' + per + ' = ' + bags + ' Bag.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'According to the multiplication formula "' + a + ' × ' + b + ' = ' + prod + ' Which division equation can be written?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'The product divided by one factor equals the other: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'In the division formula "' + n + ' ÷ ' + d + ' = ' + q + ' What are the divisors and quotients respectively?',
        'The divisor is ' + d + ', Shang is ' + q,
        ['The divisor is ' + n + ', Shang is ' + d, 'The divisor is ' + q + ', Shang is ' + d, 'The divisor is ' + d + ', Shang is ' + n],
        n + ' This is the divisor, ' + d + ' This is the divisor, ' + q + ' This is Shang.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Take ' + a + ' items were distributed evenly ' + a + ' Each person gets 1 item!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Any number divided by 1 still returns the original number ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Calculate: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'There are 0 sugar grains in the empty plate, distributed to ' + d + ' Each person gets 0 pills.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Buy ' + q + ' identical ballpoint pens are co-provided ' + tot + ' Yuan, how much does each ballpoint pen sell for?',
        p + ' Yuan', [(p + 1) + ' Yuan', (tot - q) + ' Yuan', (p - 1) + ' Yuan'],
        tot + ' ÷ ' + q + ' = ' + p + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'From ' + n + ' Inside it, subtract continuously ' + d + ', how many times do you need to subtract it to exactly reach zero?',
        q + ' Next', [d + ' Next', (q + 1) + ' Next', (n - d) + ' Next'],
        'Division is a simple algorithm for continuous subtraction: ' + n + ' ÷ ' + d + ' = ' + q + ' Next.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Inside the basket ' + a + ' The orange and ' + b + ' How many times more are there apples and oranges than apples?',
        k + ' Double', [(a - b) + ' Double', (k + 1) + ' Double', b + ' Double'],
        a + ' ÷ ' + b + ' = ' + k + ' Double.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' How many weeks is a day?',
        w + ' The week', [(w + 1) + ' The week', (days - 7) + ' The week', (w - 1) + ' The week'],
        days + ' ÷ 7 = ' + w + ' The week.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Fill-in-the-blank: □ ÷ ' + a + ' = ' + b + ', how much should be filled in □ square? (Be careful not to use division!) )',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividend = divisor × quotient = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'To find the dividend, multiplication is required' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' ÷ □ = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Divisor = dividend ÷ quotient = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Mistakenly using subtraction or multiplication to find unknown divisors' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' And ' + friends + ' Split the shares among friends ' + tot + ' How many stickers did each person receive?',
        each + ' Zhang', [Math.round(tot / friends) + ' Zhang', (each + 1) + ' Zhang', (tot - friends) + ' Zhang'],
        'Shared ' + name + ' (1 person)+ ' + friends + ' Friends = ' + people + ' People! Each person gets their share ' + tot + ' ÷ ' + people + ' = ' + each + ' Zhang.',
        { mode: 'fill', trap: 'The protagonist and N friends split equally (divisor N+1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Storybooks do ' + a + ' The number of storybooks is that of comic books ' + k + ' Times. How many comic books are there?',
        b + ' Original', [(a - k) + ' Original', (a + k) + ' Original', (b + 1) + ' Original'],
        'Many storybooks, few comic books. To find comic books, you need to use division: ' + a + ' ÷ ' + k + ' = ' + b + ' (See \'倍\' and do not mistakenly multiply!) )。',
        { mode: 'fill', trap: 'Inverse multiples are misused in multiplication' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Which of the following equations is "meaningful and has an answer equal to 0"?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 can be used as a dividend (0 ÷ 6 = 0), but 0 absolutely cannot be used as a divisor (6 ÷ 0 is meaningless)!',
        { mode: 'mc', trap: '0 cannot be used as a divisor' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'One long strip ' + len + ' Fold a ribbon centimetre in centimetres once, then fold it again (folding twice). How long is each segment after cutting?',
        ans + ' Centimetres', [(len / 2) + ' Centimetres', (len - 2) + ' Centimetres', (ans + 2) + ' Centimetres'],
        'Fold 1 to 2 segments, fold 2 times to 2 × 2 = 4 segments! Each segment is long ' + len + ' ÷ 4 = ' + ans + ' Centimetres (not divided by 2!) )。',
        { mode: 'fill', trap: 'Folding twice creates 4 segments instead of 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Write out word problems) The teacher has a red apple ' + a + ' and green apples ' + b + ' Divide all the apples evenly ' + d + ' Plate: How many apples are in each dish?',
        each + ' One', [tot + ' One', (each + 1) + ' One', (each - 1) + ' One'],
        'Total = ' + a + ' + ' + b + ' = ' + tot + ' Individuals; Each disc = ' + tot + ' ÷ ' + d + ' = ' + each + ' One.',
        { mode: 'word', trap: 'Two-step application: first sum and then divide evenly' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Thinking question) Make one long ' + tot + ' Wooden strips of centimetres were evenly "sawed off." ' + cuts + ' "Knife", how long is each small piece of wood in centimetres? (Careful: saw ' + cuts + ' How many sections does the knife become? )',
        each + ' Centimetres', [Math.round(tot / cuts) + ' Centimetres', (each + 1) + ' Centimetres', (tot - cuts) + ' Centimetres'],
        'Saw ' + cuts + ' The knife will be divided ' + cuts + ' + 1 = ' + segs + ' Paragraphs! Each segment is long ' + tot + ' ÷ ' + segs + ' = ' + each + ' centimetres (never divide directly). ' + cuts + '!)。',
        { mode: 'word', trap: 'Number of sawn segments = number of blades plus 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =(Write the quotient and remainder)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', the rest ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'In the division equation "□ ÷ with remainders ' + d + ' = 6 … ★ In ", what is the maximum remainder ★ can be?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'The remainder must be less than the divisor, so the maximum remainder = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Which of the following division equations with remainders is [incorrect]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        '31 ÷ 6 = 4 … In 7, if the remainder 7 is greater than the divisor 6, it means the quotient is not large enough (should the quotient be 5 with a remainder of 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Take ' + n + ' The particles are distributed evenly ' + d + ' Children, each got a share ' + q + ' How many pellets are left after the grains?',
        r + ' grain', [q + ' grain', (d - r) + ' grain', (r + 1) + ' grain'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', and the rest remains ' + r + ' grain.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Yes ' + n + ' The orange, every ' + per + ' If one bag is packed into one, how many bags can be filled at most? How many are left?',
        q + ' Bag, surplus ' + r + ' One', [r + ' Bag, surplus ' + q + ' One', (q + 1) + ' bags, 0 remaining', (q - 1) + ' Bag, surplus ' + (r + per) + ' One'],
        n + ' ÷ ' + per + ' = ' + q + ' (Bag)... ' + r + ' (individual).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'A number divided by ' + d + ', Shang is ' + q + ', the remainder is ' + r + ' 。 What is this number?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividend = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' How many weeks and how many days are in days?',
        w + ' Week zero ' + r + ' Heaven', [(w + 1) + ' Week zero ' + r + ' Heaven', r + ' Week zero ' + w + ' Heaven', w + ' Week zero ' + (7 - r) + ' Heaven'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Which of the following numbers divides by ? ' + d + ' After that, "no remainder"?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', which exactly divides the remainder without a remainder.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'In "□ ÷ ▲ = 5 ... ' + r + ' What is the divisor ▲ 【minimum】?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'The divisor must be greater than the remainder ' + r + ', so the minimum divisor is ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Put any "singular" (for example, ' + odd + ') divided by 2, what must be the remainder?',
        '1', ['0', '2', '3'],
        'Even numbers divided by 2 leave a remainder of 0; odd numbers divided by 2 always leave a remainder of 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'What is the largest integer that can be filled in grid □ to make "□ × ' + d + ' ＜ ' + n + '" Established?"',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', and ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', so the maximum fill is ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Each sticker is sold ' + p + ' Yuan, Xiaoqing has it ' + money + ' yuan, how many tickets can you buy? How much yuan is left?',
        q + ' Zhang, Yu ' + r + ' Yuan', [(q + 1) + ' Zhang, remainder 0 yuan', r + ' Zhang, Yu ' + q + ' Yuan', q + ' Zhang, Yu ' + (p - r) + ' Yuan'],
        money + ' ÷ ' + p + ' = ' + q + ' (Zhang)... ' + r + ' (yuan).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Yes ' + people + ' Children take taxis to the park, with each taxi carrying up to the maximum capacity ' + cap + ' People. At minimum, how many taxis are needed?',
        (full + 1) + ' vehicles', [full + ' vehicles', (full + 2) + ' vehicles', r + ' vehicles'],
        people + ' ÷ ' + cap + ' = ' + full + ' (vehicles)... ' + r + ' (person); the rest ' + r + ' You still need to sit in one extra vehicle (rounding up the method), which is the minimum required ' + (full + 1) + ' Vehicles!',
        { mode: 'fill', trap: 'Remainder roundup method (minimum required)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Every ' + need + ' The flowers are tied into a bouquet, and the flower shop has them ' + tot + ' How many complete bouquets can be formed at most from a single flower?',
        q + ' Bundle', [(q + 1) + ' Bundle', r + ' Bundle', (q - 1) + ' Bundle'],
        tot + ' ÷ ' + need + ' = ' + q + ' (Bundle)... ' + r + ' (Duo); The rest ' + r + ' If the buds are not enough, tie one bunch (remove tails), at most ' + q + ' Bundle!',
        { mode: 'fill', trap: 'Remainder rounddown method (maximum possible)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Teachers do ' + tot + ' A piece of candy, wanting to be distributed evenly ' + d + ' There were no students left. At minimum, how many more candy should the teacher \'buy\'?',
        add + ' grain', [r + ' grain', d + ' grain', (add + d) + ' grain'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + ' ； There are already surplus numbers ' + r + ' Grain, buy more ' + d + ' − ' + r + ' = ' + add + ' Just enough to gather enough to give out one round!',
        { mode: 'fill', trap: 'Fill in the remainder (divider minus remainder)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Inside the box ' + tot + ' Cookie, every ' + d + ' Pack one pack. At minimum, how many pieces do you need to \'take\' so that the rest can just fill a whole bunch?',
        r + ' Block', [(d - r) + ' Block', q + ' Block', d + ' Block'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + ' ； Put the excess remainder ' + r + ' Just take it and it\'s just divisor!',
        { mode: 'fill', trap: 'Distinguishing between taking (remainder) and adding (divisor minus remainder)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'In the "□ ÷ ' + d + ' = ' + q + ' … ★ In ", what can the dividend □ be the maximum?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'To maximize the dividend, the remainder must be the maximum value (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'The largest dividend must be taken by the largest remainder d-1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Red', 'Yellow', 'Blue', 'Green'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'The auditorium flags are arranged in sequence in sequence of four colours: red, yellow, blue, green, and so on ' + n + ' What colour are the colored flags?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Set every 4 sides: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' Group surplus ' + r + ' Face, remainder ' + r + ' Corresponding to each group\'s position ' + (r || 4) + ' The colour— ' + ans + '!',
        { mode: 'mc', trap: 'Periodic problems correspond to positions with remainders' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Red Pearl', 'Yellow pearl', 'Lan Zhu', 'White pearls', 'Green pearl'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Thinking question) A bracelet is strung repeatedly in groups of 5 pieces: red, yellow, blue, white, green ' + n + ' What colour beads are the grains? (Be careful, there will be no remainder!) )',
        'Green pearl', ['Red Pearl', 'Yellow pearl', 'White pearls'],
        n + ' ÷ 5 = ' + (n / 5) + ' The group happens to have no remainder, which means this piece is exactly the number 1 ' + (n / 5) + ' The last pearl in the group — Green Pearl (do not mistakenly answer the first red pearl!) )。',
        { mode: 'mc', trap: 'Cycle divisor (remainder 0) corresponds to the last term at the end of the group' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Write word problems) There are boys in Class 2A ' + boys + ' Renhe and girls ' + girls + ' People go to row, each small boat can carry at most ' + cap + ' People. How many small boats does the class need to rent at minimum?',
        boats + ' Boats', [Math.floor(tot / cap) + ' Boats', (boats + 1) + ' Boats', (tot % cap) + ' Boats'],
        'Total number of people = ' + boys + ' + ' + girls + ' = ' + tot + ' People; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (vessel)... ' + (tot % cap) + ' (person); The minimum requirement for the method of advancing is required ' + boats + ' Boats.',
        { mode: 'word', trap: 'First, add up the total number of people before using the method to charter the ship' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Look at the beads on the arithmetic column in the diagram and write down the four-digit numbers it represents:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'A thousand ' + d[0] + ', one hundred people ' + d[1] + ' Ten people ' + d[2] + ', one ' + d[3] + ', writing ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Thousand', 'Hundred', 'Ten', 'One']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'Three thousand and forty-five', 'Three thousand forty-five', 'Three thousand and forty-five', 'Three hundred forty-five'],
        ['5 208', 'Five thousand two hundred eight', 'Five thousand two hundred eight', 'Five thousand two hundred eight', 'Five thousand two hundred eighty'],
        ['7 060', 'Seven thousand and sixty', 'Seven thousand sixty', 'Seven thousand and six', 'Seven thousand six hundred']
      ]);
      return H.mkQ(1, 'Put the four-digit number "' + pack[0] + '" Written as Chinese numerals (Chinese pronunciation):',
        pack[1], [pack[2], pack[3], pack[4]],
        'The middle zero must be pronounced as "zero," and the trailing zero is not; it is pronounced as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'Four thousand and six hundred thousand', 'Four thousand zero six', 'Four thousand sixty', 'Four thousand six hundred'],
        ['6 009', 'Six thousand nine', 'Six thousand and nine hundred nine', 'Six thousand ninety', 'Six hundred and nine'],
        ['8 003', 'Eight thousand and three', 'Eight thousand and three hundred three', 'Eight thousand thirty', '8,300']
      ]);
      return H.mkQ(1, 'Put the four-digit number "' + pack[0] + '" Written as Chinese numerals (Chinese pronunciation):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Two consecutive zeros in the middle read only one "zero," pronounced as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['Two thousand and fifty', '2 050', '2 500', '2 005', '250'],
        ['5,304', '5 304', '5 340', '5 034', '534'],
        ['Nine thousand and eight', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Written as Arab numerals:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Align the four digits thousand, hundred, ten, and number to complete the 0 mark, and you get it ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + a + '" Which number is it on?"',
        'A thousand', ['Hundred', 'Ten', 'Ten thousand people'],
        'The 4th digit from the right is the thousands place, ' + a + ' Representative ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + b + ' What is the value represented by "?"',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' In the hundredth place, it represents ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Calculate: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'If there are no numbers in the hundreds place, you must add 0 and add them together ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Compare "' + a + '" and "' + b + ' Which one is larger?',
        String(b), [String(a), 'Same size', 'Cannot be compared to others'],
        'The thousands digit is the same, the hundreds digit is 9 > 8, hence ' + b + ' Larger.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'According to the order: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □, □ How much should be filled?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Add 500 each time: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'How many "' + unit + '" Together, it exactly equals 1,000?"',
        cnt + ' One', [(cnt * 2) + ' One', (cnt + 1) + ' One', (cnt === 10 ? 100 : 10) + ' One'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'How much larger is the "smallest four-digit number" than the "largest three-digit number"?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'From ' + th + ' Chiwa ' + t + ' What number is made up of tens?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (Hundreds and units digits are supplemented by 0).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Which of the following four-digit numbers does not need to be read as a Chinese digit?',
        '3 400', ['3 040', '3 404', '3 004'],
        'The two zeros in 3 400 end without reading (read as "3,400"); The other three numbers have zeros in between, so you must read "zero"!',
        { mode: 'mc', trap: 'Zeros at the end are not read, zeros in the middle are mandatory' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Use number cards "0, 3, 6, 8" once each to form the 【smallest four-digit number】. What is the answer?',
        '3 068', ['0 368', '3 608', '3 680'],
        'The thousands place cannot be zeros; first place the smallest nonzero number 3, then the hundreds place immediately followed by 0, and the rest arranged from smallest to largest to 3,068!',
        { mode: 'fill', trap: 'The group\'s smallest four bits and thousands cannot be zero' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Use number cards "1, 4, 7, 9" each to form the 【largest four-digit double number】. What is the answer?',
        '9 714', ['9 741', '9 471', '7 914'],
        'For even numbers, the units digit must be the even number 4. The remaining 9s, 7s, and 1s are placed in the highest places from largest to smallest to get 9 714 (9 741 is an odd number!). )。',
        { mode: 'fill', trap: 'The largest even digit must be locked to an even digit' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'By "' + start + '" Starting from this, subtract 1 and count back 4 times each time. Which number will you reach?"',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Consecutive declining across thousands of countdowns' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Arrange "4 080, 4 008, 4 800, 4 088" from smallest to largest (points awarded only if all are correct):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'First compare the hundreds place, then the tens place and the single place: 4,008 < 4,080 < 4,088 < 4,800.',
        { mode: 'mc', trap: 'Sort by the size of the multi-zero four-digit number' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Several "' + num + ' How many \'100\' are in the 【Total】 in ""?',
        h + ' One', [(h % 10) + ' One', Math.floor(h / 10) + ' One', (h * 10) + ' One'],
        'There are 10 100s for every 1,000, hence ' + num + ' Total ' + h + ' 100 (don\'t just look at the hundreds digits!) )。',
        { mode: 'fill', trap: 'Looking only at the hundreds digit, forget to count the hundreds in the thousands' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Discussion question) On thousands, hundreds, tens, and other four-column arithmetic columns, placing all [5 counting beads] on them, what are the "largest four-digit numbers" and "smallest four-digit numbers" represented, respectively?',
        'Maximum 5,000, minimum 1,004', ['Maximum 5,000, minimum 1,040', 'Maximum 5,555, minimum 1,004', 'Maximum 4,100, minimum 1,004'],
        'Placing all in the thousands, the maximum is 5,000; leaving 1 in the thousands, and the remaining 4 in the single digits, the minimum is 1,004!',
        { mode: 'mc', trap: 'The arithmetic column restricts the maximum and minimum four-digit numbers of bead arrays' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Thinking question) Use number cards "1, 5, 8, 9" each once to form a four-digit number closest to 6,000. What is the answer?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5,981 differs from 6,000 by only 19, making it the closest to 6,000 in all permutations!',
        { mode: 'mc', trap: 'The closest to 6000 requires using 59XX to maximize magnification' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' How many centimetres (cm) is equal to metres (m)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 metre = 100 centimetres, hence ' + m + ' Metre = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' How many metres is a centimetre?',
        m + ' metres', [(m * 10) + ' metres', (m * 100) + ' metres', (m + 1) + ' metres'],
        'Every 100 centimetres equals 1 metre, hence ' + (m * 100) + ' centimetre = ' + m + ' metres.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' metres ' + cm + ' How many centimetres is "centimetre" equal to?',
        tot + ' Centimetres', [(m * 10 + cm) + ' Centimetres', (m + cm) + ' Centimetres', (tot + 10) + ' Centimetres'],
        m + ' Metre = ' + (m * 100) + ' centimetres, plus ' + cm + ' centimetre = ' + tot + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' How many centimetres is in metres?',
        m + ' metres ' + cm + ' Centimetres', [cm + ' metres ' + m + ' Centimetres', (m * 10) + ' metres ' + cm + ' Centimetres', (m + 1) + ' metres ' + cm + ' Centimetres'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' metres ' + cm + ' Centimetres.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Length of a pencil (about 16 units)', 'Centimetre (cm)', 'Metre (m)', 'grams (g)', 'Litres (L)'],
        ['Length of the classroom blackboard (approximately 4 units)', 'Metre (m)', 'Centimetre (cm)', 'kilograms (kg)', 'Millilitres (mL)'],
        ['Height of a double-decker bus (approximately 4 units)', 'Metre (m)', 'Centimetre (cm)', 'grams (g)', 'minutes'],
        ['Width of a storybook (approximately 18 units)', 'Centimetre (cm)', 'Metre (m)', 'kilograms (kg)', 'Hours']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"", which length unit is best filled in parentheses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Shorter objects are in centimetres (cm); blackboards, buses, flagpoles, and swimming pools are in metres (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'How many centimetres is "half a metre"?',
        '50 centimetres', ['5 cm', '500 centimetres', '10 centimetres'],
        '1 metre = 100 centimetres, half a metre = 100 ÷ 2 = 50 centimetres.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'The red cord is long ' + a + ' cm, blue cord length ' + b + ' cm, how many metres and centimetres are the two ropes combined in length?',
        '1 metre ' + (tot - 100) + ' Centimetres', ['1 metre ' + tot + ' Centimetres', '2 metres ' + (tot - 100) + ' Centimetres', (tot - 100) + ' Centimetres'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 metre ' + (tot - 100) + ' Centimetres.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'A 1-metre-long ribbon is cut off ' + cut + ' After centimetres, how many centimetres remain?',
        rem + ' Centimetres', [(cut - 1) + ' Centimetres', (rem + 10) + ' Centimetres', (100 + cut) + ' Centimetres'],
        '1 metre = 100 centimetres; 100 − ' + cut + ' = ' + rem + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Height: 1 metre 35 cm, ' + p[1] + ' Height is 128 cm. Who is taller? How many centimetres is tall?',
        p[0] + ' Higher, higher ' + diff + ' Centimetres', [p[1] + ' Higher, higher ' + diff + ' Centimetres', p[0] + ' Taller, 17 cm tall', 'Both of them were equally tall'],
        '1 metre 35 cm = 135 cm > 128 cm, height 135 - 128 = ' + diff + ' Centimetres.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'To measure the length of a school playground track, which measuring tool is most convenient?',
        'Roller (or pull ruler)', ['15 cm short ruler', 'Triangle ruler', 'Scale'],
        'Longer distances are suitable for measuring with a roller or a long pull tape.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'The armor rope is long ' + a + ' cm, length of rope B ' + b + ' cm, plus how many centimetres long is a C-type rope? The total of three cables is exactly 2 metres?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 metres = 200 cm; 200 − ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Each step Xiaoming takes is 50 centimetres, so the number of steps he takes is exactly right ' + m + ' Metres?',
        steps + ' Step', [m + ' Step', (steps * 2) + ' Step', (steps + 1) + ' Step'],
        m + ' Metre = ' + (m * 100) + ' centimetres; ' + (m * 100) + ' ÷ 50 = ' + steps + ' Step.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' metres ' + cm + ' How many centimetres is "centimetre"? (Be careful, add 0 to the tens place!) )',
        tot + ' Centimetres', [(m * 10 + cm) + ' Centimetres', (m * 100 + cm * 10) + ' Centimetres', (m + cm) + ' Centimetres'],
        m + ' Metre = ' + (m * 100) + ' centimetres, plus ' + cm + ' centimetre = ' + tot + ' centimetres (no ' + (m * 10 + cm) + ' Or ' + (m * 100 + cm * 10) + ' Centimetres! )。',
        { mode: 'fill', trap: 'Meterized centimetres omission to fill in the tens place 0' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Compare "' + m + ' metres ' + cm + ' centimetres" and "' + v2 + ' Which is longer?',
        v2 + ' centimetres longer', ['Both are equally long', m + ' metres ' + cm + ' centimetres longer', 'Cannot be compared to others'],
        m + ' metres ' + cm + ' centimetre = ' + v1 + ' Centimetres < ' + v2 + ' Centimetres!',
        { mode: 'mc', trap: 'X metres Y centimetres are mistaken for XY0 centimetres' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Arrange "2 metres 5 cm, 250 cm, 198 cm, 3 metres" from shortest to longest (points awarded only if all pairs are paired):',
        '198 cm < 2 metres 5 cm < 250 cm < 3 metres',
        ['198 cm < 250 cm < 2 metres 5 cm < 3 metres', '2 metres 5 centimetres < 198 centimetres < 250 centimetres < 3 metres', '3 metres < 250 centimetres < 2 metres 5 centimetres < 198 centimetres'],
        'Fully developed centimetres: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Mix metres and centimetres in order' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'A length of cloth ' + m + ' Rice, cut off ' + cut + ' How many centimetres are left for handicrafts?',
        rem + ' Centimetres', [(cut - m) + ' Centimetres', (rem + 100) + ' Centimetres', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' Centimetres'],
        m + ' Metre = ' + (m * 100) + ' centimetres; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' Centimetres.',
        { mode: 'fill', trap: 'Metres are not converted directly from centimetres' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' High ' + a + ' centimetres, by ' + p[1] + '" Short"' + diff + ' Centimetres. ' + p[1] + ' How tall is it in centimetres?',
        b + ' Centimetres', [(a - diff) + ' Centimetres', (b + 10) + ' Centimetres', (a + 100) + ' Centimetres'],
        p[0] + ' Shorter, that is ' + p[1] + ' Higher, use addition: ' + a + ' + ' + diff + ' = ' + b + ' Centimetres!',
        { mode: 'fill', trap: 'Reverse comparison shows shortness but rather increase' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'After folding a rope in half into two equal parts, the length measured is ' + half + ' Centimetres. How many metres and centimetres was this rope originally long?',
        '1 metre ' + (full - 100) + ' Centimetres', [half + ' Centimetres', '2 metres ' + (full - 100) + ' Centimetres', '1 metre ' + half + ' Centimetres'],
        'Original length = ' + half + ' + ' + half + ' = ' + full + ' Centimetre = 1 metre ' + (full - 100) + ' Centimetres.',
        { mode: 'mc', trap: 'Fold in half to restore the original length, then convert to metres and centimetres' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Word problem) Haoran jumped 1 metre 28 centimetres on his first jump, and 1 metre 35 centimetres on his second jump. How many centimetres is the difference between the two jumps totaling 3 metres?',
        rem + ' Centimetres', [tot + ' Centimetres', (rem + 100) + ' Centimetres', (300 - j1) + ' Centimetres'],
        'The total of the two jumps = 128 + 135 = 263 cm; 300 - 263 = 300 cm difference ' + rem + ' Centimetres.',
        { mode: 'word', trap: 'The number of compound names was first unified to centimetres, then subtracted consecutively' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Write word problems) Tie a bamboo pole 1 metre 20 cm long and a bamboo pole 1 metre 10 cm long together, with the overlapping part in the middle 15 cm long. After tying, how long is the total length of the long bamboo pole in centimetres?',
        ans + ' Centimetres', [(a + b) + ' Centimetres', (a + b + ov) + ' Centimetres', (a + b - 2 * ov) + ' Centimetres'],
        '120 + 110 − 15 = ' + ans + ' centimetres (only once at the overlap!) )。',
        { mode: 'word', trap: 'Join overlap minus one overlap length' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Looking at the attached clock face, what time and minute is it now?',
        h + ' At that time ' + m + ' Points', [(h + 1) + ' At that time ' + m + ' Points', h + ' At that time ' + (m / 5) + ' Points', Math.round(m / 5) + ' At that time ' + (h * 5) + ' Points'],
        'The hour hand just passed ' + h + ', the long hand (minute hand) points to the number ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' Points), yes ' + h + ' At that time ' + m + ' Points.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Looking at the clock face in the diagram, what time is it now?',
        h + ' 30 minutes into the day', [h + ' 6 minutes', (h + 1) + ' 30 minutes into the day', '6 o\'clock ' + (h * 5) + ' Points'],
        'The hour hand is there ' + h + ' And ' + (h === 12 ? 1 : h + 1) + ' Right in the middle, the minute hand points to 6, yes ' + h + ' hour 30 minutes (' + h + ' Half past the hour).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' How many minutes are in an hour?',
        (hrs * 60) + ' minutes', [(hrs * 100) + ' minutes', (hrs * 30) + ' minutes', (hrs + 60) + ' minutes'],
        '1 hour = 60 minutes, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minutes.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '"1 hour ' + m + ' How many minutes is "minutes"?',
        tot + ' minutes', [(100 + m) + ' minutes', (m + 1) + ' minutes', (tot + 10) + ' minutes'],
        '60 + ' + m + ' = ' + tot + ' minutes.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' How many hours and minutes are equal to minutes?',
        '1 hour ' + m + ' minutes', ['1 hour ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minutes', '2 hours ' + m + ' minutes', '1 hour ' + (60 - m) + ' minutes'],
        tot + ' − 60 = ' + m + ', so it is 1 hour ' + m + ' minutes.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'The minute hand moves clockwise from the number 12 to the number ' + g + ' How many minutes have passed in total?',
        (g * 5) + ' minutes', [g + ' minutes', (g * 10) + ' minutes', (g * 60) + ' minutes'],
        'Each large tick the minute hand moves is 5 minutes, so it moves ' + g + ' Large grid = ' + g + ' × 5 = ' + (g * 5) + ' minutes.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Chinese class is here ' + h + ' At that time ' + m1 + ' Starting from the split, in ' + h + ' At that time ' + m2 + ' End of the session. How many minutes is this lesson?',
        (m2 - m1) + ' minutes', [(m2 + m1) + ' minutes', m2 + ' minutes', (m2 - m1 + 10) + ' minutes'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minutes.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Now, yes ' + h + ' At that time ' + m + ' minutes, and what time will it be one hour later?',
        (h + 1) + ' At that time ' + m + ' Points', [h + ' At that time ' + (m + 1) + ' Points', (h + 2) + ' At that time ' + m + ' Points', (h + 1) + ' At that time ' + (m + 10) + ' Points'],
        'After 1 hour, the hour hand moves 1 more position, and the minutes remain unchanged: ' + (h + 1) + ' At that time ' + m + ' Points.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'How many minutes are in "half an hour" and "one hour"?',
        '30 minutes and 60 minutes', ['50 minutes and 100 minutes', '15 minutes and 30 minutes', '20 minutes and 60 minutes'],
        '1 hour = 60 minutes, half an hour = 30 minutes.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'The cartoon is here ' + h + ' At that time ' + m1 + ' Start and play ' + dur + ' Minutes, at what time and at what point does it end?',
        h + ' At that time ' + (m1 + dur) + ' Points', [(h + 1) + ' At that time ' + (m1 + dur) + ' Points', h + ' At that time ' + dur + ' Points', h + ' At that time ' + (m1 + dur - 10) + ' Points'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' Divided, hence the meaning ' + h + ' At that time ' + (m1 + dur) + ' Points.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'How many steps does the hour hand move clockwise after completing "1 full turn"?',
        '1 large grid (1 hour)', ['5 Large grid', '12 large grids', '60 large grids'],
        'The minute hand completes one full revolution = 60 minutes = 1 hour, and the hour hand moves exactly one large square.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Looking at the clock face in the diagram, which of the following times is the most accurate?',
        h + ' At that time ' + m + ' Points', [(h + 1) + ' At that time ' + m + ' Points', h + ' At that time ' + (m + 5) + ' Points', h + ' At that time ' + (m - 5) + ' Points'],
        'The hour hand had just passed ' + h + ', the minute hand exceeded the limit ' + (Math.floor(m / 5) * 5) + ' Score more ' + (m % 5) + ' Small grid, that is ' + h + ' At that time ' + m + ' Points.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Looking at the attached clock face, what time and minute is it now? (Ultra-high frequency trap: be careful not to reach the single hand yet.) ' + (h + 1) + '!)',
        h + ' 55 minutes into the hour', [(h + 1) + ' 55 minutes into the hour', (h + 1) + ' 11 minutes into the day', h + ' 11 minutes into the day'],
        'The minute hand points to 11 (55 minutes) and is close to the hour, while the single hand is very close ' + (h + 1) + ' But it still hasn\'t passed ' + (h + 1) + ', so it still is ' + h + ' 55 minutes!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55 minutes When the hour hand is slightly closer, it is easy to misread by an extra hour' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'The story timeline is by ' + h + ' Starting at 40 minutes and continuing until ' + (h + 1) + ' Ends at 15 minutes. How many minutes does it last? (Past the hour!) )',
        '35 minutes', ['25 minutes', '55 minutes', '75 minutes'],
        'Staggered bridge to hour: ' + h + ':40 → ' + (h + 1) + ':00 is 20 minutes; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 is 15 minutes; Total 20 + 15 = 35 minutes!',
        { mode: 'fill', trap: 'The elapsed time of the hour should not be directly reduced or significantly reduced' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'The art class is here ' + h + ' Classes start at 45 minutes and start for 35 minutes. When and when will classes end?',
        (h + 1) + ' 20 minutes', [h + ' 80 minutes', (h + 1) + ' 10 minutes into the day', (h + 1) + ' 35 minutes into the day'],
        '45 + 35 = 80 minutes = 1 hour 20 minutes, rounded up to get the result ' + (h + 1) + ' 20 minutes!',
        { mode: 'mc', trap: 'Spend 60 minutes and get 1 hour (not 100 points)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'The bus is here ' + h + ' We arrived at the destination at 10 minutes and drove for a total of 30 minutes. What time and time did the bus depart?',
        (h - 1) + ' 40 minutes into the hour', [h + ' 40 minutes into the hour', (h - 1) + ' 20 minutes', (h - 1) + ' 80 minutes'],
        'If 10 points are not enough, 30 points are deducted; borrowing 1 hour equals 60 points: ' + (h - 1) + ' 70 minutes - 30 minutes = ' + (h - 1) + ' 40 minutes!',
        { mode: 'mc', trap: 'Count backward to start time and borrow 60 points across the hour' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'The wall clock shown in the attached image is 10 minutes ahead of the correct time. What is the correct time now?',
        h + ' 15 minutes into the morning', [h + ' 35 minutes into the day', (h - 1) + ' 15 minutes into the morning', h + ' 25 minutes'],
        'The clock display is shown ' + h + ' Time 25 minutes, because the clock is "fast" by 10 minutes, the correct time must be reduced back to 10 minutes: ' + h + ' 15 minutes (do not add by mistake!) )。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'The clock is fast, please reduce the correct time' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' After reviewing for 1 hour and 10 minutes, ' + p[1] + ' Review took 75 minutes. Who spent the longer time reviewing? How many minutes is it?',
        p[1] + ' Longer, lasting 5 minutes', [p[0] + ' Longer, lasting 35 minutes', p[1] + ' Longer, lasting 65 minutes', 'Both were equally tall'],
        '1 hour 10 minutes = 60 + 10 = 70 minutes < 75 minutes, ' + p[1] + ' Length 75 - 70 = 5 minutes.',
        { mode: 'mc', trap: '1 hour 10 minutes is mistaken for 110 minutes' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Word problem) The first class starts at 8:30 AM (35 minutes), followed by a 15-minute break, followed by the second class (35 minutes). When does the second class end?',
        '9:55', ['9:40 AM', '10:05', '9:15'],
        'Total duration = 35 + 15 + 35 = 85 minutes = 1 hour 25 minutes; 8 hours 30 minutes plus 1 hour 25 minutes = 9 hours 55 minutes!',
        { mode: 'word', trap: 'Add three consecutive segments to round up to hours' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Word question) The visit to the Science Museum starts at 8:45 AM and ends at 11:20 AM. How many hours and minutes does the visit last?',
        '2 hours 35 minutes', ['3 hours 25 minutes', '2 hours 25 minutes', '3 hours 35 minutes'],
        '8:45 → 10:45 is 2 hours; 10:45 → 11:20 is 35 minutes; A total of 2 hours and 35 minutes!',
        { mode: 'word', trap: 'Stepping down after two hours and minutes' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Which time of day do the English abbreviations "a.m." and "p.m." respectively?',
        'a.m. stands for morning, p.m. stands for afternoon',
        ['a.m. for afternoon, p.m. for morning', 'Both represent morning', 'A.M. represents evening and p.m. represents noon'],
        'In the morning (midnight to before noon), use a.m.; in the afternoon (noon to midnight) use p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Xiao Ming eats breakfast every morning at 7:30 a.m. to prepare for school. What should be recorded?',
        '7:30 a.m. (7:30 a.m.)', ['7:30 p.m. (7:30 p.m.)', '19:30 a.m.', '7:30 PM'],
        'Morning is considered a.m.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'If a family eats dinner at 7 p.m., what should be recorded using the 12-hour time system?',
        '7:00 p.m. (7:00 p.m. sharp)', ['7:00 a.m. (7:00 a.m. sharp)', '7:00 a.m. sharp', '7:00 noon'],
        'From 12:00 noon until midnight is considered p.m., and 7:00 p.m. is recorded as 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'How many hours does a day (or day) have in total? How many revolutions does the hour hand make on the clock face?',
        '24 hours, 2 rotations', ['12 hours, 1 rotation', '24 hours, one rotation', '60 hours, 2 rotations'],
        '12 hours in the morning + 12 hours in the afternoon = 24 hours, with the hour hand completing 2 full revolutions.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' How many hours are there in a day?',
        (d * 24) + ' Hours', [(d * 12) + ' Hours', (d * 60) + ' Hours', (d + 24) + ' Hours'],
        '1 day = 24 hours, ' + d + ' Day = ' + d + ' × 24 = ' + (d * 24) + ' Hours.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'On the same day, which of the following is the "earliest"?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Morning (a.m.) is earlier than afternoon (p.m.), with 8:15 a.m. being the earliest.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'On the same day, which of the following is the "lateest"?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. is closest to midnight, the latest hour.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'After school, Xiaoqing looked at the attached wall clock to prepare for homework. What time should be marked as this time?',
        '3:45 p.m. (3:45 p.m.)', ['3:45 a.m. (3:45 a.m.)', '4:45 p.m.', '3:09 p.m.'],
        'School ends in the afternoon (p.m.), and the clock clock is 3:45 p.m., which is 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'The library is in the morning ' + h + ' At that time, the gate was opened, ' + add + ' What time is it after hours?',
        'Morning ' + (h + add) + ' At that time', ['Afternoon ' + (h + add) + ' At that time', 'Morning ' + (h + add + 1) + ' At that time', 'Morning ' + (h - add) + ' At that time'],
        h + ' + ' + add + ' = ' + (h + add) + ', it was still not past noon, so it was morning ' + (h + add) + ' At that time.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'Afternoon ' + h + ' Shi Zheng began practicing swimming, ' + add + ' What time is it in hours?',
        'Afternoon ' + (h + add) + ' The time was right', ['Morning ' + (h + add) + ' The time was right', 'Afternoon ' + (h + add + 1) + ' The time was right', 'Afternoon ' + (h + 1) + ' The time was right'],
        'Afternoon ' + (h + add) + ' The time was right.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'How many hours is "half a day"?',
        '12 hours', ['6 hours', '24 hours', '30 hours'],
        '1 day = 24 hours, half day = 24 ÷ 2 = 12 hours.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'What time is the start of the day?',
        'Midnight 12:00 (late night)', ['12:00 noon', '6:00 AM (Sunrise)', '6:00 PM (sunset)'],
        'Each day starts at midnight and ends at midnight (24 hours).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'When eating lunch at noon, if the clock points to 12:30, should it be written as "AM (a.m.)" or "PM (PM)"?',
        '12:30 PM (12:30 p.m.)', ['12:30 a.m.', 'It was neither morning nor afternoon', '1:30 p.m'],
        'After noon, exactly 12:00 PM enters the afternoon! 12:30 PM is recorded as 12:30 p.m.; 12:30 a.m. is the third watch of the night!',
        { mode: 'mc', trap: '12:30 noon misspelled a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Late at night, when everyone is already asleep, 15 minutes past midnight (12:15 PM), should you write "a.m." or "p.m."?',
        '12:15 a.m. (12:15 a.m.)', ['12:15 p.m. (12:15 p.m.)', '1:15 p.m.', '12:15 noon'],
        '12:00 AM marks the start of a new day, so 15 minutes after midnight is 12:15 a.m. (12:15 AM)!',
        { mode: 'mc', trap: '12:15 late at night misspelled p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'It was morning now ' + h + ' Shi Zheng, pass again ' + add + ' What time is after hours? (Watch out for past noon!) )',
        'Afternoon ' + end + ' The time was right', ['Morning ' + end + ' The time was right', 'Afternoon ' + (h + add) + ' The time was right', 'Morning ' + (h + add) + ' The time was right'],
        'From the morning ' + h + ' It was past noon ' + (12 - h) + ' hours, the rest ' + end + ' hours enter the afternoon, so it is called afternoon ' + end + ' The right time!',
        { mode: 'mc', trap: 'After noon, I forgot to change the morning to afternoon' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Shops open in the morning ' + h1 + ' Open until the afternoon ' + h2 + ' How many hours was it in operation in total?',
        diff + ' Hours', [Math.abs(h1 - h2) + ' Hours', (diff + 1) + ' Hours', (diff - 1) + ' Hours'],
        'Morning ' + h1 + ' It is available until noon at 12 noon ' + (12 - h1) + ' hours, from 12 noon to afternoon ' + h2 + ' Occasionally ' + h2 + ' hours, total ' + diff + ' hours (not available). ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Hours after noon cannot be directly subtracted from two numbers' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Arrange the four times on the same day—12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.—from early to late (points awarded only if all are correct):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. is the earliest in the early morning! Then comes 9:00 a.m., 12:30 p.m., and finally 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. is the earliest time of the day' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'From "Morning." ' + h + ' It has been exactly 12 hours since the time of \'Shizheng\'. What moment could that be?',
        'Afternoon ' + h + ' The time was right', ['Morning ' + h + ' The time was right', 'Early the next morning ' + h + ' The time was right', '12:00 p.m. sharp'],
        'After 12 hours, just as the hour switched from morning to the same hour, afternoon ' + h + ' The right time!',
        { mode: 'mc', trap: 'After 12 hours, the clock remains unchanged but the morning and afternoon are alternated' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Word problem) Ka Yan is at night ' + bed + ' At that time (' + bed + ':00 p.m.) went to bed and went to bed the next morning ' + wake + ' At that time (' + wake + ':00 a.m.) When she got up, how many hours did she sleep in total?',
        hrs + ' Hours', [Math.abs(bed - wake) + ' Hours', (hrs + 2) + ' Hours', (hrs - 1) + ' Hours'],
        'Evening ' + bed + ' It is available until midnight at 12 o\'clock ' + (12 - bed) + ' hours, midnight to morning ' + wake + ' Occasionally ' + wake + ' hours, total ' + hrs + ' Hours!',
        { mode: 'word', trap: 'Sleep hours across midnight are added in segments' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Application question) The exhibition hall is open from 10:30 AM to 2:00 PM. How many hours and minutes is it open in total?',
        '3 hours 30 minutes', ['4 hours and 30 minutes', '8 hours 30 minutes', '2 hours and 30 minutes'],
        '10:30 a.m. → 12:00 noon = 1 hour 30 minutes; Add 12:00 → 2:00 p.m. = 2 hours; A total of 3 hours 30 minutes!',
        { mode: 'word', trap: 'Total operating hours including half an hour at noon' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Which of the following is the face value of the legal tender \'banknote\' in circulation in Hong Kong?',
        '50 yuan', ['5 yuan', '2 yuan', '30 yuan'],
        'Hong Kong banknotes come in denominations of 10, 20, 50, 100, 500, and 1000 dollars; 5 dollars and 2 dollars are coins, but there is no 30 dollar banknote.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 sheet ' + pack[0] + ' Yuan banknotes, just enough to exchange for as many notes ' + pack[1] + ' Yuan banknotes?',
        pack[2] + ' Zhang', [(pack[2] * 2) + ' Zhang', (pack[2] + 1) + ' Zhang', (pack[2] - 1 || 10) + ' Zhang'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' Zhang.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'The red envelope contained it ' + n100 + ' Zhang 100 NTD, ' + n50 + ' Zhang 50 yuan and he ' + n20 + ' A 20-dollar bill, how many dollars are there?',
        tot + ' Yuan', [(tot + 20) + ' Yuan', (tot - 50) + ' Yuan', (n100 + n50 + n20) + ' Yuan'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'The price tag on the toy rack reads "$."' + d + '.' + c + ' 0" represents how many yuan and jiao?',
        d + ' Yuan ' + c + ' Horn', [d + ' Yuan ' + (c * 10) + ' Horn', c + ' Yuan ' + d + ' Horn', (d + c) + ' Yuan'],
        'Before the decimal point, the element (' + d + ' Yuan), the first decimal place after the decimal point is the angle (' + c + ' Angle).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'A box of colored pens for sale "' + d + ' Yuan ' + c + ' What should be written on the price tag?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' Yuan ' + c + ' The angle is written as the price tag as $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Buy a pencil case to sell ' + price + ' Yuan, pay one 100-dollar bill, how much should you recover?',
        change + ' Yuan', [(change + 10) + ' Yuan', (change - 10) + ' Yuan', price + ' Yuan'],
        '100 − ' + price + ' = ' + change + ' Yuan.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'One book for sale ' + p1 + ' Sold as a box of puzzles ' + p2 + ' How much do you have to pay in total for these two items?',
        tot + ' Yuan', [Math.abs(p1 - p2) + ' Yuan', (tot - 10) + ' Yuan', (tot + 10) + ' Yuan'],
        p1 + ' + ' + p2 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Xiao Qing bought a box for $' + price.toFixed(2) + ' Sushi, pay one 50-dollar bill, how much should you get back?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Reduced by 50 yuan first ' + d + ' Yuan Yu ' + (50 - d) + ' Yuan, then subtract 0.5 yuan to get $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'There was one 50-dollar bill in my wallet, ' + n10 + ' 10 yuan and a sum ' + n5 + ' 5 yuan each, how many yuan are there?',
        tot + ' Yuan', [(tot + 5) + ' Yuan', (tot - 10) + ' Yuan', (50 + n10 + n5) + ' Yuan'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Among the banknotes currently in circulation in Hong Kong, which one has the largest denomination?',
        '1,000 yuan', ['500 yuan', '100 yuan', '2,000 yuan'],
        'The largest banknote in Hong Kong is the 1,000 dollar (commonly known as the "Golden Bull").', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Bread is sold for $' + d1 + '.30, milk for $' + d2 + '.50, how much is the total retail price?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Yuan plus Yuan Obtains ' + (d1 + d2) + ' Yuan, 3 jiao plus 5 jiao, totaling 8 jiao, totaling $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Which of the following items is the cheapest?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'First, compare the yuan bit (19 < 20), then compare the corner bit (8 jiao < 9 jiao), so $19.80 is the cheapest.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Compare two price tags "$."' + d + '.50" and "$' + d + '.05", which of the following statements is "correct"?',
        '$' + d + '.50 Yes ' + d + ' 0.5 yuan, compared to $' + d + '.05(' + d + ' Yuan 5 cents) expensive',
        ['Both are priced the same, both are high ' + d + ' Yuan 5 jiao', '$' + d + '.05 is more expensive', '$' + d + '.50 Yes ' + d + ' Yuan 5 cents'],
        'The first decimal place is the jiao (50 cents = 5 cents), and the second place is the cents (05 cents), with a difference of 0.4 jiao and 5 cents!',
        { mode: 'mc', trap: 'Confuse .50 (5 cents) with .05 (5 cents)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Buy toys for $' + price.toFixed(2) + ', pay a 50-dollar bill, how much should you get back? (Be careful, refund 1 dollar and it could become 10 cents!) )',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Do not miscalculate $.) ' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Whole subtract jiao forgetting to retreat to yuan 1' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Zhihao was covered in 20-dollar bills all over him. He wanted to buy one to sell ' + price + ' For a dollar toy, how many 20-dollar bills do you have to pay at minimum?',
        notes + ' Zhang', [(notes - 1) + ' Zhang', (notes + 1) + ' Zhang', price + ' Zhang'],
        (notes - 1) + ' Zhang Wei ' + ((notes - 1) * 20) + ' If it\'s not enough, at least you have to pay ' + notes + ' Zhang (Together ' + (notes * 20) + ' Yuan)!',
        { mode: 'fill', trap: 'The number of banknotes paid is further reduced' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'A school bag for sale ' + p + ' Yuan, my mother paid [2 50 NTD bills]. How much should I recover?',
        change + ' Yuan', [(p - 50) + ' Yuan', (change + 10) + ' Yuan', (50 + change) + ' Yuan'],
        '2 tickets 50 yuan = 100 yuan; Should recover 100 - ' + p + ' = ' + change + ' Yuan.',
        { mode: 'fill', trap: 'Multiple bills count the total payment amount first' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Juice is sold for $' + d1 + '.50, cake sold for $' + d2 + '.50. How much do you have to pay for these two items in total?',
        tot + ' Yuan', [(d1 + d2) + ' Yuan', '$' + (d1 + d2) + '.50', (tot + 1) + ' Yuan'],
        '5 jiao + 5 jiao = 1 yuan, hence ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' Yuan!',
        { mode: 'fill', trap: 'Two 5 jiao rounded up to 1 dollar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Xiao Lang only had one 50-yuan bill and wanted to buy one ' + p1 + ' Yuan\'s storybook and a box ' + p2 + ' Yuan building blocks. Is the money he brought enough? How much yuan do he still owe?',
        'Not enough, still owed ' + need + ' Yuan', ['Enough, the rest ' + need + ' Yuan', 'Not enough, still owed 22 yuan', 'Just right'],
        'Total price = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' Yuan > 50 yuan, still owed ' + (p1 + p2) + ' − 50 = ' + need + ' Yuan.',
        { mode: 'mc', trap: 'Determine if you have enough money and ask for the difference' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Write the word problem) Each box of colored clay is sold ' + p + ' Aunt Chen bought 3 boxes and paid 1 100-dollar bill. How much should she get back?',
        change + ' Yuan', [tot + ' Yuan', (100 - p) + ' Yuan', (change + 10) + ' Yuan'],
        '3 boxes total price = ' + p + ' × 3 = ' + tot + ' yuan; Retrieved = 100 - ' + tot + ' = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Multiply by the total price and then recover from 100 NTD' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Discussion question) Using the current banknotes in circulation in Hong Kong (10 dollars, 20 dollars, 50 dollars, 100 dollars), we can just make \'80 dollars\'. How many banknotes are needed at minimum? Which ones are there?',
        '3 tickets (one each of 50, 20, and 10 dollars)',
        ['4 tickets (4 tickets for 20 NTD)', '2 tickets (50 and 30 yuan)', '8 tickets (8 tickets for 10 NTD)'],
        'There are no 30-dollar bills! At minimum, you need 1 50-dollar bill + 1 20-dollar bill + 1 10-dollar bill = 3 bills.',
        { mode: 'mc', trap: 'Meet the minimum number of banknotes (no 30-dollar bill)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Looking at the attached scale, which is heavier, Apple or Sydney?',
        leftHeavy ? 'Apples are heavier' : 'Sydney is heavier',
        [leftHeavy ? 'Sydney is heavier' : 'Apples are heavier', 'Both weigh the same', 'Cannot be compared to others'],
        'The side of the balance scale that sinks is heavier, while the raised side is lighter, hence ' + (leftHeavy ? 'Apple' : 'Sydney') + ' Heavier.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('Apple', 'Sydney', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Looking at the attached scale (each large compartment represents 100 g), how much does this bag of cookies weigh, in grams (g)?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'The pointer was pointed ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'How many grams (g) are in 1 kilogram (kg)?',
        '1,000 grams', ['100 grams', '10 grams', '500 grams'],
        '1 kilogram = 1,000 grams.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' How many grams is a kilogram?',
        (kg * 1000) + ' Grams', [(kg * 100) + ' Grams', (kg * 10) + ' Grams', (kg + 1000) + ' Grams'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' Grams.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['One pack of chips (about 60 units)', 'grams (g)', 'kilograms (kg)', 'Centimetre (cm)', 'Metre (m)'],
        ['One large watermelon (about 4 units)', 'kilograms (kg)', 'grams (g)', 'Centimetre (cm)', 'Hours'],
        ['One coin (about 5 units)', 'grams (g)', 'kilograms (kg)', 'Metre (m)', 'Litres (L)'],
        ['The weight of an elementary school student (about 25 units)', 'kilograms (kg)', 'grams (g)', 'Centimetre (cm)', 'Millilitres (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" Which weight unit is best used inside the parentheses?',
        pack[1], [pack[2], pack[3], pack[4]],
        'For lighter items, use grams (g); For heavier items or human weight, use kilograms (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Looking at the attached image, the left and right trays of the scale are kept in horizontal balance, the left tray holds 1 orange, and the right tray holds 200 g of French bars. How much does this orange weigh?',
        '200 grams', ['100 grams', '400 grams', '0 grams'],
        'Keeping the balance level means the left and right sides are equally heavy, so the orange weighs 200 grams.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 orange', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'How many grams is "half a kilogram"?',
        '500 grams', ['50 grams', '5 grams', '250 grams'],
        'Half of 1,000 grams is 500 grams.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'A pack of cookies weighs a bunch ' + a + ' Grams, weighing a pack of peanuts ' + b + ' Grams, how much do the two packs weigh in total?',
        tot + ' Grams', [Math.abs(a - b) + ' Grams', (tot + 100) + ' Grams', (tot - 100) + ' Grams'],
        a + ' + ' + b + ' = ' + tot + ' Grams.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Each box of butter weighs ' + g + ' Grams, how many boxes of butter in total weigh exactly 1 kilogram?',
        cnt + ' Box', [(cnt * 2) + ' Box', (cnt + 1) + ' Box', '10 boxes'],
        '1 kilogram = 1,000 grams, ' + cnt + ' × ' + g + ' = 1,000 grams.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'A 1-kilogram bag of sugar is used to make cakes ' + use + ' After the grams, how many grams are left?',
        rem + ' Grams', [(use - 100) + ' Grams', (rem + 100) + ' Grams', (1000 + use) + ' Grams'],
        '1 000 − ' + use + ' = ' + rem + ' Grams.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'The storybook in my backpack is heavy ' + a + ' Ke, a heavy exercise book ' + b + ' Grams. How much more grams does a storybook weigh than a workbook?',
        diff + ' Grams', [(a + b) + ' Grams', (diff + 100) + ' Grams', (diff - 10) + ' Grams'],
        a + ' − ' + b + ' = ' + diff + ' Grams.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Comparing "1 kilogram" and "950 grams," which is heavier? How much does it weigh?',
        '1 kilogram is heavier, weighing 50 grams', ['950 grams is heavier, weighing 949 grams', 'Both weigh the same', '1 kilogram is heavier, weighing 150 grams'],
        '1 kilogram = 1,000 grams > 950 grams, weight 1,000 - 950 = 50 grams.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'See the diagram on the scale (each large compartment represents 100 g, each small division represents 50 g), the pointer stops at the center of the two large compartments. How many grams does this bunch of bananas weigh?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Each small bar represents 50 g, indicated by the pointer ' + g + ' g (Careful, not 5 g!) )。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Half-bar reading on the scale (half of 100 g equals 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'What happens if you place "1 kilogram of cotton" and "1,000 grams of iron blocks" at opposite ends of the scale?',
        'Maintain horizontal balance (both weigh the same).', ['The side of the iron block sank', 'The cotton side sinks', 'Cotton will fly'],
        '1 kilogram = 1,000 grams; the two weigh exactly the same, regardless of volume size or material!',
        { mode: 'mc', trap: 'Misjudging weight by material or volume' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Measuring fruit with a balance: apples weigh heavier than oranges, snow pears weigh heavier than apples. Which fruit is the lightest? (Pay attention to asking the lightest!) )',
        'Orange', ['Apple', 'Sydney', 'Cannot be compared to others'],
        'From heaviest to youngest: Sydney > Apple > Orange, so \'橙\' is the lightest (do not mistakenly answer \'Sydney!\') )。',
        { mode: 'mc', trap: 'The transmission of three objects is the lightest counterquestion' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'See the diagram to keep the balance balanced: the weight of 1 pineapple equals the weight of 3 identical lemons. If each lemon weighs less ' + sm + ' Grams, how much does one pineapple weigh?',
        big + ' Grams', [sm + ' Grams', (sm * 2) + ' Grams', (sm + 3) + ' Grams'],
        sm + ' × 3 = ' + big + ' Grams.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 Pineapple', '3 lemons', 0), trap: 'Balance and quantitative substitution' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'A bowl of grapes and bowls placed on a scale weighed together ' + tot + ' Grams, given the weight of the empty bowl ' + bowl + ' Grams, how much net weight is this bowl of grapes?',
        net + ' Grams', [(tot + bowl) + ' Grams', tot + ' Grams', (net - bowl) + ' Grams'],
        'Net weight = ' + tot + ' − ' + bowl + ' = ' + net + ' Grams.',
        { mode: 'fill', trap: 'Weighing bowls in succession, forgetting to reduce the empty bowls' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Fruit bags are heavy ' + a + ' Grams, heavier than bag B ' + diff + ' Grams. How much does a bag of fruit weigh in grams?',
        b + ' Grams', [(a + diff) + ' Grams', (b + 100) + ' Grams', (a - 100) + ' Grams'],
        'If A is heavier, then B is lighter, subtract it: ' + a + ' − ' + diff + ' = ' + b + ' Grams.',
        { mode: 'fill', trap: 'Comparing the opposite direction only makes the weight worsen' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Write the word problem) Take ' + n + ' Oranges of the same weight are placed on a scale, totaling the total weight ' + tot + ' Grams. How much does each orange weigh?',
        each + ' Grams', [(tot * n) + ' Grams', (tot - n) + ' Grams', (each + 50) + ' Grams'],
        'Each orange weight = ' + tot + ' ÷ ' + n + ' = ' + each + ' Grams.',
        { mode: 'word', trap: 'Divide the total weight evenly to find the weight of a single item' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Thinking question) The balance shows that 1 Hami melon weighs as much as 2 snow pears, and 1 snow pear weighs as much as 3 peaches. May I ask, how many peaches weigh the same as 1 Hami melon?',
        '6', ['5', '3', '4'],
        '2 pears = 2 × 3 = 6 peaches, so 1 melon weighs the same as 6 peaches (never mix 2 + 3 = 5!). )。',
        { mode: 'mc', trap: 'Double balance substitution requires multiplication rather than addition' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Looking at the attached image, what kind of angle is this?',
        'Right angle', ['Acute angle', 'Obtuse angle', 'Straight angle'],
        'The two sides are perpendicular to each other (perfectly aligned with a right angle on a triangular ruler), which is a right angle.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Looking at the diagram, this angle is smaller than a right angle. What angle is it called?',
        'Acute angle', ['Right angle', 'Obtuse angle', 'Curves'],
        'An angle with a mouth smaller than a right angle is called an "acute angle."',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Looking at the diagram, this angle is larger than a right angle. What angle is it called?',
        'Obtuse angle', ['Acute angle', 'Right angle', 'Straight angle'],
        'An angle with a mouth larger than a right angle (but not drawn into a straight line) is called an "obtuse angle."',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'What is a "corner" made of?',
        '1 vertex and 2 straight edges', ['2 vertices and 1 straight edge', '1 vertex and 2 curves', '3 vertices and 3 straight edges'],
        'Each corner has one pointed vertex and two straight edges extending from the vertex.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Arrange "blunt angles, acute angles, and right angles" from smallest to largest (points awarded only if all pairs are paired):',
        'Acute < Right < obtuse', ['Right angle< acute angle < obtuse angle', 'Obtuse < Right < Acute angle', 'Acute < obtuse < right angle'],
        'An acute angle is smaller than a right angle, and a blunt angle is larger than a right angle, so acute angle < right angle < obtuse angle.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'See the attached clock face (' + h + ' Hour), what is the smaller angle formed between the hour and minute hands?',
        'Right angle', ['Acute angle', 'Obtuse angle', 'Not horns'],
        'At 3 o\'clock and 9 o\'clock exactly, the hour and minute hands are perpendicular to each other!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'See the attached clock face (' + h + ' Hour), what is the smaller angle between the hour and minute hands?',
        'Acute angle', ['Right angle', 'Obtuse angle', 'Circular'],
        'The opening is smaller than the right angle at 3 o\'clock, so it is an acute angle.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'See the attached clock face (' + h + ' Hour), what is the smaller angle between the hour and minute hands?',
        'Obtuse angle', ['Acute angle', 'Right angle', 'No horns'],
        'The opening is larger than the right angle at 3 o\'clock, so it is an obtuse angle.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'How many right angles are there on the cover of a rectangular math textbook?',
        '4', ['2', '3', '1'],
        'All four corners of a rectangle are right angles.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'What are the three angles of the right triangle ruler in our pencil case?',
        '1 right angle and 2 acute angles', ['All three are right angles', '1 right angle, 1 acute angle, 1 obtuse angle', '2 right angles and 1 acute angle'],
        'A right triangle ruler must have one right angle and two acute angles.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'If you don\'t have a protractor on hand, what is the most accurate way to check whether an angle is a \'right angle\'?',
        'Use the right angle of a triangle ruler (or the square angle of paper) to align and coincide',
        ['Use a ruler to measure the lengths of the two sides', 'Just guessing with your eyes', 'Measure the angle weight'],
        'Align the vertices of the right angle on a triangle ruler with both sides; a perfect alignment is a right angle.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'If you spread the two blades of scissors apart more and more, how will the angle formed between them change?',
        'Growing bigger and bigger', ['Getting smaller and smaller', 'Completely unchanged', 'Turns into a curve'],
        'The size of the corners depends on how much the two edges are "opened"—the larger the opening, the larger the angle!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'If you draw the two straight edges of an acute angle each 5 centimetres long with a ruler, what changes will the size of these angles become?',
        'Completely unchanged', ['It got bigger', 'It has become smaller', 'Become a right angle'],
        'The size of the corners depends only on the "width of the side opening," not on how long or short the edges are drawn!',
        { mode: 'mc', trap: 'Mistakenly thinking that the longer the edge, the bigger the horn' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Xiaoming uses a "5x magnifying glass" to look at a right angle in a book. What angle does he see in the magnifying glass?',
        'It is still a right angle', ['Turns into an obtuse', 'Becomes 5 right angles', 'Turns into an acute angle'],
        'The magnifying glass only looks at the thick and long lines, without changing the angle of the two sides, so it remains a right angle!',
        { mode: 'mc', trap: 'The magnifying glass mistakenly thought the angle had increased' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Compare the right angle of the classroom blackboard and the right angle of the small triangle ruler in hand. Which angle is larger?',
        'Two right angles are the same size', ['The right angle of the large blackboard is larger', 'The right angle of a small triangle ruler is larger', 'Cannot be compared to others'],
        'All right angles in the world open at exactly the same degree, the same size!',
        { mode: 'mc', trap: 'All right angles are equal in size' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Among the 3 interior angles of an obtuse triangle, how many obtuse angles can there be? What are the remaining angles?',
        'There is only one obtuse angle, and the other two are acute', ['There can be 2 obtuse angles', 'There is 1 obtuse angle, 1 right angle, and 1 acute angle', 'All three are obtuse'],
        'A triangle can have at most one obtuse angle (or one right angle); the other two must be acute!',
        { mode: 'mc', trap: 'A triangle has at most one obtuse angle' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Looking at the attached clock face "3 hours 30 minutes," is the angle between the hour and minute hands right, sharp, or obtuse? (Be careful, the hour hand has already passed 3!) )',
        'Acute angle', ['Right angle', 'Obtuse angle', 'Straight angle'],
        'At 3:30, the hour hand has reached exactly midway between 3 and 4, separated by only 2.5 large divisions (less than 3 major square angles) from the minute hand pointing to 6, so it is an acute angle!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: '3:30 Mistakenly Mistaken for a Right Angle (Actually an Acute)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Which of the following figures does \'not\' have the mathematical angle referred to as an angle?',
        'Circular', ['Square', 'Triangle', 'Rectangle'],
        'The two sides of an angle must be "straight lines." A circle has only curves and no straight sides, so there are no angles.',
        { mode: 'mc', trap: 'The edges of the corners must be straight edges' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Thinking question) From the same vertex O, draw three straight lines in different directions (like a fan with three open bones). How many angles can be counted in total in the diagram? (Remember to count the large angles that are joined together!) )',
        '3', ['2', '1', '6'],
        'One small corner on the left + one small corner on the right + one large corner together = 2 + 1 = 3 corners!',
        { mode: 'mc', trap: 'Counting the horns and forgetting to count the large horns merged' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Thinking question) If you cut one corner along a straight line from a rectangular handmade sheet of paper (the tangent line does not pass through other vertices), how many \'right angles\' are left in the remaining pentagonal paper?',
        '3 right angles (plus 2 additional obtuse angles)', ['4 right angles', '2 right angles', '5 right angles'],
        'Originally, 4 right angles were cut off by 1, leaving 3 right angles, and the new cut formed 2 obtuse angles!',
        { mode: 'mc', trap: 'Cutting off one corner of the rectangle leaves 3 right angles' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Looking at the attached figure, what are these two lines that intersect at right angles called?',
        'Vertical lines (perpendicular to each other)', ['Parallel lines', 'Curves', 'Diagonal'],
        'Two lines intersect at a right angle; they are perpendicular lines that are perpendicular to each other.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Look at the two intersecting straight lines in the diagram—are they perpendicular to each other?',
        'No, because their intersection does not form a right angle', ['Yes, as long as they intersect, they are always perpendicular', 'Yes, because they are all straight lines', 'Impossible to determine'],
        'Intersecting as acute and obtuse angles rather than right angles, so they are not perpendicular lines!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Two straight edges adjacent to a math textbook', 'The horizontal and vertical edges adjacent to the blackboard', 'The intersection of crossbeams and straight logs', 'Two adjacent edges of square floor tiles']);
      return H.mkQ(1, 'Which of the following best represents "mutually perpendicular lines"?',
        good, ['Two parallel tracks with straight tracks', 'The two sides of the English letter "V."', 'Slide with handrails on both sides'],
        good + ' Intersecting at a right angle, it forms a set of perpendicular lines.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'How many pairs of adjacent sides are perpendicular to each other (i.e., how many right angles) are there in a rectangle?',
        '4 pairs', ['2 pairs', '1 pair', '8 pairs'],
        'A rectangle has 4 right angles, each corresponding to a pair of adjacent perpendicular sides, totaling 4 pairs.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'In standard printed uppercase letters, which of the following letters contains "perpendicular line segments"?',
        good, ['V', 'W', 'Z'],
        'Alphabet ' + good + ' The horizontal and vertical strokes form a right angle to each other; V, W, and Z are all oblique acute angles.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Ten', 'Work', 'Earth', 'King', 'Fields']);
      return H.mkQ(1, 'Which of the following Chinese characters (in Font typeface) contains perpendicular strokes to each other?',
        good, ['People', 'Eight', 'Enter'],
        '"' + good + ' The horizontal and vertical strokes of " intersect at right angles and are perpendicular to each other.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Have you ever thought about drawing an exact vertical line from a single point to a straight line? What tool is best to use?',
        'Right triangle ruler', ['Compass', 'Eraser', 'Cotton rope'],
        'Align one right angle edge of the triangle ruler against the known straight line, then draw a line along the other right edge to draw a vertical line.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'In mathematical figures, what symbol do we usually draw at the intersection of two vertical lines to represent them being perpendicular to each other?',
        'A small square symbol (right-angle symbol)', ['A circle', 'A wavy line', 'An asterisk'],
        'Drawing a small square right angle symbol at the intersecting angle indicates that the two lines are perpendicular to each other.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Two straight lines intersect perpendicularly like the figure \'cross\'. How many right angles are formed around these intersections in total?',
        '4', ['1', '2', '3'],
        'All four corners of the cross-shaped crossing are right angles, totaling 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'The horizontal and vertical strokes of the English letter "T" are perpendicular to each other. How many right angles are there at their intersection?',
        '2', ['1', '4', '0'],
        'There is one right angle on each side of the intersection of the "T" point, totaling two right angles.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'How many right angles are there in the corner of the vertical stroke and the base horizontal stroke of the letter "L"?',
        '1', ['2', '4', '0'],
        'The "L" has only one right angle on the inner side.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Among the three sides of an equilateral triangle, are there any perpendicular sides to each other?',
        'No (because all three angles are acute)', ['There is 1 pair', 'There are 2 pairs', 'There are 3 pairs'],
        'An equilateral triangle has no right angles, so it has no perpendicular sides.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Looking at the diagram, these two slanted straight lines intersect to form a right angle. Are they \'vertical lines\'?',
        'Yes, as long as they intersect at right angles, it is a vertical line, and it does not have to be horizontal or vertical',
        ['No, the vertical line must be horizontal and vertical upward', 'No, because the lines are slanted', 'It can only be considered an acute angle'],
        '"Perpendicular" means the two lines are at a right angle (90°), so even if the entire set of shapes is rotated and tilted, they remain perpendicular to each other!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'A vertical line placed at an angle is mistakenly identified as not vertical' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'A square is divided into four parts by two diagonals intersecting. What is the relationship between the two diagonals of a square?',
        'Mutually perpendicular (intersecting as 4 right angles)', ['Parallel to each other', 'They do not intersect', 'Intersecting forms obtuse angles'],
        'The two diagonals of a square are perpendicular to each other at the center!',
        { mode: 'mc', trap: 'The diagonals of the square are perpendicular to each other' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Xiaoqing stands 3 metres outside the poolside. To walk the "shortest route" to the straight poolside, which route should she take?',
        'Follow a straight line perpendicular to the pool edge', ['Walk diagonally to the left', 'Walk diagonally to the right', 'Take the winding path'],
        'Among all connections from a point to a straight line, the "vertical segment is the shortest"!',
        { mode: 'mc', trap: 'The point to the perpendicular segment is the shortest' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'In the uppercase letter "H" in Founder Printed Typeface, how many right angles are formed in total, with one middle horizontal horizontal perpendicular to the left and right vertical columns?',
        '4', ['2', '1', '8'],
        'There is 1 right angle (2) above and below the left node, and 1 right angle (2) above and below the right node, totaling 4 right angles!',
        { mode: 'fill', trap: 'The numeral H is a right-angle number prone to missing both the upper and lower sides' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'If you draw a vertical line through a point P outside the line, how many lines can you draw at most?',
        'Only one can be drawn', ['You can draw 2 lines', 'Draw an infinite number of strips', 'Not even one line can be drawn'],
        'At a point outside the line, there is exactly one line perpendicular to the known line!',
        { mode: 'mc', trap: 'There is only one perpendicular line at a point outside the line' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Line A and line B intersect at a right angle. Which of the following statements is the most correct?',
        'Line A is perpendicular to line B, and line B is also perpendicular to line A (both perpendicular to each other)',
        ['Only line A is perpendicular; line B is not', 'Only the horizontal line is called the vertical line', 'The two lines are parallel to each other'],
        'Perpendicularity is the "mutual" relationship between two straight lines; one cannot be called a perpendicular line alone.',
        { mode: 'mc', trap: 'The vertical relationship is symmetrically reciprocal' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Thinking question) Use a ruler to draw the character \'田\' (field) made up of 4 small squares. How many 90° right angles are there in total of the 4 small squares? (Each small square has 4 corners)',
        '16', ['4', '8', '12'],
        'Each small square has 4 right angles inside, 4 × 4 = 16 right angles!',
        { mode: 'fill', trap: 'Grid: 4×4 = 16 internal right angles' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Thinking question) First, draw two mutually perpendicular line segments AB and BC on paper (intersecting point B), then connect points A and C to form a straight line. What kind of shape would you create?',
        'Right-angled triangle', ['Square', 'Rectangle', 'Equilateral triangle'],
        'The three straight sides form a triangle, and angle B is a right angle, so it must form a right triangle!',
        { mode: 'mc', trap: 'Two vertical line segments with their endpoints must form a right triangle' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Regarding the "square," which of the following statements is completely correct?',
        'All four sides are equal in length, and all four angles are right angles',
        ['Only two opposite sides are equal, and all four angles are right angles', 'The four sides are equal, but there are no right angles', 'Only three angles are right angles'],
        'A square satisfies simultaneously: all 4 sides equal + 4 angles are right angles.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Regarding the term "rectangle," which of the following statements is "correct"?',
        'The opposite sides are equal in length, and all four angles are right angles',
        ['All four edges must be equal', 'Only two angles are right angles', 'There are no parallel edges'],
        'The two pairs of opposite sides of a rectangle are equal, and all four angles are right angles.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'One side of a square ' + s + ' cm, how long are the other three sides in cm?',
        'All of them ' + s + ' cm', ['All of them ' + (s * 2) + ' cm', 'Unable to know', 'They are ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'All four sides of a square have equal lengths, so each is ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'A rectangle with the top side length ' + L + ' cm, left side length ' + W + ' cm。 How long are its lower and right sides in cm?',
        'Below ' + L + ' cm, right ' + W + ' cm',
        ['Below ' + W + ' cm, right ' + L + ' cm', 'Both are true ' + L + ' cm', 'Both are true ' + W + ' cm'],
        'Rectangular opposite sides are equal: bottom = top = ' + L + ' cm, right = left = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'What "commonalities" do squares and rectangles have?',
        'All four have straight sides, the opposite sides are equal, and all four angles are right angles',
        ['4 The edges are always equal', 'There are only 2 right angles', 'None of them are quadrilateral'],
        'Both are quadrilaterals, with four right angles, opposite sides equal and parallel.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'If you want to use 4 straws to form a "rectangle," which set of straws should you choose?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'The opposite sides of the rectangle must have two pairs of straws of equal length (5, 5 and 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'To build a square with 4 straws, what length must these 4 straws be?',
        '4 branches of equal length', ['Two branches are long, two are short', 'Three branches are equal, one branch is different', 'The four branches are all of different lengths'],
        'The four sides of a square must be exactly equal in length.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Wire to form a single side ' + s + ' For a square in cm, how many centimetres of wire are needed?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Four sides equal: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'A rectangular card is long ' + L + ' cm, width ' + W + ' cm, what is the total length of its four sides in cm?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Circle a square on the square dot matrix peg board; if the top edge is occupied, ' + g + ' then how many squares should the left side occupy?',
        g + ' Pattern', [(g * 2) + ' Pattern', (g - 1) + ' Pattern', (g + 1) + ' Pattern'],
        'The four sides of a square are equal in length, so each side occupies the same length ' + g + ' Pattern.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'How many straight sides and vertices must every quadrilateral have?',
        '4 straight edges, 4 vertices', ['3 straight edges, 3 vertices', '4 straight edges, 2 vertices', '5 straight edges, 5 vertices'],
        'As the name suggests, a quadrilateral has 4 straight sides and 4 corners (vertices).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'If you put two squares of exactly the same size side by side, what kind of shape would you get?',
        'Rectangle', ['Square', 'Triangle', 'Circular'],
        'After placing them side by side, the length doubles while the width remains unchanged, and the four corners remain right angles, so they are assembled into rectangles!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'According to the classification of quadrilaterals in Hong Kong primary school mathematics, which of the following statements is "correct"?',
        'A square is a special type of rectangle (a square is a rectangle).',
        ['A square is not a rectangle', 'All rectangles are squares', 'A rectangle is not a quadrilateral'],
        'The definition of a rectangle is "all four angles are right angles, with opposite sides equal." A square perfectly meets this condition, so a square is a special type of rectangle!',
        { mode: 'mc', trap: 'Hong Kong sets include definitions: a square is a rectangle' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'If you rotate a square piece of paper 45° to make it a sharp corner and place it upward (like a diamond), is it still a square?',
        'Still a square (the shape remains unchanged after the shape is rotated)',
        ['No, it has already become a triangle', 'No, the square must lie flat', 'Turns into a shape without right angles'],
        'Rotation does not change side lengths or right angles! It still has all four sides equal and all four corners are right angles, still a square!',
        { mode: 'mc', trap: 'A 45° rotating square is still a square' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'From a long sheet ' + L + ' cm, width ' + W + ' Cut out the "largest square" on a rectangular sheet of paper. What are the side lengths of this square in cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'The four sides of a square are of equal length, and the maximum length can only be taken as the shorter "width": ' + W + ' cm (if taken ' + L + ' cm The paper width is insufficient! )。',
        { mode: 'fill', trap: 'For rectangular scissors, the maximum square side length is taken as the width' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'From the longest ' + L + ' cm, width ' + W + ' Cut out the largest square (side length) from the rectangular paper of cm ' + W + ' cm), what are the length and width of the remaining small rectangle in cm?',
        W + ' cm and ' + (L - W) + ' cm',
        [L + ' cm and ' + (L - W) + ' cm', (L - W) + ' cm and ' + (L - W) + ' cm', W + ' cm and ' + W + ' cm'],
        'Haracho ' + L + ' Subtract cm ' + W + ' cm remainder ' + (L - W) + ' cm, and the other side is still the same ' + W + ' cm!',
        { mode: 'mc', trap: 'Cut the largest square and the remaining rectangle dimensions' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'At minimum, how many small square cardstock sheets of the same size are needed to form a "larger square" without overlapping?',
        '4 cards (2 × 2)', ['2 sheets', '3 photos', '6 sheets'],
        '2 cards form a rectangle, 3 cards form an L shape or a strip, and at least 2 × 2 = 4 cards are needed to form a larger square!',
        { mode: 'mc', trap: 'Minimum 4 (not 2) required for large squares' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'One long ' + tot + ' A centimetre-long rope forms a square exactly in centimetres. What are the side lengths of this square?',
        s + ' Centimetres', [(tot / 2) + ' Centimetres', (tot - 4) + ' Centimetres', (s + 2) + ' Centimetres'],
        'Square with equal four sides: ' + tot + ' ÷ 4 = ' + s + ' Centimetres.',
        { mode: 'fill', trap: 'The total length is the side length of a square by the opposite direction' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Thinking question) If you combine four small squares of the same size into a single \'field\' character, how many squares can you count in the whole figure? (Don\'t forget the large square outline!) )',
        '5', ['4', '6', '8'],
        '4 small squares + 1 large border square = 5 squares!',
        { mode: 'fill', trap: 'Number combination shape, forget to count the large square outline' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Thinking question) If you connect three small rectangles side by side to form a long bar (like three connected train cars), how many rectangles of various sizes can be counted in the diagram?',
        '6', ['3', '4', '5'],
        'Single section 3 + two connected segments 2 + three segments joined into a large rectangle 1 = 3 + 2 + 1 = 6 rectangles!',
        { mode: 'fill', trap: 'Counting rectangles forgets to count two sections and three sections merged' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['School', 'Park', 'The mall', 'Pool', 'Library', 'Station', 'Post office', 'Pavilion'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Looking at the attached image, "' + m.N + '" In "' + m.C + ' Which direction is \'\'?',
        'North', ['South', 'The East', 'West'],
        'The direction markers show the north above, ' + m.N + ' Yes ' + m.C + ' Above, that is, the north.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Looking at the attached image, "' + m.S + '" In "' + m.C + ' Which direction is \'\'?',
        'South', ['North', 'The East', 'West'],
        'Above is north, below is south, ' + m.S + ' Yes ' + m.C + ' Below the south, that is, the south.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Looking at the attached image, "' + m.E + '" In "' + m.C + ' Which direction is \'\'?',
        'The East', ['West', 'North', 'South'],
        'Left west, right east, ' + m.E + ' Yes ' + m.C + ' to the right, that is, the east.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Looking at the attached image, "' + m.W + '" In "' + m.C + ' Which direction is \'\'?',
        'West', ['The East', 'North', 'South'],
        'Left west, right east, ' + m.W + ' Yes ' + m.C + ' to the left, that is, the west.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['North', m.N], ['South', m.S], ['The East', m.E], ['West', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'See the attached image, located at "' + m.C + '"【' + pack[0] + ' 】What is the place?',
        pack[1], bads,
        'From ' + m.C + ' Towards ' + pack[0] + ' See, that\'s right ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'From which direction does the sun rise every morning? From which direction does it set in the evening?',
        'The east rises, the west sets', ['The west rises, the east sets', 'The north rises, the south falls', 'The south rises, the north falls'],
        'Sunrise in the east, sunset in the west.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['The East', 'West'], ['West', 'The East'], ['North', 'South'], ['South', 'North']]);
      return H.mkQ(1, 'and "' + pack[0] + ' Which direction is opposite to the opposite?',
        pack[1], [pack[0], pack[0] === 'The East' || pack[0] === 'West' ? 'North' : 'The East', pack[0] === 'The East' || pack[0] === 'West' ? 'South' : 'West'],
        'East and west are opposite, south and north are opposite.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'When you stand facing "north," which three directions are behind you, to your left, and to your right?',
        'Behind is south, to the left is west, and to the right is east',
        ['Behind them is south, to the left is east, and to the right is west', 'Behind is east, left is west, and right is south', 'Behind them is west, to the left is south, and to the right is east'],
        'When facing north: front north, rear south, left west, right east.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'In the morning, Xiaoming stood facing the rising sun (in the east). What direction was behind him?',
        'West', ['The East', 'North', 'South'],
        'Facing east, the opposite West must be behind you.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'On a compass, starting from "North" and moving clockwise, which directions do you pass through in sequence?',
        'North → East → South → West', ['North → West → South → East', 'North → South → East → West', 'East → North → West → South'],
        'Clockwise recite the mnemonic: "North, East, South, West."', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'When getting lost while hiking, which tool can help us distinguish east, south, west, and north?',
        'compass', ['measuring a straight chi', 'Scale', 'Measuring cup'],
        'The compass uses geomagnetic fields to indicate north-south directions.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Looking at the attached image, Xiao Qing starts from "' + m.S + '" Departure," passing through "' + m.C + '" Walking to "' + m.N + '"", which direction has she been heading?',
        'North', ['South', 'The East', 'West'],
        'Walk straight up from below, heading north.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Yes ' + pl[1] + ' The east. So, ' + pl[1] + ' Yes ' + pl[0] + ' Which direction should you go in?',
        'West', ['The East', 'North', 'South'],
        'When observation positions are swapped, the directions must be opposite: ' + pl[1] + ' Yes ' + pl[0] + ' The West!',
        { mode: 'mc', trap: 'The reference points must be reversed in direction' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Jiaxin stands facing "south." May I ask which direction her [right side] is? (Be careful not to turn your back to the right east!) )',
        'West', ['The East', 'North', 'South'],
        'When facing south, the body turns half a turn; the left side is east, the right side becomes west!',
        { mode: 'mc', trap: 'Reverse left and right facing south' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'At dusk, Zhihao stood facing the sunset (west). May I ask which direction his right side is on?',
        'North', ['South', 'The East', 'West'],
        'When facing west, proceed clockwise → north, and the north is on your right!',
        { mode: 'mc', trap: 'When facing west, the right side is north' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Looking at the attached image, "' + m.C + '" In "' + m.E + ' Which direction is \'? (Be careful to use "' + m.E + '" Focus on the view!" )',
        'West', ['The East', 'North', 'South'],
        'Standing there ' + m.E + ' Looking ahead ' + m.C + ' It is on the left, that is, the west!',
        { mode: 'mc', svg: m.svg, trap: 'The center point is not the center position of the diagram' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Looking at the attached image, Xiaoming started from "' + m.E + '" First walked to "' + m.C + '", then proceeded to "' + m.S + '"", which two directions did he go in order?',
        'First west, then south', ['First east, then south', 'First west, then north', 'First south, then west'],
        m.E + ' → ' + m.C + ' It is to the left (west), ' + m.C + ' → ' + m.S + ' It is downward (south).',
        { mode: 'mc', svg: m.svg, trap: 'Direction determination for two consecutive steps' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'In winter, when the \'north wind\' blows (the wind blows from the north), which direction will the national flag on the playground be blown to fly?',
        'South', ['North', 'The East', 'West'],
        'The north wind blows from the north to the south, so the flag will fly south!',
        { mode: 'mc', trap: 'The wind direction is the coming direction, while the flag drifts in the opposite direction' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Reasoning question) The four shops are arranged horizontally from west to east: the bakery is to the west of the bookstore, the toy store to the east, and the flower shop to the west of the bakery. Which shop is the most [west]?',
        'Flower shop', ['Bakery', 'Bookstore', 'Toy store'],
        'From west to east: Flower shop → Bakery → Bookstore → Toy store, with the flower shop at the far west!',
        { mode: 'mc', trap: 'Horizontal multi-condition reasoning in the east-west direction' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Review question) Xiaoming originally faced \'north\', but he first \'turned right\', then \'turned backward\'. Which direction did he end up facing?',
        'West', ['The East', 'South', 'North'],
        'Facing north→ Turn right to face "East"→ Then turn backward (in the opposite direction) to face "West"!',
        { mode: 'mc', trap: 'Turn right and then backward in succession' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['Apple', 'Orange', 'Bananas', 'Grapes', 'Watermelon', 'Strawberries'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'People') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'See the pictographic images attached (each ● represents 1 person), and you like to eat "' + p.cats[idx] + ' How many people are there in the first place?',
        p.vals[idx] + ' People', [(p.vals[idx] + 1) + ' People', (p.vals[idx] - 1) + ' People', (p.vals[idx] + 2) + ' People'],
        'Points "' + p.cats[idx] + ' There are a total of dots in one row ' + p.vals[idx] + ' The = ' + p.vals[idx] + ' People.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Looking at the attached pictogram, which fruit is the most popular among students?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' Shared ' + mx + ' ● represents the most of four items.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Looking at the attached pictogram, which fruit do you like at least?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' Only ' + mn + ' ● indicates the fewest of four items.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'According to the attached chart, how much difference does the most and least favorite fruits differ?',
        (mx - mn) + ' People', [(mx + mn) + ' People', mx + ' People', mn + ' People'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' People.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'According to the attached chart, how many classmates were interviewed in total this time?',
        tot + ' Position', [(tot - 2) + ' Position', (tot + 2) + ' Position', (tot - p.vals[0]) + ' Position'],
        p.vals.join(' + ') + ' = ' + tot + ' Position.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'According to the attached image, likes "' + p.cats[0] + '" and "' + p.cats[1] + ' How many students are there in total?',
        sum + ' People', [Math.abs(p.vals[0] - p.vals[1]) + ' People', (sum + 1) + ' People', (p.vals[2] + p.vals[3]) + ' People'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' People.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'According to the attached image, likes "' + p.cats[1] + '" and "' + p.cats[2] + ' How many people are different?',
        diff + ' People', [(p.vals[1] + p.vals[2]) + ' People', (diff + 1) + ' People', Math.max(p.vals[1], p.vals[2]) + ' People'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' People.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'According to the attached chart, which fruit ranks "second" in popularity?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Yudo is at least 8, 6, 5, 3, and the second position is 6 people ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'When drawing a pictogram, why must each pattern be the same size and the space between them?',
        'This allows you to directly compare the lengths of each row without causing visual confusion',
        ['Because the more patterns there are, the larger the drawings should be', 'It\'s just for the sake of looking; there\'s actually no need to align them', 'Drawing different sizes makes it easier to count'],
        'Align the size and spacing of the patterns uniformly to accurately compare the length of the patterns!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Puppy', 'Kittens', 'Hamster', 'Goldfish'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'The attached chart records the number of pets kept by Class 2B students (each ● represents 1), and how many students have kept in total. ' + cats[idx] + '"?',
        vals[idx] + ' Only', [(vals[idx] + 1) + ' Only', (vals[idx] - 1) + ' Only', (vals[idx] + 2) + ' Only'],
        'Several "' + cats[idx] + ' A row of people in total ' + vals[idx] + ' Only.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Only') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Red', 'Blue', 'Yellow', 'Green'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Looking at the attached pictogram, which two colours have the same number of fans?',
        'Red and yellow', ['Red and blue', 'Blue and green', 'Yellow and green'],
        'Red and yellow each have 5 ● (5 people).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'People') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['Football', 'Basketball', 'Swimming', 'Running'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Looking at the attached chart, how many times more people like soccer than basketball?',
        '2 times', ['4 times', '3 times', '12 times'],
        'Soccer 8 players ÷ Basketball 4 players = 2 times.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'People') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['Apple', 'Orange', 'Bananas', 'Grapes'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Looking at the diagram, if three new transfer students who love apples join today, which fruit is the most popular right now? How many people like it?',
        'Apple, with 9 people', ['Orange, 7 people', 'Apple, 6 people', 'Orange, 10 people'],
        'Apple originally had 6 + 3 = 9, surpassing Orange (7) to become the most!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'People'), trap: 'Dynamically add people to change rankings' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Bus', 'MTR', 'School bus', 'On foot'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Looking at the attached chart, how many more students would need to take the "bus" to match the number of people using the most used mode of transport?',
        '4 people', ['5 people', '9 people', '14 people'],
        'The maximum is 9 people on the MTR, 5 on the bus, and 9 - 5 = 4 people short.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'People'), trap: 'The maximum difference is made up to the highest group' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Painting', 'Dance', 'Sing', 'Playing chess'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Looking at the attached image, how many students are there in a hobby class with more than 5 people (excluding exactly 5 people)?',
        '13 people', ['18 people', '22 people', '7 people'],
        '"More than 5 people" does not include playing chess with exactly 5 players! Only painting (7) and singing (6), totaling 7 + 6 = 13 players!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'People'), trap: '"More than 5" does not include 5 itself' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Sunny day', 'Cloudy', 'Rainy day', 'Typhoon'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'The attached chart records the weather over the past 16 days. How many days were there during these 16 days when there was a typhoon? How many days are sunny days more than rainy?',
        '0 days of typhoon; 5 days more sunny than rainy',
        ['1 day of typhoon; 5 days more sunny than rainy', '0 days of typhoon; 3 days more sunny than rainy', '0 days of typhoon; 11 days more sunny than rainy'],
        'A row of typhoons without a pattern represents 0 days; Sunny 8 - Rainy 3 = 5 more days.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'Heaven'), trap: 'Empty represents 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['Egg tarts', 'Bread', 'Cake', 'Cookies'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Looking at the attached chart, how many more people are buying "egg tarts" and "bread" than buying "cake"?',
        '3 people', ['11 people', '19 people', '2 people'],
        'Egg tart 6 + bread 5 = 11 people; More than cake 8 - 8 = 3 people.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'People'), trap: 'Add two sets first, then subtract from the third group' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Spring', 'Summer', 'Autumn', 'Winter'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'Class 2A has a total of 26 students. The attached photo records the favorite season of students attending school today (each person can choose only one). How many students were absent today and did not vote?',
        '4 people', ['22 bits', '5 people', '6 people'],
        'Voted = 5 + 7 + 4 + 6 = 22 people; Absent = 26 - 22 = 4 people!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'People'), trap: 'Subtract the total number of students in the class from the total number in the chart to find absences' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['Ballpoint pens', 'Pencil', 'measuring the ruler', 'Eraser'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Write word problems) the diagram records the number of four types of stationery sold in the morning (each ● represents 1 piece). If every stationery item is discounted ' + p + ' Yuan, how much was collected in total this morning?',
        tot + ' Yuan', ['18 yuan', (6 * p) + ' Yuan', (tot + p) + ' Yuan'],
        'Total number of cases = 4 + 6 + 3 + 5 = 18 items; Total revenue = ' + p + ' × 18 = ' + tot + ' Yuan.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'Piece'), trap: 'The total number of points multiplied by the unit price' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Storybook', 'Comic books', 'Science books'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Write word problems) Xiaoqing has a total of 25 books, divided into four categories: storybooks, comic books, science books, and encyclopedias. the diagram shows the number of books in the first three categories (each ● represents 1 book). How many "encyclopedias" does Xiaoqing have?',
        fourth + ' Original', ['18 books', (fourth + 1) + ' Original', (fourth - 1) + ' Original'],
        'The first three categories total = 7 + 6 + 5 = 18 books; Encyclopedias = 25 - 18 = ' + fourth + ' Book!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'Original'), trap: 'Obtain the fourth group from the three groups in the totals inverted plot' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Write 608 in words: ______","six hundred and eight",[],"The hundreds digit is 6 (six hundred), the tens digit is 0, and the units digit is 8 (eight), giving 'six hundred and eight'. | Marking rule: Misspellings or omitting 'and' score 0 marks.","fill","Reading and writing numbers with a zero in the tens place",null],[1,"Write 'eight hundred and fifty' in numerals: ______","850",[],"Eight hundred means 8 in the hundreds place, fifty means 5 in the tens place, and 0 is placed in the units place, giving 850. | Marking rule: Award full marks for the exact correct answer.","fill","Trailing zero placeholder",null],[1,"In the number 839: (a) the digit '3' is in the ______ place; (b) the digit '8' stands for ______.","(a) tens; (b) 800",[],"From right to left, the places are units, tens, and hundreds. '3' is in the tens place; '8' is in the hundreds place, so its value is 800. | Marking rule: (a) and (b) carry equal marks; writing 'hundreds' instead of '800' for (b) scores 0 marks.","fill","Confusing place name with place value",null],[1,"Fill in the blanks with suitable numbers: 574 = 70 + ______ + ______","500, 4 (in either order)",[],"574 is made up of 500, 70, and 4. Since 70 is already given, the remaining parts are 500 and 4. | Marking rule: Both blanks must be correct to score marks; the two answers may be in either order.","fill","Expanded form in scrambled order",null],[1,"Arrange the following numbers from largest to smallest: 472, 742, 427, 724 (all must be correct to score marks)","742 > 724 > 472 > 427",[],"Compare the hundreds digits first (7 > 4), then compare the tens digits (742 > 724; 472 > 427). | Marking rule: Must be completely arranged from largest to smallest; any wrong number or reversed order scores 0 marks.","fill","All-or-nothing ordering",null],[1,"Fill in the blanks according to the pattern: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Count onwards by adding 50 each time; (b) Count backwards by subtracting 100 each time. | Marking rule: 1 mark per blank.","fill","Mixing counting onwards and counting backwards",null],[1,"What is the largest 3-digit even number?","998",["900","990","999"],"The largest 3-digit number is 999 (odd). Subtracting 1 gives the largest 3-digit even number, 998. | Marking rule: Award full marks for choosing 998.","mc","Largest/smallest odd and even number concept",null],[2,"Use the number cards '0, 4, 7' to form the smallest 3-digit odd number: ______","407",[],"0 cannot be placed in the hundreds place, and an odd number must have an odd digit in the units place (only 7 is odd). So put 4 in the hundreds place, 0 in the tens place, and 7 in the units place to get 407. | Marking rule: Writing '047' or '470' scores 0 marks.","fill","Zero cannot be in hundreds place; odd/even constraint",null],[1,"Look at the abacus:\n(a) Write the number shown on the abacus in words: ______; (b) The digit in the tens place is ______, which stands for ______.","(a) six hundred and five; (b) 0, 0",[],"There are 6 beads in the hundreds column, 0 beads in the tens column, and 5 beads in the units column, showing 605, which is read as 'six hundred and five'. | Marking rule: (a) Must be written in words; (b) both blanks must be correct to score marks.","fill","Empty tens rod placeholder zero",{"kind":"abacus_3col","columns":["H","T","U"],"beads":[6,0,5]}],[3,"Add 2 more beads to the abacus (currently showing 524) to form the largest possible 3-digit odd number. This number is ______.","625",[],"To make the number as large as possible, place beads in the hundreds place first. However, the units digit is currently 4 (even), so we must add 1 bead to the units place to make it 5 (odd), and add the remaining 1 bead to the hundreds place to make it 6, giving 625. | Marking rule: Answering 724 (ignoring the odd number condition) scores 0 marks.","fill","Adding beads on an abacus for the largest odd number",{"kind":"abacus_3col","columns":["H","T","U"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Units: 7 + 6 = 13 (carry 1); Tens: 8 + 5 + 1 = 14 (carry 1); Hundreds: 4 + 3 + 1 = 8, giving 843. | Marking rule: Award full marks for the correct answer.","fill","Consecutive carrying",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Marking rule: Award full marks for the correct answer.","fill","Repeated addition of three 3-digit numbers",null],[1,"82 - 37 = ?","45",[],"In the units place, 2 is smaller than 7, so borrow 1 ten from the tens place: 12 - 7 = 5; in the tens place, 7 - 3 = 4, giving 45. | Marking rule: Award full marks for the correct answer.","fill","Subtraction with borrowing",null],[1,"91 - 36 - 28 = ?","27",[],"Calculate from left to right: 91 - 36 = 55; 55 - 28 = 27. | Marking rule: Award full marks for the correct answer; students often mistakenly calculate 36 - 28 first.","fill","Repeated subtraction of 2-digit numbers",null],[2,"348 + □ = 523, □ = ______","175",[],"Subtract the known addend from the sum: 523 - 348 = 175. | Marking rule: Award full marks for the correct answer.","fill","Finding a missing addend",null],[2,"Which of the following expressions is the most suitable for estimating the result of 289 + 412?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 is closest to 300 and 412 is closest to 400, so 300 + 400 is the most suitable estimation. | Marking rule: Award full marks for choosing 300 + 400.","mc","Rounding to the nearest hundred for estimation",null],[3,"Fill in the missing digits in the vertical addition so that the calculation is correct: 2□7 + △68 = 645. Then □ = ______, △ = ______.","□ = 7, △ = 3",[],"Units: 7 + 8 = 15 (write 5, carry 1); Tens: □ + 6 + 1 ends in 4, so □ = 7 (carry 1); Hundreds: 2 + △ + 1 = 6, so △ = 3. Check: 277 + 368 = 645. | Marking rule: Both blanks must be correct for full marks; a common mistake is forgetting to add the carried 1 from the units place.","fill","Working backwards in vertical addition with carrying",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"A bakery sold 368 egg tarts yesterday and 275 egg tarts today. How many egg tarts were sold in the two days altogether?","643 egg tarts",[],"Total number of egg tarts sold in the two days:\n368 + 275 = 643 (egg tarts)\nAnswer: 643 egg tarts were sold in the two days altogether. | Marking rule: Horizontal form 1.5 marks, answer 1 mark, statement and unit 0.5 marks; a wrong horizontal form scores 0 marks for the whole question.","word","HK word problem marking rule",null],[1,"A florist originally had 94 tulips. 28 tulips were sold in the morning and 37 tulips were sold in the afternoon. How many tulips are left in the florist?","29 tulips",[],"Number of tulips left:\n94 - 28 - 37 = 29 (tulips)\nAnswer: There are 29 tulips left in the florist. | Marking rule: Award marks for a correct horizontal form; finding the total sold first and then subtracting is also accepted.","word","Finding the remainder after two sales",null],[2,"There are 24 cookies, 38 strawberries, and 126 grapes in a fruit basket. How many pieces of fruit are there in the basket altogether?","164 pieces",[],"Cookies are not fruit, so 24 is redundant information.\nTotal pieces of fruit: 38 + 126 = 164 (pieces)\nAnswer: There are 164 pieces of fruit in the basket altogether. | Marking rule: Including the 24 cookies makes the horizontal form wrong and scores 0 marks for the whole question!","word","Redundant information distractor: category filtering",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Calculate from left to right: 420 - 38 = 382; 382 + 75 = 457. | Marking rule: Award full marks for the correct answer; students often mistakenly calculate 38 + 75 first.","fill","Mixed addition and subtraction from left to right",null],[2,"84 - □ = 39, □ = ______","45",[],"Subtrahend = Minuend - Difference = 84 - 39 = 45. | Marking rule: Award full marks for the correct answer; students often mistakenly add the two numbers.","fill","Finding a missing subtrahend",null],[2,"A model shop sold 178 boxes of building blocks yesterday, which was 36 boxes fewer than today. How many boxes of building blocks were sold today?","214 boxes",[],"Yesterday was fewer than today, which means today was more than yesterday, so we use addition.\nNumber of boxes sold today:\n178 + 36 = 214 (boxes)\nAnswer: 214 boxes of building blocks were sold today. | Marking rule: A wrong horizontal form (writing 178 - 36) scores 0 marks for the whole question!","word","Reverse comparison",null],[2,"After Wing Sze spent $245 on a pair of sports shoes, she had $168 left. How much money did Wing Sze have originally?","$413",[],"Original amount = Amount spent + Amount left.\nAmount Wing Sze had originally:\n245 + 168 = 413 (dollars)\nAnswer: Wing Sze had $413 originally. | Marking rule: Writing 245 - 168 in the horizontal form scores 0 marks for the whole question.","word","Working backwards to find the original amount",null],[2,"Cousin bought 45 eggs. After using two dozen eggs to make puddings, how many eggs are left?","21 eggs",[],"One dozen = 12 eggs, so two dozen = 24 eggs.\nNumber of eggs left: 45 - 24 = 21 (eggs)\nAnswer: There are 21 eggs left. | Marking rule: Treating two dozen as 2 or 20 makes the horizontal form wrong and scores 0 marks.","word","Hidden quantity: half a dozen / two dozen",null],[3,"If ★ + ★ = 16 and ★ + ▲ = 15, then ▲ = ?","7",["6","8","9"],"From ★ + ★ = 16, we get ★ = 8. Substituting into 8 + ▲ = 15 gives ▲ = 7. | Marking rule: Award full marks for choosing 7.","mc","Pictorial algebraic thinking",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"From the multiplication table of 8: 8 × 7 = 56. | Marking rule: Award full marks for the correct answer.","fill","Multiplication table fluency",null],[1,"9 × 0 = ______; if 100 × □ = 0, then □ = ______.","0; 0",[],"Any number multiplied by 0 equals 0; 100 multiplied by 0 equals 0. | Marking rule: 1 mark per blank; students often mistakenly answer 9 or 1.","fill","Multiplying any number by 0 gives 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, so fill in 8; (b) 7 × 9 = 63, so fill in 7. | Marking rule: 1 mark per blank.","fill","Reverse multiplication table",null],[1,"Which of the following expressions has the same result as 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 means adding 7 four times, which is 7 + 7 + 7 + 7 = 28. | Marking rule: Award full marks for choosing 7 + 7 + 7 + 7.","mc","Converting between repeated addition and multiplication",null],[1,"Fill in the blank with a suitable number: 9 × 4 = 4 × □, □ = ______.","9",[],"By the commutative property of multiplication, 9 × 4 = 4 × 9 = 36, so fill in 9. | Marking rule: Answering 36 (writing the product instead of the multiplier) scores 0 marks.","fill","Commutative property of multiplication",null],[1,"Look at the picture and fill in the blanks:\n(a) ______ groups of ______; (b) Multiplication: ______ × ______ = ______ stars.","(a) 5 groups of 6; (b) 6 × 5 = 30 stars (5 × 6 is also accepted in HK)",[],"There are 6 stars on each plate and 5 plates in total, which is 5 groups of 6: 6 × 5 = 30 stars. | Marking rule: All blanks must be correct to score marks.","fill","Concept of items per group × number of groups",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Fill in the blanks with two suitable numbers (cannot be 0): 8 × ______ = 4 × ______","e.g. 1 and 2 (or 2 and 4, 3 and 6, 4 and 8, etc., where the second number is twice the first)",[],"Since 8 is twice 4, when the left multiplier is k, the right multiplier must be 2k (e.g. 8 × 3 = 4 × 6 = 24). | Marking rule: Award marks for any non-zero pair that makes both sides equal.","fill","Doubling and halving equivalence",null],[1,"Each box of coloured crayons has 50 crayons. The library bought 6 boxes. There are ______ groups of 50, which is ______ crayons in total.","6; 300",[],"6 boxes means 6 groups of 50; 50 × 6 = 300 crayons. | Marking rule: 1 mark per blank.","fill","Multiples of 50 and 100",null],[2,"A science storybook has 135 pages. A detective storybook has 48 more pages than the science storybook. How many pages do the two books have altogether?","318 pages",[],"First find the number of pages in the detective storybook: 135 + 48 = 183 (pages)\nTotal pages in the two books: 135 + 183 = 318 (pages)\n(Or horizontal form: 135 + 48 + 135 = 318)\nAnswer: The two books have 318 pages altogether. | Marking rule: Students very often forget to add the first book (answering only 183 pages), losing horizontal form marks or receiving only partial step marks.","word","Two-step comparison then sum",null],[2,"Chun Hei and 5 classmates each buy a carton of juice costing $8. They have to pay $______ in total.","48",[],"Chun Hei plus 5 classmates makes 1 + 5 = 6 people in total; $8 × 6 = $48. | Marking rule: Answering 40 (forgetting to count Chun Hei himself) scores 0 marks.","fill","Hidden quantity: protagonist and N friends",null],[2,"Lok Yi practises 6 piano pieces every day. How many pieces does she practise in a week?","42 pieces",[],"There are 7 days in a week.\nNumber of pieces practised in a week: 6 × 7 = 42 (pieces)\nAnswer: She practises 42 pieces in a week. | Marking rule: Horizontal form 6 × 7 = 42 (pieces), with complete answer statement and unit.","word","Hidden quantity: one week",null],[2,"A box of egg rolls contains 8 egg rolls and costs $15. Dad bought 4 boxes. How many egg rolls did he buy altogether?","32 egg rolls",[],"The question asks 'how many egg rolls', so the price $15 is redundant information.\nTotal egg rolls bought: 8 × 4 = 32 (egg rolls)\nAnswer: He bought 32 egg rolls altogether. | Marking rule: Mistakenly calculating 15 × 4 scores 0 marks for the whole question.","word","Redundant information distractor: price vs quantity",null],[3,"There is a row of 9 street lamps along a park path, with 5 metres between every two adjacent street lamps. The distance from the 1st street lamp to the 9th street lamp is ______ metres.","40",[],"There are 9 - 1 = 8 intervals between 9 street lamps; 5 × 8 = 40 metres. | Marking rule: The most common mistake is calculating 5 × 9 = 45 metres (0 marks).","fill","Tree-planting interval problem (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8-year-old Tsz Long visits an aquarium with his Dad and Mum. An adult ticket costs $295 and a child ticket costs $160. How much does Tsz Long's family have to pay for the tickets altogether?","$750",[],"'8-year-old' only tells us Tsz Long needs a child ticket; Dad and Mum are 2 adults.\nTotal amount to pay: 295 + 295 + 160 = 750 (dollars)\nAnswer: Tsz Long's family has to pay $750 for the tickets altogether. | Marking rule: Common mistakes include adding only 1 adult ticket (295 + 160) or mistakenly adding 8.","word","Hidden quantity: family members; redundant information: age",null],[3,"A pineapple bun costs $6. There is now a 'Buy 5 Get 1 Free' promotion. Older brother wants to buy 6 pineapple buns. He only needs to pay $______.","30",[],"Buying 5 buns gives 1 free bun (6 buns in total), so he only needs to pay for 5 buns: $6 × 5 = $30. | Marking rule: Answering 36 scores 0 marks.","fill","Buy N Get 1 Free promotion logic",null],[1,"$24.60 is equal to ______ dollars and ______ 10-cent coins.","24, 6",[],"The number before the decimal point is 24 dollars, and the first digit after the decimal point (.60 = 60 cents) equals 6 10-cent coins. | Marking rule: Writing 60 instead of 6 for the 10-cent coins scores 0 marks.","fill","Converting decimal price tags to dollars and 10-cent units",null],[1,"A carton of milk costs $20. Siu Ki pays using only $5 coins. She needs to pay ______ $5 coins.","4",[],"5 × 4 = 20, so she needs to pay 4 $5 coins. | Marking rule: Award full marks for the correct answer.","fill","Counting coins needed",null],[1,"Fresh milk costs $14 per carton and a sandwich costs $19 each. Mum pays $50 to buy one carton of fresh milk and one sandwich. How much change should she get?","$17",[],"Change she should get:\n50 - 14 - 19 = 17 (dollars)\nAnswer: She should get $17 in change. | Marking rule: Must state 'change'; the horizontal form must be correct to score marks.","word","Two-step repeated subtraction for change",null],[2,"A backpack costs $288, a water bottle costs $165, and a lunch box costs $215. Tsz Hin has $400. Which two items can he buy at the same time?","Water bottle and lunch box",[],"Check each pair: backpack + water bottle = $453 (exceeds $400); backpack + lunch box = $503 (exceeds $400); water bottle + lunch box = $165 + $215 = $380 (≤ $400). | Marking rule: Both items must be correct to score marks.","fill","Budget combination check",null]],"MATH-P2-08-METER":[[2,"Fill in the blanks using single or compound units: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Marking rule: In (a), students very easily write 47 cm (forgetting the zero placeholder); all parts of each sub-question must be correct.","fill","Mixed unit conversion with a zero placeholder",null],[1,"Fill in the blanks with suitable units of length (cm / m): (a) The classroom door is about 210 ______ tall; (b) A standard basketball court is about 28 ______ long.","(a) cm; (b) m",[],"A door is about 2 m tall, which is about 210 cm (210 m would be far too tall); a basketball court is about 28 m long. | Marking rule: 1 mark per blank; must use standard metric units (centimetres / metres).","fill","Real-life sense of length (centimetres vs metres)",null],[1,"Which of the following measuring tools is the most suitable for measuring the length of a school playground running track?","Trundle wheel",["Centimetre ruler","Metre ruler","Tape measure"],"A playground running track is long and has curves, so a trundle wheel is the most suitable tool for measuring it. | Marking rule: Award full marks for choosing Trundle wheel.","mc","Choosing a suitable measuring tool",null],[2,"Look closely at the ruler diagram:\n(a) The felt pen is ______ cm long; (b) The paper clip is ______ cm shorter than the felt pen.","(a) 9; (b) 5",[],"The felt pen starts at 2 cm instead of 0 cm, so its length is 11 - 2 = 9 cm; the difference is 9 - 4 = 5 cm. | Marking rule: Reading the end mark 11 cm directly for (a) scores 0 marks.","fill","Measuring from a non-zero mark on a ruler",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Felt pen","startCm":2,"endCm":11},{"name":"Paper clip","startCm":0,"endCm":4}]}],[1,"One of Ming Hin's feet is about 18 cm long. He measures the length of a shoe cabinet using his feet, and it is exactly 5 foot-lengths long. The shoe cabinet is about ______ cm long.","90",[],"18 × 5 = 90 (or 18 + 18 + 18 + 18 + 18 = 90) cm. | Marking rule: Award full marks for the correct answer.","fill","Estimating length using an improvised unit",null],[1,"Arrange the following objects from thickest to thinnest by their actual thickness (write the letters; all must be correct to score marks):\nA. Box of tissues  B. Octopus card  C. Mathematics textbook","A > C > B",[],"A box of tissues is the thickest, followed by a mathematics textbook, and an Octopus card is the thinnest. | Marking rule: All must be correct to score marks.","fill","Real-life thickness ordering; all-or-nothing",null]],"MATH-P2-09-TIME3":[[1,"Write the time shown on the clock face:\n______ : ______ (in hours and minutes)","4:48 (4 hours 48 minutes)",[],"The hour hand has passed 4 but has not reached 5, so the hour is 4; the minute hand is 3 small divisions past 9 (45 minutes), which is 48 minutes. | Marking rule: Students very easily misread this as 5:48 (0 marks for the whole question).","fill","Misreading the next hour when the minute hand is near 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing started eating breakfast at 7:16 a.m. and finished at 7:49 a.m. She spent ______ minutes eating breakfast.","33",[],"49 - 16 = 33 minutes. | Marking rule: Award full marks for the correct answer.","fill","Time interval within the same hour",null],[1,"1 hour and 35 minutes is equal to ______ minutes in total.","95",[],"1 hour = 60 minutes; 60 + 35 = 95 minutes. | Marking rule: Mistakenly using base-100 and writing 135 minutes scores 0 marks.","fill","Converting hours to minutes (base-60)",null]],"MATH-P2-10-AMPM":[[2,"A concert starts at `11:25 a.m.` and lasts for 1 hour and 45 minutes. The concert ends at ______ (include a.m. or p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 hour 10 minutes; 11:00 a.m. + 1 hour + 1 hour 10 minutes = 1:10 p.m. | Marking rule: All parts must be correct; forgetting to change a.m. to p.m. loses marks or scores 0.","fill","Crossing noon (a.m. to p.m.) and base-60 carrying",null],[1,"(a) 2024 is a leap year. There are ______ days in this year, ______ days in February, and the next leap year is ______.\n(b) The first day of a week is ______; 12 ______ is the end of a day (fill in 'noon' or 'midnight').","(a) 366, 29, 2028; (b) Sunday, midnight",[],"A leap year has 366 days (29 days in February) and occurs every 4 years (2024 + 4 = 2028); the first day of a week is Sunday; 12 midnight is the end of a day. | Marking rule: 1 mark per blank.","fill","Common year, leap year, and calendar facts",null],[2,"The school holds a 4-day book fair starting on 14 May. The last day of the book fair is ______.","17 May",[],"Counting inclusively: 14, 15, 16, and 17 May make 4 days (14 + 4 - 1 = 17). | Marking rule: Students most commonly answer 18 May (14 + 4), which scores 0 marks.","fill","Inclusive day counting (add days minus 1)",null],[3,"The Science Museum is closed for maintenance from 30 July to 2 August. The Science Museum is closed for ______ days in total.","4",[],"July is a 31-day month, so the closed dates are 30 July, 31 July, 1 August, and 2 August, making 4 days in total. | Marking rule: Remember that July has 31 days (treating it as 30 days misses 1 day).","fill","Inclusive day counting across months",null],[2,"Look at the calendar for May 2026 (1 May is a Friday, with 31 days in the month):\n(a) The second Saturday of this month is ______;\n(b) There are ______ Fridays in May.","(a) 9 May; (b) 5",[],"1 May is a Friday, so the Saturdays are 2, 9, 16, 23, and 30 May (the second one is 9 May); the Fridays are 1, 8, 15, 22, and 29 May, making 5 Fridays in total. | Marking rule: Each sub-question must be completely correct to score marks.","fill","Calendar weekday reasoning; all-or-nothing",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Look closely at the following letters: `H  O  P  T  S  B` (all must be correct to score marks)\n(a) Letters formed by straight lines only: ______; (b) Letters formed by both straight lines and curves: ______.","(a) H, T; (b) P, B",[],"H and T are formed by straight lines only; O and S are formed by curves only; P and B contain both straight lines and curves. | Marking rule: Missing or adding any extra letter in a sub-question scores 0 marks.","fill","All-or-nothing classification",null],[1,"Write down all the letters below that contain perpendicular lines (all must be correct to score marks): `A  E  L  N  H  S`","E, L, H",[],"E, L, and H all contain horizontal and vertical lines meeting at right angles (perpendicular lines); A and N have slanting lines meeting, and S is curved. | Marking rule: All must be correct to score marks.","fill","Identifying perpendicular lines",null]],"MATH-P2-13-ANGLES":[[1,"Compare the sizes of the three angles below and arrange them from largest to smallest (write the letters; all must be correct to score marks):\n______ > ______ > ______","B > C > A",[],"The size of an angle depends on how wide the two arms open, not on the length of the arms. Obtuse angle B (125°) > right angle C (90°) > acute angle A (55°). | Marking rule: All must be correct to score marks; the acute angle is intentionally drawn with longer arms to test true conceptual understanding.","fill","Angle size is independent of arm length; all-or-nothing",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Look at the quadrilateral in the diagram:\nThis shape has ______ right angle(s), ______ acute angle(s), and ______ obtuse angle(s).","2, 1, 1",[],"The top-left and bottom-left angles are right angles (2), the top-right angle is an obtuse angle (1), and the bottom-right angle is an acute angle (1). | Marking rule: 1 mark per blank.","fill","Counting interior angles by type in a polygon",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"At which of the following o'clock times do the hour hand and minute hand of a clock form an acute angle?","2 o'clock",["3 o'clock","5 o'clock","6 o'clock"],"At 2 o'clock, the hands are 2 large divisions apart (60°, acute angle); 3 o'clock forms a 90° right angle; 5 o'clock forms a 150° obtuse angle; 6 o'clock forms a 180° straight angle. | Marking rule: Award full marks for choosing 2 o'clock.","mc","Acute, right, and obtuse angles formed by clock hands",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"A pentagonal pyramid has ______ faces in total. Its base is a ______ and all its lateral faces are ______.","6, pentagon, triangles",[],"An n-sided pyramid has n + 1 faces (1 n-sided polygon base + n triangular lateral faces), so a pentagonal pyramid has 6 faces. | Marking rule: 1 mark per blank.","fill","Number of faces and base shape of a pyramid",null],[1,"A hexagonal prism has ______ faces in total. Both of its bases are ______ and its lateral faces are ______.","8, hexagons, rectangles (or quadrilaterals)",[],"An n-sided prism has n + 2 faces (2 n-sided polygon bases + n rectangular lateral faces), so a hexagonal prism has 8 faces. | Marking rule: 1 mark per blank.","fill","Number of faces and base/lateral face properties of a prism",null],[2,"In a craft lesson, there is 1 hexagonal card and 6 triangular cards. Joining them together exactly forms which 3-D shape? A ______.","hexagonal pyramid",[],"1 hexagon as the base and 6 triangles as the lateral faces form a hexagonal pyramid. | Marking rule: Must write 'hexagonal pyramid' clearly (writing only 'pyramid' does not earn full marks).","fill","Identifying a 3-D shape from its 2-D face parts",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Which of the following 3-D shapes has 'only a curved surface and no flat faces', and can roll in any direction?","Sphere",["Cylinder","Cone","Triangular prism"],"A cylinder has 2 flat faces and 1 curved surface; a cone has 1 flat face and 1 curved surface; only a sphere has a curved surface only. | Marking rule: Award full marks for choosing Sphere.","mc","Curved surfaces and rolling properties of 3-D shapes",null],[1,"Look at the shapes and classify them (all must be correct to score marks):\n(a) Quadrilaterals: ______; (b) Pentagons: ______; (c) Hexagons: ______.","(a) B, E; (b) C; (c) D",[],"Both a square and a rectangle have 4 straight sides, so both are quadrilaterals (following the HK inclusive definition). | Marking rule: Omitting square B in (a) scores 0 marks.","fill","Inclusive set definition: a square is a quadrilateral",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu is standing facing west. Her back is facing ______.","east",[],"East is opposite to west, and south is opposite to north; when facing west, her back faces east. | Marking rule: Award full marks for the correct answer.","fill","Opposite compass directions",null],[2,"Long Hin is facing east. After turning a right angle to his right, he will face ______.","south",[],"The clockwise order is north → east → south → west. Facing east and turning right (clockwise) by 90° leads to facing south. | Marking rule: Award full marks for the correct answer; students often confuse turning left and turning right.","fill","Compass direction after a left/right quarter turn",null],[2,"Look at the neighbourhood map (north is at the top):\n[Top row: Library, Park, Swimming Pool | Middle row: Post Office, Central Plaza, School | Bottom row: Bakery, MTR Station, Supermarket]\n(a) The School is to the ______ of Central Plaza;\n(b) Central Plaza is to the ______ of the MTR Station;\n(c) Siu Ching starts from the Bakery, walks 1 grid square east, and then 2 grid squares north. She arrives at the ______.","(a) east; (b) north; (c) Park",[],"(a) Taking Central Plaza as the reference, the School is on the right, which is east; (b) Taking the MTR Station as the reference, Central Plaza is above it, which is north; (c) From the Bakery, walking east reaches the MTR Station, then walking 2 squares north passes Central Plaza and reaches the Park. | Marking rule: 1 mark per sub-question; in (b), a common mistake is reversing the reference point and answering 'south'.","fill","Reversed reference point trap",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Library","Park","Swimming Pool"],["Post Office","Central Plaza","School"],["Bakery","MTR Station","Supermarket"]]}]],"MATH-P2-17-PICTO":[[1,"Look closely at the pictogram 'Favourite Extracurricular Activities of Class 2B' (each icon stands for 1 pupil): Badminton 7, Drawing 9, Swimming 6, Chess 4, Cycling 5.\n(a) The most popular activity is ______, with ______ pupils;\n(b) ______ more pupils like Drawing than Chess;\n(c) There are ______ pupils in Class 2B altogether.","(a) Drawing, 9; (b) 5; (c) 31",[],"(a) The most popular activity is Drawing (9 pupils); (b) 9 - 4 = 5 pupils; (c) 7 + 9 + 6 + 4 + 5 = 31 pupils. | Marking rule: 1 mark per blank.","fill","Summing total frequency without missing any category",{"kind":"pictogram_1to1","title":"Favourite Extracurricular Activities of Class 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Drawing","count":9},{"label":"Swimming","count":6},{"label":"Chess","count":4},{"label":"Cycling","count":5}]}],[3,"Look at the fruit stall pictogram (each icon stands for 1 fruit: Apples 8, Oranges 6, Pears 5, Mangoes 9). If 4 more oranges are sold in the afternoon, which kind of fruit has the highest total sales for the whole day? How many are sold in total?","Oranges, 10",[],"There were originally 6 oranges sold; adding 4 more in the afternoon gives 10 oranges, surpassing mangoes (9) to become the highest. | Marking rule: Both parts must be correct to score marks.","fill","Pictogram combined with conditional reasoning",{"kind":"pictogram_1to1","title":"Fruits Sold at the Fruit Stall in the Morning","unitPerIcon":1,"items":[{"label":"Apples","count":8},{"label":"Oranges","count":6},{"label":"Pears","count":5},{"label":"Mangoes","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "en") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
