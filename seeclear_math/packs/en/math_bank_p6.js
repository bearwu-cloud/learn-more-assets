(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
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
      return H.mkQ(1, 'Calculate: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Multiply the divisor and dividend by 10 simultaneously to convert into integer division: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calculate: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'At the same time, shift the decimal point one place to the right: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Calculate: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'The divisor has two decimal places, and the dividend and divisor are both multiplied by 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Calculate: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'If the tenths are insufficient, the division must be filled with a \'0\' place; the tenths cannot be skipped ' + noZero + ', the correct quotient is ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Calculation ' + a + ' ÷ ' + d + ' (Answers are rounded to two decimal places):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Divide to the third decimal place (' + (a / d).toFixed(3) + '), then rounded to the percentile to get the result ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Calculate: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'According to the principle of multiplication and division first, then addition and subtraction, calculate first ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', and more ' + H.fmt(b) + ' Sure ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Calculate: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'First, count inside the parentheses ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', then divide by ' + d + ' Sure ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Take ' + H.fmt(total) + ' Pour the juice evenly per volume ' + cap + ' How many cups can be filled in a litre cup?',
        cups + ' Cup', [(cups - 1) + ' Cup', (cups + 2) + ' Cup', (cups * 10) + ' Cup'],
        'Horizontal layout: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (Cup).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Yes ' + H.pick(H.SHOPS) + ' I bought it ' + qty + ' The pieces are the same ' + item + ', a total payment was made ' + H.money(total) + ', averaging each piece ' + item + ' How much does it sell for?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Unit price = Total price ÷ Quantity = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'There was a long one in the craft class ' + H.fmt(total) + ' Ribbons of rice, each one ' + lenEach + ' Cut rice into sections to make bows. How many sections can be cut in total?',
        segs + ' Section', [(segs + 1) + ' Section', (segs - 2) + ' Section', (segs * 10) + ' Section'],
        'Number of segments = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (Paragraph).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Which of the following equations has a result greater than ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'A positive number divided by a positive decimal less than 1 (e.g., 0.8) will be larger than the original number; dividing by greater than 1 or multiplied by less than 1 results in a smaller number.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Which of the following equations has a quotient that corresponds to "' + H.fmt(a) + ' ÷ ' + b + '" Equal?"',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Quotient invariance: The dividend and divisor must be multiplied by the same number (both multiplied by 100) for the quotient to be equal.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Take ' + H.fmt(total) + ' Each cup of soy milk is served ' + cap + ' If you fill a litre full of one bottle, what is the maximum number of bottles you can fill? How many litres of soy milk are left?',
        full + ' Bottle, the rest ' + H.fmt(rem) + ' Rise',
        [full + ' Bottle, the rest ' + H.fmt(rem * 10) + ' Rise', (full + 1) + ' Bottle, 0 litres remaining', (full - 1) + ' Bottle, the rest ' + H.fmt(H.rd(rem + cap, 1)) + ' Rise'],
        'Tail removal is the most common ' + full + ' bottle; Common point loss: After calculating an integer, forgetting to restore the remainder to the decimal point, mistakenly writing it as the remainder ' + H.fmt(rem * 10) + ' Rise! The correct remainder is ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' Rise.',
        { mode: 'mc', trap: 'Decimal division remainder returns to the decimal point' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Supermarket Place ' + H.fmt(total) + ' Kilograms of nuts are packed into bags, with a maximum of one bag ' + cap + ' kilograms. To pack all the nuts, how many bags are needed at minimum?',
        need + ' One', [full + ' One', (need + 1) + ' One', (full - 1) + ' One'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' Bag surplus ' + H.fmt(extra) + ' kilograms, and the remaining nuts still need to be used in one extra bag (rounding up), so the minimum required is ' + need + ' One.',
        { mode: 'word', trap: 'Remainder logic: rounding up' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' There was a large pot ' + H.fmt(totalL) + ' Pour each cup of lemon tea ' + cupMl + ' Millilitres, how many cups can be filled at most?',
        full + ' Cup', [Math.floor(totalL / cupMl) + ' Cup', (full + 1) + ' Cup', (full * 10) + ' Cup'],
        'You must first unify the units: ' + H.fmt(totalL) + ' Rise = ' + Math.round(totalL * 1000) + ' millilitres (or ' + cupMl + ' Millilitres = ' + (cupMl / 1000) + ' Sheng), then divide by each other to get the whole number ' + full + ' Cup.',
        { mode: 'fill', trap: 'Litre and millilitre units are used interchangeably' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' I bought a dozen identical ballpoint pens and paid ' + pay + ' The cashier retrieved the yuan-bill ' + H.money(change) + ', how much does each ballpoint pen sell for? (Must be listed in parentheses)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Hidden quantity "One dozen = 12 branches." Horizontal type: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Hidden quantity (one dozen = 12) + retrieved' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' The weight data card showed the weight of her luggage ' + H.fmt(a) + ' kilograms, just right ' + p[1] + ' Luggage weight ' + mult + ' Double. ' + p[1] + ' How many kilograms does luggage weigh?',
        H.fmt(b) + ' Kilograms', [H.fmt(H.rd(a * mult, 2)) + ' Kilograms', H.fmt(H.rd(a - mult, 2)) + ' Kilograms', H.fmt(H.rd(b + 1, 1)) + ' Kilograms'],
        'Comparison of inverse multiples: The larger given (' + H.fmt(a) + ') is the smaller one ' + mult + ' To find the smaller one, use division: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kilograms (do not multiply by "multiply" when you see "multiply").',
        { mode: 'fill', trap: 'Reverse multiples comparison' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Each cookie pack in the bakery weighs 0.25 kilograms, and chocolates are sold per box ' + H.money(extraPrice) + '。' + nm + ' I bought it ' + qty + ' Cookie wrapping and payment included ' + H.money(total) + ' How much does a pack of cookies sell for on average?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '"0.25 kg" and "chocolate price" are redundant information. Directly use total price ÷ number of packs: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Unnecessary information interference' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Supermarkets sell two types of fresh milk of the same brand: Armor 6 boxes ' + H.money(priceA) + ', Pack B, 8 boxes for sale ' + H.money(priceB) + ' 。 Buying the cheaper one—how much can you save on average per box?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Armor: per box: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + ' ； Pack B per box: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + ' ； Save per box ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Cross-package unit price comparison' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' Originally ' + H.fmt(total) + ' kilograms of flour, used for baking cakes ' + H.fmt(used) + ' After kilograms, pack the remaining 0.4 kilograms into a small bag. How many small bags can you fill at most? How many kilograms of flour are left?',
        bags + ' Small bag, remainder ' + H.fmt(left) + ' Kilograms',
        [(bags + 1) + ' Small bag, 0 kg remaining', bags + ' Small bag, remainder ' + H.fmt(H.rd(left * 10, 1)) + ' Kilograms', Math.floor(total / pack) + ' Small bag, remainder ' + H.fmt(left) + ' Kilograms'],
        'Reduce what has already been used: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kilograms; then divide: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' Bag surplus ' + H.fmt(left) + ' Kilograms.',
        { mode: 'word', trap: 'Subtract first then divide + restoring decimal remainder' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Take ' + p + '% converted to a decimal:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Remove the "%" and move the decimal point two places to the left: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Take the decimal ' + d + ' Convert to a percentage:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Move the decimal point two places to the right and add "%": ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Score the score ' + pair[0] + '/' + pair[1] + ' Convert to a percentage:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Take ' + p + '% converted to fractions (answers must be reduced to the simplest):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, the numerator and denominator are divided by the greatest common divisor ' + H.gcd(p, 100) + ', about the simplest possible way ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Score the score ' + n + '/8 Convert to a percentage:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Remember that 1/8 = 12.5%, so ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Hold the fraction ' + w + ' Also ' + pair[0] + '/' + pair[1] + ' Convert to a percentage:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'The integer part ' + w + ' = ' + (w * 100) + '%, plus ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, in total ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Take the decimal ' + d + ' Convert to a percentage:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (move the decimal point two places to the right).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Take ' + p + '% converted to a decimal:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Move the decimal point two places to the left: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'In a hundred-grid chart made up of 100 identical small squares, there is ' + shaded + ' Colour the grid. What percentage of the entire shape does the blank area occupy?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Carefully examine the question and ask about the "blank parts": 100 − ' + shaded + ' = ' + (100 - shaded) + ' \'Ge\' means to occupy ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Take the integer number ' + k + ' The percentage that converts to is:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, therefore ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'If both are percentages, you can add the numbers directly: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Calculate: 1 − ' + p + '% = ? (Answers are expressed as percentages)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'First, convert 1 to 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Put the units place as a percentage "' + p + ' What is % converted to a decimal?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'High-Frequency Run Trap: ' + p + '% = ' + p + '/100 = 0.0' + p + ', do not mistakenly write it as 0 by shifting just one place. ' + p + '(0.' + p + ' Yes ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Shift the decimal point of the units percentage to zero' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Take ' + p + '% converted to a decimal:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Move the decimal point two places to the left: ' + p + '% = ' + ans + ' (Do not mistake this.) ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Less than 1%, add two zeros to the decimal' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 and 1/3%'], [2, 3, '66 and 2/3%'], [1, 6, '16 and 2/3%'], [5, 6, '83 and 1/3%'], [1, 7, '14 and 2/7%']]);
      return H.mkQ(2, 'Score the score ' + pair[0] + '/' + pair[1] + ' Convert to a percentage (expressed as a mixed number and rounded to the simplest):', pair[2],
        ['33%', '66%', '16 and 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (The fraction must be about as simple as possible.)',
        { mode: 'fill', trap: 'Divide incomplete fractions, convert fractions to hundreds, and reduce them to the simplest possible number' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'All converted to percentages: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'All converted into percentages: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 and 1/5', '115%'], sorted: '1.08 < 115% < 1 and 1/5', w1: '1.08 < 1 and 1/5 < 115%', w2: '115% < 1.08 < 1 and 1/5', w3: '1 and 1/5 < 115% < 1.08', note: 'Convert all to percentages: 108% < 115% < 120% (1 and 1/5)' }
      ]);
      return H.mkQ(2, 'Put "' + pack.arr.join(', ') + '" are arranged from smallest to largest (points awarded only if all are correct):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', then arrange them in the original format.',
        { mode: 'mc', trap: 'Scores are mixed with small fractions (points awarded only if all are correct).' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Take ' + pair[0] + '% to the simplest fraction:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, the numerator and denominator are reduced to the simplest possible denominator ' + pair[1] + '。',
        { mode: 'fill', trap: 'After expanding the fractional fraction, it is approximately as simple as possible' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 and 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Which of the following numbers is related to "' + pack.q + '"[Unequal]?"', pack.neq, pack.eq,
        'When analyzing the topic, pay attention to the \'not equal\'! ' + pack.eq.join(', ') + ' Equally ' + pack.q + ', except for that ' + pack.neq + ' Not equal.',
        { mode: 'mc', trap: 'Negative words are \'not equal\' — a trap in examining the question' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Which of the following percentages falls between the following values? ' + lo[0] + ' and ' + hi + ' Between?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Assimilate both ends to compare percentages: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', only ' + ans + ' Falling within the interval.',
        { mode: 'mc', trap: 'Interval pincer estimation' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Calculate: ' + w + ' Also ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Answers are expressed as percentages)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Convert all to percentages: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Mixed calculation of fractions, decimals, and percentages' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' There are a total of team members ' + tot + ' people, with senior students accounting for the majority of the students ' + pct + '%, how many senior players are there?',
        H.fmt(ans) + ' People', [H.fmt(tot - ans) + ' People', H.fmt(ans + 10) + ' People', H.fmt(H.rd(tot / pct, 1)) + ' People'],
        'Partial = Total × Percentage = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' People.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'A certain sixth-grade class shared it ' + tot + ' Famous students, today there is ' + part + ' What percentage of the class are students who participate in morning assembly recitation?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Percentage = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' There is one ' + tot + ' Pages of storybooks, and I have read the entire book ' + used + '%, how many pages have you not read yet?',
        H.fmt(ans) + ' page', [H.fmt(tot - ans) + ' page', (100 - used) + ' page', H.fmt(ans + 20) + ' page'],
        'Unread pages = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' page.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'The library lent out books last month ' + orig + ' This month, the amount of loans increased compared to last month ' + inc + '%, how many books were lent out this month?',
        H.fmt(ans) + ' Original', [H.fmt(orig + inc) + ' Original', H.fmt(H.rd(orig * inc / 100, 1)) + ' Original', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' Original'],
        'New value = Original value × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' Original.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'The school\'s electricity consumption this month is higher than last month ' + orig + ' The degree decreased ' + dec + '% What is the electricity consumption this month?',
        H.fmt(ans) + ' Degree', [H.fmt(orig - dec) + ' Degree', H.fmt(H.rd(orig * dec / 100, 1)) + ' Degree', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' Degree'],
        'Electricity consumption this month = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' Degree.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'The price of a magazine is based on the original price ' + orig + ' The price has increased to ' + now + ' Yuan, how much percentage has the selling price increased?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Percentage increase = (New value − Original value) ÷ Original value × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (The denominator must be the original value!) )。', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'The reservoir\'s water storage is ' + orig + ' 10,000 cubic metres dropped to ' + now + ' 10,000 cubic metres, decreased by what percent?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Percentage decrease = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'Grade 6 has a total of these ' + tot + ' Famous students, today there is ' + absent + ' If someone is absent from leave, what is today\'s attendance rate?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'First, calculate the number of attendees: ' + tot + ' − ' + absent + ' = ' + present + ' People; Attendance = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'There are a total of booths at the book fair ' + tot + ' This book is a storybook ' + p1 + '% of which are popular science books ' + p2 + '%, how many books are there in total between these two categories?',
        ans + ' Original', [H.rd(tot * p1 / 100, 0) + ' Original', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' Original', (ans + 20) + ' Original'],
        'Together they account for (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, total ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' Original.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'The school planted a total of 1 million days ' + tot + ' Potted plants, roses occupy ' + p1 + '%, the Sunflower Movement accounts for %. ' + p2 + '%, how many more roses are there than sunflowers?',
        ans + ' Basin', [(p1 - p2) + ' Basin', H.rd(tot * (p1 + p2) / 100, 0) + ' Basin', (ans + 10) + ' Basin'],
        'Difference ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' Basin.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' All gathered ' + part + ' The stickers happened to be the full set of stickers ' + pct + '%, how many stickers are there in the entire set?',
        tot + ' Zhang', [H.rd(part * pct / 100, 1) + ' Zhang', (part + pct) + ' Zhang', (tot + 40) + ' Zhang'],
        'Total = part ÷ percentage = ' + part + ' ÷ ' + pct + '% = ' + tot + ' Zhang.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'The choir has a total of ' + tot + ' Males accounted for a portion ' + boysPct + '%, how many girls are there?',
        girls + ' People', [(tot - girls) + ' People', (100 - boysPct) + ' People', (girls + 10) + ' People'],
        'Females make up 100% − ' + boysPct + '% = ' + (100 - boysPct) + '% of the girls have ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' People.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' There is allowance ' + a + ' Yuan, Bi ' + p[1] + ' Many ' + pct + '%。' + p[1] + ' How much pocket money is there?',
        b + ' Yuan', [H.fmt(a * (1 - pct / 100)) + ' Yuan', (a - pct) + ' Yuan', H.fmt(a * (1 + pct / 100)) + ' Yuan'],
        'Essential Reverse Comparison Traps for Top Schools! The benchmark (100%) is ' + p[1] + ', so ' + p[0] + ' Yes (1 + ' + pct + '%)； Request ' + p[1] + ' Division required: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' Yuan (do not count ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Reverse comparison: A is X% more than B, find B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'A certain sneaker is now on sale ' + a + ' yuan, which is cheaper than the original price ' + pct + '% What was the original price of these sneakers?',
        b + ' Yuan', [H.fmt(a * (1 + pct / 100)) + ' Yuan', (a + pct) + ' Yuan', H.fmt(a / (pct / 100)) + ' Yuan'],
        'The current price is the original price (1 − ' + pct + '%) = ' + (100 - pct) + '%； Original price = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' (Do not directly multiply the current price by 1+). ' + pct + '%)。',
        { mode: 'word', trap: 'Reverse comparison: Find the original price by X% less than the original price' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' Originally ' + tot + ' Yuan, used up all on the first day ' + p1 + '% used the next day to use the [leftovers] ' + p2 + '%。 How much was spent the next day?',
        H.fmt(day2) + ' Yuan', [H.fmt(wrong) + ' Yuan', H.fmt(rem1 - day2) + ' Yuan', H.fmt(tot - rem1 + day2) + ' Yuan'],
        'Ace trap: "The rest." ' + p2 + '%"! The rest after the first day ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' Yuan, used the next day ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' Yuan (do not use it directly ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Percentage: "Accounts for the remaining X%"' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 and 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 and 1/3%', w1: '50%', w2: '25%', w3: '66 and 2/3%' }
      ]);
      return H.mkQ(2, 'Number A is more than number B ' + pack.up + '%, then by what percentage is number B less than number A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Let B = 100, then A = ' + (100 + pack.up) + ' ； B is less than A ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (The denominator has been changed to the number A, so the answer is definitely not.) ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Benchmark swap trap' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'It was placed on the party table ' + apples + ' The apple, ' + oranges + ' The orange and ' + choc + ' Chocolate. What percentage of all fruits are apples?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Unnecessary information interference: Chocolate is not fruit! Total number of fruits = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' Individual, apples occupy ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Unnecessary information interference (chocolate is not fruit)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Delivered from the fruit shop ' + dozens + ' Cracked the eggs, and after inspection, found some were present ' + badPct + '% Broken, how many intact eggs are there?',
        good + ' Only', [(total - good) + ' Only', (dozens * 3) + ' Only', (good + 6) + ' Only'],
        'Amount of pre-hidden items: ' + dozens + ' Hit = ' + total + ' Individuals; Intact accounts for 1 − 25% = 75%, total ' + total + ' × 75% = ' + good + ' Only.',
        { mode: 'fill', trap: 'Hidden quantity (type = 12) + Ask Okay, it\'s definitely broken' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'One item at original price ' + orig + ' Sneakers worth NT$, but the price is increased first ' + pct + '%, and after one month, the price will be reduced at the new price ' + pct + '%。 How much cheaper is the final price compared to the original price?',
        H.fmt(orig - finalP) + ' Yuan', ['0 NTD (same as original price)', H.fmt(orig * pct / 100) + ' Yuan', H.fmt(orig - finalP + 10) + ' Yuan'],
        'After the price increase: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' yuan; Further discount: × (1 − ' + pct + '%) = ' + finalP + ' yuan, which is cheaper than the original price ' + (orig - finalP) + ' (net drop ' + diffPct + '% is by no means unchanging! )。',
        { mode: 'word', trap: 'Increase first, then decrease the percentage' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Give me a sum of pocket money ' + p1 + '% Buy books, then put away the rest ' + p2 + '% Buy stationery, and end up with leftovers ' + left + ' Yuan. How much yuan did she originally have? (Must be calculated using an equation)',
        tot + ' Yuan', [H.fmt(H.rd(left / 0.55, 1)) + ' Yuan', (left * 2) + ' Yuan', (tot + 50) + ' Yuan'],
        'The remainder is (1 − 20%) × (1 − 25%) = 80% × 75% = 60%; Original amount = ' + left + ' ÷ 60% = ' + tot + ' Yuan (do not mistakenly subtract to 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: '"Accounts for the remaining X%" is calculated backwards from the total' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% off', 0.8], [7, '30% off', 0.7], [9, 'Nine percent off', 0.9], [6, 'Six percent off', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'One ' + H.pick(H.ITEMS_SPORT) + ' Price ' + mp + ' Yuan, now known as ' + disc[1] + ' For sale, what is the discounted retail price?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' That is, according to the quoted price ' + (disc[2] * 100) + '% for sale: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% off', 0.85], ['75% off', 0.75], ['5% off', 0.95], ['65% discount', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Holding a big sale, original price ' + mp + ' All goods worth a dollar are uniform ' + disc[0] + ', how much is the current retail price?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%； Price = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% off', 0.8], ['30% off', 0.7], ['15% off', 0.85], ['75% off', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'One item at original price ' + mp + ' Yuan\'s coat is now present ' + disc[0] + ' How much can customers save by purchasing this jacket?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Savings amount = List price × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% off'], [0.7, '30% off'], [0.75, '75% off'], [0.85, '15% off'], [0.6, 'Six percent off']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'A pair at original price ' + mp + ' Sneakers worth NT$10 are now discounted to ' + sp + ' Selling for yuan, at what discount is this pair of sneakers offered?',
        pair[1], ['Fold in two', 'Three folds', pair[1] === '20% off' ? '75% off' : '20% off'],
        'Discount = Sale Price ÷ Original Price × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, that is ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% off', 0.8], ['Nine percent off', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Each piece ' + item + ' Price ' + mp + ' Yuan, ' + nm + ' I bought it ' + qty + ' and the items are all offered together ' + disc[0] + ' How much do you need to pay in total for the discount?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Total price = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Take ' + p + ' Deposit the yuan into the bank, with an annual interest rate of ' + r + '%, How much interest can you get after one year of deposit?',
        inter + ' Yuan', [(p + inter) + ' Yuan', (inter * 10) + ' Yuan', (inter / 2) + ' Yuan'],
        'Single interest = principal × annual interest rate × number of years = ' + p + ' × ' + r + '% × 1 = ' + inter + ' Yuan.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Take ' + p + ' Deposit the NT$ into the bank as a 2-year fixed deposit with an annual interest rate ' + r + '%, how much can you recover including principal and interest at maturity?',
        (p + inter) + ' Yuan', [inter + ' Yuan', (p + inter / 2) + ' Yuan', (p + inter * 2) + ' Yuan'],
        '2 years interest = ' + p + ' × ' + r + '% × 2 = ' + inter + ' yuan; principal and interest sum = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' Yuan.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Toy stores at cost price ' + cost + ' Yuan to buy a box of models and earn a profit ' + prof + ' Sold at a price of %, what is the retail price?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Selling price = Cost × (1 +). ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'The shopkeeper said ' + cost + ' Purchased a single item with a dollar, but lost money when clearing out ' + loss + '% Sold. What is the selling price of this item?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Price = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' A family had lunch at the restaurant, with the food at the original price totaling the total amount ' + bill + ' and an additional "10% service fee" (10%) must be paid. How much must be paid at checkout?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Plus a service charge = ' + bill + ' × 10% = ' + (bill * 0.1) + ' yuan; Total settlement amount = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' I bought one at the listed price ' + mp + ' NT$, a schoolbag currently sold at a 25% discount, paying a 200 NTD bill, how much should be recovered?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Discounted price = ' + mp + ' × 75% = ' + H.money(sp) + ' ； Retrieved = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Buy three get one free', ans: '75% off', w: ['Three folds', '25% off', '60-70% off'], note: 'Paying 3 pieces gets 4 items: 3 ÷ 4 = 75% = 25% off' },
        { txt: 'Buy four get one free', ans: '20% off', w: ['Fold in two', '75% off', '15% off'], note: 'Paying 4 pieces gets 5 items: 4 ÷ 5 = 80% = 20% off' },
        { txt: 'Buy one get one free', ans: '50% off', w: ['One fold', 'Nine percent off', '75% off'], note: 'Paying for 1 piece gets 2 items: 1 ÷ 2 = 50% = 50% off' }
      ]);
      return H.mkQ(1, 'Supermarket beverages "' + pack.txt + ' (Each bottle is the same price), and what discount does this discount correspond to?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'The mall poster reads, "Whole Place ' + offPct + '% OFF"。 Price tag per piece ' + mp + ' What is the discounted retail price of a sweatshirt?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Common Chinese-British discount traps in Hong Kong! "' + offPct + '"% OFF" means to subtract ' + offPct + '% (immediate payment ' + (100 - offPct) + '%), definitely not a multiplier ' + offPct + '%! Price = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'The difference between the Chinese \'几折\' and the English \'% OFF\'' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% off', 0.8], ['75% off', 0.75], ['Six percent off', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'A suitcase with a suitcase ' + disc[0] + ' For sale, the discounted price is ' + H.money(sp) + ' 。 What is its original price (listed price)?',
        mp + ' Yuan', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' Yuan'],
        'Original price = discounted price ÷ discount = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' Yuan.',
        { mode: 'fill', trap: 'Given the discounted price, calculate the listed price backwards' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% off', 0.8, 20], ['75% off', 0.75, 25], ['30% off', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'A hardcover dictionary ' + disc[0] + ' Released at a price lower than the listed price ' + save + ' Yuan, what is the listed price of this dictionary?',
        mp + ' Yuan', [H.fmt(H.rd(save / disc[1], 1)) + ' Yuan', (save * 2) + ' Yuan', (mp - save) + ' Yuan'],
        'Key points for examining the question: ' + save + ' yuan is the "cheaper amount," corresponding to the discount reduction (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Price = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' Yuan.',
        { mode: 'word', trap: 'Already known savings, recalculate the original price' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Price tag per piece ' + mp + ' The down jacket will be sold at 20% off, and members can enjoy an additional 10% off ("extra discount"). How much do members ultimately have to pay?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Stacking discount trap: 20% off then 10% off is × 80% × 90% = 72% (22% off), definitely not 30% off (70%)! Price = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Stacked discount: "Extra Discount"' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Take ' + p + ' Deposit the yuan into the bank, with an annual interest rate of ' + r + '%, how much interest can you get after a deposit of \'six months\'?',
        inter + ' Yuan', [(inter * 2) + ' Yuan', (inter * 12) + ' Yuan', (p + inter) + ' Yuan'],
        'Hidden time trap: "half a year" = 0.5 years (6/12 years)! Interest = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' (Do not omit multiplication by 0.5).',
        { mode: 'fill', trap: 'Hidden amount: half a year = 0.5 years' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'The same backpack priced at 400 NTD has different discounts at four stores. Which store offers the lowest discount?',
        'Store C: 30% OFF',
        ['Store A: 25% off', 'Store B: 20% OFF', 'Ding Shop: 20% off plus an additional 25 NTD'],
        'Calculate one by one: Store A 400×75% = 300 NTD; Store B 400×80% = 320 NTD; Store C 400×70% = 280 NTD; Store D 400×80% − 25 = 295 NTD; Therefore, Store C is the cheapest!',
        { mode: 'mc', trap: 'Comparison of discount methods at four stores' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'The owner at cost ' + cost + ' Purchase a pair of headphones for a certain amount, first set the price at a 50% increase in cost, then sell at 20% of the original price. How much did you ultimately make by selling these headphones? (Or what percentage did you make?) )',
        'Profit ' + profit + ' Yuan (20%)',
        ['Profit ' + (mp - cost) + ' Yuan (30%)', 'Losses ' + profit + ' Yuan', 'No profit or loss (0 NTD)'],
        'Steps: (1) Price = ' + cost + ' × (1 + 50%) = ' + mp + ' Yuan; (2) Selling price = ' + mp + ' × 80% = ' + sp + ' yuan; (3) Profit = ' + sp + ' − ' + cost + ' = ' + profit + ' yuan (20%).',
        { mode: 'word', trap: 'Cost → price → discount→ net profit' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Restaurant food at regular price ' + bill + ' Members enjoy a 20% discount on food, but the "10% service charge" must be calculated at the original price. What is the total checkout amount?',
        total + ' Yuan', [(discSp * 1.1) + ' Yuan', (bill * 0.9) + ' Yuan', (discSp + 10) + ' Yuan'],
        'Hong Kong Authentic Question Assessment Trap: Service Charges Calculated at Original Price! Food Discounted Price = ' + bill + ' × 80% = ' + discSp + ' plus a service charge = ' + bill + ' × 10% = ' + svc + ' Yuan, total amount = ' + total + ' Yuan.',
        { mode: 'word', trap: 'Add a 10% service charge based on the original price' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Solving the equation: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'First, add and subtract: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + ' ； Then eliminate, multiply, divide: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Solving the equation: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Adding both sides ' + b + ' Sure ' + a + 'x = ' + (c + b) + ', then divide together ' + a + ' Got x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Solving the equation: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Subtract first ' + b + ' Obtain x/' + a + ' = ' + q + ', multiply again ' + a + ' Got x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Solving the equation: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'First ' + b + ' Obtain x/' + a + ' = ' + q + ', multiply again ' + a + ' Got x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Solving the equation: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'First, treat the entire parentheses as a group, dividing both sides together ' + a + ' Got x + ' + b + ' = ' + (x + b) + ', so x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Solving the equation: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Divide both sides equally ' + a + ' Got x − ' + b + ' = ' + (x - b) + ', and more ' + b + ' Got x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Solving the equation: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Merge similar items first: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', so x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Solving the equation: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Merge first: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Solving the equation: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Both sides are multiplied reciprocals ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Solve the equation: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' I bought it ' + qty + ' The pieces are the same ' + item + ' And one for sale ' + extra + ' Yuan pencil case, co-pay ' + tot + ' Yuan. Each piece ' + item + ' How much does it sell for? (You must provide an equation for answers)',
        unit + ' Yuan', [Math.round((tot + extra) / qty) + ' Yuan', (unit + 2) + ' Yuan', (tot - extra) + ' Yuan'],
        'Each item is set up ' + item + ' Selling for x yuan: ' + qty + 'x + ' + extra + ' = ' + tot + ', solving yields x = ' + unit + ' 。 Answer: Sold individually ' + unit + ' Yuan.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'The perimeter of a rectangular flower bed is ' + P + ' Metre, length is ' + L + ' metres, how wide is it in metres? (You must write an equation to answer)',
        W + ' metres', [(P - L) + ' metres', (P / 2 + L) + ' metres', (W + 2) + ' metres'],
        'Let the width be y metres: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'If ' + a + 'x − ' + b + ' = ' + c + ', then "x +." ' + askAdd + ' What is the value of ""?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Problem Reading Trap! First, solve for x = ' + x + ', but the question is about x+ ' + askAdd + ', don\'t stop just because you find x! Answer = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'After solving for x, you must return the value of the algebraic expression by substitution' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Solving the equation: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Do not include unknowns after the minus sign ' + c + ' and ' + b + ' Add up! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', so k = ' + x + '。',
        { mode: 'fill', trap: 'Unknown digits at the subtrahend position' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Yes ' + a + ' A sticker, compare ' + p[1] + ' Yes ' + m + ' Twice as little ' + less + ' Zhang. ' + p[1] + ' How many stickers are there? (You must write an equation to answer)',
        b + ' Zhang', [Math.round((a - less) / m) + ' Zhang', (a * m - less) + ' Zhang', (b + 4) + ' Zhang'],
        'Set ' + p[1] + ' There are x sheets: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Never reduce just because you see "less"!) )。',
        { mode: 'word', trap: 'Reverse comparison: Less than N times B, find B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' And ' + friends + ' A friend ordered the same lunch set together and used it ' + disc + ' Coupons totaling NT$ ' + paid + ' yuan. What is the original price of each set meal? (You must provide an equation for the answer)',
        each + ' Yuan', [Math.round((paid + disc) / friends) + ' Yuan', Math.round((paid - disc) / people) + ' Yuan', (each + 5) + ' Yuan'],
        'Hidden number of people trap: "' + nm + ' And ' + friends + ' Friends have a total of \'a total of \'friends\' ' + people + ' People! Set the original price of x dollars per serving: ' + people + 'x − ' + disc + ' = ' + paid + ', solving yields x = ' + each + '。',
        { mode: 'word', trap: 'Hidden Quantity: The protagonist and N friends totaling N+1 people' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'The area of a trapezium is ' + area + ' cm², with the bottom being ' + b + ' cm, height is ' + h + ' cm, what is its top base in cm? (You must answer with an equation)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Let the top base be y cm:(y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', first multiply by 2 to get (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', solving yields y = ' + a + ' cm。',
        { mode: 'word', trap: 'Trapezoidal formula inverse multiplication by 2' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' And ' + p[1] + ' There are a total of these ' + tot + ' Grain marbles, ' + p[0] + ' The quantity is ' + p[1] + ' Yes ' + m + ' Double. ' + p[0] + ' How many marbles are there?',
        (m * b) + ' grain', [b + ' grain', Math.round(tot / m) + ' grain', (m * b - b) + ' grain'],
        'Set ' + p[1] + ' If there are x grains, then ' + p[0] + ' Yes ' + m + ' x grains; x + ' + m + 'x = ' + tot + ' Got x = ' + b + ' 。 Note the question asks [' + p[0] + '], hence it is ' + m + ' × ' + b + ' = ' + (m * b) + ' Grain!',
        { mode: 'mc', trap: 'Sum and the equation + ask the larger one is not x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Solve the equation: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Merger of common and integrals: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Combine the common denominator fractional equations with different denominators' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'The sum of three consecutive even numbers is ' + tot + ', where what is the largest dual number? (You must answer with an equation)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Let the smallest pair be x, and the other two numbers be (x + 2) and (x + 4): x + (x + 2) + (x + 4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + ' ； The maximum number is ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Ask the largest number if the consecutive even numbers differ by 2' });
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
      return H.mkQ(1, 'As shown in the figure, the rectangular prism tank is long ' + L + ' cm, width ' + W + ' cm, turns out the water is deep ' + h1 + ' cm。 After placing a stone and completely submerging it, the water level rises ' + h2 + ' cm, what is the volume of a stone in cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Stone volume = tank bottom area × water level rise height = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Stone') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'The rectangular prism has a long water tank ' + L + ' cm, width ' + W + ' cm, put it in ' + n + ' After all glass marbles of the same size are submerged, the water depth is as follows ' + h1 + ' cm rises to ' + h2 + ' cm。 What is the average volume per marble in cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Seek first ' + n + ' Total grain volume: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³； Divide by again ' + n + ' Each one ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' Beads') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'There was water inside the measuring cup ' + v1 + ' mL, place a ball in it and fully submerge it, and the water level will rise ' + v2 + ' mL, what is the volume of this iron ball in cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, iron ball volume = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Take ' + L + ' Litres (L) converted to cubic centimetres (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 litre = 1000 millilitres = 1000 cm³, hence ' + L + ' Rise = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'The capacity of a fish tank is ' + cm3 + ' cm³, which equals how many litres (L)?', L + ' Rise',
        [H.fmt(cm3 / 100, 1) + ' Rise', H.fmt(cm3 / 10, 1) + ' Rise', cm3 + ' Rise'],
        cm3 + ' ÷ 1000 = ' + L + ' Rise.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'The internal dimensions of a rectangular water tank are long ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm, how many litres of water can it hold?',
        capL + ' Rise', [(L * W * Hh) + ' Rise', H.fmt((L * W * Hh) / 100, 1) + ' Rise', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' Rise'],
        'Capacity = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' Rise.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Rectangular cubic water tanks are long ' + L + ' cm, width ' + W + ' cm, inside is a completely submerged coral with the water depth at this time ' + h2 + ' cm。 After removing the coral, the water depth dropped ' + h1 + ' cm³, what is the volume of coral?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'The volume of falling water is the volume of the coral: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Long ' + L + ' cm, width ' + W + ' cm cuboid water tank filled with an appropriate amount of water, with a volume of ' + vol + ' After a metal block of cm³ (completely submerged with no water overflow), how many cm has the water level risen?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Height of rise = volume of the object ÷ base area = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'A [filled water] overflow cup, placed a solid puppet (fully submerged), and the overflowing water was just filled to the brim ' + overflow + ' mL measuring cup. What is the volume of this puppet in cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'When the tank is full, the volume of overflowing water = volume of submerged object = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Take ' + Ltr + ' Pour a long amount of clean water into the cup ' + L + ' cm, width ' + W + ' In a cuboid fish tank with a height of cm, what is the water depth inside the tank?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' Rise = ' + (L * W * h) + ' cm³； Water depth = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'An internal side length is ' + s + ' cm³ cubic plastic box, how many litres of water can it hold?',
        capL + ' Rise', [(s * s * s) + ' Rise', (s * 3) + ' Rise', (capL * 10) + ' Rise'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' Rise.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'When accurately measuring the volume of an irregular stone using the "drainage method," which of the following conditions must be met?',
        'The stone must be completely submerged in water',
        ['The stone must float on the water\'s surface', 'The tank must be fully filled up to the edge of the tank first', 'The water tank must be cubic', ],
        'If an object is only half submerged in water, the displaced water will only equal the volume of the submerged portion, making it impossible to measure the total volume; Therefore, it must be completely submerged.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'A thick wooden box without a lid is thick ' + th + ' Wooden boards measuring centimetres from the outside are long ' + outL + ' cm, width ' + outW + ' cm, height ' + outH + ' cm。 What is its capacity in cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Super prestigious school trap! "No lid" means only the bottom of the box has wooden boards, and the top has no boards: internal length = ' + outL + ' − 2×' + th + ' = 20 cm, inner width = ' + outW + ' − 2×' + th + ' = 15 cm, internal height reduced by 1 x thickness = ' + outH + ' − ' + th + ' = 10 cm! Capacity = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Thick wooden box without lids (height only reduces thickness by 1 time)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'The internal dimension of a rectangular cardboard box is length ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm, the maximum number of side lengths that can be inserted ' + s + ' What are the cubic blocks in cm?',
        ans + ' One', [wrong + ' One', (ans + 4) + ' One', (ans * 2) + ' One'],
        'Definitely check the \'rounding by edge\' trap! Do not directly divide volume by volume (it can be misunderstood). ' + wrong + ' You must look at how many can be arranged side by side: length 11÷3=3, width 7÷3=2, height 8÷3=2 layers, maximum 3 × 2 × 2= ' + ans + ' One.',
        { mode: 'mc', trap: 'Assemble the cube-sized block and round it up one by one' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Long ' + L + ' cm, width ' + W + ' cm, height ' + boxH + ' The original water depth inside the cuboid tank of cm ' + h1 + ' cm。 After placing a large rock and fully submerging it, the tank fills and overflows ' + overflow + ' mL of water. What is the volume of a large rock in cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Overflow two-stage combined trap: Large rock volume = fill the remaining space first + overflow water volume = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Putting objects in the tank before filling causes overflow' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'The rectangular water tank is "0.5 metres long" and "20 centimetres wide." After placing the model fully submerged, the water level rose. ' + (dhCm * 10) + ' "Millimetres", what is the volume of the model in cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'First, all are standardized to centimetres: 0.5 metres = 50 cm, ' + (dhCm * 10) + ' millimetres = ' + dhCm + ' cm； Volume = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Units of metres, centimetres, and millimetres are used interchangeably' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Long ' + L + ' cm, width ' + W + ' cm of fish tank, the water depth was original ' + h1 + ' cm, add volume ' + vol + ' After the decorative stone (completely submerged and without water overflowing), how deep does the water now rise?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Topic Reading Trap: \'It has risen\' is yes ' + dh + ' cm, but the question asks \'rising to\' the current water depth = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: '"Rose" vs. "Rose to" keyword trap' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Tank with a bottom area of 100 cm² and raw water depth ' + h0 + ' cm。 After placing the large balls first, the water depth rises ' + h1 + ' cm； After placing the small balls (both submerged), the water depth rises ' + h2 + ' cm。 What is the volume of a small ball in cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'The ball only allows the water level to be from ' + h1 + ' cm rises ' + h2 + ' cm, so the volume of the sphere = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (Do not reduce the original water depth ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'When two objects are placed in succession, only the second water level difference is counted' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'In a water overflow tank filled with water, placing one large iron ball and two small iron balls will overflow ' + w1 + ' mL water; If you put 1 large iron ball and 5 small iron balls inside, it will overflow ' + w2 + ' mL of water. What is the volume of each large iron ball in cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Two times differ by 3 small iron balls :(' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³； Large iron ball = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Drainage method eliminates elements and inversely deduces the volume of the large and small spheres' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'The armor water tank is long ' + L1 + ' cm, width ' + W1 + ' cm, with water depth inside ' + h1 + ' cm。 Now, pour all the water from the armor box into the long section ' + L2 + ' cm, width ' + W2 + ' In an empty B tank in cm, what is the water depth in cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'The volume of water remains unchanged: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³； B Water tank depth = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'The volume of water in the transfer container remains unchanged' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'As shown in the figure, the diameter of the circle is ' + d + ' cm, find the circumference of this circle. (Take π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Circumference = π × Diameter = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'As shown in the figure, the radius of the circle is ' + r + ' cm, find the circumference of this circle. (Take π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'First, find the diameter from the radius: ' + r + ' × 2 = ' + (2 * r) + ' cm； Circumference = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'The diameter of a round dish is ' + d + ' cm, what is its circumference in cm? (Take π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'The diameter is a multiple of 7, so the most accurate approximation is π = 22/7: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'The radius of a circular flower bed is ' + r + ' metres, build a ring of wire mesh around the edge of the flower bed. How long is the wire mesh in metres? (Take π = 22/7)',
        c + ' metres', [(c / 2) + ' metres', (r * 2) + ' metres', (c + 22) + ' metres'],
        'Circumference = 2 × ' + r + ' × 22/7 = ' + c + ' metres.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'The circumference of a circle is ' + H.fmt(c) + ' cm, what is its diameter in cm? (Take π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Diameter = circumference ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'One long ' + c + ' The iron wire in cm forms a circle exactly in cm. What is the radius of this circle in cm? (Take π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Diameter = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm； Radius = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'The diameter of a bicycle wheel is ' + d + ' cm, the wheels rolled forward ' + turns + ' Circle, how many metres have you moved forward? (Take π = ' + piLbl + ')',
        H.fmt(distM) + ' metres', [H.fmt(H.rd(distM * 100, 1)) + ' metres', H.fmt(H.rd(distM / 2, 2)) + ' metres', H.fmt(H.rd(distM * 2, 2)) + ' metres'],
        '1 lap distance = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' Circle = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' Rice (remember to turn it into rice!) )。',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Regarding the properties of circles, which of the following statements is [correct]?',
        'Within the same circle, the diameter is twice the radius, and the circle has countless axes of symmetry',
        ['The exact value of pi π is exactly 3.14', 'The pi of a large circle is greater than that of a small circle', 'A circle has only 4 axes of symmetry'],
        'Regardless of the size of the circle, pi π is a fixed, infinite, non-repeating decimal (approximately 3.14159... ), 3.14 is only an approximate value; A circle has countless axes of symmetry.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'The diameter of the large circle is ' + d1 + ' cm, the diameter of the small circle is ' + d2 + ' cm, how much longer is the circumference of a large circle than a small circle? (Take π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Difference of circumference = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'The minute hand of a wall clock is long ' + r + ' cm, after 1 hour, how many centimetres has the minute hand tip traveled? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'The minute hand length is the radius ' + r + ' cm, 1 hour exactly 1 full rotation: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Expand the radius of a circle to its original size ' + k + ' multiple, how many times will its circumference expand to its original size?',
        k + ' Double', [(k * k) + ' Double', (k * 2) + ' Double', 'and remained unchanged'],
        'Because C = 2πr, the circumference is proportional to the radius, and the radius is enlarged ' + k + ' The circumference is also enlarged ' + k + ' (The area is the same). ' + (k * k) + ' Double! )。', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Use a long one ' + H.fmt(rope) + ' cm hemp rope just wraps around the circular trunk ' + wraps + ' Circle, what is the diameter of the cross-section of the trunk in cm? (Take π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'First, find the circumference of 1 circle: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm； Diameter = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Use a long one ' + total + ' Rope is wrapped around the cylindrical jar ' + wraps + ' After the circle, there was still some left ' + extra + ' cm。 What is the diameter of the bottom of a jar in cm? (Take π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Deduct the remainder first ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm； Diameter = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'First subtract the remaining rope, then divide by the number of turns' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'From a long sheet ' + L + ' cm, width ' + W + ' A rectangular handmade paper with cm cut out a [largest] circle. What is the circumference of this circle in cm? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'The diameter of the largest circle is limited to the shorter side (width) of the rectangle ' + W + ' cm, definitely not length ' + L + ' cm)! Circumference = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Maximum inner circle of a rectangle (diameter = width)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'The radius of the trundle wheel is ' + r + ' cm, rolling along a straight track ' + H.fmt(distM) + ' metres, how many revolutions does the roller have turned? (Take π = 22/7)',
        turns + ' Circle', [(turns * 2) + ' Circle', H.fmt(turns / 100) + ' Circle', (turns + 10) + ' Circle'],
        '1 circle = 2 × 35 × 22/7 = 220 cm = 2.2 metres; Number of circles = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' Circle (double trap: radius + metre/cm conversion).',
        { mode: 'word', trap: 'Radius × 2+ metres is used interchangeably with centimetres' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'The minute hand of a large clock is long ' + r + ' cm, from 2:00 PM to 2:00 PM ' + mins + ' How many centimetres has the minute hand tip moved? (Take π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Pass ' + mins + ' In minutes ' + H.frac(mins, 60) + ' Circle; Distance = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'The number of revolutions proportionally to the minute on the clock face' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'One just as long as the side ' + side + ' cm A square wire is straightened and re-encircled into a circle. What is the diameter of this circle in cm? (Take π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'The total length of the wire remains unchanged = ' + side + ' × 4 = ' + c + ' cm； Circle diameter = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Square becomes circle, perimeter remains unchanged' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'As shown in the figure, a circle is inscribed exactly on the side length ' + s + ' Inside the square cm, find the circumference of this circle. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'The diameter of the inscribed circle equals the side length of the square ' + s + ' cm (not the radius!) ), circumference = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Square side length = diameter of the inscribed circle' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Tightly tie 2 cross-sections with the same diameter with a single rope ' + d + ' For a cylindrical beverage can in cm (excluding knotted length), what is the minimum length of rope needed? (Take π =.) ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'The two semicircles at each end make exactly one circumference (' + H.fmt(H.rd(d * pi, 2)) + ' cm), with two vertical segments each measuring 1 diameter (2 × ' + d + ' = ' + (2 * d) + ' cm), total ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Bundling two round jars = 1 circumference + 2 diameters' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'The circular sports field is separated by two stripes: an inner and one outer ' + gap + ' A concentric circle track (inner circle radius 20 metres). After completing one lap, how long is the outer loop compared to the inner loop? (Take π = 3.14)',
        H.fmt(diff) + ' metres', [H.fmt(H.rd(3.14 * gap, 2)) + ' metres', gap + ' metres', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' metres'],
        'The outer ring has a larger radius than the inner ring ' + gap + ' metres, perimeter difference = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' metres (unrelated to the inner ring radius of 20 metres!) )。',
        { mode: 'word', trap: 'The difference in the circumference of the concentric circle = 2π × width' });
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
      return H.mkQ(1, 'The diameter of a semicircle is ' + d + ' cm, find the arc length of this semicircle (excluding diameter, take π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Note that the question only asks about "arc length": semicircular arc length = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'As shown in the figure, find this diameter as ' + d + ' The semicircle of cm. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Semicircle perimeter = length of semicircular arc + diameter = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'As shown in the figure, the radius of the semicircle is ' + r + ' cm, find the perimeter of this semicircle. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Semicircular perimeter = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (remember to add two radii, i.e., diameter!) )。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'As shown in the figure, find this radius as ' + r + ' The perimeter of the quarter circle of cm. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Quarter circumference boundary = 1/4 circumference + two radii = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'As shown in the diagram, the sports field track consists of a central rectangle and two semicircles on the left and right. The straight length is ' + straight + ' metres, width (semicircular diameter) ' + d + ' metres, how long is one lap of the runway in metres? (Take π = 22/7)',
        ans + ' metres', [(c + straight) + ' metres', (c + 2 * straight + 2 * d) + ' metres', (2 * (straight + d)) + ' metres'],
        'The left and right semicircles are joined together to form a complete circle (' + d + ' × 22/7 = ' + c + ' metres), plus two straight roads (' + straight + ' × 2 = ' + (2 * straight) + ' metres), total ' + ans + ' (Do not add dashed line diameter!) )。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'metres') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'A round pizza (radius ' + r + ' cm) is cut off by 1/4, what is the perimeter of the remaining 3/4 slice in cm? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Perimeter = 3/4 circumference + two radii of the cut = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'A central angle is 60°, with a radius of ' + r + ' What is the arc length of a sector in cm? (Take π =.) ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 of a circle; Arc length = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'A central angle is 120°, with a radius of ' + r + ' A sector shaped in cm, what is its perimeter? In cm? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 circumference = ' + H.fmt(arc) + ' cm, add back two radii ' + (2 * r) + ' cm, perimeter = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'An archway is wide from the bottom ' + d + ' cm, height ' + sideH + ' Rectangle cm, plus the top diameter ' + d + ' Semicircle composition of cm. Find the outer perimeter of the entire arch. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'The outer boundary includes: semicircular arc length (' + H.fmt(arc) + ') + both straight sides (' + (2 * sideH) + ')+ base edge (' + d + ')= ' + H.fmt(ans) + ' cm (the middle seams cannot be counted repeatedly).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'The farmer fenced off a straight wall with a diameter of the fence ' + d + ' How many metres of hedge are needed for a semicircular vegetable garden (the side against the wall does not need a fence)? (Take π = 22/7)',
        ans + ' metres', [(ans + d) + ' metres', (ans * 2) + ' metres', (ans + d / 2) + ' metres'],
        'The diameter is already against the wall, only the length of the semicircular arc is needed: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' metres.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Let the diameters of both segments be the same ' + d + ' The semicircular arc of cm connects end to end to form an "S-shaped" curve. What is the total length of this curve in cm? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Two identical semicircular arcs together exactly equal one complete circle: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Put a diameter ' + d + ' A circular paper card with a diameter of cm is cut into two semicircles. How much more cm is the sum of the perimeters of these two semicircles compared to the original circumference?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (the sum of perimeters remains unchanged)', (d / 2) + ' cm'],
        'Cutting a cut creates two extra cuts of diameter, so the total perimeter increases by 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'The radius of a semicircular wooden board is ' + r + ' cm, what is its perimeter in cm? (Take π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Xiao Liu\'s top point trap! The circumference of the semicircle must be restored to the "diameter (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (adding only one radius or forgetting to add the diameter will result in disqualifying points for the entire question).',
        { mode: 'mc', trap: 'The circumference of the semicircle must be restored to the diameter (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'The perimeter of a semicircle is ' + H.fmt(p) + ' cm, find the radius of this semicircle. (Take π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Semicircle perimeter = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (never directly divide by π! )。',
        { mode: 'word', trap: 'Given the circumference of the semicircle, the radius is inversely calculated (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' It was run around a standard track with a straight track 90 metres long and a semicircle diameter of 70 metres at both ends ' + laps + ' Circle, how many [kilometres] did she run in total? (Take π = 22/7)',
        totalKm + ' kilometres', [(400 * laps) + ' kilometres', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' kilometres', H.fmt((400 * laps) / 100, 1) + ' kilometres'],
        '1 lap = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 metres; ' + laps + ' Circle = ' + (400 * laps) + ' Metre = ' + totalKm + ' kilometres (carefully metered kilometres÷ 1000! )。',
        { mode: 'word', trap: 'Runway multi-lap + metered kilometre unit trap' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'A pattern starts from the top by 1 diameter ' + D + ' cm, and the two diameters below each ' + (D / 2) + ' A small semicircular arc in cm forms a boundary (without straight edges). What is the perimeter of this pattern in cm? (Take π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Large semicircular arc = ' + (ans / 2) + ' cm； Two small semicircular arcs together equal exactly one diameter ' + (D / 2) + ' The circumference of cm = ' + (ans / 2) + ' cm； Total perimeter = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Large semicircular arc + two small semicircular arcs (without diameter edges)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'From a [diameter] is ' + d + ' Cut a sector with a 90° central angle from a circular pancake in cm. What is the perimeter of this sector in cm? (Take π =.) ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'The examiner gave the diameter ' + d + ' cm (radius ' + r + ' cm): arc length = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, plus two radii (total ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Find the 90° sector perimeter for the diameter' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'When calculating the outer perimeter of a standard runway composed of a rectangle and two semicircles on the left and right, which of the following formulas is correct? (Let the straight length be L, and the semicircle diameter D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'The two diameters inside the runway are shown in the graph and do not belong to the outer perimeter, so only "1 complete circle (πD) + 2 straight lanes (2L)" are counted.',
        { mode: 'mc', trap: 'The outer perimeter cannot be counted multiple times as an internal seam' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'For a paper fan shaped like a \'quarter ring,\' the large radius is 14 cm and the small radius is 7 cm. Find the perimeter of this paper fan. (Take π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Outer arc length = 2×14×22/7÷4 = 22 cm; Inner arc length = 2×7×22/7÷4 = 11 cm; Length of the left and right vertical sides (14 − 7) = 7 cm, totaling 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Sector ring perimeter = outer arc + inner arc + 2× ring width' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'By one side length ' + s + ' The four sides of the square cm are diameters, and draw four semicircles outward to form a four-leaf flower pattern. Find the outer perimeter of this four-leaf flower. (Take π =.) ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'The outer perimeter consists entirely of 4 semicircular arcs (= 2 complete circles), and the four sides of the square are not counted inside! Perimeter = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Four-leaf flower outer perimeter = 2 circles (excluding internal squares)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'As shown in the figure, the radius of the circle is ' + r + ' cm, find the area of this circle. (Take π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Circle area = π × radius × radius = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (never write cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'As shown in the figure, the diameter of the circle is ' + d + ' cm, find the area of this circle. (Take π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'First, find the radius: ' + d + ' ÷ 2 = ' + r + ' cm； Area = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'The radius of a circular pool is ' + r + ' metres, what is its water surface area in m²? (Take π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Area = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'As shown in the figure, the radius of the semicircle is ' + r + ' cm, find the area of this semicircle. (Take π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Area of the semicircle = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (no need to add diameter for area!) )。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'As shown in the figure, find this radius ' + r + ' The area of a quarter circle in cm. (Take π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Quarter circle area = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'As shown in the figure, the radius of a concentric ring is ' + R + ' cm, the radius of the small circle is ' + r + ' cm, find the area of the colored ring. (Take π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Ring area = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (do not miscalculate π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Put a radius ' + r + ' The circle of cm is evenly divided into many equal small sectors, which are combined into an approximate rectangle. What are the "length" and "width" of this approximate rectangle close to?',
        'Length = half of the circumference (πr), width = radius (r)',
        ['Length = entire circumference (2πr), width = radius (r)', 'Length = diameter (2r), width = radius (r)', 'Length = half of the circumference (πr), width = diameter (2r)'],
        'After joining a rectangle, the upper and lower sides each form a semicircular arc, so length = πr, width = r, and from this, the area of the circle = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'The circumference of a circular flower bed is ' + H.fmt(c) + ' metres, what is its area in m²? (Take π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Steps: (1) Radius = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' metres; (2) Area = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'As shown in the figure, the side length of a square is ' + s + ' cm, with the largest circle inscribed. Find the area of the shaded gray area. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Shadow area = square area − circle area = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Find a radius ' + r + ' cm, central angle ' + deg + ' ° The area of the sector. (Take π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Sector area = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'As shown in the figure, the playing field is long from the center ' + L + ' metres, width ' + d + ' The rectangle of metres and the two semicircles on the left and right sides are used to find the area of the entire sports field. (Take π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'The semicircles at both ends are joined into a circle with a radius of 7 metres (154 m²) + a rectangle in the center (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'metres') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'A sheep is lengthened by a length ' + rope + ' A rice rope is tied to a wooden stake in the center of a large flat meadow. What is the maximum amount of grass this sheep can eat? (Take π =.) ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Long rope ' + rope + ' Metres are the radius of a circle: area = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'If the diameter of a circle is expanded to the original size ' + k + ' multiple, how many times will its [area] expand to its original size?',
        (k * k) + ' Double', [k + ' Double', (k * 2) + ' Double', (k * k * k) + ' Double'],
        'Area is proportional to the square of the radius (diameter)! Expand ' + k + ' When multiplied, the area expands ' + k + ' × ' + k + ' = ' + (k * k) + ' (Do not confuse with circumference and mistakenly select ' + k + ' (times).',
        { mode: 'mc', trap: 'Area changes with radius squared (k² times)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'A radius ' + r + ' A wide strip was laid around the circular pool of metres ' + road + ' Roundabout in metres, what is the area of this path in m²? (Take π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'First, find the radius of the outer circle R = ' + r + ' + ' + road + ' = ' + R + ' metres; Path area = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Outer radius of the ring = inner radius + road width' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'The calculation radius is ' + r + ' When the area of the circle is cm, ' + H.pick(H.NAMES) + ' Miscalculated as "3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '"。 How many cm² is the correct answer more than her? (Take π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Correct circle area = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², which is more than the circumference of the miscalculated circumference ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Distinguishing r² (area) and 2r (circumference)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'After dividing a circle equally and piecing it into an approximate rectangle, it was found that the perimeter of this approximate rectangle is much larger than the original circumference ' + (2 * r) + ' cm】。 What is the original area of this circle in cm²? (Take π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'After joining the rectangle, the two extra widths are exactly "2 radii"! Therefore, r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, area of the circle = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Adding a rectangle with extra perimeter = 2r to calculate the area' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'In one diameter ' + d + ' Inside a circle of cm, draw the largest square (diagonal i.e., diameter). What is the area of the remaining part outside the square inside the circle in cm²? (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Circle area = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²； The inscribed square can be split into two bases ' + d + ', high ' + r + ' triangle, area = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²； Rest = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'The largest square area inside a circle = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Using three iron wires of exactly the same length, forming a circle, a square, and a rectangle respectively, which shape has the largest area?',
        'Circular', ['Square', 'Rectangle', 'All three figures have the same area'],
        'Equiperimeter theorem: When the perimeter is the same, the area of a regular polygon with more sides is larger, and the area of a circle is the largest (circle > square > rectangle).',
        { mode: 'mc', trap: 'Equal perimeter ratio area (maximum circle)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'On one side ' + r + ' cm, with the two vertices opposite each as the centers, ' + r + ' cm is the radius and each is drawn as a quarter circle, overlapping to form an "olive kernel (leaf)" shadow. Find the shadow area of the leaf. (Take π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Classic overlapping area for the trial period! Overlapping blades = area of 2 quarter circles − square area = semicircle area − square area = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Overlapping Pattern Blade Area (Semicircle − Square)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'The area of a square is ' + sq + ' cm². If we draw a circle using the side lengths of this square as the radius, what is the area of this circle in cm²? (Take π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'High-order overall substitution thinking: Square area = side length × side length = r² = ' + sq + ' cm²! No need to find r; directly substitute the area of the circle = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Overall substitution r² to find the area of the circle' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'A bus was driving on the highway ' + d + ' kilometres, used up ' + t + ' In hours, what is the average bus speed in km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Rate = distance ÷ time = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' With this ' + v + ' Running at a speed of m/s on the track and field, I ran ' + t + ' seconds, how many metres did he run in total?',
        d + ' metres', [(d + v) + ' metres', H.fmt(H.rd(t / v, 1)) + ' metres', (v + t) + ' metres'],
        'Distance = rate × time = ' + v + ' × ' + t + ' = ' + d + ' metres.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'A single ferry ' + v + ' Sailing at a speed of km/h ' + H.fmt(d) + ' kilometres, how many hours does it take?',
        H.fmt(t) + ' Hours', [H.fmt(t + 1) + ' Hours', H.fmt(d * v) + ' Hours', H.fmt(H.rd(t / 2, 2)) + ' Hours'],
        'Time = Distance ÷ Rate = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' Hours.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'As shown in the figure ' + H.pick(H.NAMES) + ' Cycling itinerary map: how many minutes did he rest (stop) midway?',
        restMin + ' minutes', [Math.round(t1 * 60) + ' minutes', Math.round(t3 * 60) + ' minutes', '0 minutes'],
        'In the itinerary diagram, horizontal line segments represent distances that remain constant (resting at rest): by ' + t1 + ' Hours arrive ' + t2 + ' hours, total ' + H.fmt(t2 - t1) + ' Hours = ' + restMin + ' minutes.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'Hours', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'According to the itinerary diagram below, find the beginning ' + t1 + ' What is the average speed in km/h in hours?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Head ' + t1 + ' The hour passed ' + d1 + ' km, speed = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'Hours', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Turn the rate up ' + ms + ' m/s converted to km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 hour = 3600 seconds, 1 kilometre = 1000 metres: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'An MTR train with ' + kmh + ' Traveling at a speed of km/h, that is, how many metres per second (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Private car with ' + v + ' The speed was driving at km/h ' + mins + ' minutes, how many kilometres have you traveled in total?',
        d + ' kilometres', [(v * mins) + ' kilometres', (d * 2) + ' kilometres', (v / mins) + ' kilometres'],
        'First, ' + mins + ' Minutes to hours: ' + mins + '/60 = ' + H.frac(mins, 60) + ' hours; Distance = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' kilometres.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Cars A and B are separated from each other ' + d + ' The two towns set out simultaneously at kilometres, heading toward each other, with armored vehicles moving at a speed ' + v1 + ' km/h, vehicle B speed ' + v2 + ' km/h, how many hours did the two cars meet?',
        t + ' Hours', [(t + 1) + ' Hours', H.fmt(H.rd(d / v1, 1)) + ' Hours', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' Hours'],
        'Encounter time = total distance ÷ sum of rates = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' Hours.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Trucks and private cars depart simultaneously from the same station in the same direction, and the private car speed ' + v1 + ' km/h, truck speed ' + v2 + ' km/h，' + t + ' How many kilometres apart are the two cars after hours?',
        gap + ' kilometres', [((v1 + v2) * t) + ' kilometres', (v1 - v2) + ' kilometres', (gap + 10) + ' kilometres'],
        'Same-direction interval = (rate difference) × time = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' kilometres.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Four students participated in the 100-metre sprint final. The results are as follows. Which student has the fastest speed?',
        'Jiho: 14.8 seconds',
        ['Xiaoming: 15.4 seconds', 'Ka Long: 16.1 seconds', 'Lexuan: 15.05 seconds'],
        'When the distance is the same, the shorter the time used, the faster the speed! 14.8 seconds is the shortest, so Chi Ho is the fastest.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'The tour bus departs from the school at 9:15 AM and arrives at the destination at 10:45 AM, covering the entire journey ' + d + ' kilometres, what is the average speed in km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Travel time = 10:45 − 9:15 = 1 hour 30 minutes = 1.5 hours (do not confuse this as 1.3 hours!) )； Rate = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'A car drove from A to the distance ' + pack.d + ' For kilometres of point B, the outbound speed is ' + pack.v1 + ' km/h, return trip along the same route ' + pack.v2 + ' km/h to return to point A. What is the average speed of the full round trip in km/h?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'A Must-Fail Trap for Primary Six in Hong Kong! Average speed = Total distance ÷ Total time. Never directly set (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Total distance = ' + (pack.d * 2) + ' km, total time = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' hours, average rate = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Round-trip average rate = Total distance ÷ total time' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Walk from home to the distance ' + d + ' Rice ' + H.pick(H.PLACES) + ' After picking up the book, I immediately followed the same route home, sharing it back and forth ' + tMin + ' Minutes, how many metres do you walk on average per minute?',
        ans + ' metres/minute', [(ans / 2) + ' metres/minute', (d * 2) + ' metres/minute', (ans + 20) + ' metres/minute'],
        'Hidden quantity "round trip" = 2 trips! Total distance = ' + d + ' × 2 = ' + (d * 2) + ' metres; rate = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' metres/minute.',
        { mode: 'fill', trap: 'Hidden quantity: Round-trip distance × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'According to the itinerary chart below (with a 1-hour break along the way), what is the average speed of the entire trip (from departure to arrival)?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'The denominator of the average speed must include rest time! Total distance 24 km ÷ total time taken 3 hours = 8 km/h (subtracting rest time will result in a false 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'Hours', 'km'), trap: 'The average speed throughout the course must be counted as rest time' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'A private car with a certain number ' + v + ' At a speed of km/h, you drove for 1 hour and 15 minutes. How many kilometres were traveled?',
        H.fmt(d) + ' kilometres', [H.fmt(H.rd(v * 1.15, 1)) + ' kilometres', (v + 15) + ' kilometres', H.fmt(v * 1.5) + ' kilometres'],
        'Time 60 trap! 1 hour 15 minutes = 1 plus 15/60 = 1.25 hours (definitely not 1.15 hours!) )； Distance = ' + v + ' × 1.25 = ' + H.fmt(d) + ' kilometres.',
        { mode: 'fill', trap: '1 hour 15 minutes = 1.25 hours (not 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'The cheetah\'s running speed is 25 m/s, and the speedboat\'s speed is 72 km/h. Which one is faster? How much is the difference in km/h?',
        'Cheetahs are faster, reaching 18 km/h',
        ['The speedboat is faster, at 47 km/h', 'Both are equally fast', 'Cheetahs are faster, reaching 10 km/h'],
        'First, standardize to km/h: Cheetah = 25 × 3.6 = 90 km/h, speedboat = 72 km/h, so Cheetah is faster at 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Comparing km/h and m/s units mixed together' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'The truck departed at 40 km/h ' + H.fmt(leadH) + ' After hours, a private car chases from the same spot along the same road at 60 km/h. How many hours does it take for a private car to catch up with the truck?',
        H.fmt(catchT) + ' Hours', [H.fmt(H.rd(gap / vFast, 1)) + ' Hours', H.fmt(catchT + leadH) + ' Hours', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' Hours'],
        'The truck drove 40 × ahead ' + H.fmt(leadH) + ' = ' + gap + ' km； Closing in (60 − 40) per hour = 20 km; Catch-up time = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' Hours.',
        { mode: 'word', trap: 'Catch-up problem = lead distance ÷ rate difference' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'One row long ' + train + ' The train of metres ' + v + ' The speed of m/s is fully driven by a long line ' + bridge + ' How many seconds does it take to get on the bridge (from the front of the car onto the rear off the bridge)?',
        t + ' seconds', [(bridge / v) + ' seconds', ((bridge - train) / v) + ' seconds', (t + 5) + ' seconds'],
        'Classic train bridge crossing question: To pass through, you must walk the \'bridge length + train conductor\' = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' metres; Time = ÷ ' + v + ' = ' + t + ' seconds.',
        { mode: 'word', trap: 'Train crossing distance = bridge length + train length' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Cities A and B are 300 kilometres apart. The two vehicles depart from both cities simultaneously and face each other, meeting after 2.5 hours. It is known that the average speed of car A is ' + v1 + ' km/h, what is the average speed of vehicle B in km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Sum of the speeds of the two cars = 300 ÷ 2.5 = 120 km/h; Vehicle B speed = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Encounter problem: Calculate bicycle speed in reverse' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Which of the following angles is a "reflex angle"?',
        ref + '°', ['90°', '135°', '180°'],
        'The angle of diversity is the angle greater than 180° but less than 360°; 180° is a straight angle, 135° is an obtuse angle, and 90° is a right angle.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'As shown in the figure, the smaller angle between the two rays is ' + deg + ' °, find the degree of the outer ankle angle a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Perimeter angle = 360°, angle a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'As shown in the figure, the two adjacent angles on a straight line are respectively ' + deg + ' ° and a, find the degree of angle a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'The sum of adjacent angles on a straight line equals a 180° (a) = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'As shown in the figure, three rays intersect at a point, and two of the angles are known to be ' + d1 + ' ° and ' + d2 + ' °, find the degree of angle a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'The sum of all angles at the same vertex = 360° (perimeter angle): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'A right angle is divided into two angles by a ray, one of which is ' + d + ' °, what is the other angle?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Right angle = 90°, other angle = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'Afternoon ' + hr + ' At the hour hour, what is the smaller angle between the hour and minute hands on a clock face?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Each large frame of the clock face = 360° ÷ 12 = 30°, ' + hr + ' The time is just between us ' + Math.min(hr, 12 - hr) + ' Grid = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Arrange the following angles in ascending order (points awarded only when all pairs are paired): straight angle, anecho, obtuse angle, right angle',
        'Right angle< obtuse angle < horizontal angle < anticipation',
        ['Right angle < flat angle < obtuse angle < angle opposite', 'Obtuse < right angle < flat angle < opposite angle', 'Right angle < obtuse angle < angle angle opposite angle < straight angle'],
        'Right angle = 90° < obtuse angle (90°–180°) < square angle = 180° < angle opposite angle (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Two interior angles of a triangle are respectively ' + a + ' ° and ' + b + ' °, what is the third interior angle?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Sum of the interior angles of a triangle = 180° : 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'The vertex angle of an isosceles triangle is ' + top + ' °, what is the degree angle for each base?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'The two base angles are equal: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'The three interior angles of a quadrilateral are respectively ' + a + '°, ' + b + ' ° and ' + c + ' °, what is the fourth interior angle?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'The sum of the interior angles of a quadrilateral = 360° : 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Flat angle (180°)' : (k === 3 ? '270° (Counter Angle)' : 'Circumferential angle (360°)');
      return H.mkQ(1, k + ' What degrees do the right angles combine to equal?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Each right angle is 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'North', deg: 135, dir: 'Clockwise', ans: 'Southeast direction', w: ['Northeast', 'Southwest', 'The East'] },
        { from: 'The East', deg: 225, dir: 'Clockwise', ans: 'Northwest', w: ['Southwest', 'Northeast', 'West'] },
        { from: 'South', deg: 135, dir: 'Counterclockwise', ans: 'Northeast', w: ['Northwest', 'Southeast direction', 'The East'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Originally facing ' + pack.from + '，' + pack.dir + ' Turned ' + pack.deg + '°(' + (pack.deg / 45) + ' an eighth-degree angle) after that, which direction should we now face?',
        pack.ans, pack.w, 'Move 1 octa-square grid every 45° rotation, rotate ' + pack.deg + ' ° Move immediately ' + (pack.deg / 45) + ' and the siege arrived ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Using a protractor to measure a \'blunt angle\' that is clearly greater than a right angle, but misread another circle of scales and wrote "' + wrong + ' °"。 What should be the correct degree of this angle?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'The protractor\'s inner and outer rings complement each other (sum equals 180°)! Since the figure is obtuse, the correct reading = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Misreading the inner and outer ring scales of the protractor' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Align one side of the angle with the inner ring of the protractor ' + s + ' ° scale, with the other side pointing toward the inner ring ' + e + ' ° scale, what is this angle?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Do not read directly if not aligned at 0° ' + e + ' °! Angle degrees = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'The non-zero starting point of the protractor must be subtracted' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'Morning ' + hr + ' What is the angle of opposite angle between the hour and minute hands?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Examine the question carefully and clearly observe the [Angle Angle] (>180°)! Smaller angle = ' + hr + ' × 30° = ' + small + ' °, angle of elysses = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Find the \'antisec angle\' on the clock face rather than the smaller angle' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'When measuring an anechoic angle with a standard semicircular protractor, first measure the smaller angle on its inner side ' + small + ' °, then what is the angle of elyss?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Correct method for measuring the angle of opposite: 360° − Smaller angle = 360° − ' + small + '° = ' + (360 - small) + ' ° (Do not mistakenly add 180°!) )。',
        { mode: 'fill', trap: 'Angle of opposite angle = 360° − smaller angle (not 180° + smaller angle)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'At 3:30, the hour and minute hand points to 6 (180°), the hour hand is exactly midway between 3 and 4 (105°), with an angle = 180° − 105° = 75° (definitely not 90°!). )' },
        { t: '2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'At 2:30, the hour and minute hand points to 6 (180°), the hour hand is exactly midway between 2 and 3 (75°), and the angle = 180° − 75° = 105°' },
        { t: '1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'At 1:30, the hour and minute hand points to 6 (180°), the hour hand is exactly midway between 1 and 2 (45°), with an angle = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'The clock face displays "' + pack.t + ' What is the smaller angle between the hour hand and the minute hand?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'The clock face\'s half-hour hand has shifted 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'The three adjacent angles on a straight line are a, 2a, and ' + extra + ' °, find the degree of angle "2a":',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° gives a = ' + a + ' °； Note that the question asks 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Square angle equations + Question 2a is not a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Two straight lines intersect at a point, forming four angles. One of the acute angles is known ' + a + ' °, then what are the degrees of the adjacent obtuse angle and the opposite vertex angle?',
        'Adjacent obtuses ' + (180 - a) + ' °, opposite the vertex angle ' + a + '°',
        ['Adjacent obtuses ' + a + ' °, opposite the vertex angle ' + (180 - a) + '°', 'Adjacent obtuses ' + (90 + a) + ' °, opposite the vertex angle ' + a + '°', 'Both are true ' + (180 - a) + '°'],
        'Two lines intersect: the vertex angle is equal (' + a + ' °), two adjacent angles complement each other on the same line (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Combining vertex angles and adjacent supplementary angles' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Fold a rectangular strip of paper upward along the fold line, forming the crease with the bottom edge ' + fold + ' ° angle, since the two layers of angles at the fold are exactly equal, find the remaining uncovered flat angle in degrees?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Folding in half creates two identical bottom edges ' + fold + ' ° angle, the remaining angle = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Paper folding hides isometric angle (minus 2x angle)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Regarding the definition of "tessellation," which of the following is the most accurate?',
        'When filling a plane with shapes, there are no gaps or overlaps between the shapes',
        ['There can be a small amount of space between the figures, as long as they are neatly arranged', 'Shapes must be entirely square', 'Graphics can overlap each other'],
        'There are two basic conditions for dense laying: no gaps (no empty spaces) and no overlap.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Regular pentagon', 'Regular heptagon', 'Regular octagon', 'Regular decagon']);
      return H.mkQ(1, 'Which of the following regular polygons cannot be tiled to the plane alone?',
        bad, ['Equilateral triangle', 'Square', 'Regular hexagon'],
        'Only regular polygons with interior angles dividing 360° (equilateral triangles 60°, squares 90°, regular hexagons 120°) can be nested individually!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'When tiling the same polygon, what sum of all interior angles converging at each common vertex must be equal to what degree?',
        '360°', ['180°', '270°', '90°'],
        'The common vertex must be seamlessly and non-overlapping, enclosing a circle, and the sum of interior angles must exactly equal a 360° circumference.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Each interior angle of an equilateral triangle is 60°. When tiled with it, how many equilateral triangles converge at each common vertex?',
        '6', ['3', '4', '5'],
        '360° ÷ 60° = 6.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'A beehive is made of a regular hexagon, with each interior angle of a regular hexagon being 120°. How many regular hexagons are joined at each vertex?',
        '3', ['4', '6', '5'],
        '360° ÷ 120° = 3 (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Which of the following statements about triangle nesting is correct?',
        'Any triangle shape (including scalene triangles) can be tiled individually',
        ['Only equilateral triangles can be nested individually', 'Only right triangles and equilateral triangles can be nested', 'Obtuse triangles cannot be nested individually'],
        'Two identical arbitrary triangles are joined upside down to form a parallelogram, and parallelograms must be nested, so "any triangle" can be nested (interior angles sum 180°×2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Among the following four shapes, which one cannot be tiled on its own?',
        'Circular', ['Irregular convex quadrilateral', 'Trapezium', 'Parallelogram'],
        'Any quadrilateral (interior angles and 360°) can be nested at a single point by joining four different angles; The edges of a circle are curves, and spaces must be left when tangent, making nesting impossible.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Each interior angle of a regular pentagon is 108°. If you join three regular pentagons together at the same vertex, how many degrees of gap will it remain?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, which differs from the 360° perimeter angle by 360° − 324° = 36° (placing the fourth one will exceed 360° overlap), so it cannot be packed separately!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'By piecing two squares (each angle 90°) and several equilateral triangles (each angle 60°) together at the same vertex, how many equilateral triangles are needed for each vertex?',
        '3', ['2', '4', '1'],
        '2 × 90° = 180°, the remaining 360° − 180° = 180°, 180° ÷ 60° = 3 equilateral triangles.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Each interior angle of a regular octagon is 135°. In a composite tile stacking in a shopping mall, each vertex has 2 regular octagons and 1 regular polygon. What shape is this regular polygon?',
        'Square (interior angle 90°)', ['Equilateral triangle (interior angle 60°)', 'Regular Pentagon (Interior Angle 108°)', 'Regular hexagon (interior angle 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, 90° corresponds to a square!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'At the vertex of a composite nest, two regular hexagons (each interior angle 120°) have already been placed. How many more equilateral triangles (each interior angle 60°) must be placed to fill 360°?',
        '2', ['1', '3', '4'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 equilateral triangles.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Cut a curved pattern from the left side of a square and [Translate] to its right side to form a new shape. Can this new shape be tiled on a single plane?',
        'Yes, because the left and right concave edges fit together perfectly and seamlessly',
        ['No, because it is no longer a regular polygon', 'No, because curves absolutely cannot be densely packed', 'It can only be combined with triangles to nest'],
        'Shapes created by the translation and cutting method fully preserve the area and assembly period, with left and right concave and concave sides perfectly complementary, allowing individual dense layering (the principle of Ai Xue inlay art).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'The teacher gave students four sets of floor tiles: A (diamond), B (right trapezium), C (scalene triangle), and D (regular pentagon). How many sets of tiles can be laid individually on a flat surface?',
        'Group 3 (A, B, C)', ['1 group (only Type A)', 'Group 2 (Group A, Group B)', '4 sets (all available)'],
        'Any triangle and any quadrilateral (including diamonds and trapeziums) can be nested individually! Only regular pentagons (108° cannot divide 360°) are allowed, so there are 3 sets in total.',
        { mode: 'mc', trap: 'Any triangle or quadrilateral can be tiled' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Each interior angle of a regular dodecagon is 150°. If two regular dodecagons are joined at the same vertex, and then one regular polygon is added to make the tile just right, what is this regular polygon?',
        'Equilateral triangle (60°)', ['Square (90°)', 'Regular hexagon (120°)', 'Cannot be densely packed'],
        '360° − 2 × 150° = 60°, which is exactly one equilateral triangle!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° combined dense paving' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Which of the following sentences about dense laying is [incorrect]?',
        'Only regular polygons with all equal side lengths can be individually tiled to the plane',
        ['A regular hexagon and an equilateral triangle can be combined with a tiled space', 'Cutting the diagonals of a rectangle creates a right triangle that can be tiled', 'Circles cannot be seamlessly packed on flat surfaces'],
        'Analyze the question and find the [Wrong] option! Rectangles, parallelograms, arbitrary trapeziums, and arbitrary triangles are not regular polygons, but all can be nested individually!',
        { mode: 'mc', trap: 'Denying the question review of \'which one is wrong\'' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'The corridor is long ' + (L / 100) + ' metres, width ' + (W / 100) + ' metres, using the side length ' + s + ' How many tiles are needed to cover the entire floor with square floor tiles of cm?',
        cnt + ' Block', [((L * W) / s) + ' Block', (cnt / 10) + ' Block', (cnt * 10) + ' Block'],
        'First, convert rice into centimetres: length ' + L + ' cm ÷ 30 = ' + (L / s) + ' Block, wide ' + W + ' cm ÷ 30 = ' + (W / s) + ' Block, together ' + cnt + ' block (be careful not to mix metres and centimetres!) )。',
        { mode: 'word', trap: 'Tile conversions for tiles + metres to centimetres' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'A colored floor tile is seamlessly assembled at each vertex by one regular hexagon (120°), two squares (each at 90°), and one unknown regular polygon. What are the interior angles of each unknown regular polygon?',
        '60° (equilateral triangle)', ['90° (Square)', '120° (regular hexagon)', '45°'],
        '360° − 120° − 90° × 2 = 60° is an equilateral triangle!',
        { mode: 'fill', trap: 'The three-shape combination closely packs the interior angles in reverse motion' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'The interior angles of a parallelogram are respectively ' + a + ' ° and ' + b + ' °。 When densely tiled, each vertex consists of exactly 2 ' + a + ' ° and how many angles ' + b + ' ° Angle composition?',
        '2', ['1', '3', '4'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, so 2 are needed ' + b + ' ° angle.',
        { mode: 'fill', trap: 'Parallelogram adjacent angles complementary 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Which set of regular polygons cannot be fitted exactly into 360° tiling at a single vertex?',
        '2 regular pentagons (108°) + 1 regular octagon (135°)',
        ['1 regular hexagon (120°) + 4 equilateral triangles (60°)', '2 regular octagons (135°) + 1 square (90°)', '2 regular dodecagon polygons (150°) + 1 equilateral triangle (60°)'],
        'Checking the sum of interior angles item by term: 2×108° + 135° = 351° ≠ 360° (a 9° difference with a gap), the other three terms all exactly equal 360°!',
        { mode: 'mc', trap: 'Multiple sets of regular polygon interior angles and 360° verification' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'A poster board measuring 120 cm long and 90 cm wide is seamlessly covered with congruent right-angle triangle colored paper with right-angle sides of 30 cm and 15 cm respectively. How many triangular colored papers are needed?',
        cnt + ' Zhang', [(cnt / 2) + ' Zhang', (cnt * 2) + ' Zhang', '24 sheets'],
        'Two right triangles are joined into one rectangle measuring 30 cm × 15 cm (450 cm²); Total area 10,800 ÷ 225 = ' + cnt + ' Zhang.',
        { mode: 'word', trap: 'Right triangles are paired with rectangular tessellation counts' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'If you cut a cylinder parallel to the base with a horizontal cut, what shape does the cross-section produce?',
        'A circle equal in size to the base', ['Rectangle', 'Oval-shaped', 'Triangle'],
        'When a cylinder is cross-cut parallel to the base, the shape and size of the cross-section must be exactly the same as the base (circular).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'If you cut a cylinder perpendicular to the base, what shape does the cross-section yield?',
        'Rectangle (or square)', ['Circular', 'Triangle', 'Trapezium'],
        'It is perpendicular to the base of the cylinder, with a cross-section consisting of a set of rectangles with equal sides and four angles (if the height equals the chord, it is a square).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['Triangular prism', 'Triangle'], ['Pentagonal prism', 'Pentagon'], ['Hexagonal prism', 'Hexagon']]);
      return H.mkQ(1, 'Take one ' + p[0] + ' Parallel to the base cross-section, what is the shape and size of the resulting cross-section?',
        'Same size as the base ' + p[1], ['Smaller than the bottom surface ' + p[1], 'Rectangle', 'Circular'],
        'The thickness of the corner prism must be uniform at the top and bottom; cross-sections parallel to the base must be congruent with the base ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Cone', 'Circular'], ['Square pyramid', 'Quadrilateral'], ['Triangular pyramid', 'Triangle']]);
      return H.mkQ(1, 'Take one ' + p[0] + ' Cut parallel to the base, what shape does the resulting cross-section be? How does the size compare to the base?',
        'The shape matches the base ' + p[1] + ', but its area is smaller than the base surface',
        ['Exactly the same size as the base ' + p[1], 'Larger than the bottom ' + p[1], 'Rectangle'],
        'The cone tapers upward, parallel to the base cross-sectional shape but smaller the closer to the apex!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'No matter which angle you cut straight into a solid sphere, what shape must the cross-section of the resulting body be?',
        'Circular', ['Oval-shaped', 'Semicircle', 'Triangle'],
        'Any straight cross-section of a sphere is circular, with the cross-sectional area passing through the center being the largest.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'As shown in the figure, it is an unfolded view of a cylinder. After the side unfolding, what is the "length" of the rectangle equal to the base of the cylinder?',
        'The circumference of the base', ['Diameter of the bottom surface', 'Radius of the base', 'The height of the cylinder'],
        'When rolling a side rectangle, the rectangle\'s length exactly encircles the base circle, so it equals the base circumference (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'As shown in the figure, the diameter of the cylinder\'s bottom surface ' + d + ' cm, height ' + h + ' cm。 Cut the side along the height and spread it flat. What is the length of this rectangle in cm? (Take π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'The length of the lateral rectangle = base circumference = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'A cylindrical soda can bottom diameter ' + d + ' cm, height ' + h + ' cm, the side is covered with a ring of trademark paper (no overlap), what is the area of the trademark paper in cm²? (Take π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Lateral area = base circumference × height = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'If you cut an upright cone vertically downward from the vertex to the center of the base, what is the cross-section shape?',
        'Isosceles triangle', ['Circular', 'Rectangle', 'Trapezium'],
        'A cone, vertically cut through the vertex, with the left and right hypotenuses equal in length, and the base side being the diameter, must form an isosceles triangle.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'The diameter of the base of a cylinder is ' + d + ' cm, and when its sides are unfolded, it forms a [square]. What is the height of this cylinder in cm? (Take π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'The side profile is expanded to form a square, meaning "height = base circumference"= ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'After cutting and flattening a cone, which two plane figures are formed in its unfolded diagram?',
        '1 sector and 1 circle', ['1 triangle and 1 circle', '1 rectangle and 2 circles', '2 sectors'],
        'The side of the cone is fan-shaped, and the base is circular.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'If you cross-cut the following solid shape parallel to the base at different heights, the resulting cross-sections will always be exactly the same size?',
        'Hexagonal prism', ['Square pyramid', 'Cone', 'Sphere'],
        'All cylinders (corner and cylinder) are uniform vertically, and any height of the parallel base is congruent; Cones and spheres vary in size.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Take a cylindrical ham diagonally cut (not parallel to the bottom, nor cut to the top or bottom). What shape does the cut surface be?',
        'Oval-shaped', ['Circular', 'Rectangle', 'Trapezium'],
        'High-frequency identification trap: cutting cylinders parallel to the base yields circles; diagonal cuts always yield elliptical shapes!',
        { mode: 'mc', trap: 'Angled cylindrical cylinder gives an ellipse (non-circle)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'If you cut a cube straight with one cut, which of the following cross-sectional shapes is it impossible to cut?',
        'Circular (or heptagon)', ['Equilateral triangle', 'Rectangle', 'Hexagon'],
        'A cube has only 6 planes; a single cut can cut up to 6 faces (at most hexagons), and all are straight edges. You absolutely cannot cut circles or heptagons!',
        { mode: 'mc', trap: 'The maximum number of cross-sectional edges of a cube is 6, and it must be a straight edge' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'To use one rectangular cardstock sheet and two discs to form a cylinder (no overlap or gaps), if the diameter of the disc is 10 cm, which side length should be chosen for the rectangular cardstock? (Take π = 3.14)',
        'Length 31.4 cm× Width 15 cm',
        ['Length 10 cm× width 15 cm', 'Length 20 cm × width 10 cm', 'Length 78.5 cm× Width 10 cm'],
        'A rectangle must have one side exactly equal to the circumference 10 × 3.14 = 31.4 cm (78.5 is the area trap, 10 is the diameter trap!). )。',
        { mode: 'mc', trap: 'Cylindrical diagram verification: length = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'One long strip ' + L + ' cm, width ' + w + ' cm, height ' + h + ' For cuboid wooden strips measuring cm, cut horizontally into two segments perpendicular to the length direction, how much cm² has the total surface area increased?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Each cut adds "2 new cross-sections"! Cross-section area = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², an increase of 2 × ' + (w * h) + ' = ' + inc + ' cm² (length ' + L + ' cm is redundant interference information).',
        { mode: 'fill', trap: 'Each cut increases the cross-sectional area by 2' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'If a cylindrical log with a base radius of 7 cm is horizontally sawed into [3 segments] of small cylinders, how much cm² has the total surface area increased compared to the original? (Take π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Double traps! Cutting it into 3 sections requires cutting "2 cuts," each cut adding 2 more rounded faces, totaling 4 extra bottom faces: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'Cut into 3 segments = 2 cuts = add 4 cross-sections' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'The radius of the bottom of a cylindrical cake is 10 cm and the height 12 cm. If a cut is made perpendicular to the bottom through the center of the circle, what is the area of the cut surface (rectangle) in cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Question Pitfall! After tanging through the center, the rectangle is 20 cm wide (not a radius of 10 cm!) , height 12 cm, cross-sectional area = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Tangent to the center of the cylinder cross-sectional width = diameter (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'As shown in the figure, the bottom of a covered cylindrical tin can has a diameter of 14 cm and a height ' + h + ' cm, how many cm² of metal sheets are needed to make this tin can? (Take π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Side area = 14 × 22/7 × ' + h + ' = ' + side + ' cm²； Bottom and bottom = 2 × (22/7 × 7²) = 308 cm²; Total surface area = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Total surface area of a cylinder = lateral area + 2 base area' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Make a 【uncovered】 cylindrical pen holder from cardstock, with a bottom diameter of 10 cm and height ' + h + ' cm, at least how many cm² of paper jam is needed? (Take π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '"No cover" counts only 1 bottom surface! Side area = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², plus 1 base 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'An uncovered cylinder only adds 1 base area' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'How many times does the square coincide with the original figure during the rotation of a square around its center (360°), i.e., how many folds of rotation symmetry?',
        '40% off', ['20% off', '10% of the original price', '20% off'],
        'Every 90° rotation of the square coincides with the original figure: 360° ÷ 90° = 4 folds of rotation symmetry.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'How many axes of symmetry does a rectangle with unequal length and width have? How many folds of a rotationally symmetric figure are there?',
        '2 axes of symmetry, 2-fold rotational symmetry',
        ['Four axes of symmetry, 4-fold rotational symmetry', '2 axes of symmetry, 4-fold rotational symmetry', '4 axes of symmetry, 2-fold rotational symmetry'],
        'The diagonal of a rectangle (not a square) is not an axis of symmetry! There are only two axes of symmetry, which coincide 180° with each rotation, which is bi-fold rotational symmetry.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Equilateral triangle', 3], ['Regular pentagon', 5], ['Regular hexagon', 6], ['Regular octagon', 8]]);
      return H.mkQ(1, p[0] + ' How many folds is a rotationally symmetrical figure? How many axes of symmetry does it have?',
        p[1] + ' folding and rotating symmetrically, ' + p[1] + ' axis of symmetry',
        [p[1] + ' folding and rotating symmetrically, ' + (p[1] * 2) + ' axis of symmetry', '2 folds rotated symmetrically, ' + p[1] + ' axis of symmetry', '10% off, ' + p[1] + ' axis of symmetry'],
        'A regular n-gon must have n axes of symmetry, and it is n-fold rotationally symmetric (minimum rotation angle = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'One ' + n + ' When folding a symmetrical figure, how far must you rotate clockwise around the center of rotation to coincide with the original figure for the first time?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Minimum angle of conjunction = 360° ÷ fold = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'A pinwheel pattern rotates clockwise around the center ' + ang + ' ° will completely overlap with the original shape. What number of folds is it a rotationally symmetrical figure?',
        fold + ' Fold', [(180 / ang) + ' Fold', (fold * 2) + ' Fold', ang + ' Fold'],
        'Fold = 360° ÷ ' + ang + '° = ' + fold + ' Fold.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'For a rhombus whose four angles are not right angles, what is its symmetry property?',
        '2 axes of symmetry, 2-fold rotational symmetry',
        ['Four axes of symmetry, 4-fold rotational symmetry', '0 axes of symmetry, 2-fold rotational symmetry', '2 axes of symmetry, no rotational symmetry'],
        'The two diagonals of a rhombus, which correspond to its two axes of symmetry, coincide after a 180° rotation, thus forming a bifold rotational symmetry.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Which of the following uppercase English letters 【simultaneous】 is an axisymmetric figure and a rotationally symmetric figure?',
        good, ['A', 'M', 'S'],
        'A and M are only axial symmetrical; S is only 2-fold rotational symmetry; ' + good + ' It features both axial symmetry and bifold (O is infinite folds) rotational symmetry.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Which of the following uppercase English letters has rotational symmetry but no axis of symmetry?',
        good, ['H', 'T', 'B'],
        good + ' After rotating 180°, the characters align with the original characters (2-fold rotation symmetry), but no matter how you fold them, the two sides will never fully align (0 symmetry axes)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Regarding the symmetry property of an "isosceles trapezium," which of the following is correct?',
        'There is one axis of symmetry, not a rotationally symmetrical figure',
        ['There are 2 axes of symmetry, with 2 folds of rotational symmetry', 'No axis of symmetry, 2-fold rotational symmetry', 'There is one axis of symmetry, with two folds of rotational symmetry'],
        'The isosceles trapezium is folded and overlapping along the midpoint of the bottom (1 axis of symmetry), but when rotated 180°, it flips vertically and is not rotationally symmetrical.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'How many axes of symmetry does a circle have?',
        'Countless of them', ['4 points', '2 items', '360 lines'],
        'Any line passing through the center of a circle is an axis of symmetry, and there are countless lines.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Isosceles triangle (non-equilateral)', 'Semicircle', 'Isosceles trapezium', 'A true pentagram is cut off by one corner']);
      return H.mkQ(1, 'Which of the following planar figures is not, a rotationally symmetric figure?',
        bad, ['Parallelogram', 'Regular hexagon', 'Rectangle'],
        bad + ' It must rotate 360° fully to coincide with the original image for the first time (only once), and by definition, it is not considered a rotationally symmetric figure.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'The Bauhinia pattern on the Hong Kong Special Administrative Region emblem consists of five petals of exactly the same shape and size, arranged clockwise. How many folds is it a rotating symmetrical pattern? Is there an axis of symmetry?',
        '5-fold rotational symmetry, 0 symmetry axes',
        ['5-fold rotational symmetry, 5 axes of symmetry', '1 fold, 5 axes of symmetry', '10-fold rotational symmetry, 5 symmetry axes'],
        '5 petals bent in the same direction coincide once every 72° turn (5 folds), but since the petals are bent in the same direction, the folds cannot overlap (0 axes of symmetry)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'A regular parallelogram with four unequal sides and non-right angles, what are the number of axes of symmetry and the number of verticals of rotation, respectively?',
        '0 axes of symmetry, 2-fold rotational symmetry',
        ['2 axes of symmetry, 2-fold rotational symmetry', '2 axes of symmetry, no rotational symmetry', '0 axes of symmetry, no rotational symmetry'],
        'The highest geometric trap for losing points in Hong Kong! A regular parallelogram has no symmetry axis at all (folds cannot overlap), but after rotating 180°, they overlap (2-fold rotational symmetry)!',
        { mode: 'mc', trap: 'Parallelogram: 0-axis symmetry, 2-fold rotational symmetry' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' She said, "Any shape rotated 360° returns to its original position, so all shapes are rotationally symmetrical figures." Is she correct?',
        'Incorrect, rotationally symmetrical figures must overlap [at least 2 times] within one rotation.',
        ['Correct, each figure is at least 1-fold rotational symmetry', 'Incorrect; rotational symmetry requires an axis of symmetry', 'Correct, as long as the area remains unchanged, it is rotationally symmetrical'],
        'Mathematical definition: A figure that coincides with the original figure by 2 or more times within one rotation (360°) around a fixed point is called a rotationally symmetrical figure.',
        { mode: 'mc', trap: 'Definition of rotational symmetry: > = 2 overlaps within one week' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'A rectangle 10 cm long and 6 cm wide folds along one of the diagonals. Can the left and right parts completely coincide? Is this diagonal the axis of symmetry?',
        'The diagonal [not] the axis of symmetry of a rectangle cannot coincide perfectly',
        ['It can coincide completely because the triangles are congruent', 'It can coincide completely, and the rectangle has 4 axes of symmetry', 'They cannot overlap because the rectangle has no axis of symmetry'],
        'Although the diagonal divides a rectangle into two congruent triangles, when folded, the vertices stagger and do not overlap! Only the diagonals of a square are axes of symmetry.',
        { mode: 'mc', trap: 'Rectangular diagonal asymmetrical axis' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Which of the following statements about the classification and symmetry of quadrilaterals in Hong Kong primary schools is [correct]?',
        'All squares are special rectangles and diamonds, also quadruple rotational symmetrical figures',
        ['All parallelograms have no axis of symmetry', 'All isosceles triangles have only one axis of symmetry', 'A rectangle is not a parallelogram'],
        'According to the Hong Kong definition of set inclusion: a square is a parallelogram (with 4 axes of symmetry), and an equilateral triangle is an isosceles triangle (with 3 axes of symmetry), so only the first option is completely correct!',
        { mode: 'mc', trap: 'Hong Kong geometric sets include inclusive definitions' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Which set of digital number cards in the electronic watch still reads exactly the same as before when flipped 180° (with 2-fold rotation symmetry)?',
        code, ['828', '151', '639'],
        '0, 1, 8 rotate to 180° unchanged, 6 and 9 rotate 180° mutually, so ' + code + ' It is still pronounced after 180° reversal ' + code + '!',
        { mode: 'mc', trap: '180° rotation symmetrical number analysis' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'A 4-cell square with a white background (originally 4-fold rotational symmetry), paint the two diagonal small squares black and leave the remaining 2 squares blank. How many folds of the painted pattern does the pattern become rotationally symmetrical?',
        '20% off', ['40% off', 'There is no rotational symmetry', '70% off'],
        'After blacking out the two diagonal squares, turning 90° causes the black and white to switch and not overlap; you need to turn 180° to coincide, so the discount is reduced from 40% to 20%!',
        { mode: 'mc', trap: 'Coloring changes the rotational symmetry fold' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'The inner ring of a badge is a square (4-fold rotational symmetry), and the outer ring concentrically draws a regular hexagon (6-fold rotational symmetry). How many folds of rotationally symmetrical shape does the entire badge converge?',
        '20% off', ['40% off', '40% off', '12% off'],
        'The entire pattern must coincide with both the inner and outer layers, with folds 4 and 6 and the greatest common divisor H.C.F.(4, 6) = 2 folds (overlapping at 180° each turn)!',
        { mode: 'mc', trap: 'Double-layer concentric pattern fold = H.C.F.' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'In a 3×3 grid, the top-left corner (row 1, column, 1) and the top (row 1, column 2) are blacked out, totaling 2 squares. At least how many more squares must be blacked out to make the entire grid a "2-fold rotational symmetry" pattern?',
        '2 slots (bottom right and directly below)', ['1 frame (center case)', '3 panels', '4 panels'],
        '2-fold rotational symmetry means each black grid corresponding to the 180° center point (2,2) must also be blacked out: (1,1)→ (3,3), (1,2)→ (3,2), with at least 2 more squares added!',
        { mode: 'mc', trap: 'The nine-grid center is symmetrically paired' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' The scores for the four math quizzes were as follows ' + a + ' Divide, ' + b + ' Divide, ' + c + ' Divide and unify ' + d + ' What is his average score?',
        avg + ' Points', [(avg + 2) + ' Points', (avg - 2) + ' Points', (a + b + c + d) + ' Points'],
        'Mean = Sum ÷ Number of terms = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' Points.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'A certain bookstore sells children\'s magazines from Monday to Friday ' + arr.join(', ') + ' How many copies were sold each day on average during these five days?',
        H.fmt(ans) + ' Original', [base + ' Original', H.fmt(ans + 1) + ' Original', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' Original'],
        'Sum ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' Original.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' The average weight of the students is ' + avg + ' kilograms (or average scores). ' + avg + ' Points), this ' + n + ' What is the total number of classmates?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Sum = mean × number of terms = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' The average scores for Chinese, English, Mathematics, and General Studies are as follows ' + avg + ' Fen, known Chinese ' + s1 + ' Minutes, English ' + s2 + ' Common sense ' + s3 + ' Points, how many points do you get in Mathematics?',
        s4 + ' Points', [(s4 - 4) + ' Points', (s4 + 4) + ' Points', avg + ' Points'],
        'Total score for all four subjects = ' + avg + ' × 4 = ' + (avg * 4) + ' Points; Mathematics = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' Points.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' The average score for the first three dictation sessions was ' + curAvg + ' He hopes the total average score of the four dictations will be raised to ' + targetAvg + ' How many points must be earned for the fourth dictation?',
        need + ' Points', [(targetAvg + 3) + ' Points', (need - 3) + ' Points', (targetAvg * 2 - curAvg) + ' Points'],
        '4 goals total = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + ' ； Fourth time required ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' Points.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Group A\'s three students donated an average of 80 NTD, and Group B\'s two students donated an average of 90 NTD. How much did each of these 5 students donate on average?',
        ans + ' Yuan', ['85 yuan', '82 yuan', '86 yuan'],
        'Total donations = 3 × 80 + 2 × 90 = 420 NTD; Overall average = 420 ÷ 5 = 84 NTD (never mix (80+90)÷2 = 85 NTD!) )。', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'The five students are between 138 cm and 156 cm tall. Their average height is likely to be which of the following values?',
        '147 cm', ['135 cm', '158 cm', 'Under 138 cm'],
        'The average must be between the minimum and maximum values of the data set (between 138 cm and 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' I spent a total of transportation expenses within one week ' + tot + ' On average, how much does the daily transportation cost amount?',
        avg + ' Yuan', [H.fmt(H.rd(tot / 5, 1)) + ' Yuan', (avg + 5) + ' Yuan', (avg - 5) + ' Yuan'],
        'Hidden quantity "One week = 7 days": ' + tot + ' ÷ 7 = ' + avg + ' Yuan (do not mistakenly subtract 5 days).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'The average of 4 numbers is ' + avg + ', and then add another number ' + add + ' Afterwards, what is the new average of these 5 numbers?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'New sum = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + ' ； New average = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'The average score given by the five judges for the performance is 82 points. If the highest score of 98 is removed, what is the average score of the remaining 4 judges?',
        newAvg + ' Points', ['80 points', '79 points', '86 points'],
        'Total score for 5 digits 410 − 98 = 312 points; Average for the remaining 4 digits = 312 ÷ 4 = 78 points.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'A basketball has it ' + b + ' The apple, the second basket has it ' + a + ' apples. How many apples are moved from basket A to basket B so that the number of apples in the two baskets is exactly equal (equals the average)?',
        '4', ['8', '2', '6'],
        'Difference of 8 baskets, move half of the difference (8 ÷ 2 = 4) over to both baskets ' + (a + 4) + ' Someone!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'The capacities of three bottles of juice are 1.4 litres, 1.8 litres, and 2.2 litres respectively. On average, how many litres are in each bottle?',
        '1.8 litres', ['1.6 litres', '2.0 litres', '5.4 litres'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 litres.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' The record for jump rope from Monday to Thursday is: ' + n1 + ' times, 0 times (rest), ' + n2 + ' Next, ' + n3 + ' Times. On average, how many times did you jump rope per day during these four days?',
        ans + ' Next', [wrong + ' Next', (ans + 4) + ' Next', sum + ' Next'],
        'Hong Kong presents the number one trap for the scoring test! "0" is valid data; the denominator must be divided by 4 (four days) instead of 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' Next.',
        { mode: 'mc', trap: 'The mean containing "0" must be included in the denominator' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'A group of 4 students took the test, with 1 on sick leave [not attending], and the remaining 3 scored 80, 86, and 92. What was the average score of the students who took the test?',
        '86 points', ['64.5 points', '84 points', '88 points'],
        'Sick leave not participating is not counted in the denominator! Only divide by the 3 people who participated: (80 + 86 + 92) ÷ 3 = 86 points (distinguishing between "0 points" and "absence without data").',
        { mode: 'mc', trap: 'Distinguishing between "absence with no data" and "zero points"' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'In sixth grade, there are 20 boys (average math score 75) and 30 girls (average math score 85). What is the average math score for all students in the grade?',
        ans + ' Points', ['80 points', '82 points', '79 points'],
        'Numbers of people are unequal and cannot be counted (75 + 85)÷2 = 80! Total score = 20×75 + 30×85 = 4050 points, grade average = 4050 ÷ 50 = 81 points.',
        { mode: 'word', trap: 'The weighted average cannot be taken directly as the midpoint between the two averages' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' Partnered with 3 friends ' + sum + ' On average, how much does each person have to pay for a birthday gift?',
        avg + ' Yuan', [H.fmt(H.rd(sum / 3, 1)) + ' Yuan', (avg - 4) + ' Yuan', (avg + 6) + ' Yuan'],
        'Hidden Number of Numbers Trap: ' + nm + ' With 3 friends, there are 4 people in total! Average per person = ' + sum + ' ÷ 4 = ' + avg + ' Yuan (do not mistakenly subtract 3).',
        { mode: 'fill', trap: 'Hidden number of people: Main character and N friends = N+1 people' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'The teacher calculated the average score of the five students as 78 points, but upon rechecking, it was found that one person\'s 89 points were mistakenly recorded as 74 points. What is the correct average score for these 5 students after correction?',
        '81 points', ['75 points', '93 points', '80 points'],
        'Undercounted 89 − 74 = 15 points, split equally among 5 people, each adding 15 ÷ 5 = 3 points; Correct average = 78 + 3 = 81 points!',
        { mode: 'word', trap: 'Copying wrong data to correct averages' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'The average of four numbers is 24. Given that two of them are 18 and 22, and the remaining two are equal, what are the two equal numbers?',
        '28', ['56', '24', '26'],
        'The sum of four numbers = 24 × 4 = 96; the sum of the remaining two numbers = 96 − 18 − 22 = 56; each number = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Reverse find two equal unknowns' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'There are 5 judges in the recitation competition, scoring 94, 88, 86, 84, and 72 points respectively. According to the competition rules, one highest score and one lowest score must be removed before calculating the final average. What is the final score of the contestants?',
        trimAvg + ' Points', ['84.8 points', '85 points', '87 points'],
        'Remove the highest 94 and lowest 72, leaving 3 points: (88 + 86 + 84) ÷ 3 = 86 points (note the denominator changes to 3).',
        { mode: 'word', trap: 'After removing the extrema from the beginning, subtract 2 from the denominator' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'The average of 5 numbers is ' + mid + ', where the average of the first three numbers is ' + (mid - 4) + ', the average of the last three numbers is ' + (mid + 4) + ' 。 What is the middle (3rd) number?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Advanced thinking questions from prestigious schools: sum of the top 3 numbers (' + sumF3 + ') + sum of the last three numbers (' + sumL3 + ') I just calculated the middle number one more time! Middle number = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Backward Projection of Overlapping Terms (Previous 3 Total + Last 3 Total − Total 5 Numbers)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['January', 'February', 'March', 'April', 'May'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'According to the line chart below, which month had the highest sales? How many units were sold in total?',
        'April, 50 cases', ['May, 40 cases', 'February: 35 cases', 'April, 45 cases'],
        'The line chart peaks in April, corresponding to a vertical axis value of 50 items.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'The line chart below records the temperature on a certain Friday. Which day was the lowest?',
        'Wednesday (18°C)', ['Tuesday (22°C)', 'Thursday (24°C)', 'Friday (28°C)'],
        'The lowest node is on Wednesday, with temperatures of 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperature (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['March', 'April', 'May', 'June', 'July'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'According to the line chart below, how many more books were borrowed in June than in March?',
        (v2 - v1) + ' Original', [v2 + ' Original', (v2 + v1) + ' Original', (v2 - v1 - 5) + ' Original'],
        'June ' + v2 + ' This is March ' + v1 + ' Ben = More ' + (v2 - v1) + ' Original.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Number of books borrowed (books)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9 o\'clock', '10 o\'clock', '11 o\'clock', '12:00', '1 p.m'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'According to the mall foot traffic line chart below, which period of foot traffic rose the fastest (the segment is steepest)?',
        '10:00 to 11:00', ['9:00 to 10:00', '11:00 AM to 12:00 PM', '12:00 to 13:00'],
        'From 10 to 11 a.m., the line steeply rose from 15 to 45 (up 30 points), with the steepest slope of the segment!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Number of people (100 people)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['July', 'August', 'September', 'October', 'November'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'According to the ice cream sales line chart below, which two adjacent months saw the largest sales decline?',
        'August to September', ['July to August', 'September to October', 'October to November'],
        'From August to September, the decline was the largest when it plunged from 50 to 20 (down 30).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sales (boxes)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'According to the plant height line chart below, during which period does the plant\'s height remain unchanged?',
        'Weeks 2 to 3', ['Weeks 1 to 2', 'Weeks 3 to 4', 'Weeks 4 to 5'],
        'Horizontal segments in the line chart indicate no change in values (both weeks 2 and 3 are 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Height (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['January', 'February', 'March', 'April', 'May'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'According to the line chart below, how many umbrellas were sold in total from January to May?',
        '100 of them', ['90 of them', '110 of them', '20 of them'],
        'Total = 10 + 20 + 15 + 25 + 30 = 100 pieces.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sales volume (units)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['January', 'February', 'March', 'April', 'May'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'According to the line chart below, what is the average monthly sales volume over these 5 months?',
        '20 pieces', ['100 pieces', '22 items', '18 items'],
        'Total 12 + 18 + 20 + 24 + 26 = 100 pieces; Average = 100 ÷ 5 = 20 pieces.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Looking at the eBook Borrowing Line Chart below, what is the overall trend from 2021 to 2025?',
        'Steadily rising', ['Continued decline', 'It rose first and then fell', 'Remain unchanged'],
        'The numbers have increased year by year (15→25→35→42→55), showing a clear and continuous upward trend.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Borrowing (thousand copies)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8 o\'clock', '10 o\'clock', '12:00', '2 p.m'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Based on the temperature line chart below, what is the estimated temperature at 9 a.m. (exactly between 8 and 10 a.m.)?',
        '25°C', ['20°C', '30°C', '22°C'],
        'At 8 o\'clock it is 20°C, at 10 o\'clock it is 30°C, and the middle of the segment (at 9 o\'clock) is estimated to be about (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperature (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['One', 'Two', 'Three', 'Four', 'Five'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'According to the line chart below, how much difference is there between the highest and lowest records over these five days?',
        '36', ['54', '18', '24'],
        'Highest 54 − Lowest 18 = Difference 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Number of people', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Which type of statistics is best suited for line charts to display?',
        'The trend of data changing over time',
        ['Each part accounts for a percentage of the whole', 'Comparing the types of fruits different classes prefer', 'Comparison of male and female students across the entire school'],
        'The core advantage of line charts is the clear display of the rate of rise, fall, and change (slope) over continuous time.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['January', 'February', 'March', 'April'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'According to the line chart below, sales in February increased by what percentage compared to January?',
        '25%', ['10%', '20%', '125%'],
        'Percentage increase = (50 − 40) ÷ 40 × 100% = 25% (do not mistakenly answer 10 items too much, which equals 10%, and do not use 50 as the denominator!) )。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 60, 15), trap: 'Line chart + calculate the percentage increase (using the old value as the denominator)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['March', 'April', 'May', 'June'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Looking at the exhibition attendance line chart below (note that the vertical axis units are "thousands"), what was the number of visitors in May?',
        '25,000 people', ['25 people', '2,500 people', '250 people'],
        'The vertical axis heading indicates "(thousand people)"; reading 25 means 25 × 1000 = 25,000 people! Missing the unit brackets will cost you points.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Number of people (thousands)', 30, 10), trap: 'Longitudinal Axis Unit Multiplier "(Thousands)" trap' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['March', 'April', 'May', 'June'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'According to the line chart below, how much net increase in sales in June compared to March?',
        '15 items', ['30 pieces', '35 items', '50 pieces'],
        'The examiner only compared June (35) and March (20): 35 − 20 = 15 items (the highest point 50 in the middle of May is the interference term).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 60, 15), trap: 'Ignoring the intermediate extremes, only comparing the first and last two months' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10 o\'clock', '11 o\'clock', '12:00', '1 p.m'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'According to the line chart below, the water temperature rises steadily from 30°C at 11 AM to 50°C at 12:00. When does it reach 40°C roughly?',
        '11:30 AM', ['11:15', '11:45', '12:30'],
        '40°C is exactly between 30°C and 50°C, so the time between 11 and 12 o\'clock = 11 hours 30 minutes.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Water temperature (°C)', 60, 15), trap: 'Reverse the horizontal axis time from the midpoint of the vertical axis' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Using a line chart to draw the sales volumes of four fruits—apple, orange, banana, and watermelon—the teacher said this drawing was inappropriate. Why?',
        'Different fruits belong to independent categories rather than continuous time changes; bar charts should be used instead',
        ['Fruit sales cannot be expressed numerically', 'Line charts can only draw 3 items', 'Sales figures must be displayed using pie charts instead'],
        'Line charts are only suitable for sequential data (such as year, month, time); bar charts should be used for independent category comparisons.',
        { mode: 'mc', trap: 'Categorical data should not be misused with line charts' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['January', 'February', 'March', 'April', 'May'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'According to the line chart below, what percentage of February\'s sales accounted for the total sales over these five months?',
        '25%', ['20%', '30%', '15%'],
        'Total sales for five months = 15 + 25 + 20 + 10 + 30 = 100 units; 25÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 40, 10), trap: 'Use line charts to find the percentage of total volume across question types' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['January', 'February', 'March', 'April'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'The line chart below shows the sales volume of eco-bags for a certain store in the first four months. If the monthly growth pattern continues to rise, what would the sales volume be in June?',
        '56', ['48', '50', '64'],
        'Steadily increasing by 8 per month! Be careful of jumping questions in June (not the 48 in May): 48 in May → 48 + 8 = 56 in June!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Sales (units)', 48, 12), trap: 'Month-skipping forecast (asking about June not May)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['January', 'February', 'March', 'April'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'The line chart below records the savings amount from January to April (unit: NT$). If the average savings over five months from January to May is 38 NTD, how much should you save in May?',
        '40 yuan', ['38 yuan', '45 yuan', '35 yuan'],
        'Total savings over 5 months = 38 × 5 = 190 yuan; Total 30 + 40 + 35 + 45 = 150 yuan for the first 4 months; May = 190 − 150 = 40 yuan.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Savings (NTD)', 50, 10), trap: 'Line charts and averages are inversely calculated across topics' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'The circular chart below shows the distribution of the sports most loved by Primary 6 students. What percentage of students in the grade love "badminton"?',
        x + '%', ['20%', '30%', '75%'],
        'The pie chart is 100% overall: shuttlecock = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Football', val: a, txt: a + '%' }, { name: 'Basketball', val: b, txt: b + '%' }, { name: 'Swimming', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'The pie chart below is shown ' + tot + ' How many students commute to school, and how many take the \'bus\' to school?',
        ans + ' People', [(tot * p1 / 100) + ' People', p2 + ' People', (ans + 20) + ' People'],
        'Buses account for 25%: ' + tot + ' × 25% = ' + ans + ' People.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'On foot', val: p1, txt: '40%' }, { name: 'Bus', val: p2, txt: '25%' }, { name: 'MTR', val: p3, txt: '20%' }, { name: 'School bus', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'In a pie chart, one occupies the whole ' + pct + '% of the sector, what is its central angle?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Central angle = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'In a pie chart, the central angle of a sector\'s circle is ' + pair[0] + ' °, what percentage of this project does it account for?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'The pie diagram below shows the distribution of library collections using the central angle. Find the degree angle occupied by the "comic" in the fan.',
        x + '°', ['60°', '120°', '100°'],
        'The sum of central angles is 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Story', val: a, txt: '120°' }, { name: 'Popular science', val: b, txt: '90°' }, { name: 'History', val: c, txt: '60°' }, { name: 'Comics', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'On display ' + tot + ' In the circular diagram of the extracurricular activities for students, the central angle of the fan in the "art class" is exactly a right angle (90°). How many people participated in the art class?',
        ans + ' People', [(tot / 2) + ' People', '90 people', (ans + 10) + ' People'],
        '90° ÷ 360° = 1/4 (25%), hence the ' + tot + ' × 1/4 = ' + ans + ' People.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'The pie chart below records this ' + tot + ' Among the drinks purchased by the famous customers, how many more people chose "milk tea" than "coffee"?',
        diff + ' People', ['25 people', (tot * 0.45) + ' People', (tot * 0.65) + ' People'],
        'The difference between the two is 45% − 20% = 25%, and the difference in number = ' + tot + ' × 25% = ' + diff + ' People.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Milk tea', val: 45, txt: '45%' }, { name: 'Lemon tea', val: 25, txt: '25%' }, { name: 'Coffee', val: 20, txt: '20%' }, { name: 'Others', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'A pie chart is divided into three parts: A occupies 1/2, B occupies 1/3, and C occupies the remaining part. How much of the total pie chart does C occupy? (Approximate to the simplest)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'In total ' + tot + ' In the circular chart of the questionnaire, \'very satisfied\' occupies the central corner ' + deg + ' °, how many were selected as "very satisfied"?',
        ans + ' Share', [deg + ' Share', (tot - ans) + ' Share', (ans * 2) + ' Share'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' Share.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Draw a circle diagram to represent 60 pots of flowers: 15 roses, 25 tulips, and 20 chrysanthemums. What degree should the fan-shaped central angle of a tulip be drawn?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'In the circle diagram, storybooks account for 35% and comic books for 25%. What percentage of the total collection do these two types of books make up together? (Approximate to the simplest)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'What does the main function of a pie chart show?',
        'Percentage or score of each part of the total',
        ['Daily temperature trends', 'Accurately list each person\'s height values', 'Compare the total number of students from two different schools'],
        'The pie chart represents the entire circle (100%), making it easy to see the share proportion of each item at a glance.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'According to the circular chart below, it is known that some students take the MTR to school ' + part + ' Ask how many students there are in the entire grade?',
        tot + ' People', [(part * 3) + ' People', H.fmt(part * 0.25) + ' People', (tot + part) + ' People'],
        'Reverse calculation of total number of people: MTR accounts for 25%. ' + part + ' people, total number = ' + part + ' ÷ 25% = ' + tot + ' People!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'On foot', val: 40, txt: '40%' }, { name: 'MTR', val: 25, txt: '25%' }, { name: 'Bus', val: 20, txt: '20%' }, { name: 'School bus', val: 15, txt: '15%' }]), trap: 'Count the total backward from a single sector' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'In the circle chart below, more students chose "storybooks" (45%) than "popular science books" (25%) ' + diff + ' How many students were interviewed?',
        tot + ' People', [(diff * 4) + ' People', (diff * 2) + ' People', (tot / 2) + ' People'],
        'Percentage difference = 45% − 25% = 20%, corresponding ' + diff + ' people; Total number of people = ' + diff + ' ÷ 20% = ' + tot + ' People!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Storybook', val: 45, txt: '45%' }, { name: 'Popular science books', val: 25, txt: '25%' }, { name: 'Comics', val: 20, txt: '20%' }, { name: 'Others', val: 10, txt: '10%' }]), trap: 'Given the difference in number of people in two sectors, we reverse the total number' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'School A\'s pie chart shows girls making up 60%, and School B\'s circle chart shows girls making up 50%. ' + H.pick(H.NAMES) + ' Is her statement that "School A must have more girls than School B"?',
        'Incorrect, because the total number of students from schools A and B is unknown',
        ['Correct, because 60% is greater than 50%', 'Correct, because the area of the pie chart is the same', 'Incorrect, there must be more girls at School B'],
        'The trump card concept trap! If School A has a total of 100 students (60 girls), School B has 500 students (250 girls), but School B actually has even more girls! I don\'t know the total number and can\'t compare the actual numbers.',
        { mode: 'mc', trap: 'The missing total cannot be compared to real numbers by pie chart percentages' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'A pie diagram is bisected by a diameter into upper and lower semicircles; the upper half is entirely "food" (50%), while the lower half is divided into "transportation" (' + p + '%)" and "Savings." What percentage of "savings" is in total?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'The diameter bisects the circle, meaning the lower half of the circle accounts for 50%, so the savings = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Diameter bisect hides 50% of conditions' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'A pie chart has four parts: A occupies 1/4, B 35%, C has a central angle of 72°, and D occupies the remaining part. What percentage of the whole is D accounted for?',
        '20%', ['25%', '18%', '30%'],
        'All are standardized as percentages: A 1/4 = 25%, C 72°÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Unified conversion of fractions, percentages, and mixed standard of the center angle' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'In the pie chart, "swimming" accounts for 20%, and "balls" for 35%. It is known that some choose "swimming." ' + cntA + ' How many people chose \'ball games\'?',
        cntB + ' People', [(cntA * 5) + ' People', (cntA + 15) + ' People', (cntB + 10) + ' People'],
        'First, find the total ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' People; Ask again for ball types ' + (cntA * 5) + ' × 35% = ' + cntB + ' People.',
        { mode: 'word', trap: 'Calculate the number of people in sector B from sector A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Dad\'s salary ' + salary + ' dollars, in the spending pie chart: rent accounts for 40%, meals 30%, miscellaneous expenses 15%, and the rest is fully saved. How much does Dad save each month? What is the central angle of the savings sector?',
        saveAmt + ' yuan, 54°', [(saveAmt * 2) + ' yuan, 108°', saveAmt + ' yuan, 15°', (salary * 0.25) + ' yuan, 90°'],
        'Savings account for 100% − 40% − 30% − 15% = 15%; Savings amount = ' + salary + ' × 15% = ' + saveAmt + ' Yuan; Angle of center = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Ask about both the amount and the center corner' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'School A has a total of 400 students, with a pie chart showing 35% wearing glasses; School B has 500 students, with 30% wearing glasses. Which school has more students wearing glasses? How many more students?',
        'School B has more students, 10 more', ['There are more A schools, with 5 more people', 'The A-level school has more students, 20 more', 'Both schools have the same amount'],
        'School A: 400 × 35% = 140 students; School B: 500 × 30% = 150 students; Although School B has a lower percentage, the total number is high, but in reality, there are 10 more students!',
        { mode: 'word', trap: 'Double pie charts compare actual numbers across totals' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Looking at the sales bar chart below, brand A appears much higher than brand B. What is misleading about this chart?',
        'The vertical axis does not start at 0 (starting from 90), exaggerating the gap between the two',
        ['No numeric labels were written', 'The sticks are too brightly colored', 'Too few horizontal axis items'],
        'The vertical axis starts at 90, making 98 and 92 (actually only 6 apart) visually look four times different!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Grade A plaque', 'License B', 'Grade C'], [98, 92, 95], 90, 100, 'Satisfaction') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Which chart is most suitable for schools to compare the total charity fundraising amounts for five classes from 6A to 6E?',
        'Bar chart', ['Line chart', 'Pie chart', 'Pictograms (cannot display exact amounts)'],
        'Bar charts are best suited for clearly comparing the specific values of different independent categories.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'The Observatory wants to show the trend of Hong Kong\'s annual average temperature from January to December. Which statistical chart is best to use?',
        'Line chart', ['Pie chart', 'Composite bar chart', 'Pictogram'],
        'Shows upward/downward trends over time, preferably with line charts.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Dad wants to instantly see the percentage of rent, meals, transportation, and savings as a percentage of total monthly income, and which chart is best to use?',
        'Pie chart', ['Line chart', 'Pictogram', 'Histogram'],
        'Pie charts are specifically designed to show the proportion distribution of each part covering 100% of the whole.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'The discipline team wants to compare the number of boys and girls participating in extracurricular activities from Primary 1 to Primary 6 on the same statistical chart. What is the best choice?',
        'Composite bar chart', ['Single-form line chart', 'Pie chart', 'Single-form pictogram'],
        'The composite bar chart displays both male and female data side by side for each grade, making cross-group comparisons convenient.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Looking at the bar chart below starting from 100 on the vertical axis, how many units differ in actual sales between Store A and Store B?',
        (v1 - v2) + ' Piece', [v1 + ' Piece', ((v1 - v2) * 3) + ' Piece', '100 pieces'],
        'Don\'t be fooled by the height difference of the rod! Directly read the actual values: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' Piece.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Jia Dian', 'Shop B', 'Shop C'], [v1, v2, v2 + 2], 100, 112, 'Sales (units)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'In a certain advertisement\'s pictogram, the car image representing "company sales" is twice as large as the "competitor," but only says "each car represents 100 vehicles" next to it. What is wrong with this way of drawing?',
        'The size of the patterns is inconsistent, exaggerating the company\'s sales volume in terms of visual area',
        ['Each car represents 100 cars too large', 'It should be arranged horizontally', 'Car patterns are too complicated'],
        'All pictograms must be exactly the same size, otherwise it will mislead readers into thinking that larger patterns represent more numbers.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'The advertisement tilts the circular diagram to create a three-dimensional (3D) effect, placing the fan-shaped shape of their own product at the very front. What kind of visual misleading can this approach cause?',
        'Visually enlarge the front fan shape to make the scale appear larger than it actually is',
        ['Make the total percentage greater than 100%', 'making the central angle immeasurable', 'There is no misleading information'],
        'Stereoscopic perspective makes the foreground fan closer to the reader appear thicker and larger in area, often used in advertising to exaggerate market share.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'A line chart shows equidistant horizontal axes labeling "2015, 2020, 2021, 2022." What is wrong with this labeling method?',
        'Uneven intervals between horizontal axes (5 years apart from the front segment, 1 year after the back) can distort and change the slope',
        ['The year is too short to draw a line chart', 'It should be arranged in reverse order from 2022', 'Completely correct, no problem'],
        'The horizontal axes of a line chart must be arranged on equal time scales; otherwise, the slope cannot accurately reflect the rate of growth.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'A composite rod-shaped drawing has two groups of sticks, blue and red, but the entire image has neither a "legend" nor a vertical axis unit. What problems will readers encounter?',
        'It is impossible to distinguish what items and data the blue and red rods represent',
        ['It is impossible to determine which rod is taller', 'The width of the rod is bound to be wrong', 'Computers are unavailable'],
        'A complete chart must include a title, axis labels (including units), and a legend (composite chart).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'What is the best way to showcase the annual attendance of Hong Kong\'s five main attractions (between 120,000 and 480,000)?',
        'Each bar represents a bar chart of 50,000 or 100,000', ['Each grid represents a pictogram of one person', 'One grid represents a stick chart for 10 people', 'Pie chart without scale markings'],
        'When data is large, an appropriate scale (e.g., one bar represents 50,000 people) should be used for a bar chart.', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'In a bar chart, the vertical axis is labeled "0, 10, 20, 50, 100" at equal distances from bottom to top. Where is this diagram wrong?',
        'The values represented by each vertical axis cell are inconsistent (uneven scales)',
        ['The vertical axis should not start at 0', 'The maximum value should not exceed 50', 'The horizontal axis is not written to 0'],
        'Each cell on the vertical axis of the chart must represent the same value (for example, each cell represents 20); otherwise, the bar length ratio will be completely distorted.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Observe the stick chart starting from 80 on the vertical axis below: The height of tile A (96 points) is 4 times that of tile B (84 points), but in reality, card A is only by what percentage higher than card B? (Rounded to the units place)',
        'About 14% (actually only 12 points higher)', ['300% (4x)', '400%', '12%'],
        'Visual trap! The stick is 16 squares higher vs. 4 squares (seemingly 4 times higher), but the real value is 96 vs 84: higher than (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Grade A plaque', 'License B', 'Grade C'], [96, 84, 88], 80, 100, 'Rating'), trap: 'Vertical axis truncation: visual multiplier vs. true amplification' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'A company\'s profit this year is twice that of last year, and the poster shows a large square money bag with sides twice as long as last year, representing this year\'s profits. How many times does this image exaggerate the growth in terms of area?',
        '4 times', ['2 times', '3 times', '8 times'],
        'If you zoom in on the side length by 2 times, the area of the plane will be enlarged by 2 × 2 = 4 times! Replacing the increase in the number of icons by enlarging the entire icon will greatly overstate the multiple.',
        { mode: 'mc', trap: 'The equal doubling of length and width enlarged the area by 4 times' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'The newspaper publishes sales line charts side by side for stores A and B: each column on the vertical axis of chart A represents 10 units, while in chart B each column represents 100 units. The skew of the diagonal lines on both charts appears to be the same. Which store grew faster?',
        'Store B grows much faster (each slot is 10 times that of Store A).',
        ['Both stores are growing at exactly the same rate', 'Store A is growing faster', 'Cannot be compared to others'],
        'For cross-map comparisons, you must first check the vertical axis scales of both charts! At the same slope, Store B, with 100 pieces per slot, actually increases the actual increase by 10 times compared to Store A with 10 pieces per slot!',
        { mode: 'mc', trap: 'The two figures have different vertical axis scales and cannot directly compare the slope' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'A new soda ad claims, "Up to 80% of citizens love this brand the most!" Upon closer inspection, only 5 people were interviewed (4 of whom were company employees). What serious problems does this survey have?',
        'The sample size is too small and the target audience is biased, making it inappropriate to represent all Hong Kong citizens',
        ['4 ÷ 5 does not equal 80%', 'Results should not be expressed as percentages', 'Interviewing 6 people should be enough'],
        'Although 4/5 = 80% is arithmetic-correct, the sample size is too small (only 5 people) and the interviews with our own staff lack representativeness, making it a typical misleading statistic!',
        { mode: 'mc', trap: 'Sample size and biased sampling are misleading' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'A "multiple-choice" interest survey results: reading 60%, exercise 55%, music 45% (total 160%). Why can\'t this data be plotted into a pie chart?',
        'Because multiple-selection requires the sum of all parts to exceed 100%, the sum of all pie charts must be exactly 100%',
        ['Because there are no more than 4 items', 'Because the percentage cannot exceed 50%', 'Because it should be divided by 2 first'],
        'Pie charts only work for mutually exclusive single-choice data with a total sum of 100%; Multiple-select data should be replaced with bar charts!',
        { mode: 'mc', trap: 'If the total multiple-choice question exceeds 100%, you cannot draw a pie chart' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'If you want to change a bar chart starting from 50 on the vertical axis and easily misleading to an objective and non-misleading bar chart, what is the most direct way to correct it?',
        'Change the vertical axis to start from 0 and use uniform scales',
        ['Paint all the sticks the same colour', 'Swap the horizontal and vertical axes', 'Delete the bar with the smallest value'],
        'Bar charts must faithfully reflect numerical scales with bar length; the vertical axis must start from 0 and be evenly graded on each grid.',
        { mode: 'mc', trap: 'Fix the method for truncating vertical axis misleading charts' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'A tutoring center printed a stick-shaped chart below promoting "After using this material, my grades tripled!" Based on the actual data in the chart (originally 82 points, now 88 points), please point out the misleading reasons for the advertisement and calculate how many points actually improved.',
        'Vertical axis exaggerated visual height starting from 80, but actually only increased by 6 points (about 7.3%)',
        ['The vertical axis scale is completely correct and indeed increases by 3 times', 'Actually improved by 24 points', 'The horizontal axis time interval is incorrect, resulting in an actual drop of 6 points'],
        'The stick height changes from 2 bars to 8 bars, which seems like a 4x increase, but it\'s actually a visual trick starting at 80; The actual increase is only 88 − 82 = 6 points (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Before use', 'After use', 'Target'], [82, 88, 90], 80, 92, 'Average score'), trap: 'Debunking the ad hype with real data' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Please match the most suitable statistical charts for the following three surveys in order (points awarded only if all are correct): :(A) The trend of the school\'s annual graduation numbers over the past 10 years; (B) The percentage of sixth grade graduates moving up to secondary school in each district this year; (C) The number of books borrowed by boys and girls in Class 4, Grade 6.',
        '(A) Line chart, (B) Pie chart, (C) Composite bar chart',
        ['(A) Bar chart, (B) Line chart, (C) Pie chart', '(A) Pie chart, (B) Bar chart, (C) Line chart', '(a) Line chart, (B) Composite bar chart, (C) Pie chart'],
        'Time trend → line chart; Percentage of the → pie chart; Cross-group male and female biathlon comparisons → composite bar chart.',
        { mode: 'mc', trap: 'Comprehensive matching of the three major statistical charts (points awarded only if all are correct)' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Multiply both the dividend and divisor by 10 to get 36.3 ÷ 11 = 3.3. | Marking guideline: Full marks for the correct answer.","fill","Shift decimal point in both dividend and divisor to make divisor a whole number",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Dividing by 0.1 is the same as multiplying by 10; 0.07 × 10 × 10 = 7. | Marking guideline: Easily confused with multiplying by 0.1 to get 0.0007 (0 marks).","fill","Dividing by 0.1 equals multiplying by 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80; 80 × 2 = 160. | Marking guideline: Full marks for the correct answer.","fill","Divide by a two-decimal-place divisor (add zero) then multiply",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Cancel out ÷ 0.13 and × 0.13 first: 57 × 5 = 285. | Marking guideline: Computing 57 ÷ 0.13 directly produces a non-terminating decimal; use cancellation for a smart calculation!","fill","Reorder multiplication/division with signs to cancel 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Give your answer correct to 2 decimal places)","39.63",[],"2.37 + 2.73 = 5.1; 5.1 × 7.77 = 39.627 ≈ 39.63. | Marking guideline: Must round to 2 decimal places.","fill","Add inside brackets, multiply, and round to 2 decimal places",null],[1,"Which of the following expressions is the most suitable for estimating the value of '15.97 ÷ 4.28'?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 is close to 16, 4.28 is close to 4, and 16 is divisible by 4, so 16 ÷ 4 is the best estimate. | Marking guideline: Full marks for selecting 16 ÷ 4.","mc","Estimation of decimal division",null],[1,"Which of the following expressions has a value equal to 0.78?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78; dividing by 0.1 or 0.01 enlarges the number to 780 or 7800. | Marking guideline: Full marks for selecting 78 ÷ 100.","mc","Dividing by 100 shifts the decimal point 2 places to the left",null],[1,"A tea shop sells 1.8 kg of tea leaves for $50.4. What is the average price of the tea leaves per kg?","$28",[],"Average price per kg: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (dollars)\nAnswer: The average price of the tea leaves is $28 per kg. | Marking guideline: Complete horizontal working, unit, and concluding statement required.","word","Decimal division to find unit price",null],[1,"A ribbon 4.14 m long is cut into pieces of 0.23 m each. At most ______ pieces can be cut.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 pieces. | Marking guideline: Full marks for the correct answer.","fill","Decimal division rounding down (number of ribbon pieces)",null],[1,"The original price of a bottle of soy milk is $39.8. It is now on sale at $7.5 less per bottle. Mum pays $100 to buy 2 bottles of soy milk on sale. How much change should she get?","$35.4",[],"Change: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (dollars)\nAnswer: She should get $35.4 in change. | Marking guideline: Brackets must be used correctly in the horizontal expression.","word","Discount on 2 bottles and finding change",null],[2,"The student bus fare to the Science Museum is $4.7 per student. The teacher has $147.7. At most ______ students can take the bus, and $______ will be left.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (divide the remainder by 10 to get the actual remainder of $2.0); at most 31 students can take the bus, with $2 left. | Marking guideline: Very common mistake is forgetting to divide the remainder by 10 and writing $20 left (0 marks)!","fill","Decimal division with remainder scaling (at most how many students)",null],[2,"Siu Fong has $155.3 in savings. She wants to buy a set of encyclopaedias costing $500. If she saves $8.5 every day starting tomorrow, at least how many days does she need to save?","41 days",[],"Amount still needed: 500 - 155.3 = 344.7 (dollars)\nDays needed: 344.7 ÷ 8.5 ≈ 40.55 (days)\n40 days is not enough, so she needs to save for at least 41 days.\nAnswer: She needs to save for at least 41 days. | Marking guideline: Must round up to 41 days; answering 40 days loses the answer mark.","word","Decimal division rounding up (at least how many days)",null],[2,"A glass jar full of coloured beads weighs 1.4 kg in total. After taking out half of the beads, the remaining beads and the jar weigh 0.8 kg in total. The beads originally in the jar weighed ______ kg, and the empty glass jar weighs ______ kg.","1.2, 0.2",[],"The half of the beads taken out weighs 1.4 - 0.8 = 0.6 kg; so the original beads weighed 0.6 × 2 = 1.2 kg; the empty glass jar weighs 1.4 - 1.2 = 0.2 kg. | Marking guideline: 1 mark per blank.","fill","Work backwards from half-removed weight to find original net weight and container weight",null],[2,"Convert 27.536 into a mixed number in its simplest form: ______","27 67/125",[],"0.536 = 536/1000; divide both numerator and denominator by 8 (H.C.F.) to get 67/125, so the answer is 27 67/125. | Marking guideline: Deduct marks if not reduced to simplest form.","fill","Decimal to fraction conversion: 3-decimal-place number to simplest mixed number",null],[3,"A courier company's postage rates are as follows: $16 for the first 0.5 kg, and $4.50 for each additional 0.1 kg (any weight less than 0.1 kg is counted as 0.1 kg). Mr. Chan sends a parcel weighing 0.86 kg. He has to pay $______ in postage.","34",[],"Weight exceeding the first 0.5 kg = 0.86 - 0.5 = 0.36 kg; since any part less than 0.1 kg counts as 0.1 kg, 0.36 kg is charged as 0.4 kg (i.e. 4 units of 0.1 kg): 16 + 4.5 × 4 = 16 + 18 = $34! | Marking guideline: Failing to round up and calculating 3.6 units gives $32.2 (0 marks)! High-frequency HK Internal Assessment real-life problem.","fill","Tiered postage fee with rounding up (part of 0.1 kg counted as 0.1 kg)",null],[3,"Shop A sells face masks at $120 per box with a 'Buy 2 Get 1 Free' offer. Shop B sells the same masks at $149 per box with a 'Top up $1 for 1 Extra Box' offer. Uncle needs to buy 6 boxes of masks. He chooses the shop with the lower average price and pays $500. He should get $______ in change.","50",[],"Comparing 6 boxes: Shop A 'Buy 2 Get 1 Free' (3 boxes per set for $240), 6 boxes need 2 sets = 240 × 2 = $480; Shop B 'Top up $1 for 1 extra' (2 boxes for $150), 6 boxes need 3 sets = 150 × 3 = $450 (cheaper!). Paying $500 gives change of 500 - 450 = $50. | Marking guideline: Choosing Shop A and answering $20 change gets 0 marks.","fill","Compare two promotional offers and calculate change (Buy 2 Get 1 Free vs +$1 for 1 extra)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Give your answer in its simplest form)","3/5",[],"Do division first: (9/5) ÷ (3/5) = 3; then subtract: 3 3/5 - 3 = 3/5. | Marking guideline: Divide before subtracting; simplify the answer.","fill","Mixed fraction operations (divide before subtract)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Compute 51 ÷ 3 = 17 first, then 2.3 × 17 = 39.1. | Marking guideline: Full marks for the correct answer.","fill","Smart decimal multiplication/division: divide 51 ÷ 3 = 17 first",null],[1,"For which of the following pairs of numbers is their product equal to their Least Common Multiple (L.C.M.)?","13 and 15",["2 and 4","6 and 9","14 and 21"],"Only coprime numbers (H.C.F. = 1) have a product equal to their L.C.M. 13 and 15 are coprime, while the other three pairs all have a common factor greater than 1. | Marking guideline: Full marks for selecting 13 and 15.","mc","Product of coprime numbers equals their L.C.M.",null],[2,"The recommended height of a child's study desk is half of the student's height. Siu Shing is 135.4 cm tall, and the study desk he currently uses is 69.5 cm tall. His desk is ______ cm taller than the recommended height.","1.8",[],"Recommended height = 135.4 ÷ 2 = 67.7 cm; taller by 69.5 - 67.7 = 1.8 cm. | Marking guideline: Full marks for the correct answer.","fill","Difference between actual desk height and recommended height (half of body height)",null]],"MATH-P6-02-PCT1":[[1,"(a) Convert 2 7/10 into a percentage: ______; (b) Convert 24% into a fraction in its simplest form: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%; (b) 24/100 = 6/25. | Marking guideline: 1 mark per blank; deduct marks if (b) is not simplified.","fill","Conversion between mixed numbers, percentages, and simplest fractions",null],[1,"Which of the following numbers has the SMALLEST value?","0.2%",["0.02","2%","0.2"],"Convert all to decimals: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2; therefore 0.2% is the smallest. | Marking guideline: Full marks for selecting 0.2%.","mc","Comparing 0.2% vs 0.02 vs 2%",null],[1,"Given that A = 7 19/25 and C = 779%, and the value of B is between A and C, which of the following could be the value of B?","7.77",["7.73","7.79","7.8"],"A = 7.76 and C = 7.79; strictly between 7.76 and 7.79, only 7.77 fits. | Marking guideline: Full marks for selecting 7.77.","mc","Finding a decimal between a mixed number and a percentage",null],[1,"1.76 × 50% ÷ 3/5 = ? (Give your answer as a mixed number in its simplest form)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25; (22/25) × (5/3) = 22/15 = 1 7/15. | Marking guideline: Answer must be in its simplest form.","fill","Mixed multiplication and division of decimals, percentages, and fractions",null],[1,"(a) 1 + 30% = ______ %; (b) 150% of 38 is ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%; (b) 38 × 1.5 = 57. | Marking guideline: 1 mark per blank.","fill","Adding 1 + 30% and multiplying by a percentage over 100%",null]],"MATH-P6-03-PCT2":[[1,"There are 12 boys and 13 girls in Class 6A. Girls make up ______ % of the whole class.","52",[],"Total number of students = 12 + 13 = 25; percentage of girls = (13 / 25) × 100% = 52%. | Marking guideline: Full marks for the correct answer.","fill","Find percentage of part to whole (sum total students first)",null],[1,"Ka Lam mixes 160 mL of coconut milk and 90 mL of soy milk to make a cup of coconut soy milk. What percentage of the whole drink is coconut milk?","64%",["36%","56.25%","70%"],"Total volume of the drink = 160 + 90 = 250 mL; coconut milk makes up (160 / 250) × 100% = 64%. | Marking guideline: Full marks for selecting 64%.","mc","Mixed drink: find total volume first before calculating percentage",null],[1,"A refill pack of laundry detergent originally has a capacity of 2 L. A promotional pack gives 200 mL extra for free. The free extra detergent is ______ % of the original capacity.","10",[],"2 L = 2000 mL; extra percentage = (200 / 2000) × 100% = 10%. | Marking guideline: Failing to convert L to mL and computing 200 ÷ 2 gets 0 marks.","fill","Convert units first, then find extra amount as percentage of original",null],[1,"A carton of orange juice originally contains 1.6 L. After launching a bonus pack with 25% more juice, each carton now contains ______ L of orange juice.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Marking guideline: Full marks for the correct answer.","fill","Percentage increase by 25% to find new capacity",null],[1,"A ribbon is 500 cm long. 40% of its total length is used to make flower balls and 35% of its total length is used to wrap gifts. How many cm of ribbon are left?","125 cm",[],"Remaining ribbon: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nAnswer: 125 cm of ribbon are left. | Marking guideline: Complete horizontal working, unit, and concluding statement required.","word","Subtract two percentages of the whole to find the remaining actual quantity",null],[1,"Miss Lam's monthly salary is $25 000. She spends $12 000 every month and saves all the rest. What percentage of her monthly salary does she save each month?","52%",[],"Percentage saved: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nAnswer: She saves 52% of her monthly salary each month. | Marking guideline: Calculating the percentage spent (48%) instead gets 0 marks.","word","Find remaining savings first, then calculate percentage of monthly salary",null],[2,"The teacher bought five dozen egg tarts, and the students ate 28 of them. What percentage of all the egg tarts were eaten?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Five dozen = 12 × 5 = 60 egg tarts; percentage eaten = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Marking guideline: Full marks for selecting 46 2/3 %; keep mixed number percentage in simplest form.","mc","Hidden quantity 'five dozen' + mixed-number percentage (46 2/3 %)",null],[2,"There are 25 red blocks in a box, and there are 5 fewer blue blocks than red blocks. The number of red blocks is ______ % of the number of BLUE blocks.","125",[],"Blue blocks = 25 - 5 = 20; using blue blocks (20) as the base (denominator): (25 / 20) × 100% = 125%. | Marking guideline: Using red blocks (25) as the denominator and answering 80% gets 0 marks.","fill","Find A as a percentage of B (put base quantity B in the denominator)",null],[2,"Dad has $1000. He gives 33% of it to the elder brother and 7/20 of it to the younger brother. The elder sister says, 'The younger brother gets more money than the elder brother.' Her statement is (correct / incorrect): ______, because the younger brother gets $______ more than the elder brother.","correct, 20",[],"Elder brother gets 1000 × 33% = $330; younger brother gets 1000 × 7/20 = $350 (i.e. 35%); 350 - 330 = $20, so the statement is correct. | Marking guideline: 1 mark per blank.","fill","Compare percentage and fraction of an amount and judge a statement",null],[2,"In 1 L of a mixed drink, 70% is water and 15% is concentrated orange juice. How many mL more water than concentrated orange juice are there?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL; water exceeds orange juice by 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Marking guideline: Full marks for selecting 550 mL.","mc","Convert 1 L to mL combined with difference of two percentages",null],[3,"A book has 200 pages. Tsz Hin reads 25% of the whole book on the first day, and reads 40% of the REMAINING pages on the second day. There are ______ pages left unread in this book.","90",[],"Remaining after day 1: 200 × (1 - 25%) = 150 pages; on day 2 he reads 40% of the remaining pages, so 150 × (1 - 40%) = 90 pages are left! | Marking guideline: Many students wrongly calculate 200 × (1 - 25% - 40%) = 70 pages (ignoring 'of the remaining'), getting 0 marks!","fill","Advanced two-stage 'percentage of the remaining' trap",null],[1,"There are 5000 cartons of apple juice in a warehouse, of which 5% have expired. What percentage of all the apple juice cartons have NOT expired? ______ %.","95",[],"100% - 5% = 95% (5000 cartons is extra distractor information). | Marking guideline: Full marks for the correct answer.","fill","Percentage not expired (5000 cartons is redundant data)",null],[2,"Dad has $100. He spends 23 dollars 50 cents on snacks and $37.2 on stationery. What percentage of his original amount is the remaining money?","39.3%",[],"23 dollars 50 cents = $23.5; remaining money = 100 - 23.5 - 37.2 = $39.3; percentage of original = 39.3 ÷ 100 × 100% = 39.3%.\nAnswer: The remaining money is 39.3% of the original amount. | Marking guideline: Must include the % sign.","word","Dollars/cents and decimal subtraction to find remaining money as percentage of original",null]],"MATH-P6-04-DISCOUNT":[[1,"Miss Chan bought a pair of leather shoes with a marked price of $800 at a special selling price of $520. What percentage of the marked price did she pay, and what percentage discount (% off) was given?","65% of marked price (35% off)",[],"520 ÷ 800 × 100% = 65% of the marked price, which is a discount of 100% - 65% = 35% off.\nAnswer: The shoes were sold at 65% of the marked price (35% off). | Marking guideline: In Hong Kong EMI, paying 65% of the marked price equals 35% off (never write 65% off).","word","Finding discount rate (% off vs % of marked price) from marked price and selling price",null],[1,"During a closing-down sale, a bookshop sells all books at 70% off (i.e. at 30% of the marked price). How much cheaper is a hardcover book with a marked price of $180?","$126",[],"Amount saved (discount): 180 × (1 - 30%) = 180 × 70% = 126 (dollars)\nAnswer: It is $126 cheaper. | Marking guideline: Calculating the selling price 180 × 30% = $54 (misreading 'how much cheaper') gets 0 marks!","word","Finding the discount amount ('how much cheaper') rather than the selling price",null],[2,"Which of the following discount signs gives customers the GREATEST discount (i.e. the biggest price reduction)?","55% OFF",["Sold at 55% of marked price","50% OFF","Less 5%"],"Convert all to actual percentage paid: 'Sold at 55% of marked price' = pay 55% (45% off); '55% OFF' = 55% off, pay only 45%; '50% OFF' = pay 50%; 'Less 5%' = pay 95%. Therefore 55% OFF gives the greatest discount! | Marking guideline: Full marks for selecting 55% OFF; classic HK Primary 6 discount wording trap!","mc","HK discount red line: '% OFF' vs 'sold at % of marked price'",null],[2,"Hairdryer A has a marked price of $220 and is sold at 10% off (90% of marked price). Hairdryer B has a marked price of $240 and is sold at 20% off (80% of marked price). Hairdryer ______ (A / B) has a lower selling price, and its selling price is $______.","B, 192",[],"Hairdryer A = 220 × 90% = $198; Hairdryer B = 240 × 80% = $192; Hairdryer B is cheaper, with a selling price of $192. | Marking guideline: Both blanks must be correct for marks.","fill","Compare actual selling prices of two items with different marked prices and discounts",null],[3,"A handbag is sold at 30% off (70% of its marked price), which is $297 cheaper than its marked price. The SELLING PRICE of this handbag is $______.","693",[],"A 30% discount (1 - 70% = 30%) corresponds to $297 saved;\nMarked price = 297 ÷ 30% = $990;\nThe question asks for the SELLING PRICE: 990 - 297 = $693 (or 990 × 70% = $693)! | Marking guideline: Double trap: (1) wrongly computing 297 ÷ 70%; (2) finding marked price $990 and forgetting to subtract $297 for the selling price!","fill","Classic exam challenge: given 30% off saves $297, work backwards to find the selling price",null]],"MATH-P6-07-CIRCUM":[[1,"(a) The diameter of a circle is 4 cm. Its circumference is ______ cm (Take π = 3.14); (b) A circular piece of baking paper has a radius of 7 cm. Its circumference is ______ cm (Take π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm; (b) 7 × 2 × 22/7 = 44 cm. | Marking guideline: Must use the specified value of π for each part.","fill","Find circumference using specified π value (3.14 vs 22/7)",null],[1,"Tsz Tung opens the legs of a pair of compasses 3 cm apart to draw a circle. What is the circumference of this circle in cm? (Take π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Distance between compass legs = radius r = 3 cm; circumference = 3 × 2 × 3.14 = 18.84 cm. | Marking guideline: Full marks for selecting 18.84 cm; 9.42 wrongly treats the gap as diameter, and 28.26 wrongly calculates area.","mc","Distance between compass legs is the radius, not the diameter",null],[1,"Which of the following formulae about a circle is CORRECT?","Circumference = Radius × 2 × π",["Radius = Diameter × 2","Radius = Circumference ÷ π","π = Diameter ÷ Circumference"],"Circumference C = Diameter × π = Radius × 2 × π; all other options are reversed or missing × 2 / ÷ 2. | Marking guideline: Full marks for selecting Circumference = Radius × 2 × π.","mc","Conceptual check of circumference and π formulae",null],[1,"The circumference of a circular piece of paper is 31.4 cm. Its radius is ______ cm. (Take π = 3.14)","5",[],"Diameter = 31.4 ÷ 3.14 = 10 cm; radius = 10 ÷ 2 = 5 cm. | Marking guideline: Forgetting to divide by 2 and answering diameter 10 cm gets 0 marks.","fill","Find radius from circumference (remember to divide by 2 after dividing by π)",null],[1,"A bicycle wheel with a diameter of 58 cm rolls 5 complete revolutions on flat ground. It moves forward by ______ cm. (Take π = 3.14)","910.6",[],"Distance travelled = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Marking guideline: Full marks for the correct answer.","fill","Distance travelled by a wheel rolling 5 revolutions",null],[1,"A copper wire is 62.8 cm long. Exactly how many circular copper rings of radius 5 cm can be made from it? (Take π = 3.14)","2 rings",[],"Number of rings: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (rings)\nAnswer: Exactly 2 circular copper rings can be made. | Marking guideline: Must use brackets when dividing by the circumference of one ring.","word","Divide total wire length by circumference of one circle to find number of rings",null],[1,"If each side of a square (or the radius of a circle) is enlarged to 2 times its original length, its area becomes how many times its original area?","4 times",["2 times","6 times","8 times"],"Area is proportional to the square of side length (or radius): 2 × 2 = 4 times. | Marking guideline: Full marks for selecting 4 times.","mc","Doubling side length / radius quadruples the area",null],[1,"A trapezium has an upper base of 5 cm and a lower base of 6 cm (the height of the trapezium is not shown). What is the area of this trapezium?","Cannot be calculated",["5.5 cm²","11 cm²","22 cm²"],"Area of a trapezium = (upper base + lower base) × height ÷ 2. Without the height, the area cannot be calculated. | Marking guideline: Full marks for selecting Cannot be calculated; HK exams often test 'insufficient information'.","mc","Logical check: missing height of trapezium means area cannot be calculated",null],[2,"The figure on the right is a square containing a triangle whose base coincides with the bottom side of the square and whose top vertex lies on the opposite side. Given that the area of the triangle is 390 cm² and its height is 26 cm, what is the side length of the square in cm?","30 cm",[],"The base of the triangle equals the side length of the square: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nAnswer: The side length of the square is 30 cm. | Marking guideline: Forgetting to multiply by 2 and answering 15 cm gets 0 marks.","word","Work backwards from area of inscribed triangle to find side length of square",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"The perimeter of a square is 44 cm. Its area is ______ cm².","121",[],"Side length = 44 ÷ 4 = 11 cm; area = 11 × 11 = 121 cm². | Marking guideline: Full marks for the correct answer.","fill","Revision: find area of a square from its perimeter",null],[2,"A square has a side length of 16 cm. One pair of its parallel sides is shortened to 0.25 times its original length (while the other pair remains unchanged). The perimeter of the resulting rectangle is ______ cm.","40",[],"Shortened pair of sides = 16 × 0.25 = 4 cm; the other pair remains 16 cm; new rectangle perimeter = (16 + 4) × 2 = 40 cm. | Marking guideline: Wrongly multiplying all four sides by 0.25 (answering 16 cm) gets 0 marks!","fill","New perimeter after shortening only one pair of parallel sides of a square to 0.25 times",null]],"MATH-P6-09-CIRCAREA":[[1,"A circular garden has a diameter of 56 m. Artificial turf costing $30 per square metre is laid over the entire garden. How much does it cost in total? (Take π = 22/7)","$73 920",[],"Radius = 56 ÷ 2 = 28 (m)\nArea of circle = 28 × 28 × 22/7 = 2464 (m²)\nTotal cost: 2464 × 30 = 73 920 (dollars)\nAnswer: It costs $73 920 in total. | Marking guideline: Squaring the diameter 56 directly (56 × 56 × 22/7) gets 0 marks!","word","Circle area formula (divide diameter by 2 first to get radius) combined with turf cost",null],[2,"In the figure on the right, the middle part is a square of side 10 cm, and a quarter circle of radius 10 cm is attached to both the left and right sides. The total area of the shaded figure is ______ cm². (Take π = 3.14)","257",[],"Two quarter circles combine to form 1 semicircle: semicircle area = 10 × 10 × 3.14 ÷ 2 = 157 cm²; square area = 10 × 10 = 100 cm²; total area = 100 + 157 = 257 cm². | Marking guideline: Full marks for the correct answer.","fill","Square plus two quarter circles (forming a semicircle) total area",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"A circular flowerbed has a radius of 6 m. A circular pebble path 4 m wide is built around the outside of the flowerbed (forming an annulus / ring). The area of this pebble path is ______ m². (Take π = 3.14)","200.96",[],"Outer radius R = 6 + 4 = 10 m, inner radius r = 6 m;\nArea of annulus = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Marking guideline: The most common error is computing (10 - 6)² × 3.14 = 50.24 (0 marks)!","fill","Area of annulus / ring: π(R² - r²), NOT π(R - r)²!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"The largest possible circle (inscribed circle) is cut out from a square cardboard of side 20 cm (Take π = 3.14):\n(a) The total area of the remaining four corners (shaded region) is ______ cm²;\n(b) The total perimeter of the remaining shaded region is ______ cm.","(a) 86; (b) 142.8",[],"(a) Square area = 20 × 20 = 400 cm²; circle radius = 10 cm, circle area = 10 × 10 × 3.14 = 314 cm²; shaded area = 400 - 314 = 86 cm².\n(b) The shaded perimeter consists of the 4 outer sides of the square PLUS the inner circumference: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Marking guideline: Part (b) is a classic elite-school exam trap: cutting out the inner circle increases the perimeter by a full circumference!","fill","Square minus inscribed circle: both shaded corner area and shaded perimeter",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Find the perimeter of the semicircle on the right (diameter = 28 m, take π = 22/7): the perimeter is ______ m.","72",[],"Perimeter of semicircle = half the circumference + 1 diameter = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Marking guideline: Forgetting to add the diameter and writing only the arc length 44 m gets 0 marks! (Top HK geometry red line)","fill","Semicircle perimeter red line: must add back the diameter!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Find the perimeter of a quarter circle (90° sector) with a radius of 10 cm (Take π = 3.14): the perimeter is ______ cm.","35.7",[],"Quarter-circle arc length = 10 × 2 × 3.14 ÷ 4 = 15.7 cm; must add the two radii: 15.7 + 10 + 10 = 35.7 cm! | Marking guideline: Forgetting both radii (15.7) or adding only one radius (25.7) gets 0 marks.","fill","Quarter circle perimeter: must add back BOTH radii!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"The figure on the right is formed by a square of side 10 m and a semicircle attached to its top side. The perimeter of the whole composite figure is ______ m. (Take π = 3.14)","45.7",[],"The joining 10 m side lies inside the figure and is NOT counted! The outer boundary consists of the semicircular arc plus 3 sides of the square: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Marking guideline: Common mistake: counting 4 square sides (including the internal joining line) to get 55.7 m (0 marks)!","fill","Perimeter of semicircle attached to square: do not count internal joining diameter!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"A cuboid cardboard box is 30 cm long, 25 cm wide, and 10 cm high. Its volume is ______ cm³, which is equal to ______ L.","7500, 7.5",[],"Volume = 30 × 25 × 10 = 7500 cm³; since 1000 cm³ = 1 L, it equals 7.5 L. | Marking guideline: 1 mark per blank.","fill","Volume of cuboid and conversion to litres (1000 cm³ = 1 L)",null],[1,"The figure on the right is a stepped 3-D solid: the lower layer is 6 cm long, 6 cm wide, and 6 cm high; the upper layer is 6 cm long, 4 cm wide, and 3 cm high. The volume of the whole solid is ______ cm³.","288",[],"Lower layer volume = 6 × 6 × 6 = 216 cm³; upper layer volume = 6 × 4 × 3 = 72 cm³; total volume = 216 + 72 = 288 cm³. | Marking guideline: Full marks for the correct answer.","fill","Dissection method to find volume of stepped 3-D solid",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"A 1000 mL measuring cup originally contains 450 mL of water. After 2 identical teddy bears are completely submerged in the water, the water level rises to the 790 mL mark. Using the displacement method, the volume of EACH teddy bear is ______ cm³.","170",[],"1 mL = 1 cm³; total volume of 2 teddy bears = 790 - 450 = 340 cm³; volume of 1 teddy bear = 340 ÷ 2 = 170 cm³. | Marking guideline: Forgetting to divide by 2 and answering 340 cm³ gets 0 marks.","fill","Displacement method in measuring cup: find volume of 1 item (must divide by 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"teddy bear"}],[1,"4.5 L of water is poured into an empty cuboid fish tank with internal length 30 cm, width 20 cm, and height 15 cm. The depth of the water is ______ cm.","7.5",[],"4.5 L = 4500 cm³; water depth = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (the tank height 15 cm is distractor data, only confirming no overflow). | Marking guideline: Full marks for the correct answer.","fill","Find water depth from base area of fish tank and volume of water in litres",null],[1,"A cuboid wooden bar with a cross-section of 2 cm × 2 cm can be cut exactly into 56 wooden cubes, each with a volume of 8 cm³. What is the length of this wooden bar in cm?","112 cm",["56 cm","98 cm","224 cm"],"Each cube has volume 8 cm³ (side length 2 cm), so 56 cubes have total volume 56 × 8 = 448 cm³; length of bar = 448 ÷ (2 × 2) = 112 cm (or simply 2 × 56 = 112 cm). | Marking guideline: Full marks for selecting 112 cm.","mc","Cuboid bar cut into 56 cubes of volume 8 cm³ to find bar length",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"A cubic wooden box has a volume of 64 cm³. Its side length is ______ cm, and the total surface area of its 6 faces is ______ cm².","4, 96",[],"Since 4 × 4 × 4 = 64, the side length is 4 cm; each face is 4 × 4 = 16 cm², so 6 faces have a total surface area of 16 × 6 = 96 cm². | Marking guideline: 1 mark per blank.","fill","Find side length from cube volume (64 = 4 × 4 × 4) and total surface area",null],[1,"A two-layer solid is built from 1 cm³ unit cubes: the bottom layer has 4 rows × 3 columns, and the top layer covers only the left half of the bottom layer with 2 rows × 3 columns. The volume of this solid is ______ cm³.","18",[],"Bottom layer has 4 × 3 = 12 cubes, top layer has 2 × 3 = 6 cubes, total volume = 18 cm³. | Marking guideline: Full marks for the correct answer.","fill","Counting unit cubes in a two-layer 3-D solid",null],[1,"The capacities of three water bottles are: Bottle P (1 1/10 L), Bottle Q (1.18 L), and Bottle R (4/5 L). Which bottle has a capacity CLOSEST to 1 L? Bottle ______.","P",[],"Differences from 1 L: P differs by 0.1 L, Q differs by 0.18 L, R (0.8 L) differs by 0.2 L; therefore Bottle P is closest to 1 L. | Marking guideline: Full marks for the correct answer.","fill","Comparing fractional and decimal capacities closest to 1 L",null],[2,"A cuboid fish tank has an internal base length of 15 cm and width of 12 cm, and contains water to a depth of 10 cm. After taking out a completely submerged crystal ball of volume 216 cm³, the water level in the tank DROPS TO ______ cm.","8.8",[],"Drop in water level = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm;\nThe question asks what depth it DROPS TO: 10 - 1.2 = 8.8 cm! | Marking guideline: Easily mistaken for 'drops by 1.2 cm' without subtracting from 10 (0 marks)!","fill","Displacement method: distinguish between 'drops by' and 'drops to'!",null],[2,"A fish tank with internal length 20 cm, width 15 cm, and height 12 cm contains water to a depth of 10 cm. After a large iron block is completely submerged in the tank, 250 mL of water overflows. What is the volume of this iron block in cm³?","850 cm³",[],"Empty space height above water = 12 - 10 = 2 cm, volume of empty space = 20 × 15 × 2 = 600 cm³;\nVolume of iron block = empty space filled + overflowed water = 600 + 250 = 850 (cm³)\nAnswer: The volume of this iron block is 850 cm³. | Marking guideline: Answering only the overflowed water 250 cm³ gets 0 marks!","word","Displacement with overflow: object volume = empty space + overflowed water!",null],[2,"Each of the 6 faces of a wooden cube has 1 dot on it. Now 3 such cubes are glued together in a row to form a cuboid. How many dots are visible on the outer surface of the new solid? ______ dots.","14",[],"3 cubes originally have 3 × 6 = 18 faces; gluing them in a row creates 2 joints covering 2 × 2 = 4 faces; visible dots = 18 - 4 = 14. | Marking guideline: Computing 18 - 2 = 16 (each joint covers 2 faces, not 1) gets 0 marks.","fill","Gluing cubes reduces surface faces by 2 faces per joint",null],[2,"A cuboid water tank has an internal base area of 240 cm². After putting several steel balls of volume 40 cm³ each into the tank (all completely submerged with no overflow), the water level rises by 1.5 cm. A total of ______ steel balls were put into the tank.","9",[],"Volume of water displaced = 240 × 1.5 = 360 cm³; number of steel balls = 360 ÷ 40 = 9. | Marking guideline: Full marks for the correct answer.","fill","Work backwards from water level rise to find number of submerged objects",null],[3,"An OPEN-TOP (lidless) cuboid wooden box is made of wooden boards 2 cm thick. Measured from the outside, the box is 34 cm long, 24 cm wide, and 17 cm high. What is the capacity of this open-top wooden box in mL?","9000 mL",[],"Internal dimensions: internal length = 34 - 2 × 2 = 30 cm, internal width = 24 - 2 × 2 = 20 cm;\nSince the box has NO LID, there is no board on top, so subtract the thickness only ONCE for internal height: 17 - 2 = 15 cm!\nCapacity = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nAnswer: The capacity of this open-top wooden box is 9000 mL. | Marking guideline: Subtracting twice the thickness from height (17 - 4 = 13 → 7800 mL) gets 0 marks!","word","Critical exam red line: open-top thick box (subtract 2× thickness for L & W, only 1× for H!)",null],[3,"A cuboid carton has internal dimensions of length 17 cm, width 13 cm, and height 10 cm. Wooden cubes of side 3 cm are packed inside the carton (cubes cannot be cut). At most ______ wooden cubes can be packed inside.","60",[],"Must round down along each dimension separately:\nAlong length: 17 ÷ 3 = 5 cubes (2 cm left, cannot fit another);\nAlong width: 13 ÷ 3 = 4 cubes (1 cm left);\nAlong height: 10 ÷ 3 = 3 cubes (1 cm left);\nMaximum number = 5 × 4 × 3 = 60 cubes! | Marking guideline: Dividing big volume by small volume (17 × 13 × 10) ÷ 27 ≈ 81 cubes gets 0 marks!","fill","Critical exam red line: packing cubes must round down per dimension, never divide volumes!",null]],"MATH-P6-10-SPEED":[[1,"Complete the following: (a) Time = 2 h, speed = 17 km/h → distance = ______ km; (b) Distance = 96 km, speed = 32 km/h → time = ______ h; (c) Distance = 18 m, time = 4.5 s → speed = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km; (b) 96 ÷ 32 = 3 h; (c) 18 ÷ 4.5 = 4 m/s. | Marking guideline: 1 mark per blank.","fill","Basic speed-distance-time formula (Distance = Speed × Time)",null],[1,"Which of the following units is most suitable for expressing the speed of a lorry travelling on a highway?","km/h",["m/s","h/km","km/s"],"Vehicle speeds are expressed in kilometres per hour (km/h); running or swimming usually uses metres per second (m/s). | Marking guideline: Full marks for selecting km/h.","mc","Sense of common speed units for vehicles",null],[1,"Hei Ching finished a 50 m butterfly swimming race in 40 seconds. What was her average speed in m/s?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Speed = Distance ÷ Time = 50 ÷ 40 = 1.25 m/s. | Marking guideline: Full marks for selecting 1.25 m/s; distractor 0.8 comes from 40 ÷ 50 (inverted formula!).","mc","Average speed (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Convert the time units: (a) 0.6 hours = ______ minutes; (b) 190 minutes = ______ hours (give your answer as a mixed number in its simplest form); (c) 672 minutes = ______ hours (give your answer as a decimal).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 minutes; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 hours; (c) 672 ÷ 60 = 11.2 hours. | Marking guideline: Using base 100 in (a) to write 60 min or 6 min gets 0 marks.","fill","Converting decimal and fractional hours to minutes (base 60, not base 100!)",null],[1,"Younger brother spent 8/15 hour doing his homework today and finished at `5:15 p.m.` When did he start doing his homework?","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 hour = (8/15) × 60 = 32 minutes; 5:15 p.m. minus 32 minutes = 4:43 p.m. | Marking guideline: Full marks for selecting 4:43 p.m.","mc","Convert fractional hours to minutes then work backwards to find start time",null],[1,"Mr. Chan drives from home to school, a total distance of 13 km 200 m, at an average speed of 44 km/h. How many hours does the whole journey take?","0.3 hours (or 3/10 hour / 18 minutes)",[],"13 km 200 m = 13.2 km.\nTime taken: 13.2 ÷ 44 = 0.3 (hours)\nAnswer: The whole journey takes 0.3 hours. | Marking guideline: Failing to convert to 13.2 km (e.g. using 13.02 or 13200 ÷ 44) gets 0 marks.","word","Convert compound distance (13 km 200 m) to decimal km before finding time",null],[1,"Sum Yuet cycles from the museum to the park via the sports centre (museum to sports centre: 1.4 km; sports centre to park: 2.6 km; there is also a direct road of 2.7 km between the park and the museum). Her average speed for the whole trip is 16 km/h. How many hours does she take for this cycling trip?","0.25 hours (or 1/4 hour)",[],"2.7 km is redundant information as she did not take that road; actual distance = 1.4 + 2.6 = 4 km.\nTime taken: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (hours)\nAnswer: She takes 0.25 hours in total. | Marking guideline: Adding the unused 2.7 km road gets 0 marks.","word","Redundant route distractor: count only the actual route travelled",null],[1,"A snail crawls 7.1 m along the rim of a flower pot at a speed of 0.1 m/s. It crawls for ______ seconds in total.","71",[],"Time = 7.1 ÷ 0.1 = 71 seconds. | Marking guideline: Full marks for the correct answer.","fill","Dividing decimal distance by 0.1 m/s to find time",null],[1,"The times taken by four students to assemble a model car are: Ho Ching 1 hour, Wing Hei 98 minutes, Ngo Ka 1 1/2 hours, and Miu Yan 56 minutes. Which student took the longest time?","Wing Hei",["Ho Ching","Ngo Ka","Miu Yan"],"Convert all to minutes: Ho Ching 60 min, Wing Hei 98 min, Ngo Ka 90 min, Miu Yan 56 min; therefore Wing Hei took the longest. | Marking guideline: Full marks for selecting Wing Hei.","mc","Comparing times given in a mix of hours and minutes",null],[2,"Yuen Pan and Chi Wang join a long-distance race together at average speeds of 12 km/h and 8.5 km/h respectively. Yuen Pan finishes first in 2 hours. How many km is Chi Wang from the finishing line at that moment?","7 km",["3.5 km","17 km","24 km"],"Total race distance = 12 × 2 = 24 km; after 2 hours Chi Wang has run 8.5 × 2 = 17 km; distance from finishing line = 24 - 17 = 7 km (or (12 - 8.5) × 2 = 7 km). | Marking guideline: Full marks for selecting 7 km; 17 km is the distance already run, not the distance remaining!","mc","Two runners in the same race: distance remaining for the slower runner when the faster finishes",null],[2,"Study Mr. Chan's travel graph between home and the park: leaves home (0 km) at 09:00 → reaches 6 km at 09:30 → stays at 6 km from 09:30 to 09:45 → arrives at the park (12 km) at 10:15 → leaves the park at 10:45 → arrives back home (0 km) at 11:45.\n(a) Mr. Chan stopped for ______ minutes on the way to the park;\n(b) Mr. Chan's average speed from home to the park (including the stop) was ______ km/h;\n(c) Mr. Chan's average speed returning home from the park was ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) From 09:30 to 09:45 is a stop of 15 minutes;\n(b) Total distance from home to park = 12 km, total time from 09:00 to 10:15 = 1.25 hours, average speed = 12 ÷ 1.25 = 9.6 km/h (HK curriculum requires rest time to be included in total time for average speed!);\n(c) Return distance = 12 km, time from 10:45 to 11:45 = 1 hour, speed = 12 ÷ 1 = 12 km/h. | Marking guideline: Subtracting the rest time in (b) and dividing by 1 hour to get 12 km/h gets 0 marks!","fill","Travel graph: horizontal segment means rest; average speed MUST include rest time!",{"kind":"travel_graph","title":"Mr. Chan's Travel Graph (Home & Park)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"A cheetah runs at a speed of 25 m/s, and a private car travels at a speed of 80 km/h. Which one is faster? (Cheetah / Private car) ______, and the difference in the distance they travel per hour is ______ km.","Cheetah, 10",[],"Convert 25 m/s to km/h: 25 m per second means in 1 hour (3600 seconds) it runs 25 × 3600 = 90 000 m = 90 km/h; 90 > 80, so the cheetah is faster by 90 - 80 = 10 km per hour. | Marking guideline: 1 mark per blank; quick conversion factor is × 3.6 (25 × 3.6 = 90 km/h).","fill","Unit conversion between m/s and km/h to compare speeds",null],[2,"The distance from home to Tsing Yi is 36 km. If Mr. Luk drives at an average speed of 50 km/h without stopping, can he arrive in Tsing Yi within 40 minutes? Explain why.","No, because in 40 minutes (2/3 hour) he can travel at most 50 × 2/3 = 33 1/3 km, which is less than 36 km (or he needs 36 ÷ 50 = 0.72 hours = 43.2 minutes > 40 minutes)",[],"40 minutes = 40/60 = 2/3 hour; maximum distance = 50 × 2/3 = 33 1/3 km < 36 km, so he cannot. | Marking guideline: Conclusion and mathematical justification must be consistent for full marks.","fill","Open-ended explanation question: 'Can he arrive within 40 minutes? Why?'",null],[3,"A cyclist rides from Town A to Town B, which is 24 km away. His uphill speed on the way there is 12 km/h, and his downhill speed on the return trip is 24 km/h. What is his average speed in km/h for the ENTIRE round trip?","16 km/h",[],"Outbound time = 24 ÷ 12 = 2 (hours); return time = 24 ÷ 24 = 1 (hour);\nTotal round-trip distance = 24 × 2 = 48 (km), total time = 2 + 1 = 3 (hours);\nAverage speed for the whole trip = 48 ÷ 3 = 16 (km/h)!\nAnswer: His average speed for the entire round trip is 16 km/h. | Marking guideline: Most famous HK exam trap: averaging (12 + 24) ÷ 2 = 18 km/h gets 0 marks!","word","Major exam trap: round-trip average speed is NOT the arithmetic mean of the two speeds!",null],[3,"Town A and Town B are 150 km apart. At 9:00 a.m., a lorry (speed 55 km/h) departs from Town A, and a private car (speed 70 km/h) departs from Town B at the same time, travelling towards each other. They will meet at ______:______ a.m.","10:12",[],"Combined speed = 55 + 70 = 125 km/h; time to meet = 150 ÷ 125 = 1.2 hours = 1 hour 12 minutes; 9:00 a.m. + 1 hour 12 minutes = 10:12 a.m. | Marking guideline: All parts must be correct; 0.2 hour = 12 minutes (never write 20 minutes!).","fill","Meeting problem travelling towards each other (total distance ÷ sum of speeds)",null],[1,"Wai Hung arrived at school at 7:55 a.m. and left school at 3:30 p.m. He stayed at school for ______ hours ______ minutes in total. (All blanks must be correct)","7, 35",[],"3:30 p.m. = 15:30; 15:30 - 07:55 = 7 hours 35 minutes. | Marking guideline: All blanks must be correct for marks.","fill","Calculating elapsed time at school from a.m. to p.m.",null],[2,"Mum started charging her mobile phone at 8:27 p.m. When she checked the phone at 11:03 p.m. on the same day, she found that it was ALREADY fully charged. Which of the following COULD be the actual time needed to charge the phone?","2 hours 31 minutes",["2 hours 42 minutes","3 hours 06 minutes","3 hours 24 minutes"],"From 8:27 p.m. to 11:03 p.m. is 2 hours 36 minutes; since it was already fully charged when checked, the actual charging time must be ≤ 2 hours 36 minutes, so only 2 hours 31 minutes is possible! | Marking guideline: Full marks for selecting 2 hours 31 minutes; clever HK real-life time reasoning question!","mc","Logical time reasoning: actual charging time must be less than or equal to elapsed time",null]],"MATH-P6-05-EQUATION2":[[1,"Solve the equation: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5; r = 13.5 ÷ 5 = 2.7. | Marking guideline: Full marks for the correct answer.","fill","Two-step equation with decimals",null],[1,"Solve the equation: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5; p = 9.5 × 5 = 47.5. | Marking guideline: Full marks for the correct answer.","fill","Decimal equation involving division",null],[1,"Solve the following equations: (a) M × 15% = 6, M = ______; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Marking guideline: 1 mark per blank.","fill","One-step and two-step equations with percentages",null],[1,"Solve the equation: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500; B = 500 + 100 = 600. | Marking guideline: Full marks for the correct answer.","fill","Percentage equation with brackets",null],[1,"Solve the equation: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27; T = 57 - 27 = 30. | Marking guideline: Common sign error gives 57 + 27 = 84 (0 marks).","fill","Fractional equation where the unknown is the subtrahend",null],[1,"Solve the equation: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140; w + 14.5 = 140 ÷ 7 = 20; w = 20 - 14.5 = 5.5. | Marking guideline: Full marks for the correct answer.","fill","Bracketed fractional equation with decimal constant",null],[1,"Solve the equation: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96; 3w = 45 + 0.96 = 45.96; w = 45.96 ÷ 3 = 15.32. | Marking guideline: Full marks for selecting 15.32.","mc","Solving equation with fraction converted to decimal (24/25 = 0.96)",null],[1,"A pack of socks contains 3 pairs and originally costs $30 per pack. After a discount, each pack sells for $k, making the average price $6 per pair. Which of the following equations can be used to find the discounted selling price k of each pack of socks?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"The original price $30 is distractor data; each discounted pack costs $k for 3 pairs, so the average price per pair is k / 3 = 6. | Marking guideline: Full marks for selecting k / 3 = 6.","mc","Selecting the correct equation while ignoring redundant original price",null],[1,"Each notebook costs $23.5 and each pencil costs $4.5. Siu Chun bought 1 notebook and several pencils, paying $50.5 in total. How many pencils did Siu Chun buy? (Must solve by setting up an equation)","6 pencils",[],"Let y be the number of pencils Siu Chun bought.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nAnswer: Siu Chun bought 6 pencils. | Marking guideline: Must define an unknown and set up an equation; arithmetic method gets 0 marks.","word","Word problem by equation: 1 notebook and several pencils",null],[1,"In a cinema, the number of male audience members is 125% of the number of female audience members. Given that there are 120 male audience members, how many female audience members are there in the cinema? (Must solve by setting up an equation)","96 people",[],"Let x be the number of female audience members in the cinema.\n125% x = 120\n1.25x = 120\nx = 96\nAnswer: There are 96 female audience members in the cinema. | Marking guideline: Must define an unknown and set up an equation; wrongly computing 120 × 125% = 150 gets 0 marks.","word","Reverse percentage equation: male audience is 125% of female audience",null],[2,"If 2(R + 8) / 5 = 8, what is the value of '1.5R'?","18",["12","32","48"],"Solve for R first: 2(R + 8) = 40 → R + 8 = 20 → R = 12;\nThe question asks for 1.5R = 1.5 × 12 = 18! | Marking guideline: Full marks for selecting 18; many students stop after finding R = 12 and pick 12!","mc","Solve for R then substitute to find 1.5R (two-step trap!)",null],[2,"Younger sister originally had Y sweets. She gave 2/3 of them to her younger brother, and then ate 3 of the remaining sweets. Express the number of sweets she has left in the simplest algebraic form: ______ sweets.","Y / 3 - 3 (or 1/3 Y - 3)",[],"After giving away 2/3, 1 - 2/3 = 1/3 remains, i.e. Y/3 sweets; after eating 3 more, Y/3 - 3 sweets are left. | Marking guideline: Writing 2Y/3 - 3 (using the amount given away instead of remaining) gets 0 marks!","fill","Two-step algebraic expression with fractional remainder (giving 2/3 leaves 1/3!)",null],[2,"The upper base of a trapezium is 5 cm, the lower base is 1.5 times the upper base, and the area of the trapezium is 37.5 cm². What is the height of this trapezium in cm? (Must solve by setting up an equation)","6 cm",[],"Lower base = 5 × 1.5 = 7.5 cm; let h cm be the height of the trapezium.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nAnswer: The height of this trapezium is 6 cm. | Marking guideline: Must solve using an equation; deduct marks if forgetting to multiply by 2.","word","Geometry by equation: find height of trapezium when lower base is 1.5× upper base",null],[2,"Siu Ming has $P. He divides the money equally into three portions, gives one portion to his younger brother, keeps two portions for himself, and spends $50 from his share to buy fruit. Which algebraic expression represents the amount of money Siu Ming has left?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"He keeps 2/3 of P, which is $2P/3, and then subtracts $50 to get 2P/3 - 50. | Marking guideline: Full marks for selecting 2P/3 - 50.","mc","Algebraic expression for sharing into portions and spending (2P/3 - 50)",null],[3,"Given that 67 = 7.7 + (★ / 11) ÷ (5 / 11), what is the value of ★?","296.5",["373.5","343.5","303"],"Simplify (★/11) ÷ (5/11) = ★/5 first;\n★/5 = 67 - 7.7 = 59.3;\n★ = 59.3 × 5 = 296.5! | Marking guideline: Full marks for selecting 296.5; cancelling the denominator 11 is the key step.","mc","Mixed decimal and fraction division equation to find unknown symbol",null],[3,"A toy shop's revenue this year increased by 25% compared to last year. Its revenue this year is $150 000. What was its revenue last year? (Must solve by setting up an equation)","$120 000",[],"Let $x be last year's revenue.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nAnswer: Its revenue last year was $120 000. | Marking guideline: Wrongly calculating 150 000 × (1 - 25%) = $112 500 gets 0 marks!","word","Reverse percentage increase by equation combining like terms (x + 25%x = 1.25x)",null],[1,"Solve the equation: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9; E = 9 ÷ 1.8 = 5. Check: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Marking guideline: Full marks for the correct answer.","fill","Solve two-step decimal equation and check",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Find the average of 33, 34, 35, 36, and 37: ______; (b) Find the average of 24, 26, 28, and 30: ______.","(a) 35; (b) 27",[],"The average of an arithmetic sequence equals (first + last) ÷ 2: (a) (33 + 37) ÷ 2 = 35; (b) (24 + 30) ÷ 2 = 27. | Marking guideline: 1 mark per blank.","fill","Quick average of evenly spaced numbers (middle value is the average)",null],[2,"(a) Find the average of 11, 17, 12, 0, 14, and 6: ______; (b) Find the average of 86, 90, 0, and 76: ______.","(a) 10; (b) 63",[],"(a) There are 6 numbers (0 MUST be counted!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10;\n(b) There are 4 numbers: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Marking guideline: Omitting 0 from the count (dividing by 5 or 3) gets 0 marks!","fill","HK exam average red line: '0' MUST be included in the count (denominator)!",null],[1,"Find the average of the following six numbers: 22, 0, 5.5, 5.5, 9, 9. The average is ______.","8.5",[],"Sum = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51; average = 51 ÷ 6 = 8.5. | Marking guideline: Ignoring 0 and dividing by 5 gives 10.2 (0 marks).","fill","Average of decimals including 0 in the denominator",null],[1,"Siu Ling's average mark across five English dictations is 89 marks. Her marks for the first four dictations are 82, 95, 92, and 86. How many marks did she get in her fifth dictation?","90 marks",[],"Fifth dictation mark: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (marks)\nAnswer: She got 90 marks in her fifth dictation. | Marking guideline: Complete horizontal working, steps, and concluding statement required.","word","Find the fifth score given the average of five scores and the first four scores",null],[1,"There are 3765 elderly residents in a community, and their average age is 65 years old. Assuming all 3765 residents still live in the community one year later, how will their average age change?","Increase by 1 year",["Remain unchanged","Decrease by 1 year","Cannot be calculated"],"Everyone grows 1 year older, so adding 1 to every data value increases the average by 1 year (to 66 years old), regardless of the total number 3765. | Marking guideline: Full marks for selecting Increase by 1 year.","mc","Translation property of average (adding 1 to all values adds 1 to the mean)",null],[2,"The average height of six students is 170 cm. The heights of five of them are 150 cm, 165 cm, 165 cm, 175 cm, and 175 cm. What is the difference in height in cm between the tallest and the shortest of these six students?","40 cm",[],"Height of the 6th student = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (the tallest!)\nDifference between tallest and shortest: 190 - 150 = 40 (cm)\nAnswer: The difference in height between the tallest and the shortest student is 40 cm. | Marking guideline: After finding the 6th student's height (190 cm), do not forget to subtract the shortest (150 cm)!","word","Find the 6th student's height then compute the range (tallest minus shortest)",null],[2,"The average of 9 numbers is 1.5. Three of the numbers are all 2, another four numbers are all 1.2, and one number is 0. The remaining last number is ______.","2.7",[],"Sum of all 9 numbers = 1.5 × 9 = 13.5; sum of the 8 known numbers = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8; remaining number = 13.5 - 10.8 = 2.7. | Marking guideline: Full marks for the correct answer.","fill","Subtract sum of 8 grouped numbers (including 0) from total of 9 numbers to find the last",null],[2,"Elder brother's average daily spending from Monday to Friday is $85. He spent $55 on Monday, $79 on Wednesday, and $205 on Friday, and his spending on Thursday was $12 more than on Tuesday.\n(a) His spending on Tuesday was $______; (b) His spending on Thursday was $______.","(a) 37; (b) 49",[],"Total 5-day spending = 85 × 5 = $425; Tuesday + Thursday = 425 - (55 + 79 + 205) = $86;\nSum-and-difference method: Tuesday = (86 - 12) ÷ 2 = $37; Thursday = 37 + 12 = $49. | Marking guideline: 1 mark per blank.","fill","Use 5-day average and sum-difference condition (Thu is $12 more than Tue) to find both days",null],[2,"The pocket money of six friends is: Siu Ming $35, Siu Mei $50, Siu Keung $43, Tai Keung $27, Ah Wai $38, and Siu Wah (unknown). If the average pocket money of the six friends is MORE than $43 and LESS than $50, how much pocket money could Siu Wah have?","$79",["$52","$115","$150"],"Sum of the 5 known friends = 35 + 50 + 43 + 27 + 38 = $193;\nTotal for all 6 must be between 43 × 6 = $258 and 50 × 6 = $300;\nSiu Wah must have between 258 - 193 = $65 and 300 - 193 = $107, so only $79 fits! | Marking guideline: Full marks for selecting $79.","mc","Work backwards from an average range (between $43 and $50) to find possible 6th value",null],[1,"The test marks of seven students are: 50, 63, 72, 41, 59, 0, and 33. Find the average mark of these seven students (give your answer as a mixed number in its simplest form): ______ marks.","45 3/7",[],"Total marks = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318; divide by 7 (must count 0 marks!): 318 ÷ 7 = 45 3/7 marks. | Marking guideline: Omitting 0 and dividing by 6 to get 53 marks gets 0 marks!","fill","Non-terminating decimal average expressed as a simplest mixed number (including 0)",null],[3,"There are 42 members in a choir, and their overall average age is 12.4 years old. Given that there are 30 boys whose average age is 12 years old, what is the average age of the girls?","13.4 years old",[],"Total age of all members = 12.4 × 42 = 520.8 (years);\nTotal age of boys = 12 × 30 = 360 (years);\nNumber of girls = 42 - 30 = 12;\nAverage age of girls = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (years old)\nAnswer: The average age of the girls is 13.4 years old. | Marking guideline: Never calculate 12.4 × 2 - 12 = 12.8 (ignoring unequal group sizes!), 0 marks!","word","Advanced weighted average: find girls' average age from combined and boys' averages",null],[3,"Dad's monthly income from January to June was: $30 050, $21 670, $22 690, $15 730, $30 000, and $42 000. To raise the average monthly income for the first half of the year to $30 000 (keeping the other five months unchanged), April's income must be changed to $______.","33 590",[],"Target 6-month total income = 30 000 × 6 = $180 000; sum of the other five months = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410;\nApril's income must be changed to 180 000 - 146 410 = $33 590. | Marking guideline: Notice it asks 'changed to' rather than 'increased by' (an increase would be $17 860).","fill","Work backwards from target average ($30 000) to adjust a single month's income",null],[2,"A bakery sells half a dozen egg tarts for $25.20, and each fruit tart for $12.80.\n(a) On average, each egg tart is $______ cheaper than each fruit tart;\n(b) Today fruit tarts are on a 'Buy 3 Get 1 Free' offer. Mum wants 8 fruit tarts and pays $100. She should get $______ in change.","(a) 8.6; (b) 23.2",[],"(a) Half a dozen = 6 tarts, so each egg tart costs 25.2 ÷ 6 = $4.2; cheaper by 12.8 - 4.2 = $8.6.\n(b) 'Buy 3 Get 1 Free' (4 tarts per set, pay for 3), so 8 tarts need 2 sets, paying for 6 tarts: 12.8 × 6 = $76.8; change = 100 - 76.8 = $23.2. | Marking guideline: 1 mark per blank.","fill","Unit price from half a dozen + 'Buy 3 Get 1 Free' change calculation",null]],"MATH-P6-17-PIECHART":[[1,"According to the pie chart showing 'Favourite Display Board Background Colour of 120 Students in the Level': Red 30%, Blue 25%, Yellow 20%, Green 20%, Others 5%.\n(a) ______ students chose Red;\n(b) ______ more students chose Blue than Others.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 students; (b) 120 × (25% - 5%) = 120 × 20% = 24 students. | Marking guideline: 1 mark per blank.","fill","Multiplying pie chart percentages by total number of students",{"kind":"pie_chart","title":"Favourite Display Board Background Colour (120 Students)","total":120,"slices":[{"label":"Red","pct":30},{"label":"Blue","pct":25},{"label":"Yellow","pct":20},{"label":"Green","pct":20},{"label":"Others","pct":5}]}],[2,"Study the pie chart showing 'How 180 Students Travel to School' (marked with angles at the centre): MTR 144°, Bus 90°, School Bus 72°, On Foot 54°.\n(a) Students who travel by MTR make up ______ % of all students;\n(b) ______ students travel by School Bus.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 students. | Marking guideline: 1 mark per blank.","fill","Finding percentages and counts from angles at the centre (360°) of a pie chart",{"kind":"pie_chart_angles","title":"How Students Travel to School","total":180,"slices":[{"label":"MTR","deg":144},{"label":"Bus","deg":90},{"label":"School Bus","deg":72},{"label":"On Foot","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"According to the broken-line graph of 'Tang Family's Monthly Electricity Consumption over the Past 6 Months' (vertical axis: 1 large unit = 50 units, divided into 5 small units): Jan 240, Feb 210, Mar 210, Apr 260, May 320, Jun 380 units.\n(a) Each small unit on the vertical axis represents ______ units;\n(b) The electricity consumption was the same in ______ and ______;\n(c) The greatest increase between two consecutive months was from ______ to ______ (an increase of ______ units).","(a) 10; (b) Feb, Mar; (c) Apr to May (or May to Jun, both 60 units)",[],"(a) 50 ÷ 5 = 10 units; (b) Feb and Mar both have 210 units (horizontal segment); (c) Apr→May and May→Jun both increased by 60 units (the greatest). | Marking guideline: (a) 1 mark; (b) both correct 1 mark; (c) accepting either Apr to May or May to Jun with 60 units.","fill","Reading major/minor grid units and trends on a broken-line graph",{"kind":"line_chart","title":"Tang Family's Monthly Electricity Consumption (units)","majorStep":50,"minorStep":10,"items":[{"label":"Jan","value":240},{"label":"Feb","value":210},{"label":"Mar","value":210},{"label":"Apr","value":260},{"label":"May","value":320},{"label":"Jun","value":380}]}],[1,"According to the broken-line graph of 'Restaurant's Disposable Chopstick Usage in the Second Half of the Year' (unit: thousand pairs): Jul 28, Aug 32, Sep 26, Oct 38, Nov 20, Dec 16.\n(a) The restaurant used ______ pairs of disposable chopsticks in total in the second half of the year;\n(b) October's usage was ______ of the total usage in the second half of the year (give your answer as a fraction in its simplest form).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 pairs; (b) 38/160 = 19/80. | Marking guideline: Forgetting to multiply by 'thousand pairs' in (a) and writing 160 gets 0 marks!","fill","Broken-line graph with large scale unit (thousand pairs): total sum and simplest fraction",{"kind":"line_chart","title":"Restaurant's Disposable Chopstick Usage (thousand pairs)","majorStep":10,"minorStep":2,"items":[{"label":"Jul","value":28},{"label":"Aug","value":32},{"label":"Sep","value":26},{"label":"Oct","value":38},{"label":"Nov","value":20},{"label":"Dec","value":16}]}],[1,"Last year, a publisher published books in various subjects: Chinese 8000 copies, English 6500 copies, Music 2000 copies, Computer 4500 copies.\n(a) The number of Music books published last year was ______ % of the number of Chinese books;\n(b) In the first half of this year, the number of Mathematics books published was 40% of last year's English books, which was ______ copies.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%; (b) 6500 × 40% = 2600 copies. | Marking guideline: 1 mark per blank.","fill","Statistical chart data combined with percentage calculations",null],[1,"Last week, a hotpot restaurant sold the following ingredients: Meat 944 plates, Meatballs 632 plates, Vegetables 698 plates, Dumplings 377 plates. Round each figure to the nearest HUNDRED first: Vegetables ≈ ______ plates, Dumplings ≈ ______ plates.","700, 400",[],"698 has tens digit 9, so it rounds up to 700; 377 has tens digit 7, so it rounds up to 400. | Marking guideline: 1 mark per blank.","fill","Rounding statistical data to the nearest hundred",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 round angle = ______ ° = ______ straight angles = ______ right angles.","360, 2, 4",[],"Round angle = 360°, straight angle = 180°, right angle = 90°; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Marking guideline: 1 mark per blank.","fill","Relationship between round angle, straight angle, and right angle",null],[1,"Which of the following angle sizes is a REFLEX ANGLE?","245°",["90°","175°","180°"],"A reflex angle is greater than 180° and less than 360° (180° is a straight angle; 175° is an obtuse angle), so 245° is a reflex angle. | Marking guideline: Full marks for selecting 245°.","mc","Definition of a reflex angle (between 180° and 360°)",null],[1,"Using a protractor, the inner obtuse angle PQR is measured as 115°. What is the size of the REFLEX ANGLE PQR? ______ °.","245",[],"Reflex angle PQR = 360° - 115° = 245°. | Marking guideline: Writing the inner angle 115° gets 0 marks.","fill","Smart way to measure a reflex angle: 360° minus the inner angle",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Cheuk On is facing south-east. After turning 270° to his left, he will be facing ______.","south-west",[],"Turning 270° to the left (anticlockwise) is the same as turning 90° to the right (clockwise); turning 90° clockwise from south-east gives south-west. | Marking guideline: Full marks for the correct answer.","fill","Turning 270° left (anticlockwise) equals turning 90° right (clockwise)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) A regular pentagon has ______ axes of symmetry; (b) A regular hexagon has ______ axes of symmetry; (c) A circle has ______ axes of symmetry.","(a) 5; (b) 6; (c) infinitely many",[],"A regular n-sided polygon has n axes of symmetry; any straight line passing through the centre of a circle is an axis of symmetry, so a circle has infinitely many. | Marking guideline: 1 mark per blank.","fill","Number of axes of symmetry of regular polygons and circles",null],[2,"Inside a rectangle, a curved line is drawn from the bottom-left corner to the top-right corner, dividing the rectangle into an upper-left region X and a lower-right region Y. Which of the following statements is correct?","X and Y have the same perimeter",["The perimeter of X is shorter than that of Y","The perimeter of X is longer than that of Y","Cannot be compared"],"Perimeter of X = 1 length + 1 width + the shared curve; Perimeter of Y = 1 length + 1 width + the exact same shared curve! Therefore X and Y have equal perimeters (even though their areas differ). | Marking guideline: Full marks for selecting X and Y have the same perimeter; students are often misled visually by the different areas!","mc","Rectangle split by a curve from bottom-left to top-right: X and Y have equal perimeters!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"In a hexagonal prism, the number of edges is ______ times the number of vertices (give your answer as a decimal or fraction).","1.5 (or 1 1/2)",[],"A hexagonal prism has 18 edges and 12 vertices; 18 ÷ 12 = 1.5 times (for any n-gonal prism, 3n ÷ 2n = 1.5 times!). | Marking guideline: Full marks for the correct answer.","fill","Ratio of edges to vertices in a hexagonal prism (18 ÷ 12 = 1.5 times)",null],[1,"Which 3-D shape has exactly 10 faces, 18 edges, and 10 vertices? A ______.","nonagonal pyramid",[],"Number of vertices = number of faces = 10, so it is a (10 - 1) = 9-sided pyramid (nonagonal pyramid); check edges = 2 × 9 = 18, which matches. | Marking guideline: Must clearly state 'nonagonal pyramid' (or '9-sided pyramid').","fill","Identify nonagonal pyramid from 10 faces, 18 edges, and 10 vertices",null],[1,"A cylinder has ______ faces in total, including ______ flat faces and ______ curved surface.","3, 2, 1",[],"A cylinder has 2 circular flat faces (top and bottom) and 1 curved lateral surface, making 3 faces in total. | Marking guideline: 1 mark per blank.","fill","Faces of a cylinder (2 flat faces + 1 curved surface = 3 faces)",null],[2,"According to the Hong Kong Mathematics curriculum, a cube is a special kind of cuboid. Therefore, a cuboid can have AT MOST ______ square faces; if the cuboid is NOT a cube, it can have at most ______ square faces.","6, 2",[],"Since a cube is a special cuboid, a cuboid can have up to 6 square faces; if it is not a cube, one pair of opposite faces can be squares (2 faces), while the other 4 lateral faces must be non-square rectangles. | Marking guideline: 1 mark per blank.","fill","HK inclusive definition: a cube is a cuboid, so a cuboid has at most 6 square faces!",null],[2,"A triangular prism model (6 plastic beads, 9 sticks) and a square pyramid model (5 plastic beads, 8 sticks) are taken apart. The materials are combined to make an octagonal pyramid. In the end, ______ plastic beads and ______ stick(s) will be left.","2, 1",[],"Total materials: 6 + 5 = 11 beads, 9 + 8 = 17 sticks;\nAn octagonal pyramid needs 8 + 1 = 9 beads and 8 × 2 = 16 sticks;\nLeft over: 11 - 9 = 2 beads and 17 - 16 = 1 stick. | Marking guideline: 1 mark per blank.","fill","Disassemble two 3-D frame models (triangular prism + square pyramid) to build an octagonal pyramid",null],[3,"A '1-4-1' cube net (4 squares across, 3 squares tall) is to be cut from a rectangular cardboard sheet 1 m long and 60 cm wide. What is the maximum possible side length in cm of the cube folded from this net? ______ cm.","20",[],"1 m = 100 cm;\nFitting 4 squares along the length: each square can be at most 100 ÷ 4 = 25 cm;\nFitting 3 squares along the width: each square can be at most 60 ÷ 3 = 20 cm;\nBoth length and width constraints must be satisfied, so take the smaller value: 20 cm! | Marking guideline: Checking only the length 100 ÷ 4 = 25 cm (width 3 × 25 = 75 > 60 exceeds the sheet!) gets 0 marks!","fill","Advanced cutting problem: 1-4-1 cube net from 1 m × 60 cm sheet constrained in both dimensions",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Choose 6 cards from the number cards '5, 6, 9, 1, 7, 3, 8' to form the LARGEST 6-digit number that is DIVISIBLE BY 6: ______","987 516",[],"Sum of all 7 cards = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (a multiple of 3). To remain divisible by 3 after discarding 1 card, we must discard a multiple of 3 (3, 6, or 9). To maximize the number, discard the smallest one, '3', leaving 9, 8, 7, 6, 5, 1 (digit sum 36). Place the smaller even digit 6 in the units place to be divisible by 2, and arrange the rest in descending order to get 987 516! | Marking guideline: Verified by exhaustive permutation check as the unique maximum 987 516.","fill","Pick 6 of 7 cards to form largest 6-digit number divisible by 6 (divisible by both 2 and 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "en") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
